import os, sys
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); out = sys.argv[1]; t = float(sys.argv[2]) if len(sys.argv) > 2 else 1.0; errs = []
with sync_playwright() as p:
    br = p.chromium.launch(args=['--disable-gpu']); pg = br.new_page(viewport={'width': 1920, 'height': 1080})
    pg.on('pageerror', lambda e: errs.append(str(e)[:300])); pg.on('console', lambda m: errs.append(m.text[:200]) if m.type == 'error' else None)
    pg.goto('file://' + os.path.join(HERE, 'fem_sheet.html'))
    try: pg.evaluate(f'render({t})')
    except Exception as e: errs.append(str(e)[:300])
    pg.screenshot(path=out, type='jpeg', quality=90); br.close()
print('errors:', errs[:6])
