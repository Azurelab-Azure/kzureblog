/**
 * 站点布局：顶部导航、主体容器、页脚
 */

import { icon } from '../core/icons.js';
import { escapeHtml } from '../core/utils.js';
import { store } from '../core/store.js';
import { themeIcon } from '../core/theme.js';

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
        <button class="icon-btn" id="theme-toggle" aria-label="切换主题" title="切换主题"></button>
        <button class="icon-btn menu-toggle" id="menu-toggle" aria-label="展开菜单">${icon('menu', 22)}</button>
      </div>
    </div>`;
  updateThemeButton();
}

export function renderFooter() {
  const site = store.site;
  const social = (site?.social || []).map((item) => `
    <a href="${escapeHtml(item.url)}" aria-label="${escapeHtml(item.label)}" title="${escapeHtml(item.label)}"${item.url.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${icon(item.icon, 18)}</a>`).join('');
  const year = new Date().getFullYear();
  document.getElementById('site-footer').innerHTML = `
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <span class="brand-mark">${escapeHtml(site?.brand || 'KZ.')}</span>
          <p>${escapeHtml(site?.subtitle || '')}</p>
        </div>
        <div class="footer-social">${social}</div>
      </div>
      <div class="footer-bottom">
        <p>&copy; ${site?.since || year}-${year} ${escapeHtml(site?.author || '')}. 保留所有权利。</p>
        <p class="footer-note">${escapeHtml(site?.footerNote || '')}</p>
      </div>
    </div>`;
}

export function updateThemeButton() {
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.innerHTML = icon(themeIcon(), 20);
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
