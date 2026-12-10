/* 형벌편 — 클라이맥스(c1 ~ c6) · 엔딩(x1 ~ x6). rogf3.js 다음에 읽는다.
   버튼을 누르는 손은 그리지 않는다: 버튼 위에서 멈춘 손(판) + '마지막 선' 한 줄. 끝은 제로의 무표정과 00:00에 멈춘 이중 시계. */
const roKB = (kb, x, y) => [(x - kb[0]) * kb[2] + 960, (y - kb[1]) * kb[2] + 540];      // 판 좌표 → 화면 좌표(판이 d 0 + kb로 움직일 때)
const roPaperQ = (x, y, s, rot, op = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(s * 100) / 100})" opacity="${f1(op)}"><rect x="-64" y="-84" width="128" height="168" rx="6" fill="#fff" ${emK(5)}/><text x="0" y="42" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="124" fill="#111">?</text></g>`;
const roQMark = (x, y, k, s = 1, rot = 8) => k <= 0.02 ? '' : emG(`translate(${x} ${y}) rotate(${rot}) scale(${f1(k * s * 100) / 100})`, `<text x="0" y="50" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="150" fill="#FFD84A" stroke="#141414" stroke-width="16" stroke-linejoin="round" paint-order="stroke">?</text>`);

// c1 ~ c4 — 책상으로 돌아온 물음표 종이 → (1.5초 무음) 한가운데 질문 → 카드 두 장: 고쳐서 돌려보내기 / 복수
EM.roclimax = (t, lt, a) => { const s0 = emS0('roclimax'), c1 = emL1('c1'), c2 = emL1('c2'), c3 = emL1('c3'), c4 = emL1('c4'), in2 = emIn(t, c1.t1 + 0.7, c3.t0 - 0.5), in3 = t >= c3.t0 - 0.5;
  if (!in2 && !in3) { const tQ = emAt('c1', '질문', 0.68), tOne = emAt('c1', '하나', 0.84), kz = 1.06 + 0.08 * emE(t, s0, c1.t1 + 0.7), kb = [960, 610, kz], k = clamp((t - (tQ - 0.25)) / 1.1, 0, 1), e = easeInOut(k), land = t - (tQ - 0.25 + 1.1);
    let g = emG(camT(kb[0], kb[1], kb[2]), Array.from({ length: 6 }, (_, i) => { const u = (t * 1.6 + i / 6) % 1; return `<circle cx="${f1(455 + Math.sin(i * 7 + t * 3) * 1.2)}" cy="${f1(474 + u * 98)}" r="2.6" fill="#EDEDED" opacity="${f1(0.9 - 0.5 * u)}"/>`; }).join('')) + roVig(0.75);
    g += `<g transform="translate(120 742)" opacity="${f1(emE(t, s0 + 0.2, s0 + 0.6))}"><rect width="640" height="150" rx="18" fill="#111" stroke="#F2F2F2" stroke-width="5"/><rect width="14" height="150" rx="6" fill="#FFD84A"/><text x="40" y="52" font-family="${FONT}" font-weight="800" font-size="36" fill="#BDBDBD">철학자</text><text x="38" y="124" font-family="${FONT}" font-weight="900" font-size="72" fill="#F2F2F2">레베카 로치</text></g>`;
    // 던졌던 물음표 종이가 돌아와 펼친 책 위에 내려앉는다
    if (k > 0) { const p = roKB(kb, 960, 690), x = lerp(1620, p[0], e), y = lerp(60, p[1], e) - 120 * Math.sin(k * Math.PI), bn = land > 0 ? -18 * Math.exp(-land * 7) * Math.abs(Math.cos(land * 15)) : 0;
      g += (land > 0 ? `<ellipse cx="${f1(p[0])}" cy="${f1(p[1])}" rx="${f1(330 + 30 * Math.sin(t * 3))}" ry="${f1(260 + 20 * Math.sin(t * 3))}" fill="url(#roGold)" opacity="${f1(0.5 * clamp(land / 0.5, 0, 1))}"/>` : '') + roPaperQ(x, y + bn, lerp(2.6, 1.5, e), -14 + 26 * Math.sin(k * Math.PI * 2.5) * (1 - k)) + gfRing(t, tQ - 0.25 + 1.1, p[0], p[1], 60, 420, '#FFD84A', 8, 0.5); }
    g += roChip(1420, 250, '질문은 하나', emE(t, tOne - 0.1, tOne + 0.15), { fs: 54, bg: '#FFD84A', col: '#111', rot: 3 });
    return { g, black: emE(t, c1.t1 + 0.15, c1.t1 + 0.6), plates: [{ k: 'desk', op: 1, d: 0, kb }], cam: [960, 540, 1] }; }
  if (in2) { const kl = emE(t, c2.t0 - 0.1, c2.t0 + 1.2), out = 1 - emE(t, c2.t1 + 0.35, c2.t1 + 0.75);
    const g = emFull('#000') + `<ellipse cx="960" cy="520" rx="900" ry="420" fill="url(#roGold)" opacity="${f1(0.1 * kl * out)}"/><path d="M${f1(960 - 520 * kl)} 356 H${f1(960 + 520 * kl)} M${f1(960 - 520 * kl)} 690 H${f1(960 + 520 * kl)}" stroke="#C9A04A" stroke-width="4" stroke-linecap="round" opacity="${f1(0.9 * out)}"/>`;
    return { g, cam: [960, 540, 1 + 0.02 * emE(t, c2.t0, c2.t1 + 0.5)] }; }
  // c3 · c4: 두 가지 답
  const tAgain = emAt('c3', '다시', 0.13), tFix = emAt('c3', '고쳐', 0.43), tSoc = emAt('c3', '사회', 0.59), tBack = emAt('c3', '돌려', 0.75), tQ3 = c3.t1 - 0.2, tPain = emAt('c4', '당한', 0.19), tHun = emAt('c4', '100', 0.48), tWorse = emAt('c4', '끔찍', 0.57), tRev = emAt('c4', '복수', 0.77), tQ4 = c4.t1 - 0.25, in4 = t >= c4.t0 - 0.15;
  let g = emStage(t, { bg: '#131830' });
  { // 왼쪽 카드: 금 간 사람 → 고쳐짐 → 문 너머 마을로
    const fix = emE(t, tFix - 0.1, tFix + 0.4), walk = emE(t, tSoc, tBack + 0.5), open = emE(t, tSoc - 0.2, tSoc + 0.3), fx = lerp(-150, 70, walk), hop = Math.abs(Math.sin(walk * Math.PI * 5)) * 12 * (walk < 1 ? 1 : 0);
    g += roCard(500, 430, 560, 600, '고쳐서 돌려보내기', `<svg x="-250" y="-270" width="500" height="430" viewBox="-250 -270 500 430"><rect x="-250" y="-270" width="500" height="430" fill="#1E2748"/><rect x="-250" y="90" width="500" height="70" fill="#151B33"/>` +
      `<g opacity="${f1(open)}"><path d="M70 -210 H230 V96 H70 Z" fill="#FFE9A0"/><circle cx="182" cy="-120" r="34" fill="#FFD84A"/><path d="M84 96 V-20 L120 -56 L156 -20 V96 Z M150 96 V10 L186 -22 L222 10 V96 Z" fill="#E8A87A" stroke="#141414" stroke-width="4"/></g><path d="M70 -210 H230 V96" fill="none" ${emK(8)}/><path d="M70 -210 V96" ${emK(8)}/>` +
      (open < 1 ? `<rect x="${f1(70 + 160 * open)}" y="-210" width="${f1(160 * (1 - open))}" height="306" fill="#59606E" ${emK(6)}/>` : '') +
      `<g transform="translate(${f1(fx)} ${f1(56 - hop)})">${emMini(0, 0, 1.5, { col: gfMix('#59606E', '#7FB8E8', fix), face: fix > 0.5 ? undefined : 'sad' })}` + (fix < 0.6 ? `<path d="M-6 -168 l12 28 l-16 20 l14 30" fill="none" stroke="#141414" stroke-width="6" stroke-linejoin="round" opacity="${f1(1 - fix / 0.6)}"/>` : `<g transform="translate(0 -36) scale(${f1(gfIn(t, tFix + 0.25) * 0.5)})">${emHeart(0, 0, 1, '#FF6B8A')}</g>`) + `</g></svg><rect x="-250" y="-270" width="500" height="430" rx="10" fill="none" ${emK(7)}/>`,
      { k: emE(t, c3.t0 - 0.35, c3.t0 - 0.05), rot: -2, fs: 50, sc: 0.9 }) + gfStarBurst(t, tFix + 0.2, 392, 420, { n: 8, r0: 30, r1: 200, cols: ['#FF6B8A', '#fff', '#7FB8E8'] }) + roQMark(796, 204, gfIn(t, tQ3), 0.8, 10); }
  if (in4) { // 오른쪽 카드: 저울 — 당한 고통 하나 대 백 배
    const drop = emE(t, tHun - 0.15, tHun + 0.2), tilt = 16 * easeOutBack(clamp((t - (tHun + 0.15)) / 0.5, 0, 1)) * (t > tHun + 0.15 ? 1 : 0), fire = emE(t, tWorse - 0.1, tWorse + 0.4), ar = tilt * Math.PI / 180, bw = 170, lx = -bw * Math.cos(ar), ly = -150 + bw * Math.sin(-ar), rx = bw * Math.cos(ar), ry = -150 + bw * Math.sin(ar);
    const pan = (x, y) => `<path d="M${f1(x)} ${f1(y)} L${f1(x - 60)} ${f1(y + 110)} M${f1(x)} ${f1(y)} L${f1(x + 60)} ${f1(y + 110)}" ${emK(5)}/><path d="M${f1(x - 78)} ${f1(y + 110)} H${f1(x + 78)} Q${f1(x + 60)} ${f1(y + 150)} ${f1(x)} ${f1(y + 150)} Q${f1(x - 60)} ${f1(y + 150)} ${f1(x - 78)} ${f1(y + 110)} Z" fill="#C9A04A" ${emK(6)}/>`;
    g += roCard(1420, 430, 560, 600, '', `<svg x="-250" y="-270" width="500" height="430" viewBox="-250 -270 500 430"><rect x="-250" y="-270" width="500" height="430" fill="#241A22"/>` + (fire > 0.02 ? roFire(rx, ry + 150, 0.42, t, fire) : '') +
      `<path d="M0 -150 V120" ${emK(16)}/><path d="M0 -150 V120" stroke="#C9A04A" stroke-width="8"/><path d="M-90 130 H90" ${emK(18)}/><path d="M${f1(lx)} ${f1(ly)} L${f1(rx)} ${f1(ry)}" ${emK(16)}/><path d="M${f1(lx)} ${f1(ly)} L${f1(rx)} ${f1(ry)}" stroke="#E8C86A" stroke-width="8" stroke-linecap="round"/><circle cx="0" cy="-150" r="14" fill="#E8C86A" ${emK(5)}/>` + pan(lx, ly) + pan(rx, ry) +
      `<rect x="${f1(lx - 26)}" y="${f1(ly + 58)}" width="52" height="52" rx="8" fill="#FF9A3A" ${emK(5)} opacity="${f1(emE(t, tPain - 0.15, tPain + 0.1))}"/>` +
      (drop > 0 ? Array.from({ length: 6 }, (_, i) => `<rect x="${f1(rx - 56 + (i % 2) * 58)}" y="${f1(ry + 58 - Math.floor(i / 2) * 50 - 300 * (1 - easeOut(clamp(drop * 1.4 - i * 0.06, 0, 1))))}" width="54" height="48" rx="8" fill="#E5484D" ${emK(5)}/>`).join('') : '') + `<text x="${f1(lx)}" y="${f1(ly + 194)}" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="32" fill="#FFD9A8" opacity="${f1(emE(t, tPain - 0.1, tPain + 0.15))}">당한 고통</text></svg><rect x="-250" y="-270" width="500" height="430" rx="10" fill="none" ${emK(7)}/>`, { k: emE(t, c4.t0 - 0.2, c4.t0 + 0.1), rot: 2, bg: '#FFF1E6', sc: 0.9 });
    g += emWord(t, tHun - 0.05, 1546, 268, '× 100', { size: 88, col: '#FF5A4A', hold: 5, rot: 6 }) + roStamp(1420, 664, 1.15, '복수', emE(t, tRev - 0.05, tRev + 0.3), '#E5484D', -6) + roQMark(1716, 204, gfIn(t, tQ4), 0.8, 10); }
  const lk = -emE(t, c3.t0, c3.t0 + 0.4) + 2 * emE(t, c4.t0 - 0.1, c4.t0 + 0.3) - emE(t, tQ4, tQ4 + 0.3);
  g += emOf(t, 960, 920, 0.72, emZ, { seed: 17, look: [lk * 0.9, -0.3], turn: lk * 0.4, ex: emEx('z진지') });
  return { g, black: 1 - emE(t, c3.t0 - 0.5, c3.t0 - 0.15), cam: emShots(t, [[c3.t0 - 1, 760, 582, 1.12], [c4.t0 - 0.2, 1070, 582, 1.12, 'move', 0.6], [tQ4 - 0.2, 960, 540, 1.0, 'move', 0.6]]) }; };

