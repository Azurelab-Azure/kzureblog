#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""下载各网站的 favicon，提取品牌主色，保存为 WebP，并更新 JSON。"""

from PIL import Image
import requests
import json
import os
import io

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'assets', 'favicons')
os.makedirs(OUT, exist_ok=True)

# 网站 -> 域名 / 备用图标风格
SITES = {
    'https://codegin.top/': ('codegin', '#c2410c'),
    'https://developer.mozilla.org/': ('mdn', '#000000'),
    'https://web.dev/': ('webdev', '#1a73e8'),
    'https://css-tricks.com/': ('csstricks', '#ff7a18'),
    'https://github.com/': ('github', '#181717'),
    'https://invaliddate.org/': ('invaliddate', '#6d28d9'),
    'https://sspai.com/': ('sspai', '#e85639'),
    'https://caniuse.com/': ('caniuse', '#00a3e0'),
    'https://www.figma.com/': ('figma', '#f24e1e'),
}

HEADERS = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'}


def fetch_favicon(url):
    """尝试多种方式获取 favicon"""
    from urllib.parse import urlparse
    domain = urlparse(url).netloc
    candidates = [
        f'https://www.google.com/s2/favicons?domain={domain}&sz=128',
        f'{url.rstrip("/")}/favicon.ico',
        f'https://{domain}/favicon.ico',
        f'https://{domain}/apple-touch-icon.png',
    ]
    for u in candidates:
        try:
            r = requests.get(u, headers=HEADERS, timeout=8)
            if r.status_code == 200 and len(r.content) > 200:
                img = Image.open(io.BytesIO(r.content))
                img.load()
                return img.convert('RGBA')
        except Exception:
            continue
    return None


def dominant_color(img, fallback):
    """从图片提取出现最多的非透明非白黑色"""
    small = img.resize((32, 32))
    counts = {}
    for r, g, b, a in small.getdata():
        if a < 128:
            continue
        if r > 240 and g > 240 and b > 240:
            continue
        if r < 20 and g < 20 and b < 20:
            continue
        # 量化
        key = (r // 32 * 32, g // 32 * 32, b // 32 * 32)
        counts[key] = counts.get(key, 0) + 1
    if not counts:
        return fallback
    top = max(counts, key=counts.get)
    return '#%02x%02x%02x' % top


result = {}
for url, (slug, fallback) in SITES.items():
    img = fetch_favicon(url)
    if img:
        # 保存 webp
        path = os.path.join(OUT, slug + '.webp')
        img.save(path, 'WEBP', quality=90)
        color = dominant_color(img, fallback)
        print('OK', slug, img.size, color)
    else:
        path = ''
        color = fallback
        print('FALLBACK', slug, color)
    result[url] = {'favicon': f'./assets/favicons/{slug}.webp' if path else '', 'color': color}

# 更新 links.json 和 bookmarks.json
for filename, key in [('links.json', 'links'), ('bookmarks.json', 'bookmarks')]:
    p = os.path.join(ROOT, 'data', filename)
    d = json.load(open(p, encoding='utf-8'))
    for item in d[key]:
        info = result.get(item['url'])
        if info:
            item['favicon'] = info['favicon']
            item['color'] = info['color']
    json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    open(p, 'a', encoding='utf-8').write('\n')
    print('updated', filename)

print('done')
