/**
 * 标签详情视图：某个标签下的文章列表
 */

import { store } from '../core/store.js';
import { setMain } from '../ui/layout.js';
import { pageHeader, postList, breadcrumb, sidebar } from '../ui/components.js';

export function renderTag(params) {
  const name = params.name;
  const posts = store.getPostsByTag(name);

  setMain(`
    ${breadcrumb([
      { label: '首页', href: '#/' },
      { label: '标签', href: '#/tags' },
      { label: name || '' }
    ])}
    ${pageHeader(`# ${name || ''}`, `标签「${name || ''}」下的全部文章`, 'tag')}
    <div class="content-layout">
      <div class="content-primary">
        ${postList(posts)}
      </div>
      ${sidebar()}
    </div>
  `);
}
