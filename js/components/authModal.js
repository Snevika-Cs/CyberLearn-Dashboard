(function (global) {
  'use strict';

  let isOpen = false;
  let errorMsg = '';

  const ROLES = [
    'Beginner Defender',
    'Engineering Student',
    'Web Security Track',
    'SOC / Blue Team',
    'Ethical Hacking Track'
  ];

  function getInitials(name) {
    const clean = String(name || 'CL').trim();
    const parts = clean.split(/[\s_.-]+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return clean.slice(0, 2).toUpperCase();
  }

  function refreshApp() {
    if (global.CyberLearn.App && typeof global.CyberLearn.App.refresh === 'function') {
      global.CyberLearn.App.refresh();
    }
  }

  function render() {
    const root = document.getElementById('modal-root');
    if (!root) return;
    if (!isOpen) {
      root.innerHTML = '';
      return;
    }

    const { icon, Store, UI, MODULES } = global.CyberLearn;
    const { escapeHtml, showToast } = UI;
    const state = Store.getState();
    const savedProfiles = Store.getSavedProfiles();
    const overall = Store.getOverallProgress(MODULES);

    if (state.auth && state.auth.isSignedIn) {
      root.innerHTML = `
        <div class="modal-backdrop" id="auth-backdrop" role="dialog" aria-modal="true" aria-label="Learner Account">
          <div class="modal-panel" style="max-width:480px;">
            <div class="modal-header">
              <div style="display:flex;align-items:center;gap:10px;font-weight:600;">
                ${icon('user', 18)}
                <span>Learner Profile</span>
              </div>
              <button type="button" class="btn btn-ghost btn-sm" id="close-auth-btn" aria-label="Close modal">
                ${icon('close', 18)}
              </button>
            </div>
            <div class="modal-body">
              <div style="display:flex;align-items:center;gap:14px;padding:16px;border-radius:var(--radius-md);background:var(--bg-inset);border:1px solid var(--border-subtle);margin-bottom:18px;">
                <div class="user-avatar" style="width:46px;height:46px;font-size:1rem;">
                  ${escapeHtml(getInitials(state.learnerName))}
                </div>
                <div style="min-width:0;">
                  <div style="font-weight:700;font-size:1.05rem;">${escapeHtml(state.learnerName)}</div>
                  <div class="text-muted" style="font-size:0.85rem;">@${escapeHtml(state.auth.username)} &bull; ${escapeHtml(state.role)}</div>
                </div>
              </div>

              <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:18px;">
                <div style="padding:12px;border-radius:var(--radius-sm);background:var(--bg-inset);border:1px solid var(--border-subtle);">
                  <div class="text-muted" style="font-size:0.78rem;">Overall Progress</div>
                  <div class="font-mono text-green" style="font-size:1.25rem;font-weight:700;">${overall.percent}%</div>
                </div>
                <div style="padding:12px;border-radius:var(--radius-sm);background:var(--bg-inset);border:1px solid var(--border-subtle);">
                  <div class="text-muted" style="font-size:0.78rem;">Quizzes Mastered</div>
                  <div class="font-mono text-blue" style="font-size:1.25rem;font-weight:700;">${overall.completedQuizzes} / 7</div>
                </div>
              </div>

              ${savedProfiles.length > 1 ? `
                <div style="margin-bottom:18px;">
                  <div class="text-muted" style="font-size:0.8rem;margin-bottom:8px;">Switch Local Profile</div>
                  <div class="chip-row">
                    ${savedProfiles.map((p) => `
                      <button type="button" class="filter-chip ${p.username === state.auth.username ? 'active' : ''}" data-switch-profile="${escapeHtml(p.username)}">
                        @${escapeHtml(p.username)}
                      </button>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;padding-top:14px;border-top:1px solid var(--border-subtle);">
                <a href="#/dashboard" id="auth-goto-dash" class="btn btn-primary btn-sm">
                  ${icon('dashboard', 15)}
                  <span>Open Dashboard</span>
                </a>
                <button type="button" id="auth-signout-btn" class="btn btn-danger btn-sm">
                  ${icon('logout', 15)}
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    } else {
      root.innerHTML = `
        <div class="modal-backdrop" id="auth-backdrop" role="dialog" aria-modal="true" aria-label="Sign In to CyberLearn">
          <div class="modal-panel" style="max-width:480px;">
            <div class="modal-header">
              <div style="display:flex;align-items:center;gap:10px;font-weight:600;">
                ${icon('shield', 18)}
                <span>Sign In to CyberLearn</span>
              </div>
              <button type="button" class="btn btn-ghost btn-sm" id="close-auth-btn" aria-label="Close modal">
                ${icon('close', 18)}
              </button>
            </div>
            <div class="modal-body">
              <p class="text-muted" style="font-size:0.9rem;margin-bottom:16px;">
                Sign in with a local learner handle to save your module progress and quiz scores under your own browser profile.
              </p>

              ${errorMsg ? `
                <div class="callout callout-warn" style="margin:0 0 14px;">
                  <p style="font-size:0.88rem;color:var(--color-danger);">${escapeHtml(errorMsg)}</p>
                </div>
              ` : ''}

              <form id="signin-form" style="display:grid;gap:14px;">
                <div>
                  <label for="signin-username" style="display:block;font-size:0.84rem;font-weight:600;margin-bottom:6px;">
                    Learner Handle <span class="text-green">*</span>
                  </label>
                  <input type="text" id="signin-username" class="input-field font-mono" placeholder="e.g. alex_sec" maxlength="24" required autocomplete="off" />
                </div>

                <div>
                  <label for="signin-displayname" style="display:block;font-size:0.84rem;font-weight:600;margin-bottom:6px;">
                    Display Name <span class="text-dim">(optional)</span>
                  </label>
                  <input type="text" id="signin-displayname" class="input-field" placeholder="e.g. Alex Rivera" maxlength="32" autocomplete="off" />
                </div>

                <div>
                  <label for="signin-role" style="display:block;font-size:0.84rem;font-weight:600;margin-bottom:6px;">
                    Learning Track
                  </label>
                  <select id="signin-role" class="input-field">
                    ${ROLES.map((r) => `<option value="${escapeHtml(r)}">${escapeHtml(r)}</option>`).join('')}
                  </select>
                </div>

                <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:4px;">
                  <button type="submit" class="btn btn-primary" style="flex:1;">
                    ${icon('user', 16)}
                    <span>Sign In</span>
                  </button>
                  <button type="button" id="demo-signin-btn" class="btn btn-secondary">
                    Demo User
                  </button>
                </div>
              </form>

              ${savedProfiles.length ? `
                <div style="margin-top:18px;padding-top:14px;border-top:1px solid var(--border-subtle);">
                  <div class="text-muted" style="font-size:0.8rem;margin-bottom:8px;">Saved Local Profiles</div>
                  <div class="chip-row">
                    ${savedProfiles.map((p) => `
                      <button type="button" class="filter-chip" data-switch-profile="${escapeHtml(p.username)}">
                        @${escapeHtml(p.username)}
                      </button>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              <div class="callout callout-note" style="margin:18px 0 0;">
                <div class="callout-icon text-blue">${icon('lock', 17)}</div>
                <p class="text-muted" style="font-size:0.82rem;">
                  <strong>Privacy-First:</strong> Local browser sign-in only—no email, password, or personal data is collected or transmitted.
                </p>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    const backdrop = document.getElementById('auth-backdrop');
    const closeBtn = document.getElementById('close-auth-btn');
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) close();
      });
    }

    const signinForm = document.getElementById('signin-form');
    if (signinForm) {
      const userEl = document.getElementById('signin-username');
      if (userEl) userEl.focus();
      signinForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('signin-username').value;
        const displayName = document.getElementById('signin-displayname').value;
        const role = document.getElementById('signin-role').value;
        const res = Store.signIn(username, displayName, role);
        if (!res.ok) {
          errorMsg = res.error;
          render();
          return;
        }
        errorMsg = '';
        close();
        showToast(`Signed in as @${res.username}`);
        refreshApp();
      });
    }

    const demoBtn = document.getElementById('demo-signin-btn');
    if (demoBtn) {
      demoBtn.addEventListener('click', () => {
        const res = Store.signIn('alex_sec', 'Alex', 'Engineering Student');
        if (res.ok) {
          errorMsg = '';
          close();
          showToast('Signed in with demo profile @alex_sec');
          refreshApp();
        }
      });
    }

    const signoutBtn = document.getElementById('auth-signout-btn');
    if (signoutBtn) {
      signoutBtn.addEventListener('click', () => {
        Store.signOut();
        close();
        showToast('Signed out — switched to Guest mode');
        refreshApp();
      });
    }

    const gotoDash = document.getElementById('auth-goto-dash');
    if (gotoDash) {
      gotoDash.addEventListener('click', () => close());
    }

    root.querySelectorAll('[data-switch-profile]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.switchProfile;
        const res = Store.signIn(target);
        if (res.ok) {
          close();
          showToast(`Switched profile to @${res.username}`);
          refreshApp();
        }
      });
    });
  }

  function open() {
    errorMsg = '';
    isOpen = true;
    render();
  }

  function close() {
    isOpen = false;
    errorMsg = '';
    render();
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) close();
  });

  global.CyberLearn = global.CyberLearn || {};
  global.CyberLearn.AuthModal = { open, close, getInitials };
})(window);
