(function (global) {
  'use strict';

  let confirmReset = false;

  function renderDashboard(container) {
    const { MODULES, QUIZZES, Store, UI, AuthModal, icon } = global.CyberLearn;
    const { escapeHtml, showToast } = UI;

    const state = Store.getState();
    const isSignedIn = Boolean(state.auth && state.auth.isSignedIn);
    const overall = Store.getOverallProgress(MODULES);
    const continueTarget = Store.getContinueTarget(MODULES);

    container.innerHTML = `
      <div class="view-enter">
        <div class="page-header">
          <div class="container">
            <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px;">
              <div>
                <div class="eyebrow">${icon('dashboard', 15)}<span>Learner Workspace</span></div>
                <h1 class="page-title">Welcome back, <span class="text-gradient">${escapeHtml(state.learnerName)}</span></h1>
                <p class="page-subtitle">
                  ${isSignedIn
                    ? `Signed in locally as <strong>@${escapeHtml(state.auth.username)}</strong> (${escapeHtml(state.role)}). Track completed lessons and quiz scores.`
                    : 'Guest mode — sign in locally to save separate profiles, or track your progress right here.'}
                </p>
              </div>
              <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">
                <form id="alias-form" style="display:flex;align-items:center;gap:8px;">
                  <input type="text" id="alias-input" class="input-field" style="width:165px;padding:8px 12px;" maxlength="28" value="${escapeHtml(state.learnerName)}" aria-label="Display nickname" placeholder="Display nickname" />
                  <button type="submit" class="btn btn-secondary btn-sm">Update Name</button>
                </form>
                <button type="button" id="dash-auth-btn" class="btn ${isSignedIn ? 'btn-ghost' : 'btn-primary'} btn-sm">
                  ${icon(isSignedIn ? 'user' : 'user', 15)}
                  <span>${isSignedIn ? 'Manage Profile' : 'Sign In'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <section class="section-tight">
          <div class="container">
            <!-- Summary Stats -->
            <div class="grid-4" style="margin-bottom:26px;">
              <div class="card stat-card">
                <span class="text-muted" style="font-size:0.85rem;">Overall Learning Progress</span>
                <div class="stat-value text-green">${overall.percent}%</div>
                <div class="progress-track"><div class="progress-fill" style="width:${overall.percent}%"></div></div>
              </div>
              <div class="card stat-card">
                <span class="text-muted" style="font-size:0.85rem;">Completed Lessons</span>
                <div class="stat-value text-blue">${overall.completedLessons} <span style="font-size:1.1rem;color:var(--text-muted);">/ ${overall.totalLessons}</span></div>
                <span class="text-dim" style="font-size:0.82rem;">Across 7 security modules</span>
              </div>
              <div class="card stat-card">
                <span class="text-muted" style="font-size:0.85rem;">Quizzes Attempted</span>
                <div class="stat-value">${overall.completedQuizzes} <span style="font-size:1.1rem;color:var(--text-muted);">/ ${QUIZZES.length}</span></div>
                <span class="text-dim" style="font-size:0.82rem;">10 questions per quiz</span>
              </div>
              <div class="card stat-card">
                <span class="text-muted" style="font-size:0.85rem;">Average Best Quiz Score</span>
                <div class="stat-value ${overall.avgQuizPercent >= 70 ? 'text-green' : 'text-blue'}">${overall.avgQuizPercent}%</div>
                <span class="text-dim" style="font-size:0.82rem;">Saved locally in browser</span>
              </div>
            </div>

            <!-- Continue Learning Banner -->
            <div class="card card-glow-green" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:18px;margin-bottom:32px;border-color:var(--border-accent-green);">
              <div>
                <span class="badge badge-green" style="margin-bottom:8px;">Continue Learning</span>
                <h2 style="font-size:1.35rem;margin-bottom:4px;">${escapeHtml(continueTarget.module.title)}</h2>
                <p class="text-muted">${escapeHtml(continueTarget.reason)}: <strong style="color:var(--text-primary);">${escapeHtml(continueTarget.lesson.title)}</strong> (${escapeHtml(continueTarget.lesson.duration)})</p>
              </div>
              <a href="#/learn/${escapeHtml(continueTarget.module.id)}/${escapeHtml(continueTarget.lesson.id)}" class="btn btn-primary btn-lg">
                <span>Resume Lesson</span>
                ${icon('arrowRight', 18)}
              </a>
            </div>

            <!-- Modules & Quiz Scores -->
            <div class="grid-2" style="align-items:start;margin-bottom:32px;">
              <div class="card">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
                  <h2 style="font-size:1.22rem;">Learning Modules Progress</h2>
                  <a href="#/learn" class="text-blue" style="font-size:0.86rem;font-weight:600;">View All →</a>
                </div>
                <div style="display:grid;gap:14px;">
                  ${MODULES.map((mod) => {
                    const prog = Store.getModuleProgress(mod);
                    return `
                      <div style="padding:12px 14px;border-radius:var(--radius-md);background:var(--bg-inset);border:1px solid var(--border-subtle);">
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;">
                          <a href="#/learn/${escapeHtml(mod.id)}" style="font-weight:600;font-size:0.95rem;">${escapeHtml(mod.title)}</a>
                          <span class="font-mono ${prog.percent === 100 ? 'text-green' : 'text-blue'}" style="font-size:0.82rem;">${prog.completed}/${prog.total} (${prog.percent}%)</span>
                        </div>
                        <div class="progress-track">
                          <div class="progress-fill" style="width:${prog.percent}%"></div>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>

              <div class="card">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
                  <h2 style="font-size:1.22rem;">Quiz Scores</h2>
                  <a href="#/practice" class="text-green" style="font-size:0.86rem;font-weight:600;">Practice Hub →</a>
                </div>
                <div class="data-table-wrap">
                  <table class="data-table">
                    <thead>
                      <tr>
                        <th>Quiz</th>
                        <th>Best Score</th>
                        <th>Attempts</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${QUIZZES.map((quiz) => {
                        const rec = state.quizScores[quiz.id];
                        return `
                          <tr>
                            <td><strong>${escapeHtml(quiz.title.replace(' Quiz', ''))}</strong></td>
                            <td class="font-mono ${rec ? (rec.bestPercentage >= 70 ? 'text-green' : 'text-blue') : 'text-dim'}">
                              ${rec ? `${rec.bestScore}/${rec.total} (${rec.bestPercentage}%)` : '—'}
                            </td>
                            <td class="font-mono text-muted">${rec ? rec.attempts : 0}</td>
                            <td>
                              <a href="#/practice/${escapeHtml(quiz.id)}" class="btn btn-secondary btn-sm">
                                ${rec ? 'Retake' : 'Start'}
                              </a>
                            </td>
                          </tr>
                        `;
                      }).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <!-- Privacy & Reset -->
            <div class="card" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;">
              <div>
                <h3 style="font-size:1rem;margin-bottom:4px;">Local Browser Storage</h3>
                <p class="text-muted" style="font-size:0.86rem;">CyberLearn never collects sensitive personal information or sends your progress to external servers. Everything is stored locally on your device.</p>
              </div>
              <div style="display:flex;gap:10px;align-items:center;">
                ${confirmReset ? `
                  <span style="font-size:0.86rem;color:var(--color-danger);">Reset all progress?</span>
                  <button type="button" id="confirm-reset-btn" class="btn btn-danger btn-sm">Yes, Reset</button>
                  <button type="button" id="cancel-reset-btn" class="btn btn-ghost btn-sm">Cancel</button>
                ` : `
                  <button type="button" id="ask-reset-btn" class="btn btn-danger btn-sm">Reset Progress</button>
                `}
              </div>
            </div>
          </div>
        </section>
      </div>
    `;

    const dashAuthBtn = document.getElementById('dash-auth-btn');
    if (dashAuthBtn) {
      dashAuthBtn.addEventListener('click', () => AuthModal.open());
    }

    const aliasForm = document.getElementById('alias-form');
    if (aliasForm) {
      aliasForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = document.getElementById('alias-input').value;
        Store.setLearnerName(val);
        global.CyberLearn.Navbar.render('dashboard');
        showToast('Display name updated locally');
        renderDashboard(container);
      });
    }

    const askReset = document.getElementById('ask-reset-btn');
    const confirmBtn = document.getElementById('confirm-reset-btn');
    const cancelBtn = document.getElementById('cancel-reset-btn');

    if (askReset) {
      askReset.addEventListener('click', () => {
        confirmReset = true;
        renderDashboard(container);
      });
    }
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => {
        confirmReset = false;
        renderDashboard(container);
      });
    }
    if (confirmBtn) {
      confirmBtn.addEventListener('click', () => {
        confirmReset = false;
        Store.resetAll();
        global.CyberLearn.Navbar.render('dashboard');
        showToast('Local progress cleared');
        renderDashboard(container);
      });
    }
  }

  global.CyberLearn = global.CyberLearn || {};
  global.CyberLearn.Views = global.CyberLearn.Views || {};
  global.CyberLearn.Views.dashboard = renderDashboard;
})(window);
