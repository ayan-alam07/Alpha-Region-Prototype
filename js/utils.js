/* =========================================================
   utils.js — shared helper functions
   ========================================================= */

const Utils = (() => {
  /**
   * Debounce a function call.
   */
  function debounce(fn, wait = 150) {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), wait);
    };
  }

  /**
   * Format a Date as "HH:MM UTC".
   */
  function formatUtcTime(date = new Date()) {
    const h = String(date.getUTCHours()).padStart(2, '0');
    const m = String(date.getUTCMinutes()).padStart(2, '0');
    return `${h}:${m} UTC`;
  }

  /**
   * Animate a numeric counter from 0 to target.
   */
  function animateCounter(el, target, { duration = 900, suffix = '' } = {}) {
    if (!el) return;
    const start = performance.now();
    const from = 0;

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      const value = Math.round(from + (target - from) * eased);
      el.textContent = value + suffix;
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target + suffix;
      }
    }
    requestAnimationFrame(tick);
  }

  /**
   * Clamp a number between min/max.
   */
  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  /**
   * Basic query selector shorthand.
   */
  const qs = (sel, ctx = document) => ctx.querySelector(sel);
  const qsa = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  return { debounce, formatUtcTime, animateCounter, clamp, qs, qsa };
})();
