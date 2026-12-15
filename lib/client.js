// Generated from src/client/index.tsx via scripts/build-client.mjs — do not edit directly.
(function (root) {
  if (!root || !root.__ModuleLoader__ || typeof root.__ModuleLoader__.load !== "function") return;
  root.__ModuleLoader__.load({
    id: "dsh-hduhelp-ai",
    factory: function (require) {
      var module = { exports: {} };
      var exports = module.exports;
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
  apply: () => apply,
  inject: () => inject,
  name: () => name
});
module.exports = __toCommonJS(index_exports);
var import_react9 = require("react");

// node_modules/dsh-provider-ui/dist/core/types.js
var DEFAULT_UI_MESSAGES = {
  showSecret: "Show",
  hideSecret: "Hide",
  copy: "Copy",
  copied: "Copied",
  copyFailed: "Copy failed",
  confirm: "Confirm",
  close: "Close",
  save: "Save",
  discard: "Discard",
  saving: "Saving\u2026",
  unsavedChanges: "Unsaved changes",
  refresh: "Refresh",
  refreshing: "Refreshing\u2026",
  searchModels: "Filter models\u2026",
  noModels: "No models available",
  noMatches: "No matching models",
  clear: "Clear",
  enableAll: "Enable all",
  disableAll: "Disable all",
  enabled: "Enabled",
  stale: "Stale",
  unavailable: "Unavailable",
  disabled: "Disabled"
};

// node_modules/dsh-provider-ui/dist/generated/styles.js
var PROVIDER_UI_STYLES = `/* dsh-provider-ui v2 (2026-12-15.1) \u2014 AUTO-GENERATED */
@layer dpui.tokens, dpui.base, dpui.components;

@layer dpui.tokens {
  /* --- src/tokens/generated/tokens.css --- */
  /* AUTO-GENERATED FROM src/tokens/tokens.json \u2014 DO NOT EDIT DIRECTLY */
  :where(:root, :host) {
    --dpui-dur-none: 0ms;
    --dpui-dur-instant: 80ms;
    --dpui-dur-feedback: 120ms;
    --dpui-dur-exit: 120ms;
    --dpui-dur-open: 250ms;
    --dpui-dur-slide: 220ms;
    --dpui-dur-bounce: 280ms;
    --dpui-ease: cubic-bezier(0.2, 0, 0, 1);
    --dpui-ease-settle: cubic-bezier(0.22, 1, 0.36, 1);
    --dpui-ease-glide: cubic-bezier(0.4, 0, 0.2, 1);
    --dpui-ease-spring: cubic-bezier(0.32, 0.72, 0, 1);
    --dpui-spring: cubic-bezier(0.32, 0.72, 0, 1);
    --dpui-dist-nudge: 4px;
    --dpui-dist-travel: 8px;
    --dpui-dist-switch-overshoot: 1px;
    --dpui-scale-dropdown: 0.97;
    --dpui-scale-dropdown-exit: 0.99;
    --dpui-scale-dialog: 0.96;
    --dpui-blur-enter: 3px;
    --dpui-layer-sticky: 10;
    --dpui-layer-popover: 10000;
    --dpui-layer-modal: 10100;
    --dpui-layer-tooltip: 10200;
  }

  :where(body, :host) {
    --dpui-font-mono: var(--ds-font-family-code, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace);
    --dpui-text: var(--dsw-alias-label-primary, #1f2328);
    --dpui-muted: var(--dsw-alias-label-secondary, #59636e);
    --dpui-subtle: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary, #76808c));
    --dpui-caption: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, #8c959f));
    --dpui-accent: var(--dsw-alias-brand-primary, #2563eb);
    --dpui-success: var(--dsw-alias-state-success-primary, #16a34a);
    --dpui-warning: var(--dsw-alias-state-warn-primary, #d97706);
    --dpui-error: var(--dsw-alias-state-error-primary, #dc2626);
    --dpui-idle: var(--dsw-alias-state-idle-primary, #6b7280);
    --dpui-base: var(--dsw-alias-bg-base, #ffffff);
    --dpui-surface: var(--dsw-alias-bg-layer-1, #f6f8fa);
    --dpui-overlay: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-overlay, #ffffff));
    --dpui-sidebar: var(--dsw-specific-sidebar-fill, var(--dsw-alias-bg-layer-1, #f6f8fa));
    --dpui-line: var(--dsw-alias-border-l1, rgba(31, 35, 40, 0.06));
    --dpui-on-accent: var(--dsw-alias-label-primary-foreground, #ffffff);
    --dpui-on-color: var(--dsw-alias-label-on-color, #ffffff);
    --dpui-track: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 6%, transparent));
    --dpui-card: var(--dsw-alias-bg-layer-1, #ffffff);
    --dpui-border: var(--dsw-alias-border-l2, rgba(31, 35, 40, 0.12));
    --dpui-border-hover: var(--dsw-alias-border-l3, rgba(31, 35, 40, 0.2));
    --dpui-plate: var(--dsw-alias-bg-layer-1, #f6f8fa);
    --dpui-plate-hover: var(--dsw-alias-bg-layer-2, #eef1f5);
    --dpui-hover: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 6%, transparent));
    --dpui-active: var(--dsw-alias-interactive-bg-active, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 10%, transparent));
    --dpui-selected: var(--dsw-alias-bg-base, #ffffff);
    --dpui-pill-shadow: 0 1px 2px rgba(20, 20, 19, 0.08);
    --dpui-switch-track: var(--dsw-alias-interactive-bg-active, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 14%, transparent));
    --dpui-switch-thumb: var(--dsw-alias-bg-base, #ffffff);
    --dpui-scrim: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.24));
    --dpui-shadow-sm: 0 1px 2px rgba(20, 20, 19, 0.18);
    --dpui-shadow: 0 10px 32px rgba(20, 20, 19, 0.16), 0 2px 8px rgba(20, 20, 19, 0.08);
    --dpui-modal-shadow: 0 24px 64px rgba(20, 20, 19, 0.2), 0 4px 12px rgba(20, 20, 19, 0.1);
    --dpui-focus-ring: color-mix(in srgb, var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary, #4176e6))) 36%, transparent);
    --dpui-r-xs: var(--dsw-radius-xs, 4px);
    --dpui-r-sm: var(--dsw-radius-sm, 8px);
    --dpui-r-md: var(--dsw-radius-md, 12px);
    --dpui-r-lg: var(--dsw-radius-lg, 16px);
    --dpui-r-pill: 999px;
    --dpui-fs-xs: calc(12px * var(--dpui-font-scale, 1));
    --dpui-fs-sm: calc(13px * var(--dpui-font-scale, 1));
    --dpui-fs-md: calc(14px * var(--dpui-font-scale, 1));
    --dpui-fs-lg: calc(15px * var(--dpui-font-scale, 1));
  }

  /* Re-evaluate --dpui-font-scale at [data-dpui="v2"] so subtree scaling works on :root, body, or UiRoot */
  :where([data-dpui="v2"]) {
    --dpui-fs-xs: calc(12px * var(--dpui-font-scale, 1));
    --dpui-fs-sm: calc(13px * var(--dpui-font-scale, 1));
    --dpui-fs-md: calc(14px * var(--dpui-font-scale, 1));
    --dpui-fs-lg: calc(15px * var(--dpui-font-scale, 1));
  }

  :where(body[data-ds-dark-theme], html[data-ds-dark-theme] body, html.dark body, body.dark) {
    --dpui-track: var(--dsw-specific-selector, var(--dsw-alias-bg-layer-2, #353638));
    --dpui-card: var(--dsw-alias-bg-layer-1, #232324);
    --dpui-border: var(--dsw-alias-border-l1, rgba(255, 255, 255, 0.09));
    --dpui-border-hover: var(--dsw-alias-border-l2, rgba(255, 255, 255, 0.18));
    --dpui-plate: var(--dsw-alias-bg-layer-1, #232324);
    --dpui-plate-hover: var(--dsw-alias-bg-layer-2, #2c2c2e);
    --dpui-hover: var(--dsw-alias-interactive-bg-hover, rgba(255, 255, 255, 0.08));
    --dpui-active: var(--dsw-alias-interactive-bg-active, rgba(255, 255, 255, 0.14));
    --dpui-selected: var(--dsw-alias-interactive-bg-active, rgba(255, 255, 255, 0.14));
    --dpui-pill-shadow: none;
    --dpui-switch-track: var(--dsw-specific-selector, rgba(255, 255, 255, 0.22));
    --dpui-switch-thumb: #ffffff;
    --dpui-scrim: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.5));
    --dpui-shadow-sm: 0 1px 2px rgba(20, 20, 19, 0.24);
    --dpui-shadow: 0 8px 28px rgba(0, 0, 0, 0.65), 0 2px 8px rgba(0, 0, 0, 0.45);
    --dpui-modal-shadow: 0 24px 64px rgba(0, 0, 0, 0.56), 0 4px 12px rgba(0, 0, 0, 0.36);
    --dpui-focus-ring: color-mix(in srgb, var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary, #7aaaff))) 48%, transparent);
  }

  /* Explicit subtree theme override only when UiRoot forces a mode differing from document */
  :where([data-dpui="v2"][data-dpui-theme-force="light"]) {
    --dpui-track: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 6%, transparent));
    --dpui-card: var(--dsw-alias-bg-layer-1, #ffffff);
    --dpui-border: var(--dsw-alias-border-l2, rgba(31, 35, 40, 0.12));
    --dpui-border-hover: var(--dsw-alias-border-l3, rgba(31, 35, 40, 0.2));
    --dpui-plate: var(--dsw-alias-bg-layer-1, #f6f8fa);
    --dpui-plate-hover: var(--dsw-alias-bg-layer-2, #eef1f5);
    --dpui-hover: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 6%, transparent));
    --dpui-active: var(--dsw-alias-interactive-bg-active, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 10%, transparent));
    --dpui-selected: var(--dsw-alias-bg-base, #ffffff);
    --dpui-pill-shadow: 0 1px 2px rgba(20, 20, 19, 0.08);
    --dpui-switch-track: var(--dsw-alias-interactive-bg-active, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 14%, transparent));
    --dpui-switch-thumb: var(--dsw-alias-bg-base, #ffffff);
    --dpui-scrim: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.24));
    --dpui-shadow-sm: 0 1px 2px rgba(20, 20, 19, 0.18);
    --dpui-shadow: 0 10px 32px rgba(20, 20, 19, 0.16), 0 2px 8px rgba(20, 20, 19, 0.08);
    --dpui-modal-shadow: 0 24px 64px rgba(20, 20, 19, 0.2), 0 4px 12px rgba(20, 20, 19, 0.1);
    --dpui-focus-ring: color-mix(in srgb, var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary, #4176e6))) 36%, transparent);
  }

  :where([data-dpui="v2"][data-dpui-theme-force="dark"]) {
    --dpui-track: var(--dsw-specific-selector, var(--dsw-alias-bg-layer-2, #353638));
    --dpui-card: var(--dsw-alias-bg-layer-1, #232324);
    --dpui-border: var(--dsw-alias-border-l1, rgba(255, 255, 255, 0.09));
    --dpui-border-hover: var(--dsw-alias-border-l2, rgba(255, 255, 255, 0.18));
    --dpui-plate: var(--dsw-alias-bg-layer-1, #232324);
    --dpui-plate-hover: var(--dsw-alias-bg-layer-2, #2c2c2e);
    --dpui-hover: var(--dsw-alias-interactive-bg-hover, rgba(255, 255, 255, 0.08));
    --dpui-active: var(--dsw-alias-interactive-bg-active, rgba(255, 255, 255, 0.14));
    --dpui-selected: var(--dsw-alias-interactive-bg-active, rgba(255, 255, 255, 0.14));
    --dpui-pill-shadow: none;
    --dpui-switch-track: var(--dsw-specific-selector, rgba(255, 255, 255, 0.22));
    --dpui-switch-thumb: #ffffff;
    --dpui-scrim: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.5));
    --dpui-shadow-sm: 0 1px 2px rgba(20, 20, 19, 0.24);
    --dpui-shadow: 0 8px 28px rgba(0, 0, 0, 0.65), 0 2px 8px rgba(0, 0, 0, 0.45);
    --dpui-modal-shadow: 0 24px 64px rgba(0, 0, 0, 0.56), 0 4px 12px rgba(0, 0, 0, 0.36);
    --dpui-focus-ring: color-mix(in srgb, var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary, #7aaaff))) 48%, transparent);
  }
}

@layer dpui.base {
  /* --- src/primitives/styles/base.css --- */
  [data-dpui="v2"],
  [data-dpui="v2"] *,
  [data-dpui="v2"] *::before,
  [data-dpui="v2"] *::after {
    box-sizing: border-box;
  }

  [data-dpui="v2"] {
    color: var(--dpui-text);
    font-family: var(--dsw-font-family, inherit);
    font-size: var(--dpui-fs-md);
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
  }

  [data-dpui="v2"] [hidden] {
    display: none !important;
  }

  [data-dpui="v2"] :is(button, input, select, textarea, a, [tabindex]):focus-visible {
    outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dpui-accent));
    outline-offset: 2px;
  }

  [data-dpui-gutter="stable"] {
    scrollbar-gutter: stable;
  }

  @keyframes dp2-spin {
    to {
      transform: rotate(360deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    [data-dpui="v2"],
    [data-dpui="v2"] *,
    [data-dpui="v2"] *::before,
    [data-dpui="v2"] *::after {
      animation: none !important;
      transition: none !important;
      scroll-behavior: auto !important;
    }
  }

  body[data-dpui-motion="reduced"] [data-dpui="v2"],
  body[data-dpui-motion="reduced"] [data-dpui="v2"] *,
  body[data-dpui-motion="reduced"] [data-dpui="v2"] *::before,
  body[data-dpui-motion="reduced"] [data-dpui="v2"] *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}

@layer dpui.components {
  /* --- src/primitives/basic/basic.css --- */
  /* Shared material plate for interactive controls */
  .dp2-button,
  .dp2-input,
  .dp2-textarea,
  .dp2-select {
    color: var(--dpui-text);
    background: var(--dpui-plate);
    border: 1px solid var(--dpui-border);
    border-radius: var(--dpui-r-sm);
    font: inherit;
    font-size: var(--dpui-fs-sm);
    line-height: 1.4;
    transition:
      background-color var(--dpui-dur-feedback) var(--dpui-ease),
      border-color var(--dpui-dur-feedback) var(--dpui-ease),
      color var(--dpui-dur-feedback) var(--dpui-ease),
      box-shadow var(--dpui-dur-feedback) var(--dpui-ease),
      opacity var(--dpui-dur-feedback) var(--dpui-ease);
  }

  /* Button */
  .dp2-button {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-height: 32px;
    padding: 6px 11px;
    line-height: 18px;
    font-weight: 500;
    white-space: nowrap;
    cursor: pointer;
    user-select: none;
  }

  .dp2-button[data-size="sm"] {
    min-height: 28px;
    padding: 4px 10px;
    font-size: var(--dpui-fs-xs);
    border-radius: var(--dpui-r-sm);
  }

  .dp2-button[data-icon-only="true"] {
    width: 32px;
    padding: 0;
  }

  .dp2-button[data-icon-only="true"][data-size="sm"] {
    width: 28px;
  }

  .dp2-button:hover:not(:disabled) {
    border-color: var(--dpui-border-hover);
    background: var(--dpui-plate-hover);
  }

  .dp2-button:active:not(:disabled) {
    background: var(--dpui-active);
  }

  .dp2-button[data-variant="primary"] {
    background: var(--dpui-accent);
    border-color: transparent;
    color: var(--dpui-on-accent);
  }

  .dp2-button[data-variant="primary"]:hover:not(:disabled) {
    filter: brightness(1.06);
  }

  .dp2-button[data-variant="subtle"] {
    background: transparent;
    border-color: var(--dpui-border);
  }

  .dp2-button[data-variant="subtle"]:hover:not(:disabled) {
    background: var(--dpui-hover);
  }

  .dp2-button[data-variant="ghost"] {
    background: transparent;
    border-color: transparent;
    box-shadow: none;
    color: var(--dpui-muted);
  }

  .dp2-button[data-variant="ghost"]:hover:not(:disabled) {
    background: var(--dpui-hover);
    color: var(--dpui-text);
  }

  .dp2-button[data-variant="danger"] {
    color: var(--dpui-error);
    border-color: color-mix(in srgb, var(--dpui-error) 35%, transparent);
    background: color-mix(in srgb, var(--dpui-error) 7%, transparent);
    box-shadow: none;
  }

  .dp2-button[data-variant="danger"]:hover:not(:disabled) {
    background: color-mix(in srgb, var(--dpui-error) 14%, transparent);
    border-color: color-mix(in srgb, var(--dpui-error) 55%, transparent);
  }

  .dp2-button[data-confirming="true"] {
    background: var(--dpui-error);
    border-color: var(--dpui-error);
    color: var(--dpui-on-color);
  }

  .dp2-button[data-confirming="true"]:hover:not(:disabled) {
    background: var(--dpui-error);
    filter: brightness(1.06);
  }

  .dp2-button:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  .dp2-button-content {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .dp2-button-content-loading {
    opacity: 0.72;
  }

  .dp2-button-spinner {
    width: 12px;
    height: 12px;
    border-radius: var(--dpui-r-pill);
    border: 1.5px solid currentColor;
    border-right-color: transparent;
    animation: dp2-spin var(--dpui-dur-bounce) linear infinite;
  }

  /* Switch with armed-motion guard (completely still on first paint) */
  .dp2-switch {
    position: relative;
    display: inline-flex;
    align-items: center;
    flex: none;
    width: 36px;
    height: 20px;
    padding: 2px;
    border: 0;
    border-radius: var(--dpui-r-pill);
    corner-shape: round;
    background: var(--dpui-switch-track);
    cursor: pointer;
  }

  .dp2-switch[data-moved="true"] {
    transition: background-color var(--dpui-dur-feedback) var(--dpui-ease);
  }

  .dp2-switch[data-checked="true"] {
    background: var(--dpui-accent);
  }

  .dp2-switch:disabled {
    cursor: not-allowed;
    opacity: 0.48;
  }

  .dp2-switch-thumb {
    width: 16px;
    height: 16px;
    border-radius: var(--dpui-r-pill);
    corner-shape: round;
    background: var(--dpui-switch-thumb);
    box-shadow: var(--dpui-shadow-sm);
    transform: translateX(0);
  }

  .dp2-switch[data-checked="true"] .dp2-switch-thumb {
    background: var(--dpui-on-accent);
    transform: translateX(16px);
  }

  .dp2-switch[data-moved="true"][data-checked="true"] .dp2-switch-thumb {
    animation: dp2-switch-on var(--dpui-dur-bounce) var(--dpui-spring) both;
  }

  .dp2-switch[data-moved="true"][data-checked="false"] .dp2-switch-thumb {
    animation: dp2-switch-off var(--dpui-dur-bounce) var(--dpui-spring) both;
  }

  @keyframes dp2-switch-on {
    0% {
      transform: translateX(0);
    }
    55% {
      transform: translateX(calc(16px + var(--dpui-dist-switch-overshoot)));
    }
    80%,
    100% {
      transform: translateX(16px);
    }
  }

  @keyframes dp2-switch-off {
    0% {
      transform: translateX(16px);
    }
    55% {
      transform: translateX(calc(-1 * var(--dpui-dist-switch-overshoot)));
    }
    80%,
    100% {
      transform: translateX(0);
    }
  }

  /* Form Inputs */
  .dp2-input,
  .dp2-textarea,
  .dp2-select {
    width: 100%;
    min-width: 0;
    min-height: 32px;
    padding: 6px 10px;
    line-height: 18px;
  }

  .dp2-input::placeholder,
  .dp2-textarea::placeholder {
    color: var(--dpui-caption);
    opacity: 1;
  }

  .dp2-input:focus-visible,
  .dp2-textarea:focus-visible,
  .dp2-select:focus-visible {
    border-color: var(--dpui-accent);
    box-shadow: 0 0 0 2px var(--dpui-focus-ring);
    outline: none;
  }

  .dp2-input:disabled,
  .dp2-textarea:disabled,
  .dp2-select:disabled {
    cursor: not-allowed;
    opacity: 0.55;
  }

  .dp2-textarea {
    min-height: 76px;
    padding: 8px 10px;
    resize: vertical;
  }

  .dp2-select-wrap {
    position: relative;
    display: inline-flex;
    width: 100%;
    min-width: 0;
  }

  .dp2-select {
    cursor: pointer;
    padding-right: 26px;
  }

  .dp2-secret-input {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
    min-width: 0;
  }

  .dp2-secret-input-field {
    padding-right: 60px;
  }

  .dp2-secret-input-toggle {
    position: absolute;
    right: 4px;
    border: 0;
    border-radius: var(--dpui-r-xs);
    padding: 3px 7px;
    background: transparent;
    color: var(--dpui-muted);
    font: inherit;
    font-size: var(--dpui-fs-xs);
    cursor: pointer;
    transition: background-color var(--dpui-dur-feedback) var(--dpui-ease), color var(--dpui-dur-feedback) var(--dpui-ease);
  }

  .dp2-secret-input-toggle:hover:not(:disabled) {
    background: var(--dpui-hover);
    color: var(--dpui-text);
  }

  .dp2-secret-input-toggle:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  /* Field */
  .dp2-field {
    display: flex;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
  }

  .dp2-field-label {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    color: var(--dpui-text);
    font-size: var(--dpui-fs-sm);
    font-weight: 550;
  }

  .dp2-field-required {
    color: var(--dpui-error);
  }

  .dp2-field-description {
    color: var(--dpui-muted);
    font-size: var(--dpui-fs-xs);
    line-height: 1.45;
  }

  .dp2-field-error {
    color: var(--dpui-error);
    font-size: var(--dpui-fs-xs);
    line-height: 1.45;
  }

  .dp2-field[data-invalid="true"] .dp2-input,
  .dp2-field[data-invalid="true"] .dp2-textarea,
  .dp2-field[data-invalid="true"] .dp2-select {
    border-color: var(--dpui-error);
  }

  /* Feedback: Tag, Chip, StatusDot, Notice */
  .dp2-tag {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 1px 6px;
    border-radius: var(--dpui-r-xs);
    border: 0;
    background: var(--dpui-hover);
    color: var(--dpui-muted);
    font-size: var(--dpui-fs-xs);
    font-weight: 500;
    line-height: 1.45;
    white-space: nowrap;
  }

  .dp2-tag[data-tone="brand"] {
    color: var(--dpui-accent);
    background: color-mix(in srgb, var(--dpui-accent) 12%, transparent);
  }

  .dp2-tag[data-tone="ok"] {
    color: var(--dpui-success);
    background: color-mix(in srgb, var(--dpui-success) 12%, transparent);
  }

  .dp2-tag[data-tone="warn"] {
    color: var(--dpui-warning);
    background: color-mix(in srgb, var(--dpui-warning) 12%, transparent);
  }

  .dp2-tag[data-tone="error"] {
    color: var(--dpui-error);
    background: color-mix(in srgb, var(--dpui-error) 12%, transparent);
  }

  .dp2-chip {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-height: 28px;
    padding: 3px 10px;
    border: 1px solid var(--dpui-border);
    border-radius: var(--dpui-r-sm);
    background: var(--dpui-surface);
    color: var(--dpui-muted);
    font: inherit;
    font-size: var(--dpui-fs-xs);
    font-weight: 500;
    cursor: pointer;
    transition: background-color var(--dpui-dur-feedback) var(--dpui-ease), border-color var(--dpui-dur-feedback) var(--dpui-ease), color var(--dpui-dur-feedback) var(--dpui-ease);
  }

  .dp2-chip:hover:not(:disabled) {
    background: var(--dpui-hover);
    color: var(--dpui-text);
  }

  .dp2-chip[data-active="true"] {
    border-color: color-mix(in srgb, var(--dpui-accent) 42%, transparent);
    background: color-mix(in srgb, var(--dpui-accent) 12%, transparent);
    color: var(--dpui-accent);
  }

  .dp2-chip:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  .dp2-status-dot {
    display: inline-block;
    flex: none;
    width: 7px;
    height: 7px;
    border-radius: var(--dpui-r-pill);
    background: var(--dpui-idle);
  }

  .dp2-status-dot[data-tone="brand"] { background: var(--dpui-accent); }
  .dp2-status-dot[data-tone="ok"] { background: var(--dpui-success); }
  .dp2-status-dot[data-tone="warn"] { background: var(--dpui-warning); }
  .dp2-status-dot[data-tone="error"] { background: var(--dpui-error); }
  .dp2-status-dot[data-tone="default"] { background: var(--dpui-muted); }

  .dp2-notice {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 10px 12px;
    border-radius: var(--dpui-r-sm);
    border: 1px solid var(--dpui-border);
    background: var(--dpui-surface);
    color: var(--dpui-text);
    font-size: var(--dpui-fs-sm);
    line-height: 1.48;
  }

  .dp2-notice[data-kind="ok"] {
    border-color: color-mix(in srgb, var(--dpui-success) 32%, transparent);
    background: color-mix(in srgb, var(--dpui-success) 8%, transparent);
  }

  .dp2-notice[data-kind="warn"] {
    border-color: color-mix(in srgb, var(--dpui-warning) 34%, transparent);
    background: color-mix(in srgb, var(--dpui-warning) 9%, transparent);
  }

  .dp2-notice[data-kind="error"] {
    border-color: color-mix(in srgb, var(--dpui-error) 34%, transparent);
    background: color-mix(in srgb, var(--dpui-error) 9%, transparent);
  }

  .dp2-notice[data-kind="busy"] {
    border-color: color-mix(in srgb, var(--dpui-accent) 30%, transparent);
    background: color-mix(in srgb, var(--dpui-accent) 8%, transparent);
  }

  /* CodeBlock & KeyValueRow */
  .dp2-code-block-wrap {
    position: relative;
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .dp2-code-block {
    margin: 0;
    padding: 10px 72px 10px 12px;
    border: 1px solid var(--dpui-border);
    border-radius: var(--dpui-r-sm);
    background: var(--dpui-surface);
    color: var(--dpui-text);
    font-family: var(--dpui-font-mono);
    font-size: var(--dpui-fs-xs);
    line-height: 1.5;
    overflow-x: auto;
  }

  .dp2-code-block-copy {
    position: absolute;
    top: 6px;
    right: 6px;
  }

  .dp2-key-value {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 7px 0;
    border-top: 0.5px solid var(--dpui-line);
    font-size: var(--dpui-fs-sm);
  }

  .dp2-key-value:first-child {
    border-top: 0;
  }

  .dp2-key-value-label {
    color: var(--dpui-subtle);
    flex: none;
  }

  .dp2-key-value-value {
    color: var(--dpui-text);
    text-align: right;
    min-width: 0;
    word-break: break-word;
  }

  /* Layout helpers */
  .dp2-stack {
    display: flex;
    flex-direction: column;
    gap: var(--dp2-stack-gap, 12px);
    min-width: 0;
  }

  .dp2-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--dp2-row-gap, 8px);
    min-width: 0;
  }

  .dp2-row-between {
    justify-content: space-between;
  }

  .dp2-row-nowrap {
    flex-wrap: nowrap;
  }

  .dp2-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(var(--dp2-grid-min, 200px), 1fr));
    gap: var(--dp2-grid-gap, 12px);
    min-width: 0;
  }

  .dp2-card {
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-width: 0;
    padding: 14px 16px;
    border: 1px solid var(--dpui-border);
    border-radius: var(--dpui-r-md);
    background: var(--dpui-card);
  }

  .dp2-card[data-active="true"] {
    border-color: var(--dpui-accent);
    box-shadow: 0 0 0 1px var(--dpui-accent);
  }

  /* --- src/primitives/navigation/navigation.css --- */
  .dp2-segment-group {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 2px;
    min-width: 0;
    padding: 2px;
    border: 0;
    border-radius: var(--dpui-r-sm);
    background: var(--dpui-track);
  }

  .dp2-segment-group[data-has-highlight="true"]::before {
    content: '';
    position: absolute;
    z-index: 0;
    inset: 0 auto auto 0;
    width: var(--dp2-highlight-w);
    height: var(--dp2-highlight-h);
    border-radius: var(--dpui-r-xs);
    background: var(--dpui-selected);
    box-shadow: var(--dpui-pill-shadow);
    pointer-events: none;
    transform: translate(var(--dp2-highlight-x), var(--dp2-highlight-y));
  }

  .dp2-segment-group[data-has-highlight="true"][data-pill-animated="true"]::before {
    transition:
      transform var(--dpui-dur-slide) var(--dpui-ease-glide),
      width var(--dpui-dur-slide) var(--dpui-ease-glide),
      height var(--dpui-dur-slide) var(--dpui-ease-glide);
  }

  .dp2-segment {
    position: relative;
    z-index: 1;
    min-width: 0;
    min-height: 26px;
    padding: 4px 10px;
    border: 0;
    border-radius: var(--dpui-r-xs);
    background: transparent;
    color: var(--dpui-muted);
    font: inherit;
    font-size: var(--dpui-fs-sm);
    font-weight: 500;
    line-height: 1.35;
    cursor: pointer;
    user-select: none;
    transition: background-color var(--dpui-dur-feedback) var(--dpui-ease), color var(--dpui-dur-feedback) var(--dpui-ease);
  }

  .dp2-segment-group:not([data-has-highlight="true"]) > .dp2-segment[data-active="true"] {
    background: var(--dpui-selected);
    box-shadow: var(--dpui-pill-shadow);
  }

  .dp2-segment:hover:not(:disabled),
  .dp2-segment[data-active="true"] {
    color: var(--dpui-text);
  }

  .dp2-segment:disabled {
    cursor: not-allowed;
    opacity: 0.48;
  }

  /* --- src/primitives/overlay/overlay.css --- */
  .dp2-popover,
  .dp2-modal {
    color: var(--dpui-text);
    background: var(--dpui-card);
    border: 1px solid var(--dpui-border);
    border-radius: var(--dpui-r-md);
    box-shadow: var(--dpui-shadow);
    font-size: var(--dpui-fs-sm);
  }

  .dp2-popover {
    position: fixed;
    z-index: var(--dpui-layer-popover);
    min-width: 240px;
    max-width: min(380px, calc(100vw - 24px));
    overflow: auto;
    opacity: 0;
    pointer-events: none;
    transform: translateY(var(--dpui-dist-nudge)) scale(var(--dpui-scale-dropdown-exit));
    scale: calc(var(--dpui-scale-dropdown) / var(--dpui-scale-dropdown-exit));
    transition:
      opacity var(--dpui-dur-exit) var(--dpui-ease-settle),
      transform var(--dpui-dur-exit) var(--dpui-ease-settle),
      scale var(--dpui-dur-none) linear var(--dpui-dur-exit),
      visibility var(--dpui-dur-none) linear var(--dpui-dur-exit);
    visibility: hidden;
  }

  .dp2-popover[data-placement="below"] {
    transform: translateY(calc(-1 * var(--dpui-dist-nudge))) scale(var(--dpui-scale-dropdown-exit));
  }

  .dp2-popover[data-open="true"] {
    opacity: 1;
    pointer-events: auto;
    transform: none;
    scale: 1;
    visibility: visible;
    transition:
      opacity var(--dpui-dur-open) var(--dpui-ease-settle),
      transform var(--dpui-dur-open) var(--dpui-ease-settle),
      scale var(--dpui-dur-open) var(--dpui-ease-settle),
      visibility var(--dpui-dur-none) linear;
  }

  .dp2-modal-scrim {
    position: fixed;
    inset: 0;
    z-index: var(--dpui-layer-modal);
    display: grid;
    place-items: center;
    padding: 16px;
    background: var(--dpui-scrim);
    opacity: 0;
    transition:
      opacity var(--dpui-dur-exit) var(--dpui-ease),
      visibility var(--dpui-dur-none) linear var(--dpui-dur-exit);
    visibility: hidden;
  }

  .dp2-modal-scrim[data-open="true"] {
    opacity: 1;
    visibility: visible;
    transition:
      opacity var(--dpui-dur-open) var(--dpui-ease),
      visibility var(--dpui-dur-none) linear;
  }

  .dp2-modal {
    display: flex;
    flex-direction: column;
    width: min(560px, 100%);
    max-height: min(720px, calc(100vh - 32px));
    border-radius: var(--dpui-r-lg);
    background: var(--dpui-overlay);
    box-shadow: var(--dpui-modal-shadow);
    overflow: hidden;
    transform: scale(var(--dpui-scale-dialog));
    transition: transform var(--dpui-dur-exit) var(--dpui-ease-settle);
  }

  .dp2-modal[data-size="sm"] {
    width: min(400px, 100%);
  }

  .dp2-modal[data-size="lg"] {
    width: min(720px, 100%);
  }

  .dp2-modal-scrim[data-open="true"] .dp2-modal {
    transform: none;
    transition: transform var(--dpui-dur-open) var(--dpui-ease-settle);
  }

  .dp2-overlay-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 14px;
    border-bottom: 0.5px solid var(--dpui-line);
  }

  .dp2-overlay-title {
    min-width: 0;
    color: var(--dpui-text);
    font-size: var(--dpui-fs-md);
    font-weight: 600;
  }

  .dp2-overlay-body {
    padding: 14px;
    overflow: auto;
  }

  .dp2-overlay-foot {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    padding: 10px 14px;
    border-top: 0.5px solid var(--dpui-line);
  }

  .dp2-overlay-close {
    flex: none;
    border: 0;
    border-radius: var(--dpui-r-sm);
    padding: 4px 8px;
    color: var(--dpui-subtle);
    background: transparent;
    font: inherit;
    font-size: var(--dpui-fs-xs);
    cursor: pointer;
    transition: background-color var(--dpui-dur-feedback) var(--dpui-ease), color var(--dpui-dur-feedback) var(--dpui-ease);
  }

  .dp2-overlay-close:hover {
    background: var(--dpui-hover);
    color: var(--dpui-text);
  }

  .dp2-popover-item {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    min-height: 32px;
    border: 0;
    border-radius: var(--dpui-r-xs);
    padding: 2px 7px;
    color: var(--dpui-text);
    background: transparent;
    font: inherit;
    font-size: var(--dpui-fs-sm);
    text-align: left;
    cursor: pointer;
    transition: background-color var(--dpui-dur-feedback) var(--dpui-ease);
  }

  .dp2-popover-item:hover:not(:disabled) {
    background: var(--dpui-hover);
  }

  .dp2-popover-item:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  .dp2-popover-item-icon {
    display: inline-flex;
    align-items: center;
    color: var(--dpui-muted);
    margin-top: 2px;
  }

  .dp2-popover-item-text {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  .dp2-popover-item-label {
    color: var(--dpui-text);
    font-weight: 500;
  }

  .dp2-popover-item-desc {
    color: var(--dpui-subtle);
    font-size: var(--dpui-fs-xs);
  }

  .dp2-popover-divider {
    margin: 6px 0;
    border: 0;
    border-top: 0.5px solid var(--dpui-line);
  }

  /* --- src/patterns/settings/settings.css --- */
  .dp2-settings-root,
  .dp2-settings-page,
  .dp2-settings-page * {
    min-width: 0;
  }

  .dp2-settings-page {
    display: flex;
    flex-direction: column;
    gap: 16px;
    width: 100%;
    color: var(--dpui-text);
    font-family: var(--dsw-font-family, inherit);
    font-size: var(--dpui-fs-md);
  }

  .dp2-settings-page[data-variant="section"] {
    padding-top: 16px;
  }

  .dp2-settings-page[data-variant="card"] {
    padding: 18px 20px;
    border: 1px solid var(--dpui-border);
    border-radius: var(--dpui-r-md);
    background: var(--dpui-surface);
  }

  .dp2-settings-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px 16px;
  }

  .dp2-settings-header-text {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }

  .dp2-settings-header-actions {
    display: flex;
    align-items: center;
    flex: none;
    gap: 8px;
  }

  .dp2-settings-title {
    margin: 0;
    color: var(--dpui-text);
    font-family: var(--dsw-font-family, inherit);
    font-size: var(--dpui-fs-lg);
    font-weight: 600;
    line-height: 1.35;
  }

  .dp2-settings-description {
    margin: 0;
    color: var(--dpui-subtle);
    font-size: var(--dpui-fs-xs);
    line-height: 1.5;
  }

  .dp2-settings-fieldset {
    min-inline-size: 0;
    margin: 0;
    padding: 0;
    border: 0;
  }

  .dp2-settings-content,
  .dp2-settings-group-content,
  .dp2-settings-panels {
    display: flex;
    flex-direction: column;
  }

  .dp2-settings-group {
    padding: 24px 0 4px;
    border-top: 0.5px solid var(--dpui-line);
  }

  .dp2-settings-group:first-child {
    padding-top: 16px;
    border-top: 0;
  }

  .dp2-settings-group-title {
    margin: 0 0 4px;
    color: var(--dpui-muted);
    font-size: var(--dpui-fs-xs);
    font-weight: 600;
    letter-spacing: 0.04em;
    line-height: 18px;
  }

  .dp2-settings-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px 8px;
    padding: 16px 0;
    border-top: 0.5px solid var(--dpui-line);
  }

  .dp2-settings-row:first-child,
  .dp2-notice + .dp2-settings-row {
    border-top: 0;
  }

  .dp2-settings-row[data-layout="block"] {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }

  .dp2-settings-row[data-sub="true"] {
    border-top: 0;
    padding-top: 0;
  }

  .dp2-settings-row[data-sub="true"]:not([data-layout="block"]) {
    margin-left: 8px;
    padding: 6px 0 10px 14px;
    border-left: 1.5px solid var(--dpui-border);
  }

  .dp2-settings-row[data-sub="true"][data-nested="true"]:not([data-layout="block"]) {
    margin-left: 22px;
  }

  /* When disabled, dim primary text & controls while keeping explanatory note readable */
  .dp2-settings-row[data-disabled="true"] .dp2-settings-row-head,
  .dp2-settings-row[data-disabled="true"] .dp2-settings-row-description,
  .dp2-settings-row[data-disabled="true"] .dp2-settings-row-control {
    opacity: 0.5;
  }

  .dp2-settings-row[data-disabled="true"] .dp2-settings-row-control {
    pointer-events: none;
  }

  .dp2-settings-row-text {
    flex: 1 1 140px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding-right: 40px;
  }

  .dp2-settings-row[data-control-width="wide"] .dp2-settings-row-text {
    flex: 1 1 220px;
  }

  .dp2-settings-row[data-layout="block"] .dp2-settings-row-text {
    flex: none;
    padding-right: 0;
  }

  .dp2-settings-row-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .dp2-settings-row-title-wrap {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }

  .dp2-settings-row-lead,
  .dp2-settings-row-aside {
    display: inline-flex;
    align-items: center;
    flex: none;
    gap: 6px;
  }

  .dp2-settings-row-title {
    color: var(--dpui-text);
    font-size: var(--dpui-fs-md);
    font-weight: 400;
    line-height: 22px;
  }

  .dp2-settings-row-description {
    color: var(--dpui-subtle);
    font-size: var(--dpui-fs-xs);
    line-height: 18px;
  }

  .dp2-settings-row-note {
    color: var(--dpui-muted);
    font-size: var(--dpui-fs-xs);
    line-height: 18px;
  }

  .dp2-settings-row-note[data-tone="accent"] {
    color: var(--dpui-accent);
  }

  .dp2-settings-row-note[data-tone="warn"] {
    color: var(--dpui-warning);
  }

  .dp2-settings-row-control {
    flex: none;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .dp2-settings-row[data-layout="block"] .dp2-settings-row-control {
    width: 100%;
    display: block;
  }

  .dp2-settings-tabs {
    container-type: inline-size;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .dp2-settings-tab-list {
    display: flex;
    width: 100%;
  }

  .dp2-settings-tab {
    flex: 1 1 0;
    min-width: max-content;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
  }

  .dp2-settings-tab-icon {
    display: inline-flex;
    align-items: center;
  }

  .dp2-settings-tab-label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .dp2-settings-tab-badge {
    color: var(--dpui-muted);
    font-size: var(--dpui-fs-xs);
  }

  .dp2-settings-panels {
    position: relative;
  }

  .dp2-settings-panel {
    display: flex;
    flex-direction: column;
    outline: none;
  }

  .dp2-settings-panel[data-active="true"][data-direction="forward"] {
    --dp2-panel-shift: var(--dpui-dist-travel);
    animation: dp2-settings-panel-in var(--dpui-dur-open) var(--dpui-ease-settle) both;
  }

  .dp2-settings-panel[data-active="true"][data-direction="back"] {
    --dp2-panel-shift: calc(-1 * var(--dpui-dist-travel));
    animation: dp2-settings-panel-in var(--dpui-dur-open) var(--dpui-ease-settle) both;
  }

  .dp2-preview-cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 8px;
    width: 100%;
  }

  .dp2-preview-card {
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-width: 0;
    padding: 12px;
    border: 1px solid var(--dpui-border);
    border-radius: var(--dpui-r-md);
    background: var(--dpui-card);
    color: var(--dpui-text);
    font: inherit;
    text-align: left;
    cursor: pointer;
    transition:
      border-color var(--dpui-dur-feedback) var(--dpui-ease),
      box-shadow var(--dpui-dur-feedback) var(--dpui-ease);
  }

  .dp2-preview-card:hover:not(:disabled):not([data-active="true"]) {
    border-color: var(--dpui-border-hover);
  }

  .dp2-preview-card[data-active="true"] {
    border-color: var(--dpui-accent);
    box-shadow: 0 0 0 1px var(--dpui-accent);
  }

  .dp2-preview-card:disabled {
    cursor: not-allowed;
    opacity: 0.48;
  }

  .dp2-preview-card-label {
    font-size: var(--dpui-fs-sm);
    font-weight: 600;
  }

  .dp2-preview-card-content {
    color: var(--dpui-muted);
    font-size: var(--dpui-fs-xs);
  }

  .dp2-dirty-bar {
    position: sticky;
    bottom: 0;
    z-index: var(--dpui-layer-sticky);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 10px 14px;
    border: 1px solid var(--dpui-border);
    border-radius: var(--dpui-r-md);
    background: var(--dpui-overlay);
    box-shadow: var(--dpui-shadow);
    animation: dp2-dirty-in var(--dpui-dur-open) var(--dpui-spring) both;
  }

  .dp2-dirty-message {
    color: var(--dpui-text);
    font-size: var(--dpui-fs-sm);
    font-weight: 500;
  }

  .dp2-dirty-actions {
    display: flex;
    flex: none;
    gap: 8px;
  }

  [data-readonly="true"] .dp2-dirty-bar {
    display: none;
  }

  @container (max-width: 39em) {
    .dp2-settings-tab-list {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
    }

    .dp2-settings-tab {
      min-width: 0;
    }
  }

  @keyframes dp2-settings-panel-in {
    from {
      opacity: 0;
      filter: blur(var(--dpui-blur-enter));
      transform: translateX(var(--dp2-panel-shift, var(--dpui-dist-travel)));
    }
    to {
      opacity: 1;
      filter: none;
      transform: none;
    }
  }

  @keyframes dp2-dirty-in {
    from {
      opacity: 0;
      transform: translateY(var(--dpui-dist-nudge));
    }
    to {
      opacity: 1;
      transform: none;
    }
  }

  /* --- src/patterns/models/models.css --- */
  .dp2-model-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;
    min-width: 0;
  }

  .dp2-model-toolbar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px 12px;
  }

  .dp2-model-search {
    position: relative;
    flex: 1 1 200px;
    min-width: 0;
  }

  .dp2-model-search .dp2-input {
    padding-right: 54px;
  }

  .dp2-model-search-clear {
    position: absolute;
    top: 50%;
    right: 4px;
    transform: translateY(-50%);
    border: 0;
    border-radius: var(--dpui-r-xs);
    padding: 2px 6px;
    background: transparent;
    color: var(--dpui-muted);
    font: inherit;
    font-size: var(--dpui-fs-xs);
    cursor: pointer;
  }

  .dp2-model-search-clear:hover {
    background: var(--dpui-hover);
    color: var(--dpui-text);
  }

  .dp2-model-toolbar-actions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
  }

  .dp2-model-toolbar-actions .dp2-button {
    min-height: 32px;
    border-radius: var(--dpui-r-sm);
  }

  .dp2-model-count {
    color: var(--dpui-subtle);
    font-size: var(--dpui-fs-xs);
    font-variant-numeric: tabular-nums;
    margin-right: 4px;
  }

  .dp2-model-empty {
    padding: 20px 12px;
    border-top: 0.5px solid var(--dpui-line);
    color: var(--dpui-muted);
    font-size: var(--dpui-fs-sm);
    text-align: center;
  }

  .dp2-model-groups {
    display: flex;
    flex-direction: column;
  }

  .dp2-model-group {
    border-top: 0.5px solid var(--dpui-line);
  }

  .dp2-model-group-head {
    display: flex;
    align-items: center;
    gap: 6px;
    width: 100%;
    padding: 10px 0 6px;
    border: 0;
    background: transparent;
    color: var(--dpui-muted);
    font: inherit;
    font-size: var(--dpui-fs-xs);
    font-weight: 650;
    letter-spacing: 0.03em;
    text-align: left;
  }

  .dp2-model-group-toggle {
    cursor: pointer;
    transition: color var(--dpui-dur-feedback) var(--dpui-ease);
  }

  .dp2-model-group-toggle:hover {
    color: var(--dpui-text);
  }

  .dp2-model-group-chevron {
    width: 12px;
    text-align: center;
  }

  .dp2-model-group-label {
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .dp2-model-group-count {
    flex: none;
    font-variant-numeric: tabular-nums;
    font-weight: 500;
  }

  .dp2-model-items {
    display: flex;
    flex-direction: column;
  }

  .dp2-model-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 12px 0;
    border-top: 0.5px solid var(--dpui-line);
  }

  .dp2-model-row:first-child {
    border-top: 0;
  }

  .dp2-model-row[data-disabled="true"] {
    opacity: 0.52;
  }

  .dp2-model-row-info {
    display: flex;
    flex-direction: column;
    gap: 3px;
    flex: 1 1 auto;
    min-width: 0;
  }

  .dp2-model-row-title-line {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
  }

  .dp2-model-row-name {
    color: var(--dpui-text);
    font-size: var(--dpui-fs-md);
    font-weight: 500;
    line-height: 20px;
  }

  .dp2-model-row-desc,
  .dp2-model-row-meta {
    color: var(--dpui-subtle);
    font-size: var(--dpui-fs-xs);
    line-height: 18px;
  }

  .dp2-model-row-trailing {
    display: flex;
    align-items: center;
    flex: none;
    gap: 8px;
  }

  .dp2-model-row-actions {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  /* --- src/patterns/quota/quota.css --- */
  /* Progress bars */
  .dp2-quota-bar,
  .dp2-segmented-quota {
    display: flex;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
  }

  .dp2-quota-bar[data-disabled="true"] {
    opacity: 0.52;
  }

  .dp2-quota-bar-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: var(--dpui-fs-xs);
  }

  .dp2-quota-bar-label {
    color: var(--dpui-text);
    font-weight: 500;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .dp2-quota-bar-value {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex: none;
    color: var(--dpui-muted);
    font-variant-numeric: tabular-nums;
  }

  .dp2-quota-bar-badge {
    padding: 0 5px;
  }

  .dp2-quota-track,
  .dp2-segmented-quota-track {
    position: relative;
    display: flex;
    width: 100%;
    height: 6px;
    border-radius: var(--dpui-r-pill);
    background: var(--dpui-track);
    overflow: hidden;
  }

  .dp2-quota-bar[data-size="sm"] .dp2-quota-track {
    height: 4px;
  }

  .dp2-quota-fill,
  .dp2-segmented-quota-slice {
    height: 100%;
    background: var(--dpui-accent);
    transition: width var(--dpui-dur-slide) var(--dpui-ease);
  }

  .dp2-quota-fill {
    border-radius: var(--dpui-r-pill);
  }

  .dp2-quota-fill[data-tone="ok"],
  .dp2-segmented-quota-slice[data-tone="ok"] {
    background: var(--dpui-success);
  }

  .dp2-quota-fill[data-tone="warn"],
  .dp2-segmented-quota-slice[data-tone="warn"] {
    background: var(--dpui-warning);
  }

  .dp2-quota-fill[data-tone="error"],
  .dp2-segmented-quota-slice[data-tone="error"] {
    background: var(--dpui-error);
  }

  .dp2-quota-fill[data-tone="idle"],
  .dp2-quota-fill[data-tone="default"],
  .dp2-segmented-quota-slice[data-tone="idle"],
  .dp2-segmented-quota-slice[data-tone="default"] {
    background: var(--dpui-idle);
  }

  .dp2-quota-bar-subtitle {
    color: var(--dpui-subtle);
    font-size: var(--dpui-fs-xs);
    line-height: 1.45;
  }

  .dp2-segmented-quota-legend {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px 12px;
    font-size: var(--dpui-fs-xs);
  }

  .dp2-segmented-quota-legend-item {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    color: var(--dpui-subtle);
  }

  .dp2-segmented-quota-legend-label {
    color: var(--dpui-text);
  }

  .dp2-segmented-quota-legend-value {
    font-variant-numeric: tabular-nums;
  }

  /* Composer pill trigger \u2014 compact and restrained for DSH composer bars */
  .dp2-quota-pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    height: 26px;
    padding: 0 9px;
    border: 1px solid var(--dpui-border);
    border-radius: var(--dpui-r-pill);
    background: transparent;
    color: var(--dpui-muted);
    font: inherit;
    font-size: var(--dpui-fs-xs);
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    line-height: 1;
    white-space: nowrap;
    cursor: pointer;
    transition:
      background-color var(--dpui-dur-feedback) var(--dpui-ease),
      border-color var(--dpui-dur-feedback) var(--dpui-ease),
      color var(--dpui-dur-feedback) var(--dpui-ease);
  }

  .dp2-quota-pill:hover:not(:disabled),
  .dp2-quota-pill[aria-expanded="true"] {
    background: var(--dpui-hover);
    border-color: var(--dpui-border);
    color: var(--dpui-text);
  }

  .dp2-quota-pill:disabled {
    cursor: not-allowed;
    opacity: 0.48;
  }

  .dp2-quota-pill-label {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }

  .dp2-quota-pill-flag {
    color: var(--dpui-warning);
    font-size: var(--dpui-fs-xs);
  }

  .dp2-quota-popover {
    min-width: 280px;
  }

  .dp2-quota-popover-body {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .dp2-quota-popover-footer {
    display: flex;
    justify-content: flex-end;
    padding-top: 8px;
    border-top: 0.5px solid var(--dpui-line);
  }
}
`;

// node_modules/dsh-provider-ui/dist/tokens/generated/tokens.js
var PROVIDER_UI_STYLE_VERSION = "v2";
var PROVIDER_UI_STYLE_REVISION = "2026-12-15.1";
var MOTION_DURATION_MS = {
  "none": 0,
  "instant": 80,
  "feedback": 120,
  "exit": 120,
  "open": 250,
  "slide": 220,
  "bounce": 280
};
var MOTION_DURATION_VARS = {
  none: "--dpui-dur-none",
  instant: "--dpui-dur-instant",
  feedback: "--dpui-dur-feedback",
  exit: "--dpui-dur-exit",
  open: "--dpui-dur-open",
  slide: "--dpui-dur-slide",
  bounce: "--dpui-dur-bounce"
};

// node_modules/dsh-provider-ui/dist/core/stylesheet.js
var STYLE_ATTR = "data-dpui-style";
var REV_ATTR = "data-dpui-rev";
var REF_COUNT_KEY = /* @__PURE__ */ Symbol.for("dsh-provider-ui.style-refcount.v2");
var globalRef = globalThis;
function refMap() {
  if (!globalRef[REF_COUNT_KEY]) {
    globalRef[REF_COUNT_KEY] = { counts: /* @__PURE__ */ new WeakMap() };
  }
  return globalRef[REF_COUNT_KEY].counts;
}
function compareRevisions(a, b) {
  return a.localeCompare(b, "en", { numeric: true });
}
function mountProviderUiStyles(doc = typeof document === "undefined" ? void 0 : document) {
  if (!doc || !doc.head)
    return () => void 0;
  const counts = refMap();
  const prevCount = counts.get(doc) ?? 0;
  counts.set(doc, prevCount + 1);
  const selector = `style[${STYLE_ATTR}="${PROVIDER_UI_STYLE_VERSION}"]`;
  let styleEl = doc.head.querySelector(selector);
  if (!styleEl) {
    styleEl = doc.createElement("style");
    styleEl.setAttribute(STYLE_ATTR, PROVIDER_UI_STYLE_VERSION);
    styleEl.setAttribute(REV_ATTR, PROVIDER_UI_STYLE_REVISION);
    styleEl.textContent = PROVIDER_UI_STYLES;
    doc.head.appendChild(styleEl);
  } else {
    const currentRev = styleEl.getAttribute(REV_ATTR) ?? "";
    if (compareRevisions(PROVIDER_UI_STYLE_REVISION, currentRev) > 0) {
      styleEl.setAttribute(REV_ATTR, PROVIDER_UI_STYLE_REVISION);
      styleEl.textContent = PROVIDER_UI_STYLES;
    }
  }
  let released = false;
  return () => {
    if (released)
      return;
    released = true;
    const current = counts.get(doc) ?? 0;
    if (current <= 1) {
      counts.delete(doc);
      const existing = doc.head?.querySelector(selector);
      existing?.remove();
    } else {
      counts.set(doc, current - 1);
    }
  };
}

// node_modules/dsh-provider-ui/dist/core/motion.js
function parseCssTimeMs(raw) {
  const trimmed = raw.trim();
  if (!trimmed)
    return null;
  if (trimmed.endsWith("ms")) {
    const val2 = Number.parseFloat(trimmed.slice(0, -2));
    return Number.isFinite(val2) && val2 >= 0 ? val2 : null;
  }
  if (trimmed.endsWith("s")) {
    const val2 = Number.parseFloat(trimmed.slice(0, -1));
    return Number.isFinite(val2) && val2 >= 0 ? val2 * 1e3 : null;
  }
  const val = Number.parseFloat(trimmed);
  return Number.isFinite(val) && val >= 0 ? val : null;
}
function isReducedMotion(element) {
  const doc = element?.ownerDocument ?? (typeof document === "undefined" ? void 0 : document);
  const body = doc?.body;
  if (body?.getAttribute("data-dpui-motion") === "reduced") {
    return true;
  }
  const win = doc?.defaultView ?? (typeof window === "undefined" ? void 0 : window);
  if (win && typeof win.matchMedia === "function") {
    try {
      return win.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {
      return false;
    }
  }
  return false;
}
function motionMs(element, name2) {
  if (isReducedMotion(element))
    return 0;
  const fallback = MOTION_DURATION_MS[name2];
  if (!element)
    return fallback;
  const win = element.ownerDocument?.defaultView ?? (typeof window === "undefined" ? void 0 : window);
  if (!win || typeof win.getComputedStyle !== "function")
    return fallback;
  try {
    const raw = win.getComputedStyle(element).getPropertyValue(MOTION_DURATION_VARS[name2]);
    const parsed = parseCssTimeMs(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

// node_modules/dsh-provider-ui/dist/core/scroller-gutter.js
var import_react = require("react");
var GUTTER_ATTR = "data-dpui-gutter";
var GUTTER_COUNT_KEY = /* @__PURE__ */ Symbol.for("dsh-provider-ui.scroller-gutter.v2");
var globalGutter = globalThis;
function gutterCounts() {
  if (!globalGutter[GUTTER_COUNT_KEY]) {
    globalGutter[GUTTER_COUNT_KEY] = /* @__PURE__ */ new WeakMap();
  }
  return globalGutter[GUTTER_COUNT_KEY];
}
function findScrollContainer(start) {
  let node = start?.parentElement ?? null;
  const win = start?.ownerDocument?.defaultView ?? (typeof window === "undefined" ? void 0 : window);
  if (!win || typeof win.getComputedStyle !== "function")
    return null;
  while (node && node !== start?.ownerDocument?.documentElement) {
    const overflowY = win.getComputedStyle(node).overflowY;
    if (overflowY === "auto" || overflowY === "scroll") {
      return node;
    }
    node = node.parentElement;
  }
  return null;
}
function useStableScrollerGutter(ref, enabled = true) {
  (0, import_react.useEffect)(() => {
    if (!enabled)
      return;
    const scroller = findScrollContainer(ref.current);
    if (!scroller)
      return;
    const counts = gutterCounts();
    const prev = counts.get(scroller) ?? 0;
    counts.set(scroller, prev + 1);
    if (prev === 0) {
      scroller.setAttribute(GUTTER_ATTR, "stable");
    }
    return () => {
      const current = counts.get(scroller) ?? 0;
      if (current <= 1) {
        counts.delete(scroller);
        scroller.removeAttribute(GUTTER_ATTR);
      } else {
        counts.set(scroller, current - 1);
      }
    };
  }, [enabled, ref]);
}

// node_modules/dsh-provider-ui/dist/core/overlay/index.js
var ZOOM_ATTRIBUTE = "data-dpui-page-zoom";
function parseCssZoom(raw) {
  if (!raw || raw === "normal")
    return null;
  const value = raw.endsWith("%") ? Number.parseFloat(raw) / 100 : Number.parseFloat(raw);
  return Number.isFinite(value) && value > 0 ? value : null;
}
function pageZoomFactor(doc = typeof document === "undefined" ? void 0 : document) {
  if (!doc)
    return 1;
  const attrRaw = doc.body?.getAttribute(ZOOM_ATTRIBUTE) ?? doc.documentElement?.getAttribute(ZOOM_ATTRIBUTE);
  if (attrRaw) {
    const value = Number.parseFloat(attrRaw);
    if (Number.isFinite(value) && value > 0)
      return value;
  }
  const win = doc.defaultView ?? (typeof window === "undefined" ? void 0 : window);
  if (win && typeof win.getComputedStyle === "function") {
    const bodyZoom = doc.body ? parseCssZoom(win.getComputedStyle(doc.body).zoom) : null;
    if (bodyZoom !== null && bodyZoom !== 1)
      return bodyZoom;
    const rootZoom = doc.documentElement ? parseCssZoom(win.getComputedStyle(doc.documentElement).zoom) : null;
    if (rootZoom !== null && rootZoom !== 1)
      return rootZoom;
  }
  return 1;
}
function inPageRect(rect, factor = pageZoomFactor()) {
  if (!Number.isFinite(factor) || factor <= 0 || factor === 1)
    return rect;
  return {
    top: rect.top / factor,
    right: rect.right / factor,
    bottom: rect.bottom / factor,
    left: rect.left / factor,
    width: rect.width === void 0 ? void 0 : rect.width / factor,
    height: rect.height === void 0 ? void 0 : rect.height / factor
  };
}
function inPageViewport(viewport, factor = pageZoomFactor()) {
  const safeFactor = Number.isFinite(factor) && factor > 0 ? factor : 1;
  return {
    width: viewport.width / safeFactor,
    height: viewport.height / safeFactor
  };
}
function pageViewport(win = typeof window === "undefined" ? void 0 : window, factor = pageZoomFactor(win?.document)) {
  return inPageViewport({ width: win?.innerWidth ?? 0, height: win?.innerHeight ?? 0 }, factor);
}
function finite(value, fallback) {
  return Number.isFinite(value) ? value : fallback;
}
function resolveOverlayPosition(anchor, overlay, viewport, options = {}) {
  const margin = Math.max(0, finite(options.margin ?? 12, 12));
  const gap = Math.max(0, finite(options.gap ?? 8, 8));
  const requested = options.side ?? "above";
  const align = options.align ?? "end";
  const width = Math.max(0, finite(overlay.width, 0));
  const height = Math.max(0, finite(overlay.height, 0));
  const vw = Math.max(0, finite(viewport.width, 0));
  const vh = Math.max(0, finite(viewport.height, 0));
  const space = {
    above: Math.max(0, anchor.top - gap - margin),
    below: Math.max(0, vh - anchor.bottom - gap - margin),
    left: Math.max(0, anchor.left - gap - margin),
    right: Math.max(0, vw - anchor.right - gap - margin)
  };
  const opposite = {
    above: "below",
    below: "above",
    left: "right",
    right: "left"
  };
  const primaryNeed = requested === "left" || requested === "right" ? width : height;
  const alternate = opposite[requested];
  const side = space[requested] >= primaryNeed || space[requested] >= space[alternate] ? requested : alternate;
  const minHeight = Math.max(0, finite(options.minHeight ?? 120, 120));
  const maxAvailable = side === "above" || side === "below" ? space[side] : Math.max(0, vh - margin * 2);
  const effectiveCap = Math.min(options.maxHeight ?? 520, Math.max(minHeight, maxAvailable));
  const maxHeight = Math.max(0, Math.min(effectiveCap, Math.max(minHeight, vh - margin * 2)));
  const clampedHeight = Math.min(height, maxHeight);
  const horizontalAlignLeft = align === "end" ? anchor.right - width : anchor.left;
  const horizontalOrigin = align === "end" ? "right" : "left";
  let left = horizontalAlignLeft;
  let top = anchor.bottom + gap;
  let transformOrigin = `${horizontalOrigin} top`;
  if (side === "above") {
    left = horizontalAlignLeft;
    top = anchor.top - clampedHeight - gap;
    transformOrigin = `${horizontalOrigin} bottom`;
  } else if (side === "below") {
    left = horizontalAlignLeft;
    top = anchor.bottom + gap;
    transformOrigin = `${horizontalOrigin} top`;
  } else if (side === "left") {
    left = anchor.left - width - gap;
    top = anchor.bottom - clampedHeight;
    transformOrigin = "right bottom";
  } else {
    left = anchor.right + gap;
    top = anchor.bottom - clampedHeight;
    transformOrigin = "left bottom";
  }
  const maxLeft = Math.max(margin, vw - width - margin);
  const maxTop = Math.max(margin, vh - clampedHeight - margin);
  left = Math.min(Math.max(margin, left), maxLeft);
  top = Math.min(Math.max(margin, top), maxTop);
  return { left, top, maxHeight, side, transformOrigin };
}
var REGISTRY_KEY = /* @__PURE__ */ Symbol.for("dsh-provider-ui.overlay-registry.v2");
var globalObject = globalThis;
function registry() {
  const existing = globalObject[REGISTRY_KEY];
  if (existing)
    return existing;
  const created = { popovers: /* @__PURE__ */ new Map(), modals: [] };
  globalObject[REGISTRY_KEY] = created;
  return created;
}
function acquirePopover(id, close) {
  const state = registry();
  for (const [key, entry] of Array.from(state.popovers.entries())) {
    if (key !== id)
      entry.close();
  }
  state.popovers.set(id, { id, close });
  let released = false;
  return () => {
    if (released)
      return;
    released = true;
    const current = state.popovers.get(id);
    if (current?.close === close)
      state.popovers.delete(id);
  };
}

// node_modules/dsh-provider-ui/dist/context/index.js
var import_jsx_runtime = require("react/jsx-runtime");
var import_react2 = require("react");
var defaultContext = {
  isMobile: false,
  embedded: false,
  messages: DEFAULT_UI_MESSAGES
};
var UiContext = (0, import_react2.createContext)(defaultContext);
function useUi() {
  return (0, import_react2.useContext)(UiContext);
}
function UiProvider({ portal, viewport, theme, isMobile, embedded, close, messages, children }) {
  const parent = (0, import_react2.useContext)(UiContext);
  const mergedMessages = (0, import_react2.useMemo)(() => messages ? { ...parent.messages, ...messages } : parent.messages, [messages, parent.messages]);
  const value = (0, import_react2.useMemo)(() => ({
    portal: portal ?? parent.portal,
    viewport: viewport ?? parent.viewport,
    theme: theme ?? parent.theme,
    isMobile: isMobile ?? parent.isMobile,
    embedded: embedded ?? parent.embedded,
    close: close ?? parent.close,
    messages: mergedMessages
  }), [close, embedded, isMobile, mergedMessages, parent, portal, theme, viewport]);
  return (0, import_jsx_runtime.jsx)(UiContext.Provider, { value, children });
}
function detectDocumentTheme(doc) {
  if (!doc)
    return void 0;
  const root = doc.documentElement;
  const body = doc.body;
  if (root?.hasAttribute("data-ds-dark-theme") || body?.hasAttribute("data-ds-dark-theme") || root?.classList.contains("dark") || body?.classList.contains("dark")) {
    return "dark";
  }
  return void 0;
}
function UiRoot({ theme: themeProp, contents = false, className, style, ref, children, ...rest }) {
  const ui = useUi();
  const [detectedTheme, setDetectedTheme] = (0, import_react2.useState)(() => typeof document === "undefined" ? void 0 : detectDocumentTheme(document));
  (0, import_react2.useInsertionEffect)(() => mountProviderUiStyles(), []);
  (0, import_react2.useEffect)(() => {
    const sync = () => setDetectedTheme(detectDocumentTheme(document));
    sync();
    const observer = new window.MutationObserver(sync);
    for (const root of [document.documentElement, document.body]) {
      observer.observe(root, { attributeFilter: ["class", "data-ds-dark-theme"] });
    }
    return () => observer.disconnect();
  }, []);
  const docTheme = detectedTheme ?? "light";
  const explicitTheme = themeProp ?? ui.theme;
  const resolvedTheme = explicitTheme ?? detectedTheme;
  const forcedTheme = explicitTheme && explicitTheme !== docTheme ? explicitTheme : void 0;
  const mergedStyle = contents ? { display: "contents", ...style } : style;
  return (0, import_jsx_runtime.jsx)("div", { ...rest, ref, className: className ? `dp2-root ${className}` : "dp2-root", "data-dpui": PROVIDER_UI_STYLE_VERSION, "data-dpui-theme": resolvedTheme, "data-dpui-theme-force": forcedTheme, style: mergedStyle, children });
}

// node_modules/dsh-provider-ui/dist/primitives/basic/components.js
var import_jsx_runtime2 = require("react/jsx-runtime");
var import_react3 = require("react");
var join = (...parts) => parts.filter(Boolean).join(" ");
function toAriaLabel(label, fallback) {
  return typeof label === "string" && label.length > 0 ? label : fallback;
}
function Button({ variant = "default", size = "md", loading = false, iconOnly = false, disabled, className, type = "button", children, ref, ...rest }) {
  return (0, import_jsx_runtime2.jsxs)("button", { ...rest, ref, type, className: join("dp2-button", className), "data-variant": variant, "data-size": size, "data-icon-only": iconOnly ? "true" : void 0, "data-loading": loading ? "true" : void 0, disabled: disabled || loading, "aria-busy": loading || void 0, children: [loading ? (0, import_jsx_runtime2.jsx)("span", { className: "dp2-button-spinner", "aria-hidden": "true" }) : null, (0, import_jsx_runtime2.jsx)("span", { className: loading ? "dp2-button-content dp2-button-content-loading" : "dp2-button-content", children })] });
}
function ConfirmButton({ label, confirmLabel, onConfirm, disabled, resetMs = 3e3, onKeyDown, variant = "danger", ...rest }) {
  const { messages } = useUi();
  const [armed, setArmed] = (0, import_react3.useState)(false);
  const timer = (0, import_react3.useRef)(null);
  const clear = (0, import_react3.useCallback)(() => {
    if (timer.current !== null)
      clearTimeout(timer.current);
    timer.current = null;
  }, []);
  (0, import_react3.useEffect)(() => clear, [clear]);
  (0, import_react3.useEffect)(() => {
    if (disabled && armed) {
      clear();
      setArmed(false);
    }
  }, [armed, clear, disabled]);
  const click = () => {
    if (disabled)
      return;
    if (armed) {
      clear();
      setArmed(false);
      onConfirm();
      return;
    }
    setArmed(true);
    clear();
    timer.current = setTimeout(() => {
      timer.current = null;
      setArmed(false);
    }, resetMs);
  };
  const keyDown = (event) => {
    if (armed && event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      clear();
      setArmed(false);
    }
    onKeyDown?.(event);
  };
  return (0, import_jsx_runtime2.jsx)(Button, { ...rest, variant, disabled, onClick: click, onKeyDown: keyDown, "aria-live": "polite", "data-confirming": armed ? "true" : void 0, children: armed ? confirmLabel ?? messages.confirm : label });
}
function Switch({ checked, onChange, disabled, className, ref, ...rest }) {
  const [moved, setMoved] = (0, import_react3.useState)(false);
  return (0, import_jsx_runtime2.jsx)("button", { ...rest, ref, type: "button", role: "switch", className: join("dp2-switch", className), "aria-checked": checked, disabled, "data-checked": checked ? "true" : "false", "data-moved": moved ? "true" : void 0, onClick: () => {
    if (disabled)
      return;
    setMoved(true);
    onChange(!checked);
  }, children: (0, import_jsx_runtime2.jsx)("span", { className: "dp2-switch-thumb", "aria-hidden": "true" }) });
}
function TextInput({ className, ref, ...rest }) {
  return (0, import_jsx_runtime2.jsx)("input", { ...rest, ref, className: join("dp2-input", className) });
}
function SecretInput({ showLabel, hideLabel, className, disabled, ref, ...rest }) {
  const { messages } = useUi();
  const [visible, setVisible] = (0, import_react3.useState)(false);
  const currentContent = visible ? hideLabel ?? messages.hideSecret : showLabel ?? messages.showSecret;
  const currentAria = visible ? toAriaLabel(hideLabel, messages.hideSecret) : toAriaLabel(showLabel, messages.showSecret);
  return (0, import_jsx_runtime2.jsxs)("span", { className: "dp2-secret-input", "data-disabled": disabled ? "true" : void 0, children: [(0, import_jsx_runtime2.jsx)("input", { ...rest, ref, disabled, type: visible ? "text" : "password", className: join("dp2-input", "dp2-secret-input-field", className) }), (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "dp2-secret-input-toggle", disabled, "aria-label": currentAria, "aria-pressed": visible, onClick: () => setVisible((value) => !value), children: (0, import_jsx_runtime2.jsx)("span", { "aria-hidden": "true", children: currentContent }) })] });
}
function Tag({ tone = "default", className, ...rest }) {
  return (0, import_jsx_runtime2.jsx)("span", { ...rest, className: join("dp2-tag", className), "data-tone": tone });
}
function StatusDot({ tone = "idle", className, ...rest }) {
  return (0, import_jsx_runtime2.jsx)("span", { ...rest, "aria-hidden": "true", className: join("dp2-status-dot", className), "data-tone": tone });
}
function Notice({ kind = "info", role, className, ...rest }) {
  return (0, import_jsx_runtime2.jsx)("div", { ...rest, className: join("dp2-notice", className), "data-kind": kind, role: role ?? (kind === "error" ? "alert" : "status") });
}
function Stack({ gap, className, style, ...rest }) {
  return (0, import_jsx_runtime2.jsx)("div", { ...rest, className: join("dp2-stack", className), style: { ...style, ...gap ? { "--dp2-stack-gap": gap } : void 0 } });
}
function Row({ gap, between = false, wrap = true, className, style, ...rest }) {
  return (0, import_jsx_runtime2.jsx)("div", { ...rest, className: join("dp2-row", between && "dp2-row-between", !wrap && "dp2-row-nowrap", className), style: { ...style, ...gap ? { "--dp2-row-gap": gap } : void 0 } });
}

// node_modules/dsh-provider-ui/dist/primitives/navigation/SegmentedControl.js
var import_jsx_runtime3 = require("react/jsx-runtime");
var import_react4 = require("react");
function SegmentGroup({ className, children, ref, ...rest }) {
  return (0, import_jsx_runtime3.jsx)("div", { ref, className: className ? `dp2-segment-group ${className}` : "dp2-segment-group", ...rest, children });
}
function activeElement(group) {
  return group.querySelector('[data-active="true"]');
}
function useSlidingHighlight(activeKey) {
  const groupRef = (0, import_react4.useRef)(null);
  const frameRef = (0, import_react4.useRef)(null);
  const animFrameRef = (0, import_react4.useRef)(null);
  const lastGeoRef = (0, import_react4.useRef)(null);
  const armedRef = (0, import_react4.useRef)(false);
  const cancelFrames = (0, import_react4.useCallback)(() => {
    if (frameRef.current !== null && typeof cancelAnimationFrame === "function") {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    if (animFrameRef.current !== null && typeof cancelAnimationFrame === "function") {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
  }, []);
  const measureAndPlace = (0, import_react4.useCallback)(() => {
    const group = groupRef.current;
    if (!group)
      return;
    const item = activeElement(group);
    if (!item) {
      lastGeoRef.current = null;
      armedRef.current = false;
      group.removeAttribute("data-has-highlight");
      group.removeAttribute("data-pill-animated");
      return;
    }
    const groupRect = group.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    if (groupRect.width <= 0 || itemRect.width <= 0 || itemRect.height <= 0)
      return;
    const scale = group.offsetWidth > 0 ? groupRect.width / group.offsetWidth : 1;
    const safeScale = Number.isFinite(scale) && scale > 0 ? scale : 1;
    const x = Math.round(((itemRect.left - groupRect.left) / safeScale - group.clientLeft) * 100) / 100;
    const y = Math.round(((itemRect.top - groupRect.top) / safeScale - group.clientTop) * 100) / 100;
    const w = Math.round(itemRect.width / safeScale * 100) / 100;
    const h = Math.round(itemRect.height / safeScale * 100) / 100;
    const prev = lastGeoRef.current;
    if (prev && prev.x === x && prev.y === y && prev.w === w && prev.h === h) {
      return;
    }
    lastGeoRef.current = { x, y, w, h };
    group.style.setProperty("--dp2-highlight-x", `${x}px`);
    group.style.setProperty("--dp2-highlight-y", `${y}px`);
    group.style.setProperty("--dp2-highlight-w", `${w}px`);
    group.style.setProperty("--dp2-highlight-h", `${h}px`);
    group.setAttribute("data-has-highlight", "true");
    if (!armedRef.current) {
      armedRef.current = true;
      if (typeof requestAnimationFrame === "function") {
        animFrameRef.current = requestAnimationFrame(() => {
          animFrameRef.current = null;
          groupRef.current?.setAttribute("data-pill-animated", "true");
        });
      }
    }
  }, []);
  const reflow = (0, import_react4.useCallback)(() => {
    if (typeof requestAnimationFrame !== "function") {
      measureAndPlace();
      return;
    }
    if (frameRef.current !== null)
      cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      measureAndPlace();
    });
  }, [measureAndPlace]);
  const release = (0, import_react4.useCallback)(() => {
    cancelFrames();
    lastGeoRef.current = null;
    armedRef.current = false;
    const group = groupRef.current;
    if (!group)
      return;
    group.removeAttribute("data-has-highlight");
    group.removeAttribute("data-pill-animated");
    group.style.removeProperty("--dp2-highlight-x");
    group.style.removeProperty("--dp2-highlight-y");
    group.style.removeProperty("--dp2-highlight-w");
    group.style.removeProperty("--dp2-highlight-h");
  }, [cancelFrames]);
  (0, import_react4.useLayoutEffect)(() => {
    measureAndPlace();
  }, [activeKey, measureAndPlace]);
  (0, import_react4.useLayoutEffect)(() => {
    const group = groupRef.current;
    if (!group)
      return release;
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(reflow) : null;
    observer?.observe(group);
    for (const child of Array.from(group.children)) {
      observer?.observe(child);
    }
    let cancelled = false;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!cancelled)
          reflow();
      });
    }
    return () => {
      cancelled = true;
      observer?.disconnect();
      release();
    };
  }, [reflow, release]);
  return { ref: groupRef, handle: { reflow, release } };
}

// node_modules/dsh-provider-ui/dist/primitives/overlay/index.js
var import_jsx_runtime4 = require("react/jsx-runtime");
var import_react5 = __toESM(require("react"), 1);
function mergeRefs(...refs) {
  return (value) => {
    for (const ref of refs) {
      if (typeof ref === "function")
        ref(value);
      else if (ref && "current" in ref) {
        ref.current = value;
      }
    }
  };
}
function useAnimatedPresence(open, ref) {
  const [present, setPresent] = (0, import_react5.useState)(open);
  const [visible, setVisible] = (0, import_react5.useState)(open);
  const timer = (0, import_react5.useRef)(void 0);
  (0, import_react5.useEffect)(() => () => {
    if (timer.current !== void 0)
      clearTimeout(timer.current);
  }, []);
  (0, import_react5.useEffect)(() => {
    if (open) {
      if (timer.current !== void 0) {
        clearTimeout(timer.current);
        timer.current = void 0;
      }
      setPresent(true);
      queueMicrotask(() => setVisible(true));
      return;
    }
    if (!present)
      return;
    setVisible(false);
    const node = ref.current;
    const duration = node ? motionMs(node, "exit") : 0;
    if (duration <= 0) {
      setPresent(false);
      return;
    }
    timer.current = setTimeout(() => {
      timer.current = void 0;
      setPresent(false);
    }, duration);
  }, [open, present, ref]);
  return { present, visible };
}
function canOpen(element) {
  return element !== null && !element.closest("[inert]");
}
function overlayStyle(position, visible) {
  return {
    ...position ? {
      left: `${position.left}px`,
      top: `${position.top}px`,
      maxHeight: `${position.maxHeight}px`,
      transformOrigin: position.transformOrigin
    } : {},
    ...visible ? {} : { pointerEvents: "none" }
  };
}
function Popover({ trigger, title, children, open: controlledOpen, defaultOpen = false, onOpenChange, closeLabel, className, side = "above", align = "end" }) {
  const ui = useUi();
  const resolvedCloseLabel = closeLabel ?? ui.messages.close;
  const triggerRef = (0, import_react5.useRef)(null);
  const panelRef = (0, import_react5.useRef)(null);
  const openerRef = (0, import_react5.useRef)(null);
  const [uncontrolledOpen, setUncontrolledOpen] = (0, import_react5.useState)(defaultOpen);
  const isControlled = controlledOpen !== void 0;
  const open = isControlled ? controlledOpen : uncontrolledOpen;
  const [position, setPosition] = (0, import_react5.useState)(null);
  const { present, visible } = useAnimatedPresence(open, panelRef);
  const instanceId = (0, import_react5.useId)();
  const id = `dp2-popover-${instanceId}`;
  const releaseRef = (0, import_react5.useRef)(null);
  const setOpen = (0, import_react5.useCallback)((next) => {
    if (next && !canOpen(triggerRef.current))
      return;
    if (next)
      openerRef.current = triggerRef.current;
    if (!isControlled)
      setUncontrolledOpen(next);
    onOpenChange?.(next);
  }, [isControlled, onOpenChange]);
  const measure = (0, import_react5.useCallback)(() => {
    const anchor = triggerRef.current;
    const panel2 = panelRef.current;
    if (!anchor || !panel2 || typeof window === "undefined")
      return;
    const factor = pageZoomFactor(anchor.ownerDocument);
    const anchorRect = inPageRect(anchor.getBoundingClientRect(), factor);
    const viewport = ui.viewport ? inPageViewport(ui.viewport, factor) : pageViewport(window, factor);
    setPosition(resolveOverlayPosition(anchorRect, {
      width: panel2.offsetWidth || 280,
      height: panel2.offsetHeight || 160
    }, viewport, { side, align }));
  }, [align, side, ui.viewport]);
  (0, import_react5.useLayoutEffect)(() => {
    if (!present)
      return;
    measure();
    const panel2 = panelRef.current;
    const anchor = triggerRef.current;
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    if (observer) {
      if (panel2)
        observer.observe(panel2);
      if (anchor)
        observer.observe(anchor);
    }
    const onReposition = () => measure();
    window.addEventListener("resize", onReposition);
    window.addEventListener("scroll", onReposition, true);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", onReposition);
      window.removeEventListener("scroll", onReposition, true);
    };
  }, [measure, present]);
  (0, import_react5.useEffect)(() => {
    if (!present || !open)
      return;
    releaseRef.current?.();
    releaseRef.current = acquirePopover(id, () => setOpen(false));
    return () => {
      releaseRef.current?.();
      releaseRef.current = null;
    };
  }, [id, open, present, setOpen]);
  const handleEscape = (0, import_react5.useCallback)((event) => {
    if (event.key !== "Escape")
      return;
    event.preventDefault();
    setOpen(false);
    queueMicrotask(() => openerRef.current?.focus());
  }, [setOpen]);
  (0, import_react5.useEffect)(() => {
    if (!present || !open || typeof document === "undefined")
      return;
    const onPointerDown = (event) => {
      const target = event.target;
      if (!target || triggerRef.current?.contains(target) || panelRef.current?.contains(target))
        return;
      setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    if (!ui.portal) {
      document.addEventListener("keydown", handleEscape, true);
    }
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      if (!ui.portal) {
        document.removeEventListener("keydown", handleEscape, true);
      }
    };
  }, [handleEscape, open, present, setOpen, ui.portal]);
  const existingRef = trigger.props.ref;
  const existingOnClick = trigger.props.onClick;
  const triggerWithHandlers = import_react5.default.cloneElement(trigger, {
    ref: mergeRefs(existingRef, triggerRef),
    "aria-haspopup": "dialog",
    "aria-expanded": open,
    onClick: (event) => {
      existingOnClick?.(event);
      if (!event.defaultPrevented)
        setOpen(!open);
    }
  });
  const panel = present ? (0, import_jsx_runtime4.jsxs)("div", { ref: panelRef, className: className ? `dp2-popover ${className}` : "dp2-popover", "data-open": visible ? "true" : "false", "data-placement": position?.side ?? side, role: "dialog", "aria-label": typeof title === "string" ? title : void 0, style: overlayStyle(position, visible), tabIndex: -1, children: [(0, import_jsx_runtime4.jsxs)("div", { className: "dp2-overlay-head", children: [(0, import_jsx_runtime4.jsx)("strong", { className: "dp2-overlay-title", children: title }), (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "dp2-overlay-close", "aria-label": resolvedCloseLabel, onClick: () => {
    setOpen(false);
    queueMicrotask(() => openerRef.current?.focus());
  }, children: resolvedCloseLabel })] }), (0, import_jsx_runtime4.jsx)("div", { className: "dp2-overlay-body", children })] }) : null;
  const Portal = ui.portal;
  const renderedPanel = panel ? Portal ? (0, import_jsx_runtime4.jsx)(Portal, { onKeyDownCapture: handleEscape, children: (0, import_jsx_runtime4.jsx)(UiRoot, { contents: true, children: panel }) }) : panel : null;
  return (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [triggerWithHandlers, renderedPanel] });
}

