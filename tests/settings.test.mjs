import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const context = {};
runInNewContext(readFileSync(new URL("../settings.js", import.meta.url), "utf8"), context);
const { normalize, sources } = context.missionBasemapSettings;
const plain = value => JSON.parse(JSON.stringify(value));

test("missing settings select Google Maps with the offset fix on", () => {
  assert.deepEqual(plain(normalize()), { source: "google", fixGoogleOffset: true });
});

test("sources removed in 1.3.0 fall back to Google Maps", () => {
  for (const source of ["baidu", "custom"]) {
    assert.equal(normalize({ source, custom: { template: "https://t.example/{z}/{x}/{y}.png" } }).source, "google");
    assert.equal(Object.hasOwn(sources, source), false);
  }
});

test("the offset fix stays off once switched off", () => {
  assert.deepEqual(plain(normalize({ source: "gaode", fixGoogleOffset: false })), { source: "gaode", fixGoogleOffset: false });
});

test("saved SDK selections now use Amap Roads without changing offset preferences", () => {
  assert.deepEqual(plain(normalize({ source: "amap", fixGoogleOffset: false })), {
    source: "gaode", fixGoogleOffset: false,
  });
  assert.deepEqual(Object.keys(sources), ["google", "osm", "gaode"]);
});

test("an update preserves existing Amap credentials without activating the SDK", async () => {
  let update;
  const stored = {
    basemap: { source: "amap" },
    previewProviderCredentials: { amap: { key: "saved" }, baidu: { key: "old" } },
  };
  runInNewContext(readFileSync(new URL("../provider-access.js", import.meta.url), "utf8"), {
    missionBasemapSettings: context.missionBasemapSettings,
    importScripts() {},
    chrome: {
      runtime: { onInstalled: { addListener(listener) { update = listener; } } },
      storage: { local: { get: async () => stored, set: async patch => Object.assign(stored, patch) } },
    },
  });
  await update({ reason: "update" });
  assert.equal(stored.basemap.source, "gaode");
  assert.deepEqual(plain(stored.previewProviderCredentials), { amap: { key: "saved" } });
});
