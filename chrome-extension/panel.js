// DevTools panel logic — connects to background via long-lived port

const port = chrome.runtime.connect({ name: 'garmi-devtools' });

// ── State ────────────────────────────────────────────────────────────────────
const requests = [];
const perfEntries = [];
const errors = [];
let reqCounter = 0;

// ── Tab switching ────────────────────────────────────────────────────────────
document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
    document.querySelectorAll('.panel').forEach((p) => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(`panel-${tab.dataset.tab}`).classList.add('active');
  });
});

document.getElementById('clearBtn').addEventListener('click', () => {
  requests.length = 0;
  perfEntries.length = 0;
  errors.length = 0;
  reqCounter = 0;
  renderNetwork();
  renderPerf();
  renderErrors();
  chrome.runtime.sendMessage({ type: 'CLEAR_REQUESTS' });
});

// ── Message handling ─────────────────────────────────────────────────────────
port.onMessage.addListener((msg) => {
  switch (msg.type) {
    case 'INIT':
      msg.requests.forEach((r) => { requests.unshift(r); });
      renderNetwork();
      break;
    case 'REQUEST_START':
    case 'REQUEST_DONE':
    case 'REQUEST_ERROR':
    case 'FETCH_DONE':
    case 'FETCH_ERROR': {
      const existing = requests.find((r) => r.id === msg.entry?.id);
      if (existing) {
        Object.assign(existing, msg.entry);
      } else if (msg.entry) {
        requests.unshift(msg.entry);
        if (requests.length > 200) requests.pop();
      } else if (msg.type === 'FETCH_DONE' || msg.type === 'FETCH_ERROR') {
        requests.unshift({ id: Date.now(), ...msg, status: msg.status ?? msg.error });
      }
      renderNetwork();
      break;
    }
    case 'STATE_SNAPSHOT':
      renderState(msg.state);
      break;
    case 'PERF_ENTRY':
      perfEntries.unshift(msg.entry);
      if (perfEntries.length > 200) perfEntries.pop();
      renderPerf();
      break;
    case 'CONSOLE_ERROR':
      errors.unshift(msg);
      renderErrors();
      break;
    case 'REQUESTS_CLEARED':
      requests.length = 0;
      renderNetwork();
      break;
  }
});

// ── Renderers ────────────────────────────────────────────────────────────────

function renderNetwork() {
  const body = document.getElementById('netBody');
  if (requests.length === 0) {
    body.innerHTML = `<div class="empty">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 17H7A5 5 0 0 1 7 7h2"/><path d="M15 7h2a5 5 0 1 1 0 10h-2"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
      <p>No network requests captured yet</p></div>`;
    return;
  }
  body.innerHTML = requests.map((r, i) => {
    const url = (r.url ?? '').replace('http://localhost:3000', '');
    const method = r.method ?? 'GET';
    const status = r.status ?? r.statusCode ?? 'pending';
    const statusClass = status === 'pending' ? 'status-pend' : (String(status).startsWith('2') ? 'status-ok' : 'status-err');
    const dur = r.duration ? `${r.duration}ms` : '—';
    const size = r.responseSize ? `${Math.round(r.responseSize / 1024 * 10) / 10}kb` : '—';
    return `<div class="net-row">
      <span style="color:#475569">${requests.length - i}</span>
      <span class="url" title="${r.url ?? ''}">${url || r.url}</span>
      <span class="method">${method}</span>
      <span class="${statusClass}">${status}</span>
      <span class="dur">${dur}</span>
      <span style="color:#64748b">${size}</span>
    </div>`;
  }).join('');
}

function renderState(state) {
  if (!state) return;
  const cartEl = document.getElementById('cartState');
  const authEl = document.getElementById('authState');
  if (cartEl) cartEl.innerHTML = syntaxHighlight(state.cart);
  if (authEl) authEl.innerHTML = syntaxHighlight(state.auth);
}

function renderPerf() {
  const body = document.getElementById('perfBody');
  if (perfEntries.length === 0) {
    body.innerHTML = `<div class="empty">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
      <p>No performance entries yet. Navigate around the app.</p></div>`;
    return;
  }
  body.innerHTML = perfEntries.map((e) => {
    const durClass = e.duration < 100 ? 'dur-fast' : e.duration < 500 ? 'dur-mid' : 'dur-slow';
    const name = e.name.replace('http://localhost:3000', '');
    return `<div class="perf-row">
      <span class="perf-name" title="${e.name}">${name}</span>
      <span class="perf-type">${e.type}</span>
      <span class="perf-dur ${durClass}">${e.duration}ms</span>
    </div>`;
  }).join('');
}

function renderErrors() {
  const body = document.getElementById('errBody');
  if (errors.length === 0) {
    body.innerHTML = `<div class="empty">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
      <p>No console errors. Looking good!</p></div>`;
    return;
  }
  body.innerHTML = errors.map((e) => {
    const time = new Date(e.timestamp).toLocaleTimeString();
    return `<div class="err-row">
      <div class="err-msg">${escHtml(e.message)}</div>
      <div class="err-url">${escHtml(e.url ?? '')}</div>
      <div class="err-time">${time}</div>
    </div>`;
  }).join('');
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function syntaxHighlight(obj) {
  const json = JSON.stringify(obj, null, 2);
  return json.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, (match) => {
    let cls = 'json-num';
    if (/^"/.test(match)) {
      cls = /:$/.test(match) ? 'json-key' : 'json-str';
    } else if (/true|false/.test(match)) {
      cls = 'json-bool';
    } else if (/null/.test(match)) {
      cls = 'json-null';
    }
    return `<span class="${cls}">${escHtml(match)}</span>`;
  });
}

function escHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// ── Poll for state updates via chrome.runtime.sendMessage ────────────────────
setInterval(() => {
  chrome.runtime.sendMessage({ type: 'GET_REQUESTS' }, (res) => {
    if (chrome.runtime.lastError || !res) return;
    requests.length = 0;
    res.requests.forEach((r) => requests.push(r));
    renderNetwork();
  });
}, 3000);
