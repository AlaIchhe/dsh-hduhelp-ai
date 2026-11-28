// Generated from src/client/index.tsx via scripts/build-client.mjs — do not edit directly.
(function (root) {
  if (!root || !root.__ModuleLoader__ || typeof root.__ModuleLoader__.load !== "function") return;
  root.__ModuleLoader__.load({
    id: "dsh-hduhelp-ai",
    factory: function (require) {
      var module = { exports: {} };
      var exports = module.exports;
      var __optionalRequire = function (id) { try { return require(id); } catch (_) { return undefined; } };
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  __setOptionalRequire: () => __setOptionalRequire,
  apply: () => apply,
  inject: () => inject,
  name: () => name
});
module.exports = __toCommonJS(index_exports);
var import_react5 = __toESM(require("react"), 1);

// node_modules/dsh-provider-ui/dist/styles.js
var PROVIDER_UI_STYLE_VERSION = "v1";
var STYLE_ATTR = "data-dpui-style";
var REF_ATTR = "data-dpui-refs";
var PROVIDER_UI_STYLES = `
[data-dpui="v1"] {
  display: grid;
  gap: 14px;
  font-size: 13px;
  line-height: 1.5;
  color: var(--dsw-alias-label-primary, inherit);
}
.dpui-shell {
  max-width: 760px;
}
.dpui-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}
.dpui-header-text {
  display: grid;
  gap: 3px;
  min-width: 0;
}
.dpui-title {
  margin: 0;
  font-size: 15px;
  line-height: 1.35;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, inherit);
}
.dpui-subtitle,
.dpui-muted {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--dsw-alias-label-secondary, inherit);
}
.dpui-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  border-bottom: 1px solid var(--dsw-alias-border-l1, rgba(128, 128, 128, .22));
  padding-bottom: 8px;
}
.dpui-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 120ms ease, border-color 120ms ease, color 120ms ease;
}
.dpui-tab:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, rgba(128, 128, 128, .12));
  color: var(--dsw-alias-label-primary, inherit);
}
.dpui-tab[aria-selected="true"] {
  background: var(--dsw-alias-bg-layer-2, rgba(128, 128, 128, .16));
  border-color: var(--dsw-alias-border-l2, rgba(128, 128, 128, .28));
  color: var(--dsw-alias-label-primary, inherit);
}
.dpui-tab:disabled {
  opacity: .45;
  cursor: not-allowed;
}
.dpui-segmented {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 2px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-border-l1, rgba(128, 128, 128, .22));
  background: var(--dsw-alias-bg-layer-2, rgba(128, 128, 128, .08));
}
.dpui-seg-btn {
  border: 1px solid transparent;
  border-radius: 6px;
  padding: 4px 10px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
  cursor: pointer;
  transition: background 120ms ease, color 120ms ease;
}
.dpui-seg-btn:hover:not(:disabled) {
  color: var(--dsw-alias-label-primary, inherit);
}
.dpui-seg-btn[aria-selected="true"] {
  background: var(--dsw-alias-bg-layer-1, rgba(128, 128, 128, .18));
  border-color: var(--dsw-alias-border-l1, rgba(128, 128, 128, .22));
  color: var(--dsw-alias-label-primary, inherit);
  font-weight: 600;
}
.dpui-card {
  border: 1px solid var(--dsw-alias-border-l1, rgba(128, 128, 128, .22));
  border-radius: 10px;
  padding: 12px 14px;
  display: grid;
  gap: 10px;
  background: var(--dsw-alias-bg-layer-1, transparent);
}
.dpui-card[data-active="true"] {
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary, #1677ff) 55%, transparent);
}
.dpui-section {
  display: grid;
  gap: 10px;
}
.dpui-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
.dpui-section-title {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, inherit);
}
.dpui-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.dpui-row-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}
.dpui-kv {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  font-size: 12px;
  line-height: 1.5;
}
.dpui-kv-label {
  color: var(--dsw-alias-label-secondary, inherit);
}
.dpui-kv-value {
  color: var(--dsw-alias-label-primary, inherit);
  font-variant-numeric: tabular-nums;
  font-weight: 500;
}
.dpui-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 5px 12px;
  min-height: 28px;
  box-sizing: border-box;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, .3));
  background: transparent;
  color: var(--dsw-alias-label-primary, inherit);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: background 120ms ease, border-color 120ms ease, opacity 120ms ease;
}
.dpui-btn:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, rgba(128, 128, 128, .12));
}
.dpui-btn:disabled {
  cursor: not-allowed;
  opacity: .5;
}
.dpui-btn[data-variant="primary"] {
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary, #1677ff) 55%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary, #1677ff) 14%, transparent);
  color: var(--dsw-alias-label-primary, inherit);
  font-weight: 600;
}
.dpui-btn[data-variant="primary"]:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary, #1677ff) 22%, transparent);
}
.dpui-btn[data-variant="danger"] {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary, #e5534b) 55%, transparent);
  color: var(--dsw-alias-state-error-primary, #e5534b);
}
.dpui-btn[data-variant="danger"]:hover:not(:disabled),
.dpui-btn[data-variant="danger"][data-confirm="true"] {
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #e5534b) 15%, transparent);
}
.dpui-btn[data-variant="danger"][data-confirm="true"] {
  font-weight: 600;
}
.dpui-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 10px;
  min-height: 26px;
  box-sizing: border-box;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, .28));
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  transition: background 120ms ease, border-color 120ms ease, color 120ms ease;
}
.dpui-chip:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, rgba(128, 128, 128, .12));
  color: var(--dsw-alias-label-primary, inherit);
}
.dpui-chip[aria-pressed="true"] {
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary, #1677ff) 55%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary, #1677ff) 12%, transparent);
  color: var(--dsw-alias-label-primary, inherit);
  font-weight: 600;
}
.dpui-chip:disabled {
  opacity: .5;
  cursor: not-allowed;
}
.dpui-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 1px 8px;
  border-radius: 999px;
  font-size: 11px;
  line-height: 1.5;
  background: var(--dsw-alias-bg-layer-2, rgba(128, 128, 128, .14));
  color: var(--dsw-alias-label-secondary, inherit);
  white-space: nowrap;
}
.dpui-tag[data-tone="brand"] {
  color: var(--dsw-alias-brand-primary, #1677ff);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary, #1677ff) 14%, transparent);
}
.dpui-tag[data-tone="ok"] {
  color: var(--dsw-alias-state-success-primary, #25b879);
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary, #25b879) 14%, transparent);
}
.dpui-tag[data-tone="warn"] {
  color: var(--dsw-alias-state-warn-primary, #d99b28);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary, #d99b28) 14%, transparent);
}
.dpui-tag[data-tone="error"] {
  color: var(--dsw-alias-state-error-primary, #e5534b);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #e5534b) 14%, transparent);
}
.dpui-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex: none;
  background: var(--dsw-alias-state-idle-primary, #8b909a);
}
.dpui-dot[data-tone="ok"] { background: var(--dsw-alias-state-success-primary, #25b879); }
.dpui-dot[data-tone="warn"] { background: var(--dsw-alias-state-warn-primary, #d99b28); }
.dpui-dot[data-tone="error"] { background: var(--dsw-alias-state-error-primary, #e5534b); }
.dpui-dot[data-tone="brand"] { background: var(--dsw-alias-brand-primary, #1677ff); }
.dpui-notice {
  margin: 0;
  padding: 9px 12px;
  border-radius: 9px;
  font-size: 12px;
  line-height: 1.5;
  overflow-wrap: anywhere;
  border-left: 3px solid var(--dsw-alias-brand-primary, #1677ff);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary, #1677ff) 9%, transparent);
  color: var(--dsw-alias-label-primary, inherit);
}
.dpui-notice[data-kind="ok"] {
  border-left-color: var(--dsw-alias-state-success-primary, #25b879);
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary, #25b879) 10%, transparent);
}
.dpui-notice[data-kind="warn"],
.dpui-notice[data-kind="busy"] {
  border-left-color: var(--dsw-alias-state-warn-primary, #d99b28);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary, #d99b28) 10%, transparent);
}
.dpui-notice[data-kind="error"] {
  border-left-color: var(--dsw-alias-state-error-primary, #e5534b);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #e5534b) 10%, transparent);
}
.dpui-field {
  display: grid;
  gap: 4px;
}
.dpui-field-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, inherit);
}
.dpui-field-desc {
  font-size: 11px;
  line-height: 1.45;
  color: var(--dsw-alias-label-secondary, inherit);
}
.dpui-field-desc[data-error="true"] {
  color: var(--dsw-alias-state-error-primary, #e5534b);
}
.dpui-input {
  width: 100%;
  box-sizing: border-box;
  padding: 6px 10px;
  min-height: 30px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, .32));
  background: var(--dsw-alias-bg-base, transparent);
  color: var(--dsw-alias-label-primary, inherit);
  font: inherit;
  font-size: 12px;
}
.dpui-input[aria-invalid="true"] {
  border-color: var(--dsw-alias-state-error-primary, #e5534b);
}
.dpui-input:disabled {
  opacity: .55;
  cursor: not-allowed;
}
.dpui-switch-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-border-l1, rgba(128, 128, 128, .22));
  background: var(--dsw-alias-bg-layer-1, transparent);
}
.dpui-switch {
  flex: none;
  width: 34px;
  height: 20px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, .35));
  background: var(--dsw-alias-bg-layer-2, rgba(128, 128, 128, .24));
  padding: 2px;
  box-sizing: border-box;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
  transition: background 120ms ease, border-color 120ms ease;
}
.dpui-switch[aria-checked="true"] {
  background: var(--dsw-alias-state-success-primary, #25b879);
  border-color: var(--dsw-alias-state-success-primary, #25b879);
  justify-content: flex-end;
}
.dpui-switch:disabled {
  opacity: .5;
  cursor: not-allowed;
}
.dpui-switch-thumb {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--dsw-alias-bg-base, #ffffff);
  box-shadow: 0 1px 2px rgba(0, 0, 0, .18);
}
.dpui-dirty-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 8px 10px;
  border-radius: 9px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, .28));
  background: var(--dsw-alias-bg-layer-2, rgba(128, 128, 128, .1));
}
.dpui-grid-2 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 10px;
}
.dpui-code {
  display: block;
  font-size: 11px;
  line-height: 1.5;
  word-break: break-all;
  padding: 6px 8px;
  border-radius: 6px;
  background: var(--dsw-alias-bg-layer-2, rgba(128, 128, 128, .12));
  color: var(--dsw-alias-label-primary, inherit);
  user-select: all;
}
.dpui-model-list {
  display: grid;
  gap: 10px;
}
.dpui-model-scroll {
  display: grid;
  gap: 10px;
  max-height: 360px;
  overflow-y: auto;
  padding-right: 2px;
}
.dpui-model-group {
  display: grid;
  gap: 6px;
}
.dpui-model-group-head {
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, inherit);
}
.dpui-model-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-border-l1, rgba(128, 128, 128, .2));
  background: var(--dsw-alias-bg-layer-1, transparent);
  transition: opacity 120ms ease;
}
.dpui-model-row[data-enabled="false"] {
  opacity: .62;
}
.dpui-model-info {
  display: grid;
  gap: 3px;
  min-width: 0;
}
.dpui-model-name {
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, inherit);
  overflow-wrap: anywhere;
}
.dpui-model-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 11px;
  color: var(--dsw-alias-label-secondary, inherit);
}
.dpui-progress {
  display: block;
  width: 100%;
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2, rgba(128, 128, 128, .22));
  overflow: hidden;
}
.dpui-progress-fill {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: var(--dsw-alias-state-success-primary, #25b879);
  transition: width 160ms ease;
}
.dpui-progress-fill[data-tone="brand"] { background: var(--dsw-alias-brand-primary, #1677ff); }
.dpui-progress-fill[data-tone="warn"] { background: var(--dsw-alias-state-warn-primary, #d99b28); }
.dpui-progress-fill[data-tone="error"] { background: var(--dsw-alias-state-error-primary, #e5534b); }
.dpui-progress-fill[data-tone="idle"] { background: var(--dsw-alias-state-idle-primary, #8b909a); }
.dpui-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 4px 10px;
  min-height: 26px;
  box-sizing: border-box;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, .3));
  background: transparent;
  color: var(--dsw-alias-label-primary, inherit);
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.3;
  white-space: nowrap;
  max-width: min(52vw, 260px);
  cursor: pointer;
  transition: background 120ms ease, border-color 120ms ease;
}
.dpui-pill:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(128, 128, 128, .12));
}
.dpui-pill[data-tone="warn"] {
  border-color: color-mix(in srgb, var(--dsw-alias-state-warn-primary, #d99b28) 50%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary, #d99b28) 12%, transparent);
}
.dpui-pill[data-tone="error"] {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary, #e5534b) 50%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #e5534b) 12%, transparent);
}
.dpui-pill-label {
  overflow: hidden;
  text-overflow: ellipsis;
}
.dpui-pill-value {
  font-variant-numeric: tabular-nums;
}
.dpui-popover {
  position: fixed;
  z-index: 10000;
  width: min(320px, calc(100vw - 24px));
  max-height: min(70vh, 420px);
  overflow-y: auto;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, .3));
  background: var(--dsw-alias-bg-overlay, var(--dsw-alias-bg-layer-1, #1e1f24));
  color: var(--dsw-alias-label-primary, inherit);
  box-shadow: 0 10px 28px rgba(0, 0, 0, .28);
  display: grid;
  gap: 10px;
  font-size: 12px;
  line-height: 1.5;
}
[data-dpui="v1"] button:focus-visible,
[data-dpui="v1"] a:focus-visible,
[data-dpui="v1"] input:focus-visible,
.dpui-pill:focus-visible,
.dpui-popover button:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary, #4a90e2);
  outline-offset: 2px;
}
`;
function mountProviderUiStyles() {
  if (typeof document === "undefined" || !document.head || typeof document.createElement !== "function") {
    return () => void 0;
  }
  let el = document.head.querySelector(`style[${STYLE_ATTR}="${PROVIDER_UI_STYLE_VERSION}"]`);
  if (!el) {
    el = document.createElement("style");
    el.setAttribute(STYLE_ATTR, PROVIDER_UI_STYLE_VERSION);
    el.setAttribute(REF_ATTR, "1");
    el.textContent = PROVIDER_UI_STYLES;
    document.head.appendChild(el);
  } else {
    const next = (Number.parseInt(el.getAttribute(REF_ATTR) ?? "0", 10) || 0) + 1;
    el.setAttribute(REF_ATTR, String(next));
  }
  let disposed = false;
  return () => {
    if (disposed)
      return;
    disposed = true;
    const current = document.head?.querySelector(`style[${STYLE_ATTR}="${PROVIDER_UI_STYLE_VERSION}"]`);
    if (!current)
      return;
    const remaining = (Number.parseInt(current.getAttribute(REF_ATTR) ?? "1", 10) || 1) - 1;
    if (remaining <= 0) {
      current.remove();
    } else {
      current.setAttribute(REF_ATTR, String(remaining));
    }
  };
}

// node_modules/dsh-provider-ui/dist/portal.js
var optionalRequire;
var resolvedCreatePortal;
function setPortalRequire(fn) {
  optionalRequire = fn;
  resolvedCreatePortal = void 0;
}
function getCreatePortal() {
  if (resolvedCreatePortal !== void 0)
    return resolvedCreatePortal;
  if (typeof document === "undefined" || !document.body)
    return null;
  try {
    const mod = optionalRequire?.("react-dom");
    const fn = mod?.createPortal ?? mod?.default?.createPortal;
    resolvedCreatePortal = typeof fn === "function" ? fn : null;
  } catch {
    resolvedCreatePortal = null;
  }
  return resolvedCreatePortal;
}
function renderInBodyPortal(children) {
  if (typeof document === "undefined" || !document.body)
    return children;
  const createPortal = getCreatePortal();
  return createPortal ? createPortal(children, document.body) : children;
}

// node_modules/dsh-provider-ui/dist/components/Primitives.js
var import_react = __toESM(require("react"), 1);
function joinClass(...parts) {
  return parts.filter(Boolean).join(" ");
}
function Button({ variant = "default", confirming, className, type = "button", ...rest }) {
  return import_react.default.createElement("button", { type, className: joinClass("dpui-btn", className), "data-variant": variant === "default" ? void 0 : variant, "data-confirm": confirming ? "true" : void 0, ...rest });
}
function ConfirmButton({ label, confirmLabel, onConfirm, disabled, resetMs = 3e3, variant = "danger", className }) {
  const [confirming, setConfirming] = import_react.default.useState(false);
  const timerRef = import_react.default.useRef(void 0);
  import_react.default.useEffect(() => {
    return () => {
      if (timerRef.current !== void 0)
        clearTimeout(timerRef.current);
    };
  }, []);
  import_react.default.useEffect(() => {
    if (disabled && confirming) {
      setConfirming(false);
      if (timerRef.current !== void 0)
        clearTimeout(timerRef.current);
    }
  }, [disabled, confirming]);
  const handleClick = () => {
    if (disabled)
      return;
    if (confirming) {
      if (timerRef.current !== void 0)
        clearTimeout(timerRef.current);
      setConfirming(false);
      onConfirm();
      return;
    }
    setConfirming(true);
    if (timerRef.current !== void 0)
      clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setConfirming(false);
    }, resetMs);
  };
  return import_react.default.createElement(Button, { variant, confirming, disabled, className, onClick: handleClick }, confirming ? confirmLabel : label);
}
function Card({ active, as = "section", className, children, ...rest }) {
  return import_react.default.createElement(as, {
    ...rest,
    className: joinClass("dpui-card", className),
    "data-active": active ? "true" : void 0
  }, children);
}
function Tag({ tone = "default", className, children }) {
  return import_react.default.createElement("span", { className: joinClass("dpui-tag", className), "data-tone": tone === "default" ? void 0 : tone }, children);
}
function StatusDot({ tone = "idle", className }) {
  return import_react.default.createElement("span", { "aria-hidden": true, className: joinClass("dpui-dot", className), "data-tone": tone === "idle" ? void 0 : tone });
}
function Notice({ kind = "info", className, children }) {
  return import_react.default.createElement("div", { className: joinClass("dpui-notice", className), "data-kind": kind === "info" ? void 0 : kind, role: kind === "error" ? "alert" : "status" }, children);
}
function Field({ label, description, error, className, children }) {
  return import_react.default.createElement(
    "label",
    { className: joinClass("dpui-field", className) },
    import_react.default.createElement("span", { className: "dpui-field-label" }, label),
    children,
    error ? import_react.default.createElement("span", { className: "dpui-field-desc", "data-error": "true" }, error) : description ? import_react.default.createElement("span", { className: "dpui-field-desc" }, description) : null
  );
}
function TextInput({ className, ...rest }) {
  return import_react.default.createElement("input", { className: joinClass("dpui-input", className), ...rest });
}
function KeyValueRow({ label, value, className }) {
  return import_react.default.createElement(
    "div",
    { className: joinClass("dpui-kv", className) },
    import_react.default.createElement("span", { className: "dpui-kv-label" }, label),
    import_react.default.createElement("span", { className: "dpui-kv-value" }, value)
  );
}
function DirtyBar({ dirty, saving = false, canSave = true, hint, saveLabel, savingLabel, discardLabel, resetLabel, onSave, onDiscard, onReset }) {
  if (!dirty && !onReset)
    return null;
  return import_react.default.createElement(
    "div",
    { className: "dpui-dirty-bar" },
    import_react.default.createElement(
      "div",
      { className: "dpui-row" },
      hint ? import_react.default.createElement("span", { className: "dpui-muted" }, hint) : null,
      onReset && resetLabel ? import_react.default.createElement(Button, { disabled: saving, onClick: onReset }, resetLabel) : null
    ),
    import_react.default.createElement(
      "div",
      { className: "dpui-row" },
      dirty && onDiscard && discardLabel ? import_react.default.createElement(Button, { disabled: saving, onClick: onDiscard }, discardLabel) : null,
      import_react.default.createElement(Button, { variant: "primary", disabled: saving || !dirty || !canSave, onClick: onSave }, saving ? savingLabel ?? saveLabel : saveLabel)
    )
  );
}

// node_modules/dsh-provider-ui/dist/components/ProviderShell.js
var import_react2 = __toESM(require("react"), 1);
function Tabs({ tabs, activeTab, onChange, ariaLabel }) {
  return import_react2.default.createElement(
    import_react2.default.Fragment,
    null,
    import_react2.default.createElement("div", { className: "dpui-tabs", role: "tablist", "aria-label": ariaLabel }, tabs.map((tab) => import_react2.default.createElement(
      "button",
      { key: tab.id, type: "button", role: "tab", className: "dpui-tab", "aria-selected": tab.id === activeTab, disabled: tab.disabled, onClick: () => {
        if (!tab.disabled)
          onChange(tab.id);
      } },
      import_react2.default.createElement("span", null, tab.label),
      tab.badge ? import_react2.default.createElement("span", { className: "dpui-tag" }, tab.badge) : null
    ))),
    tabs.map((tab) => {
      const isActive = tab.id === activeTab;
      if (!isActive && !tab.keepMounted)
        return null;
      return import_react2.default.createElement("div", { key: tab.id, role: "tabpanel", style: { display: isActive ? "grid" : "none", gap: "12px" } }, tab.content);
    })
  );
}
function ProviderShell({ title, subtitle, headerExtra, tabs, activeTab, onTabChange, tablistAriaLabel, className, children }) {
  import_react2.default.useEffect(() => mountProviderUiStyles(), []);
  const [uncontrolledTab, setUncontrolledTab] = import_react2.default.useState(tabs?.[0]?.id);
  const currentTab = activeTab ?? uncontrolledTab ?? tabs?.[0]?.id;
  const handleTabChange = (next) => {
    if (onTabChange) {
      onTabChange(next);
    } else {
      setUncontrolledTab(next);
    }
  };
  return import_react2.default.createElement(
    "div",
    { className: className ? `dpui-shell ${className}` : "dpui-shell", "data-dpui": PROVIDER_UI_STYLE_VERSION },
    title || subtitle || headerExtra ? import_react2.default.createElement(
      "header",
      { className: "dpui-header" },
      import_react2.default.createElement(
        "div",
        { className: "dpui-header-text" },
        title ? import_react2.default.createElement("h2", { className: "dpui-title" }, title) : null,
        subtitle ? import_react2.default.createElement("p", { className: "dpui-subtitle" }, subtitle) : null
      ),
      headerExtra ? import_react2.default.createElement("div", { className: "dpui-row" }, headerExtra) : null
    ) : null,
    tabs && tabs.length > 0 && currentTab !== void 0 ? import_react2.default.createElement(Tabs, { tabs, activeTab: currentTab, onChange: handleTabChange, ariaLabel: tablistAriaLabel }) : null,
    children
  );
}

// node_modules/dsh-provider-ui/dist/components/ModelList.js
var import_react3 = __toESM(require("react"), 1);
function ModelList({ items, onToggle, disabled = false, hint, emptyText, searchPlaceholder = "Search models\u2026", searchable, searchThreshold = 8, onRefresh, refreshing = false, refreshLabel = "Refresh", refreshingLabel = "Refreshing\u2026", onSelectAll, onSelectNone, selectAllLabel = "All", selectNoneLabel = "None", switchAriaSuffix = "", warning }) {
  const [query, setQuery] = import_react3.default.useState("");
  const showSearch = searchable ?? items.length > searchThreshold;
  const trimmed = query.trim().toLowerCase();
  const filtered = import_react3.default.useMemo(() => {
    if (!trimmed)
      return items;
    return items.filter((item) => {
      const hay = [item.id, item.name, item.description ?? "", item.group ?? ""].join(" ").toLowerCase();
      return hay.includes(trimmed);
    });
  }, [items, trimmed]);
  const grouped = import_react3.default.useMemo(() => {
    const hasGroups = filtered.some((item) => Boolean(item.group));
    if (!hasGroups) {
      return [{ group: "", rows: filtered }];
    }
    const order = [];
    const map = /* @__PURE__ */ new Map();
    for (const item of filtered) {
      const key = item.group ?? "";
      let list = map.get(key);
      if (!list) {
        list = [];
        map.set(key, list);
        order.push(key);
      }
      list.push(item);
    }
    return order.map((group) => ({ group, rows: map.get(group) }));
  }, [filtered]);
  const hasToolbar = Boolean(hint || onRefresh || onSelectAll || onSelectNone);
  return import_react3.default.createElement(
    "div",
    { className: "dpui-model-list" },
    hasToolbar ? import_react3.default.createElement(
      "div",
      { className: "dpui-row-between" },
      hint ? import_react3.default.createElement("span", { className: "dpui-muted" }, hint) : import_react3.default.createElement("span", null),
      import_react3.default.createElement(
        "div",
        { className: "dpui-row" },
        onSelectAll ? import_react3.default.createElement(Button, { disabled: disabled || items.length === 0, onClick: onSelectAll }, selectAllLabel) : null,
        onSelectNone ? import_react3.default.createElement(Button, { disabled: disabled || items.length === 0, onClick: onSelectNone }, selectNoneLabel) : null,
        onRefresh ? import_react3.default.createElement(Button, { disabled: refreshing, onClick: onRefresh }, refreshing ? refreshingLabel : refreshLabel) : null
      )
    ) : null,
    showSearch ? import_react3.default.createElement(TextInput, { type: "search", placeholder: searchPlaceholder, value: query, onChange: (e) => setQuery(e.target.value) }) : null,
    filtered.length === 0 ? import_react3.default.createElement("p", { className: "dpui-muted", role: "status" }, emptyText ?? "No models available.") : import_react3.default.createElement("div", { className: "dpui-model-scroll" }, grouped.map((section) => import_react3.default.createElement(
      "section",
      { key: section.group || "_default", className: "dpui-model-group" },
      section.group ? import_react3.default.createElement(
        "div",
        { className: "dpui-model-group-head" },
        import_react3.default.createElement("span", null, section.group),
        import_react3.default.createElement("span", { className: "dpui-muted" }, section.rows.length)
      ) : null,
      section.rows.map((item) => {
        const rowDisabled = disabled || item.disabled === true;
        return import_react3.default.createElement(
          "div",
          { key: item.id, className: "dpui-model-row", "data-enabled": item.enabled ? "true" : "false", title: item.title ?? item.id },
          import_react3.default.createElement(
            "div",
            { className: "dpui-model-info" },
            import_react3.default.createElement(
              "div",
              { className: "dpui-row" },
              import_react3.default.createElement("span", { className: "dpui-model-name" }, item.name),
              item.badges?.map((badge) => import_react3.default.createElement(Tag, { key: badge.label, tone: badge.tone ?? "ok" }, badge.label))
            ),
            item.description ? import_react3.default.createElement("span", { className: "dpui-field-desc" }, item.description) : null,
            item.meta && item.meta.length > 0 ? import_react3.default.createElement("div", { className: "dpui-model-meta" }, item.meta.map((m, idx) => import_react3.default.createElement("span", { key: `${m}-${idx}` }, m))) : null
          ),
          import_react3.default.createElement(
            "button",
            { type: "button", role: "switch", className: "dpui-switch", "aria-checked": item.enabled, "aria-label": switchAriaSuffix ? `${item.name} ${switchAriaSuffix}` : item.name, disabled: rowDisabled, onClick: () => {
              if (!rowDisabled)
                onToggle(item.id, !item.enabled);
            } },
            import_react3.default.createElement("span", { className: "dpui-switch-thumb" })
          )
        );
      })
    ))),
    warning ? import_react3.default.createElement("p", { className: "dpui-field-desc", role: "status", style: { color: "var(--dsw-alias-state-warn-primary, #d99b28)" } }, warning) : null
  );
}

// node_modules/dsh-provider-ui/dist/components/Quota.js
var import_react4 = __toESM(require("react"), 1);
function resolveQuotaTone(pct, disabled = false) {
  if (disabled || pct === void 0)
    return "idle";
  if (pct <= 10)
    return "error";
  if (pct <= 25)
    return "warn";
  return "ok";
}
function QuotaProgressBar({ pct, disabled = false, tone, mini = false, height, label }) {
  const clamped = disabled || pct === void 0 || !Number.isFinite(pct) ? 0 : Math.max(0, Math.min(100, pct));
  const resolvedTone = tone ?? resolveQuotaTone(pct, disabled);
  const h = height ?? (mini ? 4 : 6);
  return import_react4.default.createElement(
    "span",
    { role: "progressbar", "aria-label": label, "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": pct === void 0 || !Number.isFinite(pct) ? void 0 : Math.round(pct), className: "dpui-progress", style: {
      width: mini ? "28px" : "100%",
      height: `${h}px`
    } },
    import_react4.default.createElement("span", { className: "dpui-progress-fill", "data-tone": resolvedTone === "ok" ? void 0 : resolvedTone, style: { width: `${clamped}%` } })
  );
}
function ComposerQuotaPill({ label, value, ariaLabel, title, tone = "default", dot = false, miniBars, stale = false, className, popoverTitle, popoverAriaLabel, onRefresh, refreshing = false, refreshLabel = "Refresh", refreshingLabel = "Refreshing\u2026", closeLabel = "Close", onOpenChange, children }) {
  import_react4.default.useEffect(() => mountProviderUiStyles(), []);
  const [open, setOpen] = import_react4.default.useState(false);
  const [popoverPos, setPopoverPos] = import_react4.default.useState({ left: 16, bottom: 72 });
  const pillRef = import_react4.default.useRef(null);
  const popoverRef = import_react4.default.useRef(null);
  const setOpenSafe = import_react4.default.useCallback((next) => {
    setOpen((prev) => {
      const resolved = typeof next === "function" ? next(prev) : next;
      if (resolved !== prev)
        onOpenChange?.(resolved);
      return resolved;
    });
  }, [onOpenChange]);
  const updatePopoverPosition = import_react4.default.useCallback(() => {
    const el = pillRef.current;
    if (!el || typeof window === "undefined")
      return;
    const rect = el.getBoundingClientRect();
    const width = Math.min(320, Math.max(200, window.innerWidth - 24));
    const left = Math.max(12, Math.min(rect.right - width, window.innerWidth - width - 12));
    const bottom = Math.max(12, window.innerHeight - rect.top + 8);
    setPopoverPos({ left, bottom });
  }, []);
  import_react4.default.useEffect(() => {
    if (!open || typeof document === "undefined" || typeof window === "undefined")
      return;
    updatePopoverPosition();
    const onPointerDown = (event) => {
      const target = event.target;
      if (pillRef.current?.contains(target) || popoverRef.current?.contains(target))
        return;
      setOpenSafe(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape")
        setOpenSafe(false);
    };
    const onReposition = () => updatePopoverPosition();
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onReposition);
    window.addEventListener("scroll", onReposition, true);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onReposition);
      window.removeEventListener("scroll", onReposition, true);
    };
  }, [open, updatePopoverPosition, setOpenSafe]);
  const bars = miniBars?.slice(0, 5) ?? [];
  const barHeight = bars.length <= 1 ? 6 : bars.length === 2 ? 5 : bars.length === 3 ? 4 : 3;
  const hasPopover = Boolean(children || popoverTitle || onRefresh);
  const pillTone = tone === "warn" || tone === "error" ? tone : void 0;
  const popover = open && hasPopover ? renderInBodyPortal(import_react4.default.createElement(
    "div",
    { ref: popoverRef, className: "dpui-popover", role: "dialog", "aria-label": popoverAriaLabel ?? (typeof popoverTitle === "string" ? popoverTitle : ariaLabel), style: { left: `${popoverPos.left}px`, bottom: `${popoverPos.bottom}px` } },
    import_react4.default.createElement(
      "div",
      { className: "dpui-row-between" },
      import_react4.default.createElement("strong", null, popoverTitle ?? label),
      import_react4.default.createElement(
        "div",
        { className: "dpui-row" },
        onRefresh ? import_react4.default.createElement(Button, { disabled: refreshing, onClick: onRefresh }, refreshing ? refreshingLabel : refreshLabel) : null,
        import_react4.default.createElement(Button, { onClick: () => setOpenSafe(false) }, closeLabel)
      )
    ),
    children
  )) : null;
  return import_react4.default.createElement(
    import_react4.default.Fragment,
    null,
    import_react4.default.createElement(
      "button",
      { ref: pillRef, type: "button", className: className ? `dpui-pill ${className}` : "dpui-pill", "data-tone": pillTone, style: stale ? { opacity: 0.72 } : void 0, "aria-label": ariaLabel, "aria-haspopup": hasPopover ? "dialog" : void 0, "aria-expanded": hasPopover ? open : void 0, title: title ?? ariaLabel, onClick: () => {
        if (hasPopover)
          setOpenSafe((prev) => !prev);
      } },
      dot ? import_react4.default.createElement(StatusDot, { tone: tone === "default" ? "ok" : tone }) : null,
      import_react4.default.createElement("span", { className: "dpui-pill-label" }, label),
      import_react4.default.createElement("span", { className: "dpui-pill-value" }, value),
      bars.length > 0 ? import_react4.default.createElement("span", { "aria-hidden": true, style: { display: "grid", gap: bars.length <= 2 ? "3px" : "2px" } }, bars.map((bar, idx) => import_react4.default.createElement(QuotaProgressBar, { key: idx, pct: bar.pct, disabled: bar.disabled, tone: bar.tone, mini: true, height: barHeight, label: bar.label }))) : null
    ),
    popover
  );
}