// c5 · c6 — 정의 = 복수라면: 최고의 발명품 / 정의 = 마지막 선이라면: 버튼 위에서 멈춘 손
function roEq(t, x, y, right, col, k) { if (k <= 0.01) return ''; const w = gfTextW(right, 58) + 300;
  return `<g transform="translate(${x} ${f1(y - 30 * (1 - k))})" opacity="${f1(k)}"><rect x="0" y="-56" width="${f1(w)}" height="112" rx="22" fill="#0A0D18" fill-opacity=".86" stroke="#3A4670" stroke-width="4"/><text x="34" y="20" font-family="${FONT}" font-weight="900" font-size="58" fill="#fff">정의</text><path d="M168 -12 H216 M168 12 H216" stroke="#FFD84A" stroke-width="9" stroke-linecap="round"/><text x="246" y="20" font-family="${FONT}" font-weight="900" font-size="58" fill="${col}">${esc(right)}</text></g>`; }
const roLine = (y, k, lab = 1) => k <= 0.01 ? '' : `<path d="M${f1(960 - 860 * k)} ${f1(y)} H${f1(960 + 860 * k)}" stroke="#7FF0FF" stroke-width="26" stroke-linecap="round" opacity=".28" filter="url(#roSoft)"/><path d="M${f1(960 - 860 * k)} ${f1(y)} H${f1(960 + 860 * k)}" stroke="#fff" stroke-width="7" stroke-linecap="round"/>` +
  (lab && k > 0.9 ? `<text x="150" y="${f1(y - 26)}" font-family="${FONT}" font-weight="900" font-size="46" fill="#fff" stroke="#000" stroke-width="8" paint-order="stroke">마지막 선</text>` : '');
