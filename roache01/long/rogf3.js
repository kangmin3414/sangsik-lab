/* 형벌편 — 심화(d1i ~ d15): 함정 01 · 02 · 03. rogf.js · rogf2.js 다음에 읽는다.
   장마다 같은 차례: 함정 카드가 가운데서 뒤집힘(말 없는 줄) → 왼쪽 위 목차로 날아감 → 장면.
   이중 시계는 훅과 같은 비율(1분 = 100년)로만 움직인다. */
const roBust = (cx, cy, w, h, inner) => `<svg x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" viewBox="${cx - w / 2} ${cy - h / 2} ${w} ${h}">${inner}</svg>`;
const RO_TEETH = `<path d="M-145 176 L-116 120 L-87 176 L-58 120 L-29 176 L0 120 L29 176 L58 120 L87 176 L116 120 L145 176 V184 Q145 200 121 200 H-121 Q-145 200 -145 184 Z" fill="#C9CED8" ${emK(5)}/>`;
const RO_TOPIC = [
  // 01 같은 사람일까: 반쪽은 그늘진 얼굴, 반쪽은 텅 빈 얼굴
  `<circle r="88" fill="#fff" ${emK(8)}/><path d="M0 -88 A88 88 0 0 0 0 88 Z" fill="#12161F"/><ellipse cx="-36" cy="-8" rx="15" ry="6" fill="#FFF3C8"/><circle cx="38" cy="-8" r="21" fill="#fff" ${emK(6)}/><circle cx="38" cy="-8" r="4.5" fill="#141414"/><path d="M0 -98 l11 36 l-17 26 l15 30 l-13 30 l9 30" fill="none" stroke="#E5484D" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>`,
  // 02 괴물 그림자: 뿔 달린 머리
  `<path d="M-74 44 Q-86 -48 -22 -70 L-64 -134 Q-10 -112 0 -78 Q10 -112 64 -134 L22 -70 Q86 -48 74 44 Q0 84 -74 44 Z" fill="#070A12" stroke="#E5484D" stroke-width="7" stroke-linejoin="round"/><ellipse cx="-28" cy="-6" rx="13" ry="7" fill="#E5484D"/><ellipse cx="28" cy="-6" rx="13" ry="7" fill="#E5484D"/>`,
  // 03 되돌릴 수 없음: 되감기 화살표에 X
  `<path d="M-62 34 A72 72 0 1 1 22 88" fill="none" stroke="#C9CED8" stroke-width="20" stroke-linecap="round"/><path d="M-100 -6 L-62 38 L-18 2" fill="none" stroke="#C9CED8" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="M-46 -52 L66 60 M66 -52 L-46 60" stroke="#141414" stroke-width="34" stroke-linecap="round"/><path d="M-46 -52 L66 60 M66 -52 L-46 60" stroke="#E5484D" stroke-width="20" stroke-linecap="round"/>`];
const roTrapFace = (i, topic) => `<rect x="-135" y="-190" width="290" height="400" rx="24" fill="#000" opacity=".35"/><rect x="-145" y="-200" width="290" height="400" rx="24" fill="#161A26" ${emK(8)}/><text x="-104" y="-136" font-family="${emSerif}" font-weight="700" font-size="54" fill="#8FA0D8">${i + 1}</text>` +
  (topic ? `<g transform="translate(0 -4) scale(0.92)">${RO_TOPIC[i]}</g>` : `<text x="0" y="40" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="190" fill="#E5484D" stroke="#000" stroke-width="10" paint-order="stroke">?</text>`) + RO_TEETH;
// 함정 카드: 가운데서 '?' → 그림으로 뒤집히고, 왼쪽 위 목차 자리로 줄어들며 날아간다(over 층). 돌려주는 값 { svg, on(화면을 덮는 정도) }
function roTrapIntro(t, i) { const l = emL1(['d1i', 'd6i', 'd11i'][i]), u = t - (l.t0 - 0.15), d = l.t1 - l.t0 + 0.15; if (u < 0 || u > d + 0.45) return { svg: '', on: 0 };
  const k = clamp(u / 0.22, 0, 1), flip = clamp((u - 0.42) / 0.3, 0, 1), fly = easeInOut(clamp((u - (d - 0.2)) / 0.5, 0, 1)), fx = Math.max(0.04, Math.abs(1 - 2 * flip)), sc = easeOutBack(k) * lerp(1.5, 0.19, fly), x = lerp(960, 165, fly), y = lerp(506, 73, fly);
  const svg = emFull('#070A14', 0.96 * (1 - fly)) + (fly < 0.9 ? `<ellipse cx="960" cy="506" rx="460" ry="500" fill="url(#roRed)" opacity="${f1(0.4 * k * (1 - fly))}"/>` : '') +
    `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(-3 * (1 - fly))}) scale(${f1(sc * fx * 1000) / 1000} ${f1(sc * 1000) / 1000})" opacity="${f1(1 - fly * fly * 0.95)}">${roTrapFace(i, flip >= 0.5)}</g>` + gfStarBurst(t, l.t0 - 0.15 + 0.6, 960, 506, { n: 12, r0: 220, r1: 640, d: 0.55, cols: ['#E5484D', '#fff'] });
  return { svg, on: 1 - fly }; }
// 조각나 흩어짐: (cx, cy) 둘레 w × h 안의 세모 조각 n개가 t0부터 바깥으로 튀고 가라앉으며 사라진다
function roShards(t, t0, cx, cy, w, h, col, n = 26, o = {}) { const u = t - t0, dur = o.dur || 1.5; if (u < 0 || u > dur) return ''; let g = '';
  for (let i = 0; i < n; i++) { const a = stR(i, 11) * Math.PI * 2, r = 0.25 + 0.75 * stR(i, 12), x0 = cx + (stR(i, 13) - 0.5) * w, y0 = cy + (stR(i, 14) - 0.5) * h, v = (o.v || 260) * (0.4 + stR(i, 15)), x = x0 + Math.cos(a) * v * u * r, y = y0 + Math.sin(a) * v * u * r * 0.7 + (o.g == null ? 420 : o.g) * u * u, sz = (o.size || 26) * (0.5 + stR(i, 16));
    g += `<path transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(u * 300 * (stR(i, 17) - 0.5) + i * 50)})" d="M${f1(-sz)} ${f1(sz * 0.6)} L0 ${f1(-sz)} L${f1(sz * 0.8)} ${f1(sz * 0.7)} Z" fill="${col}" opacity="${f1((o.op || 0.9) * (1 - u / dur))}"/>`; }
  return g; }
// 흉악범 얼굴 카드(키 재는 줄 무늬 앞, 수갑 찬 가슴까지)
function roMugCard(t, cx, cy, k, o = {}) { if (k <= 0.01) return ''; const w = 500, h = 560, sc = easeOutBack(clamp(k, 0, 1));
  const lines = Array.from({ length: 8 }, (_, i) => `<path d="M${cx - w / 2} ${cy - h / 2 + 46 + i * 68} H${cx + w / 2}" stroke="#AEB8C8" stroke-width="${i % 2 ? 3 : 6}"/>`).join('');
  const fig = roCrimC(Object.assign({ t, seed: 41, x: cx, y: cy + 424, s: 1.12, look: [0, 0.05], ex: emEx('ro흉악'), headFx: RO_SHADE, pose: A2.pose({ hL: [164, 384], hR: [236, 384] }), holdL: { svg: RO_CUFF, rot: 0 } }, o.fig || {}));
  return `<g transform="translate(${cx} ${cy}) rotate(${o.rot || 0}) scale(${f1(sc * 1000) / 1000}) translate(${-cx} ${-cy})"><rect x="${cx - w / 2 + 10}" y="${cy - h / 2 + 12}" width="${w}" height="${h}" rx="26" fill="#000" opacity=".3"/><rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="26" fill="${o.bg || '#D5DBE6'}"/>` +
    roBust(cx, cy, w - 12, h - 12, lines + fig) + `<rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="26" fill="none" ${emK(8)}/>` + roChip(cx, cy - h / 2 + 4, o.label || '', 1, { fs: 44, bg: o.lbg || '#FFF8EA' }) + (o.tag ? o.tag : '') + `</g>`; }
