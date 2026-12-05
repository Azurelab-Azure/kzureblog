/**
 * 首页视图：网站封面 Hero + 分类导航 + 文章网格
 */

import { store } from '../core/store.js';
import { escapeHtml } from '../core/utils.js';
import { icon } from '../core/icons.js';
import { t, pick } from '../core/i18n.js';
import { setMain } from '../ui/layout.js';

const PAGE_SIZE = 6;

export function renderHome(params, path) {
  const site = store.site;
  const titleLines = String(pick(site, 'seoTitle', 'seoTitleEn') || '').split('\n');
  const heroTitle = titleLines.map((line) => escapeHtml(line)).join('<br>') || escapeHtml(pick(site, 'title', 'titleEn'));

  // 页码
  let page = 1;
  const pageMatch = path.match(/\/page\/(\d+)/);
  if (pageMatch) page = Math.max(1, parseInt(pageMatch[1], 10));
  const all = store.posts;
  const totalPages = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
  page = Math.min(page, totalPages);
  const visible = all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // 分类卡片
  const stats = store.categoryStats();
  const categoryHtml = stats.map((cat) => `
    <a class="home-category" href="#/category/${encodeURIComponent(cat.name)}">
      <span class="home-category-icon">${icon(cat.icon || 'folder', 22)}</span>
      <span class="home-category-body">
        <strong>${escapeHtml(pick(cat, 'name', 'nameEn'))}</strong>
        <small>${cat.count} ${t('label.articles')}</small>
      </span>
      ${icon('arrow-right', 16)}
    </a>`).join('');

  // 文章卡片（全框图 + 文字在上方）
  const postCards = visible.map((post) => {
    const image = post.cover || cover;
    const group = store.getGroupOfCategory((post.categories || [])[0]);
    return `
      <a class="home-post" href="#/post/${encodeURIComponent(post.id)}">
        <div class="home-post-text">
          <div class="home-post-meta">
            <span class="home-post-cat">${escapeHtml(pick(group || {}, 'name', 'nameEn') || pick((post.categories || [])[0] ? { name: post.categories[0] } : {}, 'name', 'nameEn'))}</span>
            <time>${escapeHtml(post.date)}</time>
          </div>
          <h3>${escapeHtml(pick(post, 'title', 'titleEn'))}</h3>
          <p>${escapeHtml(pick(post, 'summary', 'summaryEn') || '')}</p>
          <span class="home-post-more">${t('action.readMore')} ${icon('arrow-right', 15)}</span>
        </div>
        <div class="home-post-cover">
          <img src="${escapeHtml(image)}" alt="${escapeHtml(pick(post, 'title', 'titleEn'))}" loading="lazy">
        </div>
      </a>`;
  }).join('');

  const pageNav = totalPages > 1
    ? `<nav class="pagination" aria-label="${t('label.pagination')}">
        ${page > 1 ? `<a class="page-link" href="#/${page - 1 === 1 ? '' : 'page/' + (page - 1)}">${icon('arrow-left', 15)}</a>` : ''}
        ${Array.from({ length: totalPages }, (_, idx) => idx + 1).map((n) =>
          `<a class="page-link${n === page ? ' active' : ''}" href="#/${n === 1 ? '' : 'page/' + n}">${n}</a>`
        ).join('')}
        ${page < totalPages ? `<a class="page-link" href="#/page/${page + 1}">${icon('arrow-right', 15)}</a>` : ''}
      </nav>`
    : '';

  setMain(`
    <section class="home-hero">
      <div class="home-hero-decor" aria-hidden="true">
        <span class="home-hero-ring home-hero-ring-1"></span>
        <span class="home-hero-ring home-hero-ring-2"></span>
        <span class="home-hero-dot"></span>
      </div>
      <div class="home-hero-content">
        <div class="hero-eyebrow">${escapeHtml(site?.hero?.eyebrow || '')}</div>
        <h1>${heroTitle}</h1>
        <p>${escapeHtml(pick(site, 'description', 'descriptionEn') || '')}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#/archive">${t('nav.archive')} ${icon('arrow-right', 16)}</a>
          <a class="btn btn-ghost" href="#/about">${t('nav.about')}</a>
        </div>
      </div>
    </section>

    <section class="home-categories">
      <div class="section-label">${icon('grid', 16)}${t('label.categoriesWidget')} <a href="#/categories" class="section-more">${t('action.viewGroup')} ${icon('arrow-right', 14)}</a></div>
      <div class="home-category-grid">${categoryHtml}</div>
    </section>

    <section class="home-posts">
      <div class="section-label">${icon('clock', 16)}${pick({ label: '最新文章', labelEn: 'Latest Posts' }, 'label', 'labelEn')} <span class="section-count">${all.length} ${t('label.articles')}</span></div>
      <div class="home-post-grid">${postCards}</div>
      ${pageNav}
    </section>
  `);
}
