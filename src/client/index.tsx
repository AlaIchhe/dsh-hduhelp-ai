import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Button,
  ComposerQuotaPill,
  ConfirmButton,
  DirtyBar,
  ModelList,
  Notice,
  QuotaProgressBar,
  Row,
  SecretInput,
  SettingsGroup,
  SettingsPage,
  SettingsRow,
  SettingsTabs,
  Stack,
  StatusDot,
  Tag,
  TextInput,
  registerComposerQuotaSlot,
  registerProviderSettings,
  resolveQuotaTone,
  type DshClientContext,
  type DshComposerSlotProps,
  type DshSettingsPageProps,
  type DshSettingsSectionIconProps,
  type ModelItem,
  type ModelTagSpec,
  type Tone,
  type UiMessages,
} from 'dsh-provider-ui';

const PLUGIN_ID = 'dsh-hduhelp-ai';
const NS = 'hduhelp-ai';

const zh: Record<string, string> = {
  nav: '杭电助手 AI',
  title: '杭电助手 AI · DSH 模型接入',
  intro: '用杭电统一身份认证（学号 + 密码）登录后，插件把杭电助手的 AI 模型注册进 DSH 模型列表，仅供账号所有者本人使用。',
  tabAccount: '账号与额度',
  tabModels: '模型',
  groupAccount: '杭电统一身份认证',
  groupProvider: 'Provider 状态',
  accountStatus: '登录状态',
  providerStatus: '模型提供方',
  quotaOverview: '当前观测',
  user: '学号 / 工号',
  pass: '统一身份认证密码',
  login: '登录',
  loggingIn: '登录中…',
  logout: '退出登录',
  confirmLogout: '确认退出',
  refresh: '立即续期',
  renewing: '续期中…',
  refreshQuota: '刷新',
  refreshing: '刷新中…',
  close: '关闭',
  clear: '清空',
  confirm: '确认',
  showSecret: '显示',
  hideSecret: '隐藏',
  statusOk: '已登录',
  statusNo: '未登录',
  expiresAt: '凭证到期',
  manageModels: '模型注册',
  selectedCount: '已选',
  selectAll: '全选',
  selectNone: '清空',
  saveSelection: '保存选择',
  saving: '保存中…',
  discard: '放弃修改',
  unsavedChanges: '有未保存的更改',
  searchModels: '搜索模型 id / 名称',
  selectionSaved: '已保存',
  selectionRejected: '个 id 不在上游目录里，已忽略',
  selectionHint: '没勾选任何模型时，模型选择器里不会出现「杭电助手」；未勾选的模型直接调用会报错。',
  noModels: '暂无可用模型，请先登录后刷新。',
  noMatches: '没有匹配的模型',
  enabled: '已启用',
  disabled: '已禁用',
  unavailable: '暂不可用',
  providerOk: '已注册 provider',
  providerNo: '未注册（宿主 llm 服务不可用）',
  providerHint: '登录后在聊天输入框上方的模型选择器里选「杭电助手」，就能直接用这里的模型跑 agent。',
  providerModels: '个模型',
  providerNoneSelected: '还没有勾选模型：勾选并保存后才会出现在模型选择器里。',
  capDeclared: '上游声明',
  ctxUndeclared: '上下文未声明',
  visionYes: '图片 ✓',
  visionNo: '图片 ✗',
  visionUnknown: '图片 ?（上游未声明）',
  visionConflict: '图片声明冲突，按不支持处理',
  toolsNo: '不支持工具调用',
  toolsUnknown: '工具能力未声明',
  reasoningPrefix: '思考',
  quota: '用量额度',
  quotaSource: '仅统计本插件发出的请求；官方 App 的消耗不在内。',
  quotaUnknown: '—',
  quotaLabel: '杭电 AI',
  quotaUnobserved: '尚未观测到额度（发一次请求后显示）',
  quotaExhausted: '额度已用尽',
  quotaMaybeBack: '额度可能已恢复，待下次请求确认',
  quotaStale: '待刷新',
  quota5h: '5 小时窗口',
  quota7d: '7 天窗口',
  quotaReset: '窗口重置于',
  quotaUsed: '已用',
  quotaObserved: '观测于',
  quotaWait: '分钟后恢复',
  fail: '失败',
  errMissing: '学号和密码都要填',
  lastFail: '上次失败：',
};

