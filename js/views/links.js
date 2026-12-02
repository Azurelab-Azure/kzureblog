/**
 * 友联视图
 */

import { store } from '../core/store.js';
import { icon } from '../core/icons.js';
import { escapeHtml } from '../core/utils.js';
import { setMain } from '../ui/layout.js';
import { pageHeader, sidebar } from '../ui/components.js';

export function renderLinks() {
  const data = store.links || {};
  const links = data.links || [];
  const cards = links.map((link) => `
    <a class="link-card" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
      <div class="link-icon">${icon(link.icon || 'globe', 24)}</div>
      <div class="link-body">
        <h3>${escapeHtml(link.name)}${icon('external', 14)}</h3>
        <p>${escapeHtml(link.desc || '')}</p>
      </div>
    </a>`).join('');

  setMain(`
    ${pageHeader('友联', '一些值得常去的站点', 'link')}
    <div class="content-layout">
      <div class="content-primary">
        <div class="link-grid">${cards}</div>
        ${data.note ? `<div class="link-note">${icon('info', 18)}<p>${escapeHtml(data.note)}</p></div>` : ''}
      </div>
      ${sidebar()}
    </div>
  `);
}
