(function (global) {
  'use strict';

  const NAV_ITEMS = [
    { route: 'home', label: 'Home' },
    { route: 'learn', label: 'Learn' },
    { route: 'practice', label: 'Practice' },
    { route: 'commands', label: 'Commands' },
    { route: 'networking', label: 'Networking' },
    { route: 'resources', label: 'Resources' },
    { route: 'about', label: 'About' }
  ];

  let mobileOpen = false;

  function renderNavbar(activeRoute) {
    const root = document.getElementById('navbar-root');
    if (!root) return;
    const { icon, Store, MODULES, AuthModal, UI } = global.CyberLearn;
    const { escapeHtml, showToast } = UI;
    const state = Store.getState();
    const overall = Store.getOverallProgress(MODULES);
    const theme = Store.getTheme();
    const isLight = theme === 'light';
    const isSignedIn = Boolean(state.auth && state.auth.isSignedIn);

    const linksHtml = NAV_ITEMS.map((item) => {
      const isActive = activeRoute === item.route;
      return `<a href="#/${item.route}" class="nav-link ${isActive ? 'active' : ''}" data-nav-route="${item.route}">${item.label}</a>`;
    }).join('');

    const authControlHtml = isSignedIn
      ? `
        <button type="button" class="user-pill" id="open-auth-btn" aria-label="Open learner profile">
          <span class="user-avatar">${escapeHtml(AuthModal.getInitials(state.learnerName))}</span>
          <span class="btn-dash-label">@${escapeHtml(state.auth.username)}</span>
        </button>
      `
      : `
        <button type="button" class="btn btn-primary btn-sm" id="open-auth-btn">
          ${icon('user', 15)}
          <span>Sign In</span>
        </button>
      `;

    root.innerHTML = `
      <div class="navbar-wrap">
        <div class="container">
          <nav class="navbar" aria-label="Primary Navigation">
            <a href="#/home" class="brand-logo" aria-label="CyberLearn Home">
              <span class="brand-mark">${icon('shield', 20)}</span>
              <span class="brand-wordmark">Cyber<span>Learn</span></span>
            </a>

            <div class="nav-links">
              ${linksHtml}
            </div>

            <div class="nav-actions">
              <button type="button" class="search-trigger" id="open-search-btn" aria-label="Search CyberLearn">
                ${icon('search', 15)}
                <span class="btn-dash-label">Search</span>
                <span class="kbd-hint">Ctrl+K</span>
              </button>

              <button
                type="button"
                class="icon-btn"
                id="theme-toggle-btn"
                title="${isLight ? 'Switch to Dark theme' : 'Switch to White theme'}"
                aria-label="${isLight ? 'Switch to Dark theme' : 'Switch to White theme'}"
              >
                ${icon(isLight ? 'moon' : 'sun', 17)}
              </button>

              <a href="#/dashboard" class="btn ${activeRoute === 'dashboard' ? 'btn-primary' : 'btn-secondary'} btn-sm" aria-label="User Dashboard">
                ${icon('dashboard', 16)}
                <span class="btn-dash-label">Dashboard</span>
                <span class="badge ${activeRoute === 'dashboard' ? 'badge-neutral' : 'badge-green'}" style="padding:2px 7px;font-size:0.72rem;">${overall.percent}%</span>
              </a>

              ${authControlHtml}

              <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-expanded="${mobileOpen}" aria-label="Toggle navigation menu">
                ${icon(mobileOpen ? 'close' : 'menu', 20)}
              </button>
            </div>
          </nav>
        </div>

        <div class="mobile-drawer ${mobileOpen ? 'open' : ''}" id="mobile-drawer">
          <div class="mobile-nav-list">
            ${linksHtml}
            <a href="#/dashboard" class="nav-link ${activeRoute === 'dashboard' ? 'active' : ''}">Dashboard (${overall.percent}% complete)</a>
            <div style="display:flex;gap:10px;padding-top:10px;margin-top:6px;border-top:1px solid var(--border-subtle);">
              <button type="button" class="btn btn-secondary btn-sm" id="mobile-theme-toggle" style="flex:1;">
                ${icon(isLight ? 'moon' : 'sun', 15)}
                <span>${isLight ? 'Dark Theme' : 'White Theme'}</span>
              </button>
              <button type="button" class="btn btn-primary btn-sm" id="mobile-auth-btn" style="flex:1;">
                ${icon('user', 15)}
                <span>${isSignedIn ? `@${escapeHtml(state.auth.username)}` : 'Sign In'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    const toggleBtn = document.getElementById('mobile-menu-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        mobileOpen = !mobileOpen;
        renderNavbar(activeRoute);
      });
    }

    const searchBtn = document.getElementById('open-search-btn');
    if (searchBtn) {
      searchBtn.addEventListener('click', () => {
        global.CyberLearn.SearchModal.open();
      });
    }

    function handleThemeToggle() {
      const next = Store.toggleTheme();
      showToast(next === 'light' ? 'Switched to White theme' : 'Switched to Dark theme');
      renderNavbar(activeRoute);
    }

    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) themeBtn.addEventListener('click', handleThemeToggle);

    const mobileThemeBtn = document.getElementById('mobile-theme-toggle');
    if (mobileThemeBtn) mobileThemeBtn.addEventListener('click', handleThemeToggle);

    const authBtn = document.getElementById('open-auth-btn');
    if (authBtn) authBtn.addEventListener('click', () => AuthModal.open());

    const mobileAuthBtn = document.getElementById('mobile-auth-btn');
    if (mobileAuthBtn) {
      mobileAuthBtn.addEventListener('click', () => {
        mobileOpen = false;
        renderNavbar(activeRoute);
        AuthModal.open();
      });
    }

    root.querySelectorAll('.mobile-drawer a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileOpen = false;
      });
    });
  }

  function closeMobileDrawer() {
    mobileOpen = false;
  }

  global.CyberLearn = global.CyberLearn || {};
  global.CyberLearn.Navbar = {
    render: renderNavbar,
    closeMobileDrawer
  };
})(window);