const en: Record<string, string> = {
  nav: 'HDUHelp AI',
  title: 'HDUHelp AI · DSH models',
  intro: "Sign in with your HDU campus account (student ID + password). The plugin registers HDUHelp AI models into DSH for the account owner's own use.",
  tabAccount: 'Account & Quota',
  tabModels: 'Models',
  groupAccount: 'HDU Campus CAS Sign-in',
  groupProvider: 'Provider Status',
  accountStatus: 'Session status',
  providerStatus: 'Model provider',
  quotaOverview: 'Observed usage',
  user: 'Student ID',
  pass: 'Campus password',
  login: 'Sign in',
  loggingIn: 'Signing in…',
  logout: 'Sign out',
  confirmLogout: 'Confirm sign out',
  refresh: 'Renew now',
  renewing: 'Renewing…',
  refreshQuota: 'Refresh',
  refreshing: 'Refreshing…',
  close: 'Close',
  clear: 'Clear',
  confirm: 'Confirm',
  showSecret: 'Show',
  hideSecret: 'Hide',
  statusOk: 'Signed in',
  statusNo: 'Signed out',
  expiresAt: 'Credential expires',
  manageModels: 'Registered models',
  selectedCount: 'selected',
  selectAll: 'All',
  selectNone: 'None',
  saveSelection: 'Save',
  saving: 'Saving…',
  discard: 'Discard',
  unsavedChanges: 'Unsaved changes',
  searchModels: 'Search model id / name',
  selectionSaved: 'Saved',
  selectionRejected: 'ids are not in the upstream catalog and were ignored',
  selectionHint: 'With no model selected, HDUHelp will not appear in the model selector; calling an unselected model fails.',
  noModels: 'No models available. Sign in and refresh to load the catalog.',
  noMatches: 'No matching models',
  enabled: 'Enabled',
  disabled: 'Disabled',
  unavailable: 'Unavailable',
  providerOk: 'provider registered',
  providerNo: 'not registered (host llm service unavailable)',
  providerHint: 'After signing in, pick "HDUHelp" in the model selector above the composer to run the agent on these models.',
  providerModels: 'models',
  providerNoneSelected: 'No model selected yet: pick some and save to make them appear in the selector.',
  capDeclared: 'upstream-declared',
  ctxUndeclared: 'context undeclared',
  visionYes: 'image ✓',
  visionNo: 'image ✗',
  visionUnknown: 'image ? (undeclared)',
  visionConflict: 'conflicting image declaration, treated as unsupported',
  toolsNo: 'no tool calling',
  toolsUnknown: 'tool support undeclared',
  reasoningPrefix: 'reasoning',
  quota: 'Quota',
  quotaSource: "Counts only requests made by this plugin; the official app's usage is not included.",
  quotaUnknown: '—',
  quotaLabel: 'HDU AI',
  quotaUnobserved: 'No quota observed yet (send one request first)',
  quotaExhausted: 'quota exhausted',
  quotaMaybeBack: 'quota may have recovered; next request will confirm',
  quotaStale: 'stale',
  quota5h: '5h window',
  quota7d: '7d window',
  quotaReset: 'window resets',
  quotaUsed: 'used',
  quotaObserved: 'observed',
  quotaWait: 'min to reset',
  fail: 'failed',
  errMissing: 'Student ID and password are both required',
  lastFail: 'Last failure: ',
};

type TranslateFn = (key: string) => string;

const fallbackTranslate: TranslateFn = (key) => zh[key] ?? en[key] ?? key;

function buildUiMessages(t: TranslateFn): Partial<UiMessages> {
  return {
    confirm: t('confirm'),
    close: t('close'),
    clear: t('clear'),
    showSecret: t('showSecret'),
    hideSecret: t('hideSecret'),
    save: t('saveSelection'),
    discard: t('discard'),
    saving: t('saving'),
    unsavedChanges: t('unsavedChanges'),
    refresh: t('refreshQuota'),
    refreshing: t('refreshing'),
    searchModels: t('searchModels'),
    noModels: t('noModels'),
    noMatches: t('noMatches'),
    enableAll: t('selectAll'),
    disableAll: t('selectNone'),
    enabled: t('enabled'),
    stale: t('quotaStale'),
    unavailable: t('unavailable'),
    disabled: t('disabled'),
  };
}

function HduhelpIcon({ size, active }: DshSettingsSectionIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      stroke="currentColor"
      strokeWidth={active ? 1.75 : 1.45}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2.25 6.2 8 3.25l5.75 2.95L8 9.15 2.25 6.2Z" />
      <path d="M4.25 7.45V10.6c0 .8 1.68 1.65 3.75 1.65s3.75-.85 3.75-1.65V7.45" />
      <path d="M13.5 6.4v3.35" />
    </svg>
  );
}

