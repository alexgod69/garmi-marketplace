// Content script — injected into GarmiBazaar pages
// Reads Zustand state from localStorage and observes performance

(function () {
  'use strict';

  // ── Zustand state polling ───────────────────────────────────────────────────
  function readState() {
    try {
      const cart = JSON.parse(localStorage.getItem('garmi-cart') || '{}');
      const auth = JSON.parse(localStorage.getItem('garmi-auth') || '{}');
      return {
        cart: cart.state ?? {},
        auth: { user: auth.state?.user ?? null, vendor: auth.state?.vendor ?? null },
      };
    } catch {
      return null;
    }
  }

  let lastState = null;
  function pollState() {
    const state = readState();
    if (state && JSON.stringify(state) !== JSON.stringify(lastState)) {
      lastState = state;
      chrome.runtime.sendMessage({ type: 'STATE_SNAPSHOT', state, timestamp: Date.now() });
    }
  }
  setInterval(pollState, 800);

  // ── Performance observer ────────────────────────────────────────────────────
  if ('PerformanceObserver' in window) {
    const observer = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        if (entry.entryType === 'navigation' || entry.entryType === 'resource') {
          chrome.runtime.sendMessage({
            type: 'PERF_ENTRY',
            entry: {
              name: entry.name,
              type: entry.entryType,
              duration: Math.round(entry.duration),
              startTime: Math.round(entry.startTime),
              transferSize: entry.transferSize,
            },
          });
        }
      });
    });
    observer.observe({ entryTypes: ['navigation', 'resource'] });
  }

  // ── Console error capture ───────────────────────────────────────────────────
  const originalError = console.error.bind(console);
  console.error = (...args) => {
    originalError(...args);
    chrome.runtime.sendMessage({
      type: 'CONSOLE_ERROR',
      message: args.map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '),
      timestamp: Date.now(),
      url: location.href,
    });
  };

  // ── Fetch interceptor ───────────────────────────────────────────────────────
  const originalFetch = window.fetch;
  window.fetch = async function (...args) {
    const url = typeof args[0] === 'string' ? args[0] : args[0]?.url ?? '';
    const method = (args[1]?.method ?? 'GET').toUpperCase();
    const start = performance.now();
    try {
      const response = await originalFetch(...args);
      const duration = Math.round(performance.now() - start);
      chrome.runtime.sendMessage({
        type: 'FETCH_DONE',
        url, method,
        status: response.status,
        ok: response.ok,
        duration,
        timestamp: Date.now(),
      });
      return response;
    } catch (err) {
      chrome.runtime.sendMessage({
        type: 'FETCH_ERROR',
        url, method,
        error: String(err),
        duration: Math.round(performance.now() - start),
        timestamp: Date.now(),
      });
      throw err;
    }
  };
})();
