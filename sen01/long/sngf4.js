/* 센 편 제3장(심화): 얼굴 없는 손님(c1~c3) → 금과 직원들(c4~c6) → 화폐 물신주의 · 채워지지 않는 빈칸(c7~c8) → 흙먼지(c9~c11).
   가오나시의 모습은 그리지 않는다. 우리 캐릭터 '빈칸이'(점선으로 그린, 얼굴 자리가 빈 스틱맨). 이름은 내레이션 · 자막으로만. */
// 빈칸이: 발이 (x, y). o.hR = 오른손 자리(발 기준), o.hole = 가슴의 빈 구멍, o.q = 얼굴 자리의 물음표, o.col = 선 색
function snBlank(x, y, s, t, o = {}) { const c = o.col || '#AEB6C8', D = `stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="16 12"`, hR = o.hR || [84, -150], hL = o.hL || [-84, -150], bob = Math.sin(t * 1.6) * 5;
  let g = `<g transform="translate(${f1(x)} ${f1(y + bob)}) scale(${s})" opacity="${f1(o.op == null ? 1 : o.op)}">`;
  g += `<path d="M-22 -120 L-30 0 M22 -120 L30 0" fill="none" ${D}/><path d="M-52 -270 Q0 -290 52 -270 L58 -116 Q0 -100 -58 -116 Z" fill="#EEF1F7" fill-opacity=".92" ${D}/>`;
  g += `<path d="M-50 -250 Q${f1((-50 + hL[0]) / 2 - 16)} ${f1((-250 + hL[1]) / 2 + 20)} ${hL[0]} ${hL[1]}" fill="none" ${D}/><path d="M50 -250 Q${f1((50 + hR[0]) / 2 + 16)} ${f1((-250 + hR[1]) / 2 + 20)} ${hR[0]} ${hR[1]}" fill="none" ${D}/><circle cx="${hL[0]}" cy="${hL[1]}" r="15" fill="#fff" ${D}/><circle cx="${hR[0]}" cy="${hR[1]}" r="15" fill="#fff" ${D}/>`;
  if (o.hole) g += `<ellipse cx="0" cy="-196" rx="${f1(34 * o.hole)}" ry="${f1(42 * o.hole)}" fill="#0A0C14" stroke="${c}" stroke-width="5"/>`;
  else g += `<rect x="-36" y="-214" width="72" height="34" rx="6" fill="#fff" stroke="${c}" stroke-width="4"/><path d="M-22 -190 H22" stroke="${c}" stroke-width="4"/>`;
  g += `<circle cx="0" cy="-360" r="78" fill="#F8F9FC" fill-opacity=".96" ${D}/>` + (o.q ? `<text x="0" y="-330" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="84" fill="${c}" opacity="${f1(o.q)}">?</text>` : '');
  return g + `</g>`; }
