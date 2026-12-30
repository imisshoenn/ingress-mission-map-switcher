(() => {
  const key = "basemap";
  const events = {
    config: "ingress-mission-basemap:config",
    status: "ingress-mission-basemap:status",
    requestStatus: "ingress-mission-basemap:request-status",
  };

  function apply(config) {
    // Strings pass between the isolated extension and page worlds.
    const { source, fixGoogleOffset } = config ?? {};
    document.dispatchEvent(new CustomEvent(events.config, { detail: JSON.stringify({ source, fixGoogleOffset }) }));
  }

  let receivedUpdate = false;
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local") return;
    if (changes[key]) {
      receivedUpdate = true;
      apply(changes[key].newValue);
    }
  });

  function requestStatus() {
    let status = null;
    function receive(event) {
      try {
        status = JSON.parse(event.detail);
      } catch {
        // The page did not provide a usable response.
      }
    }
    document.addEventListener(events.status, receive, { once: true });
    document.dispatchEvent(new Event(events.requestStatus));
    document.removeEventListener(events.status, receive);
    return status;
  }

  chrome.runtime.onMessage.addListener((message, sender, respond) => {
    if (sender.id !== chrome.runtime.id) return;
    if (message.type === "status" || message.type === "apply-basemap") {
      if (message.type === "apply-basemap") apply(message.config);
      respond(requestStatus());
    }
  });

  chrome.storage.local.get(key).then(settings => {
    if (!receivedUpdate) apply(settings[key]);
  });
})();
