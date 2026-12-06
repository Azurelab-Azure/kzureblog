#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""为下载失败的网站绘制品牌风格 favicon。"""

from PIL import Image, ImageDraw, ImageFont
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'assets', 'favicons')
os.makedirs(OUT, exist_ok=True)

def font(size):
    for p in [r'C:\Windows\Fonts\seguibd.ttf', r'C:\Windows\Fonts\msyhbd.ttc', r'C:\Windows\Fonts\simhei.ttf']:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                pass
    return ImageFont.load_default()

def make(slug, bg, text, fg='#ffffff', shape='rounded'):
    img = Image.new('RGBA', (128, 128), (0,0,0,0))
    d = ImageDraw.Draw(img)
    if shape == 'rounded':
        d.rounded_rectangle([0,0,127,127], radius=28, fill=bg)
    else:
        d.ellipse([0,0,127,127], fill=bg)
    d.text((64, 64), text, font=font(56), fill=fg, anchor='mm')
    path = os.path.join(OUT, slug + '.webp')
    img.save(path, 'WEBP', quality=90)
    print('created', slug + '.webp')

make('codegin', '#c2410c', 'CG')
make('webdev', '#1a73e8', 'W')
make('invaliddate', '#6d28d9', 'ID')
make('caniuse', '#00a3e0', 'CI')
