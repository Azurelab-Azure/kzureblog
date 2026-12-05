/**
 * 数据仓库
 * 统一加载并派生所有 JSON 数据，供视图层消费。
 */

import { fetchJSON, fetchText } from './http.js';
import { sortByDateDesc, groupBy, getYearMonth, getYear } from './utils.js';
import { lang } from './i18n.js';

class Store {
  constructor() {
    this.ready = false;
    this.site = null;
    this.posts = [];
    this.categories = [];
    this.groups = [];
    this.tags = [];
    this.links = null;
    this.bookmarks = null;
    this.about = null;
  }

  /** 并行加载全部索引文件 */
  async init() {
    const [site, postsData, categoriesData, tagsData, links, bookmarks, about] = await Promise.all([
      fetchJSON('data/site.json'),
      fetchJSON('data/posts.json'),
      fetchJSON('data/categories.json'),
      fetchJSON('data/tags.json'),
      fetchJSON('data/links.json'),
      fetchJSON('data/bookmarks.json'),
      fetchJSON('data/about.json')
    ]);
    this.site = site;
    this.posts = sortByDateDesc(postsData.posts || []);
    this.categories = categoriesData.categories || [];
    this.groups = categoriesData.groups || [];
    this.tags = tagsData.tags || [];
    this.links = links;
    this.bookmarks = bookmarks;
    this.about = about;
    this.ready = true;
    return this;
  }

  /** 按 id 取文章 */
  getPost(id) {
    return this.posts.find((post) => post.id === id) || null;
  }

  /** 读取文章正文：按当前语言选择中文/英文文件，图片路径共用 */
  getPostContent(post) {
    if (!post) return Promise.resolve('');
    const file = lang() === 'en' && post.fileEn ? post.fileEn : post.file;
    if (!file) return Promise.resolve('');
    return fetchText(file);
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

  /** 按组合名取该组合下的全部文章 */
  getPostsByGroup(groupName) {
    const group = this.groups.find((g) => g.name === groupName);
    if (!group) return [];
    const names = group.categories || [];
    return this.posts.filter((post) => (post.categories || []).some((c) => names.includes(c)));
  }

  /** 取某个分类所属的组合 */
  getGroupOfCategory(categoryName) {
    return this.groups.find((g) => (g.categories || []).includes(categoryName)) || null;
  }

  /** 组合及其文章数量 */
  groupStats() {
    return this.groups.map((group) => ({
      ...group,
      count: this.getPostsByGroup(group.name).length
    }));
  }

  /** 相关文章：按标签/分类重合度排序，排除自身 */
  getRelatedPosts(post, limit = 3) {
    if (!post) return [];
    const tags = new Set(post.tags || []);
    const cats = new Set(post.categories || []);
    return this.posts
      .filter((p) => p.id !== post.id)
      .map((p) => {
        const sharedTags = (p.tags || []).filter((t) => tags.has(t)).length;
        const sharedCats = (p.categories || []).filter((c) => cats.has(c)).length;
        return { post: p, score: sharedTags * 2 + sharedCats };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score || String(b.post.date).localeCompare(String(a.post.date)))
      .slice(0, limit)
      .map((item) => item.post);
  }

  /** 站长计：文章总数 */
  get postCount() {
    return this.posts.length;
  }
}

export const store = new Store();