// node_modules/dsh-provider-ui/dist/patterns/settings/DirtyBar.js
var import_jsx_runtime5 = require("react/jsx-runtime");
function DirtyBar({ dirty, saving = false, onSave, onDiscard, saveLabel, discardLabel, savingLabel, disabled = false, className, children, ...rest }) {
  const { messages } = useUi();
  if (!dirty)
    return null;
  const resolvedSave = saveLabel ?? messages.save;
  const resolvedDiscard = discardLabel ?? messages.discard;
  const resolvedSaving = savingLabel ?? messages.saving;
  return (0, import_jsx_runtime5.jsxs)("div", { className: className ? `dp2-dirty-bar ${className}` : "dp2-dirty-bar", role: "region", "aria-live": "polite", ...rest, children: [(0, import_jsx_runtime5.jsx)("span", { className: "dp2-dirty-message", children: children ?? (saving ? resolvedSaving : messages.unsavedChanges) }), (0, import_jsx_runtime5.jsxs)("div", { className: "dp2-dirty-actions", children: [(0, import_jsx_runtime5.jsx)(Button, { variant: "ghost", disabled: disabled || saving, onClick: onDiscard, children: resolvedDiscard }), (0, import_jsx_runtime5.jsx)(Button, { variant: "primary", loading: saving, disabled, onClick: onSave, children: saving ? resolvedSaving : resolvedSave })] })] });
}