// node_modules/dsh-provider-ui/dist/slots.js
var SETTINGS_SECTION_SLOT = "settings.section";
var COMPOSER_QUOTA_SLOT = "conversation.input.right";
function registerProviderSettings(ctx, options, component) {
  ctx.effect(() => mountProviderUiStyles(), `${options.id}: provider-ui styles`);
  ctx.effect(() => ctx.slots.inject(SETTINGS_SECTION_SLOT, () => ctx.slots.register({
    name: SETTINGS_SECTION_SLOT,
    id: options.id,
    ...options.order !== void 0 ? { order: options.order } : {},
    label: options.label,
    ...options.locale !== void 0 ? { locale: options.locale } : {},
    ...options.inject !== void 0 ? { inject: options.inject } : {}
  }, component)), `${options.id}: settings section`);
}
function registerComposerQuotaSlot(ctx, options, component) {
  ctx.effect(() => mountProviderUiStyles(), `${options.id}: provider-ui styles`);
  ctx.effect(() => ctx.slots.inject(COMPOSER_QUOTA_SLOT, () => ctx.slots.register({
    name: COMPOSER_QUOTA_SLOT,
    id: options.id,
    ...options.order !== void 0 ? { order: options.order } : {},
    ...options.locale !== void 0 ? { locale: options.locale } : {},
    ...options.inject !== void 0 ? { inject: options.inject } : {}
  }, component)), `${options.id}: composer quota pill`);
}

