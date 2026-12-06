(function (global) {
  'use strict';

  const escapeMap = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  };

  function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, (ch) => escapeMap[ch]);
  }

  function showToast(message) {
    const root = document.getElementById('toast-root');
    if (!root) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `${global.CyberLearn.icon('check', 16)}<span>${escapeHtml(message)}</span>`;
    root.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 180ms ease';
      setTimeout(() => toast.remove(), 200);
    }, 2200);
  }

  async function copyText(text, triggerBtn) {
    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch (_) {
      copied = false;
    }

    if (!copied) {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        copied = document.execCommand('copy');
      } catch (_) {
        copied = false;
      }
      area.remove();
    }

    if (copied) {
      showToast('Copied to clipboard');
      if (triggerBtn) {
        const origHtml = triggerBtn.innerHTML;
        triggerBtn.classList.add('copied');
        triggerBtn.innerHTML = `${global.CyberLearn.icon('check', 14)}<span>Copied</span>`;
        setTimeout(() => {
          triggerBtn.classList.remove('copied');
          triggerBtn.innerHTML = origHtml;
        }, 1600);
      }
    } else {
      showToast('Select and copy manually');
    }
  }

  function renderCodeWindow(code, lang) {
    const id = 'code_' + Math.random().toString(36).slice(2, 9);
    return `
      <div class="code-window">
        <div class="code-window-header">
          <div class="code-dots">
            <span class="code-dot"></span>
            <span class="code-dot"></span>
            <span class="code-dot"></span>
            <span class="code-lang">${escapeHtml(lang || 'bash')}</span>
          </div>
          <button type="button" class="copy-btn" data-copy-target="${id}" aria-label="Copy code">
            ${global.CyberLearn.icon('copy', 14)}
            <span>Copy</span>
          </button>
        </div>
        <pre class="code-body" id="${id}">${escapeHtml(code)}</pre>
      </div>
    `;
  }

  function renderModuleCard(mod, progress) {
    const iconFn = global.CyberLearn.icon;
    const isGreen = mod.accent === 'green';
    return `
      <article class="card card-interactive ${isGreen ? 'card-glow-green' : ''} module-card">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px;">
            <div class="module-icon-box ${isGreen ? 'green' : ''}">
              ${iconFn(mod.icon, 22)}
            </div>
            <span class="badge ${mod.level === 'Beginner' ? 'badge-green' : 'badge-blue'}">${escapeHtml(mod.level)}</span>
          </div>
          <h3 style="font-size:1.18rem;margin-bottom:8px;">${escapeHtml(mod.title)}</h3>
          <p class="text-muted" style="font-size:0.92rem;margin-bottom:14px;">${escapeHtml(mod.summary)}</p>
          <div class="module-meta" style="margin-bottom:14px;">
            <span>${mod.lessons.length} lessons</span>
            <span>•</span>
            <span>${escapeHtml(mod.duration)}</span>
            <span>•</span>
            <span class="${progress.percent === 100 ? 'text-green' : ''}">${progress.completed}/${progress.total} done</span>
          </div>
        </div>
        <div>
          <div class="progress-track" style="margin-bottom:14px;">
            <div class="progress-fill" style="width:${progress.percent}%"></div>
          </div>
          <a href="#/learn/${escapeHtml(mod.id)}" class="btn btn-secondary" style="width:100%;">
            <span>${progress.completed > 0 && progress.percent < 100 ? 'Continue Module' : progress.percent === 100 ? 'Review Module' : 'Start Module'}</span>
            ${iconFn('arrowRight', 16)}
          </a>
        </div>
      </article>
    `;
  }

  function bindCopyButtons(container) {
    const scope = container || document;
    scope.querySelectorAll('[data-copy-target]').forEach((btn) => {
      if (btn.dataset.copyBound) return;
      btn.dataset.copyBound = '1';
      btn.addEventListener('click', () => {
        const targetEl = document.getElementById(btn.dataset.copyTarget);
        if (targetEl) copyText(targetEl.textContent, btn);
      });
    });

    scope.querySelectorAll('[data-copy-text]').forEach((btn) => {
      if (btn.dataset.copyBound) return;
      btn.dataset.copyBound = '1';
      btn.addEventListener('click', () => {
        copyText(btn.dataset.copyText, btn);
      });
    });
  }

  global.CyberLearn = global.CyberLearn || {};
  global.CyberLearn.UI = {
    escapeHtml,
    showToast,
    copyText,
    renderCodeWindow,
    renderModuleCard,
    bindCopyButtons
  };
})(window);
