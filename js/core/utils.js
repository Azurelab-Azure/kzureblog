/**
 * 通用工具函数
 * 纯静态博客 :: 无依赖
 */

/** HTML 转义，防止文本被当作标记解析 */
export function escapeHtml(value) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  };
  return String(value).replace(/[&<>"']/g, (ch) => map[ch]);
}

/** 把 YYYY-MM-DD 格式化为 2026年11月20日 */
export function formatDate(dateStr, withDay = true) {
  if (!dateStr) return '';
  const parts = String(dateStr).split('-');
  const y = parts[0] || '';
  const m = parts[1] ? String(parseInt(parts[1], 10)) : '';
  const d = parts[2] ? String(parseInt(parts[2], 10)) : '';
  if (!withDay) return `${y}年${m}月`;
  return `${y}年${m}月${d}日`;
}

/** 仅取年份 */
export function getYear(dateStr) {
  return String(dateStr || '').slice(0, 4);
}

/** 取 YYYY-MM */
export function getYearMonth(dateStr) {
  return String(dateStr || '').slice(0, 7);
}

/** 生成文章的阅读时长（按每分钟 400 字估算） */
export function readingTime(text) {
  const chars = String(text || '').replace(/\s/g, '').length;
  const minutes = Math.max(1, Math.round(chars / 400));
  return `${minutes} 分钟`;
}

/** 截断字符串 */
export function truncate(str, max = 120) {
  const s = String(str || '');
  return s.length > max ? s.slice(0, max).trimEnd() + '…' : s;
}

/** 简易防抖 */
export function debounce(fn, delay = 250) {
  let timer = null;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/** 谢顶开始：从对象数组按 key 分组 */
export function groupBy(list, keyFn) {
  return (list || []).reduce((acc, item) => {
    const key = keyFn(item);
    (acc[key] ||= []).push(item);
    return acc;
  }, {});
}

/** 按日期倒序排序（可传自定义取日期函数） */
export function sortByDateDesc(list, getDate = (x) => x.date) {
  return [...(list || [])].sort((a, b) => String(getDate(b)).localeCompare(String(getDate(a))));
}

/** 去除字符串首尾空白 */
export function trim(str) {
  return String(str ?? '').trim();
}
