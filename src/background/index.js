/**
 * @file background.js
 * Service worker for the Accesso extension using declarativeNetRequest.
 */

// If you're using the webextension-polyfill library:
let allowedMethods = ["GET", "POST", "PUT", "DELETE", "OPTIONS"];

async function getEnabled() {
  const rules = await chrome.declarativeNetRequest.getDynamicRules();
  return rules.some((rule) => rule.id === 1);
}

async function loadMethods() {
  const result = await chrome.storage.local.get("allowedMethods");
  allowedMethods = Array.isArray(result.allowedMethods) ? result.allowedMethods : ["GET", "POST", "PUT", "DELETE", "OPTIONS"];
}



/**
 * Builds a single dynamic rule for declarativeNetRequest,
 * setting the CORS-related response headers.
 * @returns {chrome.declarativeNetRequest.Rule}
 */
function getCORSRule() {
  return {
    // A unique rule ID (choose any number, up to ~2^31)
    id: 1,
    // Priority (higher => applied before other similar rules)
    priority: 1,
    action: {
      type: "modifyHeaders",
      responseHeaders: [
        {
          header: "Access-Control-Allow-Origin",
          operation: "set",
          value: "*"
        },
        {
          header: "Access-Control-Allow-Methods",
          operation: "set",
          value: allowedMethods.join(", ")
        },
        {
          header: "Access-Control-Allow-Headers",
          operation: "set",
          value: "Content-Type, Authorization, X-Requested-With"
        }
      ]
    },
    condition: {
      // If you want this to apply to ALL URLs, leave urlFilter empty or set to "*"
      urlFilter: "*",
      // Specifies which resource types the rule should affect
      resourceTypes: [
        "main_frame",
        "sub_frame",
        "xmlhttprequest",
        // "fetch",
        "script",
        "stylesheet",
        "image",
        "object",
        "ping",
        "csp_report",
        "font",
        "media",
        "websocket",
        "webtransport",
        "webbundle",
        "other"
      ]
    }
  };
}

async function setEnabled(enabled) {
  await loadMethods();
  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: [1],
    addRules: enabled ? [getCORSRule()] : [],
  });
  return enabled;
}

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.allowedMethods) {
    getEnabled().then((enabled) => enabled && setEnabled(true)).catch(console.error);
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action !== "ACCESSO_GET_STATE" && message.action !== "ACCESSO_SET_STATE") return false;
  const operation = message.action === "ACCESSO_GET_STATE" ? getEnabled() : setEnabled(Boolean(message.enabled));
  operation.then((enabled) => sendResponse({ enabled })).catch((error) => sendResponse({ error: error.message }));
  return true;
});
