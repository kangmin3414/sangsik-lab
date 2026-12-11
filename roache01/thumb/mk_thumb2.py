"""형벌편 썸네일 v2: 운영자 문구 "딱 10분 만에 1,000년을 경험할 수 있는 주사가 있다면?" + 더 눈에 띄는 그림.
usage: mkdir -p /dev/shm/ro/tmp && TMPDIR=/dev/shm/ro/tmp python3 mk_thumb2.py
그림: 빛살을 뿜는 주사기(영상 0:01의 그 판)를 치켜든 제로의 얼굴을 크게. A = 겁에 질림, B = 솔깃함. 글자는 숫자 둘(10분 · 1,000년)에 힘을 준다.
글자와 영상 첫 30초: 00:05 "주사 한 방만 맞으면" · 00:10 "머릿속에선 1,000년을" · 00:27 "딱 10분만 기다리면". 철학자 얼굴 · 로고 · 실존 인물 없음, 찌르는 장면 없음."""
import json, os, io
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); LONG = os.path.join(HERE, '..', 'long'); os.makedirs(f'{HERE}/out', exist_ok=True)
F = '/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc'; YEL, INK, CY, WH = '#FFE14A', '#111111', '#7CF3FF', '#FFFFFF'
JS = r'''(v) => { const t = 2.37, A = v === 'A';
  const SYR = '../assets/final/08_삽화1a_빛나는_주사기.jpg', SX = 1215, SY = 470;      // 주사기 가운데(빛살의 중심)
  const star = (x, y, s, c = '#BFF6FF') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -30 Q4 -4 30 0 Q4 4 0 30 Q-4 4 -30 0 Q-4 -4 0 -30 Z" fill="${c}"/>`;
  let g = `<rect width="1920" height="1080" fill="#070A18"/>`;
  // 벽의 빗금(1,000년을 세는 표시): 오른쪽 뒤에 흐리게
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { const x = 1210 + c * 98 + (r % 2) * 34, y = 40 + r * 132; g += `<g transform="translate(${x} ${y}) rotate(${(r * 7 + c * 13) % 9 - 4})" stroke="#9FB8FF" stroke-width="8" stroke-linecap="round" opacity=".085"><path d="M0 0 V66 M17 0 V66 M34 0 V66 M51 0 V66 M-10 54 L62 10"/></g>`; }
  // 빛살: 주사기에서 사방으로
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2 + 0.12, w = (i % 2 ? 0.07 : 0.11), R = 1700; g += `<path d="M${SX} ${SY} L${SX + R * Math.cos(a - w)} ${SY + R * Math.sin(a - w)} L${SX + R * Math.cos(a + w)} ${SY + R * Math.sin(a + w)} Z" fill="url(#thRay)" opacity="${i % 2 ? 0.55 : 0.9}"/>`; }
  g += `<circle cx="${SX}" cy="${SY}" r="820" fill="url(#roCyan)" opacity=".38"/><circle cx="1800" cy="1120" r="620" fill="url(#thWarm)" opacity=".5"/>`;
  g += `<rect width="1240" height="1080" fill="url(#thShade)"/>`;
  // 주사기(바늘이 위로): 제로의 손이 밀대 끝을 쥔다
  g += `<g transform="translate(${SX} ${SY}) rotate(110) scale(0.76) translate(-922 -567)"><image href="${SYR}" width="1920" height="1080" mask="url(#thSyr)"/></g>`;
  g += star(1130, 170, 1.0) + star(1395, 250, 0.6, '#fff') + star(1120, 700, 0.55, '#fff') + star(1420, 640, 0.5);
  // 제로: 얼굴을 크게(머리 지름이 화면 높이의 절반쯤)
  const zx = A ? 1486 : 1642, rot = A ? 5 : -5, hx = zx + Math.sin(rot * Math.PI / 180) * 897, hy = 1352 - Math.cos(rot * Math.PI / 180) * 897;
  g += `<circle cx="${hx}" cy="${hy}" r="380" fill="url(#roCyan)" opacity=".4"/>`;
  g += emZ({ t, seed: 6, x: zx, y: 1352, s: 2.3, still: true, rot, turn: -0.3, look: A ? [-0.9, -0.05] : [-0.85, -0.1], ex: emEx(A ? 'z소름' : 'z반짝'), sweat: A, noBlink: true,
    pose: A2.pose({ hL: A ? [112, 340] : [84, 338], hR: A ? [268, 318] : [262, 334], reach: { L: 1.15 } }) });
  // 얼굴에 드는 빛: 주사기 쪽(왼쪽)은 청록, 반대쪽은 그늘
  g += `<g style="mix-blend-mode:multiply"><circle cx="${hx}" cy="${hy}" r="284" fill="url(#thTint)"/></g>`;
  if (!A) g += star(hx - 330, hy - 250, 1.1, '#FFE98A') + star(hx + 300, hy - 300, 0.9, '#FFE98A') + star(hx + 330, hy + 40, 0.6, '#FFE98A');
  // 앞쪽에 떠 있는 빛 알갱이
  g += star(900, 985, 0.7) + star(1050, 1040, 0.45, '#fff') + star(1835, 150, 0.6);
  g += `<rect width="1920" height="1080" fill="url(#thVig)"/>`;
  document.getElementById('p').style.display = 'none';
  document.getElementById('v').innerHTML = `<defs>${DEF0}${gfDefs()}${stDefs()}${emDefs()}${emfxDefs()}${roDefs()}
    <linearGradient id="thShade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#03051A" stop-opacity=".94"/><stop offset=".62" stop-color="#03051A" stop-opacity=".62"/><stop offset="1" stop-color="#03051A" stop-opacity="0"/></linearGradient>
    <radialGradient id="thRay" gradientUnits="userSpaceOnUse" cx="${SX}" cy="${SY}" r="1500"><stop offset="0" stop-color="#8FF4FF" stop-opacity=".34"/><stop offset=".5" stop-color="#5FD9FF" stop-opacity=".12"/><stop offset="1" stop-color="#5FD9FF" stop-opacity="0"/></radialGradient>
    <radialGradient id="thWarm"><stop offset="0" stop-color="#FF7A3A" stop-opacity=".55"/><stop offset="1" stop-color="#FF7A3A" stop-opacity="0"/></radialGradient>
    <radialGradient id="thVig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
    <linearGradient id="thTint" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8FEFFF"/><stop offset=".42" stop-color="#FFFFFF"/><stop offset=".72" stop-color="#FFFFFF"/><stop offset="1" stop-color="#C2C6E6"/></linearGradient>
    <radialGradient id="thFade"><stop offset=".42" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>
    <mask id="thSyr" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><g transform="rotate(-35.5 922 567)"><ellipse cx="922" cy="567" rx="660" ry="310" fill="url(#thFade)"/></g></mask></defs>` + g; }'''
