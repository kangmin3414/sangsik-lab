/* 형벌편 — 전개(p1 ~ p7). rogf.js 다음에 읽는다. */
const RO_CAN = (fz, t) => `<g><ellipse cx="0" cy="110" rx="62" ry="12" fill="#000" opacity=".25"/><rect x="-60" y="-110" width="120" height="220" rx="22" fill="#4FC98A" ${emK(7)}/><rect x="-60" y="-52" width="120" height="74" fill="#fff"/><path d="M-60 -52 H60 M-60 22 H60" stroke="#141414" stroke-width="5"/>` +
  `<text x="0" y="0" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="38" fill="#2E8D5B">사이다</text><rect x="34" y="-96" width="12" height="180" rx="6" fill="#fff" opacity=".3"/><ellipse cx="0" cy="-110" rx="58" ry="13" fill="#D5DAE2" ${emK(5)}/><ellipse cx="6" cy="-110" rx="16" ry="6" fill="#141414"/>` +
  (fz > 0.01 ? Array.from({ length: 16 }, (_, i) => { const kk = ((t * 1.5 + i / 16) % 1), sp = stR(i, 3) - 0.5; return `<circle cx="${f1(6 + sp * (30 + 150 * kk) + Math.sin(t * 6 + i) * 6)}" cy="${f1(-118 - kk * 250)}" r="${f1(5 + stR(i, 4) * 9)}" fill="#fff" ${emK(3)} opacity="${f1(fz * (1 - kk))}"/>`; }).join('') : '') + `</g>`;
const roTick = (x, y, k, s = 1) => `<rect x="${x - 30 * s}" y="${y - 30 * s}" width="${60 * s}" height="${60 * s}" rx="${12 * s}" fill="#fff" ${emK(5)}/>` + (k > 0 ? `<path d="M${x - 18 * s} ${y} L${x - 4 * s} ${y + 16 * s} L${x + 22 * s} ${y - 20 * s}" fill="none" stroke="#2E9D5B" stroke-width="${11 * s}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${f1(80 * s * clamp(k, 0, 1))} ${90 * s}"/>` : '');
const RO_PICKET = `<g><rect x="-7" y="-176" width="14" height="196" rx="6" fill="#C9A06A" ${emK(5)}/><g transform="translate(0 -236)"><rect x="-118" y="-70" width="236" height="134" rx="18" fill="#3A7BE0" ${emK(7)}/><text x="0" y="20" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="66" fill="#fff">찬성!</text></g></g>`;