const roTag = (x, y, txt, k, rot = -4, fs = 44) => k <= 0.01 ? '' : `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(easeOutBack(clamp(k, 0, 1)) * 100) / 100})"><rect x="${f1(-gfTextW(txt, fs) / 2 - 26)}" y="${-fs * 0.82}" width="${f1(gfTextW(txt, fs) + 52)}" height="${fs * 1.55}" rx="12" fill="#E5484D" ${emK(6)}/><text x="0" y="${fs * 0.3}" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="${fs}" fill="#fff">${esc(txt)}</text></g>`;
// 머릿속 독방(판 좌표)의 웅크린 사람 + 창 빛
const roCellFig = (t, o = {}) => `<path d="M868 342 L560 1010 H1360 L1052 342 Z" fill="#CFE0FF" opacity="${f1(o.beam == null ? 0.07 : o.beam)}"/><ellipse cx="962" cy="930" rx="150" ry="20" fill="#000" opacity="${f1(0.5 * (o.op == null ? 1 : o.op))}"/>` + roCurl(960 + (o.dx || 0), 932, 0.6, { fill: o.fill || '#080C18', rim: true, op: o.op == null ? 1 : o.op, rot: o.rot || 0 });

/* =================== 함정 01 — 그 사람은 아직도 '그 흉악범'일까 =================== */
EM.roq1 = (t, lt, a) => { const s0 = emS0('roq1'), d1 = emL1('d1'), d2 = emL1('d2'), d3 = emL1('d3'), inB = t >= d2.t0 - 0.15, inC = t >= d3.t0 - 0.15, intro = roTrapIntro(t, 0);
  if (!inB) { // A. 지금의 그 사람 = 10분 전의 흉악범 ?
    const tEq = emAt('d1', '과연', 0.47), tThen = emAt('d1', '아직', 0.62), tQ = emAt('d1', '흉악범', 0.84) + 0.55, kL = emE(t, d1.t0 + 0.3, d1.t0 + 0.6), kR = emE(t, tThen - 0.25, tThen + 0.05), kQ = gfIn(t, tQ), wob = Math.sin((t - tQ) * 16) * 3 * Math.exp(-Math.max(0, t - tQ) * 3) * (t > tQ ? 1 : 0);
    let g = emStage(t, { bg: '#131830' });
    g += roMugCard(t, 500, 552, kL, { label: '지금', rot: -2 + wob, bg: '#E6EAF0', fig: { ex: emEx('ro공허'), headFx: null, shiver: true, noBlink: true, look: [0, 0] } });
    g += roMugCard(t, 1420, 552, kR, { label: '10분 전', rot: 2 - wob, tag: roTag(1420, 812, '흉악범', kR, -3) });
    { const kE = gfIn(t, tEq - 0.05); if (kE > 0.02) g += emG(`translate(960 492) scale(${f1(kE * 100) / 100})`, `<path d="M-56 -26 H56 M-56 26 H56" stroke="#141414" stroke-width="34" stroke-linecap="round"/><path d="M-56 -26 H56 M-56 26 H56" stroke="#FFD84A" stroke-width="20" stroke-linecap="round"/>`); }
    if (kQ > 0.02) g += emG(`translate(960 338) rotate(${f1(8 + wob * 2)}) scale(${f1(kQ * 100) / 100})`, `<text x="0" y="50" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="170" fill="#FFD84A" stroke="#141414" stroke-width="18" stroke-linejoin="round" paint-order="stroke">?</text>`);
    const lk = -emE(t, d1.t0 + 0.3, d1.t0 + 0.7) + 2 * emE(t, tThen - 0.2, tThen + 0.2) - emE(t, tQ, tQ + 0.3);
    g += emOf(t, 960, 918, 0.62, emZ, { seed: 14, look: [lk * 0.9, -0.5], turn: lk * 0.4, ex: emEx(t > tQ ? 'z의심' : 'z멍') });
    return { g, over: (intro.on < 0.4 ? roHUD(t, { k: 1 - intro.on / 0.4, real: 600, felt: 1000 }) : '') + intro.svg, cam: emShots(t, [[s0 - 1, 960, 540, 1.0]]) }; }
  // B · C. 독방에서 1년 → 10년도 아니고 1,000년
  const tS = emAt('d2', '소리', 0.14), t1y = emAt('d2', '1년', 0.41), tJ = emAt('d2', '정신', 0.69), tBr = emAt('d2', '무너', 0.83), t10 = emAt('d3', '10년', 0.12), tNo = emAt('d3', '아니고', 0.47), t1000 = emAt('d3', '1000', 0.54), tHit = t1000 + 0.55;
  let yrs = 1, strike = 0; if (inC) { if (t < t1000 - 0.08) { yrs = t >= t10 - 0.08 ? 10 : 1; strike = emE(t, tNo - 0.05, tNo + 0.15); } else yrs = lerp(10, 1000, easeIn(clamp((t - (t1000 - 0.08)) / 0.63, 0, 1))); }
  const full = inC && t >= tHit, mind = lerp(1, 0.12, emE(t, d2.t0 + 0.4, tBr + 0.1)), kCr = emE(t, tBr, tBr + 0.2), kN = emE(t, t1y - 0.2, t1y + 0.05);
  let g = roCellFig(t, { beam: full ? 0.14 : 0.07, dx: full ? 0 : Math.sin(t * 37) * 0.8 * (1 - mind), rot: full ? -3 : -1.5 * (1 - mind) }) + roTally(inC ? 0.07 + 0.93 * easeIn(clamp((t - (t1000 - 0.08)) / 0.7, 0, 1)) : 0.07 * emE(t, t1y, tBr), 2);
  // 아무 소리도 안 들리는: 소리 꺼짐 표시(뒤벽 왼쪽)
  { const k = gfIn(t, tS - 0.1); if (k > 0.02) g += emG(`translate(640 300) scale(${f1(k * 1.15 * 100) / 100})`, `<circle cx="24" cy="0" r="104" fill="#0A0E1A" opacity=".92"/><circle cx="24" cy="0" r="104" fill="none" stroke="#3A4670" stroke-width="5"/><path d="M-46 -18 H-18 L18 -48 V48 L-18 18 H-46 Z" fill="#C9D6F0" ${emK(6)}/><path d="M44 -30 L96 30 M96 -30 L44 30" stroke="#141414" stroke-width="20" stroke-linecap="round"/><path d="M44 -30 L96 30 M96 -30 L44 30" stroke="#E5484D" stroke-width="11" stroke-linecap="round"/>`, 0.92); }
  // 머리 위의 '정신' 게이지: 줄어들다 금이 가고(1년), 1,000년에서 산산조각
  { const gx = 800, gy = 622, gw = 320, col = mind > 0.5 ? gfMix('#FFD84A', '#5ACB8A', (mind - 0.5) * 2) : gfMix('#E5484D', '#FFD84A', mind * 2), kG = emE(t, d2.t0 + 0.1, d2.t0 + 0.4);
    if (!full) g += `<g opacity="${f1(kG)}" transform="translate(${f1((kCr > 0 && kCr < 1) || (inC && t > t1000) ? Math.sin(t * 90) * 4 : 0)} 0)"><text x="${gx - 18}" y="${gy + 27}" text-anchor="end" font-family="${FONT}" font-weight="900" font-size="40" fill="#fff" stroke="#000" stroke-width="7" paint-order="stroke">정신</text><rect x="${gx - 6}" y="${gy - 6}" width="${gw + 12}" height="48" rx="24" fill="#0B1020" ${emK(6)}/><rect x="${gx}" y="${gy}" width="${f1(gw * mind)}" height="36" rx="18" fill="${col}"/>` +
      (kCr > 0 ? `<path d="M${gx + 70} ${gy - 8} l14 18 l-16 12 l12 22 M${gx + 190} ${gy - 8} l-12 20 l16 10 l-10 24 M${gx + 270} ${gy - 6} l10 16 l-12 14 l8 20" fill="none" stroke="#E8EEF6" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="${f1(160 * kCr)} 200"/>` : '') + `</g>`;
    else g += roShards(t, tHit, gx + gw / 2, gy + 18, gw, 40, '#C9D6F0', 16, { v: 200, g: 620, size: 22, dur: 1.3 }) + roShards(t, tHit, gx + 40, gy + 18, 80, 36, '#E5484D', 5, { v: 160, g: 620, size: 16, dur: 1.2 }); }
  const hot = clamp((yrs - 600) / 400, 0, 1), jx = inC && t > t1000 && !full ? Math.sin(t * 53) * 3 : 0, bump = full ? 1 + 0.12 * Math.exp(-(t - tHit) * 5) : 1;
  const big = kN > 0.01 ? `<g transform="translate(${f1(960 + jx)} 172) scale(${f1(bump * 100) / 100})" opacity="${f1(kN)}"><ellipse cx="0" cy="-44" rx="${f1(300 + 130 * hot)}" ry="112" fill="url(#roDarkR)" opacity=".82"/><text x="0" y="0" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="${f1(124 + 24 * hot)}" fill="${gfMix('#FFD84A', '#FF5A4A', hot)}" stroke="#000" stroke-width="12" paint-order="stroke">${roYears(yrs)}년</text>` +
    (strike > 0 ? `<path d="M-170 -44 H${f1(-170 + 340 * strike)}" stroke="#E5484D" stroke-width="16" stroke-linecap="round"/>` : '') + `</g>` : '';
  const sk = roTri(t, tHit, tHit + 0.04, tHit + 0.4), c = roFit(960, 566, lerp(1.12, 1.0, emE(t, d3.t0 - 0.15, d3.t1)));
  return { g: g + roVig(1) + (full ? emFull('#3A0A10', 0.14) : ''), over: big + roHUD(t, { real: yrs * 0.6, felt: yrs, fast: inC && t > t1000 - 0.08 && !full }), plates: [{ k: 'cell', op: 1 }], cam: [c[0] + Math.sin(t * 88) * 9 * sk, c[1] + Math.cos(t * 71) * 7 * sk, c[2]] }; };

