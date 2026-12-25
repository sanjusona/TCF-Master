#!/usr/bin/env python3
"""Inline the modular site into one self-contained HTML file."""
import io, re, os, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(os.path.dirname(ROOT), 'TCF-Canada-Full-Site.html')

html = io.open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()

# stylesheet
css = io.open(os.path.join(ROOT, 'css', 'styles.css'), encoding='utf-8').read()
html = html.replace('<link rel="stylesheet" href="css/styles.css">',
                    '<style>\n' + css + '\n</style>')

# scripts
scripts = re.findall(r'<script src="([^"]+)"></script>', html)
for src in scripts:
    path = os.path.join(ROOT, src)
    code = io.open(path, encoding='utf-8').read()
    code = code.replace('</script>', '<\\/script>')
    html = html.replace('<script src="%s"></script>' % src,
                        '<script>\n/* ===== %s ===== */\n%s\n</script>' % (src, code))

io.open(OUT, 'w', encoding='utf-8').write(html)
print('inlined %d scripts + stylesheet -> %s (%d KB)' % (len(scripts), OUT, len(html) // 1024))
