"""python3 shot_fn.py out.jpg t1 t2 ...  → 그 시각들의 화면을 한 장의 시트로(칸마다 시각 · 줄 id). 콘솔 오류를 찍는다."""
import json, os, sys
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '..', 'zw', 'qa')); from kfont import kfont
TL = json.load(open(os.environ.get('FN_TL') or f'{HERE}/timeline_fn.json')); out = sys.argv[1]; ts = [float(x) for x in sys.argv[2:]]
cols = int(os.environ.get('COLS', 3)); W, H = 640, 360; tmp = os.environ.get('TMPDIR', '/tmp')
with sync_playwright() as p:
    br = p.chromium.launch(args=['--disable-gpu']); pg = br.new_page(viewport={'width': 1920, 'height': 1080}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:300])); pg.on('console', lambda m: errs.append(m.text[:200]) if m.type == 'error' else None)
    pg.goto('file://' + os.path.join(HERE, 'anim_fn.html')); pg.evaluate('(tl) => { window.TL = tl; }', TL); pg.evaluate('window.AI_READY')
    sheet = Image.new('RGB', (W * cols, H * ((len(ts) + cols - 1) // cols))); d = ImageDraw.Draw(sheet); f = kfont(22)
    for i, t in enumerate(ts):
        try: pg.evaluate(f'render({t})')
        except Exception as e: errs.append(f't={t}: ' + str(e)[:300])
        pg.screenshot(path=f'{tmp}/_s.jpg', type='jpeg', quality=85); im = Image.open(f'{tmp}/_s.jpg').resize((W, H)); x, y = (i % cols) * W, (i // cols) * H; sheet.paste(im, (x, y))
        lid = [l['id'] for l in TL['lines'] if t >= l['t0'] - 0.15][-1:] or ['-']; d.rectangle((x, y, x + 150, y + 30), fill='#000'); d.text((x + 6, y + 1), f'{t:.1f}s {lid[0]}', font=f, fill='#fff')
    br.close()
sheet.save(out, quality=88); print('errors:', errs[:6])
