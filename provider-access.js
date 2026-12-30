importScripts("settings.js");

const settings = globalThis.missionBasemapSettings;

// Baidu and custom tiles were removed in 1.3.0: drop what earlier versions stored for them.
chrome.runtime.onInstalled.addListener(async ({ reason }) => {
  if (reason !== "update") return;
  const stored = await chrome.storage.local.get([settings.key, settings.credentialsKey]);
  const updates = {};
  if (stored[settings.key]) updates[settings.key] = settings.normalize(stored[settings.key]);
  const legacy = stored[settings.credentialsKey];
  if (legacy && Object.hasOwn(legacy, "baidu")) {
    const { baidu, ...remaining } = legacy;
    updates[settings.credentialsKey] = remaining;
  }
  if (Object.keys(updates).length) await chrome.storage.local.set(updates);
});
