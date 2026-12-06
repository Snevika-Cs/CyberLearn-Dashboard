(function (global) {
  'use strict';

  function renderAbout(container) {
    const { icon } = global.CyberLearn;

    container.innerHTML = `
      <div class="view-enter">
        <div class="page-header">
          <div class="container">
            <div class="eyebrow">${icon('shield', 15)}<span>About CyberLearn</span></div>
            <h1 class="page-title">Built to Make Cybersecurity Approachable</h1>
            <p class="page-subtitle">CyberLearn is a clean, self-paced cybersecurity learning platform crafted for beginners, computer science undergraduates, and engineering students building their defensive foundations.</p>
          </div>
        </div>

        <section class="section-tight">
          <div class="container">
            <div class="grid-3" style="margin-bottom:32px;">
              <div class="card">
                <div class="module-icon-box green" style="margin-bottom:14px;">${icon('book', 20)}</div>
                <h2 style="font-size:1.15rem;margin-bottom:8px;">Plain-English Clarity</h2>
                <p class="text-muted" style="font-size:0.92rem;">Every concept—from TCP handshakes and DNS to SQL injection and bcrypt salting—is explained clearly without gatekeeping jargon.</p>
              </div>

              <div class="card">
                <div class="module-icon-box" style="margin-bottom:14px;">${icon('zap', 20)}</div>
                <h2 style="font-size:1.15rem;margin-bottom:8px;">Learn by Testing</h2>
                <p class="text-muted" style="font-size:0.92rem;">70 practice questions with instant explanations, interactive networking simulators, and a searchable Linux command library reinforce every module.</p>
              </div>

              <div class="card">
                <div class="module-icon-box green" style="margin-bottom:14px;">${icon('lock', 20)}</div>
                <h2 style="font-size:1.15rem;margin-bottom:8px;">Privacy-First Architecture</h2>
                <p class="text-muted" style="font-size:0.92rem;">No accounts, no trackers, no paid APIs, and no personal data collection. Learning progress and quiz scores stay strictly in your browser’s Local Storage.</p>
              </div>
            </div>

            <div class="grid-2">
              <div class="card">
                <h2 style="font-size:1.25rem;margin-bottom:12px;">The 3-Step CyberLearn Method</h2>
                <ol class="lesson-bullets" style="list-style:decimal;font-size:0.94rem;">
                  <li><strong>Understand the Foundation:</strong> Read concise modules with real-world analogies, sample code, and command breakdowns.</li>
                  <li><strong>Experiment Safely:</strong> Use the Networking Hub simulators and Linux Command Library to connect theory to real packet/CLI behavior.</li>
                  <li><strong>Validate &amp; Level Up:</strong> Complete 10-question quizzes, track readiness on your Dashboard, and jump into TryHackMe, PortSwigger, or picoCTF.</li>
                </ol>
              </div>

              <div class="card">
                <h2 style="font-size:1.25rem;margin-bottom:12px;">Open Static Deployment</h2>
                <p class="text-muted" style="font-size:0.94rem;margin-bottom:16px;">
                  CyberLearn is engineered with modular, zero-build HTML, CSS, and JavaScript so it deploys effortlessly on GitHub Pages, Vercel, Netlify, or any static host.
                </p>
                <div style="display:flex;flex-wrap:wrap;gap:10px;">
                  <a href="#/learn" class="btn btn-primary btn-sm">Explore Curriculum</a>
                  <a href="#/resources" class="btn btn-secondary btn-sm">View Free Academies</a>
                  <a href="https://github.com/your-username/cyberlearn" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">
                    ${icon('github', 15)}
                    <span>GitHub Template</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  global.CyberLearn = global.CyberLearn || {};
  global.CyberLearn.Views = global.CyberLearn.Views || {};
  global.CyberLearn.Views.about = renderAbout;
})(window);
