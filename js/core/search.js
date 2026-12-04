/**
 * 全文搜索
 * 基于文章元数据与 Markdown 正文建立索引，支持中文按字/词匹配。
 * 索引在首次搜索时异步构建，结果按相关度排序。
 */

import { store } from './store.js';
import { escapeHtml, truncate } from './utils.js';

let indexCache = null;
let building = null;

/** 去掉 Markdown 标记，保留纯文本用于检索 */
function stripMarkdown(src) {
  return String(src || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^\s*[#>|\-*+]+\s*/gm, ' ')
    .replace(/[*_~]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** 归一化：小写 + 去多余空白 */
function normalize(text) {
  return String(text || '').toLowerCase();
}

/** 把查询拆成词：英文按空格，中文按连续汉字整体 + 单字，兼顾短语与单字命中 */
function termsOf(query) {
  const q = normalize(query).trim();
  if (!q) return [];
  const set = new Set();
  const words = q.match(/[a-z0-9]+/g) || [];
  words.forEach((w) => set.add(w));
  const han = q.match(/[\u4e00-\u9fa5]+/g) || [];
  han.forEach((h) => {
    set.add(h);
    for (let i = 0; i < h.length; i++) set.add(h[i]);
    for (let i = 0; i < h.length - 1; i++) set.add(h.slice(i, i + 2));
  });
  return [...set].filter(Boolean);
}

/** 构建索引（异步，缓存） */
async function buildIndex() {
  if (indexCache) return indexCache;
  if (building) return building;
  building = (async () => {
    const entries = await Promise.all(store.posts.map(async (post) => {
      let content = '';
      try {
        content = stripMarkdown(await store.getPostContent(post));
      } catch (err) {
        content = '';
      }
      const title = normalize(post.title);
      const summary = normalize(post.summary);
      const tags = normalize([...(post.tags || []), ...(post.categories || [])].join(' '));
      return { post, title, summary, tags, content };
    }));
    indexCache = entries;
    return entries;
  })();
  return building;
}

/** 计算单条文章的相关度分数 */
function scoreEntry(entry, terms) {
  const fields = [
    { text: entry.title, weight: 12 },
    { text: entry.tags, weight: 8 },
    { text: entry.summary, weight: 5 },
    { text: entry.content, weight: 2 }
  ];
  let score = 0;
  for (const term of terms) {
    for (const field of fields) {
      if (field.text.includes(term)) score += field.weight;
    }
    if (entry.title.startsWith(term)) score += 6;
  }
  return score;
}

/** 从正文中截取包含关键词的片段 */
function snippetOf(content, terms, max = 140) {
  const lower = content.toLowerCase();
  let pos = -1;
  for (const term of terms) {
    const idx = lower.indexOf(term);
    if (idx !== -1 && (pos === -1 || idx < pos)) pos = idx;
  }
  if (pos === -1) return truncate(content, max);
  const start = Math.max(0, pos - 28);
  const end = Math.min(content.length, start + max);
  return `${start > 0 ? '…' : ''}${content.slice(start, end).trim()}${end < content.length ? '…' : ''}`;
}

/** 高亮命中的关键词（先转义再插入标记，避免 XSS） */
export function highlight(text, query) {
  let out = escapeHtml(text);
  const terms = termsOf(query).sort((a, b) => b.length - a.length);
  for (const term of terms) {
    const escaped = escapeHtml(term).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    out = out.replace(new RegExp(escaped, 'gi'), (match) => `<mark>${match}</mark>`);
  }
  return out;
}

/** 执行搜索，返回 [{ post, score, snippet }] */
export async function search(query) {
  const terms = termsOf(query);
  if (!terms.length) return [];
  const entries = await buildIndex();
  return entries
    .map((entry) => ({
      post: entry.post,
      score: scoreEntry(entry, terms),
      snippet: snippetOf(entry.content, terms)
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || String(b.post.date).localeCompare(String(a.post.date)));
}

/** 清空索引缓存（文章数据变化时调用） */
export function clearIndex() {
  indexCache = null;
  building = null;
}
