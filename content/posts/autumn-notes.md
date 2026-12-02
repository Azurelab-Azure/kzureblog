# 秋日代码片段

一些零碎但好用的原生 JavaScript 片段，随手记在这里。

## 防抖

搜索框输入时常用，停止输入一段时间后才执行：

```js
function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
```

## 节流

滚动监听时限制执行频率：

```js
function throttle(fn, interval = 200) {
  let last = 0;
  return (...args) => {
    const now = Date.now();
    if (now - last >= interval) {
      last = now;
      fn(...args);
    }
  };
}
```

## 安全转义

把可能包含 HTML 的文本转成安全的字符串：

```js
function escapeHtml(str) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(str).replace(/[&<>"']/g, (c) => map[c]);
}
```

> 片段虽小，但每个都经得起反复使用。

天气凉了，记得加衣。
