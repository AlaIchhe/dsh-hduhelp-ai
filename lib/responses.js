/**
 * 杭电助手 Responses 协议客户端。
 *
 * 实测契约：
 *   - 文本用途（app.mate.chat）的入口协议是 Responses（/openai/v1/responses），
 *     走 /openai/v1/chat/completions 会被上游明确返回 400 拒绝。
 *   - `input` 支持 user（input_text / input_image）、assistant（output_text）、
 *     developer（input_text）以及配对的 function_call / function_call_output。
 *   - SSE 事件覆盖文本、思考（reasoning_text 与 reasoning_summary_text）、
 *     拒绝（refusal）、结构化工具调用、disjoint TokenUsage 与终止状态。
 *
 * 本模块只对接 DSH 0.3 `Message` / `ContentBlock` 规范，不做旧版字段兼容与文本降级。
 */

import { randomUUID } from 'node:crypto';
import { HDUHELP_AI_BASE, HDUHELP_USER_AGENT } from './identity.js';

export function aiUrl(purpose, sub = 'responses') {
  return `${HDUHELP_AI_BASE}/purposes/${encodeURIComponent(purpose)}/openai/v1/${sub}`;
}

function textOfContent(content) {
  if (!Array.isArray(content)) return '';
  const out = [];
  for (const b of content) {
    if (!b || typeof b !== 'object') continue;
    if (b.type === 'text' && typeof b.text === 'string') {
      out.push(b.text);
    } else if (b.type === 'image' && b.offloaded === true) {
      const label = b.attachment?.name || b.attachment?.attachmentId || 'image';
      out.push(`[image offloaded: ${label}]`);
    }
  }
  return out.join('');
}

function imageDataUrls(content, images) {
  if (!Array.isArray(content)) return [];
  const out = [];
  for (const b of content) {
    if (!b || b.type !== 'image' || b.offloaded === true) continue;
    const id = b.attachment?.attachmentId;
    const url = id ? images?.get(id) : undefined;
    if (typeof url === 'string' && url) out.push(url);
  }
  return out;
}

/** 消息里是否带未卸载的图片附件（供调用方按上游声明的能力做前置校验）。 */
export function hasImageBlocks(messages) {
  for (const m of messages || []) {
    if (!m || !Array.isArray(m.content)) continue;
    for (const b of m.content) {
      if (b && b.type === 'image' && b.offloaded !== true) return true;
    }
  }
  return false;
}

/**
 * DSH 0.3 `RequestMessage[]` -> OpenAI Responses `{ instructions, input }`。
 * 工具调用与结果一律结构化；无法配对时抛错，由上层如实报错。
 */
export function toResponsesInput(messages, { system, images } = {}) {
  const instructions = [];
  if (typeof system === 'string' && system.trim()) instructions.push(system.trim());

  const input = [];
  const emittedCalls = new Set();

  for (const m of messages || []) {
    if (!m || typeof m !== 'object') continue;
    const role = m.role;

    if (role === 'system') {
      const t = textOfContent(m.content);
      if (t.trim()) instructions.push(t.trim());
      continue;
    }

    if (role === 'developer') {
      const t = textOfContent(m.content);
      if (t.trim()) {
        input.push({ type: 'message', role: 'developer', content: [{ type: 'input_text', text: t }] });
      }
      continue;
    }

    if (role === 'tool') {
      const id = typeof m.toolCallId === 'string' ? m.toolCallId : '';
      if (!id) {
        throw new Error('工具结果缺少 toolCallId，无法与上游 function_call 配对');
      }
      if (!emittedCalls.has(id)) {
        throw new Error(`工具结果 ${id} 在历史里找不到对应的 assistant 工具调用（历史可能已被压缩）；上游只接受配对的 function_call，请新开一轮对话`);
      }
      input.push({
        type: 'function_call_output',
        call_id: id,
        output: textOfContent(m.content) || '(no output)',
      });
      continue;
    }

    if (role === 'assistant') {
      const blocks = Array.isArray(m.content) ? m.content : [];
      const text = textOfContent(blocks);
      if (text) {
        input.push({ type: 'message', role: 'assistant', content: [{ type: 'output_text', text }] });
      }
      for (const c of blocks) {
        if (!c || c.type !== 'tool-call') continue;
        if (!c.id) {
          throw new Error('assistant 工具调用缺少 id，无法构造上游要求的 call_id');
        }
        input.push({
          type: 'function_call',
          id: randomUUID(),
          call_id: String(c.id),
          name: String(c.name || ''),
          arguments: String(c.arguments || '{}'),
          status: 'completed',
        });
        emittedCalls.add(String(c.id));
      }
      continue;
    }

    if (role === 'user') {
      const text = textOfContent(m.content);
      const urls = imageDataUrls(m.content, images);
      if (urls.length) {
        const parts = [];
        if (text) parts.push({ type: 'input_text', text });
        for (const url of urls) parts.push({ type: 'input_image', image_url: url });
        input.push({ type: 'message', role: 'user', content: parts });
      } else if (text) {
        input.push({ type: 'message', role: 'user', content: [{ type: 'input_text', text }] });
      }
    }
  }

  return { instructions: instructions.join('\n\n'), input };
}

