/**
 * DSH 0.3 LLM adapter：把杭电助手的 AI 网关注册成 DSH 的 provider（模型选择器里的「杭电助手」）。
 *
 * 契约（@deepseek-ai/dsh-llm 的 LlmAdapter）：
 *   providerInfo / providerRetryPolicy / imageRequestPricing / imageRequestTarget
 *   listModels / resolveModel / prepareCall / stream
 *
 * 两条硬规则：
 *   1. 模型能力只认上游目录的显式声明（input_modalities / capabilities.image_input /
 *      capabilities.function_call / context_window / supported_reasoning_levels）。
 *      不按模型名猜，缺失即「未知」，两处声明冲突时取严并记录冲突。
 *   2. 不做任何降级：结构化工具被拒、流被截断、空响应、内容拒答都按 DSH 0.3
 *      LLM_FAILURE_CODES 如实报错，重试完全交给 DSH providerRetryPolicy。
 */

import fs from 'node:fs';
import path from 'node:path';
import { HDUHELP_AI_BASE, HDUHELP_USER_AGENT } from './identity.js';
import { toResponsesInput, postResponses, readResponsesStream, hasImageBlocks } from './responses.js';

const CATALOG_TTL = 5 * 60 * 1000;
const CATALOG_SCHEMA = 3;
const DSH_MODALITIES = new Set(['text', 'image']);

const CONTEXT_OVERFLOW_RE = /(context_length|context_window|maximum context length|too many tokens|prompt is too long)/i;
const QUOTA_RE = /(quota_exhausted|quota|额度|配额|用量|exhaust)/i;
const TRANSIENT_RE = /(no_available_connectors|upstream_forbidden|模型服务暂时不可用|稍后再试|temporarily|overloaded)/i;
const TIMEOUT_RE = /(timeout|timed out|ETIMEDOUT|UND_ERR_HEADERS_TIMEOUT|UND_ERR_BODY_TIMEOUT|UND_ERR_CONNECT_TIMEOUT)/i;
const TRANSPORT_RE = /(fetch failed|ECONNRESET|ECONNREFUSED|ENOTFOUND|EAI_AGAIN|socket hang up|UND_ERR_SOCKET)/i;

const EFFORT_NAMES = {
  auto: '自动',
  none: '关闭',
  minimal: '最低',
  low: '低',
  medium: '中',
  high: '高',
  xhigh: '更高',
  max: '最大',
};

function effortName(id) {
  return EFFORT_NAMES[id] || id;
}

/**
 * 构造符合 @deepseek-ai/dsh-llm/adapter-failure normalizeLlmFailure() 契约的错误：
 * 必须同时具备同值的自有数据属性 `err.code` 与冻结的 `err.failure`，
 * 否则 LlmRuntime 会把错误降级为 code='UNKNOWN'。
 */
export function llmFailure(message, code, extra = {}) {
  const msg = String(message || 'LLM adapter failed');
  const payload = { message: msg, code };
  if (Number.isInteger(extra.status) && extra.status >= 100 && extra.status <= 599) {
    payload.status = extra.status;
  }
  if (Number.isFinite(extra.providerRetryAfterMs) && extra.providerRetryAfterMs > 0) {
    payload.providerRetryAfterMs = extra.providerRetryAfterMs;
  }
  if (typeof extra.requestId === 'string' && extra.requestId.length > 0) {
    payload.requestId = extra.requestId;
  }
  const err = new Error(msg);
  Object.defineProperty(err, 'code', {
    value: code,
    enumerable: true,
    writable: false,
  });
  Object.defineProperty(err, 'failure', {
    value: Object.freeze(payload),
    enumerable: true,
    writable: false,
  });
  return err;
}