// p1 ~ p3 — 솔깃: 사이다 캔이 칙! → 속마음 구름(네 칸이 차례로 체크) → '찬성!' 팻말을 번쩍 … 들다 만다
EM.rotempt = (t, lt, a) => { const s0 = emS0('rotempt'), p1 = emL1('p1'), p2 = emL1('p2'), p3 = emL1('p3'), in2 = emIn(t, p2.t0 - 0.15, p3.t0 - 0.15), in3 = t >= p3.t0 - 0.15;
  const tPop = emAt('p1', '시원', 0.69) + 0.05, pop = t > tPop, fz = pop ? clamp(1.25 - (t - tPop) / 5.5, 0, 1) : 0, zx = 760, zy = 905;
  let g = emStage(t, { bg: '#151B33' });
  // 높은 탁자 위의 캔
  g += emTable(430, 905, 190, 300, '#8A6A4A') + emG(`translate(430 ${f1(480 + (pop ? -14 * Math.exp(-(t - tPop) * 7) * Math.abs(Math.cos((t - tPop) * 16)) : 0))}) rotate(${f1(pop ? Math.sin((t - tPop) * 22) * 5 * Math.exp(-(t - tPop) * 4) : Math.sin(t * 9) * (t > tPop - 0.8 ? 1.5 : 0))}) scale(0.9)`, RO_CAN(fz, t));
  if (!in2 && !in3) g += gfTwinkle(t, 330, 380, 20, 1, '#BFF3FF') + gfTwinkle(t, 540, 330, 16, 2, '#BFF3FF') + gfStarBurst(t, tPop, 436, 360, { n: 10, r0: 30, r1: 250, cols: ['#BFF3FF', '#fff', '#4FC98A'] }) + emWord(t, tPop, 286, 330, '칙!', { size: 84, col: '#BFF3FF', hold: 0.9, rot: -8 });
  let o = { seed: 6, turn: -0.3, look: [-0.8, -0.05], rot: -4, tilt: 6, ex: emEx(pop ? 'z하트눈' : 'z반짝'), pose: A2.pose({ hL: [182, 306], hR: [218, 306] }) }, yo = pop && !in2 && !in3 ? -46 * Math.abs(Math.sin(clamp((t - tPop) / 0.7, 0, 1) * Math.PI * 2)) * (1 - clamp((t - tPop) / 0.7, 0, 1)) : 0;
  if (in2) { const items = [['유지비', '유지비 0원', 0.3], ['10분', '10분이면 끝', 0.4], ['값', '죗값 1,000년 치', 0.52], ['피해', '피해자 한풀이', 0.75]], tOut = p3.t0 - 0.3; let last = 0;
    const rows = items.map(([key, lab, fb], i) => { const tk = emAt('p2', key, fb) - 0.05, k = clamp((t - tk) / 0.22, 0, 1), y = -92 + i * 92; if (k > 0) last = Math.max(last, tk);
      return roTick(-286, y, k) + `<text x="-226" y="${y + 18}" font-family="${FONT}" font-weight="900" font-size="50" fill="${k > 0 ? '#1E2A4A' : '#B4BAC6'}">${esc(lab)}</text>` + (k > 0 && k < 1 ? `<circle cx="-286" cy="${y}" r="${f1(30 + 50 * k)}" fill="none" stroke="#2E9D5B" stroke-width="6" opacity="${f1(1 - k)}"/>` : ''); }).join('');
    g += emThink(t, p2.t0 - 0.05, 1330, 430, 780, 570, `<g transform="translate(-170 -198) scale(0.3)">${RO_CAN(0, t)}</g><text x="-118" y="-180" font-family="${FONT}" font-weight="900" font-size="50" fill="#2E8D5B">완벽한 사이다?</text><path d="M-330 -146 H330" stroke="#D5DAE2" stroke-width="5" stroke-linecap="round"/>` + rows, { from: [zx + 130, 470], t1: tOut });
    const nod = Math.max(0, Math.sin((t - last) * 9)) * Math.exp(-(t - last) * 4) * 10;
    o = { seed: 6, turn: 0.3, look: [0.8, -0.35], tilt: -4, headDy: nod, ex: emEx(t > emAt('p2', '피해', 0.75) ? 'z히죽' : 'z반짝'), pose: A2.pose({ hL: [168 + Math.sin(t * 7) * 6, 318], hR: [232 - Math.sin(t * 7) * 6, 318] }) }; }
  if (in3) { const tNow = emAt('p3', '당장', 0.24), tD = emAt('p3', '도입', 0.44), tW = emAt('p3', '싶었', 0.78), up = clamp(A2.actK(t, tNow - 0.05, tD + 0.1 - (tNow - 0.05), { antic: 0.18, anticAmt: 0.25, over: 0.12 }), -0.3, 1.15), dbt = emE(t, tW - 0.1, tW + 0.45);
    const hx = lerp(286, 352, clamp(up, 0, 1)), hy = lerp(406, 236 + 60 * dbt, clamp(up, 0, 1.15));
    o = { seed: 6, turn: 0.15 - 0.3 * dbt, look: [0.3 + 0.4 * dbt, -0.3 + 0.2 * dbt], tilt: 5 * dbt, ex: emEx(dbt > 0.4 ? 'z의심' : 'z진지'), pose: A2.pose({ hL: [118, 396], hR: [hx, hy], reach: { R: 1.3 } }), holdR: { svg: RO_PICKET, rot: lerp(lerp(44, 6, clamp(up, 0, 1)), 40, dbt) + (up < 1 ? 0 : Math.sin(t * 5) * 1.5 * (1 - dbt)) } };
    g += gfEmote(t, tW + 0.15, zx - 90, emHeadY(zy, 1) + 40, 'q', { hold: 1.6 }) + emFull('#0A1030', 0.22 * dbt); }
  g += shadow(zx, zy + 2, 70, 0.3) + emZ(Object.assign({ t, x: zx, y: zy + yo, s: 1.0 }, o));
  if (!in2 && !in3 && pop) g += gfEmote(t, tPop + 0.15, zx + 40, emHeadY(zy, 1) + 30, 'heart', { hold: 1.2 });
  return { g, cam: emShots(t, [[s0 - 1, 620, 560, 1.3], [tPop - 0.15, 570, 500, 1.6], [p2.t0 - 0.15, 1060, 520, 1.08], [emAt('p2', '값', 0.52) - 0.3, 1190, 480, 1.22, 'move', 0.7], [p3.t0 - 0.15, 830, 500, 1.4]]) }; };