interface QuotaWindow {
  readonly utilization?: number;
  readonly resetAt?: number;
  readonly observedAt?: number;
}

interface QuotaPayload {
  readonly windows?: { readonly '5h'?: QuotaWindow; readonly '7d'?: QuotaWindow };
  readonly exhausted?: boolean;
  readonly retryAfter?: number;
  readonly at?: number;
}

interface StatusPayload {
  readonly ok: boolean;
  readonly loggedIn?: boolean;
  readonly user?: string;
  readonly loginInflight?: boolean;
  readonly renewing?: boolean;
  readonly expiresAt?: number | string;
  readonly lastError?: string;
  readonly error?: string;
  readonly quota?: QuotaPayload;
  readonly provider?: {
    readonly registered?: boolean;
    readonly id?: string;
    readonly models?: number;
    readonly sample?: readonly string[];
  };
}

interface CatalogModel {
  readonly id: string;
  readonly name?: string;
  readonly selected?: boolean;
  readonly contextWindow?: number;
  readonly vision?: boolean | null;
  readonly visionConflict?: boolean;
  readonly functionCall?: boolean | null;
  readonly reasoningLevels?: readonly string[];
}

interface ModelsPayload {
  readonly ok: boolean;
  readonly status?: number;
  readonly error?: string;
  readonly total?: number;
  readonly selectedCount?: number;
  readonly models?: readonly CatalogModel[];
}

interface QuotaSummary {
  readonly text: string;
  readonly title: string;
  readonly tone: Tone;
  readonly remainingPct: number | null;
  readonly stale: boolean;
  readonly unavailable: boolean;
  readonly windows: ReadonlyArray<{
    readonly key: string;
    readonly label: string;
    readonly usedPct: number;
    readonly remainingPct: number;
    readonly resetText?: string;
    readonly observedText?: string;
    readonly stale: boolean;
  }>;
}

async function call<T = Record<string, unknown>>(
  path: string,
  method = 'GET',
  body?: unknown,
): Promise<{ status: number; data: T & { ok?: boolean; error?: string } }> {
  const headers: Record<string, string> = { 'x-dsh-hduhelp': '1' };
  const opts: RequestInit = {
    method,
    headers,
    credentials: 'same-origin',
  };
  if (body !== undefined) {
    headers['content-type'] = 'application/json';
    opts.body = JSON.stringify(body);
  }
  const r = await fetch(path, opts);
  let j: (T & { ok?: boolean; error?: string }) | null = null;
  try {
    j = (await r.json()) as T & { ok?: boolean; error?: string };
  } catch {
    j = null;
  }
  return {
    status: r.status,
    data: j ?? ({ ok: false, error: `HTTP ${r.status}` } as T & { ok?: boolean; error?: string }),
  };
}

