"""형벌편 썸네일: 영상과 같은 그림(원래 제로 · 빛나는 주사기 판 · 줄무늬 옷 흉악범)을 장면 엔진으로 그리고 글자를 얹는다.
usage: mkdir -p /dev/shm/ro/tmp && TMPDIR=/dev/shm/ro/tmp python3 mk_thumb.py
글자는 영상 첫 30초에서: 1 "딱 10분 / 1,000년형" = 00:10 "머릿속에선 1,000년" + 00:27 "딱 10분만 기다리면", 2 "감옥 대신 / 이 주사?" = 00:18 "징역 10년 … 대신, 이 주사 한 방을".
철학자 얼굴 · 로고 · 실존 인물 없음. 손가락으로 누르는 장면 없음(주사기는 들고만 있다, 찌르는 장면 없음)."""
import json, os, io
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); LONG = os.path.join(HERE, '..', 'long'); os.makedirs(f'{HERE}/out', exist_ok=True)
F = '/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc'; YEL, INK = '#FFE14A', '#111111'
JS = r'''(v) => { const t = 2.37, A = v === 'A';
  const SYR = '../assets/final/08_삽화1a_빛나는_주사기.jpg';
  const star = (x, y, s, c = '#BFF6FF') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -30 Q4 -4 30 0 Q4 4 0 30 Q-4 4 -30 0 Q-4 -4 0 -30 Z" fill="${c}"/>`;
  let g = `<rect width="1920" height="1080" fill="#0B0E1D"/>`;
  const syrArt = (x, y, rot, sc) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc}) translate(-922 -567)" style="mix-blend-mode:screen"><image href="${SYR}" width="1920" height="1080" mask="url(#thSyr)"/></g>`;
  if (A) {   // 1: 겁에 질린 제로 + 빛나는 주사기(영상 0:01의 그 판) + 벽을 덮은 빗금
    for (let r = 0; r < 7; r++) for (let c = 0; c < 9; c++) { const x = 1090 + c * 96 + (r % 2) * 30, y = 70 + r * 118; g += `<g transform="translate(${x} ${y}) rotate(${(r * 7 + c * 13) % 9 - 4})" stroke="#9FB8FF" stroke-width="7" stroke-linecap="round" opacity=".16"><path d="M0 0 V62 M16 0 V62 M32 0 V62 M48 0 V62 M-10 50 L58 10"/></g>`; }
    g += `<rect width="1300" height="1080" fill="url(#thShade)"/><circle cx="900" cy="960" r="800" fill="url(#roCyan)" opacity=".42"/>`;
    g += syrArt(835, 948, 25, 0.9) + star(400, 835, 0.9) + star(1190, 1030, 0.7) + star(760, 1045, 0.5, '#fff');
    g += emZ({ t, seed: 6, x: 1500, y: 1250, s: 2.15, still: true, rot: 6, turn: -0.3, look: [-0.85, 0.55], ex: emEx('z소름'), sweat: true, noBlink: true, pose: A2.pose({ hL: [126, 296], hR: [258, 306] }) });
  } else {   // 2: 솔깃한 제로가 든 주사기가 철창 안의 흉악범을 겨눈다
    g += `<rect width="1300" height="1080" fill="url(#thShade)"/><ellipse cx="660" cy="960" rx="560" ry="250" fill="url(#roGold)" opacity=".2"/><circle cx="1240" cy="800" r="640" fill="url(#roCyan)" opacity=".4"/>`;
    g += roCrim(t, 659, 1300, 1.06, { look: [0.8, -0.1], turn: 0.2 });
    g += `<rect x="70" y="770" width="1010" height="46" rx="10" fill="#5A6690" stroke="#05070F" stroke-width="8"/>`;
    for (let i = 0; i < 7; i++) { const x = 110 + i * 150; g += `<rect x="${x}" y="806" width="48" height="320" fill="#5A6690" stroke="#05070F" stroke-width="8"/><rect x="${x + 9}" y="814" width="10" height="300" fill="#B4C0E8" opacity=".6"/>`; }
    g += syrArt(1195, 860, 0, 0.64) + star(905, 905, 0.6) + star(1110, 1010, 0.5, '#fff');
    g += emZ({ t, seed: 6, x: 1580, y: 1250, s: 2.15, still: true, rot: -4, turn: -0.3, look: [-0.8, 0.45], ex: emEx('z반짝'), noBlink: true, pose: A2.pose({ hL: [164, 300], hR: [262, 330] }) });
    g += star(1150, 230, 1.0, '#FFE98A') + star(1245, 560, 0.6, '#FFE98A') + star(1060, 420, 0.55, '#fff');
  }
  document.getElementById('p').style.display = 'none';
  document.getElementById('v').innerHTML = `<defs>${DEF0}${gfDefs()}${stDefs()}${emDefs()}${emfxDefs()}${roDefs()}
    <linearGradient id="thShade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#04061A" stop-opacity=".9"/><stop offset=".6" stop-color="#04061A" stop-opacity=".55"/><stop offset="1" stop-color="#04061A" stop-opacity="0"/></linearGradient>
    <linearGradient id="thDim" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#04061A" stop-opacity=".5"/><stop offset=".7" stop-color="#04061A" stop-opacity=".2"/><stop offset="1" stop-color="#04061A" stop-opacity="0"/></linearGradient>
    <radialGradient id="thFade"><stop offset=".6" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>
    <mask id="thSyr" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><g transform="rotate(-35.5 922 567)"><ellipse cx="922" cy="567" rx="660" ry="310" fill="url(#thFade)"/></g></mask></defs>` + g; }'''
