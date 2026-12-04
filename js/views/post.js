/**
 * 文章详情视图
 * 根据 type 分派渲染：md（Markdown 组件）/ html（原文注入）/ video / music
 */

import { store } from '../core/store.js';
import { markdown } from '../core/markdown.js';
import { icon } from '../core/icons.js';
import { escapeHtml, formatDate, readingTime } from '../core/utils.js';
import { setMain } from '../ui/layout.js';
import { tagChip, categoryChip, breadcrumb, mediaPlayer, typeMeta, postCard } from '../ui/components.js';

export async function renderPost(params) {
  const post = store.getPost(params.id);
  if (!post) {
    setMain(`<div class="not-found">${icon('file-text', 48)}<h1>文章不存在</h1><p>没有找到 id 为 ${escapeHtml(params.id || '')} 的文章。</p><a class="btn btn-primary" href="#/">返回首页</a></div>`);
    return;
  }

  let contentHtml = '';
  try {
    const raw = await store.getPostContent(post);
    if (post.type === 'html') {
      contentHtml = raw;
    } else {
      // 去掉正文首个 H1，页面已有 <h1 class="post-title">，避免两个 H1 影响 SEO
      const body = String(raw || '').replace(/^\s*#\s+[^\n]+\n?/, '');
      contentHtml = markdown.render(body);
    }
  } catch (err) {
    contentHtml = `<p class="error-note">正文加载失败：${escapeHtml(err.message)}</p>`;
  }

  const meta = typeMeta(post.type);
  const player = mediaPlayer(post);
  const categories = (post.categories || []).map(categoryChip).join('');
  const tags = (post.tags || []).map(tagChip).join('');
  const prev = store.getPrevPost(post);
  const next = store.getNextPost(post);
  const related = store.getRelatedPosts(post, 3);

  const relatedHtml = related.length ? `
    <section class="related-section">
      <h2 class="related-title">${icon('layers', 18)}相关文章</h2>
      <div class="related-grid">
        ${related.map((item) => `
          <a class="related-card" href="#/post/${encodeURIComponent(item.id)}">
            <span class="related-category">${escapeHtml((item.categories || [])[0] || '文章')}</span>
            <strong>${escapeHtml(item.title)}</strong>
            <span class="related-summary">${escapeHtml((item.summary || '').slice(0, 60))}…</span>
          </a>`).join('')}
      </div>
    </section>` : '';

  const navHtml = (prev || next) ? `
    <nav class="post-nav">
      ${prev ? `<a class="post-nav-item prev" href="#/post/${encodeURIComponent(prev.id)}"><span class="post-nav-dir">${icon('arrow-left', 15)}上一篇</span><strong>${escapeHtml(prev.title)}</strong></a>` : '<div class="post-nav-item"></div>'}
      ${next ? `<a class="post-nav-item next" href="#/post/${encodeURIComponent(next.id)}"><span class="post-nav-dir">下一篇${icon('arrow-right', 15)}</span><strong>${escapeHtml(next.title)}</strong></a>` : '<div class="post-nav-item"></div>'}
    </nav>` : '';

  setMain(`
    <article class="post-detail">
      <div class="post-detail-head">
        ${breadcrumb([
          { label: '首页', href: '#/' },
          { label: '归档', href: '#/archive' },
          { label: post.title }
        ])}
        <div class="post-type-badge">${icon(meta.icon, 15)}${meta.label}</div>
        <h1 class="post-title">${escapeHtml(post.title)}</h1>
        <div class="post-meta">
          <span>${icon('calendar', 16)}<time datetime="${escapeHtml(post.date)}">${formatDate(post.date)}</time></span>
          <span>${icon('clock', 16)}${readingTime(contentHtml)}</span>
          <span>${icon('user', 16)}${escapeHtml(store.site?.author || '')}</span>
        </div>
        ${(categories || tags) ? `<div class="post-taxonomy">${categories}${tags}</div>` : ''}
      </div>

      ${player}

      <div class="post-content prose ${post.type === 'html' ? 'prose-html' : ''}">
        ${contentHtml}
      </div>

      <div class="post-end">
        <span class="post-end-line"></span>
        <span class="post-end-mark">${icon('quote', 20)}</span>
        <span class="post-end-line"></span>
      </div>

      ${relatedHtml}
      ${navHtml}
    </article>
  `);
}