// node_modules/dsh-provider-ui/dist/patterns/settings/SettingsGroup.js
var import_jsx_runtime6 = require("react/jsx-runtime");
function SettingsGroup({ title, children, className, ...rest }) {
  return (0, import_jsx_runtime6.jsxs)("section", { className: className ? `dp2-settings-group ${className}` : "dp2-settings-group", ...rest, children: [(0, import_jsx_runtime6.jsx)("div", { role: "heading", "aria-level": 3, className: "dp2-settings-group-title", children: title }), (0, import_jsx_runtime6.jsx)("div", { className: "dp2-settings-group-content", children })] });
}

// node_modules/dsh-provider-ui/dist/patterns/settings/SettingsPage.js
var import_jsx_runtime7 = require("react/jsx-runtime");
var import_react6 = require("react");
function SettingsPageBody({ title, description, actions, children, readOnly = false, variant, className }) {
  const ui = useUi();
  const pageRef = (0, import_react6.useRef)(null);
  useStableScrollerGutter(pageRef, true);
  const resolvedVariant = variant ?? (ui.embedded ? "embedded" : "section");
  const hasHeader = title !== void 0 || description !== void 0 || actions !== void 0;
  return (0, import_jsx_runtime7.jsxs)("div", { ref: pageRef, className: className ? `dp2-settings-page ${className}` : "dp2-settings-page", "data-variant": resolvedVariant, "data-embedded": ui.embedded ? "true" : "false", "data-readonly": readOnly ? "true" : void 0, children: [hasHeader ? (0, import_jsx_runtime7.jsxs)("header", { className: "dp2-settings-header", children: [(0, import_jsx_runtime7.jsxs)("div", { className: "dp2-settings-header-text", children: [title !== void 0 ? (0, import_jsx_runtime7.jsx)("div", { role: "heading", "aria-level": 2, className: "dp2-settings-title", children: title }) : null, description !== void 0 ? (0, import_jsx_runtime7.jsx)("p", { className: "dp2-settings-description", children: description }) : null] }), actions !== void 0 ? (0, import_jsx_runtime7.jsx)("div", { className: "dp2-settings-header-actions", children: actions }) : null] }) : null, (0, import_jsx_runtime7.jsx)("fieldset", { className: "dp2-settings-fieldset", disabled: readOnly, children: (0, import_jsx_runtime7.jsx)("div", { className: "dp2-settings-content", children }) })] });
}
function SettingsPage(props) {
  return (0, import_jsx_runtime7.jsx)(UiRoot, { className: "dp2-settings-root", children: (0, import_jsx_runtime7.jsx)(SettingsPageBody, { ...props }) });
}

