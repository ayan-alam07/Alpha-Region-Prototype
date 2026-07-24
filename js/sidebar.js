/* =========================================================
   sidebar.js — sidebar navigation, active state, mobile toggle
   ========================================================= */

const Sidebar = (() => {
  let sidebarEl, overlayEl, hamburgerBtn, profileToggle;

  function setActive(link) {
    Utils.qsa('.sidebar__link--active').forEach(el => el.classList.remove('sidebar__link--active'));
    link.classList.add('sidebar__link--active');
  }

  function openMobile() {
    sidebarEl.classList.add('sidebar--open');
    overlayEl.classList.add('sidebar__overlay--visible');
  }

  function closeMobile() {
    sidebarEl.classList.remove('sidebar--open');
    overlayEl.classList.remove('sidebar__overlay--visible');
  }

  function toggleMobile() {
    if (sidebarEl.classList.contains('sidebar--open')) {
      closeMobile();
    } else {
      openMobile();
    }
  }

  function bindNavLinks() {
    Utils.qsa('.sidebar__link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        setActive(link);
        if (window.innerWidth <= 860) closeMobile();
      });
    });
  }

  function bindProfileToggle() {
    if (!profileToggle) return;
    const toggle = () => {
      const expanded = profileToggle.getAttribute('aria-expanded') === 'true';
      profileToggle.setAttribute('aria-expanded', String(!expanded));
    };
    profileToggle.addEventListener('click', toggle);
    profileToggle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  }

  function bindMobileToggle() {
    hamburgerBtn.addEventListener('click', toggleMobile);
    overlayEl.addEventListener('click', closeMobile);

    window.addEventListener('resize', Utils.debounce(() => {
      if (window.innerWidth > 860) closeMobile();
    }, 150));
  }

  function init() {
    sidebarEl = Utils.qs('#sidebar');
    overlayEl = Utils.qs('#sidebarOverlay');
    hamburgerBtn = Utils.qs('#hamburgerBtn');
    profileToggle = Utils.qs('#profileToggle');

    bindNavLinks();
    bindProfileToggle();
    bindMobileToggle();
  }

  return { init };
})();
