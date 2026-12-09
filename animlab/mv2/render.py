"""python3 render.py a b → 프레임 a..b(포함)를 fr/에. 끝난 것은 건너뜀."""
import os, sys
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); FR = os.environ.get('MV_FR', '/dev/shm/mv/fr'); os.makedirs(FR, exist_ok=True); FPS = 24
a, b = int(sys.argv[1]), int(sys.argv[2]); todo = [i for i in range(a, b + 1) if not (os.path.exists(f'{FR}/f{i:05d}.jpg') and os.path.getsize(f'{FR}/f{i:05d}.jpg') > 8000)]
errs = []
with sync_playwright() as p:
    br = p.chromium.launch(args=['--disable-gpu']); pg = br.new_page(viewport={'width': 1920, 'height': 1080})
    pg.on('pageerror', lambda e: errs.append(str(e)[:200])); pg.goto('file://' + os.path.join(HERE, 'mv2.html'))
    for i in todo:
        pg.evaluate(f'render({i / FPS})'); pg.evaluate('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))'); pg.screenshot(path=f'{FR}/f{i:05d}.jpg', type='jpeg', quality=90)
    br.close()
print('done', a, b, 'errors', errs[:3], flush=True)
