# 为什么全站只用矢量图标

在这个博客里，你看不到一个表情符号，也看不到字体图标库。所有图标都是内联的 SVG。

## 三个理由

1. **清晰**：矢量图形在任意分辨率下都锐利，不会在高分屏上发虚。
2. **可控**：颜色通过 `currentColor` 继承，主题切换时图标自动跟着变。
3. **轻量**：只引入用到的图标，没有额外的字体文件请求。

## 用法

图标统一收在一个组件里，调用时给出名字即可：

```js
import { icon } from '../core/icons.js';
element.innerHTML = icon('arrow-right');
```

图标本身是描边风格，线宽统一，圆角一致：

```html
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
  <path d="M5 12h14M13 6l6 6-6 6" />
</svg>
```

## 命名规范

| 场景 | 图标名 | 含义 |
| :--- | :--- | :--- |
| 导航 | `home` `archive` `grid` | 主要区块 |
| 文章 | `calendar` `tag` `clock` | 元信息 |
| 操作 | `arrow-right` `arrow-up` `moon` `sun` | 交互 |

一致的图标语言能让界面更安静，也更好懂。
