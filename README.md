# KZ. 手记

一个纯静态、无服务端的个人博客框架。原生 HTML / CSS / JavaScript 构建，零依赖、零框架。

## 特性

- **无服务端**：所有内容为静态文件，部署即上传文件夹。
- **数据即目录**：索引与配置全部放在 `data/*.json`，可读、可改、可版本管理。
- **Markdown 组件**：内置解析器，支持标题、强调、列表、任务列表、引用、表格、代码块、图片、自动链接、原始 HTML 透传等。
- **多内容类型**：支持 `md`、`html`、`video`、`music` 四种文章。
- **完整页面**：首页、归档、分类、标签、友联、关于，配侧边栏与响应式布局。
- **矢量图标**：全站图标为内联 SVG，无表情符号、无字体图标。
- **主题切换**：浅色 / 深色，记忆偏好，跟随系统。
- **Hash 路由**：刷新与分享不 404，无需服务器路径回退。

## 本地运行

由于浏览器安全策略，`fetch` 读取本地 JSON 需要通过 HTTP 访问。在项目根目录启动任意静态服务：

```bash
python3 -m http.server 8000
```

然后打开 <http://localhost:8000>。

## 目录结构

```
/workspace
├── index.html              # 入口
├── css/                    # 样式（base / layout / components / pages）
├── js/
│   ├── app.js              # 应用入口
│   ├── core/               # 内核：路由、仓库、请求、Markdown、图标、主题、工具
│   ├── ui/                 # 布局与共享组件
│   └── views/              # 各页面视图
├── data/                   # JSON 数据目录
│   ├── site.json           # 站点配置、导航、社交
│   ├── posts.json          # 文章索引
│   ├── categories.json     # 分类
│   ├── tags.json           # 标签
│   ├── links.json          # 友联
│   └── about.json          # 关于
├── content/
│   └── posts/              # 正文（Markdown / HTML）
└── assets/
    └── media/              # 图片、音频、视频
```

## 新增一篇文章

1. 在 `content/posts/` 创建正文文件，例如 `my-post.md`（或 `.html`）。
2. 在 `data/posts.json` 的 `posts` 数组追加一条记录：

```json
{
  "id": "my-post",
  "title": "文章标题",
  "date": "2026-12-01",
  "type": "md",
  "file": "content/posts/my-post.md",
  "summary": "一句话摘要",
  "categories": ["技术"],
  "tags": ["前端"],
  "featured": false,
  "cover": ""
}
```

字段说明：

| 字段 | 说明 |
| :--- | :--- |
| `id` | 唯一标识，用于路由 `#/post/{id}` |
| `date` / `updated` | 日期，格式 `YYYY-MM-DD` |
| `type` | `md` / `html` / `video` / `music` |
| `file` | 正文文件路径 |
| `media` | 音视频文章必填，含 `src`，视频可选 `poster` |
| `featured` | 是否在首页精选区展示 |
| `cover` | 封面图路径，留空则不显示 |

`video` 与 `music` 类型额外需要：

```json
"media": { "src": "assets/media/demo.mp4", "poster": "" }
```

## 修改站点信息

- 站点名称、导航、社交链接：编辑 `data/site.json`。
- 友联：编辑 `data/links.json`。
- 关于页：编辑 `data/about.json`。
- 分类与标签：编辑 `data/categories.json`、`data/tags.json`。

分类与标签通过文章记录里的名称字符串关联，无需手动维护计数——统计由仓库自动计算。

## 部署

上传整个目录到任意静态托管（GitHub Pages、Cloudflare Pages、对象存储静态网站等）即可，无需构建步骤。
