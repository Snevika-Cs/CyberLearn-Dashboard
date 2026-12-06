(function (global) {
  'use strict';

  function renderHome(container) {
    const { icon, MODULES, Store, UI } = global.CyberLearn;
    const { escapeHtml, renderModuleCard } = UI;
    const overall = Store.getOverallProgress(MODULES);
    const continueTarget = Store.getContinueTarget(MODULES);
    const featuredModules = MODULES.filter((m) => m.featured);

    container.innerHTML = `
      <section class="hero-section view-enter">
        <div class="container">
          <div class="hero-grid">
            <div>
              <div class="eyebrow">
                ${icon('shield', 15)}
                <span>Interactive Cybersecurity Academy</span>
              </div>
              <h1 class="hero-title">
                Learn Cybersecurity. <span class="text-gradient">Build Your Digital Defence.</span>
              </h1>
              <p class="hero-desc">
                Master networking, Linux, Python security automation, web defence, cryptography, and ethical hacking fundamentals through clear explanations, real commands, and hands-on practice quizzes.
              </p>
              <div class="hero-actions">
                <a href="#/learn" class="btn btn-primary btn-lg">
                  <span>Get Started</span>
                  ${icon('arrowRight', 18)}
                </a>
                <a href="#/dashboard" class="btn btn-secondary btn-lg">
                  ${icon('dashboard', 18)}
                  <span>Open Dashboard</span>
                </a>
                <a href="#/practice" class="btn btn-ghost btn-lg">
                  ${icon('zap', 18)}
                  <span>Take a 10-Q Quiz</span>
                </a>
              </div>

              <div class="hero-metrics">
                <div>
                  <div class="metric-val">7 Modules</div>
                  <div class="metric-label">${overall.totalLessons} beginner-friendly lessons</div>
                </div>
                <div>
                  <div class="metric-val">70 Questions</div>
                  <div class="metric-label">Instant feedback & explanations</div>
                </div>
                <div>
                  <div class="metric-val">100% Free</div>
                  <div class="metric-label">Local progress, no sign-up</div>
                </div>
              </div>
            </div>

            <div class="hero-panel">
              <div class="hero-panel-top">
                <div class="live-indicator">
                  <span class="live-dot"></span>
                  <span>DEFENDER WORKSPACE READY</span>
                </div>
                <span class="badge badge-blue">v2.0 Lab</span>
              </div>

              <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px;">
                <span class="text-muted" style="font-size:0.86rem;">Your Overall Readiness</span>
                <strong class="text-green font-mono">${overall.percent}%</strong>
              </div>
              <div class="progress-track" style="margin-bottom:18px;">
                <div class="progress-fill" style="width:${overall.percent}%"></div>
              </div>

              <div class="telemetry-list">
                <div class="telemetry-row">
                  <span style="display:flex;align-items:center;gap:8px;">
                    ${icon('book', 16)}
                    <span>Lessons Completed</span>
                  </span>
                  <strong class="font-mono text-blue">${overall.completedLessons} / ${overall.totalLessons}</strong>
                </div>
                <div class="telemetry-row">
                  <span style="display:flex;align-items:center;gap:8px;">
                    ${icon('award', 16)}
                    <span>Quizzes Mastered</span>
                  </span>
                  <strong class="font-mono text-green">${overall.completedQuizzes} / 7</strong>
                </div>
                <div class="telemetry-row">
                  <span style="display:flex;align-items:center;gap:8px;">
                    ${icon('terminal', 16)}
                    <span>Command Reference</span>
                  </span>
                  <a href="#/commands" class="text-blue" style="font-size:0.84rem;font-weight:600;">28 Commands →</a>
                </div>
              </div>

              <div style="padding:14px;border-radius:var(--radius-md);background:rgba(0,245,155,0.06);border:1px solid rgba(0,245,155,0.22);">
                <div style="font-size:0.76rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--neon-green);font-weight:700;margin-bottom:4px;">
                  ${escapeHtml(continueTarget.reason)}
                </div>
                <div style="font-weight:600;margin-bottom:10px;font-size:0.95rem;">
                  ${escapeHtml(continueTarget.module.shortTitle)}: ${escapeHtml(continueTarget.lesson.title)}
                </div>
                <a href="#/learn/${escapeHtml(continueTarget.module.id)}/${escapeHtml(continueTarget.lesson.id)}" class="btn btn-primary btn-sm" style="width:100%;">
                  <span>Resume Lesson</span>
                  ${icon('arrowRight', 15)}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section-tight">
        <div class="container">
          <div class="grid-4">
            <a href="#/learn" class="card card-interactive">
              <div class="module-icon-box" style="margin-bottom:14px;">${icon('book', 20)}</div>
              <h3 style="font-size:1.05rem;margin-bottom:6px;">Structured Modules</h3>
              <p class="text-muted" style="font-size:0.88rem;">7 core tracks written in plain English with examples and mini checks.</p>
            </a>
            <a href="#/practice" class="card card-interactive card-glow-green">
              <div class="module-icon-box green" style="margin-bottom:14px;">${icon('zap', 20)}</div>
              <h3 style="font-size:1.05rem;margin-bottom:6px;">Practice Quizzes</h3>
              <p class="text-muted" style="font-size:0.88rem;">10-question quizzes with instant answer feedback and explanations.</p>
            </a>
            <a href="#/commands" class="card card-interactive">
              <div class="module-icon-box" style="margin-bottom:14px;">${icon('terminal', 20)}</div>
              <h3 style="font-size:1.05rem;margin-bottom:6px;">Linux Command Library</h3>
              <p class="text-muted" style="font-size:0.88rem;">Searchable syntax, examples, and one-click copy for daily terminal work.</p>
            </a>
            <a href="#/networking" class="card card-interactive card-glow-green">
              <div class="module-icon-box green" style="margin-bottom:14px;">${icon('network', 20)}</div>
              <h3 style="font-size:1.05rem;margin-bottom:6px;">Networking Hub</h3>
              <p class="text-muted" style="font-size:0.88rem;">Interactive TCP/DNS simulators, IP inspector, and firewall rule tester.</p>
            </a>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-head">
            <div>
              <div class="eyebrow">${icon('compass', 14)}<span>Curated Curriculum</span></div>
              <h2 class="section-title">Featured Learning Paths</h2>
              <p class="text-muted">Start with the core pillars of modern cybersecurity engineering.</p>
            </div>
            <a href="#/learn" class="btn btn-secondary">
              <span>View All 7 Modules</span>
              ${icon('arrowRight', 16)}
            </a>
          </div>

          <div class="grid-2">
            ${featuredModules.map((mod) => renderModuleCard(mod, Store.getModuleProgress(mod))).join('')}
          </div>
        </div>
      </section>
    `;
  }

  global.CyberLearn = global.CyberLearn || {};
  global.CyberLearn.Views = global.CyberLearn.Views || {};
  global.CyberLearn.Views.home = renderHome;
})(window);
