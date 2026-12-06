(function (global) {
  'use strict';

  let filterLevel = 'All';
  let searchQuery = '';

  function renderModuleList(container) {
    const { MODULES, Store, UI, icon } = global.CyberLearn;
    const { escapeHtml, renderModuleCard } = UI;

    const filtered = MODULES.filter((mod) => {
      const levelOk = filterLevel === 'All' || mod.level === filterLevel;
      const q = searchQuery.trim().toLowerCase();
      const textOk = !q ||
        mod.title.toLowerCase().includes(q) ||
        mod.summary.toLowerCase().includes(q) ||
        mod.outcomes.some((o) => o.toLowerCase().includes(q));
      return levelOk && textOk;
    });

    container.innerHTML = `
      <div class="view-enter">
        <div class="page-header">
          <div class="container">
            <div class="eyebrow">${icon('book', 15)}<span>Curriculum</span></div>
            <h1 class="page-title">Cybersecurity Learning Modules</h1>
            <p class="page-subtitle">Seven structured tracks designed for beginners and engineering students—complete with simple explanations, real examples, commands, and knowledge checks.</p>
          </div>
        </div>

        <section class="section-tight">
          <div class="container">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;margin-bottom:26px;">
              <div class="chip-row" role="group" aria-label="Filter modules by level">
                ${['All', 'Beginner', 'Intermediate'].map((lvl) => `
                  <button type="button" class="filter-chip ${filterLevel === lvl ? 'active' : ''}" data-level-filter="${lvl}">${lvl}</button>
                `).join('')}
              </div>

              <div class="input-wrap" style="min-width:260px;flex:0 1 340px;">
                <span class="input-icon">${icon('search', 16)}</span>
                <input type="search" id="learn-search-input" class="input-field has-icon" placeholder="Filter modules or topics..." value="${escapeHtml(searchQuery)}" />
              </div>
            </div>

            ${filtered.length ? `
              <div class="grid-3">
                ${filtered.map((mod) => renderModuleCard(mod, Store.getModuleProgress(mod))).join('')}
              </div>
            ` : `
              <div class="card" style="text-align:center;padding:40px;">
                <p class="text-muted">No modules matched "${escapeHtml(searchQuery)}". Try clearing your search filter.</p>
              </div>
            `}
          </div>
        </section>
      </div>
    `;

    container.querySelectorAll('[data-level-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        filterLevel = btn.dataset.levelFilter;
        renderModuleList(container);
      });
    });

    const input = document.getElementById('learn-search-input');
    if (input) {
      input.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderModuleList(container);
        const refocused = document.getElementById('learn-search-input');
        if (refocused) {
          refocused.focus();
          refocused.setSelectionRange(refocused.value.length, refocused.value.length);
        }
      });
    }
  }

  function renderLessonDetail(container, moduleId, lessonId) {
    const { MODULES, QUIZZES, Store, UI, icon } = global.CyberLearn;
    const { escapeHtml, renderCodeWindow, bindCopyButtons, showToast } = UI;

    const mod = MODULES.find((m) => m.id === moduleId);
    if (!mod) {
      renderModuleList(container);
      return;
    }

    const lessonIdx = Math.max(0, mod.lessons.findIndex((l) => l.id === lessonId));
    const lesson = mod.lessons[lessonIdx] || mod.lessons[0];
    Store.setLastVisited(mod.id, lesson.id);

    const progress = Store.getModuleProgress(mod);
    const isComplete = Store.isLessonComplete(mod.id, lesson.id);
    const matchingQuiz = QUIZZES.find((q) => q.moduleId === mod.id);
    const prevLesson = lessonIdx > 0 ? mod.lessons[lessonIdx - 1] : null;
    const nextLesson = lessonIdx < mod.lessons.length - 1 ? mod.lessons[lessonIdx + 1] : null;

    container.innerHTML = `
      <div class="view-enter">
        <div class="page-header">
          <div class="container">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px;">
              <a href="#/learn" class="btn btn-ghost btn-sm">
                ${icon('arrowLeft', 15)}
                <span>All Learning Modules</span>
              </a>
              <span class="badge ${mod.level === 'Beginner' ? 'badge-green' : 'badge-blue'}">${escapeHtml(mod.level)} &bull; ${escapeHtml(mod.duration)}</span>
            </div>
            <h1 class="page-title">${escapeHtml(mod.title)}</h1>
            <p class="page-subtitle">${escapeHtml(mod.summary)}</p>
          </div>
        </div>

        <section class="section-tight">
          <div class="container">
            <div class="lesson-layout">
              <aside class="card lesson-sidebar">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
                  <strong style="font-size:0.92rem;">Module Progress</strong>
                  <span class="font-mono text-green" style="font-size:0.86rem;">${progress.completed}/${progress.total} (${progress.percent}%)</span>
                </div>
                <div class="progress-track">
                  <div class="progress-fill" style="width:${progress.percent}%"></div>
                </div>

                <div class="lesson-nav-list">
                  ${mod.lessons.map((l, idx) => {
                    const done = Store.isLessonComplete(mod.id, l.id);
                    const active = l.id === lesson.id;
                    return `
                      <a href="#/learn/${escapeHtml(mod.id)}/${escapeHtml(l.id)}" class="lesson-nav-btn ${active ? 'active' : ''}">
                        <span style="display:flex;align-items:center;gap:9px;min-width:0;">
                          <span class="font-mono" style="font-size:0.76rem;color:var(--text-muted);">${idx + 1}.</span>
                          <span style="overflow:hidden;text-overflow:ellipsis;">${escapeHtml(l.title)}</span>
                        </span>
                        ${done ? `<span class="text-green">${icon('check', 16)}</span>` : ''}
                      </a>
                    `;
                  }).join('')}
                </div>

                ${matchingQuiz ? `
                  <div style="margin-top:20px;padding-top:16px;border-top:1px solid var(--border-subtle);">
                    <a href="#/practice/${escapeHtml(matchingQuiz.id)}" class="btn btn-primary" style="width:100%;">
                      ${icon('zap', 16)}
                      <span>Take 10-Q Module Quiz</span>
                    </a>
                  </div>
                ` : ''}
              </aside>

              <article class="card lesson-content-card">
                <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding-bottom:18px;border-bottom:1px solid var(--border-subtle);">
                  <div>
                    <div class="eyebrow" style="margin-bottom:4px;">Lesson ${lessonIdx + 1} of ${mod.lessons.length} &bull; ${escapeHtml(lesson.duration)}</div>
                    <h2 style="font-size:1.65rem;">${escapeHtml(lesson.title)}</h2>
                  </div>
                  <button type="button" id="toggle-lesson-btn" class="btn ${isComplete ? 'btn-primary' : 'btn-secondary'} btn-sm">
                    ${icon('check', 16)}
                    <span>${isComplete ? 'Completed' : 'Mark Complete'}</span>
                  </button>
                </div>

                <div class="lesson-section-block">
                  <h3>Simple Explanation</h3>
                  <p style="font-size:1.02rem;color:var(--text-primary);">${escapeHtml(lesson.explanation)}</p>
                </div>

                <div class="callout callout-note">
                  <div class="callout-icon text-blue">${icon('info', 20)}</div>
                  <div>
                    <div class="callout-title text-blue">Beginner Note &amp; Analogy</div>
                    <p class="text-muted" style="font-size:0.94rem;">${escapeHtml(lesson.note)}</p>
                  </div>
                </div>

                <div class="lesson-section-block">
                  <h3>Key Concepts to Remember</h3>
                  <ul class="lesson-bullets">
                    ${lesson.keyPoints.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
                  </ul>
                </div>

                ${lesson.exampleCode ? `
                  <div class="lesson-section-block">
                    <h3>${escapeHtml(lesson.exampleTitle || 'Practical Example')}</h3>
                    ${renderCodeWindow(lesson.exampleCode.code, lesson.exampleCode.lang)}
                  </div>
                ` : ''}

                ${lesson.commands && lesson.commands.length ? `
                  <div class="lesson-section-block">
                    <h3>Important Commands</h3>
                    <div style="display:grid;gap:10px;">
                      ${lesson.commands.map((c) => `
                        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border-radius:var(--radius-sm);background:var(--bg-inset);border:1px solid var(--border-subtle);">
                          <div>
                            <code class="text-green" style="font-size:0.92rem;font-weight:600;">${escapeHtml(c.cmd)}</code>
                            <div class="text-muted" style="font-size:0.86rem;margin-top:3px;">${escapeHtml(c.desc)}</div>
                          </div>
                          <button type="button" class="copy-btn" data-copy-text="${escapeHtml(c.cmd)}">
                            ${icon('copy', 14)}
                            <span>Copy</span>
                          </button>
                        </div>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}

                ${lesson.knowledgeCheck ? `
                  <div class="knowledge-check-box" id="lesson-kc-box">
                    <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
                      <span class="badge badge-blue">Knowledge Check</span>
                      <span class="text-muted" style="font-size:0.84rem;">Test what you just learned</span>
                    </div>
                    <p style="font-weight:600;margin-bottom:14px;">${escapeHtml(lesson.knowledgeCheck.question)}</p>
                    <div style="display:grid;gap:9px;" id="kc-options">
                      ${lesson.knowledgeCheck.options.map((opt, idx) => `
                        <button type="button" class="quiz-option" data-kc-idx="${idx}">
                          <span class="quiz-option-key">${String.fromCharCode(65 + idx)}</span>
                          <span>${escapeHtml(opt)}</span>
                        </button>
                      `).join('')}
                    </div>
                    <div id="kc-feedback" style="margin-top:14px;"></div>
                  </div>
                ` : ''}

                <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-top:32px;padding-top:20px;border-top:1px solid var(--border-subtle);">
                  <div>
                    ${prevLesson ? `
                      <a href="#/learn/${escapeHtml(mod.id)}/${escapeHtml(prevLesson.id)}" class="btn btn-secondary btn-sm">
                        ${icon('arrowLeft', 15)}
                        <span>Previous Lesson</span>
                      </a>
                    ` : ''}
                  </div>
                  <div style="display:flex;gap:10px;flex-wrap:wrap;">
                    ${nextLesson ? `
                      <a href="#/learn/${escapeHtml(mod.id)}/${escapeHtml(nextLesson.id)}" id="next-lesson-btn" class="btn btn-primary">
                        <span>Next Lesson</span>
                        ${icon('arrowRight', 16)}
                      </a>
                    ` : matchingQuiz ? `
                      <a href="#/practice/${escapeHtml(matchingQuiz.id)}" class="btn btn-primary">
                        ${icon('zap', 16)}
                        <span>Start ${escapeHtml(mod.shortTitle)} Quiz</span>
                      </a>
                    ` : ''}
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
      </div>
    `;

    bindCopyButtons(container);

    const toggleBtn = document.getElementById('toggle-lesson-btn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const nowDone = Store.toggleLessonComplete(mod.id, lesson.id);
        showToast(nowDone ? 'Lesson marked as completed!' : 'Lesson marked incomplete');
        global.CyberLearn.Navbar.render('learn');
        renderLessonDetail(container, mod.id, lesson.id);
      });
    }

    const kcOptions = document.getElementById('kc-options');
    const kcFeedback = document.getElementById('kc-feedback');
    if (kcOptions && lesson.knowledgeCheck) {
      let answered = false;
      kcOptions.querySelectorAll('[data-kc-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const chosen = Number(btn.dataset.kcIdx);
          const correct = lesson.knowledgeCheck.correctIndex;
          kcOptions.querySelectorAll('[data-kc-idx]').forEach((b, i) => {
            b.disabled = true;
            if (i === correct) b.classList.add('correct');
            else if (i === chosen && chosen !== correct) b.classList.add('incorrect');
          });
          const passed = chosen === correct;
          if (passed) {
            Store.recordKnowledgeCheck(mod.id, lesson.id, true);
            global.CyberLearn.Navbar.render('learn');
            const topToggle = document.getElementById('toggle-lesson-btn');
            if (topToggle) {
              topToggle.className = 'btn btn-primary btn-sm';
              topToggle.innerHTML = `${icon('check', 16)}<span>Completed</span>`;
            }
          }
          kcFeedback.innerHTML = `
            <div class="callout ${passed ? 'callout-tip' : 'callout-warn'}" style="margin:0;">
              <div>
                <div class="callout-title ${passed ? 'text-green' : ''}" style="color:${passed ? 'var(--neon-green)' : 'var(--color-warning)'}">
                  ${passed ? 'Correct! Lesson marked complete.' : 'Not quite — review the explanation below:'}
                </div>
                <p class="text-muted" style="font-size:0.9rem;">${escapeHtml(lesson.knowledgeCheck.explanation)}</p>
              </div>
            </div>
          `;
        });
      });
    }
  }

  function renderLearn(container, params) {
    if (params && params[0]) {
      renderLessonDetail(container, params[0], params[1]);
    } else {
      renderModuleList(container);
    }
  }

  global.CyberLearn = global.CyberLearn || {};
  global.CyberLearn.Views = global.CyberLearn.Views || {};
  global.CyberLearn.Views.learn = renderLearn;
})(window);
