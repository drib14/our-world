(() => {
  'use strict';

  const PAGES = [
    { id: 'sunflower', label: 'Sunflower', href: '../sunflower/index.html' },
    { id: 'gazette', label: 'Gazette', href: '../gazette/index.html' },
    { id: 'love-letter', label: 'Letters', href: '../love-letter/index.html' },
    { id: 'bouquet', label: 'Bouquet', href: '../bouquet/index.html' },
    { id: 'fortune', label: 'Fortune', href: '../fortune/index.html' },
    { id: 'mood-message', label: 'Mood', href: '../mood-message/index.html' },
    { id: 'universe', label: 'Universe', href: '../universe/index.html' },
    { id: 'date-generator', label: 'Dates', href: '../date-generator/index.html' },
    { id: 'compliments', label: 'Compliments', href: '../compliments/index.html' },
    { id: 'love-capsule', label: 'Capsules', href: '../love-capsule/index.html' },
  ];

  function detectActivePage() {
    if (document.body && document.body.dataset.page) {
      return document.body.dataset.page;
    }
    const path = window.location.pathname;
    const match = PAGES.find((p) => path.includes(`/${p.id}/`));
    return match ? match.id : '';
  }

  function initNav() {
    const mount = document.getElementById('ourworld-nav');
    if (!mount) return;

    const activeId = detectActivePage();
    mount.innerHTML = '';

    const homeLink = document.createElement('a');
    homeLink.href = '../../index.html';
    homeLink.className = 'nav-home-btn';
    homeLink.setAttribute('aria-label', 'Back to Our World home');
    homeLink.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg><span>Home</span>';

    const track = document.createElement('div');
    track.className = 'quick-nav-track';
    track.setAttribute('role', 'navigation');
    track.setAttribute('aria-label', 'Switch corner');

    let activeEl = null;
    PAGES.forEach((p) => {
      const a = document.createElement('a');
      a.href = p.href;
      a.className = 'quick-nav-pill';
      a.textContent = p.label;
      if (p.id === activeId) {
        a.classList.add('is-active');
        a.setAttribute('aria-current', 'page');
        activeEl = a;
      }
      track.appendChild(a);
    });

    // Allow vertical mouse wheel to scroll the horizontal pill strip smoothly on desktop
    track.addEventListener(
      'wheel',
      (e) => {
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          track.scrollLeft += e.deltaY;
          e.preventDefault();
        }
      },
      { passive: false }
    );

    mount.appendChild(homeLink);
    mount.appendChild(track);

    if (activeEl && typeof activeEl.scrollIntoView === 'function') {
      requestAnimationFrame(() => {
        activeEl.scrollIntoView({ behavior: 'auto', block: 'nearest', inline: 'center' });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNav);
  } else {
    initNav();
  }
})();
