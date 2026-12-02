/**
 * 主题管理：浅色 / 深色
 * 使用 localStorage 记忆偏好，首次访问跟随系统。
 */

const KEY = 'kz-theme';

function current() {
  return document.documentElement.getAttribute('data-theme') || 'light';
}

function apply(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem(KEY, theme);
  } catch (_) {
    /* 隐私模式下忽略 */
  }
}

/** 初始化主题 */
export function initTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch (_) {
    /* ignore */
  }
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  apply(saved || (prefersDark ? 'dark' : 'light'));
}

/** 切换主题 */
export function toggleTheme() {
  const next = current() === 'light' ? 'dark' : 'light';
  apply(next);
  return next;
}

/** 获取主题图标名 */
export function themeIcon() {
  return current() === 'light' ? 'moon' : 'sun';
}