// node_modules/dsh-provider-ui/dist/patterns/settings/SettingsRow.js
var import_jsx_runtime8 = require("react/jsx-runtime");
function SettingsRow({ title, description, control, aside, lead, children, note, noteTone = "muted", sub = false, nested = false, disabled = false, layout = "inline", controlWidth = "compact", className, ...rest }) {
  const content = control ?? children;
  const classes = ["dp2-settings-row", className].filter(Boolean).join(" ");
  return (0, import_jsx_runtime8.jsxs)("div", { className: classes, "data-layout": layout, "data-control-width": controlWidth, "data-sub": sub ? "true" : void 0, "data-nested": nested ? "true" : void 0, "data-disabled": disabled ? "true" : void 0, ...rest, children: [(0, import_jsx_runtime8.jsxs)("div", { className: "dp2-settings-row-text", children: [(0, import_jsx_runtime8.jsxs)("div", { className: "dp2-settings-row-head", children: [(0, import_jsx_runtime8.jsxs)("div", { className: "dp2-settings-row-title-wrap", children: [lead !== void 0 ? (0, import_jsx_runtime8.jsx)("div", { className: "dp2-settings-row-lead", children: lead }) : null, (0, import_jsx_runtime8.jsx)("div", { className: "dp2-settings-row-title", children: title })] }), aside !== void 0 ? (0, import_jsx_runtime8.jsx)("div", { className: "dp2-settings-row-aside", children: aside }) : null] }), description !== void 0 ? (0, import_jsx_runtime8.jsx)("div", { className: "dp2-settings-row-description", children: description }) : null, note !== void 0 ? (0, import_jsx_runtime8.jsx)("div", { className: "dp2-settings-row-note", "data-tone": noteTone, children: note }) : null] }), content !== void 0 ? (0, import_jsx_runtime8.jsx)("div", { className: "dp2-settings-row-control", children: content }) : null] });
}