// p4 · p5 — 흑백 책상(얼굴 대신): '2014' · '영국 옥스퍼드 대학교' · 이름표 → 물음표 종이를 세상에 던진다 → '인지 시간 가속 형벌' 카드
EM.roroache = (t, lt, a) => { const s0 = emS0('roroache'), p5 = emL1('p5'), tYr = emAt('p4', '2014', 0.05), tOx = emAt('p4', '옥스', 0.3), tPh = emAt('p4', '철학', 0.43), tNm = emAt('p4', '레', 0.49), tTh = emAt('p4', '던졌', 0.92) - 0.1, in5 = t >= p5.t0 - 0.15, tT = emAt('p5', '인지', 0.28);
  const kz = 1.04 + 0.1 * emE(t, s0, p5.t1 + 0.5), kb = [960, 600, kz], PT = camT(kb[0], kb[1], kb[2]);
  // 모래시계의 모래(판 좌표 455, 470 ~ 575)
  let g = emG(PT, Array.from({ length: 6 }, (_, i) => { const k = (t * 1.6 + i / 6) % 1; return `<circle cx="${f1(455 + Math.sin(i * 7 + t * 3) * 1.2)}" cy="${f1(474 + k * 98)}" r="2.6" fill="#EDEDED" opacity="${f1(0.9 - 0.5 * k)}"/>`; }).join(''));
  g += roVig(0.7);
  const dim = in5 ? emE(t, p5.t0 - 0.15, p5.t0 + 0.3) : 0, hide = 1 - dim;
  if (hide > 0.01) { let c = roChip(236, 132, '2014', emE(t, tYr - 0.12, tYr + 0.1), { fs: 64, bg: '#F2F2F2', col: '#111', rot: -3 }) + roChip(408, 246, '영국 옥스퍼드 대학교', emE(t, tOx - 0.12, tOx + 0.1), { fs: 40, bg: '#111', col: '#F2F2F2', rot: 1 });
    const kP = emE(t, tPh - 0.12, tPh + 0.1), kN = emE(t, tNm - 0.1, tNm + 0.15);
    if (kP > 0.01) c += `<g transform="translate(120 ${f1(772 + 40 * (1 - kP))})" opacity="${f1(kP)}"><rect width="${f1(lerp(190, 640, kN))}" height="150" rx="18" fill="#111" stroke="#F2F2F2" stroke-width="5"/><rect x="0" y="0" width="14" height="150" rx="6" fill="#FFD84A"/><text x="40" y="52" font-family="${FONT}" font-weight="800" font-size="36" fill="#BDBDBD">철학자</text>` +
      (kN > 0.05 ? `<text x="38" y="124" font-family="${FONT}" font-weight="900" font-size="72" fill="#F2F2F2" opacity="${f1(kN)}">레베카 로치</text>` : '') + `</g>`;
    g += emG('', c, hide); }
  // 물음표 종이: 책에서 떠올라 화면 밖(오른쪽 위)으로
  { const k = clamp((t - tTh) / 1.05, 0, 1); if (k > 0 && k < 1) { const e = easeInOut(k), x = lerp(960, 1560, e), y = lerp(640, 120, e) - 150 * Math.sin(k * Math.PI);
      g += `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(-14 + 26 * Math.sin(k * Math.PI * 2.5))}) scale(${f1(0.7 + 2.0 * e)})" opacity="${f1(k > 0.8 ? (1 - k) / 0.2 : 1)}"><rect x="-64" y="-84" width="128" height="168" rx="6" fill="#fff" ${emK(5)}/><text x="0" y="42" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="124" fill="#111">?</text></g>` + emSpeed(t, x - 260, y - 40, 240, 80, 4, '#EDEDED'); } }
  if (in5) { const k = emE(t, tT - 0.2, tT + 0.06), ul = emE(t, tT + 0.5, tT + 1.3);
    g += emFull('#000', 0.6 * dim) + roChip(960, 232, '이름하여', emE(t, p5.t0 - 0.05, p5.t0 + 0.2) * (1 - emE(t, tT - 0.2, tT)), { fs: 46, bg: '#111', col: '#F2F2F2' });
    g += roCard(960, 500, 1180, 400, '', `<g transform="translate(-590 -200)"><rect x="36" y="-34" width="270" height="72" rx="14" fill="#FFD84A" ${emK(6)}/><text x="171" y="16" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="38" fill="#1E2A4A">사고 실험</text></g>` +
      `<text x="0" y="40" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="116" fill="#1E2A4A">인지 시간 가속 형벌</text><path d="M-470 96 H${f1(-470 + 940 * ul)}" stroke="#E5484D" stroke-width="12" stroke-linecap="round" opacity="${ul > 0.01 ? 1 : 0}"/>`, { k, rot: -1.5, bg: '#FFF6E0' }) + gfStarBurst(t, tT + 0.04, 960, 500, { r0: 240, r1: 700, n: 14, d: 0.7 }); }
  return { g, plates: [{ k: 'desk', op: 1, d: 0, kb }], cam: [960, 540, 1] }; };

