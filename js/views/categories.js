/**
 * 分类总览视图
 */

import { store } from '../core/store.js';
import { icon } from '../core/icons.js';
import { escapeHtml } from '../core/utils.js';
import { setMain } from '../ui/layout.js';
import { pageHeader, sidebar } from '../ui/components.js';

export function renderCategories() {
  const stats = store.categoryStats();
  const cards = stats.map((cat, idx) => `
    <a class="tax-card" href="#/category/${encodeURIComponent(cat.name)}">
      <div class="tax-card-index">${String(idx + 1).padStart(2, '0')}</div>
      <div class="tax-card-icon">${icon(cat.icon || 'folder', 26)}</div>
      <div class="tax-card-body">
        <h3>${escapeHtml(cat.name)}<span class="tax-count">${cat.count} 篇</span></h3>
        <p>${escapeHtml(cat.description || '')}</p>
      </div>
      <div class="tax-card-arrow">${icon('arrow-right', 20)}</div>
    </a>`).join('');

  setMain(`
    ${pageHeader('分类', `共 ${stats.length} 个分类，把文章按主题收纳`, 'grid')}
    <div class="content-layout">
      <div class="content-primary">
        <div class="tax-grid">${cards}</div>
      </div>
      ${sidebar()}
    </div>
  `);
}
