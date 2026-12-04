/**
 * 组合视图：展示某个组合下的全部分类与文章
 */

import { store } from '../core/store.js';
import { icon } from '../core/icons.js';
import { escapeHtml } from '../core/utils.js';
import { setMain } from '../ui/layout.js';
import { pageHeader, postCard, breadcrumb, sidebar } from '../ui/components.js';

export function renderGroup(params) {
  const name = params.name;
  const group = store.groups.find((g) => g.name === name);

  if (!group) {
    setMain(`<div class="not-found">${icon('file-text', 48)}<h1>组合不存在</h1><p>没有找到「${escapeHtml(name || '')}」组合。</p><a class="btn btn-primary" href="#/categories">返回分类</a></div>`);
    return;
  }

  const posts = store.getPostsByGroup(name);
  const stats = store.categoryStats();
  const byName = new Map(stats.map((c) => [c.name, c]));

  const catChips = (group.categories || []).map((catName) => {
    const cat = byName.get(catName);
    if (!cat || !cat.count) return '';
    return `<a class="chip chip-category" href="#/category/${encodeURIComponent(catName)}">${icon('folder', 13)}${escapeHtml(catName)} <span class="count">${cat.count}</span></a>`;
  }).join('');

  setMain(`
    ${breadcrumb([
      { label: '首页', href: '#/' },
      { label: '分类', href: '#/categories' },
      { label: group.name }
    ])}
    ${pageHeader(group.name, group.description || `「${group.name}」组合下的全部文章`, group.icon || 'layers')}
    <div class="content-layout">
      <div class="content-primary">
        <div class="group-summary">
          <span>${icon('layers', 15)}收录 ${posts.length} 篇文章</span>
          <div class="group-cats">${catChips}</div>
        </div>
        <div class="post-list">
          ${posts.length ? posts.map(postCard).join('') : `<div class="empty-state">${icon('file-text', 36)}<p>这个组合下还没有文章</p></div>`}
        </div>
      </div>
      ${sidebar()}
    </div>
  `);
}
