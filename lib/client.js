window.__ModuleLoader__.load({
  id: "dsh-session-tidy",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

    const React = require("react");
    const CSS = "/* dsh-session-tidy · 样式\n *\n * 全部颜色/圆角/阴影走宿主主题变量（--dsw-*），浅色深色自动适配。\n * 不覆盖宿主背景，也不改字体族。\n */\n\n/* ------------------------------------------------------------------ */\n/* 输入框上方常驻入口                                                  */\n/* ------------------------------------------------------------------ */\n\n.st-dock {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 10px;\n  width: 100%;\n  min-height: 24px;\n  padding: 0 2px;\n  font-family: var(--dsw-font-family);\n}\n\n.st-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 24px;\n  padding: 0 9px 0 7px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: 999px;\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-secondary);\n  font-family: inherit;\n  font-size: 11.5px;\n  line-height: 1;\n  cursor: pointer;\n  transition: border-color 140ms ease, color 140ms ease, background 140ms ease;\n}\n\n.st-chip:hover {\n  border-color: var(--dsw-alias-border-l2);\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-bg-layer-2);\n}\n\n.st-chip:focus-visible {\n  outline: 2px solid var(--dsw-alias-state-business-primary);\n  outline-offset: 1px;\n}\n\n.st-chip--active {\n  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 45%, var(--dsw-alias-border-l1));\n  color: var(--dsw-alias-state-business-primary);\n}\n\n.st-chip .st-glyph {\n  flex: none;\n  opacity: 0.9;\n}\n\n.st-chip-label {\n  font-weight: 500;\n  letter-spacing: 0.01em;\n}\n\n.st-chip-badge {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 17px;\n  height: 16px;\n  padding: 0 4px;\n  border-radius: 999px;\n  background: var(--dsw-alias-state-business-primary);\n  color: var(--dsw-alias-bg-layer-1);\n  font-size: 9.5px;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n}\n\n.st-chip-note {\n  font-size: 10.5px;\n  color: var(--dsw-alias-label-tertiary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 42%;\n}\n\n/* ------------------------------------------------------------------ */\n/* 浮层                                                                */\n/* ------------------------------------------------------------------ */\n\n.st-overlay {\n  position: fixed;\n  inset: 0;\n  z-index: 1200;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 24px;\n  background: color-mix(in srgb, #000 34%, transparent);\n  backdrop-filter: blur(2px);\n  font-family: var(--dsw-font-family);\n}\n\n.st-panel {\n  display: flex;\n  flex-direction: column;\n  width: min(700px, 100%);\n  max-height: min(84vh, 860px);\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-panel, 14px);\n  background: var(--dsw-alias-bg-layer-1);\n  box-shadow: var(--dsw-shadow-lv2);\n  color: var(--dsw-alias-label-primary);\n  overflow: hidden;\n}\n\n/* ---------- 头部 ---------- */\n\n.st-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 18px 22px 12px;\n}\n\n.st-eyebrow {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 9.5px;\n  font-weight: 700;\n  letter-spacing: 0.16em;\n  text-transform: uppercase;\n  color: var(--dsw-alias-state-business-primary);\n}\n\n.st-title {\n  margin: 6px 0 0;\n  font-size: 20px;\n  line-height: 1.2;\n  font-weight: 650;\n  letter-spacing: -0.01em;\n}\n\n.st-subtitle {\n  margin: 5px 0 0;\n  max-width: 520px;\n  font-size: 11.5px;\n  line-height: 1.6;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.st-icon-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 26px;\n  height: 26px;\n  flex: none;\n  border: 1px solid transparent;\n  border-radius: 8px;\n  background: transparent;\n  color: var(--dsw-alias-label-tertiary);\n  cursor: pointer;\n}\n\n.st-icon-btn:hover {\n  border-color: var(--dsw-alias-border-l1);\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--dsw-alias-label-primary);\n}\n\n/* ---------- 概览 ---------- */\n\n.st-summary {\n  display: grid;\n  grid-template-columns: repeat(6, minmax(0, 1fr));\n  margin: 0 22px 12px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-md, 10px);\n  background: var(--dsw-alias-bg-layer-2);\n  overflow: hidden;\n}\n\n.st-summary-cell {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: 9px 12px;\n  min-width: 0;\n}\n\n.st-summary-cell + .st-summary-cell {\n  border-left: 1px solid var(--dsw-alias-border-l1);\n}\n\n.st-summary-value {\n  font-size: 16px;\n  font-weight: 650;\n  line-height: 1.1;\n  letter-spacing: -0.02em;\n  font-variant-numeric: tabular-nums;\n}\n\n.st-summary-label {\n  font-size: 9.5px;\n  color: var(--dsw-alias-label-tertiary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n/* ---------- 内容区 ---------- */\n\n.st-body {\n  flex: 1;\n  min-height: 0;\n  padding: 0 22px 8px;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n\n.st-groups {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding-bottom: 8px;\n}\n\n.st-group {\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-md, 10px);\n  background: var(--dsw-alias-bg-layer-1);\n  transition: border-color 140ms ease;\n}\n\n.st-group--on {\n  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 32%, var(--dsw-alias-border-l1));\n}\n\n.st-group-head {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 11px 13px 10px;\n  border-bottom: 1px dashed var(--dsw-alias-border-l1);\n}\n\n.st-group-copy {\n  min-width: 0;\n  flex: 1;\n}\n\n.st-group-title {\n  display: flex;\n  align-items: baseline;\n  gap: 8px;\n  font-size: 12.5px;\n  font-weight: 600;\n}\n\n.st-group-count {\n  font-size: 10px;\n  font-weight: 500;\n  color: var(--dsw-alias-label-tertiary);\n  font-variant-numeric: tabular-nums;\n}\n\n.st-group-hint {\n  margin: 3px 0 0;\n  font-size: 10.5px;\n  line-height: 1.55;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.st-items {\n  display: flex;\n  flex-direction: column;\n}\n\n.st-item {\n  display: flex;\n  align-items: flex-start;\n  gap: 9px;\n  padding: 9px 13px;\n  cursor: pointer;\n  transition: background 120ms ease;\n}\n\n.st-item + .st-item {\n  border-top: 1px solid var(--dsw-alias-border-l1);\n}\n\n.st-item:hover {\n  background: var(--dsw-alias-bg-layer-2);\n}\n\n.st-item-body {\n  min-width: 0;\n  flex: 1;\n}\n\n.st-item-title {\n  font-size: 11.8px;\n  line-height: 1.5;\n  color: var(--dsw-alias-label-secondary);\n  overflow: hidden;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow-wrap: anywhere;\n}\n\n.st-title-change {\n  display: flex;\n  align-items: baseline;\n  flex-wrap: wrap;\n  gap: 6px;\n  font-size: 11.8px;\n  line-height: 1.5;\n}\n\n.st-title-old {\n  color: var(--dsw-alias-label-tertiary);\n  text-decoration: line-through;\n  text-decoration-color: color-mix(in srgb, var(--dsw-alias-label-tertiary) 55%, transparent);\n  overflow-wrap: anywhere;\n}\n\n.st-arrow {\n  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary));\n  font-size: 10px;\n}\n\n.st-title-new {\n  color: var(--dsw-alias-label-primary);\n  font-weight: 550;\n  overflow-wrap: anywhere;\n}\n\n.st-item-meta {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 5px;\n  margin-top: 3px;\n  font-size: 9.5px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.st-reason {\n  padding: 1px 6px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: 999px;\n  background: var(--dsw-alias-bg-layer-2);\n  white-space: nowrap;\n}\n\n.st-dot {\n  opacity: 0.6;\n}\n\n.st-check {\n  width: 14px;\n  height: 14px;\n  margin: 2px 0 0;\n  flex: none;\n  accent-color: var(--dsw-alias-state-business-primary);\n  cursor: pointer;\n}\n\n.st-link {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  margin: 0;\n  padding: 8px 13px;\n  border: 0;\n  background: transparent;\n  color: var(--dsw-alias-state-business-primary);\n  font-family: inherit;\n  font-size: 10.5px;\n  cursor: pointer;\n}\n\n.st-link:hover {\n  text-decoration: underline;\n}\n\n.st-chev {\n  transition: transform 140ms ease;\n}\n\n.st-chev--open {\n  transform: rotate(180deg);\n}\n\n/* ---------- 横幅 / 进度 ---------- */\n\n.st-banner {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin: 0 0 10px;\n  padding: 10px 13px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-md, 10px);\n  background: var(--dsw-alias-bg-layer-2);\n  font-size: 11.5px;\n}\n\n.st-banner-copy {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n\n.st-banner-copy strong {\n  font-weight: 650;\n}\n\n.st-banner-copy span {\n  font-size: 10.5px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.st-banner-note {\n  overflow-wrap: anywhere;\n}\n\n.st-banner--ok {\n  border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 35%, var(--dsw-alias-border-l1));\n  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 7%, var(--dsw-alias-bg-layer-2));\n}\n\n.st-banner--error {\n  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 40%, var(--dsw-alias-border-l1));\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, var(--dsw-alias-bg-layer-2));\n  color: var(--dsw-alias-state-error-primary);\n}\n\n.st-banner--info {\n  color: var(--dsw-alias-label-secondary);\n}\n\n.st-progress {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 4px 2px 12px;\n}\n\n.st-progress-head {\n  font-size: 10.5px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.st-progress-track {\n  height: 4px;\n  border-radius: 999px;\n  background: var(--dsw-alias-bg-layer-3, var(--dsw-alias-bg-layer-2));\n  overflow: hidden;\n}\n\n.st-progress-bar {\n  height: 100%;\n  border-radius: inherit;\n  background: var(--dsw-alias-state-business-primary);\n  transition: width 220ms ease;\n}\n\n/* ---------- 空 / 加载 ---------- */\n\n.st-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  padding: 34px 16px 28px;\n  text-align: center;\n}\n\n.st-empty-icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 44px;\n  height: 44px;\n  border: 1px dashed var(--dsw-alias-border-l2);\n  border-radius: 12px;\n  color: var(--dsw-alias-state-business-primary);\n}\n\n.st-empty-title {\n  margin: 6px 0 0;\n  font-size: 12.5px;\n  font-weight: 600;\n}\n\n.st-muted {\n  margin: 0;\n  font-size: 10.5px;\n  line-height: 1.6;\n  color: var(--dsw-alias-label-tertiary);\n  max-width: 420px;\n}\n\n.st-loading {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 8px 0 18px;\n}\n\n.st-skel {\n  height: 46px;\n  border-radius: var(--dsw-radius-md, 10px);\n  background: linear-gradient(\n    90deg,\n    var(--dsw-alias-bg-layer-2),\n    color-mix(in srgb, var(--dsw-alias-bg-layer-2) 55%, var(--dsw-alias-bg-layer-1)),\n    var(--dsw-alias-bg-layer-2)\n  );\n  background-size: 200% 100%;\n  animation: st-shimmer 1.3s ease-in-out infinite;\n}\n\n.st-skel--short {\n  height: 30px;\n  width: 62%;\n}\n\n@keyframes st-shimmer {\n  0% {\n    background-position: 120% 0;\n  }\n  100% {\n    background-position: -40% 0;\n  }\n}\n\n/* ---------- 底栏 ---------- */\n\n.st-foot {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 12px 22px;\n  border-top: 1px solid var(--dsw-alias-border-l1);\n  background: var(--dsw-alias-bg-layer-1);\n}\n\n.st-foot-left,\n.st-foot-right {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n}\n\n.st-foot-note {\n  font-size: 9.5px;\n  color: var(--dsw-alias-label-tertiary);\n  white-space: nowrap;\n}\n\n.st-btn {\n  height: 28px;\n  padding: 0 13px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: 8px;\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--dsw-alias-label-primary);\n  font-family: inherit;\n  font-size: 11.5px;\n  cursor: pointer;\n  transition: border-color 120ms ease, background 120ms ease, opacity 120ms ease;\n}\n\n.st-btn:hover:not(:disabled) {\n  border-color: var(--dsw-alias-border-l2);\n  background: var(--dsw-alias-bg-layer-3, var(--dsw-alias-bg-layer-2));\n}\n\n.st-btn:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n\n.st-btn--ghost {\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n}\n\n.st-btn--primary {\n  border-color: transparent;\n  background: var(--dsw-alias-state-business-primary);\n  color: #fff;\n  font-weight: 550;\n  min-width: 112px;\n}\n\n.st-btn--primary:hover:not(:disabled) {\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 88%, #000);\n}\n\n.st-btn:focus-visible {\n  outline: 2px solid var(--dsw-alias-state-business-primary);\n  outline-offset: 1px;\n}\n\n.st-foot-hint {\n  margin: 0;\n  padding: 0 22px 12px;\n  font-size: 9px;\n  line-height: 1.6;\n  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary));\n}\n\n/* ---------- 响应式 ---------- */\n\n@media (max-width: 720px) {\n  .st-overlay {\n    padding: 12px;\n  }\n  .st-panel {\n    max-height: 90vh;\n  }\n  .st-summary {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n  .st-summary-cell:nth-child(4) {\n    border-left: 0;\n    border-top: 1px solid var(--dsw-alias-border-l1);\n  }\n  .st-summary-cell:nth-child(n + 4) {\n    border-top: 1px solid var(--dsw-alias-border-l1);\n  }\n  .st-foot {\n    flex-wrap: wrap;\n  }\n  .st-foot-right {\n    margin-left: auto;\n  }\n  .st-foot-note {\n    display: none;\n  }\n  .st-chip-note {\n    display: none;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .st-skel {\n    animation: none;\n  }\n  .st-chev,\n  .st-chip,\n  .st-item,\n  .st-progress-bar {\n    transition: none;\n  }\n}\n\n.st-subagent-note {\n  margin: -4px 22px 10px;\n  font-size: 9.5px;\n  line-height: 1.6;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n/* 「最后活动早于 N 天」档位 */\n.st-presets {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 5px;\n  margin-top: 8px;\n}\n\n.st-presets-label {\n  font-size: 9.5px;\n  color: var(--dsw-alias-label-tertiary);\n  margin-right: 2px;\n}\n\n.st-preset {\n  height: 20px;\n  padding: 0 8px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: 999px;\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--dsw-alias-label-secondary);\n  font-family: inherit;\n  font-size: 10px;\n  cursor: pointer;\n}\n\n.st-preset:hover {\n  border-color: var(--dsw-alias-border-l2);\n  color: var(--dsw-alias-label-primary);\n}\n\n.st-preset--on {\n  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 55%, var(--dsw-alias-border-l1));\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, var(--dsw-alias-bg-layer-2));\n  color: var(--dsw-alias-state-business-primary);\n  font-weight: 600;\n}\n\n\n/* 整理策略档位 */\n.st-settings {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  margin: 10px 0 12px;\n  padding: 10px 12px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-md, 10px);\n  background: var(--dsw-alias-bg-layer-2);\n}\n\n.st-setting {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 5px;\n}\n\n.st-setting-label {\n  min-width: 96px;\n  font-size: 9.5px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n/* ------------------------------------------------------------------ */\n/* 侧栏「归档目录」主面板                                              */\n/* ------------------------------------------------------------------ */\n\n.sa-root {\n  box-sizing: border-box;\n  min-height: 100%;\n  padding: calc(var(--dsh-frame-top-clearance, 0px) + 26px) 32px 48px;\n  overflow: auto;\n  color: var(--dsw-alias-label-primary);\n  font-family: var(--dsw-font-family);\n  background:\n    radial-gradient(1000px 420px at 8% -10%, color-mix(in srgb, var(--dsw-alias-state-business-primary) 8%, transparent), transparent 62%),\n    var(--dsw-alias-bg-base);\n}\n\n.sa-wrap {\n  max-width: 1180px;\n  margin: 0 auto;\n}\n\n.sa-hero {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 24px;\n  margin-bottom: 16px;\n  padding: 22px 24px 20px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-panel);\n  background: var(--dsw-alias-bg-layer-1);\n  box-shadow: var(--dsw-shadow-lv1);\n}\n\n.sa-hero-copy {\n  min-width: 0;\n}\n\n.sa-eyebrow {\n  margin: 0 0 7px;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.16em;\n}\n\n.sa-title {\n  margin: 0;\n  color: var(--dsw-alias-label-primary);\n  font-size: 30px;\n  font-weight: 700;\n  line-height: 1.15;\n  letter-spacing: -0.02em;\n}\n\n.sa-sub {\n  max-width: 700px;\n  margin: 8px 0 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 1.65;\n}\n\n.sa-totals {\n  display: flex;\n  align-items: stretch;\n  gap: 8px;\n  flex: none;\n}\n\n.sa-total {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  min-width: 86px;\n  padding: 9px 13px 8px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-md, 10px);\n  background: var(--dsw-alias-bg-layer-2);\n}\n\n.sa-total b {\n  color: var(--dsw-alias-label-primary);\n  font-size: 23px;\n  line-height: 1.1;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n}\n\n.sa-total span {\n  margin-top: 3px;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 9.5px;\n  white-space: nowrap;\n}\n\n.sa-total--main b {\n  color: var(--dsw-alias-state-business-primary);\n}\n\n.sa-toolbar {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin-bottom: 12px;\n}\n\n.sa-search {\n  flex: 1 1 240px;\n  min-width: 180px;\n  height: 32px;\n  padding: 0 11px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-md, 8px);\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  font-family: inherit;\n  font-size: 12px;\n}\n\n.sa-search:focus {\n  outline: 2px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 45%, transparent);\n  outline-offset: 1px;\n}\n\n.sa-select,\n.sa-refresh {\n  height: 32px;\n  padding: 0 10px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-md, 8px);\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  font-family: inherit;\n  font-size: 11px;\n  cursor: pointer;\n}\n\n.sa-refresh:disabled {\n  opacity: 0.55;\n  cursor: default;\n}\n\n.sa-hit {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 10px;\n  font-variant-numeric: tabular-nums;\n}\n\n.sa-groups {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 12px;\n  align-items: start;\n}\n\n.sa-group {\n  min-width: 0;\n  padding: 13px 14px 8px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-panel);\n  background: var(--dsw-alias-bg-layer-1);\n  box-shadow: var(--dsw-shadow-lv1);\n}\n\n.sa-group-head {\n  display: flex;\n  align-items: baseline;\n  gap: 8px;\n  min-width: 0;\n  margin-bottom: 4px;\n}\n\n.sa-group-title {\n  margin: 0;\n  color: var(--dsw-alias-label-primary);\n  font-size: 13px;\n  font-weight: 700;\n  line-height: 1.35;\n}\n\n.sa-group-hint {\n  min-width: 0;\n  overflow: hidden;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 9.5px;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n\n.sa-group-count {\n  flex: none;\n  margin-left: auto;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 10px;\n  font-variant-numeric: tabular-nums;\n}\n\n.sa-list {\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n\n.sa-item {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 6px 0;\n  border-top: 1px solid var(--dsw-alias-border-l1);\n}\n\n.sa-item-title {\n  min-width: 0;\n  overflow-wrap: anywhere;\n  color: var(--dsw-alias-label-primary);\n  font-size: 12px;\n  font-weight: 600;\n  line-height: 1.45;\n}\n\n.sa-item-meta {\n  flex: none;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 9.5px;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n\n.sa-state {\n  margin: 18px 0;\n  padding: 22px 24px;\n  border: 1px dashed var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-panel);\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  text-align: center;\n}\n\n.sa-state--error {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  flex-wrap: wrap;\n  color: var(--dsw-alias-state-error-primary);\n}\n\n.sa-error-line {\n  margin: 0 0 10px;\n  color: var(--dsw-alias-state-error-primary);\n  font-size: 11px;\n}\n\n.sa-foot {\n  margin: 14px 0 0;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 10px;\n  line-height: 1.6;\n}\n\n@media (max-width: 1000px) {\n  .sa-hero {\n    align-items: flex-start;\n    flex-direction: column;\n  }\n  .sa-totals {\n    flex-wrap: wrap;\n  }\n  .sa-groups {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n\n@media (max-width: 640px) {\n  .sa-root {\n    padding: calc(var(--dsh-frame-top-clearance, 0px) + 16px) 16px 36px;\n  }\n  .sa-item {\n    display: block;\n  }\n  .sa-item-meta {\n    display: block;\n    margin-top: 2px;\n  }\n}\n";

    /*
     * dsh-session-tidy · 浏览器半边运行时
     *
     * 由 build.mjs 拼进 lib/client.js：运行时可访问 React 与 CSS。
     * 职责：
     *   1. conversation.input.dock —— 输入框上方常驻「整理会话」按钮 + 可整理计数；
     *   2. shell.overlay —— 帧级浮层：预览整理建议、逐组/逐条勾选、一键应用、整批撤销；
     *   3. 只调用同源 `/session-tidy-api`，不直接触碰宿主存储。
     */

    const API_BASE = '/session-tidy-api';
    const DOCK_ID = 'session-tidy';
    const OVERLAY_ID = 'session-tidy-overlay';
    const ARCHIVE_PANEL_ID = 'session-tidy-archive';
    const STYLE_ID = 'dsh-session-tidy-style';
    const PLAN_TTL_MS = 60_000;
    const APPLY_CHUNK = 6;

    const h = React.createElement;

    /* ------------------------------------------------------------------ */
    /* 文案                                                               */
    /* ------------------------------------------------------------------ */

    const TEXT = {
      chip: '整理会话',
      chipBusy: '整理中…',
      chipClean: '会话列表已整理干净',
      chipCount: '{n} 项可整理',
      chipLoading: '读取会话清单…',
      chipError: '读取失败',
      title: '会话整理',
      subtitle: '归档空白会话、清洗标题、区分重名。只改标题与归档状态，可整批撤销。',
      close: '关闭',
      loading: '正在读取本机会话清单…',
      empty: '没有需要整理的会话。',
      emptyHint: '空白会话、过长或被截断的标题、重名标题都会出现在这里。',
      sessions: '会话',
      subagentSkipped: '已跳过 {n} 个子代理会话（它们只挂在父会话下，侧栏不单独列出）',
      archivedLabel: '已归档',
      blank: '空白',
      titles: '标题',
      duplicates: '重名',
      stale: '陈旧',
      stalePresetLabel: '最后活动早于',
      keepLabel: '每个工作区保留最近',
      keepOff: '关闭',
      keepUnit: '{n} 条',
      keepOnlyCurrent: '只留当前',
      apply: '一键整理',
      applyN: '一键整理 · {n} 项',
      applyIdle: '勾选后整理',
      applying: '正在整理 {done}/{total}…',
      cancel: '取消',
      undo: '撤销上次整理',
      undoBusy: '正在撤销…',
      undoDone: '已撤销 {n} 项',
      done: '已整理 {n} 项',
      doneDetail: '改名 {renames} · 归档 {archives}',
      failed: '{n} 项失败',
      retry: '重试',
      refresh: '重新扫描',
      expand: '展开全部 {n} 项',
      collapse: '收起',
      nothingSelected: '还没有勾选任何条目',
      noUndo: '没有可撤销的整理',
      selected: '{n}/{total} 选中',
      renameArrow: '改为',
      reasonPlaceholder: '占位标题',
      reasonPreamble: '角色设定开头',
      reasonNoise: '含代码/链接',
      reasonMultiline: '含换行',
      reasonTruncated: '被截断',
      reasonTooLong: '过长',
      reasonDuplicate: '重名',
      reasonBlank: '没有提示词',
      reasonStale: '{d} 天未活动',
      workspace: '工作区',
      unknownWorkspace: '未归属工作区',
      generated: '扫描于 {time}',
      scopeNote: '不含已归档与子代理会话；5 分钟内还在活动的会话会跳过；当前打开的会话始终保留。',
      sourceNote: '数据来自本机 ~/.dsh 会话投影缓存，不联网。',
    };

    const STALE_KEY = 'dsh-session-tidy.staleDays';
    const KEEP_KEY = 'dsh-session-tidy.keepPerWorkspace';
    const STALE_FALLBACK = [1, 3, 7, 14, 30, 90];
    const KEEP_FALLBACK = [0, 1, 3, 5, 8, 12];

    function readStaleDays() {
      try {
        const value = Number(window.localStorage.getItem(STALE_KEY));
        return Number.isFinite(value) && value >= 1 && value <= 365 ? value : 7;
      } catch {
        return 7;
      }
    }

    function writeStaleDays(days) {
      try {
        window.localStorage.setItem(STALE_KEY, String(days));
      } catch {
        /* 隐私模式忽略 */
      }
    }

    function readKeep() {
      try {
        const value = Number(window.localStorage.getItem(KEEP_KEY));
        return Number.isFinite(value) && value >= 0 && value <= 100 ? value : 5;
      } catch {
        return 5;
      }
    }

    function writeKeep(value) {
      try {
        window.localStorage.setItem(KEEP_KEY, String(value));
      } catch {
        /* 隐私模式忽略 */
      }
    }

    function fill(template, vars) {
      return String(template).replace(/\{(\w+)\}/g, (_, key) => (vars && vars[key] !== undefined ? String(vars[key]) : ''));
    }

    const REASON_TEXT = {
      blank: TEXT.reasonBlank,
      duplicate: TEXT.reasonDuplicate,
      placeholder: TEXT.reasonPlaceholder,
      preamble: TEXT.reasonPreamble,
      noise: TEXT.reasonNoise,
      multiline: TEXT.reasonMultiline,
      truncated: TEXT.reasonTruncated,
      too_long: TEXT.reasonTooLong,
    };

    function reasonLabel(item) {
      if (item.reason === 'stale') return fill(TEXT.reasonStale, { d: item.staleDays || 90 });
      if (item.reason === 'blank') return TEXT.reasonBlank;
      const parts = String(item.reason || '')
        .split('+')
        .filter(Boolean)
        .map((code) => REASON_TEXT[code] || code);
      return parts.join(' · ');
    }

    /* ------------------------------------------------------------------ */
    /* 状态仓库（两个挂载点共享）                                          */
    /* ------------------------------------------------------------------ */

    const store = {
      state: {
        open: false,
        loading: false,
        refreshing: false,
        plan: null,
        currentSessionId: '',
        staleDays: readStaleDays(),
        keepPerWorkspace: readKeep(),
        error: null,
        selected: new Set(),
        applying: false,
        progress: null,
        result: null,
        undoAvailable: false,
        undoing: false,
        notice: null,
      },
      listeners: new Set(),
    };

    function emit() {
      for (const listener of store.listeners) {
        try {
          listener(store.state);
        } catch {
          /* 单个订阅失败不影响其它 */
        }
      }
    }

    function patch(next) {
      store.state = { ...store.state, ...next };
      emit();
    }

    function subscribe(listener) {
      store.listeners.add(listener);
      return () => store.listeners.delete(listener);
    }

    function useStore() {
      const [snapshot, setSnapshot] = React.useState(store.state);
      React.useEffect(() => {
        const dispose = subscribe(setSnapshot);
        setSnapshot(store.state);
        return dispose;
      }, []);
      return snapshot;
    }

    /* ------------------------------------------------------------------ */
    /* 数据请求                                                           */
    /* ------------------------------------------------------------------ */

    let planFetchedAt = 0;

    async function request(pathname, options = {}) {
      const headers = { 'x-dsh-session-tidy': '1' };
      if (options.body) headers['content-type'] = 'application/json';
      const response = await fetch(`${API_BASE}${pathname}`, {
        method: options.method || 'GET',
        headers,
        body: options.body ? JSON.stringify(options.body) : undefined,
        cache: 'no-store',
        credentials: 'same-origin',
      });
      let data = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }
      if (!response.ok || (data && data.ok === false)) {
        const message = (data && data.error) || `请求失败（HTTP ${response.status}）`;
        throw new Error(message);
      }
      return data || {};
    }

    function itemId(item) {
      return `${item.action}:${item.sessionId}`;
    }

    function defaultSelection(plan) {
      const selected = new Set();
      for (const group of plan.groups || []) {
        if (!group.defaultSelected) continue;
        for (const item of group.items || []) selected.add(itemId(item));
      }
      return selected;
    }

    async function loadPlan(options = {}) {
      const refresh = Boolean(options.refresh);
      if (!refresh && store.state.plan && Date.now() - planFetchedAt < PLAN_TTL_MS) return store.state.plan;
      if (!refresh) patch({ loading: !store.state.plan, error: null });
      else patch({ refreshing: true, error: null });
      try {
        const query = [];
        if (refresh) query.push('refresh=1');
        if (store.state.currentSessionId) query.push(`current=${encodeURIComponent(store.state.currentSessionId)}`);
        if (store.state.staleDays) query.push(`staleDays=${store.state.staleDays}`);
        if (Number(store.state.keepPerWorkspace) > 0) query.push(`keep=${store.state.keepPerWorkspace}`);
        const [plan, undo] = await Promise.all([
          request(`/plan${query.length ? `?${query.join('&')}` : ''}`),
          request('/undo').catch(() => ({ batches: [] })),
        ]);
        planFetchedAt = Date.now();
        const selection = defaultSelection(plan);
        const previous = store.state.selected;
        // 刷新后尽量保留用户的选择：新旧交集
        const kept = new Set([...selection].filter((id) => previous.size === 0 || previous.has(id)));
        patch({
          plan,
          loading: false,
          refreshing: false,
          selected: refresh && previous.size > 0 ? kept : selection,
          undoAvailable: Boolean(undo && undo.lastUndoable),
          error: null,
        });
        return plan;
      } catch (error) {
        patch({ loading: false, refreshing: false, error: error.message });
        throw error;
      }
    }

    async function loadUndo() {
      try {
        const undo = await request('/undo');
        patch({ undoAvailable: Boolean(undo.lastUndoable) });
      } catch {
        /* 账本读取失败不阻塞主流程 */
      }
    }

    function selectedGroups() {
      const plan = store.state.plan;
      if (!plan) return [];
      return (plan.groups || [])
        .map((group) => ({
          group,
          items: (group.items || []).filter((item) => store.state.selected.has(itemId(item))),
        }))
        .filter((entry) => entry.items.length > 0);
    }

    function selectedCount() {
      return selectedGroups().reduce((sum, entry) => sum + entry.items.length, 0);
    }

    function actionsOf(entries) {
      const actions = [];
      for (const entry of entries) {
        for (const item of entry.items) {
          if (item.action === 'rename') actions.push({ kind: 'rename', sessionId: item.sessionId, title: item.nextTitle });
          else actions.push({ kind: 'archive', sessionId: item.sessionId });
        }
      }
      return actions;
    }

    async function applySelected() {
      const entries = selectedGroups();
      const actions = actionsOf(entries);
      if (actions.length === 0) {
        patch({ notice: TEXT.nothingSelected });
        return;
      }

      const batchId = `tidy-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
      let done = 0;
      let renames = 0;
      let archives = 0;
      let failed = 0;
      const failures = [];

      patch({ applying: true, result: null, notice: null, progress: { done: 0, total: actions.length } });

      try {
        for (let index = 0; index < actions.length; index += APPLY_CHUNK) {
          const chunk = actions.slice(index, index + APPLY_CHUNK);
          const response = await request('/apply', { method: 'POST', body: { batchId, actions: chunk } });
          done += response.applied || 0;
          failed += response.failed || 0;
          for (const result of response.results || []) {
            if (!result.ok) {
              failures.push(result.error || '未知错误');
              continue;
            }
            if (result.kind === 'rename') renames += 1;
            else archives += 1;
          }
          patch({ progress: { done: Math.min(index + chunk.length, actions.length), total: actions.length } });
        }

        patch({
          applying: false,
          progress: null,
          result: {
            applied: done,
            failed,
            renames,
            archives,
            errors: [...new Set(failures)].slice(0, 3),
            at: Date.now(),
          },
          undoAvailable: done > 0,
        });
        planFetchedAt = 0;
        await loadPlan({ refresh: true });
      } catch (error) {
        patch({ applying: false, progress: null, error: error.message });
      }
    }

    async function undoLast() {
      if (store.state.undoing) return;
      patch({ undoing: true, notice: null });
      try {
        const response = await request('/undo', { method: 'POST', body: {} });
        patch({
          undoing: false,
          undoAvailable: false,
          result: null,
          notice: fill(TEXT.undoDone, { n: response.restored || 0 }),
        });
        planFetchedAt = 0;
        await loadPlan({ refresh: true });
      } catch (error) {
        patch({ undoing: false, error: error.message });
      }
    }

    function toggleItem(id) {
      const selected = new Set(store.state.selected);
      if (selected.has(id)) selected.delete(id);
      else selected.add(id);
      patch({ selected, notice: null });
    }

    function toggleGroup(group) {
      const ids = (group.items || []).map(itemId);
      const selected = new Set(store.state.selected);
      const all = ids.length > 0 && ids.every((id) => selected.has(id));
      for (const id of ids) {
        if (all) selected.delete(id);
        else selected.add(id);
      }
      patch({ selected, notice: null });
    }

    function setStaleDays(days) {
      if (!Number.isFinite(days) || days < 1) return;
      writeStaleDays(days);
      patch({ staleDays: days, notice: null });
      planFetchedAt = 0;
      loadPlan({ refresh: true }).catch(() => {});
    }

    function setKeep(value) {
      if (!Number.isFinite(value) || value < 0) return;
      writeKeep(value);
      patch({ keepPerWorkspace: value, notice: null });
      planFetchedAt = 0;
      loadPlan({ refresh: true }).catch(() => {});
    }

    function setOpen(open) {
      patch({ open, notice: null });
      if (open) {
        loadPlan({ refresh: !store.state.plan }).catch(() => {});
        loadUndo();
      }
    }

    /* ------------------------------------------------------------------ */
    /* 图标                                                               */
    /* ------------------------------------------------------------------ */

    function TidyGlyph(props) {
      const size = props && props.size ? props.size : 16;
      return h(
        'svg',
        {
          className: 'st-glyph',
          width: size,
          height: size,
          viewBox: '0 0 20 20',
          fill: 'none',
          'aria-hidden': 'true',
        },
        h('path', {
          d: 'M3.2 5.2h8.2M3.2 9.9h5.4M3.2 14.6h6.8',
          stroke: 'currentColor',
          strokeWidth: '1.6',
          strokeLinecap: 'round',
        }),
        h('path', {
          d: 'M13.4 8.2l1.5 1.5 3-3.2',
          stroke: 'currentColor',
          strokeWidth: '1.6',
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        }),
        h('circle', { cx: '15.1', cy: '13.6', r: '2.6', stroke: 'currentColor', strokeWidth: '1.4' }),
        h('path', { d: 'M15.1 12.3v1.4l1 .6', stroke: 'currentColor', strokeWidth: '1.3', strokeLinecap: 'round' })
      );
    }

    function Chevron(props) {
      return h(
        'svg',
        {
          className: props && props.open ? 'st-chev st-chev--open' : 'st-chev',
          width: '12',
          height: '12',
          viewBox: '0 0 12 12',
          'aria-hidden': 'true',
        },
        h('path', { d: 'M3 4.5L6 7.5l3-3', stroke: 'currentColor', strokeWidth: '1.4', 'fill-rule': 'evenodd', strokeLinecap: 'round', strokeLinejoin: 'round' })
      );
    }

    /* ------------------------------------------------------------------ */
    /* 格式化                                                             */
    /* ------------------------------------------------------------------ */

    function formatDate(ms) {
      if (!Number.isFinite(ms) || ms <= 0) return '—';
      const date = new Date(ms);
      const now = new Date();
      const sameYear = date.getFullYear() === now.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return sameYear ? `${month}-${day}` : `${String(date.getFullYear()).slice(2)}-${month}-${day}`;
    }

    function formatTime(ms) {
      if (!Number.isFinite(ms) || ms <= 0) return '—';
      const date = new Date(ms);
      return `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(
        date.getHours()
      ).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
    }

    /* ------------------------------------------------------------------ */
    /* 常驻入口（输入框上方）                                              */
    /* ------------------------------------------------------------------ */

    function DockEntry(props) {
      const state = useStore();
      const sessionId = props && typeof props.sessionId === 'string' ? props.sessionId : '';

      React.useEffect(() => {
        const changed = Boolean(sessionId) && store.state.currentSessionId !== sessionId;
        if (changed) patch({ currentSessionId: sessionId });
        loadPlan({ refresh: changed }).catch(() => {});
        // 只在挂载/切换会话时触发
        // eslint-disable-next-line react-hooks/exhaustive-deps
      }, [sessionId]);

      const plan = state.plan;
      const count = plan ? plan.totals.actionable : 0;
      let label = TEXT.chipLoading;
      if (state.applying) label = TEXT.chipBusy;
      else if (state.error && !plan) label = TEXT.chipError;
      else if (plan) label = count > 0 ? fill(TEXT.chipCount, { n: count }) : TEXT.chipClean;

      return h(
        'div',
        { className: 'st-dock' },
        h(
          'button',
          {
            type: 'button',
            className: 'st-chip' + (count > 0 ? ' st-chip--active' : ''),
            onClick: () => setOpen(!state.open),
            'aria-expanded': state.open ? 'true' : 'false',
            'aria-label': TEXT.title,
            title: plan ? TEXT.subtitle : label,
          },
          h(TidyGlyph, { size: 15 }),
          h('span', { className: 'st-chip-label' }, TEXT.chip),
          count > 0 ? h('span', { className: 'st-chip-badge' }, count > 99 ? '99+' : String(count)) : null
        ),
        h('span', { className: 'st-chip-note' }, label)
      );
    }

    /* ------------------------------------------------------------------ */
    /* 浮层                                                               */
    /* ------------------------------------------------------------------ */

    function SummaryStrip(props) {
      const plan = props.plan;
      const totals = plan.totals || {};
      const cells = [
        { key: 'sessions', label: TEXT.sessions, value: totals.sessions },
        { key: 'archived', label: TEXT.archivedLabel, value: totals.archived },
        { key: 'blank', label: TEXT.blank, value: totals.blank },
        { key: 'titles', label: TEXT.titles, value: totals.titles },
        { key: 'duplicates', label: TEXT.duplicates, value: totals.duplicates },
        { key: 'stale', label: TEXT.stale, value: totals.stale },
      ];
      return h(
        'div',
        { className: 'st-summary' },
        cells.map((cell) =>
          h(
            'div',
            { className: 'st-summary-cell', key: cell.key },
            h('span', { className: 'st-summary-value' }, String(cell.value ?? 0)),
            h('span', { className: 'st-summary-label' }, cell.label)
          )
        )
      );
    }

    function TitleChange(props) {
      const item = props.item;
      return h(
        'div',
        { className: 'st-title-change' },
        h('span', { className: 'st-title-old' }, item.title),
        h('span', { className: 'st-arrow', 'aria-hidden': 'true' }, '→'),
        h('span', { className: 'st-title-new' }, item.nextTitle)
      );
    }

    function ItemRow(props) {
      const item = props.item;
      const selected = props.selected;
      const meta = [item.workspace || TEXT.unknownWorkspace, formatDate(item.updatedAt)];
      return h(
        'label',
        { className: 'st-item' + (selected ? ' st-item--on' : '') },
        h('input', {
          type: 'checkbox',
          className: 'st-check',
          checked: selected,
          onChange: () => toggleItem(itemId(item)),
        }),
        h(
          'div',
          { className: 'st-item-body' },
          item.action === 'rename' ? h(TitleChange, { item }) : h('div', { className: 'st-item-title' }, item.title),
          h(
            'div',
            { className: 'st-item-meta' },
            h('span', { className: 'st-reason' }, reasonLabel(item)),
            meta.map((value, index) => [h('span', { className: 'st-dot', key: `d${index}` }, '·'), h('span', { key: `m${index}` }, value)])
          )
        )
      );
    }

    function PresetChip(props) {
      return h(
        'button',
        {
          type: 'button',
          className: 'st-preset' + (props.active ? ' st-preset--on' : ''),
          onClick: props.onClick,
          'aria-pressed': props.active ? 'true' : 'false',
        },
        props.label
      );
    }

    function SettingsBar(props) {
      const state = props.state;
      const plan = props.plan || {};
      // 宿主版本可能比页面旧：用本地档位做并集，刷新页面就能拿到新档位
      const stalePresets = [...new Set([...(plan.stalePresets || []), ...STALE_FALLBACK])].sort((a, b) => a - b);
      const keepPresets = [...new Set([...(plan.keepPresets || []), ...KEEP_FALLBACK])].sort((a, b) => a - b);

      return h(
        'div',
        { className: 'st-settings' },
        h(
          'div',
          { className: 'st-setting' },
          h('span', { className: 'st-setting-label' }, TEXT.keepLabel),
          keepPresets.map((value) =>
            h(PresetChip, {
              key: `keep-${value}`,
              label: value === 0 ? TEXT.keepOff : value === 1 ? TEXT.keepOnlyCurrent : fill(TEXT.keepUnit, { n: value }),
              active: Number(state.keepPerWorkspace) === value,
              onClick: () => setKeep(value),
            })
          )
        ),
        h(
          'div',
          { className: 'st-setting' },
          h('span', { className: 'st-setting-label' }, TEXT.stalePresetLabel),
          stalePresets.map((value) =>
            h(PresetChip, {
              key: `stale-${value}`,
              label: `${value} 天`,
              active: Number(state.staleDays) === value,
              onClick: () => setStaleDays(value),
            })
          )
        )
      );
    }

    function Group(props) {
      const group = props.group;
      const selected = props.selected;
      const [expanded, setExpanded] = React.useState(false);
      const items = group.items || [];
      const chosen = items.filter((item) => selected.has(itemId(item))).length;
      const all = items.length > 0 && chosen === items.length;
      const visible = expanded ? items : items.slice(0, 6);
      const groupId = `st-group-${group.id}`;

      return h(
        'section',
        { className: 'st-group' + (chosen > 0 ? ' st-group--on' : ''), 'aria-labelledby': groupId },
        h(
          'header',
          { className: 'st-group-head' },
          h('input', {
            type: 'checkbox',
            className: 'st-check',
            checked: all,
            ref: (node) => {
              if (node) node.indeterminate = chosen > 0 && !all;
            },
            onChange: () => toggleGroup(group),
            'aria-label': group.title,
          }),
          h(
            'div',
            { className: 'st-group-copy' },
            h(
              'div',
              { className: 'st-group-title', id: groupId },
              h('span', null, group.title),
              h('span', { className: 'st-group-count' }, `${chosen}/${items.length}`)
            ),
            h('p', { className: 'st-group-hint' }, group.hint)
          )
        ),
        h(
          'div',
          { className: 'st-items' },
          visible.map((item) => h(ItemRow, { key: itemId(item), item, selected: selected.has(itemId(item)) }))
        ),
        items.length > 6
          ? h(
              'button',
              { type: 'button', className: 'st-link', onClick: () => setExpanded(!expanded) },
              h(Chevron, { open: expanded }),
              expanded ? TEXT.collapse : fill(TEXT.expand, { n: items.length })
            )
          : null
      );
    }

    function Overlay() {
      const state = useStore();
      const panelRef = React.useRef(null);

      React.useEffect(() => {
        if (!state.open) return undefined;
        const onKey = (event) => {
          if (event.key === 'Escape') setOpen(false);
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
      }, [state.open]);

      if (!state.open) return null;

      const plan = state.plan;
      const count = selectedCount();
      const busy = state.applying || state.undoing;

      return h(
        'div',
        {
          className: 'st-overlay',
          role: 'presentation',
          onMouseDown: (event) => {
            if (event.target === event.currentTarget) setOpen(false);
          },
        },
        h(
          'div',
          {
            className: 'st-panel',
            role: 'dialog',
            'aria-modal': 'true',
            'aria-label': TEXT.title,
            ref: panelRef,
          },
          h(
            'header',
            { className: 'st-head' },
            h(
              'div',
              { className: 'st-head-copy' },
              h('span', { className: 'st-eyebrow' }, h(TidyGlyph, { size: 13 }), 'SESSION TIDY'),
              h('h2', { className: 'st-title' }, TEXT.title),
              h('p', { className: 'st-subtitle' }, TEXT.subtitle)
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'st-icon-btn',
                onClick: () => setOpen(false),
                'aria-label': TEXT.close,
                title: TEXT.close,
              },
              h(
                'svg',
                { width: '14', height: '14', viewBox: '0 0 14 14', 'aria-hidden': 'true' },
                h('path', {
                  d: 'M3 3l8 8M11 3l-8 8',
                  stroke: 'currentColor',
                  strokeWidth: '1.5',
                  strokeLinecap: 'round',
                })
              )
            )
          ),

          plan ? h(SummaryStrip, { plan }) : null,
          plan && plan.totals && plan.totals.subagent > 0
            ? h('p', { className: 'st-subagent-note' }, fill(TEXT.subagentSkipped, { n: plan.totals.subagent }))
            : null,

          h(
            'div',
            { className: 'st-body' },
            state.error
              ? h(
                  'div',
                  { className: 'st-banner st-banner--error', role: 'alert' },
                  h('span', null, state.error),
                  h('button', { type: 'button', className: 'st-link', onClick: () => loadPlan({ refresh: true }).catch(() => {}) }, TEXT.retry)
                )
              : null,

            state.notice ? h('div', { className: 'st-banner st-banner--info', role: 'status' }, state.notice) : null,

            state.result
              ? h(
                  'div',
                  { className: 'st-banner st-banner--ok', role: 'status' },
                  h(
                    'div',
                    { className: 'st-banner-copy' },
                    h('strong', null, fill(TEXT.done, { n: state.result.applied })),
                    h(
                      'span',
                      null,
                      fill(TEXT.doneDetail, { renames: state.result.renames, archives: state.result.archives }) +
                        (state.result.failed > 0 ? ` · ${fill(TEXT.failed, { n: state.result.failed })}` : '')
                    ),
                    state.result.errors && state.result.errors.length > 0
                      ? h('span', { className: 'st-banner-note' }, state.result.errors.join(' / '))
                      : null
                  ),
                  h(
                    'button',
                    { type: 'button', className: 'st-btn st-btn--ghost', onClick: undoLast, disabled: busy },
                    TEXT.undo
                  )
                )
              : null,

            state.loading
              ? h(
                  'div',
                  { className: 'st-loading' },
                  h('div', { className: 'st-skel' }),
                  h('div', { className: 'st-skel st-skel--short' }),
                  h('p', { className: 'st-muted' }, TEXT.loading)
                )
              : null,

            plan && !state.loading ? h(SettingsBar, { plan, state }) : null,

            plan && !state.loading
              ? plan.groups.length === 0
                ? h(
                    'div',
                    { className: 'st-empty' },
                    h('div', { className: 'st-empty-icon' }, h(TidyGlyph, { size: 22 })),
                    h('p', { className: 'st-empty-title' }, TEXT.empty),
                    h('p', { className: 'st-muted' }, TEXT.emptyHint)
                  )
                : h(
                    'div',
                    { className: 'st-groups' },
                    plan.groups.map((group) =>
                      h(Group, { key: group.id, group, selected: state.selected })
                    )
                  )
              : null,

            state.applying && state.progress
              ? h(
                  'div',
                  { className: 'st-progress' },
                  h(
                    'div',
                    { className: 'st-progress-head' },
                    h('span', null, fill(TEXT.applying, { done: state.progress.done, total: state.progress.total }))
                  ),
                  h(
                    'div',
                    { className: 'st-progress-track' },
                    h('div', {
                      className: 'st-progress-bar',
                      style: { width: `${Math.round((state.progress.done / Math.max(1, state.progress.total)) * 100)}%` },
                    })
                  )
                )
              : null
          ),

          h(
            'footer',
            { className: 'st-foot' },
            h(
              'div',
              { className: 'st-foot-left' },
              h(
                'button',
                {
                  type: 'button',
                  className: 'st-btn st-btn--ghost',
                  onClick: undoLast,
                  disabled: busy || !state.undoAvailable,
                  title: state.undoAvailable ? TEXT.undo : TEXT.noUndo,
                },
                state.undoing ? TEXT.undoBusy : TEXT.undo
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'st-btn st-btn--ghost',
                  onClick: () => {
                    planFetchedAt = 0;
                    loadPlan({ refresh: true }).catch(() => {});
                  },
                  disabled: busy || state.refreshing,
                },
                state.refreshing ? TEXT.loading : TEXT.refresh
              )
            ),
            h(
              'div',
              { className: 'st-foot-right' },
              h('span', { className: 'st-foot-note' }, plan ? fill(TEXT.generated, { time: formatTime(plan.generatedAt) }) : ''),
              h('button', { type: 'button', className: 'st-btn', onClick: () => setOpen(false), disabled: busy }, TEXT.cancel),
              h(
                'button',
                {
                  type: 'button',
                  className: 'st-btn st-btn--primary',
                  onClick: applySelected,
                  disabled: busy || count === 0,
                },
                count > 0 ? fill(TEXT.applyN, { n: count }) : TEXT.applyIdle
              )
            )
          ),
          h(
            'p',
            { className: 'st-foot-hint' },
            `${TEXT.scopeNote} ${TEXT.sourceNote}`
          )
        )
      );
    }

    /* ------------------------------------------------------------------ */
    /* 侧栏「归档目录」：按内容分类显示已归档对话的名称                    */
    /* ------------------------------------------------------------------ */

    function ArchiveIcon(props) {
      const size = (props && props.size) || 18;
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.6,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        h('rect', { x: 3.5, y: 4, width: 17, height: 5, rx: 1.6 }),
        h('path', { d: 'M5 9v9.2A1.8 1.8 0 0 0 6.8 20h10.4a1.8 1.8 0 0 0 1.8-1.8V9' }),
        h('path', { d: 'M9.5 13.2h5' })
      );
    }

    function ArchivePanel(props) {
      const workspaces = props && props.workspaces;
      const [phase, setPhase] = React.useState('loading');
      const [data, setData] = React.useState(null);
      const [error, setError] = React.useState(null);
      const [query, setQuery] = React.useState('');
      const [filter, setFilter] = React.useState('all');
      const [token, setToken] = React.useState(0);

      React.useEffect(() => {
        let alive = true;
        setPhase('loading');
        setError(null);
        request('/archive-catalog')
          .then((value) => {
            if (!alive) return;
            setData(value);
            setPhase('ready');
          })
          .catch((err) => {
            if (!alive) return;
            setError(err instanceof Error ? err.message : String(err));
            setPhase('error');
          });
        return () => {
          alive = false;
        };
      }, [token]);

      React.useEffect(() => {
        const refresh = () => setToken((value) => value + 1);
        window.addEventListener('focus', refresh);
        return () => window.removeEventListener('focus', refresh);
      }, []);

      React.useEffect(() => {
        const list = workspaces && workspaces.list;
        if (!list || typeof list.subscribe !== 'function' || typeof list.getSnapshot !== 'function') return undefined;
        const signature = () => {
          const snapshot = list.getSnapshot();
          return Array.isArray(snapshot && snapshot.archivedSessionIds)
            ? snapshot.archivedSessionIds.join('|')
            : '';
        };
        let previous = signature();
        return list.subscribe(() => {
          const next = signature();
          if (next === previous) return;
          previous = next;
          setToken((value) => value + 1);
        });
      }, [workspaces]);

      const totals = (data && data.totals) || { archived: 0, classified: 0, empty: 0 };
      const categories = (data && Array.isArray(data.categories) && data.categories) || [];
      const needle = query.trim().toLowerCase();
      const visible = categories
        .filter((category) => filter === 'all' || category.label === filter)
        .map((category) => ({
          ...category,
          visibleItems: (category.items || []).filter(
            (item) =>
              !needle ||
              String(item.title || '').toLowerCase().includes(needle) ||
              String(item.sessionId || '').toLowerCase().includes(needle)
          ),
        }))
        .filter((category) => category.visibleItems.length > 0);
      const visibleCount = visible.reduce((sum, category) => sum + category.visibleItems.length, 0);

      const header = h(
        'header',
        { className: 'sa-hero' },
        h(
          'div',
          { className: 'sa-hero-copy' },
          h('p', { className: 'sa-eyebrow' }, 'DSH-SESSION-TIDY / ARCHIVE'),
          h('h1', { className: 'sa-title' }, '归档目录'),
          h(
            'p',
            { className: 'sa-sub' },
            '按内容分类显示已归档对话的名称。归档只是隐藏会话，不会删除；空会话继续留在 ~/.dsh/sessions。'
          )
        ),
        h(
          'div',
          { className: 'sa-totals' },
          h('div', { className: 'sa-total' }, h('b', null, String(totals.archived)), h('span', null, '条归档')),
          h('div', { className: 'sa-total sa-total--main' }, h('b', null, String(totals.classified)), h('span', null, '条已分类')),
          h('div', { className: 'sa-total' }, h('b', null, String(totals.empty)), h('span', null, '条空会话未分类'))
        )
      );

      const toolbar = h(
        'div',
        { className: 'sa-toolbar' },
        h('input', {
          type: 'search',
          className: 'sa-search',
          placeholder: '搜索对话名称或 session ID…',
          value: query,
          onChange: (event) => setQuery(event.target.value),
          'aria-label': '搜索归档会话',
        }),
        h(
          'select',
          {
            className: 'sa-select',
            value: filter,
            onChange: (event) => setFilter(event.target.value),
            'aria-label': '按分类筛选',
          },
          h('option', { value: 'all' }, `全部分类（${totals.classified}）`),
          ...categories.map((category) =>
            h('option', { key: category.label, value: category.label }, `${category.label}（${category.count}）`)
          )
        ),
        h(
          'button',
          { type: 'button', className: 'sa-refresh', onClick: () => setToken((value) => value + 1), disabled: phase === 'loading' },
          phase === 'loading' ? '刷新中…' : '刷新'
        ),
        h('span', { className: 'sa-hit' }, needle || filter !== 'all' ? `${visibleCount} / ${totals.classified} 条` : '')
      );

      let body;
      if (!data && phase === 'loading') {
        body = h('p', { className: 'sa-state' }, '正在读取归档目录…');
      } else if (!data) {
        body = h(
          'div',
          { className: 'sa-state sa-state--error' },
          h('strong', null, '归档目录读取失败'),
          h('span', null, error || '未知错误'),
          h('button', { type: 'button', className: 'sa-refresh', onClick: () => setToken((value) => value + 1) }, '重试')
        );
      } else if (visible.length === 0) {
        body = h('p', { className: 'sa-state' }, '没有匹配的已分类对话。');
      } else {
        body = h(
          'div',
          { className: 'sa-groups' },
          visible.map((category) =>
            h(
              'section',
              { className: 'sa-group', key: category.label },
              h(
                'div',
                { className: 'sa-group-head' },
                h('h2', { className: 'sa-group-title' }, category.label),
                h('span', { className: 'sa-group-hint' }, category.hint || ''),
                h('span', { className: 'sa-group-count' }, `${category.visibleItems.length} 条`)
              ),
              h(
                'ul',
                { className: 'sa-list' },
                category.visibleItems.map((item) =>
                  h(
                    'li',
                    { className: 'sa-item', key: item.sessionId },
                    h('span', { className: 'sa-item-title' }, item.title || '（无标题）'),
                    h(
                      'span',
                      { className: 'sa-item-meta' },
                      `${formatDate(item.lastPromptAt || item.createdAt)} · ${String(item.sessionId).slice(0, 8)}`
                    )
                  )
                )
              )
            )
          )
        );
      }

      return h(
        'div',
        { className: 'sa-root' },
        h(
          'div',
          { className: 'sa-wrap' },
          header,
          data ? toolbar : null,
          error && data ? h('p', { className: 'sa-error-line' }, `刷新失败：${error}`) : null,
          body,
          h(
            'p',
            { className: 'sa-foot' },
            '自动分类：在 DSH 点会话「归档」或使用「会话整理」后，按标题 + 首句初分；分类不确定会落到「其他」。'
          )
        )
      );
    }

    /* ------------------------------------------------------------------ */
    /* 插件入口                                                           */
    /* ------------------------------------------------------------------ */

    const inject = ['slots'];

    function injectStyles() {
      if (typeof document === 'undefined') return () => {};
      if (document.getElementById(STYLE_ID)) return () => {};
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.setAttribute('data-dsh-session-tidy-style', '');
      style.textContent = CSS;
      document.head.appendChild(style);
      return () => {
        if (style.isConnected) style.remove();
      };
    }

    function apply(ctx) {
      const removeStyles = injectStyles();
      const workspaces = typeof ctx.get === 'function' ? ctx.get('workspaces') : undefined;
      ctx.effect(() => () => removeStyles(), 'session-tidy: styles');

      ctx.slots.inject('conversation.input.dock', () =>
        ctx.slots.register({ name: 'conversation.input.dock', id: DOCK_ID, order: 20 }, DockEntry)
      );

      ctx.slots.inject('shell.overlay', () =>
        ctx.slots.register({ name: 'shell.overlay', id: OVERLAY_ID, order: 40 }, Overlay)
      );

      ctx.slots.inject('sidebar.panellist', () =>
        ctx.slots.register(
          { name: 'sidebar.panellist', id: ARCHIVE_PANEL_ID, order: 6, label: () => '归档目录' },
          ArchiveIcon
        )
      );

      ctx.slots.inject('main', () =>
        ctx.slots.register({ name: 'main', key: ARCHIVE_PANEL_ID }, () =>
          h(ArchivePanel, { workspaces })
        )
      );

      ctx.effect(() => {
        window.__DSH_SESSION_TIDY__ = {
          dockId: DOCK_ID,
          overlayId: OVERLAY_ID,
          archivePanelId: ARCHIVE_PANEL_ID,
          apiBase: API_BASE,
          components: { DockEntry, Overlay, ArchivePanel, ArchiveIcon },
          open: () => setOpen(true),
          close: () => setOpen(false),
          openArchive: () => {
            const layout = typeof ctx.get === 'function' ? ctx.get('layout') : undefined;
            if (layout && typeof layout.selectPanel === 'function') layout.selectPanel(ARCHIVE_PANEL_ID);
          },
          plan: () => (store.state.plan ? store.state.plan : loadPlan({ refresh: true })),
        };
        return () => {
          delete window.__DSH_SESSION_TIDY__;
        };
      }, 'session-tidy: automation hook');
    }

    exports.apply = apply;
    exports.inject = inject;

    return module.exports;
  },
});
