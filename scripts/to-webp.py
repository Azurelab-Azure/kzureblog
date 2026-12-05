#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把所有实际使用的图片转换为 WebP，并更新全站引用路径。"""

from PIL import Image
import os, json, re, glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# 需要转换的目录（跳过 _source/raw 生成源图）
TARGET_DIRS = [
    'assets/covers',
    'assets/media',
    'assets/top',
    'assets/class1-2',
]
EXT = ('.png', '.jpg', '.jpeg', '.bmp')

converted = []
for rel in TARGET_DIRS:
    folder = os.path.join(ROOT, rel)
    if not os.path.isdir(folder):
        continue
    for f in os.listdir(folder):
        if not f.lower().endswith(EXT):
            continue
        src = os.path.join(folder, f)
        dst = os.path.splitext(src)[0] + '.webp'
        img = Image.open(src).convert('RGB')
        img.save(dst, 'WEBP', quality=88, method=6)
        converted.append((src, dst))
        print('converted', os.path.relpath(src, ROOT), '->', os.path.basename(dst))

# 删除旧图片（转换成功后）
for src, dst in converted:
    if os.path.exists(dst) and os.path.exists(src):
        os.remove(src)

print('total converted:', len(converted))

# ---------- 更新引用 ----------
def replace_in_file(path, pairs):
    if not os.path.exists(path):
        return
    s = open(path, encoding='utf-8').read()
    orig = s
    for old, new in pairs:
        s = s.replace(old, new)
    if s != orig:
        open(path, 'w', encoding='utf-8').write(s)
        print('updated', os.path.relpath(path, ROOT))

# 通用扩展名替换（针对具体文件名）
def webp_pairs():
    pairs = []
    for src, dst in converted:
        old = os.path.basename(src)
        new = os.path.basename(dst)
        pairs.append((old, new))
    return pairs

pairs = webp_pairs()

# data/*.json
for f in glob.glob(os.path.join(ROOT, 'data', '*.json')):
    replace_in_file(f, pairs)

# content/posts/*.md
for f in glob.glob(os.path.join(ROOT, 'content', 'posts', '*', '*.md')):
    replace_in_file(f, pairs)

# index.html
replace_in_file(os.path.join(ROOT, 'index.html'), pairs)

# css/*.css
for f in glob.glob(os.path.join(ROOT, 'css', '*.css')):
    replace_in_file(f, pairs)

# js/**/*.js
for f in glob.glob(os.path.join(ROOT, 'js', '**', '*.js'), recursive=True):
    replace_in_file(f, pairs)

# scripts 中的生成规则也更新为 webp（避免以后生成 png）
for name in ['translate.py', 'make-covers.py', 'make-svg-covers.py', 'make-og-cover.py']:
    p = os.path.join(ROOT, 'scripts', name)
    if not os.path.exists(p):
        continue
    s = open(p, encoding='utf-8').read()
    s = s.replace(".png'", ".webp'").replace('.png")', '.webp")')
    s = s.replace(" + '.png'", " + '.webp'")
    open(p, 'w', encoding='utf-8').write(s)
    print('updated script', name)

print('done')
