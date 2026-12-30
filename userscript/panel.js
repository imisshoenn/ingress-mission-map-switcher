const settings = globalThis.missionBasemapSettings;
delete globalThis.missionBasemapSettings;

const storageKey = "missionBasemap";
const eventPrefix = "ingress-mission-userscript:";

function startMapRuntime() {
  if (window.angular || (typeof unsafeWindow !== "undefined" && unsafeWindow === window)) {
    installMapRuntime();
    return;
  }
  const code = `(${installMapRuntime.toString()})();`;
  // Greasemonkey exposes the page global through unsafeWindow. Pass only the static map runtime.
  const page = typeof unsafeWindow === "undefined" ? window.wrappedJSObject : unsafeWindow;
  try {
    if (typeof page?.eval === "function" && page !== window) {
      page.eval(code);
      return;
    }
  } catch {
    // The page may allow inline script elements but restrict eval.
  }
  const runtime = document.createElement("script");
  runtime.textContent = code;
  (document.head ?? document.documentElement).append(runtime);
  runtime.remove();
}
startMapRuntime();

const host = document.createElement("div");
const root = host.attachShadow({ mode: "open" });
root.innerHTML = `
  <style>
    :host {
      all: initial;
      position: fixed;
      right: max(16px, env(safe-area-inset-right));
      bottom: max(16px, env(safe-area-inset-bottom));
      z-index: 10000;
    }
    ${panelStyles}
    summary {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: var(--ds-hit-min);
      padding: 0 16px;
      list-style: none;
      color: var(--on-tonal);
      background: var(--tonal);
      box-shadow: var(--ds-shadow-tool);
      font: var(--ds-action);
      border-radius: var(--ds-radius-pill);
    }
    summary::-webkit-details-marker { display: none; }
    summary::after {
      content: "";
      width: 8px;
      height: 8px;
      border: solid currentColor;
      border-width: 2px 2px 0 0;
      transform: translateY(2px) rotate(-45deg);
    }
    [open] summary::after { transform: translateY(-2px) rotate(135deg); }
    .panel {
      position: absolute;
      bottom: calc(100% + var(--ds-space-8));
      right: 0;
      width: min(360px, calc(100vw - 32px - env(safe-area-inset-right)));
      max-height: calc(100dvh - 96px - env(safe-area-inset-bottom));
      border: 8px solid transparent;
      border-block-width: 12px;
      padding: 4px 8px;
      border-radius: var(--ds-radius-overlay);
      box-shadow: var(--ds-shadow-overlay);
      overflow: auto;
      overscroll-behavior: contain;
      scrollbar-width: thin;
      scrollbar-color: var(--muted) transparent;
    }
    @media (max-width: 360px) {
      [data-source] svg { width: 48px; }
      [data-source] { font: var(--ds-action); }
    }
  </style>
  <details>
    <summary>Mission maps</summary>
    ${panelMarkup}
  </details>`;
document.documentElement.append(host);
const menu = root.querySelector("details");

function apply(config) {
  document.dispatchEvent(new CustomEvent(eventPrefix + "config", { detail: JSON.stringify(config) }));
}

function readView(config) {
  if (config) apply(config);
  let view = null;
  function receive(event) {
    try {
      view = JSON.parse(event.detail);
    } catch {
      // Ignore an invalid response from the page.
    }
  }
  document.addEventListener(eventPrefix + "status", receive, { once: true });
  document.dispatchEvent(new Event(eventPrefix + "request-status"));
  document.removeEventListener(eventPrefix + "status", receive);
  return view;
}

const refresh = mountSwitcher(root, settings, {
  version: scriptVersion,
  async load() {
    const stored = JSON.parse(await GM.getValue(storageKey, "{}"));
    apply(settings.normalize(stored));
    return stored;
  },
  save: next => GM.setValue(storageKey, JSON.stringify(next)),
  readView,
});

menu.addEventListener("toggle", () => {
  if (menu.open) refresh();
});
root.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});
document.addEventListener("pointerdown", event => {
  if (menu.open && !event.composedPath().includes(host)) menu.open = false;
}, true);