// d4 · d5 — 의자에서 깨어난 그: 기억 구름 셋(이름 · 이유 · 죄)이 차례로 바스러지고, 영혼(웅크린 실루엣)이 산산조각 → 빈 껍데기와 '우리가 원하던 것'
E['ro빈눈'] = { eyeL: ell(165, 190, 1.2, 1.2), eyeR: ell(235, 190, 1.2, 1.2), eyeFill: '#C9D6E2', eyeSW: 0, whites: true, bL: [142, 140, 164, 136, 186, 140], bR: [214, 140, 236, 136, 258, 140], mouth: 'M188 240 Q200 236 212 240', mouthFill: 'none' };
// 취조실 의자에 앉은 흉악범(정면): 의자 등받이 · 앉는 판은 뒤에, 다리는 짧게 접어 앞에
const roChairBack = (x, y, s) => emG(`translate(${x} ${y}) scale(${s})`, `<rect x="-150" y="-330" width="300" height="250" rx="22" fill="#6E7C8E" ${emK(8)}/><rect x="-116" y="-298" width="232" height="96" rx="12" fill="#56626F"/><path d="M-150 -90 V10 M150 -90 V10" ${emK(16)}/><rect x="-176" y="-112" width="352" height="46" rx="14" fill="#7E8C9E" ${emK(8)}/><path d="M-160 -66 V8 M160 -66 V8" ${emK(14)}/>`);
const roSit = (t, x, y, s, o = {}) => `<ellipse cx="${x}" cy="${y + 6}" rx="${190 * s}" ry="${20 * s}" fill="#000" opacity=".4"/>` + roChairBack(x, y, s) + roCrimC(Object.assign({ t, seed: 41, x, y: y + 2 * s, s, look: [0, 0], ex: emEx('ro공허'), noBlink: true,
  pose: A2.pose({ hL: [164, 398], hR: [236, 398], fL: [140, 540, 0], fR: [260, 540, 0], dy: 74 }), holdL: { svg: RO_CUFF, rot: 0 } }, o));
function roMemory(t, x, y, lab, icon, tIn, tOut, hx, hy) { const k = gfIn(t, tIn); if (k < 0.02) return ''; const gone = t >= tOut, sh = t > tOut - 0.25 && !gone ? Math.sin(t * 80) * 5 : 0;
  let g = ''; if (!gone) g += `<circle cx="${f1(lerp(hx, x, 0.3))}" cy="${f1(lerp(hy, y + 40, 0.3))}" r="${f1(9 * k)}" fill="#fff" ${emK(4)}/><circle cx="${f1(lerp(hx, x, 0.62))}" cy="${f1(lerp(hy, y + 40, 0.62))}" r="${f1(14 * k)}" fill="#fff" ${emK(4)}/>` +
    `<g transform="translate(${f1(x + sh)} ${f1(y + Math.sin(t * 1.7 + x) * 5)}) scale(${f1(k * 100) / 100})"><rect x="-112" y="-66" width="224" height="132" rx="56" fill="#fff" ${emK(6)}/><g transform="translate(-52 0)">${icon}</g><text x="34" y="17" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="46" fill="#1E2A4A">${lab}</text>` +
    (t > tOut - 0.25 ? `<path d="M-30 -66 l16 34 l-22 26 l20 32 l-12 40" fill="none" stroke="#141414" stroke-width="5" stroke-linejoin="round"/>` : '') + `</g>`;
  else g += roShards(t, tOut, x, y, 210, 120, '#F2F4F8', 18, { v: 170, g: 520, size: 24, dur: 1.2 }) + roShards(t, tOut, x, y, 160, 90, '#9AA3B5', 8, { v: 140, g: 520, size: 14, dur: 1.1 });
  return g; }
