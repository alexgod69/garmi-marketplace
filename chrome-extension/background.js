// Background service worker — intercepts network requests, relays messages to devtools panel

const requestLog = [];
const MAX_LOG = 200;

// Track all fetch/XHR to localhost
chrome.webRequest.onBeforeRequest.addListener(
  (details) => {
    if (!details.url.includes('localhost')) return;
    const entry = {
      id: details.requestId,
      url: details.url,
      method: details.method,
      type: details.type,
      timestamp: Date.now(),
      status: 'pending',
      duration: null,
      responseSize: null,
      initiator: details.initiator,
    };
    requestLog.unshift(entry);
    if (requestLog.length > MAX_LOG) requestLog.pop();
    broadcast({ type: 'REQUEST_START', entry });
  },
  { urls: ['http://localhost/*'] },
  ['requestBody']
);

chrome.webRequest.onCompleted.addListener(
  (details) => {
    const entry = requestLog.find((r) => r.id === details.requestId);
    if (entry) {
      entry.status = details.statusCode;
      entry.duration = Date.now() - entry.timestamp;
      entry.responseSize = details.responseHeaders?.find(h => h.name.toLowerCase() === 'content-length')?.value;
      broadcast({ type: 'REQUEST_DONE', entry });
    }
  },
  { urls: ['http://localhost/*'] },
  ['responseHeaders']
);

chrome.webRequest.onErrorOccurred.addListener(
  (details) => {
    const entry = requestLog.find((r) => r.id === details.requestId);
    if (entry) {
      entry.status = 'error';
      entry.error = details.error;
      broadcast({ type: 'REQUEST_ERROR', entry });
    }
  },
  { urls: ['http://localhost/*'] }
);

// Relay messages from content script → devtools panel
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === 'GET_REQUESTS') {
    sendResponse({ requests: requestLog.slice(0, 50) });
    return true;
  }
  if (msg.type === 'CLEAR_REQUESTS') {
    requestLog.length = 0;
    broadcast({ type: 'REQUESTS_CLEARED' });
    return true;
  }
  // Forward state snapshots from content script to panel
  if (msg.type === 'STATE_SNAPSHOT' || msg.type === 'PERF_ENTRY' || msg.type === 'CONSOLE_ERROR') {
    broadcast(msg);
    return true;
  }
});

// Broadcast to all devtools panel connections
const connections = new Set();
chrome.runtime.onConnect.addListener((port) => {
  if (port.name !== 'garmi-devtools') return;
  connections.add(port);
  port.onDisconnect.addListener(() => connections.delete(port));
  // Send current log on connect
  port.postMessage({ type: 'INIT', requests: requestLog.slice(0, 50) });
});

function broadcast(msg) {
  connections.forEach((port) => {
    try { port.postMessage(msg); } catch (_) { connections.delete(port); }
  });
}
