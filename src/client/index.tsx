import React from 'react';
import {
  Button,
  Card,
  ComposerQuotaPill,
  ConfirmButton,
  DirtyBar,
  Field,
  KeyValueRow,
  ModelList,
  Notice,
  ProviderShell,
  QuotaProgressBar,
  StatusDot,
  Tag,
  TextInput,
  registerComposerQuotaSlot,
  registerProviderSettings,
  resolveQuotaTone,
  setPortalRequire,
  type ModelListItem,
  type QuotaMiniBar,
  type SlotsServiceLike,
  type Tone,
} from 'dsh-provider-ui';

const NS = 'hduhelp-ai';

const zh: Record<string, string> = {
  nav: '杭电助手 AI',
  title: '杭电助手 AI · DSH 模型接入',
  intro: '用杭电统一身份认证（学号 + 密码）登录后，插件把杭电助手的 AI 模型注册进 DSH 模型列表，仅供账号所有者本人使用。',
  tabAccount: '账号与额度',
  tabModels: '模型',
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
  searchModels: '搜索模型 id / 名称',
  selectionSaved: '已保存',
  selectionRejected: '个 id 不在上游目录里，已忽略',
  selectionHint: '没勾选任何模型时，模型选择器里不会出现「杭电助手」；未勾选的模型直接调用会报错。',
  noModels: '暂无可用模型，请先登录后刷新。',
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
  searchModels: 'Search model id / name',
  selectionSaved: 'Saved',
  selectionRejected: 'ids are not in the upstream catalog and were ignored',
  selectionHint: 'With no model selected, HDUHelp will not appear in the model selector; calling an unselected model fails.',
  noModels: 'No models available. Sign in and refresh to load the catalog.',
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
  readonly stale: boolean;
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
    stale: true,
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
    const parts = [`${label}: ${t('quotaUsed')} ${usedPct}%`, resetText, observedText, isStale ? t('quotaStale') : undefined].filter(Boolean);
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
      stale: waited,
      windows,
    };
  }

  if (pct5 === null && pct7 === null) return unknown;

  const parts: string[] = [];
  if (pct5 !== null) parts.push(`5h ${pct5}%`);
  if (pct7 !== null) parts.push(`7d ${pct7}%`);
  if (anyStale) parts.push(t('quotaStale'));

  const minRemaining = Math.min(...windows.map((w) => w.remainingPct));
  const tone: Tone = anyStale ? 'idle' : resolveQuotaTone(minRemaining);
  return {
    text: parts.join(' · '),
    title: tip.join('\n'),
    tone,
    stale: anyStale,
    windows,
  };
}

function QuotaWindowsView({ summary, t }: { readonly summary: QuotaSummary; readonly t: TranslateFn }) {
  return (
    <div style={{ display: 'grid', gap: '8px' }}>
      {summary.windows.length > 0 ? (
        summary.windows.map((w) => (
          <div key={w.key} style={{ display: 'grid', gap: '3px' }}>
            <KeyValueRow
              label={w.label}
              value={`${t('quotaUsed')} ${w.usedPct}%${w.stale ? ` · ${t('quotaStale')}` : ''}`}
            />
            <QuotaProgressBar
              pct={w.remainingPct}
              tone={w.stale ? 'idle' : resolveQuotaTone(w.remainingPct)}
              label={w.label}
            />
            {w.resetText || w.observedText ? (
              <div className="dpui-field-desc">
                {[w.resetText, w.observedText].filter(Boolean).join(' · ')}
              </div>
            ) : null}
          </div>
        ))
      ) : (
        <span className="dpui-field-desc">{t('quotaUnobserved')}</span>
      )}
      <span className="dpui-field-desc">{t('quotaSource')}</span>
    </div>
  );
}

