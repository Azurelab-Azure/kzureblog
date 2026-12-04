/**
 * 分类详情视图：某个分类下的文章列表
 */

import { store } from '../core/store.js';
import { icon } from '../core/icons.js';
import { escapeHtml } from '../core/utils.js';
import { setMain } from '../ui/layout.js';
import { pageHeader, postList, breadcrumb, sidebar } from '../ui/components.js';

export function renderCategory(params) {
  const name = params.name;
  const cat = store.categories.find((c) => c.name === name);
  const posts = store.getPostsByCategory(name);
  const group = store.getGroupOfCategory(name);

  const crumbs = [
    { label: '首页', href: '#/' },
    { label: '分类', href: '#/categories' }
  ];
  if (group) crumbs.push({ label: group.name, href: `#/group/${encodeURIComponent(group.name)}` });
  crumbs.push({ label: name || '' });

  setMain(`
    ${breadcrumb(crumbs)}
    ${pageHeader(name || '分类', cat?.description || `分类「${name || ''}」下的全部文章`, cat?.icon || 'folder')}
    <div class="content-layout">
      <div class="content-primary">
        ${posts.length ? `<div class="group-summary"><span>${icon('layers', 15)}共 ${posts.length} 篇文章</span></div>` : ''}
        ${postList(posts)}
      </div>
      ${sidebar()}
    </div>
  `);
}