def font(sz): return ImageFont.truetype(F, sz, index=0)
def put(im, l1, l2, s1=112, s2=158, y0=150):
    d = ImageDraw.Draw(im); x = 54
    d.text((x, y0), l1, font=font(s1), fill='#fff', stroke_width=12, stroke_fill=INK)
    f2 = font(s2); w = d.textlength(l2, font=f2); y = y0 + s1 + 44
    d.rounded_rectangle((x - 14, y - 6, x + w + 30, y + s2 + 44), radius=18, fill=YEL, outline=INK, width=8)
    d.text((x + 8, y - 4), l2, font=f2, fill=INK)
    return im
V = [('A', '딱 10분', '1,000년형', '1_딱10분_1000년형', 112, 150, 150), ('B', '감옥 대신', '이 주사?', '2_감옥대신_이주사', 112, 168, 124)]
TL = json.load(open(f'{LONG}/timeline_ro.json')); outs = []
with sync_playwright() as p:
    br = p.chromium.launch(args=['--disable-gpu']); pg = br.new_page(viewport={'width': 1920, 'height': 1080}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:200])); pg.on('console', lambda m: errs.append(m.text[:200]) if m.type == 'error' else None)
    pg.goto('file://' + os.path.join(LONG, 'anim_ro.html')); pg.evaluate('(tl) => { window.TL = tl; }', TL); pg.evaluate('window.AI_READY')
    for v, l1, l2, name, s1, s2, y0 in V:
        pg.evaluate(JS, v); pg.wait_for_timeout(500); raw = Image.open(io.BytesIO(pg.screenshot())).convert('RGB').resize((1280, 720), Image.LANCZOS)
        im = put(raw, l1, l2, s1, s2, y0); im.save(f'{HERE}/out/형벌편_썸네일_{name}.jpg', quality=93); outs.append(im)
    br.close(); print('errors', errs)
# 점검 시트: 원본 둘 + 모바일 크기(168x94)를 2배로
sheet = Image.new('RGB', (1280 * 2, 720 + 188 + 20), '#222')
for i, im in enumerate(outs): sheet.paste(im, (i * 1280, 0)); sheet.paste(im.resize((168, 94), Image.LANCZOS).resize((336, 188), Image.NEAREST), (i * 1280 + 40, 730))
sheet.save(f'{HERE}/out/_sheet.jpg', quality=88)
