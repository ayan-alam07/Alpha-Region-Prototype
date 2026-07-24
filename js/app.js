/* =========================================================
   app.js — application bootstrap
   ========================================================= */

(function App() {
  function hideLoadingOverlay() {
    const overlay = document.getElementById('loadingOverlay');
    if (!overlay) return;
    overlay.classList.add('loading-overlay--hidden');
    setTimeout(() => overlay.remove(), 500);
  }

  function boot() {
    Sidebar.init();
    Charts.init();
    Tables.init();
    Notifications.init();
    Dashboard.init();
    hideLoadingOverlay();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
