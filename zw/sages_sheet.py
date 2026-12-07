"""python3 zw/sages_sheet.py out.jpg [t] [한 사람 id: 크게 한 명만] → 철학자 도감 시트를 찍는다. 콘솔 오류를 찍는다."""
import os, sys
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); out = sys.argv[1]; t = float(sys.argv[2]) if len(sys.argv) > 2 else 1.3; one = sys.argv[3] if len(sys.argv) > 3 else ''   # 'faces'면 표정 시트
with sync_playwright() as p:
    br = p.chromium.launch(args=['--disable-gpu']); pg = br.new_page(viewport={'width': 1920, 'height': 1080}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:300])); pg.on('console', lambda m: errs.append(m.text[:200]) if m.type == 'error' else None)
    pg.goto('file://' + os.path.join(HERE, 'sages_sheet.html') + ('?faces=1' if one == 'faces' else f'?one={one}' if one else ''))
    try: pg.evaluate(f'render({t})')
    except Exception as e: errs.append(str(e)[:300])
    pg.screenshot(path=out, type='jpeg', quality=90); br.close()
print('errors:', errs[:6])
