"""python3 one_fe.py out.jpg t1,t2,... [x0 y0 x1 y1]  → 그 시각의 화면을 원래 크기로(잘라서) 세로로 이어 붙인다. 글자 · 겹침을 가까이서 볼 때 쓴다."""
import json, os, sys
from playwright.sync_api import sync_playwright
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); TL = json.load(open(f'{HERE}/timeline_fe.json')); out = sys.argv[1]; ts = [float(x) for x in sys.argv[2].split(',')]
box = [int(x) for x in sys.argv[3:7]] if len(sys.argv) >= 7 else [0, 0, 1920, 1080]; tmp = os.environ.get('TMPDIR', '/tmp'); sc = float(os.environ.get('SC', 1))
with sync_playwright() as p:
    br = p.chromium.launch(args=['--disable-gpu']); pg = br.new_page(viewport={'width': 1920, 'height': 1080}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:300])); pg.on('console', lambda m: errs.append(m.text[:200]) if m.type == 'error' else None)
    pg.goto('file://' + os.path.join(HERE, 'anim_fe.html')); pg.evaluate('(tl) => { window.TL = tl; }', TL); pg.evaluate('window.AI_READY')
    ims = []
    for t in ts:
        pg.evaluate(f'render({t})'); pg.screenshot(path=f'{tmp}/_o.jpg', type='jpeg', quality=90); im = Image.open(f'{tmp}/_o.jpg').crop(box)
        ims.append(im.resize((int(im.width * sc), int(im.height * sc))) if sc != 1 else im)
    br.close()
cols = int(os.environ.get('COLS', 1)); w, h = ims[0].size; sheet = Image.new('RGB', (w * cols, h * ((len(ims) + cols - 1) // cols)))
for i, im in enumerate(ims): sheet.paste(im, ((i % cols) * w, (i // cols) * h))
sheet.save(out, quality=90); print('errors:', errs[:6])
