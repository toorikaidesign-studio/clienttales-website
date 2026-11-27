"""Generate a 1200x630 social sharing image for every page into public/og/<page>.jpg.

Run after `npx astro build` when you add or rename pages:
    python3 scripts/make-og-images.py
Needs Python 3 with Pillow and Google Chrome (or Chromium) installed locally.
Pages without an image fall back to public/og/default.jpg automatically.
"""
import html, os, re, subprocess, sys, tempfile, shutil
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST, OUT = os.path.join(ROOT, 'dist'), os.path.join(ROOT, 'public', 'og')
LOGO = os.path.join(ROOT, 'public', 'assets', 'logo@2x.webp')
SKIP = re.compile(r'^(404|admin|privacy|terms|refunds)')
CHROME = shutil.which('google-chrome') or shutil.which('chromium') or shutil.which('chromium-browser') or shutil.which('chrome')
if not CHROME:
    sys.exit('Chrome/Chromium not found')
os.makedirs(OUT, exist_ok=True)

TEMPLATE = """<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,600;1,9..144,600&family=Plus+Jakarta+Sans:wght@600;700&display=swap" rel="stylesheet">
<style>
body{{margin:0;width:1200px;height:630px;background:#FBF8F3;font-family:'Plus Jakarta Sans',sans-serif;position:relative;overflow:hidden}}
.blob{{position:absolute;right:-140px;top:-160px;width:560px;height:560px;border-radius:50%;background:#EFE9FF}}
.blob2{{position:absolute;right:120px;bottom:-220px;width:380px;height:380px;border-radius:50%;background:#FFE8D9}}
img{{position:absolute;left:80px;top:64px;height:56px}}
.k{{position:absolute;left:80px;top:178px;font-size:22px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#6D28D9;max-width:900px}}
h1{{position:absolute;left:80px;top:222px;width:980px;margin:0;font-family:Fraunces,serif;font-weight:600;font-size:{size}px;line-height:1.08;color:#141033;letter-spacing:-.02em}}
h1 em{{color:#6D28D9;font-style:italic}}
.f{{position:absolute;left:80px;bottom:58px;font-size:22px;color:#6E6889;font-weight:600}}
.q{{position:absolute;right:70px;bottom:30px;font-family:Fraunces,serif;font-size:260px;color:rgba(109,40,217,.12);line-height:1}}
</style></head><body><div class="blob"></div><div class="blob2"></div><span class="q">”</span>
<img src="file://{logo}"><div class="k">{kicker}</div><h1>{title}</h1><div class="f">clienttales.com</div></body></html>"""

def text(s):
    return html.unescape(re.sub(r'\s+', ' ', re.sub(r'<(?!/?em\b)[^>]+>', '', s))).strip()

made = 0
for dirpath, _, files in os.walk(DIST):
    if 'index.html' not in files:
        continue
    rel = os.path.relpath(dirpath, DIST)
    key = 'home' if rel == '.' else rel.replace(os.sep, '--')
    if SKIP.match(key):
        continue
    page = open(os.path.join(dirpath, 'index.html'), encoding='utf-8').read()
    h1 = re.search(r'<h1[^>]*>(.*?)</h1>', page, re.S)
    if not h1:
        continue
    title = text(h1.group(1))
    k = re.search(r'class="kicker"[^>]*>(.*?)</', page, re.S)
    kicker = html.escape(text(k.group(1))) if k else 'ClientTales'
    if key == 'home':
        kicker = 'Testimonial software for service businesses'
    elif key.startswith('blog--'):
        kicker = 'ClientTales blog'
    plain = re.sub(r'</?em>', '', title)
    size = 76 if len(plain) < 40 else 64 if len(plain) < 60 else 54 if len(plain) < 80 else 46
    with tempfile.TemporaryDirectory() as tmp:
        src = os.path.join(tmp, 'og.html'); png = os.path.join(tmp, 'og.png')
        open(src, 'w', encoding='utf-8').write(TEMPLATE.format(logo=LOGO, kicker=kicker, title=title, size=size))
        subprocess.run([CHROME, '--headless', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
                        '--window-size=1200,630', '--virtual-time-budget=4000', f'--screenshot={png}', f'file://{src}'],
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
        Image.open(png).convert('RGB').save(os.path.join(OUT, f'{key}.jpg'), 'JPEG', quality=84, optimize=True, progressive=True)
        made += 1
print(f'Made {made} images in public/og/')
