globalThis.missionBasemapSettings = (() => {
  const key = "basemap";
  const credentialsKey = "previewProviderCredentials";
  const events = {
    config: "ingress-mission-basemap:config",
    status: "ingress-mission-basemap:status",
    requestStatus: "ingress-mission-basemap:request-status",
  };
  const sources = {
    google: "Google Maps",
    osm: "OpenStreetMap",
    gaode: "Amap Roads",
  };

  // Settings saved by earlier versions may name a source that no longer exists.
  function normalize(data) {
    const saved = data?.source === "amap" ? "gaode" : data?.source;
    const source = Object.hasOwn(sources, saved) ? saved : "google";
    return { source, fixGoogleOffset: data?.fixGoogleOffset !== false };
  }

  return { key, credentialsKey, events, sources, normalize };
})();
