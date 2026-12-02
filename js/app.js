/**
 * 应用入口
 * 负责：初始化数据仓库 -> 渲染布局 -> 注册路由 -> 绑定全局交互
 */

import { store } from './core/store.js';
import { router } from './core/router.js';
import { icon } from './core/icons.js';
import { initTheme, toggleTheme } from './core/theme.js';
import { renderShell, renderHeader, highlightNav, updateThemeButton } from './ui/layout.js';
import { renderHome } from './views/home.js';
import { renderPost } from './views/post.js';
import { renderArchive } from './views/archive.js';
import { renderCategories } from './views/categories.js';
import { renderCategory } from './views/category.js';
import { renderTags } from './views/tags.js';
import { renderTag } from './views/tag.js';
import { renderLinks } from './views/links.js';
import { renderAbout } from './views/about.js';
import { renderNotFound } from './views/notfound.js';

/** 绑定全局交互事件 */
function bindEvents() {
  // 主题切换
  document.addEventListener('click', (event) => {
    const themeBtn = event.target.closest('#theme-toggle');
    if (themeBtn) {
      toggleTheme();
      updateThemeButton();
      return;
    }

    // 代码复制
    const copyBtn = event.target.closest('.code-copy');
    if (copyBtn) {
      const text = copyBtn.getAttribute('data-copy') || '';
      copyToClipboard(text)
        .then(() => {
          const original = copyBtn.innerHTML;
          copyBtn.innerHTML = icon('check', 14) + '已复制';
          copyBtn.classList.add('copied');
          setTimeout(() => {
            copyBtn.innerHTML = original;
            copyBtn.classList.remove('copied');
          }, 1600);
        })
        .catch(() => {
          copyBtn.textContent = '复制失败';
        });
      return;
    }

    // 移动端菜单
    const menuBtn = event.target.closest('#menu-toggle');
    if (menuBtn) {
      document.getElementById('site-nav').classList.toggle('open');
      return;
    }

    // 点击导航链接后关闭移动菜单
    const navLink = event.target.closest('.nav-link');
    if (navLink) {
      document.getElementById('site-nav').classList.remove('open');
    }
  });

  // 返回顶部
  const backToTop = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) backToTop.classList.add('show');
    else backToTop.classList.remove('show');
  }, { passive: true });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve, reject) => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      resolve();
    } catch (err) {
      reject(err);
    } finally {
      document.body.removeChild(ta);
    }
  });
}

async function boot() {
  try {
    initTheme();
    await store.init();
    renderShell();

    // 注册路由
    router
      .on('/', renderHome)
      .on('/page/:page', renderHome)
      .on('/post/:id', renderPost)
      .on('/archive', renderArchive)
      .on('/categories', renderCategories)
      .on('/category/:name', renderCategory)
      .on('/tags', renderTags)
      .on('/tag/:name', renderTag)
      .on('/links', renderLinks)
      .on('/about', renderAbout)
      .fallback(renderNotFound);

    router.beforeRender = () => {
      // 渲染前可在此处理加载态
    };
    router.afterRender = (path) => {
      highlightNav(path);
      document.title = `${store.site?.title || '博客'}`;
    };

    bindEvents();
    router.start();
  } catch (err) {
    console.error('应用启动失败：', err);
    document.getElementById('app').innerHTML = `
      <div class="not-found">
        <h1>启动失败</h1>
        <p>${String(err.message || err)}</p>
        <p>请确认通过本地 HTTP 服务访问（例如 python3 -m http.server），而非直接打开文件。</p>
      </div>`;
  }
}

boot();
