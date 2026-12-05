/**
 * 网站收藏视图：按分类展示收藏的网站
 */

import { store } from '../core/store.js';
import { icon } from '../core/icons.js';
import { escapeHtml } from '../core/utils.js';
import { t, lang, pick } from '../core/i18n.js';
import { setMain } from '../ui/layout.js';
import { pageHeader, sidebar } from '../ui/components.js';

export function renderBookmarks() {
  const data = store.bookmarks || {};
  const bookmarks = data.bookmarks || [];

  const groups = {};
  bookmarks.forEach((bm) => {
    const cat = pick(bm, 'category', 'categoryEn') || 'Other';
    (groups[cat] ||= []).push(bm);
  });

  const content = Object.entries(groups).map(([cat, items]) => `
    <section class="bookmark-group">
      <h2 class="bookmark-group-title">${icon('bookmark', 18)}${escapeHtml(cat)}</h2>
      <div class="link-grid">
        ${items.map((bm) => `
          <a class="link-card" href="${escapeHtml(bm.url)}" target="_blank" rel="noopener noreferrer">
            <div class="link-icon">${icon(bm.icon || 'globe', 24)}</div>
            <div class="link-body">
              <h3>${escapeHtml(pick(bm, 'name', 'nameEn'))}${icon('external', 14)}</h3>
              <p>${escapeHtml(pick(bm, 'desc', 'descEn'))}</p>
            </div>
          </a>`).join('')}
      </div>
    </section>`).join('');

  setMain(`
    ${pageHeader(t('page.bookmarks.title'), t('page.bookmarks.sub'), 'bookmark')}
    <div class="content-layout">
      <div class="content-primary">
        <div class="link-note">${icon('info', 18)}<p>${escapeHtml(pick(data, 'note', 'noteEn') || t('page.bookmarks.note'))}</p></div>
        ${content}
      </div>
      ${sidebar()}
    </div>
  `);
}
