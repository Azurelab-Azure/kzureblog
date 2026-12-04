/**
 * 站点布局：顶部导航、主体容器、页脚
 */

import { icon } from '../core/icons.js';
import { escapeHtml } from '../core/utils.js';
import { store } from '../core/store.js';
import { THEME_OPTIONS, refreshThemeMenu } from '../core/theme.js';

export function renderShell() {
  document.getElementById('app').innerHTML = `
    <header class="site-header" id="site-header"></header>
    <main class="site-main" id="main"></main>
    <footer class="site-footer" id="site-footer"></footer>
    <button class="back-to-top" id="back-to-top" aria-label="返回顶部">${icon('arrow-up', 20)}</button>
  `;
  renderHeader();
  renderFooter();
}

export function renderHeader() {
  const site = store.site;
  const header = document.getElementById('site-header');
  const nav = (site?.nav || []).map((item) => `
    <a class="nav-link" href="#${item.route}" data-route="${item.route}">
      ${icon(item.icon, 17)}<span>${escapeHtml(item.label)}</span>
    </a>`).join('');
  header.innerHTML = `
    <div class="header-inner">
      <a class="brand" href="#/" aria-label="返回首页">
        <span class="brand-mark">${escapeHtml(site?.brand || 'KZ.')}</span>
        <span class="brand-text">${escapeHtml(site?.title || '')}</span>
      </a>
      <nav class="site-nav" id="site-nav" aria-label="主导航">${nav}</nav>
      <div class="header-actions">
        <button class="icon-btn" id="search-toggle" aria-label="打开搜索" title="搜索 (Ctrl+K)">${icon('search', 19)}</button>
        <div class="theme-picker">
          <button class="icon-btn theme-trigger" id="theme-toggle" aria-label="选择主题" aria-haspopup="true" aria-expanded="false" title="选择主题"></button>
          <div class="theme-menu" id="theme-menu" role="menu" aria-label="主题选择" hidden>
            <div class="theme-menu-title">选择主题</div>
            ${THEME_OPTIONS.map((t) => `
              <button class="theme-option" type="button" role="menuitemradio" data-theme-option="${t.value}" aria-checked="false">
                <span class="theme-option-icon">${icon(t.icon, 17)}</span>
                <span class="theme-option-text"><strong>${escapeHtml(t.label)}</strong><small>${escapeHtml(t.hint)}</small></span>
                <span class="theme-option-check">${icon('check', 15)}</span>
              </button>`).join('')}
          </div>
        </div>
        <button class="icon-btn menu-toggle" id="menu-toggle" aria-label="展开菜单">${icon('menu', 22)}</button>
      </div>
    </div>`;
  updateThemeButton();
}

export function renderFooter() {
  const site = store.site;

  const safeIcon = (name, size) => {
    try {
      return icon(name, size);
    } catch (e) {
      return '';
    }
  };

  const pages = (Array.isArray(site?.nav) ? site.nav : []).map((item) => `
    <a class="nav-link footer-nav-link" href="#${item.route}" data-route="${item.route}">
      ${safeIcon(item.icon, 16)}<span>${escapeHtml(item.label)}</span>
    </a>`).join('');

  // 友联数据做数组兜底，避免字段存在但不是数组时 .map 报错导致整个站点白屏
  const friendData =
    store.links ||
    store.friends ||
    store.friendLinks ||
    site?.links ||
    site?.friends ||
    site?.friendLinks;

  const websites = (Array.isArray(friendData) ? friendData : []).map((item) => {
    const url = item.url || item.href || '';
    const label = item.label || item.name || item.title || '';
    const external = String(url).startsWith('http');
    return `
      <a class="footer-social-link" href="${escapeHtml(url)}" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}"${external ? ' target="_blank" rel="noopener"' : ''}>
        ${item.icon ? safeIcon(item.icon, 16) : ''}<span>${escapeHtml(label)}</span>
      </a>`;
  }).join('');

  document.getElementById('site-footer').innerHTML = `
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <span class="brand-mark">${escapeHtml(site?.brand || 'KZ.')}</span>
          <p>${escapeHtml(site?.subtitle || '')}</p>
        </div>
        <nav class="footer-nav" aria-label="页脚导航">${pages}</nav>
        <div class="footer-social">${websites}</div>
      </div>
      <div class="footer-bottom">
        <p>© 2025 Kzure Lab 保留所有权利</p>
        <p class="footer-note">${escapeHtml(site?.footerNote || '')}</p>
      </div>
    </div>`;
}

export function updateThemeButton() {
  refreshThemeMenu();
}

/** 高亮当前导航项 */
export function highlightNav(path) {
  document.querySelectorAll('.nav-link').forEach((link) => {
    const route = link.getAttribute('data-route');
    const active =
      (route === '/' && path === '/') ||
      (route !== '/' && (path === route || path.startsWith(route + '/')));
    link.classList.toggle('active', active);
  });
}

/** 设置主区域内容 */
export function setMain(html) {
  const main = document.getElementById('main');
  main.innerHTML = html;
  window.scrollTo({ top: 0, behavior: 'instant' });
}