const RO_ICON_ID = `<rect x="-26" y="-20" width="52" height="40" rx="7" fill="#DDE6FF" ${emK(4)}/><circle cx="-10" cy="-3" r="8" fill="#8FA8E8"/><path d="M4 -8 h14 M4 4 h10" stroke="#5A6A9A" stroke-width="4" stroke-linecap="round"/>`;
const RO_ICON_PIN = `<path d="M0 26 Q-24 -4 -18 -18 A18 18 0 1 1 18 -18 Q24 -4 0 26 Z" fill="#FF9A3A" ${emK(4)}/><circle cx="0" cy="-14" r="7" fill="#fff"/>`;
const RO_ICON_FILE = `<path d="M-20 -26 H10 L22 -14 V26 H-20 Z" fill="#FFE9A0" ${emK(4)}/><path d="M-10 -6 H12 M-10 6 H12 M-10 16 H4" stroke="#8A6A1E" stroke-width="4" stroke-linecap="round"/>`;
EM.roq1wake = (t, lt, a) => { const s0 = emS0('roq1wake'), d4 = emL1('d4'), d5 = emL1('d5'), in5 = t >= d5.t0 - 0.15;
  const tNm = emAt('d4', '이름', 0.27) + 0.35, tWhy = emAt('d4', '왜', 0.36) + 0.7, tSin = emAt('d4', '죄를', 0.5) + 0.55, tAll = emAt('d4', '전부', 0.61), tSoul = emAt('d4', '영혼', 0.79), tSh = emAt('d4', '산산', 0.89) + 0.1, cx = 960, cy = 965, sc = 0.9, hx = cx, hy = cy - 322 * sc;
  if (!in5) { const dark = emE(t, tAll, tAll + 0.9), kS = emE(t, tSoul - 0.25, tSoul + 0.15);
    let g = emFull('#070B14', 0.2) + roBulb(0) + roSit(t, cx, cy, sc, { ex: emEx(t > tAll + 0.5 ? 'ro빈눈' : 'ro공허'), shiver: t < tAll, headDy: 8 * dark });
    g += roMemory(t, 596, 432, '이름', RO_ICON_ID, d4.t0 + 2.2, tNm, hx - 90, hy - 60) + roMemory(t, 1324, 432, '이유', RO_ICON_PIN, d4.t0 + 2.4, tWhy, hx + 90, hy - 60) + roMemory(t, 1330, 742, '죄', RO_ICON_FILE, d4.t0 + 2.6, tSin, hx + 110, hy + 60);
    g += emFull('#03050A', 0.5 * dark) + roVig(0.85 + 0.15 * dark);
    // 영혼: 가슴께에서 떠오른 푸른 웅크린 실루엣 → 산산조각
    if (kS > 0.01 && t < tSh) g += `<ellipse cx="596" cy="560" rx="${f1(190 * kS)}" ry="${f1(190 * kS)}" fill="url(#roCyan)" opacity="${f1(0.4 * kS)}"/>` + roCurl(lerp(cx - 40, 596, kS) + (t > tSh - 0.3 ? Math.sin(t * 80) * 4 : 0), lerp(cy - 300, 690, kS), 0.5 * kS, { fill: '#8FB8FF', op: 0.9 * kS }) +
      (t > tSh - 0.3 ? `<path d="M560 470 l22 50 l-30 36 l26 44 l-18 50 M640 520 l-20 40 l24 30" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" opacity=".9"/>` : '');
    g += roShards(t, tSh, 596, 580, 230, 250, '#8FB8FF', 34, { v: 300, g: 260, size: 30, dur: 1.7 }) + roShards(t, tSh, 596, 580, 180, 200, '#EAF2FF', 14, { v: 240, g: 200, size: 16, dur: 1.5 });
    return { g, plates: [{ k: 'interro', op: 1 }], over: roHUD(t, { real: 600, felt: 1000 }), cam: roShot(t, [[s0 - 1, 960, 640, 1.34], [d4.t0 + 2.0, 960, 590, 1.12, 'move', 0.7], [tAll - 0.1, 960, 660, 1.4, 'move', 0.9], [tSoul - 0.35, 820, 620, 1.2, 'move', 0.6]], 0.02) }; }
  // d5: 빈 껍데기 + '우리가 원하던 것' 카드(반성 ? · 죗값 ?)
  const tShell = emAt('d5', '빈', 0.3), tPain = emAt('d5', '고통', 0.42), tWant = emAt('d5', '우리가', 0.65), tRe = emAt('d5', '반성', 0.79), tVal = emAt('d5', '값', 0.9), zap = roTri(t, tPain, tPain + 0.06, tPain + 0.5) + roTri(t, tPain + 0.55, tPain + 0.6, tPain + 1.0);
  let g = emFull('#070B14', 0.25) + roBulb(0) + `<g filter="url(#roAsh)">${roSit(t, 700, 938, sc, { ex: emEx('ro빈눈') })}</g>`;
  g += roChip(430, 500, '빈 껍데기', emE(t, tShell - 0.1, tShell + 0.15), { fs: 46, bg: '#DDE6F0', rot: -4 }) + (t > tShell + 0.1 ? `<path d="M520 520 Q570 540 600 590" fill="none" ${emK(5)} stroke-dasharray="10 10"/>` : '');
  if (zap > 0.02) g += [[-150, -420, 1], [150, -380, -1], [-120, -180, 1]].map(([dx, dy, f]) => `<path transform="translate(${700 + dx} ${938 + dy}) scale(${f} 1)" d="M-40 -50 L6 -10 L-16 0 L34 46 L-4 12 L18 2 Z" fill="#FFD84A" stroke="#E5484D" stroke-width="6" stroke-linejoin="round" opacity="${f1(zap)}"/>`).join('');
  { const k = emE(t, tWant - 0.3, tWant), row = (y, lab, tq) => { const kq = gfIn(t, tq); return `<rect x="-208" y="${y - 34}" width="68" height="68" rx="13" fill="#fff" ${emK(6)}/>` + (kq > 0.02 ? `<text x="-174" y="${y + 22}" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="${f1(62 * kq)}" fill="#E5484D">?</text>` : '') + `<text x="-110" y="${y + 20}" font-family="${FONT}" font-weight="900" font-size="58" fill="#1E2A4A">${lab}</text>`; };
    g += roCard(1320, 545, 540, 400, '', `<text x="0" y="-118" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="46" fill="#5A6A8A">우리가 원하던 것</text><path d="M-220 -86 H220" stroke="#D5CDB8" stroke-width="6" stroke-linecap="round"/>` + row(-14, '반성', tRe) + row(84, '죗값', tVal), { k, rot: 2 }); }
  return { g: g + roVig(0.85), plates: [{ k: 'interro', op: 1 }], over: roHUD(t, { real: 600, felt: 1000 }), cam: roShot(t, [[d5.t0 - 1, 900, 600, 1.12], [tWant - 0.35, 1060, 590, 1.2, 'move', 0.7]], 0.02) }; };

/* =================== 함정 02 — 고통의 선을 넘으면 우리도 괴물 =================== */
function roFire(cx, cy, s, t, F) { if (F <= 0.02) return ''; let g = `<ellipse cx="${cx}" cy="${cy - 150 * s}" rx="${f1(520 * s * F)}" ry="${f1(440 * s * F)}" fill="url(#roFlame)" opacity="${f1(0.55 * F)}"/>`;
  const tongue = (dx, h, w, col, ph) => { const k = 0.82 + 0.18 * Math.sin(t * 9 + ph) + 0.08 * Math.sin(t * 17 + ph * 2), sw = Math.sin(t * 6 + ph) * 16 * s, H = h * s * F * k, W = w * s * (0.7 + 0.3 * F), x = cx + dx * s;
    return `<path d="M${f1(x - W)} ${cy} Q${f1(x - W * 1.1)} ${f1(cy - H * 0.45)} ${f1(x + sw)} ${f1(cy - H)} Q${f1(x + W * 1.1)} ${f1(cy - H * 0.45)} ${f1(x + W)} ${cy} Z" fill="${col}"/>`; };
  [[-170, 300, 70, 0], [150, 330, 76, 1.3], [-60, 470, 96, 2.1], [60, 430, 90, 3.4], [0, 560, 110, 4.2]].forEach(([dx, h, w, ph]) => { g += tongue(dx, h, w, '#E5484D', ph); });
  [[-120, 230, 48, 0.6], [110, 250, 52, 1.9], [0, 400, 76, 2.7]].forEach(([dx, h, w, ph]) => { g += tongue(dx, h, w, '#FF9A3A', ph); });
  [[-40, 190, 34, 1.1], [40, 240, 40, 3.0]].forEach(([dx, h, w, ph]) => { g += tongue(dx, h, w, '#FFE08A', ph); });
  for (let i = 0; i < 9; i++) { const k = (t * 0.7 + i / 9) % 1; g += `<circle cx="${f1(cx + (stR(i, 5) - 0.5) * 380 * s + Math.sin(t * 3 + i) * 20)}" cy="${f1(cy - 200 * s - k * 520 * s)}" r="${f1(3 + stR(i, 6) * 4)}" fill="#FFD08A" opacity="${f1(F * (1 - k))}"/>`; }
  return g; }
