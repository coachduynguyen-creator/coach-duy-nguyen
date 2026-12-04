"""Dựng bản so sánh riêng, dùng nguyên nội dung hiện hành của SevenM."""
from pathlib import Path
import re
import json

here = Path(__file__).parent
root = here.parent
content = json.loads((root / 'components/home-content.json').read_text())

def section(name):
    return content[name]

journey = section('hanh-trinh')
learning = section('thu-vien')
# Bìa có chữ chỉ xuất hiện trong vùng ảnh riêng, không dùng làm nền cho chữ khác.
learning = learning.replace('<img src="/sevenm/assets/library/dao-tao-nhan-vien-lam-duoc-viec-nhu-nguoi-chu.jpg" alt="Tài liệu đào tạo nhân viên làm được việc" width="1280" height="720" loading="lazy">', '<figure class="learn-media"><img src="/sevenm/assets/huan-luyen.webp" alt="Coach Duy huấn luyện trực tiếp" width="1400" height="932" loading="lazy"></figure>')
learning = learning.replace('<img src="/sevenm/assets/library/gioi-thieu-mo-hinh-7m.jpg" alt="Tài liệu giới thiệu mô hình 7M" width="1280" height="720" loading="lazy">', '<figure class="learn-media learn-cover"><img src="/sevenm/assets/library/gioi-thieu-mo-hinh-7m.jpg" alt="Bìa tài liệu giới thiệu mô hình 7M" width="1280" height="720" loading="lazy"></figure>')
clients = (root / 'components/client-strip.html').read_text().replace('src="assets/', 'src="/sevenm/assets/')
footer = (root / 'components/footer.html').read_text()
pain = (root / 'components/pain-section.html').read_text().replace('#sevenm-selector', '#mo-hinh')
model = section('mo-hinh')
contact = section('lien-he')
closing = section('closing')
closing = re.sub(r'<img\b[^>]*>', '<div class="closing-beam" aria-hidden="true"></div>', closing, count=1)
closing = closing.replace('class="closing"', 'class="closing container"').replace('class="container reveal"', 'class="closing-content reveal"')
review = content['review']
header = (root / 'components/header.html').read_text().replace('class="nav-shell"', 'class="nav-shell glass"')

