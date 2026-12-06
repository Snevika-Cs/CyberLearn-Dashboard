(function (global) {
  'use strict';

  let activeCategory = 'All';
  let cmdQuery = '';

  function renderCommands(container, params, queryObj) {
    const { COMMANDS, UI, icon } = global.CyberLearn;
    const { escapeHtml, bindCopyButtons } = UI;

    if (queryObj && typeof queryObj.q === 'string') {
      cmdQuery = queryObj.q;
    }

    const categories = ['All', ...Array.from(new Set(COMMANDS.map((c) => c.category)))];
    const q = cmdQuery.trim().toLowerCase();

    const filtered = COMMANDS.filter((cmd) => {
      const catOk = activeCategory === 'All' || cmd.category === activeCategory;
      const textOk = !q ||
        cmd.name.toLowerCase().includes(q) ||
        cmd.description.toLowerCase().includes(q) ||
        cmd.syntax.toLowerCase().includes(q) ||
        cmd.example.toLowerCase().includes(q) ||
        cmd.category.toLowerCase().includes(q);
      return catOk && textOk;
    });

    container.innerHTML = `
      <div class="view-enter">
        <div class="page-header">
          <div class="container">
            <div class="eyebrow">${icon('terminal', 15)}<span>Quick Reference</span></div>
            <h1 class="page-title">Linux Command Library</h1>
            <p class="page-subtitle">Essential terminal commands for cybersecurity investigations, permissions, networking, and system administration—with instant search and one-click copy.</p>
          </div>
        </div>

        <section class="section-tight">
          <div class="container">
            <div style="display:grid;gap:16px;margin-bottom:26px;">
              <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;">
                <div class="input-wrap" style="flex:1 1 320px;max-width:480px;">
                  <span class="input-icon">${icon('search', 16)}</span>
                  <input type="search" id="cmd-search-input" class="input-field has-icon" placeholder="Search commands (e.g. grep, chmod, ss, sha256sum)..." value="${escapeHtml(cmdQuery)}" />
                </div>
                <span class="text-muted font-mono" style="font-size:0.86rem;">Showing ${filtered.length} of ${COMMANDS.length} commands</span>
              </div>

              <div class="chip-row" role="group" aria-label="Filter commands by category">
                ${categories.map((cat) => `
                  <button type="button" class="filter-chip ${activeCategory === cat ? 'active' : ''}" data-cmd-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>
                `).join('')}
              </div>
            </div>

            ${filtered.length ? `
              <div class="grid-2">
                ${filtered.map((cmd) => `
                  <article class="card command-card">
                    <div class="command-header">
                      <div>
                        <div class="command-name">${escapeHtml(cmd.name)}</div>
                        <span class="badge badge-blue" style="margin-top:6px;">${escapeHtml(cmd.category)}</span>
                      </div>
                      <button type="button" class="copy-btn" data-copy-text="${escapeHtml(cmd.example)}" aria-label="Copy example command for ${escapeHtml(cmd.name)}">
                        ${icon('copy', 14)}
                        <span>Copy Example</span>
                      </button>
                    </div>

                    <p style="font-size:0.94rem;color:var(--text-primary);">${escapeHtml(cmd.description)}</p>

                    <div>
                      <div style="font-size:0.75rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-muted);margin-bottom:5px;">Syntax</div>
                      <div class="syntax-pill">${escapeHtml(cmd.syntax)}</div>
                    </div>

                    <div>
                      <div style="font-size:0.75rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-muted);margin-bottom:5px;">Example</div>
                      <div class="syntax-pill" style="color:var(--neon-green);border-color:rgba(0,245,155,0.22);">$ ${escapeHtml(cmd.example)}</div>
                    </div>

                    <p class="text-muted" style="font-size:0.85rem;"><strong>Tip:</strong> ${escapeHtml(cmd.notes)}</p>
                  </article>
                `).join('')}
              </div>
            ` : `
              <div class="card" style="text-align:center;padding:42px;">
                <p class="text-muted" style="margin-bottom:14px;">No commands found matching "${escapeHtml(cmdQuery)}".</p>
                <button type="button" id="reset-cmd-filter" class="btn btn-secondary btn-sm">Clear Filters</button>
              </div>
            `}
          </div>
        </section>
      </div>
    `;

    bindCopyButtons(container);

    container.querySelectorAll('[data-cmd-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.cmdCat;
        renderCommands(container);
      });
    });

    const searchInput = document.getElementById('cmd-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        cmdQuery = e.target.value;
        renderCommands(container);
        const refocused = document.getElementById('cmd-search-input');
        if (refocused) {
          refocused.focus();
          refocused.setSelectionRange(refocused.value.length, refocused.value.length);
        }
      });
    }

    const resetBtn = document.getElementById('reset-cmd-filter');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeCategory = 'All';
        cmdQuery = '';
        renderCommands(container);
      });
    }
  }

  global.CyberLearn = global.CyberLearn || {};
  global.CyberLearn.Views = global.CyberLearn.Views || {};
  global.CyberLearn.Views.commands = renderCommands;
})(window);