/** 发起 Responses 请求。返回原始 Response（调用方决定读流）。 */
export async function postResponses({ purpose, token, body, signal }) {
  return fetch(aiUrl(purpose, 'responses'), {
    method: 'POST',
    headers: {
      authorization: `Bearer ${token}`,
      'content-type': 'application/json',
      accept: body?.stream === true ? 'text/event-stream' : 'application/json',
      'user-agent': HDUHELP_USER_AGENT,
      'x-device-id': 'dsh-hduhelp-ai',
      'x-device-name': 'DSH',
      'x-hduhelp-source': 'app',
    },
    body: JSON.stringify(body),
    signal,
  });
}

function parseSseLine(line) {
  const trimmed = line.trim();
  if (!trimmed.startsWith('data:')) return null;
  const payload = trimmed.slice(5).trim();
  if (!payload || payload === '[DONE]') return null;
  try {
    return JSON.parse(payload);
  } catch {
    return null;
  }
}

/**
 * 把 OpenAI / HDUHelp Responses usage 换算为 DSH 0.3 disjoint TokenUsage：
 *   inputTokens = 未命中缓存的输入（总 input_tokens 减去 cached_tokens 与 cache_write_tokens）
 */
export function normalizeResponsesUsage(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const rawInput = Number(raw.input_tokens);
  const rawOutput = Number(raw.output_tokens);
  if (!Number.isFinite(rawInput) && !Number.isFinite(rawOutput)) return null;

  const inTotal = Number.isFinite(rawInput) && rawInput > 0 ? Math.trunc(rawInput) : 0;
  const outTotal = Number.isFinite(rawOutput) && rawOutput > 0 ? Math.trunc(rawOutput) : 0;
  const cacheRead = Number(raw.input_tokens_details?.cached_tokens);
  const cacheWrite = Number(raw.input_tokens_details?.cache_write_tokens);
  const reasoning = Number(raw.output_tokens_details?.reasoning_tokens);
  const totalRaw = Number(raw.total_tokens);

  const cacheReadTokens = Number.isFinite(cacheRead) && cacheRead > 0 ? Math.trunc(cacheRead) : 0;
  const cacheWriteTokens = Number.isFinite(cacheWrite) && cacheWrite > 0 ? Math.trunc(cacheWrite) : 0;
  const reasoningTokens = Number.isFinite(reasoning) && reasoning > 0 ? Math.trunc(reasoning) : 0;
  const inputTokens = Math.max(0, inTotal - cacheReadTokens - cacheWriteTokens);

  return {
    inputTokens,
    outputTokens: outTotal,
    ...(cacheReadTokens > 0 ? { cacheReadTokens } : {}),
    ...(cacheWriteTokens > 0 ? { cacheWriteTokens } : {}),
    ...(reasoningTokens > 0 ? { reasoningTokens } : {}),
    ...(Number.isFinite(totalRaw) && totalRaw >= 0 ? { totalTokens: Math.trunc(totalRaw) } : {}),
  };
}

function upstreamStreamError(message, code, type) {
  const err = new Error(message);
  if (typeof code === 'string' && code) err.upstreamCode = code;
  if (typeof type === 'string' && type) err.upstreamType = type;
  return err;
}

/**
 * 解析 Responses 的 SSE，产出归一化事件：
 *   {type:'reasoning', text} / {type:'text', text} / {type:'refusal', text}
 *   {type:'tool-start', id, name} / {type:'tool-args', id, delta} / {type:'tool-end', id, args}
 *   {type:'usage', usage}
 *   {type:'finish', status, incompleteReason}
 *
 * 没有终止事件就抛带 streamClosed=true 的错：截断的流不会被当成正常完成。
 */