// node_modules/dsh-provider-ui/dist/patterns/settings/SettingsTabs.js
var import_jsx_runtime9 = require("react/jsx-runtime");
var import_react7 = require("react");
function firstEnabled(tabs) {
  return tabs.find((tab) => !tab.disabled)?.id;
}
function SettingsTabs({ tabs, value, onChange, ariaLabel = "Settings sections", className }) {
  const [internalValue, setInternalValue] = (0, import_react7.useState)(() => value ?? firstEnabled(tabs));
  const activeValue = value ?? internalValue ?? firstEnabled(tabs);
  const activeIndex = tabs.findIndex((tab) => tab.id === activeValue);
  const prevIndexRef = (0, import_react7.useRef)(activeIndex);
  const [direction, setDirection] = (0, import_react7.useState)("none");
  const baseId = (0, import_react7.useId)();
  const { ref } = useSlidingHighlight(activeValue);
  const buttonsRef = (0, import_react7.useRef)([]);
  if (activeIndex >= 0 && prevIndexRef.current >= 0 && activeIndex !== prevIndexRef.current) {
    const nextDir = activeIndex > prevIndexRef.current ? "forward" : "back";
    prevIndexRef.current = activeIndex;
    if (direction !== nextDir)
      setDirection(nextDir);
  }
  const pick = (next) => {
    const nextIndex = tabs.findIndex((tab) => tab.id === next);
    if (nextIndex < 0 || tabs[nextIndex]?.disabled)
      return;
    if (nextIndex !== activeIndex) {
      setDirection(nextIndex >= activeIndex ? "forward" : "back");
      prevIndexRef.current = nextIndex;
    }
    if (value === void 0)
      setInternalValue(next);
    onChange?.(next);
  };
  const move = (event, index) => {
    let next = -1;
    const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
    if (step) {
      for (let offset = 1; offset <= tabs.length; offset += 1) {
        const candidate = (index + step * offset + tabs.length) % tabs.length;
        if (!tabs[candidate]?.disabled) {
          next = candidate;
          break;
        }
      }
    } else if (event.key === "Home") {
      next = tabs.findIndex((tab2) => !tab2.disabled);
    } else if (event.key === "End") {
      for (let candidate = tabs.length - 1; candidate >= 0; candidate -= 1) {
        if (!tabs[candidate]?.disabled) {
          next = candidate;
          break;
        }
      }
    }
    if (next < 0)
      return;
    event.preventDefault();
    buttonsRef.current[next]?.focus();
    const tab = tabs[next];
    if (tab)
      pick(tab.id);
  };
  return (0, import_jsx_runtime9.jsxs)("div", { className: className ? `dp2-settings-tabs ${className}` : "dp2-settings-tabs", children: [(0, import_jsx_runtime9.jsx)(SegmentGroup, { ref, role: "tablist", "aria-label": ariaLabel, className: "dp2-settings-tab-list", children: tabs.map((tab, index) => {
    const active = tab.id === activeValue;
    return (0, import_jsx_runtime9.jsxs)("button", { ref: (node) => {
      buttonsRef.current[index] = node;
    }, type: "button", role: "tab", id: `${baseId}-${tab.id}-tab`, className: "dp2-segment dp2-settings-tab", "aria-selected": active, "aria-controls": `${baseId}-${tab.id}-panel`, "data-active": active ? "true" : void 0, tabIndex: active ? 0 : -1, disabled: tab.disabled, onClick: () => pick(tab.id), onKeyDown: (event) => move(event, index), children: [tab.icon ? (0, import_jsx_runtime9.jsx)("span", { className: "dp2-settings-tab-icon", "aria-hidden": "true", children: tab.icon }) : null, (0, import_jsx_runtime9.jsx)("span", { className: "dp2-settings-tab-label", children: tab.label }), tab.badge !== void 0 ? (0, import_jsx_runtime9.jsx)("span", { className: "dp2-settings-tab-badge", children: tab.badge }) : null] }, tab.id);
  }) }), (0, import_jsx_runtime9.jsx)("div", { className: "dp2-settings-panels", children: tabs.map((tab) => {
    const active = tab.id === activeValue;
    if (!active && !tab.keepMounted)
      return null;
    return (0, import_jsx_runtime9.jsx)("section", { id: `${baseId}-${tab.id}-panel`, "aria-labelledby": `${baseId}-${tab.id}-tab`, className: "dp2-settings-panel", "data-active": active ? "true" : void 0, "data-direction": active && direction !== "none" ? direction : void 0, role: "tabpanel", "aria-hidden": !active, hidden: !active, tabIndex: 0, children: tab.content }, tab.id);
  }) })] });
}