EM.robutton = (t, lt, a) => { const s0 = emS0('robutton'), c5 = emL1('c5'), c6 = emL1('c6'), tJ = emAt('c5', '정의', 0.04), tRev = emAt('c5', '복수', 0.26), tTen = emAt('c5', '10분', 0.35), tBest = emAt('c5', '최고', 0.72), tInv = emAt('c5', '발명', 0.86);
  const tBut = c6.t0, tLast = emAt('c6', '마지막', 0.27), tLn = emAt('c6', '선을', 0.32), tWe = emAt('c6', '우리는', 0.57), tHand = emAt('c6', '손을', 0.77), tStop = emAt('c6', '멈출', 0.84), in6 = t >= c6.t0 - 0.15;
  const xf = emE(t, tWe - 0.1, tWe + 0.8), kLn = emE(t, tLn - 0.05, tLn + 0.6), ly = lerp(812, 596, easeInOut(xf)), trem = roTri(t, tHand, tHand + 0.1, tStop + 0.5), jx = Math.sin(t * 61) * 3 * trem, jy = Math.cos(t * 47) * 2.5 * trem;
  const kbB = [960, 540, 1.02 + 0.06 * emE(t, s0, c6.t1)], kbH = [960 + jx, 520 + jy, 1.0 + 0.05 * emE(t, tWe, c6.t1 + 1)];
  let g = (xf > 0.01 ? `<ellipse cx="1930" cy="-20" rx="620" ry="340" fill="url(#roDarkR)" opacity="${f1(xf)}"/>` : '') + roVig(0.5);
  // 리본: 최고의 발명품 → '하지만'에서 떨어진다
  { const k = gfIn(t, tBest - 0.05), fall = in6 ? easeIn(clamp((t - (tBut + 0.05)) / 0.9, 0, 1)) : 0; if (k > 0.02 && fall < 1) g += emG(`translate(${f1(1490 + 60 * fall)} ${f1(420 + 900 * fall)}) rotate(${f1(-8 + 70 * fall)}) scale(${f1(k * 100) / 100})`,
      `<path d="M-50 90 L-84 270 L-30 232 L0 280 L10 100 Z M50 90 L84 270 L30 232 L0 280 L-10 100 Z" fill="#E5484D" ${emK(6)}/>` + Array.from({ length: 16 }, (_, i) => `<circle cx="${f1(150 * Math.cos(i * Math.PI / 8))}" cy="${f1(150 * Math.sin(i * Math.PI / 8))}" r="34" fill="#FFD84A" ${emK(5)}/>`).join('') +
      `<circle r="150" fill="#FFD84A"/><circle r="126" fill="#FFF3C8" ${emK(6)}/><text x="0" y="-12" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="54" fill="#8A5A00">최고의</text><text x="0" y="52" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="54" fill="#8A5A00">발명품</text>`, 1 - fall * fall) +
      (fall <= 0 ? gfStarBurst(t, tBest, 1490, 420, { n: 12, r0: 120, r1: 420, d: 0.7, cols: ['#FFD84A', '#fff', '#FF6B5A'] }) + gfTwinkle(t, 1300, 250, 26, 1, '#FFE98A') + gfTwinkle(t, 1700, 300, 22, 2, '#FFE98A') + gfTwinkle(t, 1690, 620, 24, 3, '#FFE98A') : ''); }
  // 등식: 정의 = 복수 → 정의 = 마지막 선
  const swap = emE(t, tLast - 0.15, tLast + 0.1);
  g += swap < 1 ? roEq(t, 70, 170, t > tRev - 0.08 ? '복수' : '?', t > tRev - 0.08 ? '#FF6B5A' : '#FFD84A', emE(t, tJ - 0.1, tJ + 0.2) * (1 - swap)) + (in6 && t > tBut + 0.1 ? `<path d="M300 170 H${f1(300 + 150 * emE(t, tBut + 0.1, tBut + 0.5))}" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity="${f1(1 - swap)}"/>` : '') : '';
  g += roEq(t, 70, 170, '마지막 선', '#7FF0FF', swap) + roLine(ly, kLn, xf > 0.95 || xf < 0.05 ? 1 : 0);
  // 이중 시계: 10분 만에 1,000년 → 멈춘 손이 나오면 꺼진다(엔딩에서 00:00으로 다시 켜진다)
  const kH = emE(t, tTen - 0.2, tTen + 0.2) * (1 - xf);
  return { g, over: roHUD(t, { k: kH, real: 600, felt: 1000 }) + gfRing(t, tTen + 0.1, 1670, 127, 60, 300, '#FF6B5A', 8, 0.45),
    plates: [{ k: 'button', op: 1 - xf, d: 0, kb: kbB }, { k: 'hand', op: xf, d: 0, kb: kbH }], cam: [960, 540, 1] }; };

