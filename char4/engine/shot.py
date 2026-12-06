"""python3 shot.py sheet.html out.png [w h]"""
import os, sys
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
page, out = sys.argv[1], sys.argv[2]; w, h = (int(sys.argv[3]), int(sys.argv[4])) if len(sys.argv) > 4 else (1920, 1500)
with sync_playwright() as p:
    br = p.chromium.launch(args=['--disable-gpu']); pg = br.new_page(viewport={'width': w, 'height': h})
    errs = []; pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None); pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('file://' + os.path.join(HERE, page)); pg.wait_for_function('window.READY === 1', timeout=15000)
    pg.screenshot(path=out); br.close()
print('errors:', errs)