function parseRetryAfterMs(res) {
  const raw = res?.headers?.get?.('retry-after');
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  const secs = Number(trimmed);
  if (Number.isFinite(secs) && secs > 0) return Math.ceil(secs * 1000);
  const at = Date.parse(trimmed);
  if (Number.isFinite(at)) {
    const delta = at - Date.now();
    if (delta > 0) return delta;
  }
  return undefined;
}

function extractRequestId(res) {
  const id = res?.headers?.get?.('x-hduhelp-model-request-id') || res?.headers?.get?.('x-request-id') || '';
  return id.trim() || undefined;
}

/** 上游 429 的两种成因要分开：额度用尽（QUOTA，不可重试）与瞬时限流（RATE_LIMIT）。 */
function isQuotaRejection(res, parsedError, raw) {
  const code = typeof parsedError?.code === 'string' ? parsedError.code.toLowerCase() : '';
  if (code === 'quota_exhausted') return true;
  const u5 = res.headers.get('x-hduhelp-quota-5h-utilization');
  const u7 = res.headers.get('x-hduhelp-quota-7d-utilization');
  if ((u5 !== null && Number(u5) >= 1) || (u7 !== null && Number(u7) >= 1)) return true;
  if (code === 'rate_limit') return false;
  return QUOTA_RE.test(raw || '');
}

function classifyFailure(error, meta = {}) {
  const message = error instanceof Error ? error.message : String(error);
  if (error?.name === 'AbortError' || error?.code === 'ABORTED') {
    return llmFailure(message || 'aborted', 'ABORTED');
  }
  if (error?.failure?.code && error?.code === error.failure.code) {
    return error;
  }

  const status = meta.status ?? error?.status;
  const requestId = meta.requestId ?? error?.requestId;
  const providerRetryAfterMs = meta.providerRetryAfterMs ?? error?.providerRetryAfterMs;
  const upstreamCode = String(meta.upstreamCode || error?.upstreamCode || '').toLowerCase();
  const upstreamType = String(meta.upstreamType || error?.upstreamType || '').toLowerCase();
  const extra = {
    ...(status !== undefined ? { status } : {}),
    ...(requestId ? { requestId } : {}),
    ...(providerRetryAfterMs !== undefined ? { providerRetryAfterMs } : {}),
  };

  if (error?.streamClosed) return llmFailure(message, 'STREAM_CLOSED', extra);
  if (upstreamCode === 'quota_exhausted') return llmFailure(message, 'QUOTA', extra);
  if (upstreamCode === 'rate_limit') return llmFailure(message, 'RATE_LIMIT', extra);
  if (upstreamCode === 'context_length_exceeded' || upstreamCode === 'context_length' || CONTEXT_OVERFLOW_RE.test(message)) {
    return llmFailure(message, 'CONTEXT_WINDOW_EXCEEDED', extra);
  }
  if (upstreamCode === 'content_filter') return llmFailure(message, 'CONTENT_REFUSED', extra);

  if (status === 401 || status === 403 || upstreamType === 'authentication_error') {
    return llmFailure(message, 'INVALID_CREDENTIAL', extra);
  }
  if (status === 429) {
    return llmFailure(message, meta.quota ? 'QUOTA' : 'RATE_LIMIT', extra);
  }
  if (status && status >= 500) return llmFailure(message, 'SERVER', extra);
  if (status === 400 || status === 413 || status === 422 || upstreamType === 'invalid_request_error') {
    return llmFailure(message, 'INVALID_REQUEST', extra);
  }
  if (error?.name === 'TimeoutError' || TIMEOUT_RE.test(message)) {
    return llmFailure(message, 'TIMEOUT', extra);
  }
  if (TRANSPORT_RE.test(message)) {
    return llmFailure(message, 'TRANSPORT', extra);
  }
  if (upstreamType === 'server_error' || TRANSIENT_RE.test(message)) {
    return llmFailure(message, 'SERVER', extra);
  }
  return llmFailure(message, 'UNKNOWN', extra);
}

