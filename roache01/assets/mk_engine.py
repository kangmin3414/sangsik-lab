"""제로 표정 3종 + 웅크린 실루엣: 채널 그림 엔진(원래 제로)으로 그려 투명 PNG로 저장. usage: TMPDIR=/dev/shm/ra python3 mk_engine.py"""
import json, os, io
from PIL import Image
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); PAGE = '/home/claude/sangsik-lab/expmachine01/long/anim_em.html'
JS = r'''(k) => {
  E['z무표정'] = Object.assign({}, E['기본'], { bL: [140, 152, 163, 151, 186, 153], bR: [214, 153, 237, 151, 260, 152], mouth: 'M188 234 L212 234', mouthFill: 'none' });
  E['z진지'] = Object.assign({}, E['기본'], { bL: [140, 140, 163, 147, 188, 158], bR: [212, 158, 237, 147, 260, 140], mouth: 'M187 238 Q200 235 213 238', mouthFill: 'none' });
  const t = 1.3; let g = '';
  // 무릎을 안고 고개를 파묻은 모습(앞모습, 원래 제로 비율): 머리 · 무릎 덩어리 · 감싼 팔 · 손 · 발
  // 옆모습: 바닥에 앉아 무릎을 세우고 두 팔로 감싼 채 고개를 무릎에 파묻음(원래 제로 비율: 큰 머리, 막대 팔다리)
  const L = 'fill="none" stroke="#10162E" stroke-linecap="round" stroke-linejoin="round"';
  const curl = `<g transform="translate(700 300)">` +
    `<path d="M178 572 L312 448 L336 586" ${L} stroke-width="26"/><ellipse cx="350" cy="590" rx="44" ry="17"/>` +
    `<path d="M128 588 Q96 500 150 420 Q190 372 262 380 L300 470 Q250 560 200 590 Z"/>` +
    `<path d="M236 410 Q330 410 352 470 Q356 500 318 506" ${L} stroke-width="24"/><circle cx="310" cy="500" r="28"/>` +
    `<g transform="rotate(28 300 330)"><ellipse cx="300" cy="320" rx="122" ry="116"/></g></g>`;
  if (k === 'tempt') g = emZ({ t, seed: 6, x: 960, y: 1180, s: 1.5, still: true, rot: 5, tilt: -8, turn: 0.3, look: [0.8, -0.1], ex: emEx('z반짝'), pose: A2.pose({ hL: [182, 306], hR: [218, 306] }) }) + gfTwinkle(t, 1230, 310, 26, 1, '#FFE98A') + gfTwinkle(t, 1180, 200, 18, 2, '#FFE98A');
  if (k === 'serious') g = emZ({ t, seed: 6, x: 960, y: 1180, s: 1.5, still: true, look: [0, 0], ex: emEx('z진지'), pose: P['서기'] });
  if (k === 'blank') g = emZ({ t, seed: 6, x: 960, y: 1866, s: 3.4, still: true, look: [0, 0], ex: emEx('z무표정'), noBlink: true });
  if (k === 'curl') g = `<g fill="#10162E" filter="url(#raSil)">${curl}</g>`;
  if (k === 'curlrim') g = `<g fill="#10162E" filter="url(#raSilRim)">${curl}</g>`;
  const extra = `<filter id="raSil" x="-20%" y="-20%" width="140%" height="140%"><feFlood flood-color="#10162E"/><feComposite in2="SourceAlpha" operator="in"/></filter>` +
    `<filter id="raSilRim" x="-20%" y="-20%" width="140%" height="140%"><feFlood flood-color="#10162E" result="f"/><feComposite in="f" in2="SourceAlpha" operator="in" result="body"/><feOffset in="SourceAlpha" dx="4" dy="10" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="edge"/><feFlood flood-color="#9FB8FF" flood-opacity=".95"/><feComposite in2="edge" operator="in" result="rim"/><feMerge><feMergeNode in="body"/><feMergeNode in="rim"/></feMerge></filter>`;
  document.getElementById('v').innerHTML = `<defs>${DEF0}${gfDefs()}${stDefs()}${emDefs()}${emfxDefs()}${extra}</defs>` + g; }'''
OUT = [('tempt', 'zero_1_솔깃함'), ('serious', 'zero_2_진지함'), ('blank', 'zero_3_무표정_클로즈업'), ('curl', 'il_2_웅크린_실루엣'), ('curlrim', 'il_2_웅크린_실루엣_테두리빛')]
with sync_playwright() as p:
    br = p.chromium.launch(args=['--disable-gpu']); pg = br.new_page(viewport={'width': 1920, 'height': 1080}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:200])); pg.goto('file://' + PAGE); pg.add_style_tag(content='html,body{background:transparent !important}')
    for k, name in OUT:
        pg.evaluate(JS, k); im = Image.open(io.BytesIO(pg.screenshot(omit_background=True))).convert('RGBA')
        if k != 'blank':
            bb = im.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox(); x0, y0, x1, y1 = bb; pad = 30
            im = im.crop((max(0, x0 - pad), max(0, y0 - pad), min(1920, x1 + pad), min(1080, y1 + pad)))
        im.save(f'{HERE}/out/{name}.png'); print(name, im.size)
    br.close(); print('errors', errs)