// src/client/index.tsx
var NS = "hduhelp-ai";
var zh = {
  nav: "\u676D\u7535\u52A9\u624B AI",
  title: "\u676D\u7535\u52A9\u624B AI \xB7 DSH \u6A21\u578B\u63A5\u5165",
  intro: "\u7528\u676D\u7535\u7EDF\u4E00\u8EAB\u4EFD\u8BA4\u8BC1\uFF08\u5B66\u53F7 + \u5BC6\u7801\uFF09\u767B\u5F55\u540E\uFF0C\u63D2\u4EF6\u628A\u676D\u7535\u52A9\u624B\u7684 AI \u6A21\u578B\u6CE8\u518C\u8FDB DSH \u6A21\u578B\u5217\u8868\uFF0C\u4EC5\u4F9B\u8D26\u53F7\u6240\u6709\u8005\u672C\u4EBA\u4F7F\u7528\u3002",
  tabAccount: "\u8D26\u53F7\u4E0E\u989D\u5EA6",
  tabModels: "\u6A21\u578B",
  user: "\u5B66\u53F7 / \u5DE5\u53F7",
  pass: "\u7EDF\u4E00\u8EAB\u4EFD\u8BA4\u8BC1\u5BC6\u7801",
  login: "\u767B\u5F55",
  loggingIn: "\u767B\u5F55\u4E2D\u2026",
  logout: "\u9000\u51FA\u767B\u5F55",
  confirmLogout: "\u786E\u8BA4\u9000\u51FA",
  refresh: "\u7ACB\u5373\u7EED\u671F",
  renewing: "\u7EED\u671F\u4E2D\u2026",
  refreshQuota: "\u5237\u65B0",
  refreshing: "\u5237\u65B0\u4E2D\u2026",
  close: "\u5173\u95ED",
  statusOk: "\u5DF2\u767B\u5F55",
  statusNo: "\u672A\u767B\u5F55",
  expiresAt: "\u51ED\u8BC1\u5230\u671F",
  manageModels: "\u6A21\u578B\u6CE8\u518C",
  selectedCount: "\u5DF2\u9009",
  selectAll: "\u5168\u9009",
  selectNone: "\u6E05\u7A7A",
  saveSelection: "\u4FDD\u5B58\u9009\u62E9",
  saving: "\u4FDD\u5B58\u4E2D\u2026",
  discard: "\u653E\u5F03\u4FEE\u6539",
  searchModels: "\u641C\u7D22\u6A21\u578B id / \u540D\u79F0",
  selectionSaved: "\u5DF2\u4FDD\u5B58",
  selectionRejected: "\u4E2A id \u4E0D\u5728\u4E0A\u6E38\u76EE\u5F55\u91CC\uFF0C\u5DF2\u5FFD\u7565",
  selectionHint: "\u6CA1\u52FE\u9009\u4EFB\u4F55\u6A21\u578B\u65F6\uFF0C\u6A21\u578B\u9009\u62E9\u5668\u91CC\u4E0D\u4F1A\u51FA\u73B0\u300C\u676D\u7535\u52A9\u624B\u300D\uFF1B\u672A\u52FE\u9009\u7684\u6A21\u578B\u76F4\u63A5\u8C03\u7528\u4F1A\u62A5\u9519\u3002",
  noModels: "\u6682\u65E0\u53EF\u7528\u6A21\u578B\uFF0C\u8BF7\u5148\u767B\u5F55\u540E\u5237\u65B0\u3002",
  providerOk: "\u5DF2\u6CE8\u518C provider",
  providerNo: "\u672A\u6CE8\u518C\uFF08\u5BBF\u4E3B llm \u670D\u52A1\u4E0D\u53EF\u7528\uFF09",
  providerHint: "\u767B\u5F55\u540E\u5728\u804A\u5929\u8F93\u5165\u6846\u4E0A\u65B9\u7684\u6A21\u578B\u9009\u62E9\u5668\u91CC\u9009\u300C\u676D\u7535\u52A9\u624B\u300D\uFF0C\u5C31\u80FD\u76F4\u63A5\u7528\u8FD9\u91CC\u7684\u6A21\u578B\u8DD1 agent\u3002",
  providerModels: "\u4E2A\u6A21\u578B",
  providerNoneSelected: "\u8FD8\u6CA1\u6709\u52FE\u9009\u6A21\u578B\uFF1A\u52FE\u9009\u5E76\u4FDD\u5B58\u540E\u624D\u4F1A\u51FA\u73B0\u5728\u6A21\u578B\u9009\u62E9\u5668\u91CC\u3002",
  capDeclared: "\u4E0A\u6E38\u58F0\u660E",
  ctxUndeclared: "\u4E0A\u4E0B\u6587\u672A\u58F0\u660E",
  visionYes: "\u56FE\u7247 \u2713",
  visionNo: "\u56FE\u7247 \u2717",
  visionUnknown: "\u56FE\u7247 ?\uFF08\u4E0A\u6E38\u672A\u58F0\u660E\uFF09",
  visionConflict: "\u56FE\u7247\u58F0\u660E\u51B2\u7A81\uFF0C\u6309\u4E0D\u652F\u6301\u5904\u7406",
  toolsNo: "\u4E0D\u652F\u6301\u5DE5\u5177\u8C03\u7528",
  toolsUnknown: "\u5DE5\u5177\u80FD\u529B\u672A\u58F0\u660E",
  quota: "\u7528\u91CF\u989D\u5EA6",
  quotaSource: "\u4EC5\u7EDF\u8BA1\u672C\u63D2\u4EF6\u53D1\u51FA\u7684\u8BF7\u6C42\uFF1B\u5B98\u65B9 App \u7684\u6D88\u8017\u4E0D\u5728\u5185\u3002",
  quotaUnknown: "\u2014",
  quotaLabel: "\u676D\u7535 AI",
  quotaUnobserved: "\u5C1A\u672A\u89C2\u6D4B\u5230\u989D\u5EA6\uFF08\u53D1\u4E00\u6B21\u8BF7\u6C42\u540E\u663E\u793A\uFF09",
  quotaExhausted: "\u989D\u5EA6\u5DF2\u7528\u5C3D",
  quotaMaybeBack: "\u989D\u5EA6\u53EF\u80FD\u5DF2\u6062\u590D\uFF0C\u5F85\u4E0B\u6B21\u8BF7\u6C42\u786E\u8BA4",
  quotaStale: "\u5F85\u5237\u65B0",
  quota5h: "5 \u5C0F\u65F6\u7A97\u53E3",
  quota7d: "7 \u5929\u7A97\u53E3",
  quotaReset: "\u7A97\u53E3\u91CD\u7F6E\u4E8E",
  quotaUsed: "\u5DF2\u7528",
  quotaObserved: "\u89C2\u6D4B\u4E8E",
  quotaWait: "\u5206\u949F\u540E\u6062\u590D",
  fail: "\u5931\u8D25",
  errMissing: "\u5B66\u53F7\u548C\u5BC6\u7801\u90FD\u8981\u586B",
  lastFail: "\u4E0A\u6B21\u5931\u8D25\uFF1A"
};
var en = {
  nav: "HDUHelp AI",
  title: "HDUHelp AI \xB7 DSH models",
  intro: "Sign in with your HDU campus account (student ID + password). The plugin registers HDUHelp AI models into DSH for the account owner's own use.",
  tabAccount: "Account & Quota",
  tabModels: "Models",
  user: "Student ID",
  pass: "Campus password",
  login: "Sign in",
  loggingIn: "Signing in\u2026",
  logout: "Sign out",
  confirmLogout: "Confirm sign out",
  refresh: "Renew now",
  renewing: "Renewing\u2026",
  refreshQuota: "Refresh",
  refreshing: "Refreshing\u2026",
  close: "Close",
  statusOk: "Signed in",
  statusNo: "Signed out",
  expiresAt: "Credential expires",
  manageModels: "Registered models",
  selectedCount: "selected",
  selectAll: "All",
  selectNone: "None",
  saveSelection: "Save",
  saving: "Saving\u2026",
  discard: "Discard",
  searchModels: "Search model id / name",
  selectionSaved: "Saved",
  selectionRejected: "ids are not in the upstream catalog and were ignored",
  selectionHint: "With no model selected, HDUHelp will not appear in the model selector; calling an unselected model fails.",
  noModels: "No models available. Sign in and refresh to load the catalog.",
  providerOk: "provider registered",
  providerNo: "not registered (host llm service unavailable)",
  providerHint: 'After signing in, pick "HDUHelp" in the model selector above the composer to run the agent on these models.',
  providerModels: "models",
  providerNoneSelected: "No model selected yet: pick some and save to make them appear in the selector.",
  capDeclared: "upstream-declared",
  ctxUndeclared: "context undeclared",
  visionYes: "image \u2713",
  visionNo: "image \u2717",
  visionUnknown: "image ? (undeclared)",
  visionConflict: "conflicting image declaration, treated as unsupported",
  toolsNo: "no tool calling",
  toolsUnknown: "tool support undeclared",
  quota: "Quota",
  quotaSource: "Counts only requests made by this plugin; the official app's usage is not included.",
  quotaUnknown: "\u2014",
  quotaLabel: "HDU AI",
  quotaUnobserved: "No quota observed yet (send one request first)",
  quotaExhausted: "quota exhausted",
  quotaMaybeBack: "quota may have recovered; next request will confirm",
  quotaStale: "stale",
  quota5h: "5h window",
  quota7d: "7d window",
  quotaReset: "window resets",
  quotaUsed: "used",
  quotaObserved: "observed",
  quotaWait: "min to reset",
  fail: "failed",
  errMissing: "Student ID and password are both required",
  lastFail: "Last failure: "
};
async function call(path, method = "GET", body) {
  const headers = { "x-dsh-hduhelp": "1" };
  const opts = {
    method,
    headers,
    credentials: "same-origin"
  };
  if (body !== void 0) {
    headers["content-type"] = "application/json";
    opts.body = JSON.stringify(body);
  }
  const r = await fetch(path, opts);
  let j = null;
  try {
    j = await r.json();
  } catch {
    j = null;
  }
  return {
    status: r.status,
    data: j ?? { ok: false, error: `HTTP ${r.status}` }
  };
}
function fmtClock(ts) {
  if (!ts || !Number.isFinite(ts)) return "";
  const d = new Date(ts * 1e3);
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}
function summarizeQuota(q, t) {
  const unknown = {
    text: t("quotaUnknown"),
    title: `${t("quota")}
${t("quotaUnobserved")}
${t("quotaSource")}`,
    tone: "idle",
    stale: true,
    windows: []
  };
  if (!q) return unknown;
  const now = Date.now();
  const w5 = q.windows?.["5h"];
  const w7 = q.windows?.["7d"];
  const pctOf = (w) => {
    if (!w) return null;
    const n = Number(w.utilization);
    if (!Number.isFinite(n)) return null;
    return Math.max(0, Math.min(100, Math.round(n * 100)));
  };
  const staleOf = (w) => Boolean(w?.resetAt && now >= w.resetAt * 1e3);
  const pct5 = pctOf(w5);
  const pct7 = pctOf(w7);
  const anyStale = staleOf(w5) || staleOf(w7);
  const windows = [];
  const tip = [t("quota"), t("quotaSource")];
  const pushWin = (key, label, w, usedPct) => {
    if (!w || usedPct === null) return;
    const isStale = staleOf(w);
    const resetText = w.resetAt ? `${t("quotaReset")} ${fmtClock(w.resetAt)}` : void 0;
    const observedText = w.observedAt ? `${t("quotaObserved")} ${fmtClock(w.observedAt / 1e3)}` : void 0;
    const parts2 = [`${label}: ${t("quotaUsed")} ${usedPct}%`, resetText, observedText, isStale ? t("quotaStale") : void 0].filter(Boolean);
    tip.push(parts2.join(" \xB7 "));
    windows.push({
      key,
      label,
      usedPct,
      remainingPct: Math.max(0, 100 - usedPct),
      resetText,
      observedText,
      stale: isStale
    });
  };
  pushWin("5h", t("quota5h"), w5, pct5);
  pushWin("7d", t("quota7d"), w7, pct7);
  if (q.exhausted === true) {
    const waited = Boolean(q.retryAfter && q.at && now > q.at + q.retryAfter * 1e3);
    let text = waited ? t("quotaMaybeBack") : t("quotaExhausted");
    if (!waited && q.retryAfter) {
      text += ` \xB7 ${Math.ceil(q.retryAfter / 60)}${t("quotaWait")}`;
    }
    if (q.retryAfter) tip.push(`${Math.ceil(q.retryAfter / 60)} ${t("quotaWait")}`);
    return {
      text,
      title: tip.join("\n"),
      tone: waited ? "warn" : "error",
      stale: waited,
      windows
    };
  }
  if (pct5 === null && pct7 === null) return unknown;
  const parts = [];
  if (pct5 !== null) parts.push(`5h ${pct5}%`);
  if (pct7 !== null) parts.push(`7d ${pct7}%`);
  if (anyStale) parts.push(t("quotaStale"));
  const minRemaining = Math.min(...windows.map((w) => w.remainingPct));
  const tone = anyStale ? "idle" : resolveQuotaTone(minRemaining);
  return {
    text: parts.join(" \xB7 "),
    title: tip.join("\n"),
    tone,
    stale: anyStale,
    windows
  };
}
function QuotaWindowsView({ summary, t }) {
  return /* @__PURE__ */ import_react5.default.createElement("div", { style: { display: "grid", gap: "8px" } }, summary.windows.length > 0 ? summary.windows.map((w) => /* @__PURE__ */ import_react5.default.createElement("div", { key: w.key, style: { display: "grid", gap: "3px" } }, /* @__PURE__ */ import_react5.default.createElement(
    KeyValueRow,
    {
      label: w.label,
      value: `${t("quotaUsed")} ${w.usedPct}%${w.stale ? ` \xB7 ${t("quotaStale")}` : ""}`
    }
  ), /* @__PURE__ */ import_react5.default.createElement(
    QuotaProgressBar,
    {
      pct: w.remainingPct,
      tone: w.stale ? "idle" : resolveQuotaTone(w.remainingPct),
      label: w.label
    }
  ), w.resetText || w.observedText ? /* @__PURE__ */ import_react5.default.createElement("div", { className: "dpui-field-desc" }, [w.resetText, w.observedText].filter(Boolean).join(" \xB7 ")) : null)) : /* @__PURE__ */ import_react5.default.createElement("span", { className: "dpui-field-desc" }, t("quotaUnobserved")), /* @__PURE__ */ import_react5.default.createElement("span", { className: "dpui-field-desc" }, t("quotaSource")));
}
function samePicked(a, b) {
  const keysA = Object.keys(a).filter((k) => a[k]).sort();
  const keysB = Object.keys(b).filter((k) => b[k]).sort();
  if (keysA.length !== keysB.length) return false;
  return keysA.every((k, i) => k === keysB[i]);
}
function HduhelpPanel({ t }) {
  const [tab, setTab] = import_react5.default.useState("account");
  const [state, setState] = import_react5.default.useState(null);
  const [user, setUser] = import_react5.default.useState("");
  const [pass, setPass] = import_react5.default.useState("");
  const [busy, setBusy] = import_react5.default.useState("");
  const [msg, setMsg] = import_react5.default.useState(null);
  const [models, setModels] = import_react5.default.useState(null);
  const [baselinePicked, setBaselinePicked] = import_react5.default.useState({});
  const [picked, setPicked] = import_react5.default.useState({});
  const [saving, setSaving] = import_react5.default.useState(false);
  const load = import_react5.default.useCallback(async () => {
    const r = await call("/__hduhelp/status");
    if (r.data?.ok) setState(r.data);
  }, []);
  const loadModels = import_react5.default.useCallback(async () => {
    setBusy("models");
    try {
      const r = await call("/__hduhelp/models");
      const d = r.data;
      if (d?.ok) {
        setModels(d);
        const sel = {};
        for (const m of d.models ?? []) {
          if (m.selected) sel[m.id] = true;
        }
        setBaselinePicked(sel);
        setPicked(sel);
      } else {
        setMsg({ kind: "error", text: d?.error ?? `HTTP ${d?.status ?? r.status}` });
      }
    } finally {
      setBusy("");
    }
  }, []);
  import_react5.default.useEffect(() => {
    void load();
    const timer = setInterval(() => {
      void load();
    }, 6e3);
    return () => clearInterval(timer);
  }, [load]);
  const loggedIn = Boolean(state?.loggedIn);
  import_react5.default.useEffect(() => {
    if (loggedIn && !models) void loadModels();
  }, [loggedIn, models, loadModels]);
  const doLogin = async () => {
    if (!user.trim() || !pass) {
      setMsg({ kind: "error", text: t("errMissing") });
      return;
    }
    setBusy("login");
    setMsg(null);
    try {
      const r = await call("/__hduhelp/login", "POST", {
        user: user.trim(),
        pass
      });
      if (r.data?.ok) {
        setState(r.data);
        setPass("");
        setMsg({ kind: "ok", text: `${t("statusOk")} \xB7 ${r.data.user ?? ""}` });
      } else {
        setMsg({ kind: "error", text: r.data?.error ?? t("fail") });
      }
    } catch (error) {
      setMsg({ kind: "error", text: error instanceof Error ? error.message : String(error) });
    } finally {
      setBusy("");
    }
  };
  const doLogout = async () => {
    setBusy("logout");
    setMsg(null);
    try {
      const r = await call("/__hduhelp/logout", "POST", {});
      if (r.data?.ok) setState(r.data);
      setModels(null);
      setBaselinePicked({});
      setPicked({});
    } finally {
      setBusy("");
    }
  };
  const doRenew = async () => {
    setBusy("refresh");
    try {
      const r = await call("/__hduhelp/refresh", "POST", {});
      if (r.data?.ok) {
        setState(r.data);
        setMsg(null);
      } else if (r.data?.error) {
        setMsg({ kind: "error", text: r.data.error });
      }
      await load();
    } finally {
      setBusy("");
    }
  };
  const saveSelection = async () => {
    setSaving(true);
    try {
      const ids = Object.keys(picked).filter((k) => picked[k]);
      const r = await call(
        "/__hduhelp/models/selection",
        "POST",
        { ids }
      );
      if (r.data?.ok) {
        const extra = r.data.rejected && r.data.rejected.length ? ` \xB7 ${r.data.rejected.length} ${t("selectionRejected")}` : "";
        setMsg({
          kind: "ok",
          text: `${t("selectionSaved")} \xB7 ${r.data.selectedCount ?? 0}${extra}`
        });
        await loadModels();
        await load();
      } else {
        setMsg({ kind: "error", text: r.data?.error ?? t("fail") });
      }
    } finally {
      setSaving(false);
    }
  };
  const qv = summarizeQuota(state?.quota, t);
  const modelsDirty = !samePicked(picked, baselinePicked);
  const modelItems = (models?.models ?? []).map((m) => {
    const visionLabel = m.visionConflict ? t("visionConflict") : m.vision === true ? t("visionYes") : m.vision === false ? t("visionNo") : t("visionUnknown");
    const meta = [
      m.contextWindow ? `${Math.round(m.contextWindow / 1e3)}k` : t("ctxUndeclared"),
      visionLabel
    ];
    if (m.functionCall === false) meta.push(t("toolsNo"));
    if (m.functionCall === null) meta.push(t("toolsUnknown"));
    if (m.reasoningLevels && m.reasoningLevels.length > 0) {
      meta.push(`\u601D\u8003 ${m.reasoningLevels.join("/")}`);
    }
    return {
      id: m.id,
      name: m.name && m.name !== m.id ? `${m.name} (${m.id})` : m.id,
      enabled: Boolean(picked[m.id]),
      meta,
      badges: m.functionCall === false ? [{ label: t("toolsNo"), tone: "error" }] : void 0
    };
  });
  const selectedCount = Object.values(picked).filter(Boolean).length;
  return /* @__PURE__ */ import_react5.default.createElement(
    ProviderShell,
    {
      title: t("title"),
      subtitle: t("intro"),
      activeTab: tab,
      onTabChange: setTab,
      tabs: [
        {
          id: "account",
          label: t("tabAccount"),
          content: /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, msg ? /* @__PURE__ */ import_react5.default.createElement(Notice, { kind: msg.kind }, msg.text) : null, !msg && state?.lastError ? /* @__PURE__ */ import_react5.default.createElement(Notice, { kind: "error" }, `${t("lastFail")}${state.lastError}`) : null, /* @__PURE__ */ import_react5.default.createElement(Card, { active: loggedIn }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dpui-row-between" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dpui-row" }, /* @__PURE__ */ import_react5.default.createElement(StatusDot, { tone: loggedIn ? "ok" : "idle" }), /* @__PURE__ */ import_react5.default.createElement("strong", null, state?.user ?? (loggedIn ? t("statusOk") : t("statusNo"))), /* @__PURE__ */ import_react5.default.createElement(Tag, { tone: loggedIn ? "ok" : "default" }, loggedIn ? t("statusOk") : t("statusNo")), state?.loginInflight ? /* @__PURE__ */ import_react5.default.createElement(Tag, { tone: "warn" }, t("loggingIn")) : null, state?.renewing ? /* @__PURE__ */ import_react5.default.createElement(Tag, { tone: "warn" }, t("renewing")) : null), /* @__PURE__ */ import_react5.default.createElement("div", { className: "dpui-row" }, loggedIn ? /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement(Button, { disabled: busy === "refresh", onClick: () => {
            void doRenew();
          } }, busy === "refresh" ? t("renewing") : t("refresh")), /* @__PURE__ */ import_react5.default.createElement(
            ConfirmButton,
            {
              label: t("logout"),
              confirmLabel: t("confirmLogout"),
              disabled: busy === "logout",
              onConfirm: () => {
                void doLogout();
              }
            }
          )) : null)), loggedIn && state?.expiresAt ? /* @__PURE__ */ import_react5.default.createElement(
            KeyValueRow,
            {
              label: t("expiresAt"),
              value: fmtClock(Number(state.expiresAt) / 1e3)
            }
          ) : null, !loggedIn ? /* @__PURE__ */ import_react5.default.createElement("div", { style: { display: "grid", gap: "10px" } }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dpui-grid-2" }, /* @__PURE__ */ import_react5.default.createElement(Field, { label: t("user") }, /* @__PURE__ */ import_react5.default.createElement(
            TextInput,
            {
              placeholder: t("user"),
              value: user,
              autoComplete: "username",
              onChange: (e) => setUser(e.target.value)
            }
          )), /* @__PURE__ */ import_react5.default.createElement(Field, { label: t("pass") }, /* @__PURE__ */ import_react5.default.createElement(
            TextInput,
            {
              type: "password",
              placeholder: t("pass"),
              value: pass,
              autoComplete: "current-password",
              onChange: (e) => setPass(e.target.value),
              onKeyDown: (e) => {
                if (e.key === "Enter") void doLogin();
              }
            }
          ))), /* @__PURE__ */ import_react5.default.createElement("div", { className: "dpui-row" }, /* @__PURE__ */ import_react5.default.createElement(
            Button,
            {
              variant: "primary",
              disabled: busy === "login",
              onClick: () => {
                void doLogin();
              }
            },
            busy === "login" ? t("loggingIn") : t("login")
          ))) : null), state?.provider ? /* @__PURE__ */ import_react5.default.createElement(Card, null, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dpui-row-between" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dpui-row" }, /* @__PURE__ */ import_react5.default.createElement(Tag, { tone: state.provider.registered ? "ok" : "warn" }, `${state.provider.registered ? t("providerOk") : t("providerNo")} \xB7 ${state.provider.id ?? "hduhelp"}`), /* @__PURE__ */ import_react5.default.createElement("span", { className: "dpui-muted" }, `${state.provider.models ?? 0} ${t("providerModels")}`)), loggedIn ? /* @__PURE__ */ import_react5.default.createElement(Button, { onClick: () => setTab("models") }, t("manageModels")) : null), /* @__PURE__ */ import_react5.default.createElement("p", { className: "dpui-muted" }, t("providerHint")), loggedIn && !state.provider.models ? /* @__PURE__ */ import_react5.default.createElement(Notice, { kind: "warn" }, t("providerNoneSelected")) : null, loggedIn ? /* @__PURE__ */ import_react5.default.createElement(QuotaWindowsView, { summary: qv, t }) : null) : null)
        },
        {
          id: "models",
          label: t("tabModels"),
          badge: models ? `${selectedCount}/${models.total ?? modelItems.length}` : void 0,
          content: /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, msg ? /* @__PURE__ */ import_react5.default.createElement(Notice, { kind: msg.kind }, msg.text) : null, /* @__PURE__ */ import_react5.default.createElement("p", { className: "dpui-muted" }, `${t("capDeclared")} \xB7 ${t("visionUnknown")} / ${t("ctxUndeclared")}`), /* @__PURE__ */ import_react5.default.createElement(
            ModelList,
            {
              items: modelItems,
              disabled: !loggedIn || saving,
              hint: t("selectionHint"),
              emptyText: t("noModels"),
              searchPlaceholder: t("searchModels"),
              searchable: modelItems.length > 0,
              refreshing: busy === "models",
              onRefresh: loggedIn ? () => {
                void loadModels();
              } : void 0,
              refreshLabel: t("refreshQuota"),
              refreshingLabel: t("refreshing"),
              onSelectAll: loggedIn ? () => {
                const all = {};
                for (const m of models?.models ?? []) all[m.id] = true;
                setPicked(all);
              } : void 0,
              onSelectNone: loggedIn ? () => setPicked({}) : void 0,
              selectAllLabel: t("selectAll"),
              selectNoneLabel: t("selectNone"),
              onToggle: (id, nextEnabled) => {
                setPicked((prev) => {
                  const next = { ...prev };
                  if (nextEnabled) next[id] = true;
                  else delete next[id];
                  return next;
                });
              }
            }
          ), /* @__PURE__ */ import_react5.default.createElement(
            DirtyBar,
            {
              dirty: modelsDirty,
              saving,
              hint: `${t("selectedCount")} ${selectedCount}/${models?.total ?? modelItems.length}`,
              saveLabel: t("saveSelection"),
              savingLabel: t("saving"),
              discardLabel: t("discard"),
              onSave: () => {
                void saveSelection();
              },
              onDiscard: () => setPicked(baselinePicked)
            }
          ))
        }
      ]
    }
  );
}
function QuotaChip({
  t,
  directory
}) {
  const [provider, setProvider] = import_react5.default.useState(null);
  const [data, setData] = import_react5.default.useState(null);
  const [refreshing, setRefreshing] = import_react5.default.useState(false);
  import_react5.default.useEffect(() => {
    if (!directory || typeof directory.getSnapshot !== "function") return;
    let alive = true;
    const read = () => {
      let snap;
      try {
        snap = directory.getSnapshot();
      } catch {
        snap = void 0;
      }
      const next = snap?.current?.provider ?? null;
      if (alive) setProvider(next);
    };
    read();
    let unsub;
    try {
      unsub = directory.subscribe(read);
    } catch {
      unsub = void 0;
    }
    return () => {
      alive = false;
      if (typeof unsub === "function") {
        try {
          unsub();
        } catch {
        }
      }
    };
  }, [directory]);
  const active = provider === "hduhelp";
  import_react5.default.useEffect(() => {
    if (!active) return;
    let alive = true;
    let since = -1;
    const applyResp = (r) => {
      if (!alive || !r?.data?.ok) return;
      if (typeof r.data.seq === "number") since = r.data.seq;
      setData({ ok: true, quota: r.data.quota, loggedIn: Boolean(r.data.loggedIn) });
    };
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const run = async () => {
      try {
        applyResp(await call("/__hduhelp/quota"));
      } catch {
      }
      while (alive) {
        let r = null;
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
        await wait(3e3);
      }
    };
    void run();
    return () => {
      alive = false;
    };
  }, [active]);
  if (!active || !data || !data.loggedIn) return null;
  const summary = summarizeQuota(data.quota, t);
  const miniBars = summary.windows.map((w) => ({
    pct: w.remainingPct,
    tone: w.stale ? "idle" : resolveQuotaTone(w.remainingPct),
    label: w.label
  }));
  const handleRefresh = async () => {
    if (refreshing) return;
    setRefreshing(true);
    try {
      const r = await call("/__hduhelp/quota");
      if (r.data?.ok) {
        setData({ ok: true, quota: r.data.quota, loggedIn: Boolean(r.data.loggedIn) });
      }
    } finally {
      setRefreshing(false);
    }
  };
  return /* @__PURE__ */ import_react5.default.createElement(
    ComposerQuotaPill,
    {
      label: t("quotaLabel"),
      value: summary.text,
      ariaLabel: `${t("quotaLabel")} ${summary.text}`,
      title: summary.title,
      tone: summary.tone,
      dot: miniBars.length === 0,
      miniBars,
      stale: summary.stale,
      popoverTitle: t("nav"),
      onRefresh: () => {
        void handleRefresh();
      },
      refreshing,
      refreshLabel: t("refreshQuota"),
      refreshingLabel: t("refreshing"),
      closeLabel: t("close")
    },
    /* @__PURE__ */ import_react5.default.createElement(QuotaWindowsView, { summary, t })
  );
}
var name = "dsh-hduhelp-ai";
var inject = ["slots", "locale"];
var __setOptionalRequire = setPortalRequire;
function apply(ctx) {
  if (!ctx.slots || !ctx.locale || typeof ctx.locale.register !== "function") {
    try {
      console.warn("[dsh-hduhelp-ai] \u7F3A\u5C11 slots/locale\uFF0C\u8DF3\u8FC7\u8BBE\u7F6E\u9762\u677F");
    } catch {
    }
    return;
  }
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), "dsh-hduhelp-ai: locale");
  const t = ctx.locale.bind(NS);
  ctx.inject(["slots", "modelDirectories"], (scope) => {
    const models = scope.modelDirectories;
    registerComposerQuotaSlot(
      scope,
      {
        id: "hduhelp-ai-quota",
        order: 1006,
        locale: NS,
        inject: (sessionId) => {
          let directory = null;
          try {
            directory = models?.directoryFor(sessionId).store ?? null;
          } catch {
            directory = null;
          }
          return { t, directory };
        }
      },
      QuotaChip
    );
  });
  registerProviderSettings(
    ctx,
    {
      id: "hduhelp-ai",
      order: 46,
      label: () => t("nav"),
      locale: NS,
      inject: () => ({ t })
    },
    HduhelpPanel
  );
}

      if (module.exports && typeof module.exports.__setOptionalRequire === "function") {
        module.exports.__setOptionalRequire(__optionalRequire);
      }
      return module.exports;
    },
  });
})(typeof window !== "undefined" ? window : typeof self !== "undefined" ? self : null);
