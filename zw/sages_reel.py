"""python3 zw/sages_reel.py [shot t1 t2 …] → 철학자 도감 연기 릴. 인자가 shot이면 그 시각들만 시트로, 아니면 전체 프레임을 /dev/shm/zs/fr에 그리고 mp4로.
   소리는 세한도 샘플 곡(빌린 곡) + 박자마다 톡."""
import os, sys, json, subprocess, numpy as np
from playwright.sync_api import sync_playwright
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); FR = '/dev/shm/zs/fr'; os.makedirs(FR, exist_ok=True); FPS = 24
shot = len(sys.argv) > 1 and sys.argv[1] == 'shot'
with sync_playwright() as p:
    br = p.chromium.launch(args=['--disable-gpu']); pg = br.new_page(viewport={'width': 1920, 'height': 1080}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
    pg.goto('file://' + os.path.join(HERE, 'sages_reel.html')); dur = pg.evaluate('ZR_DUR'); info = pg.evaluate('[ZR_T0, ZR_BEAT, ZR_IDS.length]'); emo = pg.evaluate("ZR_IDS.map(id => [0, 1, 2].map(b => ZS_ACT[id][b](0.5, 1).emote || ''))")
    if len(sys.argv) > 1 and sys.argv[1] == 'info':
        json.dump({'dur': dur, 't0': info[0], 'beat': info[1], 'n': info[2], 'emo': emo}, open('/dev/shm/zs/reel.json', 'w')); print('info'); sys.exit()
    if shot:
        ts = [float(x) for x in sys.argv[2:]]; W, H = 640, 360; cols = 3; sh = Image.new('RGB', (W * cols, H * ((len(ts) + cols - 1) // cols)))
        for i, t in enumerate(ts):
            pg.evaluate(f'render({t})'); pg.screenshot(path='/dev/shm/zs/_r.jpg', type='jpeg', quality=85); sh.paste(Image.open('/dev/shm/zs/_r.jpg').resize((W, H)), ((i % cols) * W, (i // cols) * H))
        sh.save('/dev/shm/zs/reel_shot.jpg', quality=88); print('errors', errs[:5]); sys.exit()
    part, parts = (int(os.environ.get('PART', 0)), int(os.environ.get('PARTS', 1)))
    n = int(dur * FPS)
    for f in range(part, n, parts):
        pg.evaluate(f'render({f / FPS})'); pg.screenshot(path=f'{FR}/f{f:05d}.jpg', type='jpeg', quality=90)
    br.close()
print('done', part, 'errors', errs[:5]); json.dump({'dur': dur, 't0': info[0], 'beat': info[1], 'n': info[2], 'emo': emo}, open('/dev/shm/zs/reel.json', 'w'))