// x1 ~ x6 — 당신이 판사석에: 눈앞의 흉악범, 책상 위의 버튼 → 누르시겠습니까 / 누르지 않으시겠습니까 → 빈칸 → 제로의 무표정
const roDevice = (x, y, s, k, glow, t) => k <= 0.01 ? '' : emG(`translate(${f1(x)} ${f1(y)}) scale(${f1(easeOutBack(clamp(k, 0, 1)) * s * 1000) / 1000})`,
  (glow > 0.02 ? `<ellipse cx="0" cy="-90" rx="330" ry="250" fill="url(#roRed)" opacity="${f1(0.55 * glow * (0.8 + 0.2 * Math.sin(t * 5)))}"/>` : '') + `<ellipse cx="0" cy="74" rx="270" ry="26" fill="#000" opacity=".4"/><rect x="-240" y="-36" width="480" height="110" rx="16" fill="#4A5262" ${emK(8)}/><path d="M-240 -36 Q0 -84 240 -36 Q0 4 -240 -36 Z" fill="#6E7888" ${emK(8)}/>` +
  `<ellipse cx="0" cy="-44" rx="128" ry="22" fill="#141414"/><path d="M-104 -48 Q-104 -170 0 -170 Q104 -170 104 -48 Q0 -22 -104 -48 Z" fill="${gfMix('#B8302A', '#FF3B2F', glow)}" ${emK(8)}/><ellipse cx="-40" cy="-124" rx="34" ry="13" fill="#fff" opacity=".45" transform="rotate(-24 -40 -124)"/>` +
  `<rect x="-216" y="-2" width="432" height="60" rx="10" fill="#0A0D18" ${emK(5)}/><text x="0" y="40" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="34" fill="#fff"><tspan fill="#AFC0E0">현실</tspan> 10분 <tspan fill="#5A6A9A">·</tspan> <tspan fill="#FFB8A0">체감</tspan> <tspan fill="#FFD84A">1,000년</tspan></text>`);
