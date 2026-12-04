/**
 * 应用入口
 * 负责：初始化数据仓库 -> 渲染布局 -> 注册路由 -> 绑定全局交互
 */

import { store } from './core/store.js';
import { router } from './core/router.js';
import { icon } from './core/icons.js';
import { initTheme, setTheme, cycleTheme, currentPref, current as currentTheme, THEME_OPTIONS } from './core/theme.js';
import { initDevice, exposeDevAPI } from './core/device.js';
import { initSEO, seoHome, seoPost, seoPage } from './core/seo.js';
import { renderShell, renderHeader, highlightNav, updateThemeButton } from './ui/layout.js';
import { renderHome } from './views/home.js';
import { renderPost } from './views/post.js';
import { renderArchive } from './views/archive.js';
import { renderCategories } from './views/categories.js';
import { renderCategory } from './views/category.js';
import { renderGroup } from './views/group.js';
import { renderTags } from './views/tags.js';
import { renderTag } from './views/tag.js';
import { renderLinks } from './views/links.js';
import { renderAbout } from './views/about.js';
import { renderSearch } from './views/search.js';
import { renderNotFound } from './views/notfound.js';

/** 绑定全局交互事件 */
function bindEvents() {
  // 主题选择菜单
  document.addEventListener('click', (event) => {
    const themeBtn = event.target.closest('#theme-toggle');
    if (themeBtn) {
      const menu = document.getElementById('theme-menu');
      const willOpen = menu.hidden;
      menu.hidden = !willOpen;
      themeBtn.setAttribute('aria-expanded', String(willOpen));
      return;
    }

    const themeOption = event.target.closest('[data-theme-option]');
    if (themeOption) {
      setTheme(themeOption.dataset.themeOption);
      document.getElementById('theme-menu').hidden = true;
      document.getElementById('theme-toggle').setAttribute('aria-expanded', 'false');
      return;
    }

    if (!event.target.closest('.theme-picker')) {
      const menu = document.getElementById('theme-menu');
      if (menu && !menu.hidden) {
        menu.hidden = true;
        const btn = document.getElementById('theme-toggle');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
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

    // 搜索按钮
    const searchBtn = event.target.closest('#search-toggle');
    if (searchBtn) {
      router.navigate('/search');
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

  // 键盘快捷键：Ctrl/⌘ + K 打开搜索
  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      router.navigate('/search');
    }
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

/** 根据路由应用 SEO 元信息 */
function applySeo(path) {
  const site = store.site || {};
  const clean = path.split('?')[0];

  if (clean === '/' || /^\/page\/\d+$/.test(clean)) {
    seoHome();
    return;
  }

  const postMatch = clean.match(/^\/post\/([^/]+)$/);
  if (postMatch) {
    const post = store.getPost(decodeURIComponent(postMatch[1]));
    if (post) {
      seoPost(post);
      return;
    }
  }

  const routes = {
    '/archive': ['归档', '按时间与月份整理的全部文章'],
    '/categories': ['分类', '按主题浏览全部文章分类'],
    '/tags': ['标签', '通过标签快速找到相关文章'],
    '/links': ['友联', '友情链接与相关站点'],
    '/about': ['关于', `关于 ${site.name || '本站'} 与这个博客的故事`],
    '/search': ['搜索', '在全部文章中搜索关键词']
  };

  if (routes[clean]) {
    const [title, desc] = routes[clean];
    seoPage(title, desc, clean);
    return;
  }

  const categoryMatch = clean.match(/^\/category\/([^/]+)$/);
  if (categoryMatch) {
    const name = decodeURIComponent(categoryMatch[1]);
    seoPage(`分类：${name}`, `「${name}」分类下的全部文章`, clean, [name]);
    return;
  }

  const groupMatch = clean.match(/^\/group\/([^/]+)$/);
  if (groupMatch) {
    const name = decodeURIComponent(groupMatch[1]);
    const group = store.groups.find((g) => g.name === name);
    seoPage(`组合：${name}`, group?.description || `「${name}」组合下的全部文章`, clean, [name]);
    return;
  }

  const tagMatch = clean.match(/^\/tag\/([^/]+)$/);
  if (tagMatch) {
    const name = decodeURIComponent(tagMatch[1]);
    seoPage(`标签：${name}`, `带有「${name}」标签的全部文章`, clean, [name]);
    return;
  }

  seoPage('页面未找到', '访问的页面不存在', clean);
}

async function boot() {
  try {
    initTheme();
    initDevice();
    exposeDevAPI({
      theme: {
        list: () => THEME_OPTIONS.map((t) => t.value),
        get: currentPref,
        resolved: currentTheme,
        set: setTheme,
        cycle: cycleTheme
      }
    });
    await store.init();
    initSEO();
    renderShell();

    // 注册路由
    router
      .on('/', renderHome)
      .on('/page/:page', renderHome)
      .on('/post/:id', renderPost)
      .on('/archive', renderArchive)
      .on('/categories', renderCategories)
      .on('/category/:name', renderCategory)
      .on('/group/:name', renderGroup)
      .on('/tags', renderTags)
      .on('/tag/:name', renderTag)
      .on('/links', renderLinks)
      .on('/about', renderAbout)
      .on('/search', renderSearch)
      .fallback(renderNotFound);

    router.beforeRender = () => {
      // 渲染前可在此处理加载态
    };
    router.afterRender = (path) => {
      highlightNav(path);
      applySeo(path);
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
