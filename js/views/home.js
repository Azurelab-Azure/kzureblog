/**
 * 首页视图：Hero + 精选 + 文章列表
 */

import { store } from '../core/store.js';
import { escapeHtml } from '../core/utils.js';
import { icon } from '../core/icons.js';
import { setMain } from '../ui/layout.js';
import { postList, sidebar } from '../ui/components.js';

const PAGE_SIZE = 6;

export function renderHome(params, path) {
  const site = store.site;
  const hero = site?.hero || {};
  const titleLines = String(hero.title || '').split('\n');
  const heroTitle = titleLines.map((line) => escapeHtml(line)).join('<br>');

  // 解析页码
  let page = 1;
  const pageMatch = path.match(/\/page\/(\d+)/);
  if (pageMatch) page = Math.max(1, parseInt(pageMatch[1], 10));

  const all = store.posts;
  const totalPages = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
  page = Math.min(page, totalPages);
  const visible = all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const featured = all.filter((post) => post.featured).slice(0, 2);
  const featuredHtml = featured.length
    ? `<section class="featured-section">
        <div class="section-label">${icon('target', 16)}精选文章</div>
        <div class="featured-grid">
          ${featured.map((post) => `
            <a class="featured-card" href="#/post/${encodeURIComponent(post.id)}">
              <span class="featured-badge">精选</span>
              <h3>${escapeHtml(post.title)}</h3>
              <p>${escapeHtml(post.summary || '')}</p>
              <span class="featured-more">阅读 ${icon('arrow-right', 15)}</span>
            </a>`).join('')}
        </div>
      </section>`
    : '';

  const pageNav = totalPages > 1
    ? `<nav class="pagination" aria-label="分页">
        ${page > 1 ? `<a class="page-link" href="#/${page - 1 === 1 ? '' : 'page/' + (page - 1)}">${icon('arrow-left', 15)}</a>` : ''}
        ${Array.from({ length: totalPages }, (_, idx) => idx + 1).map((n) =>
          `<a class="page-link${n === page ? ' active' : ''}" href="#/${n === 1 ? '' : 'page/' + n}">${n}</a>`
        ).join('')}
        ${page < totalPages ? `<a class="page-link" href="#/page/${page + 1}">${icon('arrow-right', 15)}</a>` : ''}
      </nav>`
    : '';

  setMain(`
    <section class="hero">
      <div class="hero-inner">
        <div class="hero-eyebrow">${escapeHtml(hero.eyebrow || '')}</div>
        <h1 class="hero-title">${heroTitle}</h1>
        <p class="hero-desc">${escapeHtml(hero.description || '')}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#/archive">浏览归档 ${icon('arrow-right', 16)}</a>
          <a class="btn btn-ghost" href="#/about">关于我</a>
        </div>
      </div>
      <div class="hero-decor" aria-hidden="true">
        <span class="decor-ring decor-ring-1"></span>
        <span class="decor-ring decor-ring-2"></span>
        <span class="decor-dot"></span>
      </div>
    </section>

    <div class="content-layout">
      <div class="content-primary">
        ${featuredHtml}
        <section class="latest-section">
          <div class="section-label">${icon('clock', 16)}最新文章 <span class="section-count">共 ${all.length} 篇</span></div>
          ${postList(visible)}
          ${pageNav}
        </section>
      </div>
      ${sidebar()}
    </div>
  `);
}
