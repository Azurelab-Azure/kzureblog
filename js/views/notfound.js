/**
 * 404 视图
 */

import { icon } from '../core/icons.js';
import { setMain } from '../ui/layout.js';

export function renderNotFound() {
  setMain(`
    <div class="not-found">
      <div class="not-found-code">404</div>
      <div class="not-found-icon">${icon('search', 40)}</div>
      <h1>页面走丢了</h1>
      <p>你访问的页面不存在，或者已经被移动了。</p>
      <a class="btn btn-primary" href="#/">${icon('home', 16)}返回首页</a>
    </div>
  `);
}
