/**
 * 标签总览视图
 */

import { store } from '../core/store.js';
import { icon } from '../core/icons.js';
import { escapeHtml } from '../core/utils.js';
import { setMain } from '../ui/layout.js';
import { pageHeader, sidebar } from '../ui/components.js';

export function renderTags() {
  const stats = store.tagStats();
  const max = Math.max(...stats.map((t) => t.count), 1);
  const tags = stats.map((tag) => {
    const scale = 0.9 + (tag.count / max) * 0.5;
    return `<a class="tag-cloud-item" style="font-size:${scale.toFixed(2)}rem" href="#/tag/${encodeURIComponent(tag.name)}">
      ${icon('hash', 14)}<span>${escapeHtml(tag.name)}</span><sup>${tag.count}</sup>
    </a>`;
  }).join('');

  setMain(`
    ${pageHeader('标签', `共 ${stats.length} 个标签，点击查看详情`, 'tag')}
    <div class="content-layout">
      <div class="content-primary">
        <div class="tag-cloud-large">${tags}</div>
      </div>
      ${sidebar()}
    </div>
  `);
}