// 구경하는 사람들(뒷모습 실루엣). m = 괴물이 된 정도(뿔 · 붉은 눈)
function roCrowdHead(x, y, r, t, i, m = 0, torch = false) { const bob = Math.sin(t * 2.2 + i * 1.7) * 5, c = '#0B0F1C';
  let g = `<g transform="translate(${f1(x)} ${f1(y + bob)})">` + (m > 0.02 ? `<path d="M${-r * 0.75} ${-r * 0.55} L${-r * 1.15} ${f1(-r * (0.55 + 1.0 * m))} L${-r * 0.3} ${-r * 0.9} Z M${r * 0.75} ${-r * 0.55} L${r * 1.15} ${f1(-r * (0.55 + 1.0 * m))} L${r * 0.3} ${-r * 0.9} Z" fill="${c}" stroke="#FF7A3A" stroke-width="4" stroke-linejoin="round"/>` : '') +
    `<path d="M${-r * 1.6} ${r * 3.4} Q${-r * 1.7} ${r * 1.2} 0 ${r * 1.05} Q${r * 1.7} ${r * 1.2} ${r * 1.6} ${r * 3.4} Z" fill="${c}" stroke="#FF7A3A" stroke-width="4" stroke-opacity=".7"/><circle r="${r}" fill="${c}" stroke="#FF7A3A" stroke-width="4" stroke-opacity=".7"/>` +
    (m > 0.02 ? `<ellipse cx="${-r * 0.36}" cy="${-r * 0.05}" rx="${r * 0.2}" ry="${f1(r * 0.1 * m + 1)}" fill="#FF3B2F" opacity="${f1(m)}"/><ellipse cx="${r * 0.36}" cy="${-r * 0.05}" rx="${r * 0.2}" ry="${f1(r * 0.1 * m + 1)}" fill="#FF3B2F" opacity="${f1(m)}"/>` : '');
  if (torch) g += `<path d="M${r * 1.5} ${r * 1.6} L${r * 1.9} ${-r * 1.0}" stroke="#141414" stroke-width="16" stroke-linecap="round"/><path d="M${r * 1.5} ${r * 1.6} L${r * 1.9} ${-r * 1.0}" stroke="#8A5A3A" stroke-width="9" stroke-linecap="round"/>` + roFire(r * 1.92, -r * 1.0, 0.16, t + i, 1);
  return g + `</g>`; }
EM.roq2 = (t, lt, a) => { const s0 = emS0('roq2'), d6 = emL1('d6'), d7 = emL1('d7'), d8 = emL1('d8'), in7 = emIn(t, d7.t0 - 0.15, d8.t0 - 0.15), in8 = t >= d8.t0 - 0.15, intro = roTrapIntro(t, 1);
  const tMid = emAt('d6', '중세', 0.29), tBurn = emAt('d6', '시키지', 0.79), tWhy = emAt('d6', '않을', 0.9), tPity = emAt('d7', '불쌍', 0.32), tNot = emAt('d7', '아닙', 0.7);
  const tLine = emAt('d8', '선을', 0.27), tOver = emAt('d8', '넘어', 0.3) + 0.2, tSoc = emAt('d8', '사회', 0.54), tCrim = emAt('d8', '흉악범', 0.65), tSame = emAt('d8', '똑같', 0.73), tMon = emAt('d8', '괴물', 0.83);
  let F = emE(t, tMid + 0.5, tBurn + 0.2) * (1 - 0.45 * emE(t, tWhy, tWhy + 0.5)); if (in7) F = 0.5; if (in8) F = lerp(0.5, 1.25, emE(t, d8.t0, tOver + 0.3));
  const mon = in8 ? emE(t, tMon - 0.15, tMon + 0.25) : 0, crossed = in8 && t >= tOver;
  let g = roFire(960, 880, 1, t, F) + emFull('#FF5A2A', 0.06 * F + (crossed ? 0.08 : 0));
  // 구경꾼(왼쪽 · 가운데 아래), d8 끝에서 오른쪽에 흉악범 실루엣이 나란히 선다
  const heads = [[250, 900, 80, true], [470, 930, 74, false], [690, 905, 82, true], [1010, 935, 72, false], [1220, 908, 78, false]], kCr = in8 ? emE(t, tCrim - 0.25, tCrim + 0.05) : 0;
  heads.forEach(([x, y, r, tc], i) => { g += roCrowdHead(x, y, r, t, i, mon, tc && !in8 ? true : tc); });
  if (kCr > 0.01) g += emG(`translate(1640 ${f1(800 + 60 * (1 - kCr))})`, roCrowdHead(0, 0, 82, t, 7, mon, false) + `<path d="M-92 146 H92 M-108 192 H108 M-118 238 H118" stroke="#59606E" stroke-width="20"/>`, kCr);
  if (!in8 && !in7) g += roChip(960, 150, '중세', emE(t, tMid - 0.15, tMid + 0.1), { fs: 60, bg: '#E8D8B0', col: '#5A3A1E' }) + (t > tWhy - 0.05 ? emG(`translate(960 430) rotate(6) scale(${f1(gfIn(t, tWhy - 0.05) * 100) / 100})`, `<text x="0" y="70" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="230" fill="#fff" stroke="#141414" stroke-width="22" stroke-linejoin="round" paint-order="stroke">?</text>`) : '');
  if (in7) { g += emFull('#05070E', 0.5) + roCard(960, 450, 560, 440, '불쌍해서?', `<g transform="translate(0 -70) scale(1.5)">${roMug(0, 0, 1)}</g><path d="M96 -60 q26 40 0 58 q-26 -18 0 -58 Z" fill="#9ED8FF" ${emK(5)}/>`, { k: emE(t, tPity - 0.25, tPity), fs: 64, rot: -2 }) + roX(960, 376, 1.3, emE(t, tNot - 0.05, tNot + 0.2)); }
  if (in8) { // 고통 게이지와 '선'
    const kG = emE(t, d8.t0 - 0.1, d8.t0 + 0.25), lv = lerp(0.22, 0.6, emE(t, d8.t0 + 0.3, tLine + 0.2)) + 0.4 * emE(t, tOver - 0.2, tOver + 0.5), gx = 240, y0 = 760, y1 = 230, H = y0 - y1, ly = y0 - H * 0.62, al = crossed ? 0.5 + 0.5 * Math.sin((t - tOver) * 18) : 0, hide = emE(t, tSoc - 0.6, tSoc - 0.2);
    g += `<g opacity="${f1(kG * (1 - hide))}"><rect x="${gx - 46}" y="${y1 - 10}" width="92" height="${H + 20}" rx="46" fill="#0B1020" ${emK(8)}/><rect x="${gx - 34}" y="${f1(y0 - H * lv)}" width="68" height="${f1(H * lv)}" rx="34" fill="${lv > 0.62 ? '#FF3B2F' : '#FF9A3A'}"/>` +
      `<text x="${gx}" y="${y1 - 34}" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="52" fill="#fff" stroke="#000" stroke-width="8" paint-order="stroke">고통</text>` +
      `<path d="M${gx - 84} ${ly} H${gx + 220}" stroke="${crossed ? gfMix('#FFFFFF', '#FF3B2F', al) : '#fff'}" stroke-width="8" stroke-dasharray="20 14" stroke-linecap="round"/>` + `</g>` + roChip(gx + 290, ly, '선', kG * (1 - hide), { fs: 54, bg: crossed ? '#E5484D' : '#fff', col: crossed ? '#fff' : '#1E2A4A' });
    if (crossed) g += emFull('#FF2A1A', 0.22 * roTri(t, tOver, tOver + 0.06, tOver + 0.5)) + gfStarBurst(t, tOver, gx, ly, { n: 10, r0: 40, r1: 300, d: 0.5, cols: ['#FF3B2F', '#fff'] });
    g += roChip(735, 720, '우리 사회', emE(t, tSoc - 0.15, tSoc + 0.1), { fs: 50 }) + roChip(1640, 618, '흉악범', kCr, { fs: 50, bg: '#E5484D', col: '#fff' });
    { const kE = gfIn(t, tSame - 0.05); if (kE > 0.02) g += emG(`translate(1410 800) scale(${f1(kE * 100) / 100})`, `<path d="M-40 -20 H40 M-40 20 H40" stroke="#141414" stroke-width="30" stroke-linecap="round"/><path d="M-40 -20 H40 M-40 20 H40" stroke="#FFD84A" stroke-width="18" stroke-linecap="round"/>`); }
    g += roStamp(960, 430, 1.7, '괴물', emE(t, tMon - 0.05, tMon + 0.3), '#E5281E', -8, '#FFF4E0'); }
  const c = in8 ? roShot(t, [[d8.t0 - 1, 800, 520, 1.1], [tSoc - 0.5, 960, 600, 1.12, 'move', 0.7]], 0.02) : roShot(t, [[s0 - 1, 960, 540, 1.02], [d7.t0 - 0.15, 960, 520, 1.08]], 0.03);
  return { g: g + roVig(0.7), over: intro.svg, plates: [{ k: 'pyre', op: 1 }], cam: c }; };