// p6 — 만화 칸의 공상(X) → 뇌과학 · 약물 기술 → 발전 게이지가 '현실'까지 → 갈림길 앞의 제로: 윤리적 딜레마
EM.rodilemma = (t, lt, a) => { const s0 = emS0('rodilemma'), l = emL1('p6'), tCom = emAt('p6', '만화', 0.04), tBtn = emAt('p6', '버튼', 0.18), tNot = emAt('p6', '아니라', 0.29), tSci = emAt('p6', '뇌과학', 0.32), tDrug = emAt('p6', '약물', 0.45), tDev = emAt('p6', '발전', 0.52), tReal = emAt('p6', '실제로', 0.69), tEth = emAt('p6', '윤리', 0.81), tDil = emAt('p6', '딜레마', 0.89);
  let g = emStage(t, { bg: '#141A30' });
  // A. 만화 칸
  const kC = emE(t, tCom - 0.2, tCom + 0.08), out = easeIn(clamp((t - (tNot + 0.1)) / 0.3, 0, 1));
  if (kC > 0 && out < 1) { const gl = 0.5 + 0.5 * Math.sin((t - tBtn) * 9), lit = t > tBtn - 0.1 ? 1 : 0;
    g += emG(`translate(960 ${f1(470 + 900 * out)}) rotate(${f1(-3 + 24 * out)}) scale(${f1(easeOutBack(clamp(kC, 0, 1)) * 100) / 100})`, `<rect x="-342" y="-232" width="700" height="480" fill="#000" opacity=".3"/><rect x="-350" y="-240" width="700" height="480" fill="#FFFDF4" ${emK(10)}/><rect x="-350" y="-240" width="700" height="480" fill="url(#roDots)"/>` +
      `<rect x="-350" y="-240" width="150" height="62" fill="#FFD84A" ${emK(6)}/><text x="-275" y="-196" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="38" fill="#141414">만화</text>` +
      (lit ? `<circle cx="60" cy="96" r="${f1(150 + 16 * gl)}" fill="url(#roRed)" opacity="${f1(0.5 + 0.3 * gl)}"/>` : '') + `<path d="M-90 196 L-66 128 H186 L210 196 Z" fill="#8A93A6" ${emK(7)}/><ellipse cx="60" cy="130" rx="124" ry="26" fill="#5A6272" ${emK(6)}/><path d="M-36 124 Q-36 34 60 34 Q156 34 156 124 Q60 150 -36 124 Z" fill="#E5484D" ${emK(7)}/><ellipse cx="22" cy="72" rx="34" ry="14" fill="#fff" opacity=".5" transform="rotate(-24 22 72)"/>` +
      `<g transform="translate(-176 -64) rotate(-6)"><path d="M0 -82 L24 -42 L70 -66 L58 -18 L104 0 L58 18 L70 66 L24 42 L0 82 L-24 42 L-70 66 L-58 18 L-104 0 L-58 -18 L-70 -66 L-24 -42 Z" fill="#fff" ${emK(6)}/><text x="0" y="18" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="50" fill="#141414">공상</text></g>` +
      `<path d="M226 -150 l26 -52 l8 44 l36 -26 l-18 54 Z" fill="#FFD84A" ${emK(5)}/><path d="M250 20 l34 -12 M262 60 l38 4 M-130 150 l-36 10" ${emK(6)}/>`) + roX(960, 470 + 900 * out, 2.1, emE(t, tNot - 0.06, tNot + 0.18) * (out > 0 ? 1 - out : 1)); }
  // B. 뇌과학 + 약물 기술 → 발전 게이지
  const kS = emE(t, tSci + 0.12, tSci + 0.32), kD = emE(t, tDrug - 0.15, tDrug + 0.1), outB = emE(t, tEth - 0.62, tEth - 0.32), fill = 0.1 + 0.9 * easeInOut(clamp((t - (tDev - 0.1)) / Math.max(0.6, tReal - (tDev - 0.1)), 0, 1)), full = fill >= 0.999;
  if (kS > 0.01 && outB < 1) { const up = -30 * outB, op = 1 - outB;
    let b = emG(`translate(640 ${f1(400 + up)}) scale(${f1(easeOutBack(clamp(kS, 0, 1)) * 100) / 100})`, roBrain(0, 0, 1.05, t * 1.4, 0)) + roChip(640, 600 + up, '뇌과학', kS, { fs: 46 });
    if (kD > 0.01) b += emG(`translate(1280 ${f1(400 + up)}) scale(${f1(easeOutBack(clamp(kD, 0, 1)) * 100) / 100})`, `<circle r="150" fill="url(#roCyan)" opacity=".4"/><g transform="rotate(-34) scale(2.5)">${RO_SYR}</g>`) + roChip(1280, 600 + up, '약물 기술', kD, { fs: 46 }) + gfT(960, 420 + up, '+', 110, '#fff', { sw: 12 });
    const kG = emE(t, tDev - 0.3, tDev - 0.05);
    if (kG > 0.01) { const gx = 480, gw = 960, gy = 760 + up; b += `<g opacity="${f1(kG)}"><rect x="${gx - 8}" y="${gy - 30}" width="${gw + 16}" height="60" rx="30" fill="#0B1020" ${emK(7)}/><rect x="${gx}" y="${gy - 22}" width="${f1(gw * fill)}" height="44" rx="22" fill="${full ? '#FF6B5A' : '#7FE3F5'}"/>` +
        [0.25, 0.5, 0.75].map(k => `<path d="M${gx + gw * k} ${gy - 22} v44" stroke="#0B1020" stroke-width="4" opacity=".5"/>`).join('') + `<text x="${gx - 30}" y="${gy + 16}" text-anchor="end" font-family="${FONT}" font-weight="900" font-size="44" fill="#fff">발전</text>` +
        `<path d="M${gx + gw + 26} ${gy - 78} v108" ${emK(8)}/><path d="M${gx + gw + 26} ${gy - 78} h${full ? 150 : 104} v${full ? 62 : 50} h${full ? -150 : -104} Z" fill="${full ? '#E5484D' : '#5A6272'}" ${emK(6)}/><text x="${gx + gw + 26 + (full ? 75 : 52)}" y="${gy - (full ? 32 : 40)}" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="${full ? 44 : 32}" fill="#fff">현실</text></g>`;
      b += gfStarBurst(t, tReal, gx + gw + 80, gy - 50, { n: 9, r0: 30, r1: 210, cols: ['#FF6B5A', '#FFD84A', '#fff'] }); }
    g += emG('', b, op); }
  // C. 갈림길 팻말 앞의 제로
  const kF = emE(t, tEth - 0.3, tEth + 0.02);
  if (kF > 0.01) { const sw = Math.sin((t - tEth) * 2.2);
    g += emG(`translate(800 905) scale(${f1(easeOutBack(clamp(kF, 0, 1)) * 100) / 100})`, `<ellipse cx="0" cy="2" rx="70" ry="14" fill="#000" opacity=".35"/><rect x="-11" y="-470" width="22" height="472" rx="8" fill="#8A6A4A" ${emK(6)}/>` +
      `<path d="M-250 -440 H20 V-350 H-250 L-300 -395 Z" fill="#3A7BE0" ${emK(7)}/><text x="-116" y="-372" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="58" fill="#fff">?</text>` +
      `<path d="M-20 -320 H250 L300 -275 L250 -230 H-20 Z" fill="#E5484D" ${emK(7)}/><text x="116" y="-252" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="58" fill="#fff">?</text>`);
    g += emG('', emOf(t, 1210, 905, 0.88, emZ, { seed: 12, turn: -0.3 + 0.12 * sw, look: [-0.7 + 0.5 * sw, -0.4], tilt: 5 * sw, ex: emEx('z의심'), pose: P['턱괴기'], armFront: 'R' }), kF);
    g += emWord(t, tDil - 0.05, 960, 236, '윤리적 딜레마', { size: 96, col: '#FFD84A', hold: 3 }) + gfEmote(t, tEth + 0.3, 1300, emHeadY(905, 0.88) + 30, 'q', { hold: 2.2 }); }
  return { g, cam: emShots(t, [[s0 - 1, 960, 490, 1.16], [tSci - 0.25, 960, 540, 1.0], [tEth - 0.3, 990, 560, 1.1]]) }; };

