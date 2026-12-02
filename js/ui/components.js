/**
 * 共享 UI 组件
 */

import { icon } from '../core/icons.js';
import { escapeHtml, formatDate, truncate } from '../core/utils.js';
import { store } from '../core/store.js';

/** 文章类型对应的图标与文字 */
const TYPE_META = {
  md: { icon: 'file-text', label: '文章' },
  html: { icon: 'layers', label: 'HTML' },
  video: { icon: 'video', label: '视频' },
  music: { icon: 'music', label: '音乐' }
};

export function typeMeta(type) {
  return TYPE_META[type] || TYPE_META.md;
}

/** 标签胶囊 */
export function tagChip(name, link = true) {
  if (!name) return '';
  if (!link) return `<span class="chip chip-static">${icon('hash', 13)}${escapeHtml(name)}</span>`;
  return `<a class="chip" href="#/tag/${encodeURIComponent(name)}">${icon('hash', 13)}${escapeHtml(name)}</a>`;
}

/** 分类胶囊 */
export function categoryChip(name) {
  if (!name) return '';
  return `<a class="chip chip-category" href="#/category/${encodeURIComponent(name)}">${icon('folder', 13)}${escapeHtml(name)}</a>`;
}

/** 文章卡片 */
export function postCard(post) {
  const meta = typeMeta(post.type);
  const tags = (post.tags || []).slice(0, 3).map((t) => tagChip(t)).join('');
  const cover = post.cover
    ? `<div class="post-card-cover"><img src="${escapeHtml(post.cover)}" alt="${escapeHtml(post.title)}" loading="lazy"></div>`
    : '';
  return `
    <article class="post-card">
      <div class="post-card-main">
        <div class="post-card-meta">
          <span class="meta-type">${icon(meta.icon, 15)}${meta.label}</span>
          <span class="meta-dot">·</span>
          <time datetime="${escapeHtml(post.date)}">${formatDate(post.date)}</time>
        </div>
        <h2 class="post-card-title"><a href="#/post/${encodeURIComponent(post.id)}">${escapeHtml(post.title)}</a></h2>
        <p class="post-card-summary">${escapeHtml(truncate(post.summary, 120))}</p>
        <div class="post-card-footer">
          <div class="post-card-tags">${tags}</div>
          <a class="read-more" href="#/post/${encodeURIComponent(post.id)}" aria-label="阅读 ${escapeHtml(post.title)}">阅读全文 ${icon('arrow-right', 16)}</a>
        </div>
      </div>
      ${cover}
    </article>`;
}

/** 文章列表（可选是否显示卡片序号） */
export function postList(posts) {
  if (!posts || !posts.length) return emptyState('这里还没有文章');
  return `<div class="post-list">${posts.map(postCard).join('')}</div>`;
}

/** 空状态 */
export function emptyState(text = '暂无内容') {
  return `<div class="empty-state">${icon('file-text', 36)}<p>${escapeHtml(text)}</p></div>`;
}

/** 分页 */
export function pagination(current, total, basePath) {
  if (total <= 1) return '';
  const pages = [];
  for (let i = 1; i <= total; i++) {
    const active = i === current ? ' active' : '';
    pages.push(`<a class="page-link${active}" href="#${basePath}${i === 1 ? '' : '/page/' + i}">${i}</a>`);
  }
  return `<nav class="pagination" aria-label="分页">${pages.join('')}</nav>`;
}

/** 页面标题区 */
export function pageHeader(title, subtitle = '', iconName = '') {
  return `
    <header class="page-header">
      <div class="page-header-icon">${icon(iconName || 'layers', 28)}</div>
      <div>
        <h1>${escapeHtml(title)}</h1>
        ${subtitle ? `<p>${escapeHtml(subtitle)}</p>` : ''}
      </div>
    </header>`;
}

/** 侧边栏：站点简介 */
export function sidebarAbout() {
  const site = store.site;
  return `
    <div class="widget widget-about">
      <div class="widget-avatar">KZ</div>
      <h3>${escapeHtml(site?.name || '')}</h3>
      <p>${escapeHtml(site?.subtitle || '')}</p>
      <a class="widget-link" href="#/about">了解更多 ${icon('arrow-right', 14)}</a>
    </div>`;
}

/** 侧边栏：分类 */
export function sidebarCategories() {
  const stats = store.categoryStats();
  return `
    <div class="widget">
      <h3 class="widget-title">${icon('folder', 16)}分类</h3>
      <ul class="widget-list">
        ${stats.map((cat) => `<li><a href="#/category/${encodeURIComponent(cat.name)}"><span>${escapeHtml(cat.name)}</span><span class="count">${cat.count}</span></a></li>`).join('')}
      </ul>
    </div>`;
}

/** 侧边栏：标签云 */
export function sidebarTags() {
  const stats = store.tagStats();
  const max = Math.max(...stats.map((t) => t.count), 1);
  return `
    <div class="widget">
      <h3 class="widget-title">${icon('tag', 16)}标签</h3>
      <div class="tag-cloud">
        ${stats.map((tag) => {
          const scale = 0.85 + (tag.count / max) * 0.4;
          return `<a class="chip" style="font-size:${scale.toFixed(2)}rem" href="#/tag/${encodeURIComponent(tag.name)}">${escapeHtml(tag.name)}</a>`;
        }).join('')}
      </div>
    </div>`;
}

/** 侧边栏：最新文章 */
export function sidebarRecent() {
  const recent = store.posts.slice(0, 5);
  return `
    <div class="widget">
      <h3 class="widget-title">${icon('clock', 16)}最近更新</h3>
      <ul class="widget-list recent-list">
        ${recent.map((post) => `<li><a href="#/post/${encodeURIComponent(post.id)}"><span>${escapeHtml(post.title)}</span></a><time>${formatDate(post.date, false)}</time></li>`).join('')}
      </ul>
    </div>`;
}

/** 完整侧边栏 */
export function sidebar() {
  return `<aside class="sidebar">${sidebarAbout()}${sidebarCategories()}${sidebarTags()}${sidebarRecent()}</aside>`;
}

/** 媒体播放器（视频/音乐） */
export function mediaPlayer(post) {
  const media = post.media;
  if (!media || !media.src) return '';
  if (post.type === 'video') {
    const poster = media.poster ? ` poster="${escapeHtml(media.poster)}"` : '';
    return `<div class="media-player">
      <video controls preload="metadata"${poster} src="${escapeHtml(media.src)}">您的浏览器不支持视频播放。</video>
    </div>`;
  }
  if (post.type === 'music') {
    return `<div class="media-player media-audio">
      <div class="audio-art">${icon('music', 36)}</div>
      <audio controls preload="metadata" src="${escapeHtml(media.src)}">您的浏览器不支持音频播放。</audio>
    </div>`;
  }
  return '';
}

/** 面包屑 */
export function breadcrumb(items) {
  return `<nav class="breadcrumb">${items.map((item, idx) => {
    const last = idx === items.length - 1;
    return last
      ? `<span>${escapeHtml(item.label)}</span>`
      : `<a href="${item.href}">${escapeHtml(item.label)}</a>${icon('chevron-right', 14)}`;
  }).join('')}</nav>`;
}