function pickFinish(status, incomplete, sawToolCall, requestId) {
  if (sawToolCall) return { kind: 'tool-calls' };
  if (status === 'incomplete') {
    if (incomplete === 'max_output_tokens' || incomplete === 'max_tokens') return { kind: 'max-tokens' };
    if (incomplete === 'content_filter') {
      return {
        kind: 'error',
        failure: Object.freeze({
          message: '内容被上游过滤',
          code: 'CONTENT_REFUSED',
          ...(requestId ? { requestId } : {}),
        }),
      };
    }
    return {
      kind: 'error',
      failure: Object.freeze({
        message: `上游未正常完成（${incomplete || status}）`,
        code: 'SERVER',
        ...(requestId ? { requestId } : {}),
      }),
    };
  }
  return { kind: 'stop' };
}

/**
 * 只从上游声明里取能力。返回：
 *   vision: true/false/null（null = 上游未声明）
 *   functionCall: true/false/null
 *   conflict: 两处图像声明是否矛盾（矛盾时 vision 取严 = false）
 *   modalities: 收敛到 DSH 0.3 ModelModality（'text' | 'image'），冲突时剔除 'image'
 */
function declaredCapabilities(m) {
  const caps = m && typeof m.capabilities === 'object' && m.capabilities ? m.capabilities : null;
  const rawMods = Array.isArray(m?.input_modalities)
    ? m.input_modalities.filter((x) => typeof x === 'string')
    : null;
  const capImage = caps && typeof caps.image_input === 'boolean' ? caps.image_input : null;
  const modImage = rawMods ? rawMods.includes('image') : null;

  let vision = null;
  let conflict = false;
  if (capImage !== null && modImage !== null) {
    conflict = capImage !== modImage;
    vision = conflict ? false : capImage;
  } else {
    vision = capImage !== null ? capImage : modImage;
  }

  const functionCall = caps && typeof caps.function_call === 'boolean' ? caps.function_call : null;

  let modalities = null;
  if (rawMods) {
    const filtered = [...new Set(rawMods.filter((x) => DSH_MODALITIES.has(x) && !(conflict && x === 'image')))];
    if (filtered.length > 0) modalities = filtered;
  }
  return { vision, functionCall, conflict, modalities };
}

export class HduhelpAdapter {
  constructor(opts) {
    this.providerId = opts.providerId || 'hduhelp';
    this.displayName = opts.displayName || '杭电助手';
    this.apiBase = (opts.apiBase || HDUHELP_AI_BASE).replace(/\/+$/, '');
    this.purpose = opts.purpose || 'app.mate.chat';
    this.getToken = opts.getToken;
    this.refreshToken = opts.refreshToken;
    this.dataDir = opts.dataDir;
    this.getAttachments = opts.getAttachments;
    this.onQuota = opts.onQuota;
    this.getSelected = opts.getSelected;
    this.log = opts.log || (() => {});
    this.catalogFile = path.join(this.dataDir, 'models.json');
    this.catalog = [];
    this.catalogAt = 0;
    this.refreshing = null;
    try {
      const saved = JSON.parse(fs.readFileSync(this.catalogFile, 'utf8'));
      if (saved?.schema === CATALOG_SCHEMA && Array.isArray(saved.models)) {
        this.catalog = saved.models;
        this.catalogAt = Number(saved.at) || 0;
      }
    } catch { /* 首次运行或缓存版本变更，登录后重新拉取 */ }
  }

  // ---- DSH 0.3 LlmAdapter 契约 -------------------------------------------

  providerInfo(provider) {
    return { id: provider, name: this.displayName };
  }

  providerRetryPolicy() {
    return {
      mode: 'normal',
      maxRetries: 3,
      // QUOTA 不在列：额度用尽重试没有意义，还会加重上游风控。
      retryableCodes: [
        'RATE_LIMIT',
        'SERVER',
        'TIMEOUT',
        'TRANSPORT',
        'STREAM_CLOSED',
        'EMPTY_RESPONSE',
        'INVALID_TOOL_ARGUMENTS',
      ],
      initialDelayMs: 500,
      maxDelayMs: 10000,
      jitterRatio: 0.1,
    };
  }

