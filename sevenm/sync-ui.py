#!/usr/bin/env python3
"""Dựng cùng menu, chân trang và lớp giao diện cho các trang SevenM."""
from pathlib import Path
from urllib.parse import urljoin
import re

ROOT = Path(__file__).resolve().parent
VERSION = '021226-unified-3'
header = (ROOT / 'components/header.html').read_text().strip()
footer = (ROOT / 'components/footer.html').read_text().strip()

def shell(s, subpage):
    s = re.sub(r'(<h[1-4]\b[^>]*>)(.*?)(</h[1-4]>)', lambda m: m[1] + re.sub(r'\s*<br\s*/?>\s*', ' <br> ', m[2]) + m[3], s, flags=re.S)
    # Xóa toàn bộ vùng menu cũ, gồm dialog của bản trang chủ mới.
    s = re.sub(r'<header\b.*?</header>\s*(?:<dialog\b[^>]*id="mobile-menu".*?</dialog>)?', header, s, count=1, flags=re.S)
    s = re.sub(r'<footer\b.*?</footer>', footer, s, count=1, flags=re.S)
    s = re.sub(r'<button\b[^>]*class="back-top".*?</button>', '', s, flags=re.S)
    s = re.sub(r'<(?:link|script)\b[^>]*(?:href|src)="[^"\s]*ui-(?:shell|pages)\.(?:css|js)[^"]*"[^>]*(?:></script>|>)', '', s)
    s = re.sub(r'((?:href|src)="[^"]*(?:app\.js|experience\.js|space\.js|partner-strip\.css))(?:\?[^"]*)?"', lambda m: m[1] + '?v=' + VERSION + '"', s)
    additions = f'<link rel="stylesheet" href="/sevenm/ui-shell.css?v={VERSION}">'
    if subpage:
        additions += f'<link rel="stylesheet" href="/sevenm/ui-pages.css?v={VERSION}">'
    additions += f'<script defer src="/sevenm/ui-shell.js?v={VERSION}"></script>'
    s = re.sub(r'\n{3,}', '\n\n', s)
    return s.replace('</head>', additions + '</head>')

source = (ROOT / 'benadep/index.html').read_text()
def absolute(m):
    key, value = m.groups()
    if not value.startswith(('#', 'https:', 'http:', 'mailto:', 'tel:', 'data:')):
        value = urljoin('/sevenm/benadep/', value)
    return f'{key}="{value}"'
home = re.sub(r'(href|src)="([^"]+)"', absolute, source)
home = home.replace('<body>', '<body class="u-home">')
home = re.sub(r'<section class="partner-band".*?</section>', (ROOT / 'components/client-strip.html').read_text() + (ROOT / 'components/pain-section.html').read_text(), home, count=1, flags=re.S)
home = home.replace('</head>', f'<link rel="canonical" href="https://coachduynguyen.vn/sevenm/"><link rel="stylesheet" href="/sevenm/pain-section.css?v={VERSION}"><script defer src="/sevenm/pain-section.js?v={VERSION}"></script></head>')
home = home.replace('#sevenm-selector', '#mo-hinh')
home = home.replace('Bản thử kết hợp SevenM và bố cục Benadep · Chưa thay website hiện hành', '')
(ROOT / 'index.html').write_text(shell(home, False))

count = 1
for p in sorted(ROOT.rglob('*.html')):
    if p == ROOT / 'index.html' or any(part in p.relative_to(ROOT).parts for part in ('assets', 'components', 'thu-nghiem')):
        continue
    s = p.read_text()
    subpage = bool(re.search(r'<body\b[^>]*class="[^"]*subpage', s))
    if not subpage and p != ROOT / 'benadep/index.html':
        continue
    p.write_text(shell(s, subpage))
    count += 1
print(f'Đã đồng bộ menu và chân trang cho {count} trang.')