export async function* readResponsesStream(body) {
  const decoder = new TextDecoder();
  let buf = '';
  const callByItem = new Map(); // item_id -> {id, name, args}
  let usage = null;
  let status = '';
  let incomplete = '';
  let sawTerminal = false;

  const requireCall = (itemId) => {
    const rec = callByItem.get(itemId);
    if (!rec) {
      throw new Error(`上游工具事件引用了未知的 item_id（${String(itemId)}），无法确定属于哪次调用`);
    }
    return rec;
  };

  const handle = (evt) => {
    if (!evt || typeof evt !== 'object') return [];
    const out = [];
    switch (evt.type) {
      case 'response.output_item.added': {
        const item = evt.item || {};
        if (item.type === 'function_call') {
          const key = item.id || item.call_id;
          if (!key) throw new Error('上游 function_call 缺少 id/call_id');
          const rec = { id: item.call_id || item.id || '', name: item.name || '', args: '' };
          callByItem.set(key, rec);
          out.push({ type: 'tool-start', id: rec.id, name: rec.name });
        }
        break;
      }
      case 'response.function_call_arguments.delta': {
        const rec = requireCall(evt.item_id);
        const d = String(evt.delta || '');
        rec.args += d;
        out.push({ type: 'tool-args', id: rec.id, delta: d });
        break;
      }
      case 'response.function_call_arguments.done': {
        const rec = requireCall(evt.item_id);
        if (typeof evt.arguments === 'string' && evt.arguments) rec.args = evt.arguments;
        out.push({ type: 'tool-end', id: rec.id, args: rec.args || '{}' });
        break;
      }
      case 'response.output_item.done': {
        const item = evt.item || {};
        if (item.type === 'function_call') {
          const rec = requireCall(item.id || item.call_id);
          if (typeof item.arguments === 'string' && item.arguments) rec.args = item.arguments;
          out.push({ type: 'tool-end', id: rec.id, args: rec.args || '{}' });
        }
        break;
      }
      case 'response.reasoning_text.delta':
      case 'response.reasoning_summary_text.delta':
        if (evt.delta) out.push({ type: 'reasoning', text: String(evt.delta) });
        break;
      case 'response.output_text.delta':
        if (evt.delta) out.push({ type: 'text', text: String(evt.delta) });
        break;
      case 'response.refusal.delta':
        if (evt.delta) out.push({ type: 'refusal', text: String(evt.delta) });
        break;
      case 'response.completed':
      case 'response.incomplete': {
        const r = evt.response || {};
        const parsedUsage = normalizeResponsesUsage(r.usage);
        if (parsedUsage) usage = parsedUsage;
        status = r.status || (evt.type === 'response.incomplete' ? 'incomplete' : 'completed');
        if (r.incomplete_details?.reason) incomplete = r.incomplete_details.reason;
        sawTerminal = true;
        break;
      }
      case 'response.failed': {
        const r = evt.response || {};
        const errObj = r.error || evt.error || {};
        sawTerminal = true;
        throw upstreamStreamError(
          errObj.message || '上游返回失败',
          errObj.code,
          errObj.type,
        );
      }
      case 'error': {
        const errObj = evt.error || evt;
        sawTerminal = true;
        throw upstreamStreamError(
          errObj.message || '上游流错误',
          errObj.code,
          errObj.type,
        );
      }
      default:
        break;
    }
    return out;
  };

  for await (const chunk of body) {
    buf += decoder.decode(chunk, { stream: true });
    let idx;
    while ((idx = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, idx).replace(/\r$/, '');
      buf = buf.slice(idx + 1);
      const evt = parseSseLine(line);
      for (const e of handle(evt)) yield e;
    }
  }
  if (buf.trim()) {
    const evt = parseSseLine(buf);
    for (const e of handle(evt)) yield e;
  }

  if (!sawTerminal) {
    const err = new Error('stream ended without a terminal event（上游流被截断，未收到 response.completed）');
    err.streamClosed = true;
    throw err;
  }

  if (usage) yield { type: 'usage', usage };
  yield { type: 'finish', status, incompleteReason: incomplete };
}
