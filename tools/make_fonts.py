#!/usr/bin/env python3
"""Embed Playfair Display (judul) + Plus Jakarta Sans (isi) sebagai data URI.
Sumber: Fontsource (OFL). Hanya subset latin, bobot yang dipakai."""
import base64, pathlib
ROOT=pathlib.Path(__file__).resolve().parent.parent
FACES=[
 ("Playfair Display",600,"tools/fonts-pkg/playfair/files/playfair-display-latin-600-normal.woff2"),
 ("Playfair Display",700,"tools/fonts-pkg/playfair/files/playfair-display-latin-700-normal.woff2"),
 ("Plus Jakarta Sans",400,"tools/fonts-pkg/jakarta/files/plus-jakarta-sans-latin-400-normal.woff2"),
 ("Plus Jakarta Sans",500,"tools/fonts-pkg/jakarta/files/plus-jakarta-sans-latin-500-normal.woff2"),
 ("Plus Jakarta Sans",600,"tools/fonts-pkg/jakarta/files/plus-jakarta-sans-latin-600-normal.woff2"),
 ("Plus Jakarta Sans",700,"tools/fonts-pkg/jakarta/files/plus-jakarta-sans-latin-700-normal.woff2"),
 ("Plus Jakarta Sans",800,"tools/fonts-pkg/jakarta/files/plus-jakarta-sans-latin-800-normal.woff2"),
]
out=[]
for fam,w,rel in FACES:
    data=base64.b64encode((ROOT/rel).read_bytes()).decode()
    out.append(f"@font-face{{font-family:'{fam}';font-style:normal;font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{data}) format('woff2')}}")
(ROOT/'src/fonts.css').write_text("\n".join(out))
print('fonts.css',sum(len(x) for x in out),'bytes')
