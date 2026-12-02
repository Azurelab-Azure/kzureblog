# 纯静态博客的数据组织方式

这套博客把"数据"和"内容"分开放。

## 目录约定

```
/workspace
├── data/            # 索引与配置（JSON）
│   ├── site.json
│   ├── posts.json
│   ├── categories.json
│   ├── tags.json
│   ├── links.json
│   └── about.json
├── content/posts/   # 正文（Markdown / HTML）
└── assets/          # 图片、音频、视频
```

`data/posts.json` 是文章的目录，每一条记录指向一个正文文件：

```json
{
  "id": "hello-kz",
  "title": "你好，KZ. 手记",
  "date": "2026-11-20",
  "type": "md",
  "file": "content/posts/hello-kz.md",
  "categories": ["随笔"],
  "tags": ["开始", "独立开发"]
}
```

## 为什么这样分

1. **索引轻**：列表页、归档页、分类页只需要读 JSON，不用拉取全部正文。
2. **内容独立**：Markdown 文件可以脱离博客被任何编辑器打开。
3. **类型可扩展**：`type` 字段决定渲染方式，目前支持 `md`、`html`、`video`、`music`。

## 渲染流程

```
路由 → 读取 JSON 索引 → 过滤/排序 → 读取正文 → 组件渲染 → 写入页面
```

路由使用 hash，刷新与分享都不会 404，也不需要服务器做路径回退。这对静态托管非常友好。

> 没有服务端，意味着部署就是把文件夹传上去。就这么简单。
