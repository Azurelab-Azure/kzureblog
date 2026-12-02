/**
 * Markdown 解析组件
 * 内置、零依赖，支持基础格式与部分稍复杂格式：
 *   标题 / 段落 / 粗体 / 斜体 / 粗斜体 / 删除线 / 高亮 / 行内代码
 *   围栏代码块（带语言标注与复制按钮）/ 引用（可嵌套）
 *   无序列表 / 有序列表 / 任务列表 / 多级嵌套列表
 *   链接 / 图片 / 自动链接 / 表格（对齐）/ 分隔线 / 换行
 *   段落内原始 HTML 透传（用于 <video> 等）
 */

import { escapeHtml } from './utils.js';

const PH = '\u0000'; // 占位符标记

function escapeAttr(value) {
  return String(value).replace(/"/g, '&quot;');
}

function stripIndent(line, amount) {
  let count = 0;
  while (count < line.length && line[count] === ' ') count++;
  return line.slice(Math.min(count, amount));
}

function splitTableRow(line) {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
}

function isTableSeparator(line) {
  return /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(line);
}

function isBlockStart(line) {
  return (
    /^\s*```/.test(line) ||
    /^\s*#{1,6}\s/.test(line) ||
    /^\s*>\s?/.test(line) ||
    /^\s*([-*+]|\d+[.)])\s+/.test(line) ||
    /^\s*(\*\s*){3,}$/.test(line) ||
    /^\s*(-{3,}|_{3,})\s*$/.test(line)
  );
}

export class Markdown {
  /** 渲染 Markdown 字符串为 HTML */
  render(src) {
    const lines = String(src || '').replace(/\r\n?/g, '\n').split('\n');
    return this.parseBlocks(lines);
  }

  /** 块级解析 */
  parseBlocks(lines) {
    let out = '';
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      if (line.trim() === '') {
        i++;
        continue;
      }

      // 围栏代码块
      const fence = line.match(/^\s*(`{3,}|~{3,})\s*([\w+-]*)\s*$/);
      if (fence) {
        const marker = fence[1][0];
        const minLen = fence[1].length;
        const lang = fence[2] || 'text';
        i++;
        const code = [];
        while (i < lines.length) {
          const closing = lines[i].match(new RegExp('^\\s*' + (marker === '`' ? '`' : '~') + '{' + minLen + ',}\\s*$'));
          if (closing) {
            i++;
            break;
          }
          code.push(lines[i]);
          i++;
        }
        const escaped = escapeHtml(code.join('\n'));
        out += `<div class="code-block" data-lang="${escapeAttr(lang)}">`;
        out += `<div class="code-head"><span class="code-lang">${escapeHtml(lang)}</span>`;
        out += `<button type="button" class="code-copy" data-copy="${escapeAttr(code.join('\n'))}" aria-label="复制代码">${'<svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>'}复制</button></div>`;
        out += `<pre><code class="language-${escapeAttr(lang)}">${escaped}</code></pre></div>`;
        continue;
      }

      // 标题
      const heading = line.match(/^\s*(#{1,6})\s+(.+?)\s*#*\s*$/);
      if (heading) {
        const level = heading[1].length;
        out += `<h${level}>${this.inline(heading[2])}</h${level}>`;
        i++;
        continue;
      }

      // 分隔线
      if (/^\s*(\*\s*){3,}$/.test(line) || /^\s*(-{3,}|_{3,})\s*$/.test(line)) {
        out += '<hr>';
        i++;
        continue;
      }

      // 引用（可嵌套）
      if (/^\s*>\s?/.test(line)) {
        const inner = [];
        while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
          inner.push(lines[i].replace(/^\s*>\s?/, ''));
          i++;
        }
        out += `<blockquote>${this.render(inner.join('\n'))}</blockquote>`;
        continue;
      }

      // 表格
      if (line.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
        const head = splitTableRow(line);
        const sep = splitTableRow(lines[i + 1]);
        const align = sep.map((s) => {
          const left = s.startsWith(':');
          const right = s.endsWith(':');
          if (left && right) return 'center';
          if (right) return 'right';
          return 'left';
        });
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].trim() !== '' && lines[i].includes('|')) {
          rows.push(splitTableRow(lines[i]));
          i++;
        }
        out += '<div class="table-wrap"><table><thead><tr>';
        head.forEach((cell, idx) => {
          out += `<th style="text-align:${align[idx] || 'left'}">${this.inline(cell)}</th>`;
        });
        out += '</tr></thead><tbody>';
        rows.forEach((row) => {
          out += '<tr>';
          head.forEach((_, idx) => {
            out += `<td style="text-align:${align[idx] || 'left'}">${this.inline(row[idx] || '')}</td>`;
          });
          out += '</tr>';
        });
        out += '</tbody></table></div>';
        continue;
      }

      // 列表
      const listMatch = line.match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/);
      if (listMatch) {
        const result = this.parseList(lines, i);
        out += result.html;
        i = result.end;
        continue;
      }

      // 原始 HTML 块（整行以 < 标签开头）
      if (/^\s*<[a-zA-Z!/]/.test(line)) {
        const raw = [];
        while (i < lines.length && lines[i].trim() !== '') {
          raw.push(lines[i]);
          i++;
        }
        out += raw.join('\n');
        continue;
      }

      // 段落
      const para = [];
      while (i < lines.length && lines[i].trim() !== '' && !isBlockStart(lines[i])) {
        para.push(lines[i]);
        i++;
      }
      out += `<p>${this.inline(para.join('\n'))}</p>`;
    }

    return out;
  }

  /** 解析列表（支持嵌套与任务项） */
  parseList(lines, start) {
    const first = lines[start].match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/);
    const baseIndent = first[1].length;
    const ordered = /\d/.test(first[2]);
    const tag = ordered ? 'ol' : 'ul';
    const items = [];
    let i = start;

    while (i < lines.length) {
      const match = lines[i].match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/);
      if (!match) break;
      const indent = match[1].length;
      if (indent < baseIndent || indent > baseIndent) break;

      const content = match[3];
      const task = content.match(/^\[([ xX])\]\s+(.*)$/);
      i++;

      const childLines = [];
      while (i < lines.length) {
        const current = lines[i];
        if (current.trim() === '') {
          let j = i;
          while (j < lines.length && lines[j].trim() === '') j++;
          if (j < lines.length) {
            const nested = lines[j].match(/^(\s*)\S/);
            if (nested && nested[1].length > baseIndent) {
              childLines.push('');
              i = j;
              continue;
            }
          }
          break;
        }
        const nextItem = current.match(/^(\s*)([-*+]|\d+[.)])\s+/);
        if (nextItem && nextItem[1].length <= baseIndent) break;
        childLines.push(stripIndent(current, baseIndent + 2));
        i++;
      }

      let itemHtml = '';
      if (task) {
        const checked = task[1].toLowerCase() === 'x';
        itemHtml += `<label class="task-item"><input type="checkbox"${checked ? ' checked' : ''} disabled><span>${this.inline(task[2])}</span></label>`;
      } else {
        itemHtml += this.inline(content);
      }
      if (childLines.length) {
        itemHtml += this.render(childLines.join('\n'));
      }
      items.push(itemHtml);
    }

    return { html: `<${tag}>${items.map((item) => `<li>${item}</li>`).join('')}</${tag}>`, end: i };
  }

  /** 行内解析 */
  inline(text) {
    const store = [];
    const keep = (html) => {
      store.push(html);
      return `${PH}${store.length - 1}${PH}`;
    };

    let s = String(text || '');

    // 行内代码（优先，内部不再解析）
    s = s.replace(/`([^`\n]+)`/g, (_, code) => keep(`<code class="inline-code">${escapeHtml(code)}</code>`));

    // 原始 HTML 标签透传
    s = s.replace(/<\/?[a-zA-Z][a-zA-Z0-9-]*(?:\s[^<>]*?)?\/?>/g, (tag) => keep(tag));

    // 转义文本
    s = escapeHtml(s);

    // 图片（title 中的引号在转义后变为 &quot;，此处兼容两种形式）
    s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+(?:&quot;|")([^&")]*)(?:&quot;|"))?\)/g, (_, alt, src, title) =>
      keep(`<img class="md-image" src="${escapeAttr(src)}" alt="${escapeAttr(alt)}"${title ? ` title="${title}"` : ''} loading="lazy">`)
    );

    // 链接
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+(?:&quot;|")([^&")]*)(?:&quot;|"))?\)/g, (_, label, href, title) =>
      keep(`<a href="${escapeAttr(href)}"${title ? ` title="${title}"` : ''} target="_blank" rel="noopener noreferrer">${label}</a>`)
    );

    // 自动链接 http(s)
    s = s.replace(/(^|[\s(])(https?:\/\/[^\s<>"']+)/g, (_, pre, url) =>
      `${pre}<a href="${escapeAttr(url)}" target="_blank" rel="noopener noreferrer">${url}</a>`
    );

    // 强调类
    s = s.replace(/\*\*\*([^*\n]+)\*\*\*/g, '<strong><em>$1</em></strong>');
    s = s.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^\w])__([^_\n]+)__(?=$|[^\w])/g, '$1<strong>$2</strong>');
    s = s.replace(/~~([^~\n]+)~~/g, '<del>$1</del>');
    s = s.replace(/==([^=\n]+)==/g, '<mark>$1</mark>');
    s = s.replace(/(^|[^\w*])\*([^*\n]+)\*(?=$|[^\w*])/g, '$1<em>$2</em>');
    s = s.replace(/(^|[^\w])_([^_\n]+)_(?=$|[^\w])/g, '$1<em>$2</em>');

    // 换行：两个及以上空格强制换行，单换行保留为 <br>
    s = s.replace(/ {2,}\n/g, '<br>').replace(/\n/g, '<br>');

    // 还原占位符
    s = s.replace(new RegExp(`${PH}(\\d+)${PH}`, 'g'), (_, idx) => store[Number(idx)] || '');

    return s;
  }
}

/** 默认实例，方便直接引入使用 */
export const markdown = new Markdown();
