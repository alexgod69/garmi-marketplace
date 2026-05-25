// Creates the GarmiBazaar DevTools panel inside Chrome DevTools
chrome.devtools.panels.create(
  'GarmiBazaar',
  'icons/icon16.png',
  'panel.html',
  (panel) => {
    panel.onShown.addListener((win) => {
      // Panel is shown — panel.js handles its own port connection
    });
  }
);