// p7 — 반짝이는 '사이다 형벌' 카드 → 돋보기로 들여다보면 → 오싹(냉기 · 성에) → 함정 카드 세 장이 튀어나온다
function roTrapCard(x, y, i, k, flip, jump) { if (k <= 0) return ''; const fx = Math.abs(1 - 2 * flip), back = flip < 0.5;
  return `<g transform="translate(${f1(x)} ${f1(y - jump)}) rotate(${(i - 1) * 3}) scale(${f1(easeOutBack(clamp(k, 0, 1)) * Math.max(0.04, fx) * 100) / 100} ${f1(easeOutBack(clamp(k, 0, 1)) * 100) / 100})">` + (back ? '' : `<ellipse cx="0" cy="0" rx="230" ry="280" fill="url(#roRed)" opacity=".5"/>`) + `<rect x="-135" y="-190" width="290" height="400" rx="24" fill="#000" opacity=".35"/>` +
    (back ? `<rect x="-145" y="-200" width="290" height="400" rx="24" fill="#2E3A66" ${emK(8)}/><rect x="-121" y="-176" width="242" height="352" rx="14" fill="none" stroke="#5A6AA0" stroke-width="5"/><text x="0" y="52" text-anchor="middle" font-family="${emSerif}" font-weight="700" font-size="170" fill="#8FA0D8">${i + 1}</text>`
      : `<rect x="-145" y="-200" width="290" height="400" rx="24" fill="#161A26" ${emK(8)}/><text x="-104" y="-136" font-family="${emSerif}" font-weight="700" font-size="54" fill="#8FA0D8">${i + 1}</text><text x="0" y="40" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="190" fill="#E5484D" stroke="#000" stroke-width="10" paint-order="stroke">?</text>` +
        `<path d="M-145 176 L-116 120 L-87 176 L-58 120 L-29 176 L0 120 L29 176 L58 120 L87 176 L116 120 L145 176 V184 Q145 200 121 200 H-121 Q-145 200 -145 184 Z" fill="#C9CED8" ${emK(5)}/>`) + `</g>`; }