function fmtClock(ts?: number): string {
  if (!ts || !Number.isFinite(ts)) return '';
  const d = new Date(ts * 1000);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

function summarizeQuota(q: QuotaPayload | undefined, t: TranslateFn): QuotaSummary {
  const unknown: QuotaSummary = {
    text: t('quotaUnknown'),
    title: `${t('quota')}\n${t('quotaUnobserved')}\n${t('quotaSource')}`,
    tone: 'idle',
    remainingPct: null,
    stale: false,
    unavailable: true,
    windows: [],
  };
  if (!q) return unknown;

  const now = Date.now();
  const w5 = q.windows?.['5h'];
  const w7 = q.windows?.['7d'];

  const pctOf = (w?: QuotaWindow): number | null => {
    if (!w) return null;
    const n = Number(w.utilization);
    if (!Number.isFinite(n)) return null;
    return Math.max(0, Math.min(100, Math.round(n * 100)));
  };
  const staleOf = (w?: QuotaWindow): boolean => Boolean(w?.resetAt && now >= w.resetAt * 1000);

  const pct5 = pctOf(w5);
  const pct7 = pctOf(w7);
  const anyStale = staleOf(w5) || staleOf(w7);

  const windows: Array<QuotaSummary['windows'][number]> = [];
  const tip = [t('quota'), t('quotaSource')];

  const pushWin = (key: string, label: string, w: QuotaWindow | undefined, usedPct: number | null) => {
    if (!w || usedPct === null) return;
    const isStale = staleOf(w);
    const resetText = w.resetAt ? `${t('quotaReset')} ${fmtClock(w.resetAt)}` : undefined;
    const observedText = w.observedAt ? `${t('quotaObserved')} ${fmtClock(w.observedAt / 1000)}` : undefined;
    const parts = [
      `${label}: ${t('quotaUsed')} ${usedPct}%`,
      resetText,
      observedText,
      isStale ? t('quotaStale') : undefined,
    ].filter(Boolean);
    tip.push(parts.join(' · '));
    windows.push({
      key,
      label,
      usedPct,
      remainingPct: Math.max(0, 100 - usedPct),
      resetText,
      observedText,
      stale: isStale,
    });
  };

  pushWin('5h', t('quota5h'), w5, pct5);
  pushWin('7d', t('quota7d'), w7, pct7);

  if (q.exhausted === true) {
    const waited = Boolean(q.retryAfter && q.at && now > q.at + q.retryAfter * 1000);
    let text = waited ? t('quotaMaybeBack') : t('quotaExhausted');
    if (!waited && q.retryAfter) {
      text += ` · ${Math.ceil(q.retryAfter / 60)}${t('quotaWait')}`;
    }
    if (q.retryAfter) tip.push(`${Math.ceil(q.retryAfter / 60)} ${t('quotaWait')}`);
    return {
      text,
      title: tip.join('\n'),
      tone: waited ? 'warn' : 'error',
      remainingPct: 0,
      stale: waited,
      unavailable: false,
      windows,
    };
  }

  if (pct5 === null && pct7 === null) return unknown;

  const parts: string[] = [];
  if (pct5 !== null) parts.push(`5h ${pct5}%`);
  if (pct7 !== null) parts.push(`7d ${pct7}%`);
  if (anyStale) parts.push(t('quotaStale'));

  const minRemaining = Math.min(...windows.map((w) => w.remainingPct));
  const tone: Tone = resolveQuotaTone(minRemaining, { stale: anyStale });
  return {
    text: parts.join(' · '),
    title: tip.join('\n'),
    tone,
    remainingPct: minRemaining,
    stale: anyStale,
    unavailable: false,
    windows,
  };
}

const mutedCaptionStyle = {
  margin: 0,
  fontSize: 'var(--dpui-fs-xs)',
  color: 'var(--dpui-muted)',
  lineHeight: 1.5,
} as const;

function QuotaWindowsView({
  summary,
  t,
  showSource = true,
}: {
  readonly summary: QuotaSummary;
  readonly t: TranslateFn;
  readonly showSource?: boolean;
}) {
  return (
    <Stack gap="10px">
      {summary.windows.length > 0 ? (
        summary.windows.map((w) => (
          <QuotaProgressBar
            key={w.key}
            label={w.label}
            valueText={`${t('quotaUsed')} ${w.usedPct}%${w.stale ? ` · ${t('quotaStale')}` : ''}`}
            subtitle={[w.resetText, w.observedText].filter(Boolean).join(' · ') || undefined}
            percent={w.remainingPct}
            stale={w.stale}
            tone={resolveQuotaTone(w.remainingPct, { stale: w.stale })}
          />
        ))
      ) : (
        <span style={mutedCaptionStyle}>{t('quotaUnobserved')}</span>
      )}
      {showSource ? <span style={mutedCaptionStyle}>{t('quotaSource')}</span> : null}
    </Stack>
  );
}

function samePicked(a: Record<string, boolean>, b: Record<string, boolean>): boolean {
  const keysA = Object.keys(a).filter((k) => a[k]).sort();
  const keysB = Object.keys(b).filter((k) => b[k]).sort();
  if (keysA.length !== keysB.length) return false;
  return keysA.every((k, i) => k === keysB[i]);
}

type HduhelpPanelProps = DshSettingsPageProps & {
  readonly t?: TranslateFn;
};

function HduhelpPanel(props: HduhelpPanelProps) {
  const t = props.t ?? fallbackTranslate;
  const readOnly = 'form' in props && props.form ? !props.form.state.writable : false;

  const [tab, setTab] = useState<'account' | 'models'>('account');
  const [state, setState] = useState<StatusPayload | null>(null);
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [busy, setBusy] = useState('');
  const [msg, setMsg] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);
  const [models, setModels] = useState<ModelsPayload | null>(null);
  const [baselinePicked, setBaselinePicked] = useState<Record<string, boolean>>({});
  const [picked, setPicked] = useState<Record<string, boolean>>({});
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    const r = await call<StatusPayload>('/__hduhelp/status');
    if (r.data?.ok) setState(r.data);
  }, []);

  const loadModels = useCallback(async () => {
    setBusy('models');
    try {
      const r = await call<ModelsPayload>('/__hduhelp/models');
      const d = r.data;
      if (d?.ok) {
        setModels(d);
        const sel: Record<string, boolean> = {};
        for (const m of d.models ?? []) {
          if (m.selected) sel[m.id] = true;
        }
        setBaselinePicked(sel);
        setPicked(sel);
      } else {
        setMsg({ kind: 'error', text: d?.error ?? `HTTP ${d?.status ?? r.status}` });
      }
    } finally {
      setBusy('');
    }
  }, []);

  useEffect(() => {
    void load();
    const timer = setInterval(() => {
      void load();
    }, 6000);
    return () => clearInterval(timer);
  }, [load]);

  const loggedIn = Boolean(state?.loggedIn);
  useEffect(() => {
    if (loggedIn && !models) void loadModels();
  }, [loggedIn, models, loadModels]);

  const doLogin = async () => {
    if (!user.trim() || !pass) {
      setMsg({ kind: 'error', text: t('errMissing') });
      return;
    }
    setBusy('login');
    setMsg(null);
    try {
      const r = await call<StatusPayload>('/__hduhelp/login', 'POST', {
        user: user.trim(),
        pass,
      });
      if (r.data?.ok) {
        setState(r.data);
        setPass('');
        setMsg({ kind: 'ok', text: `${t('statusOk')} · ${r.data.user ?? ''}` });
      } else {
        setMsg({ kind: 'error', text: r.data?.error ?? t('fail') });
      }
    } catch (error) {
      setMsg({ kind: 'error', text: error instanceof Error ? error.message : String(error) });
    } finally {
      setBusy('');
    }
  };

  const doLogout = async () => {
    setBusy('logout');
    setMsg(null);
    try {
      const r = await call<StatusPayload>('/__hduhelp/logout', 'POST', {});
      if (r.data?.ok) setState(r.data);
      setModels(null);
      setBaselinePicked({});
      setPicked({});
    } finally {
      setBusy('');
    }
  };

  const doRenew = async () => {
    setBusy('refresh');
    try {
      const r = await call<StatusPayload>('/__hduhelp/refresh', 'POST', {});
      if (r.data?.ok) {
        setState(r.data);
        setMsg(null);
      } else if (r.data?.error) {
        setMsg({ kind: 'error', text: r.data.error });
      }
      await load();
    } finally {
      setBusy('');
    }
  };

  const doRefreshQuota = async () => {
    setBusy('quota');
    try {
      await load();
    } finally {
      setBusy('');
    }
  };

  const saveSelection = async () => {
    setSaving(true);
    try {
      const ids = Object.keys(picked).filter((k) => picked[k]);
      const r = await call<{ selectedCount?: number; rejected?: string[] }>(
        '/__hduhelp/models/selection',
        'POST',
        { ids },
      );
      if (r.data?.ok) {
        const extra =
          r.data.rejected && r.data.rejected.length
            ? ` · ${r.data.rejected.length} ${t('selectionRejected')}`
            : '';
        setMsg({
          kind: 'ok',
          text: `${t('selectionSaved')} · ${r.data.selectedCount ?? 0}${extra}`,
        });
        await loadModels();
        await load();
      } else {
        setMsg({ kind: 'error', text: r.data?.error ?? t('fail') });
      }
    } finally {
      setSaving(false);
    }
  };

  const qv = useMemo(() => summarizeQuota(state?.quota, t), [state?.quota, t]);
  const modelsDirty = !samePicked(picked, baselinePicked);

  const enabledIds = useMemo(
    () => new Set(Object.keys(picked).filter((k) => picked[k])),
    [picked],
  );

  const modelItems: ModelItem[] = useMemo(
    () =>
      (models?.models ?? []).map((m) => {
        const tags: Array<string | ModelTagSpec> = [
          m.contextWindow ? `${Math.round(m.contextWindow / 1000)}k` : t('ctxUndeclared'),
        ];

        if (m.visionConflict) {
          tags.push({ label: t('visionConflict'), tone: 'warn' });
        } else if (m.vision === true) {
          tags.push({ label: t('visionYes'), tone: 'ok' });
        } else if (m.vision === false) {
          tags.push({ label: t('visionNo'), tone: 'idle' });
        } else {
          tags.push({ label: t('visionUnknown'), tone: 'idle' });
        }

        if (m.functionCall === false) {
          tags.push({ label: t('toolsNo'), tone: 'error' });
        } else if (m.functionCall === null) {
          tags.push({ label: t('toolsUnknown'), tone: 'warn' });
        }

        if (m.reasoningLevels && m.reasoningLevels.length > 0) {
          tags.push({
            label: `${t('reasoningPrefix')} ${m.reasoningLevels.join('/')}`,
            tone: 'brand',
          });
        }

        return {
          id: m.id,
          name: m.name && m.name !== m.id ? `${m.name} (${m.id})` : m.id,
          tags,
          disabled: !loggedIn || saving || readOnly,
        };
      }),
    [models?.models, loggedIn, saving, readOnly, t],
  );

  const selectedCount = enabledIds.size;

  return (
    <SettingsPage title={t('title')} description={t('intro')} readOnly={readOnly}>
      <SettingsTabs
        value={tab}
        onChange={setTab}
        ariaLabel={t('nav')}
        tabs={[
          {
            id: 'account',
            label: t('tabAccount'),
            content: (
              <Stack gap="16px">
                {msg ? <Notice kind={msg.kind}>{msg.text}</Notice> : null}
                {!msg && state?.lastError ? (
                  <Notice kind="error">{`${t('lastFail')}${state.lastError}`}</Notice>
                ) : null}

                <SettingsGroup title={t('groupAccount')}>
                  <SettingsRow
                    title={
                      <Row gap="8px" wrap>
                        <StatusDot tone={loggedIn ? 'ok' : 'idle'} />
                        <span>{state?.user || (loggedIn ? t('statusOk') : t('statusNo'))}</span>
                        <Tag tone={loggedIn ? 'ok' : 'idle'}>
                          {loggedIn ? t('statusOk') : t('statusNo')}
                        </Tag>
                        {state?.loginInflight ? <Tag tone="warn">{t('loggingIn')}</Tag> : null}
                        {state?.renewing ? <Tag tone="warn">{t('renewing')}</Tag> : null}
                      </Row>
                    }
                    description={
                      loggedIn && state?.expiresAt
                        ? `${t('expiresAt')} ${fmtClock(Number(state.expiresAt) / 1000)}`
                        : undefined
                    }
                    control={
                      loggedIn ? (
                        <Row gap="8px">
                          <Button
                            size="sm"
                            loading={busy === 'refresh'}
                            disabled={busy === 'refresh'}
                            onClick={() => {
                              void doRenew();
                            }}
                          >
                            {busy === 'refresh' ? t('renewing') : t('refresh')}
                          </Button>
                          <ConfirmButton
                            size="sm"
                            label={t('logout')}
                            confirmLabel={t('confirmLogout')}
                            disabled={busy === 'logout'}
                            onConfirm={() => {
                              void doLogout();
                            }}
                          />
                        </Row>
                      ) : undefined
                    }
                  />

                  {!loggedIn ? (
                    <>
                      <SettingsRow
                        sub
                        title={t('user')}
                        controlWidth="wide"
                        control={
                          <TextInput
                            placeholder={t('user')}
                            value={user}
                            autoComplete="username"
                            onChange={(e) => setUser(e.target.value)}
                          />
                        }
                      />
                      <SettingsRow
                        sub
                        title={t('pass')}
                        controlWidth="wide"
                        control={
                          <SecretInput
                            placeholder={t('pass')}
                            value={pass}
                            autoComplete="current-password"
                            showLabel={t('showSecret')}
                            hideLabel={t('hideSecret')}
                            onChange={(e) => setPass(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') void doLogin();
                            }}
                          />
                        }
                      />
                      <SettingsRow
                        sub
                        title={t('login')}
                        control={
                          <Button
                            variant="primary"
                            size="sm"
                            loading={busy === 'login'}
                            disabled={busy === 'login'}
                            onClick={() => {
                              void doLogin();
                            }}
                          >
                            {busy === 'login' ? t('loggingIn') : t('login')}
                          </Button>
                        }
                      />
                    </>
                  ) : null}
                </SettingsGroup>

                {state?.provider ? (
                  <SettingsGroup title={t('groupProvider')}>
                    <SettingsRow
                      title={
                        <Row gap="8px" wrap>
                          <Tag tone={state.provider.registered ? 'ok' : 'warn'}>
                            {`${state.provider.registered ? t('providerOk') : t('providerNo')} · ${state.provider.id ?? 'hduhelp'}`}
                          </Tag>
                          <span style={mutedCaptionStyle}>
                            {`${state.provider.models ?? 0} ${t('providerModels')}`}
                          </span>
                        </Row>
                      }
                      description={t('providerHint')}
                      note={loggedIn && !state.provider.models ? t('providerNoneSelected') : undefined}
                      noteTone="warn"
                      control={
                        loggedIn ? (
                          <Button size="sm" onClick={() => setTab('models')}>
                            {t('manageModels')}
                          </Button>
                        ) : undefined
                      }
                    />
                  </SettingsGroup>
                ) : null}

                {loggedIn ? (
                  <SettingsGroup title={t('quota')}>
                    <SettingsRow
                      title={t('quotaOverview')}
                      description={t('quotaSource')}
                      layout="block"
                      control={
                        <Button
                          size="sm"
                          loading={busy === 'quota'}
                          disabled={busy === 'quota'}
                          onClick={() => {
                            void doRefreshQuota();
                          }}
                        >
                          {busy === 'quota' ? t('refreshing') : t('refreshQuota')}
                        </Button>
                      }
                    >
                      <QuotaWindowsView summary={qv} t={t} showSource={false} />
                    </SettingsRow>
                  </SettingsGroup>
                ) : null}
              </Stack>
            ),
          },
          {
            id: 'models',
            label: t('tabModels'),
            badge: models ? `${selectedCount}/${models.total ?? modelItems.length}` : undefined,
            content: (
              <Stack gap="12px">
                {msg ? <Notice kind={msg.kind}>{msg.text}</Notice> : null}
                <p style={mutedCaptionStyle}>
                  {`${t('capDeclared')} · ${t('visionUnknown')} / ${t('ctxUndeclared')}`}
                </p>
                <p style={mutedCaptionStyle}>{t('selectionHint')}</p>
                <ModelList
                  models={modelItems}
                  enabledIds={enabledIds}
                  searchable={modelItems.length > 0}
                  searchPlaceholder={t('searchModels')}
                  refreshing={busy === 'models'}
                  onRefresh={
                    loggedIn && !readOnly
                      ? () => {
                          void loadModels();
                        }
                      : undefined
                  }
                  refreshLabel={t('refreshQuota')}
                  refreshingLabel={t('refreshing')}
                  enableAllLabel={t('selectAll')}
                  disableAllLabel={t('selectNone')}
                  clearLabel={t('clear')}
                  emptyState={t('noModels')}
                  noMatchesState={t('noMatches')}
                  onBatchToggle={
                    loggedIn && !saving && !readOnly
                      ? (ids, nextEnabled) => {
                          setPicked((prev) => {
                            const next = { ...prev };
                            for (const id of ids) {
                              if (nextEnabled) next[id] = true;
                              else delete next[id];
                            }
                            return next;
                          });
                        }
                      : undefined
                  }
                  onToggle={(id, nextEnabled) => {
                    if (!loggedIn || saving || readOnly) return;
                    setPicked((prev) => {
                      const next = { ...prev };
                      if (nextEnabled) next[id] = true;
                      else delete next[id];
                      return next;
                    });
                  }}
                />
                <DirtyBar
                  dirty={modelsDirty}
                  saving={saving}
                  disabled={readOnly}
                  saveLabel={t('saveSelection')}
                  savingLabel={t('saving')}
                  discardLabel={t('discard')}
                  onSave={() => {
                    void saveSelection();
                  }}
                  onDiscard={() => setPicked(baselinePicked)}
                >
                  {`${t('selectedCount')} ${selectedCount}/${models?.total ?? modelItems.length}`}
                </DirtyBar>
              </Stack>
            ),
          },
        ]}
      />
    </SettingsPage>
  );
}