// d9 · d10 — 깔끔해 보이는 방 → 불이 꺼지면 벽에 드리운 괴물 그림자
EM.roq2shadow = (t, lt, a) => { const s0 = emS0('roq2shadow'), d9 = emL1('d9'), d10 = emL1('d10'), tSy = emAt('d9', '주사', 0.13), tTen = emAt('d9', '10분', 0.2), tBut = emAt('d9', '보이지만', 0.28), tIt = emAt('d9', '그건', 0.44), tTor = emAt('d9', '고문', 0.71), tMind = emAt('d9', '정신적', 0.85), tTor2 = emAt('d10', '고문', 0.4);
  const off = emE(t, tIt - 0.5, tIt - 0.3), on = emE(t, tIt - 0.25, tIt + 0.25), run = clamp((t - tTen) / Math.max(0.5, tBut + 0.5 - tTen), 0, 1);
  if (off < 1) { // 깔끔한 방: 흰 타일, 스테인리스 수레 위의 주사기와 커피 한 잔
    let g = emFull('#EAF4F4') + Array.from({ length: 17 }, (_, i) => `<path d="M${-400 + i * 170} -300 V780" stroke="#CFE0E0" stroke-width="4"/>`).join('') + Array.from({ length: 7 }, (_, i) => `<path d="M-400 ${-240 + i * 170} H2320" stroke="#CFE0E0" stroke-width="4"/>`).join('') + `<rect x="-400" y="780" width="2720" height="600" fill="#C9DADA"/><path d="M-400 780 H2320" ${emK(6)}/>`;
    g += `<ellipse cx="960" cy="906" rx="330" ry="26" fill="#000" opacity=".18"/><path d="M700 640 V890 M1220 640 V890" ${emK(16)}/><path d="M700 640 V890 M1220 640 V890" stroke="#C3CEDA" stroke-width="8"/><circle cx="700" cy="900" r="22" fill="#56626F" ${emK(6)}/><circle cx="1220" cy="900" r="22" fill="#56626F" ${emK(6)}/><rect x="640" y="770" width="640" height="26" rx="10" fill="#C3CEDA" ${emK(6)}/><rect x="620" y="596" width="680" height="52" rx="14" fill="#DDE6EE" ${emK(7)}/>`;
    const kS = gfIn(t, emAt('d9', '깔끔', 0.07) - 0.1);
    g += emG(`translate(900 556) rotate(-8) scale(${f1(kS * 2.7 * 100) / 100})`, RO_SYR) + (kS > 0.5 ? gfTwinkle(t, 760, 470, 30, 1, '#7FE3F5') + gfTwinkle(t, 1060, 450, 24, 2, '#7FE3F5') + gfTwinkle(t, 1180, 540, 20, 3, '#FFD84A') : '');
    g += emG(`translate(1200 ${f1(560)}) scale(${f1(gfIn(t, tTen - 0.15) * 2.6 * 100) / 100})`, emCup(true, t));
    g += emFull('#000', off);
    return { g, over: roHUD(t, { real: 600 * run, felt: 1000 * run, fast: run > 0 && run < 1 }), cam: emShots(t, [[s0 - 1, 960, 600, 1.12], [tSy - 0.3, 960, 590, 1.3, 'move', 0.6]]) }; }
  // 괴물 그림자(판): 손 가까이에서 물러나며 벽의 발톱 그림자가 드러난다
  const pull = emE(t, tIt - 0.25, tTor + 0.3), push = emE(t, d10.t0 - 0.15, d10.t1 + 0.5), z = lerp(1.7, 1.0, pull) + 0.16 * push, kb = roFit(lerp(1010, 960, pull) - 50 * push, lerp(690, 540, pull) - 120 * push, z);
  let g = roVig(0.6) + emFull('#000', 1 - on);
  const toS = (x, y) => [(x - kb[0]) * kb[2] + 960, (y - kb[1]) * kb[2] + 540];   // 판 좌표 → 화면 좌표
  { const p = toS(440, 610); g += roStamp(p[0], p[1], 1.35, '정신적 학대', emE(t, tMind - 0.05, tMind + 0.3) * (1 - emE(t, d10.t0 - 0.2, d10.t0 + 0.1)), '#E5281E', -5, '#FFF4E0'); }
  { const p = toS(760, 250); g += roStamp(p[0], p[1], 1.5, '고문', emE(t, tTor2 - 0.05, tTor2 + 0.3), '#E5281E', -9, '#FFF4E0'); }
  return { g, over: roHUD(t, { real: 600, felt: 1000 }), plates: [{ k: 'shadow', op: on, d: 0, kb }], cam: [960, 540, 1] }; };

/* =================== 함정 03 — 진범이 따로 잡혔다면: 되돌릴 수 없다 =================== */
const roCrim2C = emC({ vest: '#2B3040', vshade: 'rgba(0,0,0,0.3)', hair: '#1A1C22' });
const roCal = (x, y, s, txt, o = {}) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(o.rot || 0)}) scale(${s})" opacity="${f1(o.op == null ? 1 : o.op)}"><rect x="-124" y="-96" width="248" height="200" rx="18" fill="#000" opacity=".3" transform="translate(8 10)"/><rect x="-124" y="-96" width="248" height="200" rx="18" fill="#fff" ${emK(7)}/><path d="M-124 -46 V-78 Q-124 -96 -106 -96 H106 Q124 -96 124 -78 V-46 Z" fill="#E5484D" ${emK(7)}/><circle cx="-62" cy="-96" r="12" fill="#C9CED8" ${emK(5)}/><circle cx="62" cy="-96" r="12" fill="#C9CED8" ${emK(5)}/>` +
  `<text x="0" y="56" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="${o.fs || 64}" fill="#1E2A4A">${esc(txt)}</text></g>`;
