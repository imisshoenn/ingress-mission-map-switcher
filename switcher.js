// Shared by the extension popup and the userscript's shadow root.
function mountSwitcher(root, settings, adapter) {
  const { normalize, sources } = settings;
  const buttons = [...root.querySelectorAll("[data-source]")];
  const offset = root.querySelector("#fix-google-offset");
  const status = root.querySelector("#status");
  const link = root.querySelector("#amap");
  root.querySelector("#version").textContent = `v${adapter.version}`;
  let config = normalize();
  let busy = false;

  function setBusy(value) {
    busy = value;
    for (const control of [...buttons, offset]) control.disabled = value;
  }

  function render(view) {
    const source = Object.hasOwn(sources, view?.source) ? view.source : config.source;
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.source === source));
    }
    offset.checked = config.fixGoogleOffset;
    offset.closest("label").hidden = source !== "google";
    status.textContent = !view ? "Open a mission map to use this basemap."
      : view.tileError ? "Tiles failed to load. Try another map."
      : `Showing ${sources[source]}${view.offsetFixed ? " with offset correction" : ""}`;
    if (!link) return;
    const { lat, lng } = view?.center ?? {};
    link.hidden = !Number.isFinite(lat) || !Number.isFinite(lng);
    if (link.hidden) return;
    const url = new URL("https://uri.amap.com/marker");
    url.search = new URLSearchParams({
      position: `${lng.toFixed(6)},${lat.toFixed(6)}`,
      name: "Mission map center", coordinate: "wgs84",
      src: "ingress-mission-map-switcher", callnative: "0",
    });
    link.href = url;
  }

  async function save(next) {
    if (busy) return;
    const focused = root.querySelector(":focus-visible");
    setBusy(true);
    try {
      await adapter.save(next);
      config = next;
      render(await adapter.readView(next));
    } catch {
      offset.checked = config.fixGoogleOffset;
      status.textContent = "Could not save your settings. Try again.";
    } finally {
      setBusy(false);
      if (focused && !root.querySelector(":focus")) focused.focus({ preventScroll: true });
    }
  }

  for (const button of buttons) {
    button.addEventListener("click", () => save({ ...config, source: button.dataset.source }));
  }
  offset.addEventListener("change", () => save({ ...config, fixGoogleOffset: offset.checked }));

  async function start() {
    setBusy(true);
    try {
      config = normalize(await adapter.load());
      render(await adapter.readView());
    } catch {
      render(null);
      status.textContent = "Could not load your settings.";
    } finally {
      setBusy(false);
    }
  }

  void start();
  return async () => {
    if (!busy) render(await adapter.readView());
  };
}