function samePicked(a: Record<string, boolean>, b: Record<string, boolean>): boolean {
  const keysA = Object.keys(a).filter((k) => a[k]).sort();
  const keysB = Object.keys(b).filter((k) => b[k]).sort();
  if (keysA.length !== keysB.length) return false;
  return keysA.every((k, i) => k === keysB[i]);
}

function HduhelpPanel({ t }: { readonly t: TranslateFn }) {
  const [tab, setTab] = React.useState<'account' | 'models'>('account');
  const [state, setState] = React.useState<StatusPayload | null>(null);
  const [user, setUser] = React.useState('');
  const [pass, setPass] = React.useState('');
  const [busy, setBusy] = React.useState('');
  const [msg, setMsg] = React.useState<{ kind: 'ok' | 'error'; text: string } | null>(null);
  const [models, setModels] = React.useState<ModelsPayload | null>(null);
  const [baselinePicked, setBaselinePicked] = React.useState<Record<string, boolean>>({});
  const [picked, setPicked] = React.useState<Record<string, boolean>>({});
  const [saving, setSaving] = React.useState(false);

  const load = React.useCallback(async () => {
    const r = await call<StatusPayload>('/__hduhelp/status');
    if (r.data?.ok) setState(r.data);
  }, []);

  const loadModels = React.useCallback(async () => {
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

  React.useEffect(() => {
    void load();
    const timer = setInterval(() => {
      void load();
    }, 6000);
    return () => clearInterval(timer);
  }, [load]);

  const loggedIn = Boolean(state?.loggedIn);
  React.useEffect(() => {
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

  const qv = summarizeQuota(state?.quota, t);
  const modelsDirty = !samePicked(picked, baselinePicked);

  const modelItems: ModelListItem[] = (models?.models ?? []).map((m) => {
    const visionLabel = m.visionConflict
      ? t('visionConflict')
      : m.vision === true
        ? t('visionYes')
        : m.vision === false
          ? t('visionNo')
          : t('visionUnknown');
    const meta: string[] = [
      m.contextWindow ? `${Math.round(m.contextWindow / 1000)}k` : t('ctxUndeclared'),
      visionLabel,
    ];
    if (m.functionCall === false) meta.push(t('toolsNo'));
    if (m.functionCall === null) meta.push(t('toolsUnknown'));
    if (m.reasoningLevels && m.reasoningLevels.length > 0) {
      meta.push(`思考 ${m.reasoningLevels.join('/')}`);
    }
    return {
      id: m.id,
      name: m.name && m.name !== m.id ? `${m.name} (${m.id})` : m.id,
      enabled: Boolean(picked[m.id]),
      meta,
      badges:
        m.functionCall === false ? [{ label: t('toolsNo'), tone: 'error' as const }] : undefined,
    };
  });

  const selectedCount = Object.values(picked).filter(Boolean).length;

  return (
    <ProviderShell
      title={t('title')}
      subtitle={t('intro')}
      activeTab={tab}
      onTabChange={setTab}
      tabs={[
        {
          id: 'account',
          label: t('tabAccount'),
          content: (
            <>
              {msg ? <Notice kind={msg.kind}>{msg.text}</Notice> : null}
              {!msg && state?.lastError ? (
                <Notice kind="error">{`${t('lastFail')}${state.lastError}`}</Notice>
              ) : null}

              <Card active={loggedIn}>
                <div className="dpui-row-between">
                  <div className="dpui-row">
                    <StatusDot tone={loggedIn ? 'ok' : 'idle'} />
                    <strong>{state?.user ?? (loggedIn ? t('statusOk') : t('statusNo'))}</strong>
                    <Tag tone={loggedIn ? 'ok' : 'default'}>
                      {loggedIn ? t('statusOk') : t('statusNo')}
                    </Tag>
                    {state?.loginInflight ? <Tag tone="warn">{t('loggingIn')}</Tag> : null}
                    {state?.renewing ? <Tag tone="warn">{t('renewing')}</Tag> : null}
                  </div>
                  <div className="dpui-row">
                    {loggedIn ? (
                      <>
                        <Button disabled={busy === 'refresh'} onClick={() => { void doRenew(); }}>
                          {busy === 'refresh' ? t('renewing') : t('refresh')}
                        </Button>
                        <ConfirmButton
                          label={t('logout')}
                          confirmLabel={t('confirmLogout')}
                          disabled={busy === 'logout'}
                          onConfirm={() => { void doLogout(); }}
                        />
                      </>
                    ) : null}
                  </div>
                </div>

                {loggedIn && state?.expiresAt ? (
                  <KeyValueRow
                    label={t('expiresAt')}
                    value={fmtClock(Number(state.expiresAt) / 1000)}
                  />
                ) : null}

                {!loggedIn ? (
                  <div style={{ display: 'grid', gap: '10px' }}>
                    <div className="dpui-grid-2">
                      <Field label={t('user')}>
                        <TextInput
                          placeholder={t('user')}
                          value={user}
                          autoComplete="username"
                          onChange={(e) => setUser(e.target.value)}
                        />
                      </Field>
                      <Field label={t('pass')}>
                        <TextInput
                          type="password"
                          placeholder={t('pass')}
                          value={pass}
                          autoComplete="current-password"
                          onChange={(e) => setPass(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') void doLogin();
                          }}
                        />
                      </Field>
                    </div>
                    <div className="dpui-row">
                      <Button
                        variant="primary"
                        disabled={busy === 'login'}
                        onClick={() => { void doLogin(); }}
                      >
                        {busy === 'login' ? t('loggingIn') : t('login')}
                      </Button>
                    </div>
                  </div>
                ) : null}
              </Card>

              {state?.provider ? (
                <Card>
                  <div className="dpui-row-between">
                    <div className="dpui-row">
                      <Tag tone={state.provider.registered ? 'ok' : 'warn'}>
                        {`${state.provider.registered ? t('providerOk') : t('providerNo')} · ${state.provider.id ?? 'hduhelp'}`}
                      </Tag>
                      <span className="dpui-muted">
                        {`${state.provider.models ?? 0} ${t('providerModels')}`}
                      </span>
                    </div>
                    {loggedIn ? (
                      <Button onClick={() => setTab('models')}>{t('manageModels')}</Button>
                    ) : null}
                  </div>
                  <p className="dpui-muted">{t('providerHint')}</p>
                  {loggedIn && !state.provider.models ? (
                    <Notice kind="warn">{t('providerNoneSelected')}</Notice>
                  ) : null}
                  {loggedIn ? <QuotaWindowsView summary={qv} t={t} /> : null}
                </Card>
              ) : null}
            </>
          ),
        },
        {
          id: 'models',
          label: t('tabModels'),
          badge: models ? `${selectedCount}/${models.total ?? modelItems.length}` : undefined,
          content: (
            <>
              {msg ? <Notice kind={msg.kind}>{msg.text}</Notice> : null}
              <p className="dpui-muted">{`${t('capDeclared')} · ${t('visionUnknown')} / ${t('ctxUndeclared')}`}</p>
              <ModelList
                items={modelItems}
                disabled={!loggedIn || saving}
                hint={t('selectionHint')}
                emptyText={t('noModels')}
                searchPlaceholder={t('searchModels')}
                searchable={modelItems.length > 0}
                refreshing={busy === 'models'}
                onRefresh={loggedIn ? () => { void loadModels(); } : undefined}
                refreshLabel={t('refreshQuota')}
                refreshingLabel={t('refreshing')}
                onSelectAll={
                  loggedIn
                    ? () => {
                        const all: Record<string, boolean> = {};
                        for (const m of models?.models ?? []) all[m.id] = true;
                        setPicked(all);
                      }
                    : undefined
                }
                onSelectNone={loggedIn ? () => setPicked({}) : undefined}
                selectAllLabel={t('selectAll')}
                selectNoneLabel={t('selectNone')}
                onToggle={(id, nextEnabled) => {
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
                hint={`${t('selectedCount')} ${selectedCount}/${models?.total ?? modelItems.length}`}
                saveLabel={t('saveSelection')}
                savingLabel={t('saving')}
                discardLabel={t('discard')}
                onSave={() => { void saveSelection(); }}
                onDiscard={() => setPicked(baselinePicked)}
              />
            </>
          ),
        },
      ]}
    />
  );
}

interface DirectoryStoreLike {
  getSnapshot(): { current?: { provider?: string } } | undefined;
  subscribe(fn: () => void): () => void;
}

function QuotaChip({
  t,
  directory,
}: {
  readonly t: TranslateFn;
  readonly directory: DirectoryStoreLike | null;
}) {
  const [provider, setProvider] = React.useState<string | null>(null);
  const [data, setData] = React.useState<{
    ok: boolean;
    quota?: QuotaPayload;
    loggedIn: boolean;
  } | null>(null);
  const [refreshing, setRefreshing] = React.useState(false);

  React.useEffect(() => {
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

  React.useEffect(() => {
    if (!active) return;
    let alive = true;
    let since = -1;

    const applyResp = (r: { data?: { ok?: boolean; seq?: number; quota?: QuotaPayload; loggedIn?: boolean } } | null) => {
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
        let r: { status: number; data?: { ok?: boolean; seq?: number; quota?: QuotaPayload; loggedIn?: boolean } } | null = null;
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
  const miniBars: QuotaMiniBar[] = summary.windows.map((w) => ({
    pct: w.remainingPct,
    tone: w.stale ? 'idle' : resolveQuotaTone(w.remainingPct),
    label: w.label,
  }));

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
      label={t('quotaLabel')}
      value={summary.text}
      ariaLabel={`${t('quotaLabel')} ${summary.text}`}
      title={summary.title}
      tone={summary.tone}
      dot={miniBars.length === 0}
      miniBars={miniBars}
      stale={summary.stale}
      popoverTitle={t('nav')}
      onRefresh={() => { void handleRefresh(); }}
      refreshing={refreshing}
      refreshLabel={t('refreshQuota')}
      refreshingLabel={t('refreshing')}
      closeLabel={t('close')}
    >
      <QuotaWindowsView summary={summary} t={t} />
    </ComposerQuotaPill>
  );
}

interface ClientContext {
  effect(fn: () => (() => void) | void, label?: string): unknown;
  inject(deps: string[], fn: (scope: ClientContext) => void): void;
  slots: SlotsServiceLike;
  locale: {
    register(namespace: string, bundles: Record<string, Record<string, string>>): () => void;
    bind(namespace: string): TranslateFn;
  };
  modelDirectories?: {
    directoryFor(sessionId: string): { store: DirectoryStoreLike };
  };
}

export const name = 'dsh-hduhelp-ai';
export const inject = ['slots', 'locale'] as const;
export const __setOptionalRequire = setPortalRequire;

export function apply(ctx: ClientContext): void {
  if (!ctx.slots || !ctx.locale || typeof ctx.locale.register !== 'function') {
    try {
      console.warn('[dsh-hduhelp-ai] 缺少 slots/locale，跳过设置面板');
    } catch {
      /* ignore */
    }
    return;
  }

  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'dsh-hduhelp-ai: locale');
  const t = ctx.locale.bind(NS);

  ctx.inject(['slots', 'modelDirectories'], (scope) => {
    const models = scope.modelDirectories;
    registerComposerQuotaSlot(
      scope,
      {
        id: 'hduhelp-ai-quota',
        order: 1006,
        locale: NS,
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

  registerProviderSettings(
    ctx,
    {
      id: 'hduhelp-ai',
      order: 46,
      label: () => t('nav'),
      locale: NS,
      inject: () => ({ t }),
    },
    HduhelpPanel,
  );
}