html = '''<!doctype html>
<html lang="vi"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#080f1b">
<title>SevenM | Bản thử MotionSites</title>
<meta name="description" content="SevenM cùng doanh nghiệp thiết kế hệ thống và đưa vào vận hành.">
<link rel="icon" href="/sevenm/assets/logo.svg" type="image/svg+xml">
<link rel="preload" href="/sevenm/assets/space-2.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/sevenm/assets/fonts.css">
<link rel="stylesheet" href="/sevenm/sevenm-demo.css">
<link rel="stylesheet" href="/sevenm/framework-wheel.css">
<link rel="stylesheet" href="/sevenm/pain-section.css">
<link rel="stylesheet" href="design.css">
<link rel="stylesheet" href="shell.css">
<script defer src="/sevenm/sevenm-standards.js"></script>
<script defer src="/sevenm/framework-wheel.js"></script>
<script defer src="/sevenm/sevenm-demo.js"></script>
<script defer src="/sevenm/pain-section.js"></script>
<script defer src="motion.js"></script>
</head><body>
<a class="skip" href="#noi-dung">Đến nội dung chính</a>
<div class="grain" aria-hidden="true"></div>
<header class="site-header"><div class="nav-shell glass">
 <a class="brand" href="#top" aria-label="SevenM, đầu trang"><img src="/sevenm/assets/logo.svg" alt="SevenM" width="188" height="30"></a>
 <nav class="desktop-nav" aria-label="Điều hướng chính"><a href="#mo-hinh">Phương pháp</a><a href="#hanh-trinh">Cách đồng hành</a><a href="#thu-vien">Thư viện</a></nav>
 <a class="button primary nav-cta" href="/sevenm/co-van-1-1/">Trao đổi 1-1 <span aria-hidden="true">↗</span></a>
 <button class="menu-toggle" type="button" aria-label="Mở menu" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span></button>
</div></header>
<dialog id="mobile-menu" aria-label="Điều hướng SevenM"><div class="menu-head"><img src="/sevenm/assets/logo.svg" alt="SevenM" width="170" height="28"><button class="menu-close" aria-label="Đóng menu">×</button></div><nav><a href="#mo-hinh">Phương pháp 7M <span>01</span></a><a href="#hanh-trinh">Cách đồng hành <span>02</span></a><a href="#thu-vien">Thư viện <span>03</span></a><a href="/sevenm/coach-duy/">Coach Duy Nguyễn <span>↗</span></a></nav><a class="button primary" href="/sevenm/co-van-1-1/">Trao đổi cùng cố vấn <span>↗</span></a></dialog>
<main id="noi-dung">
<section class="hero" id="top" aria-labelledby="hero-title">
 <div class="hero-field" aria-hidden="true"><canvas id="flow-field"></canvas><div class="field-grid"></div><div class="field-fade"></div></div>
 <div class="hero-content container">
  <p class="eyebrow entrance"><span class="signal"></span> TƯ VẤN · ĐÀO TẠO · ĐỒNG HÀNH TRIỂN KHAI</p>
  <h1 id="hero-title" class="entrance">Xây dựng phòng kinh doanh<br> <span class="hero-line">vận hành bài bản cùng <img class="ai-fold" src="/sevenm/assets/ai-fold.svg" alt="AI" width="98" height="64">.</span></h1>
  <p class="hero-description entrance">Từ chiến lược, con người và quy trình đến công cụ, huấn luyện và quản lý.<br> SevenM cùng doanh nghiệp thiết kế hệ thống và đưa vào vận hành.</p>
  <div class="hero-ctas entrance"><a class="button primary" href="/sevenm/danh-gia/">Chấm điểm phòng kinh doanh <span aria-hidden="true">↗</span></a><a class="button outline" href="/sevenm/co-van-1-1/">Trao đổi cùng cố vấn <span aria-hidden="true">↗</span></a></div>
 </div>
 <div class="hero-foot container" aria-hidden="true"><span>CON NGƯỜI · QUY TRÌNH · CÔNG NGHỆ VÀ AI</span><span>7 TRỤ CỘT / 51 CHUẨN</span></div>
</section>
<section class="sales-section container" id="sales-os" aria-label="Sales OS, một công cụ trong hệ thống 7M">
 <div class="sales-stage glass"><div class="stage-bar"><span><i></i> PHÒNG KINH DOANH TIÊU CHUẨN</span><span>MẪU MINH HỌA</span></div><div id="dashboard-art"></div></div>
 <div class="sales-caption"><div><span class="eyebrow">MỘT CÔNG CỤ TRONG HỆ THỐNG 7M</span><h2>Sales OS</h2></div><div><p>Sales OS hỗ trợ quản lý dữ liệu, quy trình và ứng dụng AI, được cấu hình theo nhu cầu và phạm vi triển khai của từng doanh nghiệp. SevenM tư vấn, đào tạo và đồng hành đưa hệ thống vào vận hành.</p><small>Khám phá 7M · Biểu đồ M6 dùng số liệu giả định</small></div></div>
</section>
''' + clients + pain + '''
<section class="facts container" aria-label="Cấu trúc mô hình"><div><strong>7</strong><span>Trụ cột cùng vận hành</span><small>Phương pháp 7M</small></div><div><strong>51</strong><span>Chuẩn cần xây dựng</span><small>Từ mô hình đến từng việc</small></div><div><strong>3</strong><span>Nhóm năng lực kết nối</span><small>Bán hàng · Nguồn lực · Quản lý</small></div></section>
''' + model + journey + learning + closing + contact + '</main>' + footer + review + '</body></html>'
# Dùng cùng menu đầy đủ trên trang chủ và trang con, giữ diện mạo kính đã duyệt.
html = re.sub(r'<header\b.*?</header>\s*<dialog\b[^>]*id="mobile-menu".*?</dialog>', header, html, count=1, flags=re.S)
html = html.replace('<section class="facts container" aria-label="Cấu trúc mô hình">', '<section class="facts container" aria-labelledby="facts-title"><h2 id="facts-title" class="eyebrow">MỘT HỆ THỐNG, TỪ PHƯƠNG PHÁP ĐẾN CÔNG VIỆC</h2>')
(here / 'index.html').write_text(html)
print('Đã dựng sevenm/motionsites/index.html, giữ nguyên trang hiện hành.')
