/* =========================================================
   notifications.js — notification bell dropdown panel
   ========================================================= */

const Notifications = (() => {
  let panelEl, listEl, bellBtn, dotEl;

  function renderList() {
    const { recentAlerts } = DashboardData;
    if (!recentAlerts.length) {
      listEl.innerHTML = `<li class="notif-panel__empty">You're all caught up.</li>`;
      return;
    }
    listEl.innerHTML = recentAlerts.map(a => `
      <li class="notif-panel__item">
        <span class="alerts-list__dot alerts-list__dot--${a.level}"></span>
        <span>${a.text} <br/><small style="color:var(--color-text-secondary)">${a.time}</small></span>
      </li>
    `).join('');
  }

  function togglePanel() {
    const isVisible = panelEl.classList.toggle('notif-panel--visible');
    bellBtn.setAttribute('aria-expanded', String(isVisible));
  }

  function closePanel(e) {
    if (!panelEl.contains(e.target) && !bellBtn.contains(e.target)) {
      panelEl.classList.remove('notif-panel--visible');
    }
  }

  function clearAll() {
    listEl.innerHTML = `<li class="notif-panel__empty">You're all caught up.</li>`;
    if (dotEl) dotEl.style.display = 'none';
  }

  function init() {
    panelEl = Utils.qs('#notifPanel');
    listEl = Utils.qs('#notifList');
    bellBtn = Utils.qs('#notifBtn');
    dotEl = bellBtn ? bellBtn.querySelector('.header__icon-dot') : null;

    if (!panelEl || !bellBtn) return;

    renderList();
    bellBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      togglePanel();
    });
    document.addEventListener('click', closePanel);
    Utils.qs('#notifClear').addEventListener('click', clearAll);
  }

  return { init };
})();
