/**
 * 友联视图
 */

import { store } from '../core/store.js';
import { icon } from '../core/icons.js';
import { escapeHtml } from '../core/utils.js';
import { t, pick } from '../core/i18n.js';
import { setMain } from '../ui/layout.js';
import { pageHeader, sidebar } from '../ui/components.js';

export function renderLinks() {
  const data = store.links || {};
  const links = data.links || [];
  const cards = links.map((link) => `
    <a class="link-card" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
      <div class="link-icon">${icon(link.icon || 'globe', 24)}</div>
      <div class="link-body">
        <h3>${escapeHtml(pick(link, 'name', 'nameEn'))}${icon('external', 14)}</h3>
        <p>${escapeHtml(pick(link, 'desc', 'descEn'))}</p>
      </div>
    </a>`).join('');

  setMain(`
    ${pageHeader(t('page.links.title'), t('page.links.sub'), 'link')}
    <div class="content-layout">
      <div class="content-primary">
        <div class="link-grid">${cards}</div>
        ${data.note ? `<div class="link-note">${icon('info', 18)}<p>${escapeHtml(pick(data, 'note', 'noteEn'))}</p></div>` : ''}
      </div>
      ${sidebar()}
    </div>
  `);
}