// node_modules/dsh-provider-ui/dist/patterns/models/ModelList.js
var import_jsx_runtime10 = require("react/jsx-runtime");
var import_react8 = require("react");
function toSet(input) {
  return input instanceof Set ? input : new Set(input);
}
function matchesQuery(model, query) {
  const q = query.trim().toLowerCase();
  if (!q)
    return true;
  if (model.id.toLowerCase().includes(q))
    return true;
  if (model.name.toLowerCase().includes(q))
    return true;
  if (model.group && model.group.toLowerCase().includes(q))
    return true;
  if (typeof model.description === "string" && model.description.toLowerCase().includes(q))
    return true;
  if (model.tags) {
    for (const tag of model.tags) {
      const label = typeof tag === "string" ? tag : tag.label;
      if (label.toLowerCase().includes(q))
        return true;
    }
  }
  return false;
}
function ModelList({ models, enabledIds, onToggle, onBatchToggle, search: controlledSearch, onSearchChange, searchable = true, searchPlaceholder, collapsibleGroups = true, defaultCollapsedGroups = [], onRefresh, refreshing = false, refreshLabel, refreshingLabel, enableAllLabel, disableAllLabel, clearLabel, emptyState, noMatchesState, renderActions, className }) {
  const { messages } = useUi();
  const [internalSearch, setInternalSearch] = (0, import_react8.useState)("");
  const [collapsed, setCollapsed] = (0, import_react8.useState)(() => new Set(defaultCollapsedGroups));
  const query = controlledSearch ?? internalSearch;
  const setQuery = (next) => {
    if (controlledSearch === void 0)
      setInternalSearch(next);
    onSearchChange?.(next);
  };
  const enabledSet = (0, import_react8.useMemo)(() => toSet(enabledIds), [enabledIds]);
  const filtered = (0, import_react8.useMemo)(() => models.filter((model) => matchesQuery(model, query)), [models, query]);
  const buckets = (0, import_react8.useMemo)(() => {
    const map = /* @__PURE__ */ new Map();
    for (const model of filtered) {
      const groupName = model.group?.trim() || "";
      const key = groupName || "__ungrouped__";
      const existing = map.get(key);
      if (existing) {
        existing.items.push(model);
      } else {
        map.set(key, { key, label: groupName || void 0, items: [model] });
      }
    }
    return Array.from(map.values());
  }, [filtered]);
  const totalEnabled = (0, import_react8.useMemo)(() => models.reduce((count, model) => count + (enabledSet.has(model.id) ? 1 : 0), 0), [enabledSet, models]);
  const actionableFiltered = (0, import_react8.useMemo)(() => filtered.filter((model) => !model.disabled), [filtered]);
  const canEnableAny = actionableFiltered.some((model) => !enabledSet.has(model.id));
  const canDisableAny = actionableFiltered.some((model) => enabledSet.has(model.id));
  const toggleGroup = (key) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(key))
        next.delete(key);
      else
        next.add(key);
      return next;
    });
  };
  const showToolbar = searchable || onRefresh || onBatchToggle || models.length > 0;
  return (0, import_jsx_runtime10.jsxs)("div", { className: className ? `dp2-model-list ${className}` : "dp2-model-list", children: [showToolbar ? (0, import_jsx_runtime10.jsxs)("div", { className: "dp2-model-toolbar", children: [searchable ? (0, import_jsx_runtime10.jsxs)("div", { className: "dp2-model-search", children: [(0, import_jsx_runtime10.jsx)(TextInput, { type: "search", value: query, onChange: (event) => setQuery(event.target.value), placeholder: searchPlaceholder ?? messages.searchModels, "aria-label": searchPlaceholder ?? messages.searchModels }), query.length > 0 ? (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "dp2-model-search-clear", "aria-label": clearLabel ?? messages.clear, onClick: () => setQuery(""), children: clearLabel ?? messages.clear }) : null] }) : null, (0, import_jsx_runtime10.jsxs)("div", { className: "dp2-model-toolbar-actions", children: [(0, import_jsx_runtime10.jsxs)("span", { className: "dp2-model-count", "aria-live": "polite", children: [messages.enabled, " ", totalEnabled, "/", models.length] }), onBatchToggle && actionableFiltered.length > 0 ? (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [(0, import_jsx_runtime10.jsx)(Button, { size: "sm", variant: "subtle", disabled: !canEnableAny, onClick: () => onBatchToggle(actionableFiltered.filter((m) => !enabledSet.has(m.id)).map((m) => m.id), true), children: enableAllLabel ?? messages.enableAll }), (0, import_jsx_runtime10.jsx)(Button, { size: "sm", variant: "subtle", disabled: !canDisableAny, onClick: () => onBatchToggle(actionableFiltered.filter((m) => enabledSet.has(m.id)).map((m) => m.id), false), children: disableAllLabel ?? messages.disableAll })] }) : null, onRefresh ? (0, import_jsx_runtime10.jsx)(Button, { size: "sm", variant: "default", loading: refreshing, onClick: onRefresh, children: refreshing ? refreshingLabel ?? messages.refreshing : refreshLabel ?? messages.refresh }) : null] })] }) : null, models.length === 0 ? (0, import_jsx_runtime10.jsx)("div", { className: "dp2-model-empty", children: emptyState ?? messages.noModels }) : filtered.length === 0 ? (0, import_jsx_runtime10.jsx)("div", { className: "dp2-model-empty", children: noMatchesState ?? messages.noMatches }) : (0, import_jsx_runtime10.jsx)("div", { className: "dp2-model-groups", children: buckets.map((bucket) => {
    const isCollapsed = bucket.label !== void 0 && collapsibleGroups && collapsed.has(bucket.key);
    const groupEnabled = bucket.items.reduce((count, model) => count + (enabledSet.has(model.id) ? 1 : 0), 0);
    return (0, import_jsx_runtime10.jsxs)("section", { className: "dp2-model-group", "data-collapsed": isCollapsed ? "true" : void 0, children: [bucket.label !== void 0 ? collapsibleGroups ? (0, import_jsx_runtime10.jsxs)("button", { type: "button", className: "dp2-model-group-head dp2-model-group-toggle", "aria-expanded": !isCollapsed, onClick: () => toggleGroup(bucket.key), children: [(0, import_jsx_runtime10.jsx)("span", { className: "dp2-model-group-chevron", "aria-hidden": "true", children: isCollapsed ? "\u25B8" : "\u25BE" }), (0, import_jsx_runtime10.jsx)("span", { className: "dp2-model-group-label", children: bucket.label }), (0, import_jsx_runtime10.jsxs)("span", { className: "dp2-model-group-count", children: [groupEnabled, "/", bucket.items.length] })] }) : (0, import_jsx_runtime10.jsxs)("div", { className: "dp2-model-group-head", children: [(0, import_jsx_runtime10.jsx)("span", { className: "dp2-model-group-label", children: bucket.label }), (0, import_jsx_runtime10.jsxs)("span", { className: "dp2-model-group-count", children: [groupEnabled, "/", bucket.items.length] })] }) : null, !isCollapsed ? (0, import_jsx_runtime10.jsx)("div", { className: "dp2-model-items", role: "list", children: bucket.items.map((model) => {
      const enabled = enabledSet.has(model.id);
      return (0, import_jsx_runtime10.jsxs)("div", { className: "dp2-model-row", role: "listitem", "data-enabled": enabled ? "true" : "false", "data-disabled": model.disabled ? "true" : void 0, children: [(0, import_jsx_runtime10.jsxs)("div", { className: "dp2-model-row-info", children: [(0, import_jsx_runtime10.jsxs)("div", { className: "dp2-model-row-title-line", children: [(0, import_jsx_runtime10.jsx)("span", { className: "dp2-model-row-name", children: model.name }), model.tags?.map((tag, idx) => {
        const spec = typeof tag === "string" ? { label: tag } : tag;
        return (0, import_jsx_runtime10.jsx)(Tag, { tone: spec.tone, children: spec.label }, `${spec.label}-${idx}`);
      })] }), model.description !== void 0 ? (0, import_jsx_runtime10.jsx)("div", { className: "dp2-model-row-desc", children: model.description }) : null, model.meta !== void 0 ? (0, import_jsx_runtime10.jsx)("div", { className: "dp2-model-row-meta", children: model.meta }) : null] }), (0, import_jsx_runtime10.jsxs)("div", { className: "dp2-model-row-trailing", children: [renderActions ? (0, import_jsx_runtime10.jsx)("div", { className: "dp2-model-row-actions", children: renderActions(model, enabled) }) : null, (0, import_jsx_runtime10.jsx)(Switch, { checked: enabled, disabled: model.disabled, "aria-label": model.name, onChange: (next) => onToggle(model.id, next) })] })] }, model.id);
    }) }) : null] }, bucket.key);
  }) })] });
}

