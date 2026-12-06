(function (global) {
  'use strict';

  function renderFooter() {
    const root = document.getElementById('footer-root');
    if (!root) return;
    const { icon } = global.CyberLearn;

    root.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="#/home" class="brand-logo" style="margin-bottom:12px;">
                <span class="brand-mark">${icon('shield', 20)}</span>
                <span class="brand-wordmark">Cyber<span>Learn</span></span>
              </a>
              <p class="text-muted" style="font-size:0.92rem;max-width:340px;margin-bottom:16px;">
                A beginner-friendly cybersecurity education platform built for engineering students and aspiring defenders. Zero paywalls, zero tracking—100% browser-local progress.
              </p>
              <a href="https://github.com/your-username/cyberlearn" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                ${icon('github', 16)}
                <span>GitHub Repository</span>
                ${icon('external', 14)}
              </a>
            </div>

            <div>
              <h4 class="footer-heading">Platform</h4>
              <div class="footer-links">
                <a href="#/home" class="footer-link">Home</a>
                <a href="#/learn" class="footer-link">Learning Modules</a>
                <a href="#/practice" class="footer-link">Practice Quizzes</a>
                <a href="#/dashboard" class="footer-link">User Dashboard</a>
              </div>
            </div>

            <div>
              <h4 class="footer-heading">Interactive Labs</h4>
              <div class="footer-links">
                <a href="#/commands" class="footer-link">Linux Command Library</a>
                <a href="#/networking" class="footer-link">Networking Hub</a>
                <a href="#/resources" class="footer-link">Learning Resources</a>
                <a href="#/about" class="footer-link">About CyberLearn</a>
              </div>
            </div>

            <div>
              <h4 class="footer-heading">External Academies</h4>
              <div class="footer-links">
                <a href="https://tryhackme.com" target="_blank" rel="noopener noreferrer" class="footer-link">TryHackMe ${icon('external', 13)}</a>
                <a href="https://portswigger.net/web-security" target="_blank" rel="noopener noreferrer" class="footer-link">PortSwigger Academy ${icon('external', 13)}</a>
                <a href="https://www.netacad.com" target="_blank" rel="noopener noreferrer" class="footer-link">Cisco NetAcad ${icon('external', 13)}</a>
                <a href="https://picoctf.org" target="_blank" rel="noopener noreferrer" class="footer-link">picoCTF ${icon('external', 13)}</a>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; 2026 CyberLearn. Open educational portfolio project for digital defence.</span>
            <span>Progress saved locally in your browser &bull; No personal data collected</span>
          </div>
        </div>
      </footer>
    `;
  }

  global.CyberLearn = global.CyberLearn || {};
  global.CyberLearn.Footer = { render: renderFooter };
})(window);
