/**
 * 分类总览视图：按组合分组展示分类
 */

import { store } from '../core/store.js';
import { icon } from '../core/icons.js';
import { escapeHtml } from '../core/utils.js';
import { t, pick } from '../core/i18n.js';
import { setMain } from '../ui/layout.js';
import { pageHeader, sidebar } from '../ui/components.js';

export function renderCategories() {
  const stats = store.categoryStats();
  const byName = new Map(stats.map((c) => [c.name, c]));
  const groups = store.groupStats();
  const used = new Set();

  const groupHtml = groups.map((group, gi) => {
    const cats = (group.categories || []).map((name) => byName.get(name)).filter(Boolean);
    cats.forEach((c) => used.add(c.name));
    if (!cats.length) return '';

    const cards = cats.map((cat) => `
      <a class="tax-card" href="#/category/${encodeURIComponent(cat.name)}">
        <div class="tax-card-index">${String(gi + 1).padStart(2, '0')}</div>
        <div class="tax-card-icon">${icon(cat.icon || 'folder', 26)}</div>
        <div class="tax-card-body">
          <h3>${escapeHtml(pick(cat, 'name', 'nameEn'))}<span class="tax-count">${cat.count} ${t('label.articles')}</span></h3>
          <p>${escapeHtml(pick(cat, 'description', 'descriptionEn'))}</p>
        </div>
        <div class="tax-card-arrow">${icon('arrow-right', 20)}</div>
      </a>`).join('');

    const groupCount = group.count;
    return `
      <section class="category-group">
        <div class="category-group-head">
          <div class="category-group-icon">${icon(group.icon || 'layers', 22)}</div>
          <div class="category-group-text">
            <h2>${escapeHtml(pick(group, 'name', 'nameEn'))}<span class="tax-count">${groupCount} ${t('label.articles')}</span></h2>
            <p>${escapeHtml(pick(group, 'description', 'descriptionEn'))}</p>
          </div>
          <a class="category-group-link" href="#/group/${encodeURIComponent(group.name)}">${t('action.viewGroup')} ${icon('arrow-right', 16)}</a>
        </div>
        <div class="tax-grid">${cards}</div>
      </section>`;
  }).join('');

  const orphans = stats.filter((c) => !used.has(c.name));
  const orphanHtml = orphans.length
    ? `<section class="category-group">
        <div class="category-group-head">
          <div class="category-group-icon">${icon('folder', 22)}</div>
          <div class="category-group-text"><h2>${t('group.other')}</h2><p>${t('group.otherSub')}</p></div>
        </div>
        <div class="tax-grid">${orphans.map((cat) => `
          <a class="tax-card" href="#/category/${encodeURIComponent(cat.name)}">
            <div class="tax-card-icon">${icon(cat.icon || 'folder', 26)}</div>
            <div class="tax-card-body">
              <h3>${escapeHtml(pick(cat, 'name', 'nameEn'))}<span class="tax-count">${cat.count} ${t('label.articles')}</span></h3>
              <p>${escapeHtml(pick(cat, 'description', 'descriptionEn'))}</p>
            </div>
            <div class="tax-card-arrow">${icon('arrow-right', 20)}</div>
          </a>`).join('')}</div>
      </section>`
    : '';

  setMain(`
    ${pageHeader(t('page.categories.title'), t('page.categories.sub', { n: stats.length }), 'grid')}
    <div class="content-layout">
      <div class="content-primary">
        ${groupHtml}
        ${orphanHtml}
      </div>
      ${sidebar()}
    </div>
  `);
}