// node_modules/dsh-provider-ui/dist/patterns/quota/Quota.js
var import_jsx_runtime11 = require("react/jsx-runtime");
function resolveQuotaTone(remainingPercent, options = {}) {
  if (options.disabled)
    return "idle";
  if (options.stale)
    return "warn";
  if (remainingPercent === null || remainingPercent === void 0 || !Number.isFinite(remainingPercent)) {
    return "idle";
  }
  const errorAt = options.errorThreshold ?? 10;
  const warnAt = options.warnThreshold ?? 30;
  if (remainingPercent <= errorAt)
    return "error";
  if (remainingPercent <= warnAt)
    return "warn";
  return "ok";
}
function clampPercent(value) {
  return Math.max(0, Math.min(100, value));
}
function QuotaProgressBar({ label, valueText, subtitle, percent, tone, stale = false, disabled = false, size = "md", className }) {
  const { messages } = useUi();
  const known = percent !== null && percent !== void 0 && Number.isFinite(percent);
  const clamped = known ? clampPercent(percent) : 0;
  const resolvedTone = tone ?? resolveQuotaTone(percent, { stale, disabled });
  const stateLabel = disabled ? messages.disabled : stale ? messages.stale : !known ? messages.unavailable : void 0;
  return (0, import_jsx_runtime11.jsxs)("div", { className: className ? `dp2-quota-bar ${className}` : "dp2-quota-bar", "data-size": size, "data-tone": resolvedTone, "data-known": known ? "true" : "false", "data-stale": stale ? "true" : void 0, "data-disabled": disabled ? "true" : void 0, children: [label !== void 0 || valueText !== void 0 || stateLabel !== void 0 ? (0, import_jsx_runtime11.jsxs)("div", { className: "dp2-quota-bar-head", children: [(0, import_jsx_runtime11.jsx)("span", { className: "dp2-quota-bar-label", children: label }), (0, import_jsx_runtime11.jsxs)("span", { className: "dp2-quota-bar-value", children: [valueText ?? (known ? `${Math.round(clamped)}%` : stateLabel), stale && valueText !== void 0 ? (0, import_jsx_runtime11.jsx)(Tag, { tone: "warn", className: "dp2-quota-bar-badge", children: messages.stale }) : null] })] }) : null, (0, import_jsx_runtime11.jsx)("div", { className: "dp2-quota-track", role: "progressbar", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": known ? Math.round(clamped) : void 0, "aria-valuetext": typeof valueText === "string" ? valueText : stateLabel, "aria-label": typeof label === "string" ? label : void 0, children: (0, import_jsx_runtime11.jsx)("div", { className: "dp2-quota-fill", "data-tone": resolvedTone, style: { width: known ? `${clamped}%` : "0%" } }) }), subtitle !== void 0 ? (0, import_jsx_runtime11.jsx)("div", { className: "dp2-quota-bar-subtitle", children: subtitle }) : null] });
}
function ComposerQuotaPill({ label, title, percent, tone, stale = false, unavailable = false, disabled = false, open, defaultOpen, onOpenChange, onRefresh, refreshing = false, refreshLabel, closeLabel, side = "above", align = "end", ariaLabel, className, popoverClassName, children }) {
  const { messages } = useUi();
  const known = !unavailable && percent !== null && percent !== void 0 && Number.isFinite(percent);
  const resolvedTone = tone ?? resolveQuotaTone(known ? percent : null, { stale, disabled });
  const pillTrigger = (0, import_jsx_runtime11.jsxs)("button", { type: "button", className: className ? `dp2-quota-pill ${className}` : "dp2-quota-pill", "data-tone": resolvedTone, "data-stale": stale ? "true" : void 0, "data-unavailable": unavailable ? "true" : void 0, disabled, "aria-label": ariaLabel, children: [(0, import_jsx_runtime11.jsx)(StatusDot, { tone: resolvedTone }), (0, import_jsx_runtime11.jsx)("span", { className: "dp2-quota-pill-label", children: label }), stale ? (0, import_jsx_runtime11.jsx)("span", { className: "dp2-quota-pill-flag", children: messages.stale }) : null] });
  return (0, import_jsx_runtime11.jsx)(UiRoot, { contents: true, children: (0, import_jsx_runtime11.jsx)(Popover, { trigger: pillTrigger, title, open, defaultOpen, onOpenChange, closeLabel, side, align, className: popoverClassName ? `dp2-quota-popover ${popoverClassName}` : "dp2-quota-popover", children: (0, import_jsx_runtime11.jsxs)("div", { className: "dp2-quota-popover-body", children: [children, onRefresh ? (0, import_jsx_runtime11.jsx)("div", { className: "dp2-quota-popover-footer", children: (0, import_jsx_runtime11.jsx)(Button, { size: "sm", variant: "subtle", loading: refreshing, onClick: onRefresh, children: refreshing ? messages.refreshing : refreshLabel ?? messages.refresh }) }) : null] }) }) });
}

// node_modules/dsh-provider-ui/dist/adapters/dsh/slots.js
var import_jsx_runtime12 = require("react/jsx-runtime");
var SETTINGS_SECTION_SLOT = "settings.section";
var SETTINGS_SECTION_ICON_SLOT = "settings.section.icon";
var PLUGIN_BUNDLE_CONFIG_SLOT = "plugins.bundle.config";
var PLUGIN_ROW_CONFIG_SLOT = "plugins.row.config";
var COMPOSER_QUOTA_SLOT = "conversation.input.right";
function mount(ctx, install) {
  const fiber = ctx.inject(["slots", "theme", "uiResponsive"], ({ slots }) => {
    const releases = [];
    const cleanup = () => {
      for (const release of releases.splice(0).reverse())
        release();
    };
    try {
      install((options, component) => {
        releases.push(slots.inject(options.name, () => slots.register(options, component)));
      });
    } catch (error) {
      cleanup();
      throw error;
    }
    return cleanup;
  });
  return () => fiber.dispose();
}
function bridge(Component, meta, embedded) {
  function BridgedSlotEntry(props) {
    const portal = props.useDocumentPortal();
    const viewport = props.useDocumentViewport();
    const scheme = props.useTheme((snapshot) => snapshot.active.colorScheme);
    const isMobile = props.useMobile();
    const messages = typeof meta.messages === "function" ? meta.messages() : meta.messages;
    const close = !embedded && "close" in props && typeof props.close === "function" ? props.close : void 0;
    return (0, import_jsx_runtime12.jsx)(UiProvider, { portal, viewport, theme: meta.theme ?? scheme, isMobile, embedded, close: close ? () => close() : void 0, messages, children: (0, import_jsx_runtime12.jsx)(Component, { ...props }) });
  }
  BridgedSlotEntry.displayName = `DpuiBridge(${Component.displayName || Component.name || "Slot"})`;
  return BridgedSlotEntry;
}
function registerProviderSettings(ctx, meta, Component) {
  const { id, order, label, priority, locale, inject: inject2, icon: Icon } = meta;
  const common = { priority, locale, inject: inject2 };
  const Section = bridge((props) => (0, import_jsx_runtime12.jsx)(Component, { ...props }), meta, false);
  const Page = bridge(Component, meta, true);
  const Summary = meta.rowKey && meta.summary ? bridge(meta.summary, meta, true) : void 0;
  return mount(ctx, (add) => {
    add({ name: SETTINGS_SECTION_SLOT, id, order, label, ...common }, Section);
    if (Icon)
      add({ name: SETTINGS_SECTION_ICON_SLOT, id, priority }, (props) => (0, import_jsx_runtime12.jsx)(Icon, { ...props }));
    if (meta.bundleKey)
      add({ name: PLUGIN_BUNDLE_CONFIG_SLOT, key: meta.bundleKey, ...common }, (props) => props.view === "page" ? (0, import_jsx_runtime12.jsx)(Page, { ...props, view: "page" }) : null);
    if (meta.rowKey)
      add({ name: PLUGIN_ROW_CONFIG_SLOT, key: meta.rowKey, ...common }, (props) => props.view === "page" ? (0, import_jsx_runtime12.jsx)(Page, { ...props, view: "page" }) : Summary ? (0, import_jsx_runtime12.jsx)(Summary, { ...props, view: "summary" }) : null);
  });
}
function registerComposerQuotaSlot(ctx, meta, Component) {
  const { id, order, label, priority, locale, inject: inject2 } = meta;
  const Entry = bridge(Component, meta, false);
  return mount(ctx, (add) => add({ name: COMPOSER_QUOTA_SLOT, id, order, label, priority, locale, inject: inject2 }, Entry));
}

// src/client/index.tsx
var import_jsx_runtime13 = require("react/jsx-runtime");
var PLUGIN_ID = "dsh-hduhelp-ai";
var NS = "hduhelp-ai";
var zh = {
  nav: "\u676D\u7535\u52A9\u624B AI",
  title: "\u676D\u7535\u52A9\u624B AI \xB7 DSH \u6A21\u578B\u63A5\u5165",
  intro: "\u7528\u676D\u7535\u7EDF\u4E00\u8EAB\u4EFD\u8BA4\u8BC1\uFF08\u5B66\u53F7 + \u5BC6\u7801\uFF09\u767B\u5F55\u540E\uFF0C\u63D2\u4EF6\u628A\u676D\u7535\u52A9\u624B\u7684 AI \u6A21\u578B\u6CE8\u518C\u8FDB DSH \u6A21\u578B\u5217\u8868\uFF0C\u4EC5\u4F9B\u8D26\u53F7\u6240\u6709\u8005\u672C\u4EBA\u4F7F\u7528\u3002",
  tabAccount: "\u8D26\u53F7\u4E0E\u989D\u5EA6",
  tabModels: "\u6A21\u578B",
  groupAccount: "\u676D\u7535\u7EDF\u4E00\u8EAB\u4EFD\u8BA4\u8BC1",
  groupProvider: "Provider \u72B6\u6001",
  accountStatus: "\u767B\u5F55\u72B6\u6001",
  providerStatus: "\u6A21\u578B\u63D0\u4F9B\u65B9",
  quotaOverview: "\u5F53\u524D\u89C2\u6D4B",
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
  clear: "\u6E05\u7A7A",
  confirm: "\u786E\u8BA4",
  showSecret: "\u663E\u793A",
  hideSecret: "\u9690\u85CF",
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
  unsavedChanges: "\u6709\u672A\u4FDD\u5B58\u7684\u66F4\u6539",
  searchModels: "\u641C\u7D22\u6A21\u578B id / \u540D\u79F0",
  selectionSaved: "\u5DF2\u4FDD\u5B58",
  selectionRejected: "\u4E2A id \u4E0D\u5728\u4E0A\u6E38\u76EE\u5F55\u91CC\uFF0C\u5DF2\u5FFD\u7565",
  selectionHint: "\u6CA1\u52FE\u9009\u4EFB\u4F55\u6A21\u578B\u65F6\uFF0C\u6A21\u578B\u9009\u62E9\u5668\u91CC\u4E0D\u4F1A\u51FA\u73B0\u300C\u676D\u7535\u52A9\u624B\u300D\uFF1B\u672A\u52FE\u9009\u7684\u6A21\u578B\u76F4\u63A5\u8C03\u7528\u4F1A\u62A5\u9519\u3002",
  noModels: "\u6682\u65E0\u53EF\u7528\u6A21\u578B\uFF0C\u8BF7\u5148\u767B\u5F55\u540E\u5237\u65B0\u3002",
  noMatches: "\u6CA1\u6709\u5339\u914D\u7684\u6A21\u578B",
  enabled: "\u5DF2\u542F\u7528",
  disabled: "\u5DF2\u7981\u7528",
  unavailable: "\u6682\u4E0D\u53EF\u7528",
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
  reasoningPrefix: "\u601D\u8003",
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
  groupAccount: "HDU Campus CAS Sign-in",
  groupProvider: "Provider Status",
  accountStatus: "Session status",
  providerStatus: "Model provider",
  quotaOverview: "Observed usage",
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
  clear: "Clear",
  confirm: "Confirm",
  showSecret: "Show",
  hideSecret: "Hide",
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
  unsavedChanges: "Unsaved changes",
  searchModels: "Search model id / name",
  selectionSaved: "Saved",
  selectionRejected: "ids are not in the upstream catalog and were ignored",
  selectionHint: "With no model selected, HDUHelp will not appear in the model selector; calling an unselected model fails.",
  noModels: "No models available. Sign in and refresh to load the catalog.",
  noMatches: "No matching models",
  enabled: "Enabled",
  disabled: "Disabled",
  unavailable: "Unavailable",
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
  reasoningPrefix: "reasoning",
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
var fallbackTranslate = (key) => zh[key] ?? en[key] ?? key;
function buildUiMessages(t) {
  return {
    confirm: t("confirm"),
    close: t("close"),
    clear: t("clear"),
    showSecret: t("showSecret"),
    hideSecret: t("hideSecret"),
    save: t("saveSelection"),
    discard: t("discard"),
    saving: t("saving"),
    unsavedChanges: t("unsavedChanges"),
    refresh: t("refreshQuota"),
    refreshing: t("refreshing"),
    searchModels: t("searchModels"),
    noModels: t("noModels"),
    noMatches: t("noMatches"),
    enableAll: t("selectAll"),
    disableAll: t("selectNone"),
    enabled: t("enabled"),
    stale: t("quotaStale"),
    unavailable: t("unavailable"),
    disabled: t("disabled")
  };
}
function HduhelpIcon({ size, active }) {
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 16 16",
      fill: "none",
      "aria-hidden": "true",
      stroke: "currentColor",
      strokeWidth: active ? 1.75 : 1.45,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("path", { d: "M2.25 6.2 8 3.25l5.75 2.95L8 9.15 2.25 6.2Z" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("path", { d: "M4.25 7.45V10.6c0 .8 1.68 1.65 3.75 1.65s3.75-.85 3.75-1.65V7.45" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("path", { d: "M13.5 6.4v3.35" })
      ]
    }
  );
}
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
    remainingPct: null,
    stale: false,
    unavailable: true,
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
    const parts2 = [
      `${label}: ${t("quotaUsed")} ${usedPct}%`,
      resetText,
      observedText,
      isStale ? t("quotaStale") : void 0
    ].filter(Boolean);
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
      remainingPct: 0,
      stale: waited,
      unavailable: false,
      windows
    };
  }
  if (pct5 === null && pct7 === null) return unknown;
  const parts = [];
  if (pct5 !== null) parts.push(`5h ${pct5}%`);
  if (pct7 !== null) parts.push(`7d ${pct7}%`);
  if (anyStale) parts.push(t("quotaStale"));
  const minRemaining = Math.min(...windows.map((w) => w.remainingPct));
  const tone = resolveQuotaTone(minRemaining, { stale: anyStale });
  return {
    text: parts.join(" \xB7 "),
    title: tip.join("\n"),
    tone,
    remainingPct: minRemaining,
    stale: anyStale,
    unavailable: false,
    windows
  };
}
var mutedCaptionStyle = {
  margin: 0,
  fontSize: "var(--dpui-fs-xs)",
  color: "var(--dpui-muted)",
  lineHeight: 1.5
};
function QuotaWindowsView({
  summary,
  t,
  showSource = true
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(Stack, { gap: "10px", children: [
    summary.windows.length > 0 ? summary.windows.map((w) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
      QuotaProgressBar,
      {
        label: w.label,
        valueText: `${t("quotaUsed")} ${w.usedPct}%${w.stale ? ` \xB7 ${t("quotaStale")}` : ""}`,
        subtitle: [w.resetText, w.observedText].filter(Boolean).join(" \xB7 ") || void 0,
        percent: w.remainingPct,
        stale: w.stale,
        tone: resolveQuotaTone(w.remainingPct, { stale: w.stale })
      },
      w.key
    )) : /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { style: mutedCaptionStyle, children: t("quotaUnobserved") }),
    showSource ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { style: mutedCaptionStyle, children: t("quotaSource") }) : null
  ] });
}
function samePicked(a, b) {
  const keysA = Object.keys(a).filter((k) => a[k]).sort();
  const keysB = Object.keys(b).filter((k) => b[k]).sort();
  if (keysA.length !== keysB.length) return false;
  return keysA.every((k, i) => k === keysB[i]);
}
function HduhelpPanel(props) {
  const t = props.t ?? fallbackTranslate;
  const readOnly = "form" in props && props.form ? !props.form.state.writable : false;
  const [tab, setTab] = (0, import_react9.useState)("account");
  const [state, setState] = (0, import_react9.useState)(null);
  const [user, setUser] = (0, import_react9.useState)("");
  const [pass, setPass] = (0, import_react9.useState)("");
  const [busy, setBusy] = (0, import_react9.useState)("");
  const [msg, setMsg] = (0, import_react9.useState)(null);
  const [models, setModels] = (0, import_react9.useState)(null);
  const [baselinePicked, setBaselinePicked] = (0, import_react9.useState)({});
  const [picked, setPicked] = (0, import_react9.useState)({});
  const [saving, setSaving] = (0, import_react9.useState)(false);
  const load = (0, import_react9.useCallback)(async () => {
    const r = await call("/__hduhelp/status");
    if (r.data?.ok) setState(r.data);
  }, []);
  const loadModels = (0, import_react9.useCallback)(async () => {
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
  (0, import_react9.useEffect)(() => {
    void load();
    const timer = setInterval(() => {
      void load();
    }, 6e3);
    return () => clearInterval(timer);
  }, [load]);
  const loggedIn = Boolean(state?.loggedIn);
  (0, import_react9.useEffect)(() => {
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
  const doRefreshQuota = async () => {
    setBusy("quota");
    try {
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
  const qv = (0, import_react9.useMemo)(() => summarizeQuota(state?.quota, t), [state?.quota, t]);
  const modelsDirty = !samePicked(picked, baselinePicked);
  const enabledIds = (0, import_react9.useMemo)(
    () => new Set(Object.keys(picked).filter((k) => picked[k])),
    [picked]
  );
  const modelItems = (0, import_react9.useMemo)(
    () => (models?.models ?? []).map((m) => {
      const tags = [
        m.contextWindow ? `${Math.round(m.contextWindow / 1e3)}k` : t("ctxUndeclared")
      ];
      if (m.visionConflict) {
        tags.push({ label: t("visionConflict"), tone: "warn" });
      } else if (m.vision === true) {
        tags.push({ label: t("visionYes"), tone: "ok" });
      } else if (m.vision === false) {
        tags.push({ label: t("visionNo"), tone: "idle" });
      } else {
        tags.push({ label: t("visionUnknown"), tone: "idle" });
      }
      if (m.functionCall === false) {
        tags.push({ label: t("toolsNo"), tone: "error" });
      } else if (m.functionCall === null) {
        tags.push({ label: t("toolsUnknown"), tone: "warn" });
      }
      if (m.reasoningLevels && m.reasoningLevels.length > 0) {
        tags.push({
          label: `${t("reasoningPrefix")} ${m.reasoningLevels.join("/")}`,
          tone: "brand"
        });
      }
      return {
        id: m.id,
        name: m.name && m.name !== m.id ? `${m.name} (${m.id})` : m.id,
        tags,
        disabled: !loggedIn || saving || readOnly
      };
    }),
    [models?.models, loggedIn, saving, readOnly, t]
  );
  const selectedCount = enabledIds.size;
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(SettingsPage, { title: t("title"), description: t("intro"), readOnly, children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
    SettingsTabs,
    {
      value: tab,
      onChange: setTab,
      ariaLabel: t("nav"),
      tabs: [
        {
          id: "account",
          label: t("tabAccount"),
          content: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(Stack, { gap: "16px", children: [
            msg ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Notice, { kind: msg.kind, children: msg.text }) : null,
            !msg && state?.lastError ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Notice, { kind: "error", children: `${t("lastFail")}${state.lastError}` }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(SettingsGroup, { title: t("groupAccount"), children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                SettingsRow,
                {
                  title: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(Row, { gap: "8px", wrap: true, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(StatusDot, { tone: loggedIn ? "ok" : "idle" }),
                    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: state?.user || (loggedIn ? t("statusOk") : t("statusNo")) }),
                    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Tag, { tone: loggedIn ? "ok" : "idle", children: loggedIn ? t("statusOk") : t("statusNo") }),
                    state?.loginInflight ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Tag, { tone: "warn", children: t("loggingIn") }) : null,
                    state?.renewing ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Tag, { tone: "warn", children: t("renewing") }) : null
                  ] }),
                  description: loggedIn && state?.expiresAt ? `${t("expiresAt")} ${fmtClock(Number(state.expiresAt) / 1e3)}` : void 0,
                  control: loggedIn ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(Row, { gap: "8px", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                      Button,
                      {
                        size: "sm",
                        loading: busy === "refresh",
                        disabled: busy === "refresh",
                        onClick: () => {
                          void doRenew();
                        },
                        children: busy === "refresh" ? t("renewing") : t("refresh")
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                      ConfirmButton,
                      {
                        size: "sm",
                        label: t("logout"),
                        confirmLabel: t("confirmLogout"),
                        disabled: busy === "logout",
                        onConfirm: () => {
                          void doLogout();
                        }
                      }
                    )
                  ] }) : void 0
                }
              ),
              !loggedIn ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                  SettingsRow,
                  {
                    sub: true,
                    title: t("user"),
                    controlWidth: "wide",
                    control: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                      TextInput,
                      {
                        placeholder: t("user"),
                        value: user,
                        autoComplete: "username",
                        onChange: (e) => setUser(e.target.value)
                      }
                    )
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                  SettingsRow,
                  {
                    sub: true,
                    title: t("pass"),
                    controlWidth: "wide",
                    control: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                      SecretInput,
                      {
                        placeholder: t("pass"),
                        value: pass,
                        autoComplete: "current-password",
                        showLabel: t("showSecret"),
                        hideLabel: t("hideSecret"),
                        onChange: (e) => setPass(e.target.value),
                        onKeyDown: (e) => {
                          if (e.key === "Enter") void doLogin();
                        }
                      }
                    )
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                  SettingsRow,
                  {
                    sub: true,
                    title: t("login"),
                    control: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                      Button,
                      {
                        variant: "primary",
                        size: "sm",
                        loading: busy === "login",
                        disabled: busy === "login",
                        onClick: () => {
                          void doLogin();
                        },
                        children: busy === "login" ? t("loggingIn") : t("login")
                      }
                    )
                  }
                )
              ] }) : null
            ] }),
            state?.provider ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(SettingsGroup, { title: t("groupProvider"), children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
              SettingsRow,
              {
                title: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(Row, { gap: "8px", wrap: true, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Tag, { tone: state.provider.registered ? "ok" : "warn", children: `${state.provider.registered ? t("providerOk") : t("providerNo")} \xB7 ${state.provider.id ?? "hduhelp"}` }),
                  /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { style: mutedCaptionStyle, children: `${state.provider.models ?? 0} ${t("providerModels")}` })
                ] }),
                description: t("providerHint"),
                note: loggedIn && !state.provider.models ? t("providerNoneSelected") : void 0,
                noteTone: "warn",
                control: loggedIn ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Button, { size: "sm", onClick: () => setTab("models"), children: t("manageModels") }) : void 0
              }
            ) }) : null,
            loggedIn ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(SettingsGroup, { title: t("quota"), children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
              SettingsRow,
              {
                title: t("quotaOverview"),
                description: t("quotaSource"),
                layout: "block",
                control: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                  Button,
                  {
                    size: "sm",
                    loading: busy === "quota",
                    disabled: busy === "quota",
                    onClick: () => {
                      void doRefreshQuota();
                    },
                    children: busy === "quota" ? t("refreshing") : t("refreshQuota")
                  }
                ),
                children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(QuotaWindowsView, { summary: qv, t, showSource: false })
              }
            ) }) : null
          ] })
        },
        {
          id: "models",
          label: t("tabModels"),
          badge: models ? `${selectedCount}/${models.total ?? modelItems.length}` : void 0,
          content: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(Stack, { gap: "12px", children: [
            msg ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Notice, { kind: msg.kind, children: msg.text }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { style: mutedCaptionStyle, children: `${t("capDeclared")} \xB7 ${t("visionUnknown")} / ${t("ctxUndeclared")}` }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { style: mutedCaptionStyle, children: t("selectionHint") }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
              ModelList,
              {
                models: modelItems,
                enabledIds,
                searchable: modelItems.length > 0,
                searchPlaceholder: t("searchModels"),
                refreshing: busy === "models",
                onRefresh: loggedIn && !readOnly ? () => {
                  void loadModels();
                } : void 0,
                refreshLabel: t("refreshQuota"),
                refreshingLabel: t("refreshing"),
                enableAllLabel: t("selectAll"),
                disableAllLabel: t("selectNone"),
                clearLabel: t("clear"),
                emptyState: t("noModels"),
                noMatchesState: t("noMatches"),
                onBatchToggle: loggedIn && !saving && !readOnly ? (ids, nextEnabled) => {
                  setPicked((prev) => {
                    const next = { ...prev };
                    for (const id of ids) {
                      if (nextEnabled) next[id] = true;
                      else delete next[id];
                    }
                    return next;
                  });
                } : void 0,
                onToggle: (id, nextEnabled) => {
                  if (!loggedIn || saving || readOnly) return;
                  setPicked((prev) => {
                    const next = { ...prev };
                    if (nextEnabled) next[id] = true;
                    else delete next[id];
                    return next;
                  });
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
              DirtyBar,
              {
                dirty: modelsDirty,
                saving,
                disabled: readOnly,
                saveLabel: t("saveSelection"),
                savingLabel: t("saving"),
                discardLabel: t("discard"),
                onSave: () => {
                  void saveSelection();
                },
                onDiscard: () => setPicked(baselinePicked),
                children: `${t("selectedCount")} ${selectedCount}/${models?.total ?? modelItems.length}`
              }
            )
          ] })
        }
      ]
    }
  ) });
}
function QuotaChip({ t = fallbackTranslate, directory = null }) {
  const [provider, setProvider] = (0, import_react9.useState)(null);
  const [data, setData] = (0, import_react9.useState)(null);
  const [refreshing, setRefreshing] = (0, import_react9.useState)(false);
  (0, import_react9.useEffect)(() => {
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
  (0, import_react9.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
    ComposerQuotaPill,
    {
      label: `${t("quotaLabel")} \xB7 ${summary.text}`,
      title: t("nav"),
      ariaLabel: `${t("quotaLabel")} ${summary.text}`,
      percent: summary.remainingPct,
      tone: summary.tone,
      stale: summary.stale,
      unavailable: summary.unavailable,
      onRefresh: () => {
        void handleRefresh();
      },
      refreshing,
      refreshLabel: t("refreshQuota"),
      closeLabel: t("close"),
      children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(QuotaWindowsView, { summary, t })
    }
  );
}
var name = PLUGIN_ID;
var inject = ["slots", "locale"];
function apply(ctx) {
  if (!ctx.locale || typeof ctx.locale.register !== "function" || typeof ctx.inject !== "function") {
    try {
      console.warn("[dsh-hduhelp-ai] \u7F3A\u5C11 slots/locale\uFF0C\u8DF3\u8FC7\u8BBE\u7F6E\u9762\u677F");
    } catch {
    }
    return;
  }
  ctx.effect?.(() => ctx.locale.register(NS, { zh, en }), "dsh-hduhelp-ai: locale");
  const t = ctx.locale.bind(NS);
  const messages = () => buildUiMessages(t);
  const disposeSettings = registerProviderSettings(
    ctx,
    {
      id: "hduhelp-ai",
      order: 46,
      label: () => t("nav"),
      icon: HduhelpIcon,
      bundleKey: PLUGIN_ID,
      locale: NS,
      messages,
      inject: () => ({ t })
    },
    HduhelpPanel
  );
  const quotaFiber = ctx.inject(["slots", "modelDirectories"], (scope) => {
    const models = scope.modelDirectories;
    return registerComposerQuotaSlot(
      scope,
      {
        id: "hduhelp-ai-quota",
        order: 1006,
        locale: NS,
        messages,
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
  ctx.effect?.(
    () => () => {
      quotaFiber.dispose();
      disposeSettings();
    },
    "dsh-hduhelp-ai: slots"
  );
}

      return module.exports;
    },
  });
})(typeof window !== "undefined" ? window : typeof self !== "undefined" ? self : null);
