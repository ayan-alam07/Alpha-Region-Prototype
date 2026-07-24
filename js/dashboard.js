/* =========================================================
   dashboard.js — page-level dashboard behaviors
   ========================================================= */

const Dashboard = (() => {
  function initCounters() {
    Utils.qsa('[data-counter]').forEach(card => {
      const target = parseInt(card.dataset.counter, 10);
      const counterEl = card.querySelector('.js-counter');
      if (Number.isNaN(target) || !counterEl) return;
      Utils.animateCounter(counterEl, target);
    });
  }

  function initClock() {
    const clockEl = Utils.qs('#utcClock');
    if (!clockEl) return;
    const tick = () => { clockEl.textContent = Utils.formatUtcTime(); };
    tick();
    setInterval(tick, 1000 * 15);
  }

  function initTooltips() {
    const tooltipEl = Utils.qs('#tooltip');
    if (!tooltipEl) return;

    Utils.qsa('[data-tooltip]').forEach(el => {
      const show = (e) => {
        tooltipEl.textContent = el.dataset.tooltip;
        const rect = el.getBoundingClientRect();
        tooltipEl.style.left = `${rect.left + rect.width / 2}px`;
        tooltipEl.style.top = `${rect.top}px`;
        tooltipEl.classList.add('tooltip--visible');
      };
      const hide = () => tooltipEl.classList.remove('tooltip--visible');

      el.addEventListener('mouseenter', show);
      el.addEventListener('mouseleave', hide);
      el.addEventListener('focus', show);
      el.addEventListener('blur', hide);
    });
  }

  function initCardHoverElevation() {
    // Handled primarily via CSS :hover, but ripple-free press feedback here.
    Utils.qsa('.card').forEach(card => {
      card.addEventListener('mousedown', () => card.style.transform = 'translateY(-1px) scale(0.997)');
      card.addEventListener('mouseup', () => card.style.transform = '');
      card.addEventListener('mouseleave', () => card.style.transform = '');
    });
  }

  function initSmoothScrollLinks() {
    Utils.qsa('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        if (targetId.length > 1) {
          const target = document.querySelector(targetId);
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    });
  }

  function init() {
    initCounters();
    initClock();
    initTooltips();
    initCardHoverElevation();
    initSmoothScrollLinks();
  }

  return { init };
})();
