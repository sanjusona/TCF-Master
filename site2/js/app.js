/* ============================================================
   app.js — hash router, shell, theme + font controls, toast
   ============================================================ */
(function () {
  'use strict';
  const C = window.Core;
  window.Pages = window.Pages || {};

  const ROUTES = ['home', 'onboarding', 'roadmap', 'day', 'node', 'lesson', 'tests', 'quiz',
                  'listening', 'reading', 'mock', 'writing', 'speaking', 'flashcards',
                  'resources', 'stories', 'progress', 'plans', 'zero', 'zero-day', 'learn'];

  let cleanup = null;
  let lastRoute = '';

  /* route = first hash segment; the rest is in location.hash */
  function routeInfo() {
    const raw = (location.hash || '#/home').replace(/^#\/?/, '');
    const [path, query] = raw.split('?');
    const seg = path.split('/');
    let name = seg[0] || 'home';
    if (!ROUTES.includes(name)) name = 'home';
    if (name === 'zero-day' && !window.Pages['zero-day']) name = 'zero';
    return { name, seg, query: query || '' };
  }

  function render() {
    if (typeof cleanup === 'function') { try { cleanup(); } catch (e) {} cleanup = null; }
    const { name } = routeInfo();
    const page = window.Pages[name];
    const main = document.getElementById('main');

    // highlight nav
    const navKey = ({ day: 'home', node: 'home', lesson: 'roadmap', quiz: 'tests',
                      listening: 'tests', reading: 'tests', mock: 'tests',
                      zero: 'roadmap', 'zero-day': 'roadmap', learn: 'learn' })[name] || name;
    C.$$('.nav a, .bottomnav a').forEach(a => a.classList.toggle('active', a.dataset.nav === navKey));

    if (!page) { main.innerHTML = '<p>Page not found.</p>'; return; }
    // a profile is required for anything except home/onboarding/plans/resources/stories
    const needsProfile = !['home', 'onboarding', 'plans', 'resources', 'stories'].includes(name);
    if (needsProfile && !C.state.profile.set) { location.hash = '#/onboarding'; return; }

    main.innerHTML = page.render();
    C.$$('#menuBtn')[0]?.setAttribute('aria-expanded', 'false');
    window.scrollTo(0, 0);
    const res = page.mount ? page.mount(main) : null;
    cleanup = typeof res === 'function' ? res : null;

    const t = typeof page.title === 'function' ? page.title() : page.title;
    document.title = (t ? t + ' · ' : '') + 'TCF Canada Studio';

    // badges after every render
    const gained = C.syncBadges();
    if (gained.length && lastRoute !== 'first') C.toast('Badge: ' + gained[0]);
    lastRoute = name;
  }

  /* ---------- shell controls ---------- */
  function applySettings() {
    const s = C.state.settings;
    document.documentElement.setAttribute('data-theme', s.dark ? 'dark' : 'light');
    document.documentElement.style.setProperty('--fs', s.fontScale || 1);
    const fb = document.getElementById('fontBtn');
    if (fb) fb.textContent = s.fontScale >= 1.2 ? 'A++' : s.fontScale >= 1.1 ? 'A+' : 'A';
  }

  window.addEventListener('hashchange', render);
  document.addEventListener('DOMContentLoaded', () => {
    applySettings();
    const themeBtn = document.getElementById('themeBtn');
    themeBtn?.addEventListener('click', () => {
      C.state.settings.dark = !C.state.settings.dark;
      C.save(); applySettings(); render();
    });
    document.getElementById('fontBtn')?.addEventListener('click', () => {
      const steps = [1, 1.1, 1.2, 1.3];
      const i = steps.findIndex(v => v >= (C.state.settings.fontScale || 1) - 0.001);
      C.state.settings.fontScale = steps[(i + 1) % steps.length];
      C.save(); applySettings();
    });
    document.getElementById('menuBtn')?.addEventListener('click', () => {
      const nav = document.querySelector('.nav');
      if (!nav) return;
      const open = nav.hasAttribute('open') ? (nav.removeAttribute('open'), false) : (nav.setAttribute('open', ''), true);
      document.getElementById('menuBtn').setAttribute('aria-expanded', String(open));
    });
    if (!location.hash) location.hash = '#/home';
    render();
  });

  window.App = {
    render,
    go(hash) { if (location.hash === hash) render(); else location.hash = hash; },
    reload() { render(); },
    routeInfo,
    applySettings
  };
})();
