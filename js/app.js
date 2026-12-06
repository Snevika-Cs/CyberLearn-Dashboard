(function (global) {
  'use strict';

  const VALID_ROUTES = ['home', 'learn', 'practice', 'commands', 'networking', 'dashboard', 'resources', 'about'];

  function parseHash() {
    const raw = (global.location.hash || '#/home').replace(/^#\/?/, '');
    const [pathPart, queryPart] = raw.split('?');
    const segments = pathPart.split('/').filter(Boolean);
    const route = VALID_ROUTES.includes(segments[0]) ? segments[0] : 'home';
    const params = segments.slice(1);

    const queryObj = {};
    if (queryPart) {
      new URLSearchParams(queryPart).forEach((val, key) => {
        queryObj[key] = val;
      });
    }

    return { route, params, queryObj };
  }

  function renderCurrentRoute() {
    const { Navbar, Footer, Views } = global.CyberLearn;
    const main = document.getElementById('main-root');
    if (!main) return;

    const { route, params, queryObj } = parseHash();
    Navbar.closeMobileDrawer();
    Navbar.render(route);
    Footer.render();

    const viewRenderer = Views[route] || Views.home;
    viewRenderer(main, params, queryObj);

    // Scroll to top cleanly on route navigation
    global.scrollTo(0, 0);
  }

  function init() {
    if (!global.location.hash) {
      global.location.hash = '#/home';
    }
    renderCurrentRoute();
    global.addEventListener('hashchange', renderCurrentRoute);
  }

  global.CyberLearn = global.CyberLearn || {};
  global.CyberLearn.App = {
    refresh: renderCurrentRoute
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
