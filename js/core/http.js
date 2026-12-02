/**
 * 轻量数据请求层
 * 所有请求带内存缓存，避免重复读取同一文件。
 * 使用 fetch，必须在 HTTP 服务下运行（不能直接双击 file:// 打开）。
 */

const cache = new Map();

async function request(path, type) {
  if (cache.has(path)) return cache.get(path);
  const response = await fetch(path, { cache: 'no-cache' });
  if (!response.ok) {
    throw new Error(`请求失败：${path} (${response.status})`);
  }
  const data = type === 'json' ? await response.json() : await response.text();
  cache.set(path, data);
  return data;
}

/** 读取 JSON 文件 */
export function fetchJSON(path) {
  return request(path, 'json');
}

/** 读取文本文件（Markdown / HTML） */
export function fetchText(path) {
  return request(path, 'text');
}

/** 清空缓存 */
export function clearCache() {
  cache.clear();
}
