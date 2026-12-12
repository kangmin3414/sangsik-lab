"""화면 글자 검사(렌더 전에 돌린다). 장면 html을 시각마다 그려 놓고 화면의 글자(<text>)를 하나씩 본다.

찾는 것
  가림  : 글자 위에 다른 것(다른 글자, 상자, 인물, HUD)이 그려져 글자가 가려짐. 자막이 가리는 것, 자막이 가려지는 것 포함
  잘림  : 글자가 화면 밖으로 일부 나감
  작음  : 화면에서 글자 높이가 24px보다 작음(휴대폰에서 안 읽힘) — 알림만

쓰는 법
  python3 zw/qa/lint_ui.py ferry01/long/anim_fe.html ferry01/long/timeline_fe.json [--step 0.5] [--ids t7,t8] [--sheet /dev/shm/x/lint.jpg]
  끝날 때 '막는 것 N건'이 0이어야 렌더로 넘어간다(종료 코드 1 = 막는 것 있음).

약속
  - 자막 묶음에는 data-qa="sub"를 붙인다(없으면 그 줄의 자막 글과 같은 글자를 자막으로 본다).
  - 배경 세트 안의 글자(간판 등)는 세트 묶음에 data-qa="set"을 붙여 검사에서 뺀다.
  - 일부러 덮는 것(가위표 · 도장)에는 data-qa="cover"를 붙인다. 그 밖에 일부러 겹친 곳은 html 옆의 qa_allow.json에 적는다:
      [{"text": "정규식", "cover": "정규식", "why": "왜 괜찮은지"}]
  - 0.5초보다 짧게 스치는 것(들어오고 나가는 움직임)은 '잠깐'으로 따로 적고 막지 않는다.
"""
import json, os, re, sys
from playwright.sync_api import sync_playwright

JS = r"""
(subText) => {
  const VW = 1920, VH = 1080, out = [];
  const eff = el => { let o = 1; for (let e = el; e && e.nodeType === 1; e = e.parentNode) { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return 0; o *= parseFloat(cs.opacity || '1'); } return o; };
  const qa = (el, k) => { for (let e = el; e && e.nodeType === 1; e = e.parentNode) { const q = e.getAttribute && e.getAttribute('data-qa'); if (q && q.split(' ').includes(k)) return true; } return false; };
  const norm = s => s.replace(/\s+/g, '');
  const isSub = el => qa(el, 'sub') || (subText && norm(el.textContent).length > 3 && norm(subText).includes(norm(el.textContent)) && el.getBoundingClientRect().top > 880);
  const widget = el => { const p = el.parentNode; return p && p.tagName === 'g' && p.children.length <= 14 ? p : null; };
  const desc = el => { const r = el.getBoundingClientRect(); if (el.tagName === 'text' || el.tagName === 'tspan') return '글자 "' + el.textContent.trim().slice(0, 18) + '"'; const f = el.getAttribute('fill') || '', s = el.getAttribute('stroke') || ''; return el.tagName + ' ' + (f && f !== 'none' ? f : s) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height); };
  const paintO = el => { const cs = getComputedStyle(el), f = cs.fill, fo = parseFloat(cs.fillOpacity || '1'), so = parseFloat(cs.strokeOpacity || '1'); return eff(el) * (f && f !== 'none' ? fo : so); };
  for (const el of document.querySelectorAll('svg text')) {
    const s = el.textContent.trim(); if (!s || qa(el, 'set')) continue; const r = el.getBoundingClientRect(); if (r.width < 3 || r.height < 3) continue; const o = eff(el); if (o < 0.4) continue;
    if (r.right < 0 || r.left > VW || r.bottom < 0 || r.top > VH) continue;
    const sub = isSub(el), w = widget(el), covers = {}; let hit = 0, cov = 0;
    for (let iy = 0; iy < 3; iy++) for (let ix = 0; ix < 7; ix++) { const px = r.left + r.width * (ix + 0.5) / 7, py = r.top + r.height * (0.25 + 0.25 * iy); if (px < 0 || px >= VW || py < 0 || py >= VH) continue;
      const st = document.elementsFromPoint(px, py); let idx = -1; for (let i = 0; i < st.length; i++) if (st[i] === el || st[i].parentNode === el) { idx = i; break; } if (idx < 0) continue; hit++;
      for (let j = 0; j < idx; j++) { const c = st[j]; if (!c.getBoundingClientRect || ['svg', 'g', 'HTML', 'BODY', 'DIV'].includes(c.tagName)) continue; const cr = c.getBoundingClientRect();
        if (cr.width >= VW * 0.9 && cr.height >= VH * 0.9) continue; if (paintO(c) < 0.6) continue; if (qa(c, 'cover')) continue; if (w && widget(c) === w) continue; if (sub && isSub(c)) continue;
        if ((c.tagName === 'text' || c.tagName === 'tspan') && norm(c.textContent) === norm(s)) continue;
        const d = (isSub(c) ? '자막 ' : '') + desc(c); covers[d] = (covers[d] || 0) + 1; cov++; break; } }
    if (!hit) continue;
    const vis = Math.max(0, Math.min(r.right, VW) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, VH) - Math.max(r.top, 0)) / (r.width * r.height);
    out.push({ s: s.slice(0, 40), x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height), sub, covFrac: cov / hit, cover: Object.entries(covers).sort((a, b) => b[1] - a[1]).map(e => e[0])[0] || '', clip: 1 - vis });
  }
  return out;
}
"""

