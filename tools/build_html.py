#!/usr/bin/env python3
import pathlib, json
ROOT=pathlib.Path(__file__).resolve().parent.parent
html=(ROOT/'src/app.html').read_text()
who=(ROOT/'src/who-lms.json').read_text()
js=(ROOT/'src/app.js').read_text()
fonts=(ROOT/'src/fonts.css').read_text()
html=html.replace('/*FONTS*/', fonts)
html=html.replace('/*WHO_LMS*/', 'const WHO='+who+';\n'+js)
out=ROOT/'app/src/main/assets/index.html'
out.parent.mkdir(parents=True,exist_ok=True)
out.write_text(html)
print('html',len(html),'bytes ->',out,'+',pub)
