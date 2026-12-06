(function (global) {
  'use strict';

  let activeResCat = 'All';

  function renderResources(container) {
    const { RESOURCES, UI, icon } = global.CyberLearn;
    const { escapeHtml } = UI;

    const categories = ['All', ...Array.from(new Set(RESOURCES.map((r) => r.category)))];
    const filtered = activeResCat === 'All'
      ? RESOURCES
      : RESOURCES.filter((r) => r.category === activeResCat);

    container.innerHTML = `
      <div class="view-enter">
        <div class="page-header">
          <div class="container">
            <div class="eyebrow">${icon('compass', 15)}<span>Trusted Platforms</span></div>
            <h1 class="page-title">Curated Cybersecurity Resources</h1>
            <p class="page-subtitle">Pair your CyberLearn fundamentals with these respected, free-to-start hands-on labs, CTF gyms, and official academies.</p>
          </div>
        </div>

        <section class="section-tight">
          <div class="container">
            <div class="chip-row" style="margin-bottom:26px;" role="group" aria-label="Filter resources by category">
              ${categories.map((cat) => `
                <button type="button" class="filter-chip ${activeResCat === cat ? 'active' : ''}" data-res-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>
              `).join('')}
            </div>

            <div class="grid-2" style="margin-bottom:32px;">
              ${filtered.map((res) => `
                <article class="card card-interactive module-card">
                  <div>
                    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;">
                      <span class="badge badge-blue">${escapeHtml(res.category)}</span>
                      <span class="badge badge-green">${escapeHtml(res.cost)}</span>
                    </div>
                    <h2 style="font-size:1.3rem;margin-bottom:6px;">${escapeHtml(res.name)}</h2>
                    <p style="font-size:0.95rem;color:var(--neon-blue);margin-bottom:10px;font-weight:500;">${escapeHtml(res.tagline)}</p>
                    <p class="text-muted" style="font-size:0.92rem;margin-bottom:14px;">${escapeHtml(res.description)}</p>

                    <div style="margin-bottom:14px;">
                      <div style="font-size:0.78rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-muted);margin-bottom:6px;">Best For</div>
                      <ul class="lesson-bullets" style="font-size:0.88rem;">
                        ${res.bestFor.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
                      </ul>
                    </div>
                  </div>

                  <div style="padding-top:14px;border-top:1px solid var(--border-subtle);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
                    <span class="text-dim" style="font-size:0.82rem;">Pairs with: <strong style="color:var(--text-primary);">${escapeHtml(res.pairWith)}</strong></span>
                    <a href="${escapeHtml(res.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                      <span>Visit Platform</span>
                      ${icon('external', 14)}
                    </a>
                  </div>
                </article>
              `).join('')}
            </div>

            <div class="callout callout-tip">
              <div class="callout-icon text-green">${icon('shield', 20)}</div>
              <div>
                <div class="callout-title text-green">Suggested Study Roadmap for Beginners</div>
                <p class="text-muted" style="font-size:0.92rem;">
                  1. Complete <strong>Networking</strong> &amp; <strong>Linux Fundamentals</strong> here on CyberLearn. &nbsp;→&nbsp;
                  2. Practice guided beginner rooms on <strong>TryHackMe</strong> and networking topologies on <strong>Cisco NetAcad</strong>. &nbsp;→&nbsp;
                  3. Master web vulnerabilities with <strong>PortSwigger Web Security Academy</strong> &amp; solve beginner puzzles on <strong>picoCTF</strong>.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;

    container.querySelectorAll('[data-res-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeResCat = btn.dataset.resCat;
        renderResources(container);
      });
    });
  }

  global.CyberLearn = global.CyberLearn || {};
  global.CyberLearn.Views = global.CyberLearn.Views || {};
  global.CyberLearn.Views.resources = renderResources;
})(window);