interface DirectoryStoreLike {
  getSnapshot(): { current?: { provider?: string } } | undefined;
  subscribe(fn: () => void): () => void;
}

interface QuotaChipProps extends DshComposerSlotProps {
  readonly t?: TranslateFn;
  readonly directory?: DirectoryStoreLike | null;
}

function QuotaChip({ t = fallbackTranslate, directory = null }: QuotaChipProps) {
  const [provider, setProvider] = useState<string | null>(null);
  const [data, setData] = useState<{
    ok: boolean;
    quota?: QuotaPayload;
    loggedIn: boolean;
  } | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (!directory || typeof directory.getSnapshot !== 'function') return;
    let alive = true;
    const read = () => {
      let snap: { current?: { provider?: string } } | undefined;
      try {
        snap = directory.getSnapshot();
      } catch {
        snap = undefined;
      }
      const next = snap?.current?.provider ?? null;
      if (alive) setProvider(next);
    };
    read();
    let unsub: (() => void) | undefined;
    try {
      unsub = directory.subscribe(read);
    } catch {
      unsub = undefined;
    }
    return () => {
      alive = false;
      if (typeof unsub === 'function') {
        try {
          unsub();
        } catch {
          /* ignore */
        }
      }
    };
  }, [directory]);

  const active = provider === 'hduhelp';

  useEffect(() => {
    if (!active) return;
    let alive = true;
    let since = -1;

    const applyResp = (
      r: { data?: { ok?: boolean; seq?: number; quota?: QuotaPayload; loggedIn?: boolean } } | null,
    ) => {
      if (!alive || !r?.data?.ok) return;
      if (typeof r.data.seq === 'number') since = r.data.seq;
      setData({ ok: true, quota: r.data.quota, loggedIn: Boolean(r.data.loggedIn) });
    };

    const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    const run = async () => {
      try {
        applyResp(await call('/__hduhelp/quota'));
      } catch {
        /* fallback to loop */
      }
      while (alive) {
        let r: {
          status: number;
          data?: { ok?: boolean; seq?: number; quota?: QuotaPayload; loggedIn?: boolean };
        } | null = null;
        try {
          r = await call(`/__hduhelp/quota/wait?since=${since}`);
        } catch {
          r = null;
        }
        if (!alive) return;
        if (r && r.status === 200) {
          applyResp(r);
          continue;
        }
        await wait(3000);
      }
    };
    void run();
    return () => {
      alive = false;
    };
  }, [active]);

  if (!active || !data || !data.loggedIn) return null;

  const summary = summarizeQuota(data.quota, t);

  const handleRefresh = async () => {
    if (refreshing) return;
    setRefreshing(true);
    try {
      const r = await call<{ quota?: QuotaPayload; loggedIn?: boolean }>('/__hduhelp/quota');
      if (r.data?.ok) {
        setData({ ok: true, quota: r.data.quota, loggedIn: Boolean(r.data.loggedIn) });
      }
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <ComposerQuotaPill
      label={`${t('quotaLabel')} · ${summary.text}`}
      title={t('nav')}
      ariaLabel={`${t('quotaLabel')} ${summary.text}`}
      percent={summary.remainingPct}
      tone={summary.tone}
      stale={summary.stale}
      unavailable={summary.unavailable}
      onRefresh={() => {
        void handleRefresh();
      }}
      refreshing={refreshing}
      refreshLabel={t('refreshQuota')}
      closeLabel={t('close')}
    >
      <QuotaWindowsView summary={summary} t={t} />
    </ComposerQuotaPill>
  );
}

