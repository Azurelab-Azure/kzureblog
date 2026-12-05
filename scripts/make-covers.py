#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""生成全站文章 PNG 封面（SVG 的 PNG 备份，确保浏览器兼容）。"""

from PIL import Image, ImageDraw, ImageFont
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'assets', 'covers')
os.makedirs(OUT, exist_ok=True)

COVERS = {
    'class1-1': ('Apparatus Classification', 'Low & High Voltage Guide', '#c2410c', 'circuit'),
    'class1-2': ('Circuit Breaker', 'Structure & Selection', '#c2410c', 'circuit'),
    'class1-3': ('Circuit Basics', 'Current, Voltage & Components', '#c2410c', 'circuit'),
    'class1-4': ('Series & Parallel', 'Resistors & Simplification', '#c2410c', 'circuit'),
    'class1-5': ('Circuit Analysis', 'Thevenin & Superposition', '#c2410c', 'circuit'),
    'class1-6': ('Fuses', 'Structure & Protection', '#c2410c', 'circuit'),
    'class2-1': ('Semiconductors', 'Diodes & Rectifiers', '#2563eb', 'chip'),
    'class2-2': ('Electronics Formulas', 'Quick Reference', '#2563eb', 'chip'),
    'hello-kz': ('Hello, KZ. Notes', 'A Static Blog Is Born', '#059669', 'pen'),
}

W, H = 1200, 630

def font(size, bold=False):
    candidates = [
        r'C:\Windows\Fonts\segoeui.ttf',
        r'C:\Windows\Fonts\msyh.ttc',
        r'C:\Windows\Fonts\simhei.ttf',
    ]
    if bold:
        candidates.insert(0, r'C:\Windows\Fonts\seguibd.ttf')
    for p in candidates:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                pass
    return ImageFont.load_default()

def draw_icon(d, kind, color):
    ox, oy = 900, 80
    if kind == 'circuit':
        d.ellipse([ox, oy, ox+200, oy+200], outline=color, width=6)
        d.line([(ox+40, oy+100), (ox+160, oy+100)], fill=color, width=6)
        d.line([(ox+100, oy+40), (ox+100, oy+160)], fill=color, width=6)
    elif kind == 'chip':
        d.rounded_rectangle([ox+30, oy+30, ox+170, oy+170], radius=12, outline=color, width=6)
        for i in range(4):
            p = ox + 60 + i*30
            d.line([(p, oy), (p, oy+30)], fill=color, width=6)
            d.line([(p, oy+170), (p, oy+200)], fill=color, width=6)
    else:
        d.polygon([(ox+60,oy+160),(ox+90,oy+90),(ox+160,oy+40),(ox+180,oy+70),(ox+110,oy+130)], outline=color, width=6)

for pid, (title, subtitle, color, icon) in COVERS.items():
    img = Image.new('RGB', (W, H), '#faf9f6')
    d = ImageDraw.Draw(img)
    for y in range(H):
        t = y / H
        d.line([(0,y),(W,y)], fill=(250, 249-int(9*t), 246-int(32*t)))
    rgb = tuple(int(color[i:i+2], 16) for i in (1,3,5))
    overlay = Image.new('RGBA', (W,H), (0,0,0,0))
    od = ImageDraw.Draw(overlay)
    draw_icon(od, icon, rgb + (30,))
    img = Image.alpha_composite(img.convert('RGBA'), overlay).convert('RGB')
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([24,24,W-24,H-24], radius=12, outline='#e7d9c0', width=2)
    d.rounded_rectangle([80,150,88,250], radius=4, fill=color)
    d.text((110, 200), title, font=font(52, True), fill='#24231f')
    d.text((110, 270), subtitle, font=font(28), fill='#5c5950')
    d.rounded_rectangle([80, 540, 132, 592], radius=12, fill=color)
    d.text((106, 566), 'KZ', font=font(22, True), fill='#ffffff', anchor='mm')
    d.text((148, 566), 'KZ. Notes - Electrical & Electronics', font=font(20), fill='#918d80', anchor='lm')
    path = os.path.join(OUT, pid + '.png')
    img.save(path, 'PNG', optimize=True)
    print('created', pid + '.png')
