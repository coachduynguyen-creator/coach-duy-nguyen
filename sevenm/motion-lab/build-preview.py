"""Dựng bản thử riêng; không ghi vào trang chủ SevenM đang live."""
from pathlib import Path
from urllib.parse import urljoin
import json
import re

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
content = json.loads((ROOT / 'components/home-content.json').read_text())
source = (ROOT / 'motionsites/index.html').read_text()

def absolute(m):
    key, value = m.groups()
    if not value.startswith(('#', 'https:', 'http:', 'mailto:', 'tel:', 'data:')):
        value = urljoin('/sevenm/motionsites/', value)
    return f'{key}="{value}"'

source = re.sub(r'(href|src)="([^"]+)"', absolute, source)
source = source.replace('<title>SevenM | Bản thử MotionSites</title>', '<title>SevenM | Bản thử mô hình và lộ trình chuyển động</title>')
source = source.replace('<body>', '<body class="motion-lab">')
source = source.replace('/sevenm/#hanh-trinh', '#hanh-trinh')
source = source.replace('/sevenm/#mo-hinh', '#mo-hinh')

model = content['mo-hinh']
model = model.replace('class="model-section"', 'class="model-section lab-model"')
model = model.replace('class="model-surface reveal"', 'class="model-surface lab-model-surface"')
model = model.replace('<div data-model-wheel></div>', '<div class="lab-wheel-scene"><div class="lab-wheel-aura" aria-hidden="true"></div><div data-lab-model-wheel></div></div>')
model = re.sub(r'<aside\b.*?</aside>', '''<aside class="lab-panel-shell" id="pillar-information" aria-label="Thông tin trụ cột đang chọn"><div class="lab-panels"></div></aside><p class="lab-sr" id="lab-selection-status" role="status" aria-live="polite"></p>''', model, flags=re.S)
source = re.sub(r'<section class="model-section".*?</section>', model, source, count=1, flags=re.S)

journey = content['hanh-trinh']
heading = re.search(r'<div class="journey-heading.*?</div>', journey, re.S)[0]
scope = re.search(r'<p class="journey-scope">.*?</p>', journey, re.S)[0]
articles = re.findall(r'<article\b.*?</article>', journey, re.S)
visuals, chapters = [], []
for i, article in enumerate(articles):
    copy = re.search(r'<div class="moment-copy">(.*?)</div><div class="moment-visual', article, re.S)[1]
    visual = re.search(r'(<div class="moment-visual.*)</article>', article, re.S)[1]
    visuals.append(visual)
    chapters.append(f'''<article class="lab-chapter" id="chang-{i+1}" data-chapter="{i}"><div class="lab-chapter-copy">{copy}</div><div class="lab-mobile-visual">{visual}</div></article>''')

stage_visuals = ''.join(f'<div class="lab-stage-scene{" is-active" if i == 0 else ""}" data-scene="{i}" aria-hidden="{"false" if i == 0 else "true"}">{v}</div>' for i, v in enumerate(visuals))
story = f'''<section class="journey lab-journey" id="hanh-trinh" aria-labelledby="journey-title"><div class="container">{heading}
<div class="lab-story">
 <div class="lab-stage-column"><div class="lab-stage"><div class="lab-stage-top"><img src="/sevenm/assets/logo.svg" alt="SevenM" width="128" height="22"><span><b id="lab-stage-count">01</b> / 03</span></div><div class="lab-stage-scenes">{stage_visuals}</div><div class="lab-stage-progress" aria-hidden="true"><span></span></div></div></div>
 <div class="lab-chapters"><div class="lab-story-track" aria-hidden="true"><span></span></div>{''.join(chapters)}</div>
</div>{scope}</div></section>'''
source = re.sub(r'<section class="journey".*?</section>', story, source, count=1, flags=re.S)

dock = '''<nav class="lab-dock" aria-label="So sánh bản thử"><span>BẢN THỬ</span><a href="#mo-hinh">Mô hình</a><a href="#hanh-trinh">Lộ trình</a><a href="/sevenm/" target="_blank" rel="noopener">Bản đang live <span aria-hidden="true">↗</span></a></nav>'''
source = source.replace('<div class="model-heading reveal">', dock + '<div class="model-heading reveal">', 1)
source = source.replace('</head>', '<link rel="stylesheet" href="/sevenm/motion-lab/lab.css?v=041226-2"><script defer src="/sevenm/motion-lab/lab.js?v=041226-2"></script></head>')
source = source.replace('</head>', '<link rel="stylesheet" href="/sevenm/motion-lab/atmosphere.css?v=041226-2"><script defer src="/sevenm/motion-lab/atmosphere.js?v=041226-2"></script></head>')
(HERE / 'index.html').write_text(source)
print('Đã dựng bản thử riêng sevenm/motion-lab/index.html.')