  imageRequestPricing() {
    return undefined;
  }

  imageRequestTarget(_provider, _model, image) {
    return {
      width: image.width,
      height: image.height,
      maxImageBytes: image.bytes,
      imageTargetBytes: image.bytes,
    };
  }

  async listModels(provider) {
    if (this.getToken()) await this.refreshModels().catch(() => {});
    const selected = typeof this.getSelected === 'function' ? this.getSelected() : null;
    const pool = selected && selected.size ? this.catalog.filter((m) => selected.has(m.id)) : [];
    return pool.map((m) => ({
      provider,
      id: m.id,
      name: m.name || m.id,
      ...(m.description ? { description: m.description } : {}),
      ...(m.modalities ? { inputModalities: [...m.modalities] } : {}),
    }));
  }

  #resolveEntry(provider, model, signal) {
    if (signal?.aborted) {
      throw llmFailure('aborted', 'ABORTED');
    }
    if (!this.getToken()) {
      throw llmFailure('杭电助手还没有登录：请到 设置 → 杭电助手 AI 用学号密码登录', 'MISSING_CREDENTIAL');
    }
    const selected = typeof this.getSelected === 'function' ? this.getSelected() : null;
    if (selected && !selected.has(model)) {
      throw llmFailure(
        `模型 ${model} 未在「设置 → 杭电助手 AI → 模型」里勾选，请先勾选并保存`,
        'INVALID_MODEL_INFO',
      );
    }
    const entry = this.catalog.find((m) => m.id === model);
    if (!entry) {
      throw llmFailure(
        `模型 ${model} 不在上游目录里（目录共 ${this.catalog.length} 项）；请在面板重新拉取模型列表`,
        'INVALID_MODEL_INFO',
      );
    }
    return entry;
  }

  #toResolvedModelInfo(provider, model, entry) {
    const context = Number.isInteger(entry.contextWindow) && entry.contextWindow > 0
      ? { context: { contextWindow: entry.contextWindow } }
      : {};
    const uniqueLevels = [...new Set((entry.reasoningLevels || []).filter((x) => typeof x === 'string' && x))];
    const defaultEffort = entry.defaultReasoning && uniqueLevels.includes(entry.defaultReasoning)
      ? entry.defaultReasoning
      : undefined;
    const reasoning = uniqueLevels.length
      ? {
          efforts: uniqueLevels.map((id) => ({ id, name: effortName(id) })),
          ...(defaultEffort ? { defaultEffort } : {}),
        }
      : undefined;

    return {
      provider,
      id: model,
      name: entry.name || model,
      ...(entry.description ? { description: entry.description } : {}),
      ...(entry.modalities ? { inputModalities: [...entry.modalities] } : {}),
      ...context,
      ...(reasoning ? { reasoning } : {}),
    };
  }

  async resolveModel(provider, model, signal) {
    const entry = this.#resolveEntry(provider, model, signal);
    return this.#toResolvedModelInfo(provider, model, entry);
  }

  async prepareCall(provider, model, signal) {
    const entry = this.#resolveEntry(provider, model, signal);
    const info = this.#toResolvedModelInfo(provider, model, entry);
    return {
      model: info,
      stream: (options) => this.#streamWithEntry({ ...options, model, provider }, entry),
    };
  }

  // ---- 模型目录 ----------------------------------------------------------

  async refreshModels(force = false) {
    const purpose = this.purpose;
    const fresh = Date.now() - this.catalogAt < CATALOG_TTL && this.catalog.length > 0;
    if (fresh && !force) return;
    if (this.refreshing) return this.refreshing;
    this.refreshing = (async () => {
      const token = this.getToken();
      if (!token) return;
      try {
        const res = await fetch(`${this.apiBase}/purposes/${encodeURIComponent(purpose)}/openai/v1/models`, {
          headers: {
            authorization: `Bearer ${token}`,
            accept: 'application/json',
            'user-agent': HDUHELP_USER_AGENT,
            'x-device-id': 'dsh-hduhelp-ai',
            'x-device-name': 'DSH',
            'x-hduhelp-source': 'app',
          },
          signal: AbortSignal.timeout(20000),
        });
        if (res.status === 401 && this.refreshToken) {
          const t = await this.refreshToken();
          if (t) {
            this.refreshing = null;
            return this.refreshModels(true);
          }
        }
        if (!res.ok) return;
        const json = await res.json();
        // /openai/v1/models 真实契约：{ object: "list", data: [...] }
        if (!Array.isArray(json?.data)) return;
        const models = json.data
          .filter((m) => m && typeof m === 'object')
          .map((m) => {
            const cap = declaredCapabilities(m);
            const ctx = Number(m.context_window);
            const levels = Array.isArray(m.supported_reasoning_levels)
              ? [...new Set(m.supported_reasoning_levels.filter((x) => typeof x === 'string' && x))]
              : [];
            return {
              id: String(m.id || '').trim(),
              name: String(m.display_name || m.id || '').trim(),
              description: typeof m.description === 'string' ? m.description.trim() : '',
              source: typeof m.source === 'string' ? m.source.trim() : '',
              connected: m.connected !== false,
              contextWindow: Number.isFinite(ctx) && ctx > 0 ? Math.trunc(ctx) : 0,
              vision: cap.vision,
              functionCall: cap.functionCall,
              visionConflict: cap.conflict,
              modalities: cap.modalities,
              reasoningLevels: levels,
              defaultReasoning: typeof m.default_reasoning_level === 'string' ? m.default_reasoning_level : '',
            };
          })
          .filter((m) => m.id);
        if (!models.length) return;
        this.catalog = models;
        this.catalogAt = Date.now();
        const undeclaredCtx = models.filter((m) => !m.contextWindow).map((m) => m.id);
        const conflicts = models.filter((m) => m.visionConflict).map((m) => m.id);
        if (undeclaredCtx.length) this.log('上游未声明上下文长度（不做猜测）:', undeclaredCtx.join(', '));
        if (conflicts.length) this.log('上游图像能力声明自相矛盾，按不支持处理:', conflicts.join(', '));
        try {
          fs.writeFileSync(
            this.catalogFile,
            JSON.stringify({ schema: CATALOG_SCHEMA, purpose, at: this.catalogAt, models }, null, 2),
            { mode: 0o600 },
          );
        } catch { /* 缓存写失败不影响使用 */ }
        this.log(`模型目录 ${models.length} 项`);
      } catch (e) {
        this.log('拉取模型目录失败:', e.message);
      } finally {
        this.refreshing = null;
      }
    })();
    return this.refreshing;
  }

  /** 换账号/登出后清掉内存目录与磁盘缓存，避免沿用上一个账号的可见模型。 */
  invalidateCatalog() {
    this.catalog = [];
    this.catalogAt = 0;
    try { fs.rmSync(this.catalogFile, { force: true }); } catch { /* ignore */ }
  }

  // ---- 流式请求（不内建重试，重试由 DSH providerRetryPolicy 统一调度） ----

  async *stream(options) {
    const provider = options.provider || this.providerId;
    const entry = this.#resolveEntry(provider, options.model, options.signal);
    yield* this.#streamWithEntry({ ...options, provider }, entry);
  }

  async *#streamWithEntry(options, entry) {
    try {
      yield* this.#streamOnce(options, entry);
    } catch (error) {
      throw classifyFailure(error);
    }
  }

  /**
   * 从响应头里读额度窗口（x-hduhelp-quota-5h/7d-*）。
   * 实测上游在 502 等错误响应中也会附带额度头，只要出现窗口头就更新观测；
   * exhausted 仅在 200（false）或确认额度耗尽的 429（true）时更新。
   */
  #reportQuota(res, quotaExhausted = undefined) {
    if (typeof this.onQuota !== 'function') return;
    try {
      const h = res.headers;
      const util5 = h.get('x-hduhelp-quota-5h-utilization');
      const reset5 = h.get('x-hduhelp-quota-5h-reset');
      const util7 = h.get('x-hduhelp-quota-7d-utilization');
      const reset7 = h.get('x-hduhelp-quota-7d-reset');
      const retryAfter = h.get('retry-after');
      const windows = {};
      if (util5 !== null) {
        windows['5h'] = { utilization: Number(util5), resetAt: reset5 ? Number(reset5) : null };
      }
      if (util7 !== null) {
        windows['7d'] = { utilization: Number(util7), resetAt: reset7 ? Number(reset7) : null };
      }
      const hasWindows = Object.keys(windows).length > 0;
      const isOk = res.status === 200;
      const isQuota429 = res.status === 429 && quotaExhausted === true;
      if (!hasWindows && !isOk && !isQuota429) return;

      const payload = {
        status: res.status,
        at: Date.now(),
        source: 'plugin-requests',
        ...(hasWindows ? { windows } : {}),
      };
      if (isOk) {
        payload.exhausted = false;
        payload.retryAfter = null;
      } else if (isQuota429) {
        payload.exhausted = true;
        payload.retryAfter = retryAfter ? Number(retryAfter) : null;
      }
      this.onQuota(payload);
    } catch { /* 头部不规范就忽略 */ }
  }

  /** 把 DSH 0.3 ImageBlock 附件读成 data URL；读失败如实抛错，不静默丢图。 */
  async #readImages(provider, model, messages, signal) {
    const refs = new Map();
    let unusable = 0;
    for (const m of messages || []) {
      if (!m || !Array.isArray(m.content)) continue;
      for (const b of m.content) {
        if (!b || b.type !== 'image' || b.offloaded === true) continue;
        const id = b.attachment?.attachmentId;
        if (id) refs.set(id, b.attachment);
        else unusable += 1;
      }
    }
    if (unusable) {
      throw llmFailure(`有 ${unusable} 个图片块缺少附件引用，已中止请求（不静默丢图）`, 'INVALID_REQUEST');
    }
    if (!refs.size) return undefined;
    const attachments = typeof this.getAttachments === 'function' ? this.getAttachments() : undefined;
    if (!attachments || typeof attachments.readImageRequest !== 'function') {
      throw llmFailure('宿主未提供附件读取服务，无法把图片附件交给模型', 'INVALID_REQUEST');
    }
    const out = new Map();
    for (const [id, ref] of refs) {
      const target = this.imageRequestTarget(provider, model, ref);
      const read = await attachments.readImageRequest(ref, target, signal);
      if (!read || read.bytes <= 0 || !read.data?.length) {
        throw llmFailure(`图片附件 ${id} 读取为空，已中止请求（不静默丢图）`, 'INVALID_REQUEST');
      }
      const mediaType = read.mediaType || ref.mediaType || 'image/png';
      const base64 = Buffer.from(read.data.buffer, read.data.byteOffset, read.data.byteLength).toString('base64');
      out.set(id, `data:${mediaType};base64,${base64}`);
    }
    return out;
  }

  async *#streamOnce(options, entry) {
    const purpose = this.purpose;
    const token = this.getToken();
    if (!token) {
      throw llmFailure('杭电助手还没有登录：请到 设置 → 杭电助手 AI 用学号密码登录', 'MISSING_CREDENTIAL');
    }

    const provider = options.provider || this.providerId;
    const hasTools = Array.isArray(options.tools) && options.tools.length > 0;
    const wantsImages = hasImageBlocks(options.messages);

    if (wantsImages && entry.vision !== true) {
      throw llmFailure(
        entry.visionConflict
          ? `模型 ${options.model} 的上游图像能力声明自相矛盾，按不支持处理；请换用明确声明支持图片的模型`
          : `模型 ${options.model} 未声明支持图片输入，已中止请求（不静默丢图）`,
        'UNSUPPORTED_CONTENT',
      );
    }
    if (hasTools && entry.functionCall === false) {
      throw llmFailure(`模型 ${options.model} 的上游声明不支持工具调用（function_call=false）`, 'UNSUPPORTED_OPTION');
    }

    const images = wantsImages
      ? await this.#readImages(provider, options.model, options.messages, options.signal)
      : undefined;
    const { instructions, input } = toResponsesInput(options.messages, {
      system: options.system,
      images,
    });
    const body = { model: options.model, input, stream: true };
    if (instructions) body.instructions = instructions;
    if (typeof options.temperature === 'number') body.temperature = options.temperature;
    if (typeof options.reasoningEffort === 'string' && options.reasoningEffort) {
      body.reasoning = { effort: options.reasoningEffort };
    }
    if (typeof options.maxTokens === 'number' && options.maxTokens > 0) {
      body.max_output_tokens = options.maxTokens;
    }
    if (hasTools) {
      body.tools = options.tools.map((t) => ({
        type: 'function',
        name: t.name,
        description: t.description || '',
        parameters: t.parameters || { type: 'object', properties: {} },
      }));
      body.tool_choice = 'auto';
    }

    const send = (tk) => postResponses({ purpose, token: tk, body, signal: options.signal });
    let res = await send(token);
    if (res.status === 401 && this.refreshToken) {
      this.#reportQuota(res);
      const fresh = await this.refreshToken();
      if (fresh) res = await send(fresh);
    }

    const requestId = extractRequestId(res);

    if (!res.ok) {
      const raw = await res.text().catch(() => '');
      let parsedError = null;
      let msg = raw.trim().slice(0, 500);
      try {
        const j = JSON.parse(raw);
        parsedError = j?.error && typeof j.error === 'object' ? j.error : null;
        msg = parsedError?.message || j?.message || msg;
      } catch { /* 保留原文 */ }

      const quota = res.status === 429 && isQuotaRejection(res, parsedError, raw);
      this.#reportQuota(res, quota);
      const providerRetryAfterMs = parseRetryAfterMs(res);

      if (quota) {
        const tail = providerRetryAfterMs ? `，约 ${Math.ceil(providerRetryAfterMs / 60000)} 分钟后恢复` : '';
        throw llmFailure(`杭电助手额度已用尽${tail}；上游原文：${msg || '无'}`, 'QUOTA', {
          status: 429,
          ...(providerRetryAfterMs ? { providerRetryAfterMs } : {}),
          ...(requestId ? { requestId } : {}),
        });
      }

      throw classifyFailure(new Error(`杭电助手上游 ${res.status}: ${msg || '无响应内容'}`), {
        status: res.status,
        quota,
        requestId,
        providerRetryAfterMs,
        upstreamCode: parsedError?.code,
        upstreamType: parsedError?.type,
      });
    }

    this.#reportQuota(res, false);
    if (!res.body) {
      throw llmFailure('杭电助手上游没有返回 body', 'INVALID_RESPONSE', {
        status: res.status,
        ...(requestId ? { requestId } : {}),
      });
    }

    // ---- 归一化事件 -> DSH 0.3 StreamChunk ----
    let nextIndex = 0;
    let textIndex = -1;
    let reasoningIndex = -1;
    let textOpen = false;
    let reasoningOpen = false;
    const textAcc = new Map();
    const reasoningAcc = new Map();
    const toolIndex = new Map();
    const toolName = new Map();
    const toolArgs = new Map();
    const toolClosed = new Set();
    let sawToolCall = false;
    let refusalText = '';

    try {
      for await (const evt of readResponsesStream(res.body)) {
        if (evt.type === 'reasoning') {
          if (!reasoningOpen) {
            reasoningIndex = nextIndex++;
            reasoningOpen = true;
            yield { type: 'block-start', index: reasoningIndex, blockType: 'reasoning' };
          }
          reasoningAcc.set(reasoningIndex, (reasoningAcc.get(reasoningIndex) || '') + evt.text);
          yield { type: 'reasoning-delta', index: reasoningIndex, text: evt.text };
          continue;
        }
        if (evt.type === 'text') {
          if (reasoningOpen) {
            reasoningOpen = false;
            yield {
              type: 'block-end',
              index: reasoningIndex,
              block: { type: 'reasoning', text: reasoningAcc.get(reasoningIndex) || '' },
            };
          }
          if (!textOpen) {
            textIndex = nextIndex++;
            textOpen = true;
            yield { type: 'block-start', index: textIndex, blockType: 'text' };
          }
          textAcc.set(textIndex, (textAcc.get(textIndex) || '') + evt.text);
          yield { type: 'text-delta', index: textIndex, text: evt.text };
          continue;
        }
        if (evt.type === 'refusal') {
          refusalText += evt.text;
          continue;
        }
        if (evt.type === 'tool-start') {
          sawToolCall = true;
          const index = nextIndex++;
          toolIndex.set(evt.id, index);
          toolName.set(evt.id, evt.name);
          toolArgs.set(evt.id, '');
          yield { type: 'block-start', index, blockType: 'tool-call' };
          continue;
        }
        if (evt.type === 'tool-args') {
          const index = toolIndex.get(evt.id);
          if (index === undefined) continue;
          toolArgs.set(evt.id, (toolArgs.get(evt.id) || '') + evt.delta);
          yield { type: 'tool-call-delta', index, id: evt.id, argumentsDelta: evt.delta };
          continue;
        }
        if (evt.type === 'tool-end') {
          const index = toolIndex.get(evt.id);
          if (index === undefined || toolClosed.has(evt.id)) continue;
          toolClosed.add(evt.id);
          const args = evt.args || toolArgs.get(evt.id) || '{}';
          yield {
            type: 'block-end',
            index,
            block: { type: 'tool-call', id: evt.id, name: toolName.get(evt.id) || '', arguments: args },
          };
          continue;
        }
        if (evt.type === 'usage') {
          yield { type: 'usage', usage: evt.usage };
          continue;
        }
        if (evt.type === 'finish') {
          if (reasoningOpen) {
            reasoningOpen = false;
            yield {
              type: 'block-end',
              index: reasoningIndex,
              block: { type: 'reasoning', text: reasoningAcc.get(reasoningIndex) || '' },
            };
          }
          if (textOpen) {
            textOpen = false;
            yield {
              type: 'block-end',
              index: textIndex,
              block: { type: 'text', text: textAcc.get(textIndex) || '' },
            };
          }
          if (refusalText && !sawToolCall && textAcc.size === 0) {
            throw llmFailure(`模型拒绝回答：${refusalText}`, 'CONTENT_REFUSED', {
              ...(requestId ? { requestId } : {}),
            });
          }
          const reason = pickFinish(evt.status, evt.incompleteReason, sawToolCall, requestId);
          if (reason.kind === 'stop' && nextIndex === 0) {
            throw llmFailure('上游正常结束但未产出任何内容块', 'EMPTY_RESPONSE', {
              ...(requestId ? { requestId } : {}),
            });
          }
          yield { type: 'finish', reason };
          return;
        }
      }
    } catch (error) {
      throw classifyFailure(error, { requestId });
    }

    throw llmFailure('stream ended without a terminal event', 'STREAM_CLOSED', {
      ...(requestId ? { requestId } : {}),
    });
  }
}