EM.rotraps = (t, lt, a) => { const s0 = emS0('rotraps'), l = emL1('p7'), tPf = emAt('p7', '완벽', 0.09), tNear = emAt('p7', '가까이', 0.44), tLook = emAt('p7', '들여다', 0.51), tCold = emAt('p7', '등', 0.66), t3 = emAt('p7', '세', 0.82), tPop = emAt('p7', '튀어', 0.92);
  const cold = emE(t, tCold - 0.25, tCold + 0.5), look = emE(t, tNear - 0.2, tLook), split = emE(t, t3 - 0.3, t3 - 0.05), zx = 290, zy = 905;
  let g = emStage(t, { bg: '#161D36' });
  // 반짝이는 카드(체크 네 개) — 냉기가 돌면 빛이 꺼진다
  if (split < 1) { const kc = emE(t, s0 + 0.1, s0 + 0.45), shine = 1 - cold;
    g += (shine > 0.02 ? emG(`translate(1010 470) rotate(${f1(t * 14)})`, Array.from({ length: 10 }, (_, i) => `<path d="M0 0 L${f1(520 * Math.cos(i * Math.PI / 5 - 0.1))} ${f1(520 * Math.sin(i * Math.PI / 5 - 0.1))} L${f1(520 * Math.cos(i * Math.PI / 5 + 0.1))} ${f1(520 * Math.sin(i * Math.PI / 5 + 0.1))} Z" fill="#FFE98A" opacity=".1"/>`).join(''), shine * kc) : '');
    g += roCard(1010, 470, 540, 470, '사이다 형벌', `<circle cx="0" cy="-96" r="150" fill="url(#roCyan)" opacity="${f1(0.5 * shine)}"/><g transform="translate(-4 -100) rotate(-34) scale(2.1)">${RO_SYR}</g>` + [0, 1, 2, 3].map(i => roTick(-135 + i * 90, 66, 1, 0.78)).join(''), { k: kc * (1 - split), bg: gfMix('#EAFBFF', '#AEBBD0', cold), fs: 62, rot: -2 }) +
      (shine > 0.3 ? gfTwinkle(t, 760, 280, 26, 1, '#FFE98A') + gfTwinkle(t, 1270, 330, 20, 2, '#FFE98A') + gfTwinkle(t, 1240, 660, 22, 3, '#FFE98A') : ''); }
  // 함정 카드 세 장
  for (let i = 0; i < 3; i++) { const k = emE(t, t3 - 0.2 + i * 0.13, t3 + 0.05 + i * 0.13); if (k <= 0) continue; const tf = tPop - 0.08 + i * 0.14, flip = clamp((t - tf) / 0.32, 0, 1), jump = Math.sin(clamp((t - tf) / 0.45, 0, 1) * Math.PI) * 84;
    g += roTrapCard(700 + i * 330, 470, i, k, flip, jump); }
  g += gfStarBurst(t, tPop + 0.12, 1030, 470, { n: 14, r0: 160, r1: 760, cols: ['#E5484D', '#fff'], d: 0.6 });
  // 제로: 돋보기를 대고 들여다보다 오싹 → 화들짝
  const shk = t > tPop + 0.05, kb = shk ? easeOut(clamp((t - tPop - 0.05) / 0.3, 0, 1)) : 0;
  const GL = `<path d="M0 4 L0 -52" stroke="#141414" stroke-width="16" stroke-linecap="round"/><path d="M0 4 L0 -52" stroke="#8A6A4A" stroke-width="8" stroke-linecap="round"/><circle cx="0" cy="-98" r="50" fill="#BFE6FF" fill-opacity=".4" ${emK(9)}/><path d="M-26 -116 Q-12 -132 8 -130" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>`;
  const glass = { svg: `<g transform="rotate(20)">${GL}</g>`, rot: 0 };
  // 화들짝 놀라 놓친 돋보기: 손에서 튀어 올랐다가 바닥에 떨어져 눕는다
  if (shk) { const u = t - (tPop + 0.05), T = 0.72, uu = Math.min(u, T), mx = 493 + 120 * uu, my = Math.min(888, 637 - 520 * uu + 1200 * uu * uu), bn = u > T ? -16 * Math.exp(-(u - T) * 9) * Math.abs(Math.sin((u - T) * 18)) : 0;
    g += `<ellipse cx="${f1(mx + 60)}" cy="900" rx="${f1(70 * clamp(uu / T, 0.2, 1))}" ry="9" fill="#000" opacity="${f1(0.3 * clamp(uu / T, 0, 1))}"/><g transform="translate(${f1(mx)} ${f1(my + bn)}) rotate(${f1(lerp(20, 450, uu / T))}) scale(0.9)">${GL}</g>`; }
  g += emOf(t, zx + look * 70 - 110 * kb, zy, 0.9, emZ, { seed: 7, turn: 0.4, rot: 5 * look - 11 * kb, look: [0.85, -0.25], shiver: cold > 0.3 && !shk, sweat: cold > 0.4, ex: emEx(shk ? 'z충격' : (cold > 0.35 ? 'z소름' : (look > 0.3 ? 'z의심' : 'z반짝'))),
    pose: shk ? P['만세'] : A2.pose({ hL: P['서기'].hL, hR: [lerp(286, 348, look), lerp(406, 262, look)], reach: { R: 1.25 } }), holdR: look > 0.15 && !shk ? glass : null });
  if (cold > 0.01) { g += emFull('#6FA8FF', 0.17 * cold) + `<path d="M-400 -300 H2320 V${f1(-300 + 300 * cold)} Q2000 ${f1(-240 + 360 * cold)} 1640 ${f1(-290 + 330 * cold)} Q1200 ${f1(-210 + 350 * cold)} 820 ${f1(-280 + 330 * cold)} Q400 ${f1(-220 + 360 * cold)} 60 ${f1(-290 + 340 * cold)} Q-200 ${f1(-250 + 340 * cold)} -400 ${f1(-300 + 320 * cold)} Z" fill="#E4F2FF" opacity="${f1(0.55 * cold)}"/>` +
      Array.from({ length: 14 }, (_, i) => { const k = (t * 0.5 + stR(i, 2)) % 1; return `<g transform="translate(${f1(stR(i, 1) * 1920)} ${f1(-20 + k * 900)}) rotate(${f1(t * 40 + i * 50)})" opacity="${f1(0.6 * cold * Math.sin(k * Math.PI))}"><path d="M-12 0 H12 M0 -12 V12 M-8 -8 L8 8 M8 -8 L-8 8" stroke="#E4F2FF" stroke-width="3" stroke-linecap="round"/></g>`; }).join(''); }
  g += emWord(t, tCold - 0.05, zx + 60, 300, '오싹', { size: 70, col: '#BFE6FF', hold: 1.2 }) + gfEmote(t, tPop + 0.15, zx + 20, emHeadY(zy, 0.9) + 30, 'bang', { hold: 1.6 });
  const sk = roTri(t, tPop, tPop + 0.05, tPop + 0.4), c = emShots(t, [[s0 - 1, 960, 520, 1.04], [tNear - 0.3, 820, 500, 1.3, 'move', 0.7], [t3 - 0.32, 960, 524, 1.02]]);
  return { g, cam: [c[0] + Math.sin(t * 88) * 10 * sk, c[1] + Math.cos(t * 71) * 8 * sk, c[2]] }; };