// 판사석 시점 판(14)의 방청석 자리: [x, 발 y, 크기] — 왼쪽 네 줄, 오른쪽 세 줄(판사 머리 x 1420~ 은 비운다)
const RO_PEWS = [[320, 432, 0.4], [410, 432, 0.4], [500, 432, 0.4], [590, 432, 0.4], [680, 432, 0.4], [1235, 432, 0.4], [1322, 432, 0.4],
  [432, 378, 0.34], [510, 378, 0.34], [590, 378, 0.34], [668, 378, 0.34], [744, 378, 0.34], [1190, 368, 0.34], [1265, 368, 0.34], [1340, 368, 0.34],
  [502, 338, 0.29], [570, 338, 0.29], [640, 338, 0.29], [708, 338, 0.29], [774, 338, 0.29], [1150, 322, 0.29], [1215, 322, 0.29], [1280, 322, 0.29], [1345, 322, 0.29],
  [586, 298, 0.25], [646, 298, 0.25], [706, 298, 0.25], [764, 298, 0.25], [816, 298, 0.25]];
EM.rojudge = (t, lt, a) => { const s0 = emS0('rojudge'), x1 = emL1('x1'), x2 = emL1('x2'), x3 = emL1('x3'), x4 = emL1('x4'), x5 = emL1('x5'), x6 = emL1('x6');
  if (t < x2.t0 - 0.15) { // x1: 빈 판사석으로 다가간다 — '당신' 딱지가 의자로 올라가 앉는다
    const tYou = emAt('x1', '당신', 0.21), tSeat = emAt('x1', '판사', 0.45), tSit = emAt('x1', '앉아', 0.64), z = lerp(1.0, 1.55, emE(t, s0, x1.t1 + 0.4)), kb = roFit(960, lerp(520, 420, emE(t, s0, x1.t1 + 0.4)), z);
    const mv = emE(t, tSeat - 0.1, tSit + 0.1), p0 = roKB(kb, 960, 760), p1 = roKB(kb, 960, 300), cx = lerp(p0[0], p1[0], mv), cy = lerp(p0[1], p1[1], mv) - 60 * Math.sin(mv * Math.PI), sit = emE(t, tSit, tSit + 0.4), ps = roKB(kb, 960, 372);
    let g = roVig(0.6);
    if (sit > 0.02) g += `<g transform="translate(${f1(ps[0])} ${f1(ps[1])}) scale(${f1(z)})" opacity="${f1(sit * (0.75 + 0.25 * Math.sin(t * 6)))}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="9 8" stroke-linecap="round"><circle cy="-34" r="30"/><path d="M-44 40 Q-46 2 0 0 Q46 2 44 40"/></g>`;
    g += roChip(cx, cy, '당신', gfIn(t, tYou - 0.05), { fs: 52, bg: '#FFD84A', col: '#111' });
    return { g, over: '', plates: [{ k: 'court', op: 1, d: 0, kb }], cam: [960, 540, 1] }; }
  if (t < x3.t0 - 0.15) { // x2: 판사석에서 본 법정 — 빛 속에 선 흉악범, 책상 위의 버튼
    const tCr = emAt('x2', '흉악범', 0.26), tDesk = emAt('x2', '책상', 0.36), tRe = emAt('x2', '현실', 0.51), tFe = emAt('x2', '체감', 0.64), tBt = emAt('x2', '버튼', 0.78), dn = emE(t, tDesk - 0.3, tDesk + 0.6), kb = roFit(lerp(960, 900, dn), lerp(500, 640, dn), lerp(1.05, 1.2, dn) + 0.03 * emE(t, tBt, x2.t1 + 0.5));
    const kC = emE(t, tCr - 0.3, tCr + 0.1), pc = roKB(kb, 960, 566), pd = roKB(kb, 800, 838), kD = emE(t, tRe - 0.25, tRe + 0.05), glow = emE(t, tBt - 0.1, tBt + 0.4);
    let g = '';
    // 방청석의 잿빛 사람들: 훅의 거울 속 '수십 명'이 여기 앉아 있다(판 좌표, 앞줄부터 차례로)
    { const tVic = emAt('x2', '수십', 0.06); for (let i = RO_PEWS.length - 1; i >= 0; i--) { const [px, py, ms] = RO_PEWS[i], k = clamp((t - (tVic - 0.15 + i * 0.035)) / 0.22, 0, 1); if (k <= 0) continue; const p = roKB(kb, px, py);
        g += `<g transform="translate(${f1(p[0])} ${f1(p[1])}) scale(${f1(easeOutBack(k) * kb[2] * 100) / 100})" opacity=".92">${emMini(0, 0, ms * 1.25, { col: '#59606E', face: 'sad' })}</g>`; } }
    if (kC > 0.01) g += `<g opacity="${f1(kC)}">` + roCrim(t, pc[0], pc[1], 0.4 * kb[2], { tilt: 3 }) + `</g>` + roTag(pc[0] + 150 * kb[2], pc[1] - 230 * kb[2], '흉악범', emE(t, tCr + 0.05, tCr + 0.25), 4, 30 * kb[2]);
    g += roDevice(pd[0], pd[1], 0.86 * kb[2], kD, glow, t) + gfStarBurst(t, tRe - 0.05, pd[0], pd[1] - 60, { n: 9, r0: 60, r1: 300, d: 0.5, cols: ['#fff', '#7FF0FF'] });
    return { g: g + roVig(0.55), plates: [{ k: 'courtpov', op: 1, d: 0, kb }], black: 1 - emE(t, x2.t0 - 0.15, x2.t0 + 0.2), cam: [960, 540, 1] }; }
  if (t < x5.t0 - 0.15) { // x3 · x4: 버튼 위에서 멈춘 손. '누르지 않으시겠습니까'에서 마지막 선이 다시 켜진다
    const tPress = emAt('x3', '누르', 0.63), tNot = emAt('x4', '누르지', 0.49), trem = 0.5 + 0.5 * roTri(t, tPress - 0.2, tPress + 0.3, tPress + 1.2), calm = emE(t, tNot - 0.1, tNot + 0.5), jx = Math.sin(t * 61) * 3.2 * trem * (1 - 0.8 * calm), jy = Math.cos(t * 47) * 2.6 * trem * (1 - 0.8 * calm);
    const kb = [960 + jx, 540 + jy, 1.0 + 0.04 * emE(t, x3.t0, x4.t1 + 0.4)], pulse = 0.5 + 0.5 * Math.sin(t * lerp(7, 3, calm));
    let g = `<ellipse cx="1930" cy="-20" rx="620" ry="340" fill="url(#roDarkR)"/><ellipse cx="945" cy="760" rx="520" ry="330" fill="url(#roRed)" opacity="${f1(0.28 * pulse * (1 - 0.6 * calm))}"/>` + roLine(600, emE(t, tNot - 0.05, tNot + 0.6), 1) + roVig(0.55);
    return { g, over: roHUD(t, { real: 0, felt: 0 }), plates: [{ k: 'hand', op: 1, d: 0, kb }], black: 1 - emE(t, x3.t0 - 0.15, x3.t0 + 0.2), cam: [960, 540, 1] }; }
  if (t < x6.t0 - 0.15) { // x5: 선택 두 장 + 이유 빈칸
    const tCh = emAt('x5', '선택', 0.17), tWhy = emAt('x5', '이유', 0.38), tCm = emAt('x5', '댓글', 0.54), box = `<rect x="-200" y="-36" width="72" height="72" rx="14" fill="#fff" ${emK(7)}/>`;
    let g = emStage(t, { bg: '#10152A' });
    g += roCard(540, 400, 600, 300, '', `<g transform="translate(-40 0)">${box}</g><text x="-130" y="24" font-family="${FONT}" font-weight="900" font-size="72" fill="#E5484D">누른다</text>`, { k: emE(t, tCh - 0.25, tCh), rot: -2 });
    g += roCard(1340, 400, 700, 300, '', `<g transform="translate(-90 0)">${box}</g><text x="-180" y="24" font-family="${FONT}" font-weight="900" font-size="72" fill="#3A7BE0">누르지 않는다</text>`, { k: emE(t, tCh - 0.1, tCh + 0.15), rot: 2 });
    { const k = emE(t, tWhy - 0.15, tWhy + 0.1); if (k > 0.01) g += `<g opacity="${f1(k)}" transform="translate(0 ${f1(30 * (1 - k))})"><text x="420" y="760" font-family="${FONT}" font-weight="900" font-size="72" fill="#fff">이유:</text><path d="M640 772 H1420" stroke="#fff" stroke-width="8" stroke-linecap="round"/>` + (Math.sin(t * 7) > 0 ? `<rect x="656" y="700" width="8" height="64" fill="#FFD84A"/>` : '') + `</g>`; }
    { const k = gfIn(t, tCm - 0.1); if (k > 0.02) g += emG(`translate(1540 720) scale(${f1(k * 100) / 100})`, `<path d="M-86 -62 H86 Q110 -62 110 -38 V26 Q110 50 86 50 H-10 L-56 92 L-48 50 H-86 Q-110 50 -110 26 V-38 Q-110 -62 -86 -62 Z" fill="#fff" ${emK(7)}/><circle cx="-44" cy="-6" r="11" fill="#1E2A4A"/><circle cx="0" cy="-6" r="11" fill="#1E2A4A"/><circle cx="44" cy="-6" r="11" fill="#1E2A4A"/>`); }
    return { g, black: 1 - emE(t, x5.t0 - 0.15, x5.t0 + 0.15), cam: emShots(t, [[x5.t0 - 1, 960, 540, 1.0]]) }; }
  // x6: 제로의 무표정(붉은 빛이 아래에서) — 이중 시계는 00:00 / 0년에 멈춰 있다
  const u = t - (x6.t0 - 0.15), pulse = 0.6 + 0.4 * Math.sin(t * 2.4);
  const g = emFull('#06080F') + `<ellipse cx="960" cy="1180" rx="1100" ry="560" fill="url(#roRed)" opacity="${f1(0.55 * pulse)}"/>` + emZ({ t, seed: 6, x: 960, y: 1866, s: 3.4, still: true, look: [0, 0], ex: emEx('z무표정'), noBlink: true }) +
    `<ellipse cx="960" cy="1100" rx="900" ry="360" fill="url(#roRed)" opacity="${f1(0.3 * pulse)}"/>` + roVig(0.9);
  return { g, over: roHUD(t, { real: 0, felt: 0 }), black: 1 - emE(u, 0, 0.5), cam: [960, 540, 1 + 0.04 * clamp(u / 4.5, 0, 1)] }; };
