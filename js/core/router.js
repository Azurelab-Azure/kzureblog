/**
 * 极简 Hash 路由
 * 静态站点友好：无需服务器路径回退，刷新不 404。
 */

class Router {
  constructor() {
    this.routes = [];
    this.notFound = null;
    this.beforeRender = null;
    this.afterRender = null;
  }

  /** 注册路由，支持 :id 参数 */
  on(pattern, handler) {
    this.routes.push({ pattern, handler, keys: this.extractKeys(pattern) });
    return this;
  }

  /** 设置 404 处理 */
  fallback(handler) {
    this.notFound = handler;
    return this;
  }

  extractKeys(pattern) {
    return (pattern.match(/:([^/]+)/g) || []).map((key) => key.slice(1));
  }

  path() {
    const hash = window.location.hash.replace(/^#/, '') || '/';
    const path = hash.split('?')[0] || '/';
    return path.startsWith('/') ? path : '/' + path;
  }

  match(path) {
    const segments = path.split('/').filter(Boolean);
    for (const route of this.routes) {
      const patternSegments = route.pattern.split('/').filter(Boolean);
      if (patternSegments.length !== segments.length) continue;
      const params = {};
      let ok = true;
      for (let i = 0; i < patternSegments.length; i++) {
        const p = patternSegments[i];
        if (p.startsWith(':')) {
          params[p.slice(1)] = decodeURIComponent(segments[i]);
        } else if (p !== segments[i]) {
          ok = false;
          break;
        }
      }
      if (ok) return { handler: route.handler, params };
    }
    return null;
  }

  /** 触发一次渲染 */
  resolve() {
    if (this.beforeRender) this.beforeRender();
    const path = this.path();
    const matched = this.match(path);
    const handler = matched ? matched.handler : this.notFound;
    const params = matched ? matched.params : {};
    if (handler) {
      Promise.resolve(handler(params, path)).then(() => {
        if (this.afterRender) this.afterRender(path);
      });
    }
  }

  /** 启动路由监听 */
  start() {
    window.addEventListener('hashchange', () => this.resolve());
    this.resolve();
  }

  /** 导航到指定路径 */
  navigate(path) {
    if (this.path() === path) {
      this.resolve();
      return;
    }
    window.location.hash = path;
  }
}

export const router = new Router();
