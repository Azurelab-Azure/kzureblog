/**
 * 数据仓库
 * 统一加载并派生所有 JSON 数据，供视图层消费。
 */

import { fetchJSON, fetchText } from './http.js';
import { sortByDateDesc, groupBy, getYearMonth, getYear } from './utils.js';

class Store {
  constructor() {
    this.ready = false;
    this.site = null;
    this.posts = [];
    this.categories = [];
    this.tags = [];
    this.links = null;
    this.about = null;
  }

  /** 并行加载全部索引文件 */
  async init() {
    const [site, postsData, categoriesData, tagsData, links, about] = await Promise.all([
      fetchJSON('data/site.json'),
      fetchJSON('data/posts.json'),
      fetchJSON('data/categories.json'),
      fetchJSON('data/tags.json'),
      fetchJSON('data/links.json'),
      fetchJSON('data/about.json')
    ]);
    this.site = site;
    this.posts = sortByDateDesc(postsData.posts || []);
    this.categories = categoriesData.categories || [];
    this.tags = tagsData.tags || [];
    this.links = links;
    this.about = about;
    this.ready = true;
    return this;
  }

  /** 按 id 取文章 */
  getPost(id) {
    return this.posts.find((post) => post.id === id) || null;
  }

  /** 读取文章正文（Markdown 或 HTML） */
  getPostContent(post) {
    if (!post || !post.file) return Promise.resolve('');
    return fetchText(post.file);
  }

  /** 上一篇文章（按时间顺序更旧的一篇） */
  getPrevPost(post) {
    const idx = this.posts.findIndex((p) => p.id === post.id);
    return idx >= 0 && idx < this.posts.length - 1 ? this.posts[idx + 1] : null;
  }

  /** 下一篇文章（更新的一篇） */
  getNextPost(post) {
    const idx = this.posts.findIndex((p) => p.id === post.id);
    return idx > 0 ? this.posts[idx - 1] : null;
  }

  /** 按分类名取文章 */
  getPostsByCategory(category) {
    return this.posts.filter((post) => (post.categories || []).includes(category));
  }

  /** 按标签名取文章 */
  getPostsByTag(tag) {
    return this.posts.filter((post) => (post.tags || []).includes(tag));
  }

  /** 分类及对应数量 */
  categoryStats() {
    return this.categories.map((cat) => ({
      ...cat,
      count: this.getPostsByCategory(cat.name).length
    }));
  }

  /** 标签及对应数量 */
  tagStats() {
    return this.tags.map((tag) => ({
      ...tag,
      count: this.getPostsByTag(tag.name).length
    })).filter((tag) => tag.count > 0);
  }

  /** 归档：按 年 -> 月 -> 文章 分组 */
  archive() {
    const byMonth = groupBy(this.posts, (post) => getYearMonth(post.date));
    const byYear = {};
    Object.keys(byMonth)
      .sort((a, b) => b.localeCompare(a))
      .forEach((ym) => {
        const year = getYear(ym);
        (byYear[year] ||= []).push({ month: ym, posts: byMonth[ym] });
      });
    return byYear;
  }

  /** 站长计：文章总数 */
  get postCount() {
    return this.posts.length;
  }
}

export const store = new Store();
