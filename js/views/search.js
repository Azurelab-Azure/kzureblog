/**
 * 搜索视图：输入关键词，实时展示匹配的文章
 */

import { icon } from '../core/icons.js';
import { escapeHtml, debounce } from '../core/utils.js';
import { search, highlight } from '../core/search.js';
import { t, pick } from '../core/i18n.js';
import { setMain } from '../ui/layout.js';
import { pageHeader, sidebar, emptyState } from '../ui/components.js';

export function renderSearch() {
  setMain(`
    ${pageHeader(t('page.search.title'), t('page.search.sub'), 'search')}
    <div class="content-layout">
      <div class="content-primary">
        <div class="search-panel">
          <div class="search-field">
            ${icon('search', 20)}
            <input id="search-input" type="search" placeholder="${t('page.search.placeholder')}" autocomplete="off" aria-label="${t('nav.search')}">
            <kbd class="search-kbd">↵</kbd>
          </div>
        </div>
        <div class="search-meta" id="search-meta"></div>
        <div class="search-results" id="search-results">
          <div class="search-placeholder">${icon('target', 32)}<p>${t('page.search.hint')}</p><span>${t('page.search.hintSub')}</span></div>
        </div>
      </div>
      ${sidebar()}
    </div>
  `);

  const input = document.getElementById('search-input');
  const meta = document.getElementById('search-meta');
  const results = document.getElementById('search-results');

  const renderResults = async (query) => {
    const q = query.trim();
    if (!q) {
      meta.textContent = '';
      results.innerHTML = `<div class="search-placeholder">${icon('target', 32)}<p>${t('page.search.hint')}</p><span>${t('page.search.hintSub')}</span></div>`;
      return;
    }

    meta.textContent = t('label.searching');
    const list = await search(q);

    if (!list.length) {
      meta.textContent = '';
      results.innerHTML = `<div class="search-no-result">${icon('search', 36)}<p>${t('page.search.noResult', { q: escapeHtml(q) })}</p><span>${t('page.search.tryAnother')}</span></div>`;
      return;
    }

    meta.textContent = t('page.search.result', { n: list.length });
    results.innerHTML = list.map(({ post, snippet }) => {
      const tags = (post.tags || []).slice(0, 3)
        .map((t) => `<span class="chip chip-static">${icon('hash', 12)}${escapeHtml(t)}</span>`).join('');
      return `
        <article class="search-result">
          <h2 class="search-result-title"><a href="#/post/${encodeURIComponent(post.id)}">${highlight(post.title, q)}</a></h2>
          <p class="search-result-snippet">${highlight(snippet, q)}</p>
          <div class="search-result-footer">
            <time>${escapeHtml(post.date)}</time>
            <div class="search-result-tags">${tags}</div>
          </div>
        </article>`;
    }).join('');
  };

  input.addEventListener('input', debounce((e) => renderResults(e.target.value), 220));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      renderResults(input.value);
    }
  });

  const params = new URLSearchParams((location.hash.split('?')[1] || ''));
  const initial = params.get('q') || '';
  if (initial) {
    input.value = initial;
    renderResults(initial);
  } else {
    setTimeout(() => input.focus(), 0);
  }
}