const snCoin = (x, y, r = 16, op = 1) => `<g opacity="${f1(op)}"><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${r}" ry="${f1(r * 0.62)}" fill="#FFD24A" stroke="#141414" stroke-width="3.5"/><ellipse cx="${f1(x - r * 0.25)}" cy="${f1(y - r * 0.15)}" rx="${f1(r * 0.3)}" ry="${f1(r * 0.16)}" fill="#FFF3B0"/></g>`;
// 손바닥에서 쏟아지는 금(포물선) + 바닥에 쌓이는 더미
const snPour = (t, t0, hx, hy, floor, n, dir = 1, dirt = 0) => { let g = ''; if (t < t0) return g; for (let i = 0; i < n; i++) { const u = ((t - t0) * 0.9 + stR(i, 11) * 1.3) % 1.3, vx = dir * (60 + 260 * stR(i, 12)), x = hx + vx * u, y = hy - 220 * u + 520 * u * u; if (y > floor) continue; g += dirt > 0.5 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(5 + 6 * stR(i, 13))}" fill="#6A5238" opacity=".9"/>` : snCoin(x, y, 13 + 5 * stR(i, 13)); } return g; };
const snPile = (x, floor, k, n = 40, w = 260, col) => Array.from({ length: Math.floor(n * clamp(k, 0, 1)) }, (_, i) => { const px = x + (stR(i, 21) - 0.5) * w, py = floor - 8 - stR(i, 22) * 110 * (1 - Math.abs(stR(i, 21) - 0.5) * 1.9) * clamp(k, 0, 1); return col ? `<circle cx="${f1(px)}" cy="${f1(py)}" r="${f1(8 + 8 * stR(i, 23))}" fill="${col}" stroke="#3A2A1A" stroke-width="2"/>` : snCoin(px, py, 15); }).join('');
const snFace = (x, y, s, kind) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">` + (kind === 'heart' ? `<text x="-13" y="8" text-anchor="middle" font-size="22" fill="#E5484D" font-family="${FONT}">♥</text><text x="13" y="8" text-anchor="middle" font-size="22" fill="#E5484D" font-family="${FONT}">♥</text><path d="M-10 16 q10 10 20 0" ${snK(3)} fill="none"/>` : kind === 'no' ? `<path d="M-16 -4 l10 4 M16 -4 l-10 4 M-8 16 h16" ${snK(3)} fill="none"/>` : kind === 'idle' ? `<circle cx="-11" cy="0" r="3.6" fill="#141414"/><circle cx="11" cy="0" r="3.6" fill="#141414"/><path d="M-7 15 h14" ${snK(3)} fill="none"/>` : '') + `</g>`;

/* c1~c3: 얼굴도 이름도 목소리도 없다 → 남의 목소리를 빌린다 */
EM.snbl = (t, lt, a) => { const s0 = emS0('snbl'), L1 = emL1('c1'), L2 = emL1('c2'), L3 = emL1('c3');
  const tBe = dzAt('c1', ['존재', '기괴'], 0.5), tFace = dzAt('c2', ['얼굴'], 0.26), tName = dzAt('c2', ['이름도', '이름'], 0.52), tId = dzAt('c2', ['정체성', '정체'], 0.64), tVo = dzAt('c2', ['목소리'], 0.84);
  const tStaff = dzAt('c3', ['직원'], 0.3), tEat = dzAt('c3', ['삼켜', '집어'], 0.52), tBor = dzAt('c3', ['빌려'], 0.8), tSay = dzAt('c3', ['말합', '말'], 0.92);
  let g = snRoom(t, 0.5);
  const bx = 1080, by = 930, bs = 1.25, kin = emE(t, s0 + 0.2, tBe + 0.3);
  g += `<ellipse cx="${bx}" cy="560" rx="300" ry="420" fill="url(#snGoldG)" opacity="${f1(0.14 * kin)}"/>` + shadow(bx, by + 4, 110, 0.3 * kin) + snBlank(bx, by, bs, t, { op: kin, q: t > tFace ? clamp((t - tFace) / 0.3, 0, 1) * 0.5 : 0, hole: t > tEat ? emE(t, tEat - 0.2, tEat + 0.1) * (1 - emE(t, tBor, tBor + 0.3)) : 0 });
  // 제로(멀찍이서 본다)
  const zx = 210, zy = 950, zs = 0.66; g += shadow(zx, zy + 2, 70, 0.3) + snWorker({ t, seed: 41, x: zx, y: zy, s: zs, turn: 0.4, look: [0.9, -0.2], ex: emEx(t < tFace ? 'z의심' : t < tEat ? 'z소름' : 'z충격'), pose: A2.pose({}) });
  // 손님 정보 창: 없음 · 없음 · 없음 · 없음
  const rows = [['얼굴', tFace], ['이름', tName], ['정체성', tId], ['목소리', tVo]], kw = gfIn(t, L2.t0 - 0.2) * (1 - emE(t, L3.t0 - 0.3, L3.t0));
  const inner = rows.map(([r, tt], i) => { const y = 110 + i * 74, k = clamp((t - tt) / 0.2, 0, 1); return `<rect x="24" y="${y - 34}" width="492" height="64" rx="10" fill="#FFD24A" opacity=".06"/>` + dzT(46, y + 12, r, 36, '#D8C9A2', { a: 'start', w: 800 }) + (k > 0 ? dzT(300, y + 13, '없음', 40, '#FF7A6A', { a: 'start', w: 900, op: k }) + `<path d="M446 ${y - 14} l28 28 M474 ${y - 14} l-28 28" stroke="#FF7A6A" stroke-width="7" stroke-linecap="round" opacity="${f1(k)}"/>` : dzT(300, y + 13, '…', 40, '#8A7A5A', { a: 'start', w: 900 })); }).join('');
  if (kw > 0.01) g += dzWin(1560, 420, 540, 410, '손님 정보', inner, { sc: kw, col: '#FFD24A' });
  // 직원 둘: 말풍선째 빈 구멍으로 빨려 들어간다 → 빌린 목소리로 말한다
  const kS = gfIn(t, tStaff - 0.2), suck = easeInOut(clamp((t - tEat) / 0.6, 0, 1));
  [[560, '#E9A0A8', 0], [700, '#8FD3C8', 0.12]].forEach(([x, col, d], i) => { const e = easeInOut(clamp((t - tEat - d) / 0.6, 0, 1)), px = lerp(x, bx, e), py = lerp(by, by - 196 * bs, e), sc = kS * lerp(1.15, 0.1, e);
    if (kS > 0.01 && e < 1) g += `<g opacity="${f1(1 - e * e)}">${snW(px, py, sc, { col, arm: 0.6 + 0.4 * Math.sin(t * 7 + i) })}</g>` + (e < 0.05 ? emSay(t, tStaff + i * 0.2, x + 10, by - 300, i ? '이쪽으로요!' : '어서 오세요!', { hold: Math.max(0.5, tEat - tStaff - 0.3), size: 34 }) : ''); });
  g += gfRing(t, tEat + 0.6, bx, by - 196 * bs, 30, 260, '#AEB6C8', 10, 0.4);
  if (t > tBor) { const kb = gfIn(t, tBor + 0.1); g += `<g transform="translate(${bx - 300} ${by - 560}) scale(${f1(kb)})"><rect x="-190" y="-56" width="380" height="112" rx="30" fill="#FFE3EA" ${snK(6)}/><path d="M120 50 l40 50 l-80 -40 Z" fill="#FFE3EA" ${snK(6)}/><rect x="60" y="30" width="110" height="30" fill="#FFE3EA"/>${dzT(0, 16, '어서 오세요!', 46, '#B03060')}</g>` + roChip(bx - 300, by - 660, '빌린 목소리', gfIn(t, tBor + 0.3), { fs: 34, bg: '#FFF3C4' }); }
  const sh = gfShake(t, tEat + 0.6, 10, 0.3); return { g, cam: [960 + sh[0], 540 + sh[1], lerp(1.05, 1, emE(t, s0, tBe))] }; };

/* c4~c6: 손바닥의 금 → 무시하던 직원들이 엎드린다 */
EM.sngd = (t, lt, a) => { const s0 = emS0('sngd'), L4 = emL1('c4'), L5 = emL1('c5'), L6 = emL1('c6');
  const tAtt = dzAt('c4', ['관심'], 0.3), tPalm = dzAt('c4', ['손바닥'], 0.56), tGold = dzAt('c4', ['사금', '쏟아'], 0.7);
  const tSmell = dzAt('c6', ['냄새'], 0.1), tIgn = dzAt('c6', ['무시'], 0.22), tThrow = dzAt('c6', ['금을', '뿌리'], 0.46), tBow = dzAt('c6', ['엎드려', '바닥'], 0.62), tFlat = dzAt('c6', ['아부'], 0.76), tFood = dzAt('c6', ['음식', '바칩'], 0.88);
  let g = snRoom(t, 0.3);
  const bx = 1480, by = 930, bs = 1.1, up = emE(t, tPalm - 0.2, tPalm + 0.2), hR = [lerp(84, -110, up), lerp(-150, -300, up)], hx = bx + hR[0] * bs, hy = by + hR[1] * bs, pour = t > tGold && (t < L5.t0 || t > tThrow);
  g += `<ellipse cx="${bx - 260}" cy="900" rx="520" ry="120" fill="url(#snGoldG)" opacity="${f1(0.4 * emE(t, tGold, tGold + 1))}"/>` + snPile(bx - 330, 930, emE(t, tGold + 0.3, tGold + 2.2) * 0.6 + emE(t, tThrow, tThrow + 1.5) * 0.4, 46, 420);
  g += shadow(bx, by + 4, 100, 0.3) + snBlank(bx, by, bs, t, { hR, q: 0.4 }) + (pour ? snPour(t, t > tThrow ? tThrow : tGold, hx - 10, hy - 10, 925, 16, -1) : '');
  if (up > 0.5) g += `<circle cx="${f1(hx)}" cy="${f1(hy)}" r="${f1(70 + 10 * Math.sin(t * 8))}" fill="url(#snGoldG)" opacity=".8"/>`;
  // 관심(눈길)
  if (t > tAtt && t < tPalm + 0.3) g += [0, 1, 2].map(i => { const k = gfIn(t, tAtt + i * 0.12) * (1 - emE(t, tPalm, tPalm + 0.3)); return `<g transform="translate(${1130 + i * 60} ${420 - i * 70}) scale(${f1(k)})" opacity=".5"><path d="M-34 0 Q0 -30 34 0 Q0 30 -34 0 Z" fill="none" stroke="#AEB6C8" stroke-width="6" stroke-dasharray="8 8"/><circle r="9" fill="#AEB6C8"/></g>`; }).join('') + roChip(1190, 250, '관심 ?', gfIn(t, tAtt + 0.3) * (1 - emE(t, tPalm, tPalm + 0.3)), { fs: 38 });
  // 제로(냄새난다고 무시당하던 신입)
  const zx = 250, zy = 950, zs = 0.72; g += shadow(zx, zy + 2, 76, 0.3) + snWorker({ t, seed: 42, x: zx, y: zy, s: zs, turn: 0.35, look: [0.9, 0], ex: emEx(t < tThrow ? 'z민망' : 'z삐짐'), pose: A2.pose({}) });
  if (t > tSmell - 0.1 && t < tThrow + 0.4) g += [0, 1, 2].map(i => `<path d="M${zx + 70 + i * 34} ${zy - 430 - ((t * 40 + i * 30) % 60)} q14 -18 0 -36 q-14 -18 0 -36" stroke="#8FBF6A" stroke-width="7" fill="none" stroke-linecap="round" opacity="${f1(0.8 * gfIn(t, tSmell) * (1 - emE(t, tThrow, tThrow + 0.4)))}"/>`).join('');
  // 직원 셋: 등을 돌림 → 금 쪽으로 달려가 엎드림 → 음식을 바침
  const run = emE(t, tThrow - 0.1, tThrow + 0.7), bow = emE(t, tBow - 0.1, tBow + 0.25), kst = gfIn(t, L5.t0 - 0.2);
  { const kt = gfIn(t, tFood - 0.12); if (kt > 0.01) g += `<g transform="translate(1075 808) scale(${f1(kt)})"><rect x="-250" y="46" width="22" height="80" fill="#5A3A1E" ${snK(5)}/><rect x="228" y="46" width="22" height="80" fill="#5A3A1E" ${snK(5)}/><rect x="-290" y="22" width="580" height="28" rx="8" fill="#8A5A2E" ${snK(6)}/></g>`; }      // 낮은 상(그릇이 허공에 뜨지 않게)
  [[600, 800, '#E9A0A8'], [740, 980, '#8FD3C8'], [880, 1160, '#F2C078']].forEach(([x0, x1, col], i) => { const x = lerp(x0, x1, easeInOut(clamp(run * 1.2 - i * 0.1, 0, 1))), hop = Math.abs(Math.sin((t - tThrow) * 12 + i)) * 14 * (run > 0.02 && run < 0.98 ? 1 : 0), s = 1.3 * kst;
    if (kst <= 0.01) return;
    g += `<g transform="translate(${f1(x)} ${f1(930 - 44 * s - hop + 40 * bow)}) rotate(${f1(78 * bow)})">${snMini(0, 0, s, { col, face: 'none', arm: bow > 0.5 ? 1.6 : run > 0.1 ? 1.2 : -0.4, leg: Math.sin(t * 12 + i) * (run > 0.02 && run < 0.98 ? 1 : 0) })}${snFace(0, -80 * s, s, run > 0.15 ? 'heart' : t > tIgn ? 'no' : 'idle')}</g>`;
    if (t > tFood && i < 3) { const kf = gfIn(t, tFood + i * 0.12); g += `<g transform="translate(${f1(x + 96)} ${f1(790 - 20 * kf)}) scale(${f1(kf)})"><path d="M-44 0 Q0 44 44 0 Z" fill="#fff" ${snK(5)}/><path d="M-40 0 Q0 -40 40 0 Z" fill="${['#F2A7B5', '#F7C873', '#8FD3A8'][i]}" ${snK(5)}/><path d="M-10 -34 q6 -14 0 -26 M10 -34 q6 -14 0 -26" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/></g>`; } });
  g += roChip(770, 600, '무시', gfIn(t, tIgn) * (1 - emE(t, tThrow - 0.2, tThrow)), { fs: 44, bg: '#E8ECEF' }) + roChip(1080, 560, '아부', gfIn(t, tFlat), { fs: 44, bg: '#FFE9A0' });
  const sh = gfShake(t, tThrow, 8, 0.3); return { g, cam: [960 + sh[0], 540 + sh[1], 1] }; };

/* c7~c8: 화폐 물신주의. 빈칸은 금으로 채워지지 않는다 */
EM.snfet = (t, lt, a) => { const s0 = emS0('snfet'), L7 = emL1('c7'), L8 = emL1('c8');
  const tFet = dzAt('c7', ['화폐', '물신'], 0.5), tEmpty = dzAt('c8', ['비어'], 0.26), tMoney = dzAt('c8', ['돈과', '돈'], 0.4), tSpec = dzAt('c8', ['스펙'], 0.47), tRec = dzAt('c8', ['인정'], 0.58), tGold = dzAt('c8', ['황금'], 0.68), tVoid = dzAt('c8', ['공허'], 0.84), tFill = dzAt('c8', ['채우'], 0.92);
  const p2 = emE(t, L8.t0 - 0.3, L8.t0 + 0.2);
  let g = snRoom(t, 0.55);
  // c7: 받침대 위의 금화 + 절하는 사람들 + 마르크스
  if (p2 < 0.99) { g += `<g opacity="${f1(1 - p2)}"><circle cx="1100" cy="430" r="${f1(330 + 20 * Math.sin(t * 3))}" fill="url(#snGoldG)" opacity=".6"/>${gfRays(t, 1100, 430, 420, '#FFE9A0', 14, 0.3)}<path d="M1010 900 L1040 640 H1160 L1190 900 Z" fill="#5A4636" ${snK(7)}/><rect x="1000" y="610" width="200" height="40" rx="8" fill="#7A6248" ${snK(7)}/><g transform="translate(1100 470) scale(${f1(1 + 0.04 * Math.sin(t * 4))})"><circle r="120" fill="#FFD24A" ${snK(9)}/><circle r="92" fill="none" stroke="#B8862E" stroke-width="7"/>${dzT(0, 34, '₩', 110, '#8A5A1E', { w: 900 })}</g>` +
      [[760, -1], [880, -1], [1330, 1], [1450, 1]].map(([x, d], i) => `<g transform="translate(${x} ${900 - 10}) rotate(${f1(d * (-62 - 8 * Math.sin(t * 4 + i)))})">${snMini(0, -44, 1.0, { col: ['#E9A0A8', '#8FD3C8', '#F2C078', '#B9A0E0'][i], face: 'none', arm: 1.5 })}</g>`).join('') + `</g>`;
    const mx = 330, my = 940, ms = 0.84; g += `<g opacity="${f1(1 - p2)}">` + shadow(mx, my + 2, 80, 0.35) + snMarx({ t, seed: 43, x: mx, y: my, s: ms, turn: 0.4, look: [0.9, -0.3], ex: emEx('z결심'), pose: A2.pose({ hR: [330, 250] }), headFx: SN_HAIR }) + `</g>`;
    const kf = gfIn(t, tFet); if (kf > 0.01) g += `<g opacity="${f1(1 - p2)}" transform="translate(960 190) scale(${f1(kf)})">${dzBrush(0, 44, '화폐 물신주의', 150, '#F4ECD8')}</g>`; }
  // c8: 빈칸이의 가슴 구멍으로 돈 · 스펙 · 인정이 쏟아져도 그대로 빠져나간다
  if (p2 > 0.01) { const bx = 820, by = 930, bs = 1.45;
    g += `<g opacity="${f1(p2)}">` + shadow(bx, by + 4, 130, 0.3) + snBlank(bx, by, bs, t, { hole: 1.25, q: emE(t, tEmpty - 0.2, tEmpty + 0.2) * 0.6, hL: [-110, -200], hR: [110, -200] }) + `</g>`;
    const hx = bx, hy = by - 196 * bs;
    [['돈', tMoney, '#FFD24A', 330, 170], ['스펙', tSpec, '#BFEFFF', 560, 84], ['인정', tRec, '#FFC0D0', 290, 430]].forEach(([w, tt, col, fromX, fromY], i) => { if (t < tt) return; const n = 3, kin = clamp((t - tt) / 0.25, 0, 1);
        for (let j = 0; j < n; j++) { const u = (((t - tt) * 0.7 + j / n + i / (3 * n)) % 1), fly = u < 0.55, v = fly ? u / 0.55 : (u - 0.55) / 0.45;
          const x = fly ? lerp(fromX, hx, v) : hx + (stR(j + i * 7, 3) - 0.5) * 30, y = fly ? lerp(fromY, hy, v ** 1.6) : lerp(hy, by + 120, v ** 1.5), op = (fly ? clamp(v / 0.12, 0, 1) * clamp((1 - v) / 0.12, 0, 1) : 0.9 * (1 - v)) * kin;
          g += fly ? `<g transform="translate(${f1(x)} ${f1(y)})" opacity="${f1(op * p2)}"><rect x="-52" y="-24" width="104" height="48" rx="24" fill="${col}" ${snK(4)}/>${dzT(0, 13, w, 30, '#3A2A1A')}</g>` : `<rect x="${f1(x - 22)}" y="${f1(y - 10)}" width="44" height="20" rx="10" fill="${col}" ${snK(3)} opacity="${f1(op * p2)}"/>`; } });
    // 공허함 게이지: 차지 않는다
    const kg = gfIn(t, tVoid - 0.2), lv = t > tGold ? 0.1 * Math.abs(Math.sin((t - tGold) * 5)) : 0;
    if (kg > 0.01) g += dzWin(1450, 430, 640, 300, '빈칸 채우기', dzT(40, 124, '채워진 정도', 36, '#D8C9A2', { a: 'start', w: 800 }) + `<rect x="40" y="150" width="560" height="52" rx="26" fill="#141C28" stroke="#5A4E36" stroke-width="4"/><rect x="46" y="156" width="${f1(548 * lv)}" height="40" rx="20" fill="#FFD24A"/>` + dzT(40, 256, t > tFill - 0.1 ? '계속 새어 나감' : '…', 34, '#FF7A6A', { a: 'start', w: 800 }), { sc: kg, col: '#FFD24A' });
    g += roChip(1450, 700, '황금으로는 안 채워진다', gfIn(t, tFill), { fs: 40, bg: '#FFE7DF', col: '#8A1A14' }); }
  const sh = gfShake(t, tFet, 12, 0.3); return { g, cam: [960 + sh[0], 540 + sh[1], 1] }; };

/* c9~c11: 환상이 깨진다. 밖으로 나오면 금은 흙먼지 */
EM.sndu = (t, lt, a) => { const s0 = emS0('sndu'), L9 = emL1('c9'), L10 = emL1('c10'), L11 = emL1('c11');
  const tCrack = dzAt('c9', ['깨부', '잔인'], 0.7), tMad = dzAt('c10', ['미치게', '모두'], 0.2), tOut = dzAt('c10', ['밖으로', '시스템'], 0.56), tDirt = dzAt('c10', ['흙먼지', '한', '흙'], 0.8), tRel = dzAt('c11', ['관계'], 0.02), tOnly = dzAt('c11', ['돈으로', '오직'], 0.3), tMir = dzAt('c11', ['신기루', '허무'], 0.6), tCut = dzAt('c11', ['컷', '단'], 0.8);
  const cold = emE(t, tOut - 0.1, tOut + 0.8), walk = easeInOut(clamp((t - tOut + 0.6) / 1.6, 0, 1)), dirt = emE(t, tDirt - 0.1, tDirt + 0.5);
  // 왼쪽 = 온천장 안(붉고 금빛) / 오른쪽 = 밖(차가운 회색)
  let g = snRoom(t, 0.3) + `<rect x="1060" y="-300" width="1400" height="1680" fill="#59626C"/><rect x="1060" y="-300" width="1400" height="1200" fill="#7E8892"/><rect x="1060" y="900" width="1400" height="500" fill="#3E464E"/><rect x="1020" y="120" width="80" height="800" fill="#2A1410" ${snK(8)}/><rect x="1020" y="80" width="80" height="60" fill="#5A2A1E" ${snK(8)}/>`;
  g += roChip(540, 120, '온천장 안', gfIn(t, L10.t0 + 0.1), { fs: 40, bg: '#FFE9A0' }) + roChip(1500, 120, '밖', gfIn(t, tOut), { fs: 40, bg: '#E8ECEF' });
  // 안: 금 더미와 직원들
  const gone = emE(t, tMir, tMir + 0.9);
  g += `<g opacity="${f1(1 - 0.85 * gone)}">` + `<ellipse cx="560" cy="900" rx="430" ry="110" fill="url(#snGoldG)" opacity=".5"/>` + snPile(560, 930, 1, 54, 520) + [[200, '#E9A0A8'], [330, '#8FD3C8'], [460, '#F2C078'], [590, '#B9A0E0']].map(([x, col], i) => { const hop = Math.abs(Math.sin(t * 9 + i * 1.3)) * 22 * (t > tMad - 0.3 ? 1 : 0.2); return `<g transform="translate(${x} ${f1(880 - hop)})">${snMini(0, -44, 1.05, { col, face: 'none', arm: 1.4 + 0.3 * Math.sin(t * 9 + i) })}${snFace(0, -132, 1.05, 'heart')}</g>`; }).join('') + `</g>`;
  // 깨지는 금빛 환상(c9)
  const kc = clamp((t - tCrack) / 0.25, 0, 1) * (1 - emE(t, L10.t0 - 0.2, L10.t0 + 0.3));
  if (kc > 0.01) g += `<g opacity="${f1(kc)}"><path d="M560 300 l-60 120 l90 60 l-110 150 M560 300 l110 90 l-40 130 l120 80 M500 420 l-170 30 M590 480 l150 -30" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` + gfRing(t, tCrack, 560, 480, 60, 520, '#fff', 10, 0.4);
  // 빈칸이: 안 → 문 → 밖. 손바닥의 금이 흙먼지로
  const bx = lerp(760, 1500, walk), by = 930, bs = 1.15, hR = [-100, -290], hx = bx + hR[0] * bs, hy = by + hR[1] * bs;
  g += shadow(bx, by + 4, 100, 0.3) + snBlank(bx, by, bs, t, { hR, q: 0.4 });
  if (dirt < 0.5) g += [0, 1, 2, 3, 4].map(i => snCoin(hx - 24 + i * 12, hy - 22 - (i % 2) * 10, 15)).join('') + `<circle cx="${f1(hx)}" cy="${f1(hy - 20)}" r="70" fill="url(#snGoldG)" opacity="${f1(0.7 * (1 - cold))}"/>`;
  else g += [0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${f1(hx - 30 + i * 10)}" cy="${f1(hy - 18 - (i % 3) * 7)}" r="${7 + (i % 3) * 3}" fill="#6A5238" stroke="#3A2A1A" stroke-width="2"/>`).join('') + snPour(t, tDirt, hx, hy, 925, 14, 1, 1) + snPile(hx + 150, 930, emE(t, tDirt + 0.4, tDirt + 2), 22, 200, '#6A5238');
  g += roChip(hx + 368, hy - 50, '한 줌의 흙먼지', gfIn(t, tDirt + 0.4) * (1 - emE(t, tCut - 0.3, tCut)), { fs: 34, bg: '#E8ECEF' });
  // c11: 돈으로만 이어진 줄이 끊어진다
  if (t > tRel - 0.2) { const kl = gfIn(t, tOnly - 0.2), brk = emE(t, tMir - 0.2, tMir + 0.4); [[300, 740], [560, 700], [840, 740]].forEach(([x, y], i) => { const n = 7; for (let j = 1; j < n; j++) { const u = j / n, px = lerp(x, bx - 60, u), py = lerp(y, by - 300, u) + Math.sin(u * Math.PI) * 60 + 260 * brk * brk * (0.5 + stR(i * 9 + j, 5)); if (kl > u * 0.8) g += snCoin(px, py, 12, 1 - brk); } }); g += roChip(960, 330, '돈으로만 이어진 사이', kl * (1 - emE(t, tMir, tMir + 0.4)), { fs: 40, bg: '#FFE9A0' }) + `<g opacity="${f1(1 - emE(t, tCut - 0.4, tCut - 0.08))}">` + roStamp(560, 520, 1.1, '신기루', clamp((t - tMir - 0.3) / 0.25, 0, 1), '#7E8892', -6, '#F4F6FA') + `</g>`; }      // 카메라가 당겨지기 전에 걷는다(화면 가장자리에서 잘렸다)
  // 단 한 컷: 필름 테두리
  const kf = emE(t, tCut - 0.1, tCut + 0.3);
  let over = ''; if (kf > 0.01) over = `<g opacity="${f1(kf)}"><rect x="0" y="0" width="1920" height="70" fill="#0A0A0C"/><rect x="0" y="870" width="1920" height="70" fill="#0A0A0C"/>${Array.from({ length: 16 }, (_, i) => `<rect x="${40 + i * 120}" y="18" width="56" height="34" rx="8" fill="#E8ECEF"/><rect x="${40 + i * 120}" y="888" width="56" height="34" rx="8" fill="#E8ECEF"/>`).join('')}</g>`;
  const e1 = emE(t, L10.t0 - 0.2, L10.t0 + 0.6), zk = clamp(emE(t, tDirt - 0.5, tDirt + 0.4) * (1 - emE(t, tRel - 0.4, tRel + 0.3)) + emE(t, tCut - 0.3, tCut + 0.4), 0, 1);
  const cam = [lerp(lerp(700, 960, e1), hx + 60, zk), lerp(540, 600, zk), lerp(lerp(1.25, 1, e1), 1.5, zk)];
  const sh = gfShake(t, tCrack, 14, 0.35);
  return { g: g + (cold > 0.01 ? `<rect x="-400" y="-300" width="2720" height="1680" fill="#59626C" opacity="${f1(0.22 * cold)}"/>` : ''), over, cam: [cam[0] + sh[0], cam[1] + sh[1], cam[2]] }; };
