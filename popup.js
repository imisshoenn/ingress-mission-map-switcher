(() => {
  const settings = globalThis.missionBasemapSettings;
  let tabId;
  mountSwitcher(document, settings, {
    version: chrome.runtime.getManifest().version,
    async load() {
      const [stored, tabs] = await Promise.all([
        chrome.storage.local.get(settings.key),
        chrome.tabs.query({ active: true, currentWindow: true }),
      ]);
      tabId = tabs[0]?.id;
      return stored[settings.key];
    },
    save: config => chrome.storage.local.set({ [settings.key]: config }),
    async readView(config) {
      if (tabId == null) return null;
      try {
        return await chrome.tabs.sendMessage(tabId, config
          ? { type: "apply-basemap", config } : { type: "status" });
      } catch {
        return null;
      }
    },
  });
})();
