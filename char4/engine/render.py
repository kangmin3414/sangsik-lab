"""python3 render.py [fps] [page]  → /dev/shm/z2/fr/f%05d.jpg (시험 영상용, 프레임은 버려도 된다)"""
import os, sys
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); FPS = int(sys.argv[1]) if len(sys.argv) > 1 else 24; PAGE = sys.argv[2] if len(sys.argv) > 2 else 'test.html'; FR = '/dev/shm/z2/fr'; os.makedirs(FR, exist_ok=True)
with sync_playwright() as p:
    br = p.chromium.launch(args=['--disable-gpu']); pg = br.new_page(viewport={'width': 1920, 'height': 1080})
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('file://' + os.path.join(HERE, PAGE)); pg.wait_for_function('window.READY === 1'); dur = pg.evaluate('DUR')
    only = [float(x) for x in os.environ.get('Z2_AT', '').split(',') if x]
    frames = [round(t * FPS) for t in only] if only else range(int(dur * FPS))
    for i in frames:
        pg.evaluate(f'draw({i / FPS})'); pg.screenshot(path=f'{FR}/f{i:05d}.jpg', type='jpeg', quality=90)
    br.close()
print('frames', len(list(frames)), 'errors', errs)
