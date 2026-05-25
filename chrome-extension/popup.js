// Popup script — reads localStorage state from active tab and displays summary

async function getActiveTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

async function readTabState(tabId) {
  try {
    const results = await chrome.scripting.executeScript({
      target: { tabId },
      func: () => {
        const raw = (key) => { try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch { return null; } };
        const cart = raw('garmi-cart');
        const auth = raw('garmi-auth');
        return {
          cart: cart?.state ?? null,
          auth: auth?.state ?? null,
        };
      },
    });
    return results?.[0]?.result ?? null;
  } catch {
    return null;
  }
}

function fmt(n) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
}

async function init() {
  const tab = await getActiveTab();
  const isGarmi = tab?.url?.includes('localhost');

  // Connection status
  const statusEl = document.getElementById('serverStatus');
  const urlEl = document.getElementById('activeUrl');
  if (isGarmi) {
    statusEl.textContent = '● Online';
    statusEl.className = 'badge online';
  } else {
    statusEl.textContent = '● Not on app';
    statusEl.className = 'badge offline';
  }
  urlEl.textContent = tab?.url ? new URL(tab.url).pathname : '—';

  // Read state
  if (tab?.id && isGarmi) {
    const state = await readTabState(tab.id);
    if (state) {
      // Cart
      const items = state.cart?.items ?? [];
      const total = items.reduce((s, i) => s + (i.product?.price ?? 0) * i.quantity, 0);
      document.getElementById('cartCount').textContent = items.length + (items.length === 1 ? ' item' : ' items');
      document.getElementById('cartTotal').textContent = total > 0 ? fmt(total) : '₹0';

      // Auth
      const user = state.auth?.user;
      document.getElementById('authUser').textContent = user?.name ?? 'Not signed in';
      document.getElementById('authRole').textContent = user?.role ?? '—';
    }
  }
}

// Buttons
document.getElementById('openPanel').addEventListener('click', () => {
  chrome.tabs.create({ url: 'panel.html' });
});

document.getElementById('clearStorage').addEventListener('click', async () => {
  const tab = await getActiveTab();
  if (!tab?.id) return;
  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      localStorage.removeItem('garmi-cart');
      localStorage.removeItem('garmi-auth');
      window.location.reload();
    },
  });
  window.close();
});

init();
