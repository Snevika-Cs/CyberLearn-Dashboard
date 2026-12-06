(function (global) {
  'use strict';

  function buildMixedQuiz() {
    const { QUIZZES } = global.CyberLearn;
    const pool = [];
    QUIZZES.forEach((quiz) => {
      quiz.questions.forEach((item) => {
        pool.push({ ...item, source: quiz.title });
      });
    });
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = pool[i];
      pool[i] = pool[j];
      pool[j] = tmp;
    }
    return {
      id: 'quiz-mixed-challenge',
      moduleId: null,
      title: 'Mixed Cybersecurity Challenge',
      description: '10 randomized questions across networking, Linux, Python, web security, cryptography, and OS defence.',
      difficulty: 'Mixed',
      questions: pool.slice(0, 10)
    };
  }

  function renderQuizHub(container) {
    const { QUIZZES, Store, UI, icon } = global.CyberLearn;
    const { escapeHtml } = UI;
    const scores = Store.getState().quizScores;

    container.innerHTML = `
      <div class="view-enter">
        <div class="page-header">
          <div class="container">
            <div class="eyebrow">${icon('zap', 15)}<span>Knowledge Validation</span></div>
            <h1 class="page-title">Practice Quizzes</h1>
            <p class="page-subtitle">Every quiz has 10 focused multiple-choice questions with instant answer feedback, score calculation, and clear explanations.</p>
          </div>
        </div>

        <section class="section-tight">
          <div class="container">
            <div class="card card-glow-green" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px;margin-bottom:28px;border-color:var(--border-accent-green);">
              <div>
                <span class="badge badge-green" style="margin-bottom:10px;">Challenge Mode</span>
                <h2 style="font-size:1.4rem;margin-bottom:6px;">Mixed 10-Question Cybersecurity Challenge</h2>
                <p class="text-muted">Test yourself across all 7 domains with a fresh random set of 10 questions every run.</p>
              </div>
              <a href="#/practice/quiz-mixed-challenge" class="btn btn-primary btn-lg">
                ${icon('zap', 18)}
                <span>Start Mixed Quiz</span>
              </a>
            </div>

            <div class="grid-3">
              ${QUIZZES.map((quiz) => {
                const record = scores[quiz.id];
                return `
                  <article class="card card-interactive module-card">
                    <div>
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;">
                        <span class="badge ${quiz.difficulty === 'Beginner' ? 'badge-green' : 'badge-blue'}">${escapeHtml(quiz.difficulty)}</span>
                        <span class="font-mono text-muted" style="font-size:0.8rem;">10 Questions</span>
                      </div>
                      <h3 style="font-size:1.15rem;margin-bottom:8px;">${escapeHtml(quiz.title)}</h3>
                      <p class="text-muted" style="font-size:0.9rem;margin-bottom:16px;">${escapeHtml(quiz.description)}</p>
                    </div>
                    <div>
                      <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.84rem;margin-bottom:10px;">
                        <span class="text-muted">Best Score</span>
                        <strong class="font-mono ${record ? 'text-green' : 'text-dim'}">
                          ${record ? `${record.bestScore}/${record.total} (${record.bestPercentage}%)` : 'Not attempted'}
                        </strong>
                      </div>
                      <div class="progress-track" style="margin-bottom:14px;">
                        <div class="progress-fill" style="width:${record ? record.bestPercentage : 0}%"></div>
                      </div>
                      <a href="#/practice/${escapeHtml(quiz.id)}" class="btn btn-secondary" style="width:100%;">
                        <span>${record ? 'Retake Quiz' : 'Start Quiz'}</span>
                        ${icon('arrowRight', 16)}
                      </a>
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderQuizRunner(container, quizId) {
    const { QUIZZES, Store, UI, icon } = global.CyberLearn;
    const { escapeHtml } = UI;

    const quiz = quizId === 'quiz-mixed-challenge'
      ? buildMixedQuiz()
      : QUIZZES.find((q) => q.id === quizId);

    if (!quiz) {
      renderQuizHub(container);
      return;
    }

    let currentIdx = 0;
    let score = 0;
    const answers = [];
    let currentAnswered = false;

    function renderQuestion() {
      const qObj = quiz.questions[currentIdx];
      const total = quiz.questions.length;
      const pct = Math.round(((currentIdx + (currentAnswered ? 1 : 0)) / total) * 100);

      container.innerHTML = `
        <div class="view-enter">
          <div class="page-header">
            <div class="container">
              <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px;">
                <a href="#/practice" class="btn btn-ghost btn-sm">
                  ${icon('arrowLeft', 15)}
                  <span>All Practice Quizzes</span>
                </a>
                <span class="badge badge-blue">Score: ${score} / ${total}</span>
              </div>
              <h1 class="page-title">${escapeHtml(quiz.title)}</h1>
            </div>
          </div>

          <section class="section-tight">
            <div class="container">
              <div class="quiz-shell card">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;font-size:0.88rem;">
                  <span class="font-mono text-blue">Question ${currentIdx + 1} of ${total}</span>
                  <span class="text-muted">${pct}% complete</span>
                </div>
                <div class="progress-track" style="margin-bottom:24px;">
                  <div class="progress-fill" style="width:${pct}%"></div>
                </div>

                <h2 style="font-size:1.3rem;margin-bottom:20px;line-height:1.4;">${escapeHtml(qObj.q)}</h2>

                <div style="display:grid;gap:11px;" id="quiz-options-list">
                  ${qObj.options.map((opt, i) => `
                    <button type="button" class="quiz-option" data-opt-idx="${i}">
                      <span class="quiz-option-key">${String.fromCharCode(65 + i)}</span>
                      <span>${escapeHtml(opt)}</span>
                    </button>
                  `).join('')}
                </div>

                <div id="quiz-feedback-area" style="margin-top:20px;"></div>
              </div>
            </div>
          </section>
        </div>
      `;

      const optionsList = document.getElementById('quiz-options-list');
      const feedbackArea = document.getElementById('quiz-feedback-area');

      optionsList.querySelectorAll('[data-opt-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (currentAnswered) return;
          currentAnswered = true;
          const selected = Number(btn.dataset.optIdx);
          const isCorrect = selected === qObj.answer;
          if (isCorrect) score += 1;

          answers.push({
            question: qObj.q,
            options: qObj.options,
            selected,
            correct: qObj.answer,
            isCorrect,
            explanation: qObj.explanation
          });

          optionsList.querySelectorAll('[data-opt-idx]').forEach((b, idx) => {
            b.disabled = true;
            if (idx === qObj.answer) b.classList.add('correct');
            else if (idx === selected && !isCorrect) b.classList.add('incorrect');
          });

          const isLast = currentIdx === total - 1;
          feedbackArea.innerHTML = `
            <div class="callout ${isCorrect ? 'callout-tip' : 'callout-warn'}" style="margin-top:0;">
              <div>
                <div class="callout-title" style="color:${isCorrect ? 'var(--neon-green)' : 'var(--color-warning)'}">
                  ${isCorrect ? 'Correct Answer!' : `Incorrect — Correct option is ${String.fromCharCode(65 + qObj.answer)}`}
                </div>
                <p class="text-muted" style="font-size:0.93rem;">${escapeHtml(qObj.explanation)}</p>
              </div>
            </div>
            <div style="display:flex;justify-content:flex-end;margin-top:16px;">
              <button type="button" id="quiz-next-btn" class="btn btn-primary">
                <span>${isLast ? 'View Final Score' : 'Next Question'}</span>
                ${icon('arrowRight', 16)}
              </button>
            </div>
          `;

          document.getElementById('quiz-next-btn').addEventListener('click', () => {
            if (isLast) {
              Store.recordQuizScore(quiz.id, score, total);
              global.CyberLearn.Navbar.render('practice');
              renderSummary();
            } else {
              currentIdx += 1;
              currentAnswered = false;
              renderQuestion();
            }
          });
        });
      });
    }

    function renderSummary() {
      const total = quiz.questions.length;
      const pct = Math.round((score / total) * 100);
      const tier = pct >= 80 ? 'Defender Elite' : pct >= 60 ? 'Solid Progress' : 'Keep Practicing';
      const tierClass = pct >= 80 ? 'badge-green' : pct >= 60 ? 'badge-blue' : 'badge-amber';

      container.innerHTML = `
        <div class="view-enter">
          <section class="section-tight">
            <div class="container">
              <div class="quiz-shell">
                <div class="card" style="text-align:center;padding:36px 24px;margin-bottom:24px;">
                  <span class="badge ${tierClass}" style="margin-bottom:14px;">${tier}</span>
                  <h1 style="font-size:2rem;margin-bottom:8px;">${escapeHtml(quiz.title)} Complete</h1>
                  <div class="stat-value text-gradient" style="font-size:3rem;margin:12px 0;">${score} / ${total} (${pct}%)</div>
                  <p class="text-muted" style="max-width:520px;margin:0 auto 24px;">
                    Your score has been saved locally to your browser dashboard. Review every explanation below to lock in the concepts.
                  </p>
                  <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;">
                    <button type="button" id="retake-quiz-btn" class="btn btn-primary">
                      ${icon('zap', 16)}
                      <span>Retake Quiz</span>
                    </button>
                    <a href="#/dashboard" class="btn btn-secondary">
                      ${icon('dashboard', 16)}
                      <span>View Dashboard</span>
                    </a>
                    <a href="#/practice" class="btn btn-ghost">All Quizzes</a>
                  </div>
                </div>

                <h3 style="margin-bottom:14px;">Answer Review (10 Questions)</h3>
                <div style="display:grid;gap:12px;">
                  ${answers.map((item, idx) => `
                    <div class="card" style="padding:18px 20px;border-color:${item.isCorrect ? 'rgba(0,245,155,0.28)' : 'rgba(248,113,113,0.3)'};">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;">
                        <span class="font-mono" style="font-size:0.8rem;color:var(--text-muted);">Question ${idx + 1}</span>
                        <span class="badge ${item.isCorrect ? 'badge-green' : 'badge-danger'}">${item.isCorrect ? 'Correct' : 'Incorrect'}</span>
                      </div>
                      <p style="font-weight:600;margin-bottom:8px;">${escapeHtml(item.question)}</p>
                      <p style="font-size:0.88rem;margin-bottom:6px;">
                        <span class="text-muted">Your answer:</span>
                        <span style="color:${item.isCorrect ? 'var(--neon-green)' : 'var(--color-danger)'};">${escapeHtml(item.options[item.selected])}</span>
                      </p>
                      ${!item.isCorrect ? `
                        <p style="font-size:0.88rem;margin-bottom:6px;">
                          <span class="text-muted">Correct answer:</span>
                          <span class="text-green">${escapeHtml(item.options[item.correct])}</span>
                        </p>
                      ` : ''}
                      <p class="text-muted" style="font-size:0.86rem;">${escapeHtml(item.explanation)}</p>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </section>
        </div>
      `;

      document.getElementById('retake-quiz-btn').addEventListener('click', () => {
        renderQuizRunner(container, quizId);
      });
    }

    renderQuestion();
  }

  function renderPractice(container, params) {
    if (params && params[0]) {
      renderQuizRunner(container, params[0]);
    } else {
      renderQuizHub(container);
    }
  }

  global.CyberLearn = global.CyberLearn || {};
  global.CyberLearn.Views = global.CyberLearn.Views || {};
  global.CyberLearn.Views.practice = renderPractice;
})(window);
