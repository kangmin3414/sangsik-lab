"""경험 기계 편 썸네일: 영상과 같은 그림(원래 제로 · 캡슐)을 장면 엔진으로 그리고 글자를 얹는다. usage: TMPDIR=/dev/shm/em/tmp python3 mk_thumb.py
글자는 영상 첫 30초(00:08 "이 안에 들어가서 눕기만 하면, 평생 동안 완벽하게 행복한 꿈만…")에서. 철학자 얼굴 · 로고 없음."""
import json, os, io
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); LONG = os.path.join(HERE, '..', 'long'); os.makedirs(f'{HERE}/out', exist_ok=True)
F = '/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc'; YEL, INK = '#FFE14A', '#111111'
JS = r'''(v) => { const t = 2.37, A = v === 'A';
  let g = `<rect width="1920" height="1080" fill="#080C20"/><circle cx="1280" cy="760" r="940" fill="url(#emCyan)" opacity=".55"/><circle cx="1200" cy="900" r="420" fill="url(#emWarm)" opacity=".35"/>` + emDust(t, 46, 760, 1900, 30, 720, '#BFD8FF', 4);
  g += emG('translate(1170 900) scale(0.86)', emCapsule(t, 0, 0, 1));
  [['heart', 1060, 380, 1.7, 6], ['star', 880, 300, 1.2, -4], ['sun', 1150, 180, 1.1, 8], ['trophy', 1010, 600, 1.2, -6]].forEach(([k, x, y, s, r]) => { g += `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><circle r="46" fill="#BFF3FF" fill-opacity=".13" stroke="#BFF3FF" stroke-width="3" stroke-opacity=".7"/><g transform="scale(0.8)">${EM_ICON[k]}</g></g>`; });
  const ex = emEx(A ? 'z소름' : 'z하트눈');
  g += emZ({ t, seed: 6, x: 1560, y: 1250, s: 2.15, still: true, rot: A ? 5 : -5, turn: -0.3, look: [-0.9, 0.25], ex, sweat: A, noBlink: true, pose: A ? A2.pose({ hL: [124, 322], hR: [276, 322] }) : A2.pose({ hL: [84, 316], hR: [170, 336], reach: { L: 1.2, R: 1.1 } }) });
  if (!A) g += emHeart(1300, 250, 1.0, '#FF6B8A') + emHeart(1820, 190, 0.7, '#FF9BB0') + emHeart(1250, 640, 0.6, '#FF9BB0');
  g += `<rect width="1100" height="1080" fill="url(#thShade)"/>`;
  document.getElementById('v').innerHTML = `<defs>${DEF0}${gfDefs()}${stDefs()}${emDefs()}${emfxDefs()}<linearGradient id="thShade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#04061A" stop-opacity=".96"/><stop offset=".62" stop-color="#04061A" stop-opacity=".7"/><stop offset="1" stop-color="#04061A" stop-opacity="0"/></linearGradient></defs>` + g; }'''
def font(sz): return ImageFont.truetype(F, sz, index=0)
def put(im, l1, l2, s1=112, s2=158):
    d = ImageDraw.Draw(im); x = 54
    d.text((x, 150), l1, font=font(s1), fill='#fff', stroke_width=12, stroke_fill=INK)
    f2 = font(s2); w = d.textlength(l2, font=f2); y = 150 + s1 + 44
    d.rounded_rectangle((x - 14, y - 6, x + w + 30, y + s2 + 44), radius=18, fill=YEL, outline=INK, width=8)
    d.text((x + 8, y - 4), l2, font=f2, fill=INK)
    return im
V = [('A', '이 안에선', '평생 행복', '1_이안에선_평생행복'), ('B', '평생 행복', '들어갈래?', '2_평생행복_들어갈래')]
TL = json.load(open(f'{LONG}/timeline_em.json')); outs = []
with sync_playwright() as p:
    br = p.chromium.launch(args=['--disable-gpu']); pg = br.new_page(viewport={'width': 1920, 'height': 1080}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:200])); pg.goto('file://' + os.path.join(LONG, 'anim_em.html')); pg.evaluate('(tl) => { window.TL = tl; }', TL)
    for v, l1, l2, name in V:
        pg.evaluate(JS, v); im = Image.open(io.BytesIO(pg.screenshot())).convert('RGB').resize((1280, 720), Image.LANCZOS)
        im = put(im, l1, l2); im.save(f'{HERE}/out/경험기계편_썸네일_{name}.jpg', quality=93); outs.append(im)
    br.close(); print('errors', errs)
# 점검 시트: 원본 둘 + 모바일 크기(168x94)를 2배로
sheet = Image.new('RGB', (1280 * 2, 720 + 188 + 20), '#222')
for i, im in enumerate(outs): sheet.paste(im, (i * 1280, 0)); sheet.paste(im.resize((168, 94), Image.LANCZOS).resize((336, 188), Image.NEAREST), (i * 1280 + 40, 730))
sheet.save(f'{HERE}/out/_sheet.jpg', quality=88)