def font(sz): return ImageFont.truetype(F, sz, index=0)
def runs(d, x, y, parts, sz, stroke=12):
    f = font(sz)
    for s, col in parts: d.text((x, y), s, font=f, fill=col, stroke_width=stroke, stroke_fill=INK); x += d.textlength(s, font=f)
    return x
def put(im):
    L = Image.new('RGBA', im.size, (0, 0, 0, 0)); S = Image.new('RGBA', im.size, (0, 0, 0, 0)); x = 50
    for lay, dx, dy in ((S, 7, 9), (L, 0, 0)):                 # S = 그림자 층(아래로 살짝), L = 글자 층
        d = ImageDraw.Draw(lay); sh = lay is S; c = lambda col: (0, 0, 0, 150) if sh else col
        f = font(100); xx = x + dx
        for s, col in (('딱 ', WH), ('10분', CY), (' 만에', WH)): d.text((xx, 34 + dy), s, font=f, fill=c(col), stroke_width=12, stroke_fill=c(INK)); xx += d.textlength(s, font=f)
        f2 = font(134); w = d.textlength('1,000년을', font=f2); y = 194
        d.rounded_rectangle((x - 12 + dx, y - 6 + dy, x + w + 30 + dx, y + 134 + 42 + dy), radius=18, fill=c(YEL), outline=c(INK), width=8)
        if not sh: d.text((x + 9, y - 5), '1,000년을', font=f2, fill=INK)
        d.text((x + dx, 408 + dy), '경험할 수 있는', font=font(82), fill=c(WH), stroke_width=11, stroke_fill=c(INK))
        f4 = font(90); xx = x + dx
        for s, col in (('주사', CY), ('가 있다면?', WH)): d.text((xx, 512 + dy), s, font=f4, fill=c(col), stroke_width=12, stroke_fill=c(INK)); xx += d.textlength(s, font=f4)
    rot = lambda lay: lay.rotate(2.2, resample=Image.BICUBIC, center=(60, 330))      # 왼쪽이 낮고 오른쪽이 살짝 올라가게
    im = im.convert('RGBA'); im.alpha_composite(rot(S)); im.alpha_composite(rot(L)); return im.convert('RGB')
V = [('A', 'v2_A_겁에질린'), ('B', 'v2_B_솔깃한')]
TL = json.load(open(f'{LONG}/timeline_ro.json')); outs = []
with sync_playwright() as p:
    br = p.chromium.launch(args=['--disable-gpu']); pg = br.new_page(viewport={'width': 1920, 'height': 1080}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:200])); pg.on('console', lambda m: errs.append(m.text[:200]) if m.type == 'error' else None)
    pg.goto('file://' + os.path.join(LONG, 'anim_ro.html')); pg.evaluate('(tl) => { window.TL = tl; }', TL); pg.evaluate('window.AI_READY')
    for v, name in V:
        pg.evaluate(JS, v); pg.wait_for_timeout(500); raw = Image.open(io.BytesIO(pg.screenshot())).convert('RGB').resize((1280, 720), Image.LANCZOS)
        im = put(raw); im.save(f'{HERE}/out/형벌편_썸네일_{name}.jpg', quality=93); outs.append(im)
    br.close(); print('errors', errs)
# 점검 시트: 원본 둘 + 모바일 크기(168x94)를 2배로, 그 옆에 폰 홈 화면 크기(약 360x202)
sheet = Image.new('RGB', (1280 * 2, 720 + 222), '#222')
for i, im in enumerate(outs):
    sheet.paste(im, (i * 1280, 0)); sheet.paste(im.resize((168, 94), Image.LANCZOS).resize((336, 188), Image.NEAREST), (i * 1280 + 40, 730)); sheet.paste(im.resize((360, 202), Image.LANCZOS), (i * 1280 + 420, 730))
sheet.save(f'{HERE}/out/_sheet_v2.jpg', quality=88)