interface ClientContext extends DshClientContext {
  readonly effect?: (fn: () => (() => void) | void, label?: string) => unknown;
  readonly locale: {
    register(namespace: string, bundles: Record<string, Record<string, string>>): () => void;
    bind(namespace: string): TranslateFn;
  };
  readonly modelDirectories?: {
    directoryFor(sessionId: string): { store: DirectoryStoreLike };
  };
}

export const name = PLUGIN_ID;
export const inject = ['slots', 'locale'] as const;

export function apply(ctx: ClientContext): void {
  if (!ctx.locale || typeof ctx.locale.register !== 'function' || typeof ctx.inject !== 'function') {
    try {
      console.warn('[dsh-hduhelp-ai] 缺少 slots/locale，跳过设置面板');
    } catch {
      /* ignore */
    }
    return;
  }

  ctx.effect?.(() => ctx.locale.register(NS, { zh, en }), 'dsh-hduhelp-ai: locale');
  const t = ctx.locale.bind(NS);
  const messages = () => buildUiMessages(t);

  const disposeSettings = registerProviderSettings(
    ctx,
    {
      id: 'hduhelp-ai',
      order: 46,
      label: () => t('nav'),
      icon: HduhelpIcon,
      bundleKey: PLUGIN_ID,
      locale: NS,
      messages,
      inject: () => ({ t }),
    },
    HduhelpPanel,
  );

  const quotaFiber = ctx.inject(['slots', 'modelDirectories'], (scope) => {
    const models = (scope as unknown as ClientContext).modelDirectories;
    return registerComposerQuotaSlot(
      scope as unknown as DshClientContext,
      {
        id: 'hduhelp-ai-quota',
        order: 1006,
        locale: NS,
        messages,
        inject: (sessionId: string) => {
          let directory: DirectoryStoreLike | null = null;
          try {
            directory = models?.directoryFor(sessionId).store ?? null;
          } catch {
            directory = null;
          }
          return { t, directory };
        },
      },
      QuotaChip,
    );
  });

  ctx.effect?.(
    () => () => {
      quotaFiber.dispose();
      disposeSettings();
    },
    'dsh-hduhelp-ai: slots',
  );
}