def main():
    a = sys.argv[1:]; html, tlp = os.path.abspath(a[0]), a[1]; opt = dict(zip(a[2::2], a[3::2])); step = float(opt.get('--step', 0.5)); ids = opt.get('--ids'); ids = ids.split(',') if ids else None
    TL = json.load(open(tlp)); L = TL['lines']; DUR = TL.get('duration') or (L[-1]['t1'] + 1)
    allow_p = os.path.join(os.path.dirname(html), 'qa_allow.json'); allow = json.load(open(allow_p)) if os.path.exists(allow_p) else []
    line_at = lambda t: ([l for l in L if t >= l['t0'] - 0.15] or [L[0]])[-1]
    ts = sorted({round(k * step, 2) for k in range(int(DUR / step) + 1)} | {round(x, 2) for l in L for x in (l['t0'] + 0.3, (l['t0'] + l['t1']) / 2, l['t1'] - 0.2)})
    if ids: ts = [t for t in ts if line_at(t)['id'] in ids]
    found = {}; errs = []; tiny = {}
    with sync_playwright() as p:
        br = p.chromium.launch(args=['--disable-gpu']); pg = br.new_page(viewport={'width': 1920, 'height': 1080})
        pg.on('pageerror', lambda e: errs.append(str(e)[:200])); pg.on('console', lambda m: errs.append(m.text[:200]) if m.type == 'error' else None)
        pg.goto('file://' + html); pg.evaluate('(tl) => { window.TL = tl; }', TL); pg.evaluate('window.AI_READY')
        for t in ts:
            l = line_at(t)
            try: pg.evaluate(f'render({t})')
            except Exception as e: errs.append(f't={t}: {str(e)[:200]}'); continue
            for x in pg.evaluate(JS, l.get('sub') or ''):
                kinds = []
                if x['covFrac'] >= 0.34: kinds.append(('가림', x['cover']))      # 0.34: 두 줄짜리 제목처럼 글자 칸의 가장자리만 닿는 것은 넘긴다
                if 0.12 <= x['clip'] < 0.98: kinds.append(('잘림', '화면 밖 %d%%' % round(x['clip'] * 100)))
                if not x['sub'] and x['clip'] < 0.05: tiny[x['s']] = max(tiny.get(x['s'], (0, '', 0)), (x['h'], l['id'], t))
                for k, why in kinds:
                    key = (k, ('자막 ' if x['sub'] else '') + x['s'], re.sub(r' \d+x\d+$', '', why) if k == '가림' else ''); found.setdefault(key, []).append((t, l['id'], x))
        sheet = opt.get('--sheet')
        groups = []
        for (k, s, why), hits in found.items():
            tt = [h[0] for h in hits]; span = max(tt) - min(tt) + (step if len(tt) > 1 else 0); ok = next((al for al in allow if re.search(al.get('text', '.'), s) and re.search(al.get('cover', '.'), why or '-')), None)
            groups.append({'kind': k, 'text': s, 'why': why or hits[0][2] and ('화면 밖 %d%%' % round(max(h[2]['clip'] for h in hits) * 100)), 't0': min(tt), 't1': max(tt), 'n': len(tt), 'ids': sorted({h[1] for h in hits}, key=lambda i: [l['id'] for l in L].index(i)), 'brief': len(tt) < 2 or span < 0.6, 'allow': ok and ok.get('why', '허용'), 'box': hits[len(hits) // 2][2], 'tm': hits[len(hits) // 2][0]})
        groups.sort(key=lambda g: (bool(g['allow']), g['brief'], g['t0']))
        block = [g for g in groups if not g['allow'] and not g['brief']]
        if sheet and block:
            from PIL import Image, ImageDraw, ImageFont
            f = ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc', 20); W, H, C = 640, 360, 4; show = block[:32]
            sh = Image.new('RGB', (W * C, H * ((len(show) + C - 1) // C)), (20, 20, 20)); tmp = os.environ.get('TMPDIR', '/tmp')
            for i, g in enumerate(show):
                pg.evaluate(f"render({g['tm']})"); pg.screenshot(path=f'{tmp}/_l.jpg', type='jpeg', quality=85); im = Image.open(f'{tmp}/_l.jpg'); d = ImageDraw.Draw(im); b = g['box']
                d.rectangle((b['x'] - 6, b['y'] - 6, b['x'] + b['w'] + 6, b['y'] + b['h'] + 6), outline=(255, 0, 60), width=6); im = im.resize((W, H)); d = ImageDraw.Draw(im); d.rectangle((0, 0, W, 26), fill=(0, 0, 0)); d.text((4, 0), f"{g['tm']:.1f}s {g['ids'][0]} {g['kind']}: {g['text'][:16]}", font=f, fill=(255, 255, 0))
                sh.paste(im, (W * (i % C), H * (i // C)))
            sh.save(sheet, quality=85)
        br.close()
    mmss = lambda t: f'{int(t // 60):02d}:{t % 60:04.1f}'
    for title, gs in (('막는 것', block), ('잠깐(0.6초 미만, 전환일 수 있음)', [g for g in groups if not g['allow'] and g['brief']]), ('허용(qa_allow.json)', [g for g in groups if g['allow']])):
        print(f'\n== {title}: {len(gs)}건')
        for g in gs[:80]: print(f"  {mmss(g['t0'])}~{mmss(g['t1'])} {','.join(g['ids'][:3]):<10} {g['kind']} | {g['text']} | {g['why']}" + (f" | {g['allow']}" if g['allow'] else ''))
    tiny = {k: v for k, v in tiny.items() if v[0] < 24}
    if tiny: print(f'\n== 작은 글자(가장 클 때도 높이 24px 미만) {len(tiny)}개: ' + ' · '.join(f"{s}({v[1]} {v[0]}px)" for s, v in list(tiny.items())[:30]))
    print(f'\n검사한 순간 {len(ts)}개, 콘솔 오류 {len(errs)}개 {errs[:3]}'); print(f'막는 것 {len(block)}건')
    json.dump([{k: v for k, v in g.items() if k != 'box'} for g in groups], open(os.path.join(os.environ.get('TMPDIR', '/tmp'), 'lint_ui.json'), 'w'), ensure_ascii=False, indent=1)
    sys.exit(1 if block or errs else 0)

if __name__ == '__main__': main()
