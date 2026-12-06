(function (global) {
  'use strict';

  let isOpen = false;
  let query = '';

  function buildSearchIndex() {
    const { MODULES, COMMANDS, NETWORKING_TOPICS, QUIZZES, RESOURCES } = global.CyberLearn;
    const items = [];

    MODULES.forEach((mod) => {
      items.push({
        type: 'Module',
        title: mod.title,
        subtitle: mod.summary,
        href: `#/learn/${mod.id}`,
        keywords: `${mod.title} ${mod.summary} ${mod.outcomes.join(' ')}`
      });
      mod.lessons.forEach((lesson) => {
        items.push({
          type: 'Lesson',
          title: lesson.title,
          subtitle: `${mod.shortTitle} • ${lesson.duration}`,
          href: `#/learn/${mod.id}/${lesson.id}`,
          keywords: `${lesson.title} ${lesson.explanation} ${lesson.keyPoints.join(' ')}`
        });
      });
    });

    COMMANDS.forEach((cmd) => {
      items.push({
        type: 'Linux Command',
        title: cmd.name,
        subtitle: `${cmd.category} — ${cmd.description}`,
        href: `#/commands?q=${encodeURIComponent(cmd.name)}`,
        keywords: `${cmd.name} ${cmd.category} ${cmd.description} ${cmd.example}`
      });
    });

    NETWORKING_TOPICS.forEach((topic) => {
      items.push({
        type: 'Networking Hub',
        title: topic.title,
        subtitle: topic.summary,
        href: `#/networking`,
        keywords: `${topic.title} ${topic.summary} ${topic.details.join(' ')}`
      });
    });

    QUIZZES.forEach((quiz) => {
      items.push({
        type: 'Practice Quiz',
        title: quiz.title,
        subtitle: `10 Questions • ${quiz.difficulty}`,
        href: `#/practice/${quiz.id}`,
        keywords: `${quiz.title} ${quiz.description}`
      });
    });

    RESOURCES.forEach((res) => {
      items.push({
        type: 'Resource',
        title: res.name,
        subtitle: res.tagline,
        href: `#/resources`,
        keywords: `${res.name} ${res.category} ${res.tagline}`
      });
    });

    return items;
  }

  function renderResults(items) {
    const { escapeHtml } = global.CyberLearn.UI;
    const { icon } = global.CyberLearn;
    const q = query.trim().toLowerCase();
    const matched = q
      ? items.filter((it) => it.keywords.toLowerCase().includes(q) || it.title.toLowerCase().includes(q)).slice(0, 12)
      : items.slice(0, 8);

    if (!matched.length) {
      return `
        <div style="text-align:center;padding:32px 12px;color:var(--text-muted);">
          No matches found for "<strong>${escapeHtml(query)}</strong>". Try searching "chmod", "SQL", "DNS", or "Python".
        </div>
      `;
    }

    return matched.map((item) => `
      <a href="${escapeHtml(item.href)}" class="search-result-item" data-search-link="1">
        <div style="min-width:0;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:3px;">
            <span class="badge badge-blue">${escapeHtml(item.type)}</span>
            <strong style="font-size:0.96rem;color:var(--text-primary);">${escapeHtml(item.title)}</strong>
          </div>
          <div class="text-muted" style="font-size:0.84rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
            ${escapeHtml(item.subtitle)}
          </div>
        </div>
        ${icon('arrowRight', 16)}
      </a>
    `).join('');
  }

  function render() {
    const root = document.getElementById('modal-root');
    if (!root) return;
    if (!isOpen) {
      root.innerHTML = '';
      return;
    }

    const { icon } = global.CyberLearn;
    const { escapeHtml } = global.CyberLearn.UI;
    const items = buildSearchIndex();

    root.innerHTML = `
      <div class="modal-backdrop" id="search-backdrop" role="dialog" aria-modal="true" aria-label="Global Search">
        <div class="modal-panel">
          <div class="modal-header">
            <div style="display:flex;align-items:center;gap:10px;font-weight:600;">
              ${icon('search', 18)}
              <span>Search CyberLearn</span>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" id="close-search-btn" aria-label="Close search">
              ${icon('close', 18)}
            </button>
          </div>
          <div class="modal-body">
            <div class="input-wrap">
              <span class="input-icon">${icon('search', 17)}</span>
              <input
                type="search"
                id="global-search-input"
                class="input-field has-icon"
                placeholder="Search modules, Linux commands, DNS, XSS, quizzes..."
                value="${escapeHtml(query)}"
                autocomplete="off"
              />
            </div>
            <div class="search-results-list" id="global-search-results">
              ${renderResults(items)}
            </div>
          </div>
        </div>
      </div>
    `;

    const input = document.getElementById('global-search-input');
    const resultsBox = document.getElementById('global-search-results');
    const backdrop = document.getElementById('search-backdrop');
    const closeBtn = document.getElementById('close-search-btn');

    if (input) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
      input.addEventListener('input', (e) => {
        query = e.target.value;
        resultsBox.innerHTML = renderResults(items);
        bindResultLinks();
      });
    }

    function bindResultLinks() {
      resultsBox.querySelectorAll('[data-search-link]').forEach((el) => {
        el.addEventListener('click', () => close());
      });
    }
    bindResultLinks();

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) close();
      });
    }
  }

  function open() {
    isOpen = true;
    render();
  }

  function close() {
    isOpen = false;
    query = '';
    render();
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (isOpen) close(); else open();
    } else if (e.key === 'Escape' && isOpen) {
      close();
    }
  });

  global.CyberLearn = global.CyberLearn || {};
  global.CyberLearn.SearchModal = { open, close };
})(window);
