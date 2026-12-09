"""python3 shot.py out.jpg t1 t2 ... → 여러 시각을 한 장에(2열)."""
import os, sys
from playwright.sync_api import sync_playwright
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); out = sys.argv[1]; ts = [float(x) for x in sys.argv[2:]]; errs = []; ims = []
with sync_playwright() as p:
    br = p.chromium.launch(args=['--disable-gpu']); pg = br.new_page(viewport={'width': 1920, 'height': 1080})
    pg.on('pageerror', lambda e: errs.append(str(e)[:300])); pg.on('console', lambda m: errs.append(m.text[:200]) if m.type == 'error' else None)
    pg.goto('file://' + os.path.join(HERE, 'mv2.html'))
    for k, t in enumerate(ts):
        try: pg.evaluate(f'render({t})')
        except Exception as e: errs.append(str(e)[:300])
        f = f'/dev/shm/mv/_s{k}.jpg'; pg.screenshot(path=f, type='jpeg', quality=88); ims.append(Image.open(f).resize((960, 540)))
    br.close()
cols = 2; rows = (len(ims) + 1) // 2; sheet = Image.new('RGB', (960 * cols, 540 * rows), 'white')
for k, im in enumerate(ims): sheet.paste(im, ((k % cols) * 960, (k // cols) * 540))
sheet.save(out, quality=88); print('errors:', errs[:6])
