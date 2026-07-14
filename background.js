// Hokus background service worker.
// Handles the global keyboard shortcut and keeps the toolbar badge in sync.

function updateBadge(enabled) {
  chrome.action.setBadgeText({ text: enabled ? "" : "OFF" });
  chrome.action.setBadgeBackgroundColor({ color: "#6b7280" });
}

function refreshBadge() {
  chrome.storage.sync.get({ extensionEnabled: true }, (result) => {
    updateBadge(result.extensionEnabled !== false);
  });
}

chrome.commands.onCommand.addListener((command) => {
  if (command !== "toggle-hokus") return;
  chrome.storage.sync.get({ extensionEnabled: true }, (result) => {
    chrome.storage.sync.set({ extensionEnabled: result.extensionEnabled === false });
  });
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "sync" && changes.extensionEnabled) {
    updateBadge(changes.extensionEnabled.newValue !== false);
  }
});

chrome.runtime.onInstalled.addListener(refreshBadge);
chrome.runtime.onStartup.addListener(refreshBadge);
