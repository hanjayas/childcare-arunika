#!/usr/bin/env python3
"""Ikon launcher resmi ChildCare Arunika: anime line-art garis tegas (2-3x) tunas ditadah dua
tangan, akar hati, kuncup krem + matahari amber, latar pastel sage polos.
Sumber: tools/icon-source.png (1024px, full-bleed).
Adaptive icon sama tipe dgn WA Backup Reader/BundaCare: foreground 432px
zoom-out zona aman, background warna senada, legacy + round mipmaps."""
import pathlib
from PIL import Image, ImageDraw
ROOT=pathlib.Path(__file__).resolve().parent.parent
BG=(190,208,168)  # #BED0A8 pastel sage
src=Image.open(ROOT/'tools/icon-source.png').convert('RGB')

def zoomed(size, scale=0.90):
    """Subjek diperkecil ke zona aman, pinggir diisi warna latar senada."""
    canvas=Image.new('RGB',(size,size),BG)
    inner=round(size*scale)
    canvas.paste(src.resize((inner,inner),Image.LANCZOS),((size-inner)//2,(size-inner)//2))
    return canvas.convert('RGBA')

def masked(im, kind):
    s=im.width
    m=Image.new('L',(s,s),0)
    d=ImageDraw.Draw(m)
    if kind=='round':
        d.ellipse([0,0,s-1,s-1],fill=255)
    else:
        d.rounded_rectangle([0,0,s-1,s-1],radius=round(s*0.22),fill=255)
    out=im.copy(); out.putalpha(m); return out

# adaptive foreground 432px
fg=zoomed(432)
fg.quantize(colors=256,method=Image.Quantize.FASTOCTREE).save(
    ROOT/'app/src/main/res/drawable-nodpi/ic_launcher_foreground.png',optimize=True)
# background color senada
colors=ROOT/'app/src/main/res/values/colors.xml'
colors.parent.mkdir(parents=True,exist_ok=True)
colors.write_text('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n'
    '    <color name="ic_launcher_background">#BED0A8</color>\n</resources>\n')
# legacy + round mipmaps
master=zoomed(512)
master.save(ROOT/'icon-512.png')
for name,size in [('mdpi',48),('hdpi',72),('xhdpi',96),('xxhdpi',144),('xxxhdpi',192)]:
    d=ROOT/f'app/src/main/res/mipmap-{name}'; d.mkdir(parents=True,exist_ok=True)
    base=master.resize((size,size),Image.LANCZOS)
    masked(base,'rounded').quantize(colors=256,method=Image.Quantize.FASTOCTREE).save(d/'ic_launcher.png',optimize=True)
    masked(base,'round').quantize(colors=256,method=Image.Quantize.FASTOCTREE).save(d/'ic_launcher_round.png',optimize=True)
print('icon anime from icon-source.png, adaptive+legacy+round')