EM.roq3 = (t, lt, a) => { const s0 = emS0('roq3'), d11 = emL1('d11'), d12 = emL1('d12'), in12 = t >= d12.t0 - 0.15, intro = roTrapIntro(t, 2);
  if (!in12) { const tG = emAt('d11', '소름', 0.58), cold = emE(t, d11.t0 + 0.2, tG + 0.2), pulse = 0.6 + 0.4 * Math.sin(t * 3.2);
    let g = emStage(t, { bg: '#10162A' }) + `<ellipse cx="690" cy="450" rx="620" ry="560" fill="url(#roRed)" opacity="${f1(0.3 * pulse)}"/>` + emG(`translate(690 470) rotate(-4) scale(1.7)`, roTrapFace(2, true), 0.94);
    g += emOf(t, 1210, 925, 0.95, emZ, { seed: 9, crossArms: true, shiver: true, sweat: cold > 0.4, look: [-0.7, -0.1], turn: -0.3, tilt: -3, ex: emEx(cold > 0.3 ? 'z소름' : 'z걱정') });
    for (let i = 0; i < 3; i++) { const k = ((((t - d11.t0) * 0.7 + i / 3) % 1) + 1) % 1; g += `<ellipse cx="${f1(1262 + k * 90)}" cy="${f1(600 - k * 60)}" rx="${f1(14 + 26 * k)}" ry="${f1(10 + 16 * k)}" fill="#DDF0FF" opacity="${f1(0.5 * cold * (1 - k))}"/>`; }
    g += emFull('#6FA8FF', 0.14 * cold) + emWord(t, tG, 1500, 380, '소름', { size: 92, col: '#BFE6FF', hold: 1.1, rot: 8 });
    return { g, over: intro.svg, cam: emShots(t, [[s0 - 1, 960, 560, 1.06], [tG - 0.3, 1010, 590, 1.14, 'move', 0.6]]) }; }
  // d12: 다음 날, 진범이 따로 잡혔다면
  const tNext = emAt('d12', '다음', 0.35), tReal = emAt('d12', '진범', 0.45), tSep = emAt('d12', '따로', 0.7), tHow = emAt('d12', '어떡', 0.87), tear = emE(t, tNext - 0.15, tNext + 0.35), kIn = emE(t, tReal - 0.2, tReal + 0.55), fall = emE(t, tSep + 0.1, tSep + 0.6);
  let g = emStage(t, { bg: '#121830' });
  g += roCal(960, 250, 1.0, '다음 날') + (tear < 1 ? roCal(960 + 260 * tear, 250 + 340 * tear * tear, 1.0, '오늘', { rot: 50 * tear, op: 1 - tear * tear }) : '');
  // 왼쪽: 이미 벌을 받은 사람(텅 빈 눈) — 꼬리표가 떨어진다
  g += shadow(470, 907, 60, 0.3) + roCrimC({ t, seed: 41, x: 470, y: 905, s: 0.85, ex: emEx('ro빈눈'), noBlink: true, look: [0, 0], pose: A2.pose({ hL: [164, 384], hR: [236, 384] }), holdL: { svg: RO_CUFF, rot: 0 } });
  g += roTag(470 - 108 * fall, 420 + 466 * fall * fall, '흉악범', 1, -4 + 26 * Math.sin(fall * Math.PI * 2) * (1 - fall) + 12 * fall, 46) + (t > tSep + 0.25 ? emG(`translate(470 400) rotate(-8) scale(${f1(gfIn(t, tSep + 0.25) * 100) / 100})`, `<text x="0" y="50" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="150" fill="#FFD84A" stroke="#141414" stroke-width="16" stroke-linejoin="round" paint-order="stroke">?</text>`) : '');
  // 오른쪽: 조명 아래로 끌려 나온 진범
  if (kIn > 0.01) { const x = lerp(2080, 1450, easeOut(kIn)); g += `<path d="M1390 -300 L1150 930 H1750 L1510 -300 Z" fill="#E8F2FF" opacity="${f1(0.1 * kIn)}"/>` + shadow(x, 907, 60, 0.3) + roCrim2C({ t, seed: 52, x, y: 905 + (kIn < 1 ? Math.abs(Math.sin(kIn * Math.PI * 4)) * -10 : 0), s: 0.85, turn: -0.2, look: [-0.4, 0.1], ex: emEx('ro흉악'), headFx: RO_SHADE, pose: A2.pose({ hL: [164, 384], hR: [236, 384] }), holdL: { svg: RO_CUFF, rot: 0 } }) +
      roTag(1450, 420, '진범', emE(t, tReal + 0.4, tReal + 0.6), 4, 52); }
  const lk = emE(t, tReal, tReal + 0.3) * 1 - 2 * emE(t, tSep + 0.1, tSep + 0.4) + emE(t, tHow, tHow + 0.3);
  g += emOf(t, 960, 915, 0.66, emZ, { seed: 15, look: [lk * 0.9, -0.2], turn: lk * 0.4, ex: emEx(t > tSep + 0.2 ? 'z충격' : (t > tReal ? 'z당황' : 'z멍')), pose: t > tSep + 0.2 ? P['만세'] : P['서기'] }) + gfEmote(t, tSep + 0.25, 1010, emHeadY(915, 0.66) + 26, 'bang', { hold: 1.4 });
  return { g, over: roHUD(t, { real: 600, felt: 1000 }), cam: emShots(t, [[d12.t0 - 1, 960, 540, 1.02]]) }; };

// d13 ~ d15 — 징역은 되돌릴 수 있다 / 주사는 되돌릴 수 없다 → 죄 없는 사람의 1,000년
function roUndoBtn(x, y, state, t, k = 1) { const ok = state === 'ok', no = state === 'no', col = ok ? '#2E9D5B' : (no ? '#4A5262' : '#7E8898'), sh = no && k < 1 ? Math.sin(t * 70) * 6 * (1 - k) : 0;
  return `<g transform="translate(${f1(x + sh)} ${y})"><rect x="-186" y="-44" width="372" height="88" rx="44" fill="${col}" ${emK(7)}/><path d="M-128 4 A26 26 0 1 1 -98 28" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M-146 -8 L-128 12 L-108 -6" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><text x="34" y="17" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="48" fill="#fff" opacity="${no ? 0.5 : 1}">되돌리기</text>` +
    (ok ? `<circle cx="150" cy="-40" r="26" fill="#fff" ${emK(5)}/><path d="M138 -40 l9 10 l16 -20" fill="none" stroke="#2E9D5B" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>` : '') + `</g>` + (no ? roX(x, y, 0.62, k) : ''); }
EM.roq3undo = (t, lt, a) => { const s0 = emS0('roq3undo'), d13 = emL1('d13'), d14 = emL1('d14'), d15 = emL1('d15'), in14 = t >= d14.t0 - 0.15, in15 = t >= d15.t0 - 0.15;
  if (!in15) { const tY = emAt('d13', '1년', 0.19), tClr = emAt('d13', '밝혀', 0.48), tFree = emAt('d13', '풀어', 0.59), tPay = emAt('d13', '보상', 0.73), tCan = emAt('d13', '해줄', 0.85), tTen = emAt('d14', '10분', 0.35), tMo = emAt('d14', '순간', 0.53), tNev = emAt('d14', '절대', 0.58), tUn = emAt('d14', '되돌릴', 0.76);
    const mv = emE(t, d14.t0 - 0.25, d14.t0 + 0.25), ax = lerp(960, 500, mv), open = emE(t, tFree - 0.1, tFree + 0.4), walk = emE(t, tFree + 0.2, tFree + 1.2);
    let g = emStage(t, { bg: '#121830' });
    // 징역 카드: 철창이 열리고 걸어 나온다 + 보상
    { const bars = Array.from({ length: 5 }, (_, i) => `<rect x="${-96 + i * 44}" y="${f1(-150 - 210 * open)}" width="16" height="230" rx="6" fill="#8A93A6" ${emK(4)}/>`).join('');
      g += roCard(ax, 450, 560, 640, '', `<text x="0" y="-234" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="68" fill="#1E2A4A">징역</text><svg x="-150" y="-180" width="300" height="290" viewBox="-150 -180 300 290"><rect x="-150" y="-180" width="300" height="290" fill="#2A3148"/>` +
        emMini(lerp(0, 30, walk), 44 - Math.abs(Math.sin(walk * Math.PI * 4)) * 10, 1.25, { col: '#8FB8E8', face: open > 0.5 ? undefined : 'sad', leg: Math.sin(walk * Math.PI * 4) * 0.6 }) + bars + `</svg><rect x="-150" y="-180" width="300" height="290" rx="10" fill="none" ${emK(8)}/>`, { k: emE(t, d13.t0, d13.t0 + 0.3), rot: -1.5 });
      g += roChip(ax + 196, 204, '1년 뒤', emE(t, tY - 0.12, tY + 0.1), { fs: 48, bg: '#FFD84A', rot: 5 }) + roChip(ax - 190, 330, '억울함 밝혀짐', emE(t, tClr - 0.12, tClr + 0.1), { fs: 36, bg: '#DDF0FF', rot: -4 });
      { const k = gfIn(t, tPay - 0.1); if (k > 0.02) g += emG(`translate(${f1(ax + 190)} 548) scale(${f1(k * 100) / 100})`, `<path d="M-52 40 Q-72 -14 -22 -42 L22 -42 Q72 -14 52 40 Q0 56 -52 40 Z" fill="#C9A06A" ${emK(6)}/><path d="M-24 -42 Q0 -30 24 -42 L32 -64 Q0 -52 -32 -64 Z" fill="#B88A54" ${emK(5)}/><text x="0" y="20" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="34" fill="#5A3A1E">보상</text>`); }
      g += emG('', roUndoBtn(ax, 690, t > tCan - 0.1 ? 'ok' : 'idle', t), emE(t, d13.t0 + 0.3, d13.t0 + 0.6)) + gfStarBurst(t, tCan - 0.1, ax, 690, { n: 8, r0: 60, r1: 260, d: 0.5, cols: ['#5ACB8A', '#fff'] }); }
    // 주사 카드: 10:00이 되는 순간 되돌리기가 잠긴다
    if (in14) { const run = clamp((t - (d14.t0 + 0.3)) / Math.max(0.5, tMo - (d14.t0 + 0.3)), 0, 1), done = run >= 1, kNo = emE(t, tNev - 0.05, tNev + 0.25);
      g += roCard(1420, 450, 560, 640, '', `<text x="0" y="-234" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="68" fill="#1E2A4A">주사</text><circle cx="0" cy="-70" r="150" fill="url(#roCyan)" opacity=".5"/><g transform="translate(-6 -108) rotate(-34) scale(1.7)" opacity="${f1(1 - 0.8 * emE(t, tUn - 0.05, tUn + 0.15))}">${RO_SYR}</g>` +
        `<rect x="-150" y="20" width="300" height="92" rx="18" fill="#0A0D18" ${emK(6)}/><text x="0" y="86" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="64" fill="${done ? '#FF6B5A' : '#fff'}" letter-spacing="3">${roMMSS(600 * run)}</text>`, { k: emE(t, d14.t0 - 0.15, d14.t0 + 0.15), rot: 1.5, bg: '#EAFBFF' });
      g += roUndoBtn(1420, 690, t > tNev - 0.05 ? 'no' : 'idle', t, kNo) + gfRing(t, tMo, 1420, 516, 40, 260, '#FF6B5A', 9, 0.45) + roStamp(1420, 360, 1.08, '되돌릴 수 없음', emE(t, tUn - 0.05, tUn + 0.3), '#E5281E', -7, '#FFF4E0'); }
    return { g, cam: emShots(t, [[s0 - 1, 960, 500, 1.12], [d14.t0 - 0.25, 960, 520, 1.0, 'move', 0.5], [tNev - 0.3, 1300, 520, 1.25, 'move', 0.5]]) }; }
  // d15: 단 한 번의 오심 → 죄 없는 사람의 1,000년
  const tMis = emAt('d15', '오심', 0.11) + 0.3, tInn = emAt('d15', '죄', 0.37), tK = emAt('d15', '천', 0.57), tHell = emAt('d15', '생지옥', 0.66), tLock = emAt('d15', '가둬', 0.74) + 0.25, tBrk = emAt('d15', '부서', 0.87), cut = tInn - 0.3;
  if (t < cut) { const crack = emE(t, tMis + 0.1, tMis + 0.4), dt = t - tMis, rr = dt < -0.3 ? 50 : (dt < -0.1 ? lerp(50, 70, easeOut((dt + 0.3) / 0.2)) : (dt < 0 ? lerp(70, 0, easeIn((dt + 0.1) / 0.1)) : 7 * Math.exp(-dt * 9) * Math.abs(Math.cos(dt * 22))));
    let g = emFull('#06080F') + `<ellipse cx="960" cy="560" rx="560" ry="420" fill="url(#roRed)" opacity="${f1(0.25 * crack)}"/>` + emG('translate(1100 600)', `<ellipse cx="-230" cy="118" rx="120" ry="22" fill="#000" opacity=".4"/><rect x="-320" y="66" width="180" height="44" rx="12" fill="#7A4E34" ${emK(7)}/><path d="M22 -30 L900 250 L900 420 L-6 44 Z" fill="#1E2433" stroke="#6E7888" stroke-width="5" stroke-linejoin="round"/><g transform="rotate(${f1(rr)})"><g transform="translate(-212 0) scale(1.56)">${RO_GAVEL}</g></g><circle cx="2" cy="2" r="44" fill="#fff" ${emK(7)}/><path d="M-22 22 Q4 40 30 20" fill="none" stroke="#C9D0DC" stroke-width="6" stroke-linecap="round"/>` +
      (crack > 0 ? `<path d="M-232 66 l-20 34 l26 26 l-18 40 M-200 66 l24 30 l-14 34" fill="none" stroke="#141414" stroke-width="7" stroke-linejoin="round" stroke-dasharray="${f1(200 * crack)} 300"/>` : ''));
    g += gfStarBurst(t, tMis, 870, 650, { n: 9, r0: 30, r1: 280, d: 0.45, cols: ['#E5484D', '#fff'] }) + roStamp(700, 330, 1.5, '오심', emE(t, tMis + 0.05, tMis + 0.35), '#E5484D', -8) + roChip(1010, 330, '단 한 번', emE(t, d15.t0 + 0.1, d15.t0 + 0.35), { fs: 54, bg: '#FFF8EA', rot: 3 });
    const sk = roTri(t, tMis, tMis + 0.04, tMis + 0.3); return { g, black: emE(t, cut - 0.25, cut), cam: [960 + Math.sin(t * 90) * 10 * sk, 540 + Math.cos(t * 77) * 8 * sk, 1.02] }; }
  const run = clamp((t - (tK - 0.1)) / Math.max(0.6, tBrk - 0.15 - (tK - 0.1)), 0, 1), kL = emE(t, tLock - 0.15, tLock + 0.05), gone = t >= tBrk, hell = emE(t, tHell - 0.2, tHell + 0.5);
  let g = `<path d="M868 342 L560 1010 H1360 L1052 342 Z" fill="#CFE0FF" opacity=".08"/>` + roTally(easeIn(run), 2);
  if (!gone) g += `<ellipse cx="962" cy="930" rx="150" ry="20" fill="#000" opacity=".5"/>` + roCurl(960 + Math.sin(t * 37) * 1.5 * run, 932, 0.6, { fill: '#1A2440', rim: true, rot: -2 * run });
  else g += roShards(t, tBrk, 960, 790, 220, 240, '#9FB8FF', 40, { v: 340, g: 26, size: 30, dur: 2.4 }) + roShards(t, tBrk, 960, 790, 160, 180, '#1A2440', 16, { v: 260, g: 50, size: 24, dur: 2.1 });
  g += roChip(1250, 700, '죄 없는 사람', emE(t, tInn - 0.05, tInn + 0.2) * (gone ? 1 - emE(t, tBrk, tBrk + 0.4) : 1), { fs: 46, bg: '#fff', rot: 3 }) + (t > tInn + 0.1 && !gone ? `<path d="M1136 716 Q1090 740 1056 790" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="10 10" stroke-linecap="round"/>` : '');
  if (kL > 0.01) g += `<path d="M1528 110 L1770 110 L1770 990 L1528 880 Z" fill="#05070D" opacity="${f1(0.8 * kL)}"/><ellipse cx="1500" cy="908" rx="380" ry="104" fill="url(#roDarkR)" opacity="${f1(kL)}"/>`;
  g += emFull('#5A0A10', 0.16 * hell);
  return { g: g + roVig(1), black: 1 - emE(t, cut, cut + 0.5), over: roHUD(t, { real: 600 * run, felt: 1000 * run, fast: run > 0 && run < 1 }), plates: [{ k: 'cell', op: 1 }], cam: roFit(960, 566, lerp(1.14, 1.0, emE(t, cut, d15.t1))) }; };
