/* 강철의 연금술사 편 — 4막(심화: 데리다의 선물 · +1의 법칙 · 진리의 문) + 5막(엔딩: 일은 계약대로 · 저울을 치움 · 11을 건넴 · 질문 카드).
   '진리'는 작품의 흰 인간형 대신 우리 인물 '저울 문지기'(금빛 저울에 얼굴). 목소리 L.
   끝 장면: 첫머리에서 저울 접시에 올렸던 '재료 10' 상자가 선물로 돌아오고, 제로가 자기 +1을 얹어 11로 다음 사람에게 건넨다(깨달음 + 감동). 마지막 카드는 시청자가 채울 빈칸. */
function hgStudyBg() { let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#F7F4EC"/>`; for (let i = 0; i < 26; i++) g += `<path d="M${-400 + i * 110} -300 V1400" stroke="#ECE6D8" stroke-width="3"/>`; for (let i = 0; i < 16; i++) g += `<path d="M-400 ${-300 + i * 110} H2400" stroke="#ECE6D8" stroke-width="3"/>`;
  return g + `<path d="M-400 880 H2320" stroke="#141414" stroke-width="5"/><rect x="-400" y="880" width="2720" height="500" fill="#E9E2D2"/>`; }
const hgGift = (s = 1, lb = 'Gift', t = 0) => `<g transform="scale(${s})"><rect x="-80" y="-60" width="160" height="120" rx="14" fill="#7FB8FF" ${HGK(6)}/><rect x="-92" y="-92" width="184" height="40" rx="10" fill="#A9D0FF" ${HGK(6)}/><rect x="-14" y="-92" width="28" height="152" fill="#FFD84A" ${HGK(4)}/><path d="M0 -92 Q-50 -146 -58 -104 Q-50 -86 0 -92 Q50 -146 58 -104 Q50 -86 0 -92" fill="#FFD84A" ${HGK(5)}/>${lb ? hgT(0, 40, lb, 34, '#fff', { st: '#141414', sw: 7 }) : ''}</g>`;
const hgTag = (s = 1, lb = '₩') => `<g transform="scale(${s})"><path d="M-110 -56 H80 L130 0 L80 56 H-110 Z" fill="#FFF1C4" ${HGK(6)}/><circle cx="88" cy="0" r="11" fill="none" stroke="#141414" stroke-width="5"/>${hgT(-14, 14, lb, 34, '#5A3A12')}</g>`;
EM.hggift = (t, lt, a) => { const s0 = emS0('hggift'), L1 = emL1('g1'), L2 = emL1('g2'), L3 = emL1('g3'), L4 = emL1('g4'), L5 = emL1('g5');
  const tDer = hgA('g1', ['데리다', '데리', '대리'], 0.45), tPoke = hgA('g1', ['찔렀'], 0.85), tBook = hgA('g2', ['주어진'], 0.25), tGiftW = hgA('g2', ['증여'], 0.55), tSharp = hgA('g3', ['날카'], 0.6);
  const tGive = hgA('g4', ['주면서'], 0.12), tB1 = hgA('g4', ['나중에'], 0.2), tB2 = hgA('g4', ['고맙다는', '고맙다'], 0.38), tPct = hgA('g4', ['퍼센트', '0.1', '영', '%라도', '.1'], 0.55), tFall = hgA('g4', ['경제적', '타락'], 0.88);
  const tLoop = hgA('g5', ['순환', '순한'], 0.3), tCut = hgA('g5', ['끊어지는', '끊어'], 0.42), tOut = hgA('g5', ['내어주는', '내어'], 0.72);
  let g = hgStudyBg();
  // 데리다 카드: g1~g3 가운데 왼쪽 → g4부터 오른쪽 위에 작게
  const small = emE(t, L4.t0 - 0.4, L4.t0 + 0.2), cx = lerp(420, 1700, small), cy = lerp(480, 330, small), cs = lerp(1, 0.62, small);
  g += `<g transform="translate(${f1(cx)} ${f1(cy)}) scale(${f1(cs * 100) / 100}) translate(-1560 -450)">${hgDerridaCard(1560, 450, gfIn(t, Math.min(tDer, L1.t0 + 0.6) - 0.1), t)}</g>`;
  if (t < L4.t0) { // 등가교환 아이콘을 찌름 → 책 → 선물 → 날카로운 논리
    const ik = gfIn(t, L1.t0 + 0.3) * (1 - emE(t, L2.t0, L2.t0 + 0.3)), jab = emE(t, tPoke - 0.2, tPoke);
    if (ik > 0.01) g += `<g transform="translate(1100 470) scale(${f1(ik * 100) / 100})">${hgScaleIcon(3, '#F7C948', hgWob(t, tPoke, 10, 3, 3))}${hgT(0, 150, '등가교환', 44, '#5A3A12')}</g>${t >= tPoke - 0.55 ? `<g transform="translate(${f1(t < tPoke - 0.2 ? lerp(2200, 1560, emE(t, tPoke - 0.55, tPoke - 0.2)) : lerp(1560, 1190, jab))} ${f1(t < tPoke - 0.2 ? lerp(-130, 220, emE(t, tPoke - 0.55, tPoke - 0.2)) : lerp(220, 420, jab))}) rotate(${f1(Math.atan2(200, -370) * 180 / Math.PI)})"><path d="M0 0 L150 -10 L150 10 Z" fill="#C9CEDA" ${HGK(5)}/><rect x="150" y="-14" width="90" height="28" rx="8" fill="#2B6FE5" ${HGK(5)}/></g>` : ''}` + gfStarBurst(t, tPoke, 1150, 430, { n: 8, d: 0.4 });
    const bk = gfIn(t, tBook - 0.1);
    if (bk > 0.01) g += `<g transform="translate(980 440) scale(${f1(bk * 100) / 100}) rotate(-4)"><rect x="-130" y="-170" width="260" height="340" rx="10" fill="#7A3A2A" ${HGK(7)}/><rect x="-108" y="-148" width="216" height="296" rx="6" fill="none" stroke="#F2C14E" stroke-width="4"/>${hgT(0, -40, '주어진', 46, '#FFE6A0', { serif: 1 })}${hgT(0, 20, '시간', 46, '#FFE6A0', { serif: 1 })}${hgT(0, 110, '1991', 30, '#F2C14E', { w: 700 })}</g>`;
    const gk = gfIn(t, tGiftW - 0.1);
    if (gk > 0.01) g += `<g transform="translate(1440 560) scale(${f1(gk * 100) / 100})">${hgGift(1.3, 'Gift', t)}</g>` + gfChipAt(t, tGiftW, 1440, 300, '진정한 증여', { size: 44, icon: 'heart', bg: '#fff' });
    if (t >= tSharp - 0.15) { const u = clamp((t - tSharp + 0.15) / 0.35, 0, 1); g += `<path d="M${f1(1200 + 500 * u)} ${f1(300 + 520 * u)} L${f1(1150 + 500 * u)} ${f1(350 + 520 * u)}" stroke="#fff" stroke-width="18" stroke-linecap="round" opacity="${f1(1 - u)}"/>` + gfChipAt(t, tSharp, 980, 760, '날카로운 논리', { size: 40, bg: '#fff' }); } }
  // g4: 주면서 계산이 섞이면 → 경제적 교환
  const ZX = 560, FX = 1300, ZY = 890;
  if (t >= L4.t0 - 0.3) { const ink = emE(t, L4.t0 - 0.3, L4.t0 + 0.2), give = emE(t, tGive, tGive + 0.7), flip = emE(t, tFall - 0.15, tFall + 0.15), morph = flip > 0.5;
    const loopOn = t >= L5.t0 - 0.2;
    g += `<g opacity="${hgOp(ink)}">`;
    g += shadow(FX, ZY + 2, 68, 0.3) + hgFriend({ t, seed: 9, x: FX, y: ZY, s: 0.95, turn: -0.4, look: [-0.8, 0.1], ex: emEx(loopOn ? (t > tOut ? 'z반짝' : 'z기본') : !morph ? 'z빵긋' : 'z당황'), pose: A2.pose({ hL: [118, 330], hR: [282, 330] }) });
    const hand = loopOn ? [282, 330] : [lerp(282, 380, give), lerp(330, 300, give)];
    g += shadow(ZX, ZY + 2, 68, 0.3) + hgZ({ t, seed: 3, x: ZX, y: ZY, s: 0.95, turn: 0.4, look: [0.8, 0], ex: emEx(t < tB1 ? 'z빵긋' : !morph ? 'z히죽' : 'z민망'), pose: A2.pose({ hL: [lerp(118, 330, give), lerp(330, 300, give)], hR: hand, reach: { L: 1.4, R: 1.4 } }) });
    if (!loopOn) { const hw = gfHand(ZX, ZY, 0.95, [355, 300]), bx = hw[0] + 20, by = hw[1] - 30, sx = Math.abs(Math.cos(flip * Math.PI));
      g += `<g transform="translate(${f1(bx)} ${f1(by)}) scale(${f1(sx * 100) / 100} 1)">${morph ? hgTag(1, '₩ 교환') : hgGift(0.9, '', t)}</g>`;
      if (t >= tFall) g += `<g transform="translate(${f1(bx + 100)} ${f1(by - 200)})">${gfStamp(t, tFall + 0.1, '경제적 교환', { size: 44, rot: -6 })}</g>`; }
    g += `</g>`;
    if (!loopOn) { g += emThink(t, tB1 - 0.05, 520, 270, 560, 130, hgT(0, 14, '"나중에 돌려받겠지"', 40, '#141414'), { t1: tB2 - 0.1, from: [ZX - 20, 470] });
      g += emThink(t, tB2 - 0.05, 520, 270, 620, 130, hgT(0, 14, '"고맙다는 말은 듣겠지"', 40, '#141414'), { t1: tFall + 0.6, from: [ZX - 20, 470] });
      if (t >= tPct - 0.2 && t < L5.t0) { const pk = gfIn(t, tPct - 0.2); g += `<g transform="translate(1040 150) scale(${f1(pk * 100) / 100})"><rect x="-200" y="-50" width="400" height="100" rx="18" fill="#fff" ${HGK(5)}/>${hgT(-180, -10, '보상의 계산', 28, '#555', { a: 'start', w: 800 })}<rect x="-180" y="12" width="360" height="22" rx="11" fill="#EEE" ${HGK(3)}/><rect x="-178" y="14" width="${f1(3 + 4 * Math.abs(Math.sin(t * 8)))}" height="18" rx="9" fill="#E5484D"/>${hgT(184, -10, '0.1%', 32, '#E5484D', { a: 'end' })}</g>`; } }
    // g5: 주고받는 고리가 끊어지고, 선물이 밖으로
    if (loopOn) { const lk = gfIn(t, L5.t0 - 0.2), cut = emE(t, tCut - 0.1, tCut + 0.3), R = 190, LX = 930, LY = 470;
      let arc = ''; const gap = 40 * cut;
      arc += `<path d="M${LX - R} ${LY} A${R} ${R} 0 0 1 ${LX + R} ${LY}" fill="none" stroke="#9AA3B8" stroke-width="16" stroke-dasharray="${gap > 1 ? `${f1(Math.PI * R / 2 - gap)} ${f1(2 * gap)} 999` : '0'}"/><path d="M${LX + R} ${LY} A${R} ${R} 0 0 1 ${LX - R} ${LY}" fill="none" stroke="#9AA3B8" stroke-width="16"/>` +
        `<path d="M${LX + R - 18} ${LY - 30} L${LX + R} ${LY + 4} L${LX + R + 22} ${LY - 28}" fill="none" stroke="#9AA3B8" stroke-width="14" stroke-linecap="round"/><path d="M${LX - R + 18} ${LY + 30} L${LX - R} ${LY - 4} L${LX - R - 22} ${LY + 28}" fill="none" stroke="#9AA3B8" stroke-width="14" stroke-linecap="round"/>` +
        hgT(LX - R - 10, LY + 90, '주고', 34, '#555', { w: 800 }) + hgT(LX + R + 10, LY + 90, '받고', 34, '#555', { w: 800 });
      g += `<g transform="translate(${LX} ${LY}) scale(${f1(lk * 100) / 100}) translate(${-LX} ${-LY})">${arc}${gfChipAt(t, tLoop - 0.1, LX, LY - R - 60, '등가교환의 순환 고리', { size: 36, bg: '#fff' })}</g>`;
      if (t >= tCut) g += gfStarBurst(t, tCut, LX, LY - R, { n: 8, d: 0.45, cols: ['#F7C948', '#fff'] });
      if (t >= tOut - 0.3) { const u = emE(t, tOut - 0.3, tOut + 0.9), fh = gfHand(FX, ZY, 0.95, [118, 330]), x = lerp(LX, fh[0] - 6, u), y = lerp(LY - R, fh[1] - 46, u) - 160 * Math.sin(Math.PI * u); g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(110 - 50 * u)}" fill="url(#hgGlowG)"/><g transform="translate(${f1(x)} ${f1(y)})">${hgGift(lerp(0.7, 0.55, u), '', t)}</g>` + gfChipAt(t, tOut, 960, 800, '돌려받을 계산 없이', { size: 38, bg: '#FFF3C4' }); } } }
  const k = emE(t, s0, L5.t1);
  return { g, over: hgHud(t, 1, { crack: 0.25 * emE(t, tCut, tCut + 0.5) }), cam: [960, lerp(540, 520, k), lerp(1, 1.04, k)] }; };

/* g6~g9: 긴 여행 끝의 답 — 10을 받아 내 1을 더해 11로 */
function hgDuskBg(t, scroll = 0) { let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#FFD3A0"/><rect x="-400" y="300" width="2720" height="600" fill="#FFC285" opacity=".7"/><circle cx="1500" cy="430" r="150" fill="#FFF1C9"/><circle cx="1500" cy="430" r="360" fill="url(#hgSun)" opacity=".7"/>`;
  for (let i = 0; i < 6; i++) { const x = ((i * 520 - scroll * 0.4) % 3120 + 3120) % 3120 - 600; g += `<path d="M${x} 880 Q${x + 260} ${560 + 60 * (i % 2)} ${x + 520} 880 Z" fill="${i % 2 ? '#E8A06A' : '#D98C5A'}"/>`; }
  g += `<rect x="-400" y="880" width="2720" height="600" fill="#B9774A"/><path d="M-400 880 H2320" stroke="#141414" stroke-width="5"/>`;
  for (let i = 0; i < 14; i++) { const x = ((i * 200 - scroll) % 2800 + 2800) % 2800 - 400; g += `<rect x="${x}" y="940" width="110" height="14" rx="7" fill="#D99A6A"/>`; }
  return g; }
const hgOrbN = (x, y, n, k = 1, col = '#FFD84A') => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * 100) / 100})"><circle r="${n > 10 ? 96 : 80}" fill="url(#hgGlowG)"/><circle r="${n > 10 ? 50 : 42}" fill="${col}" ${HGK(5)}/>${hgT(0, 14, String(n), n > 10 ? 44 : 38, '#5A3A00')}</g>`;
const hgEmber = (x, y, k = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * 100) / 100})"><circle r="40" fill="url(#hgGlowG)"/><path d="M0 -26 C12 -10 16 0 11 12 C7 22 -7 22 -11 12 C-16 0 -9 -9 0 -26 Z" fill="#FF9A3C" ${HGK(4)}/>${hgT(0, 52, '+1', 30, '#C8463A', { st: '#fff', sw: 6 })}</g>`;
EM.hgplus = (t, lt, a) => { const s0 = emS0('hgplus'), L6 = emL1('g6'), L7 = emL1('g7'), L8 = emL1('g8'), L9 = emL1('g9');
  const tAns = hgA('g6', ['답이', '답'], 0.75), tAl = hgA('g7', ['알폰스'], 0.25), tNew = hgA('g7', ['새로운'], 0.55);
  const tWrong = hgA('g8', ['틀렸어', '틀렸'], 0.15), tGet = hgA('g8', ['받으면'], 0.35), tMine = hgA('g8', ['더해서', '더해'], 0.55), tEl = hgA('g8', ['11로', '십일로', '십일', '10일로'], 0.68), tPass = hgA('g8', ['넘겨주는', '넘겨'], 0.88);
  const tCalc = hgA('g9', ['계산기', '계산'], 0.2), tBrk = hgA('g9', ['부수고', '부수'], 0.3), tPlus = hgA('g9', ['잉여', '인여'], 0.5), tFwd = hgA('g9', ['앞으로'], 0.85);
  const fwd = emE(t, tFwd - 0.2, tFwd + 1.5), walkIn = emE(t, s0, L6.t1 - 0.3), scroll = 600 * walkIn + 500 * fwd;
  let g = hgDuskBg(t, scroll);
  const BX = 700, ZX = 520, ZY = 900, P1 = 260, P2 = 1300, show = t >= L8.t0 - 0.4 ? emE(t, L8.t0 - 0.4, L8.t0) : 0;
  // 형제가 걸어 들어온다
  const wk = walkIn < 1 || (fwd > 0 && fwd < 1) ? gfWalk(t * 60) : null;
  // 받는 사람 · 건네받는 사람(g8)
  if (show > 0) { g += `<g opacity="${hgOp(show)}">` +
    shadow(P2, ZY + 2, 58, 0.3) + hgZ({ t, seed: 13, x: P2, y: ZY, s: 0.8, turn: -0.4, vest: '#B48BE8', vshade: 'rgba(60,0,90,0.2)', look: [-0.8, 0], ex: emEx(t < tPass + 0.4 ? 'z기본' : 'z반짝'), pose: A2.pose({ hL: t >= tPass ? [20, 300] : [118, 330], hR: [282, 330], reach: { L: 1.4 } }) }) + `</g>`; }
  const bHand = t >= tGet - 0.1 && t < tPass + 0.6 ? (t >= tPass ? [lerp(300, 420, emE(t, tPass, tPass + 0.4)), 300] : [300, 290]) : [282, 330];
  const zGive = t >= tGet - 0.45 && t < tGet + 0.15;
  g += shadow(lerp(ZX, ZX - 160, show), ZY + 2, 66, 0.3) + hgZ({ t, seed: 3, x: lerp(ZX, ZX - 160, show), y: ZY + (wk ? wk.dy : 0), s: 0.92, turn: 0.4, look: t < L7.t0 ? [0.8, -0.1] : [0.8, 0.1], ex: emEx(t < tAns ? 'z기본' : 'z반짝'), pose: wk ? wk.pose : A2.pose({ hR: zGive ? [380, 300] : [282, 330], reach: { R: 1.4 } }) });
  g += shadow(BX, ZY + 2, 52, 0.3) + hgBro({ t, seed: 7, x: BX, y: ZY + (wk ? wk.dy : 0), s: 0.76, turn: show ? 0 : 0.4, look: show ? [t < tPass ? -0.6 : 0.7, 0] : [0.8, -0.1], ex: emEx(t < tWrong ? 'z기본' : t < tPass ? 'z결심' : 'z빵긋'), pose: wk ? wk.pose : A2.pose({ hL: t >= tMine - 0.2 && t < tEl + 0.1 ? [200, 300] : [118, 330], hR: bHand, reach: { R: 1.4 } }) });
  const [ax, ay] = gfAbove(lerp(ZX, ZX - 160, show), ZY, 0.92, 0, -70); g += gfEmote(t, tAns, ax, ay, 'idea', { hold: 1.0 });
  g += gfChipAt(t, tNew - 0.1, 960, 240, '알폰스의 새로운 법칙', { size: 42, icon: 'bulb', bg: '#FFF3C4' }).replace('<g', `<g opacity="${hgOp(1 - emE(t, L8.t0 + 0.3, L8.t0 + 0.6))}"`);
  // 10 → (+1) → 11 → 다음 사람
  if (t >= tGet - 0.5 && t < L9.t0 + 0.6) { const h1 = gfHand(ZX - 160, ZY, 0.92, [380, 300]), hb = gfHand(BX, ZY, 0.76, [300, 290]), hb2 = gfHand(BX, ZY, 0.76, [420, 300]), h2 = gfHand(P2, ZY, 0.8, [20, 300]);
    const u1 = emE(t, tGet - 0.3, tGet + 0.15), u2 = emE(t, tPass, tPass + 0.5), merged = t >= tEl;
    let ox = lerp(h1[0], hb[0], u1), oy = lerp(h1[1], hb[1], u1) - 60 * Math.sin(Math.PI * u1) - 30; if (u2 > 0) { ox = lerp(hb[0], h2[0], u2); oy = lerp(hb[1], h2[1], u2) - 80 * Math.sin(Math.PI * u2) - 30; }
    const fadeO = 1 - emE(t, L9.t0, L9.t0 + 0.5);
    g += `<g opacity="${hgOp(fadeO)}">` + hgOrbN(ox, oy, merged ? 11 : 10, merged ? 1 + 0.15 * dzBump(t, tEl, tEl + 0.1, tEl + 0.2, tEl + 0.5) : 1);
    if (t >= tMine - 0.3 && t < tEl) { const ch = gfHand(BX, ZY, 0.76, [200, 300]), ue = emE(t, tMine - 0.3, tEl - 0.05), ex = lerp(BX, ox, ue), ey = lerp(ZY - 0.76 * 320, oy, ue); g += hgEmber(ex, ey, 1); }
    g += `</g>`;
    g += gfChipAt(t, tPass + 0.3, P2, 520, '다음 사람', { size: 32, bg: '#fff' }).replace('<g', `<g opacity="${hgOp(fadeO)}"`); }
  // g9: 닫힌 계산기(10 ⇄ 10)가 깨지고, +1들이 앞으로 흘러간다
  if (t >= tCalc - 0.3) { const ck = gfIn(t, tCalc - 0.3) * (t < tBrk ? 1 : 1 - emE(t, tBrk, tBrk + 0.2));
    if (ck > 0.01) g += hgWin(960, 330, 440, 200, ck, '닫힌 계산기', hgT(0, 50, '10 ⇄ 10', 64, '#9CFF9C'), { bg: '#121522', st: '#9AA3B8', tc: '#fff' });
    if (t >= tBrk) g += hgShards(t, tBrk, 960, 360, 0.8, true, 880) + gfStarBurst(t, tBrk, 960, 330, { n: 10, d: 0.5 });
    if (t >= tPlus - 0.2) for (let i = 0; i < 9; i++) { const u = ((t - tPlus) * 0.5 + i / 9) % 1; if (t - tPlus < i * 0.08) continue; g += hgEmber(lerp(500, 2000, u), 640 + 60 * Math.sin(u * 9 + i), 0.7 + 0.2 * Math.sin(i)); }
    if (t >= tFwd - 0.1) g += gfChipAt(t, tFwd, 960, 230, '세계가 앞으로 →', { size: 46, bg: '#FFF3C4' }); }
  const k = emE(t, s0, L9.t1);
  return { g, over: hgHud(t, 1, { crack: 0.25 + 0.5 * emE(t, tBrk, tBrk + 0.6), tb: tBrk }), cam: [lerp(900, 960, k), 540, lerp(1.05, 1.0, k)] }; };

/* g10~g18: 진리의 문 — 현자의 돌을 거절, 자기 문을 통행료로, 저울 문지기의 물음과 정답 */
function hgKeeper(x, y, s, t, o = {}) { // 저울 문지기(우리 인물): 금빛 저울 + 받침 꼭대기의 얼굴
  const sur = o.surprise || 0, sm = o.smile || 0, talk = o.talk || 0, mouth = Math.max(talk * (0.4 + 0.6 * Math.abs(Math.sin(t * 14))), 0.55 * sur);
  let g = hgScale(x, y, s, { tilt: o.tilt || 0, glow: o.glow || 0.3 });
  const fx = x, fy = y + (-330 - 96) * s, r = 84 * s;
  g += `<g transform="translate(${f1(fx)} ${f1(fy)}) scale(${s})"><circle r="84" fill="url(#hgGold)" ${HGK(7)}/><circle r="70" fill="#FFF0B8" opacity=".55"/>`;
  const ey = -14, er = 12 + 8 * sur;
  g += sm > 0.6 ? `<path d="M-46 ${ey + 4} Q-32 ${ey - 14} -18 ${ey + 4} M18 ${ey + 4} Q32 ${ey - 14} 46 ${ey + 4}" fill="none" stroke="#141414" stroke-width="8" stroke-linecap="round"/>` : `<ellipse cx="-32" cy="${ey}" rx="${f1(er * 0.8)}" ry="${f1(er)}" fill="#141414"/><ellipse cx="32" cy="${ey}" rx="${f1(er * 0.8)}" ry="${f1(er)}" fill="#141414"/><circle cx="-28" cy="${ey - 4}" r="4" fill="#fff"/><circle cx="36" cy="${ey - 4}" r="4" fill="#fff"/>`;
  if (sur > 0.3) g += `<path d="M-54 -44 Q-34 -66 -12 -52 M54 -44 Q34 -66 12 -52" fill="none" stroke="#141414" stroke-width="7" stroke-linecap="round"/>`;   /* 놀람: 둥글게 치켜든 눈썹 */
  g += sm > 0.3 ? `<path d="M-40 26 Q0 ${f1(26 + 50 * sm)} 40 26 Z" fill="#7A1E1E" ${HGK(6)}/>` : `<ellipse cx="0" cy="34" rx="${f1(16 + 10 * mouth)}" ry="${f1(4 + 18 * mouth)}" fill="#7A1E1E" ${HGK(5)}/>`;
  return g + `</g>`; }
function hgSand(t, t0, x, y, w, h) { if (t < t0) return ''; const u = t - t0; let g = ''; for (let i = 0; i < 90; i++) { const px = x - w / 2 + hash(i * 1.7) * w, py = y - h + hash(i * 2.9) * h, d = u - hash(i * 4.1) * 0.6; if (d < 0) continue; const yy = py + 260 * d * d + 40 * d, xx = px + (hash(i * 5.3) - 0.5) * 160 * d; if (yy > 880) continue; g += `<circle cx="${f1(xx)}" cy="${f1(yy)}" r="${f1(5 + 5 * hash(i))}" fill="#D8D2C2" opacity="${f1(clamp(1.4 - d, 0, 1))}"/>`; } return g; }
EM.hggate = (t, lt, a) => { const s0 = emS0('hggate'), L10 = emL1('g10'), L11 = emL1('g11'), L12 = emL1('g12'), L13 = emL1('g13'), L14 = emL1('g14'), L15 = emL1('g15'), L16 = emL1('g16'), L17 = emL1('g17'), LX = emL1('g17x'), L18 = emL1('g18');
  const tGate = hgA('g10', ['진리의', '진리'], 0.7), tBody = hgA('g11', ['육체'], 0.25), tStone = hgA('g11', ['현자의', '현자'], 0.62), tNo = hgA('g11', ['거부'], 0.88), tMine = hgA('g12', ['진리의', '진리'], 0.45), tToll = hgA('g12', ['통행료'], 0.8);
  const tSur = hgA('g13', ['놀라며', '놀라'], 0.65), tGrin = hgA('g15', ['씨익', '씩'], 0.3), tAll = hgA('g16', ['모두가', '모두'], 0.6), tSmile = hgA('g17', ['환하게', '환하'], 0.4), tAns = L18.t0;
  let g = hgWhiteBg(t);
  const crumble = t >= tAns + 0.1, DX = 1520;
  if (!crumble) g += hgDoor(DX, 880, 0.9, 1); else g += `<g opacity="${hgOp(1 - emE(t, tAns + 0.1, tAns + 0.9))}">${hgDoor(DX, 880, 0.9, 1)}</g>` + hgSand(t, tAns + 0.1, DX, 880, 540, 720);
  if (t >= tToll - 0.1 && !crumble) g += `<g transform="translate(${DX} 440) rotate(-8) scale(${f1(gfIn(t, tToll, 3.6, 0.4) * 100) / 100})"><rect x="-120" y="-44" width="240" height="88" rx="10" fill="#FFF1C4" ${HGK(6)}/><path d="M-120 -10 H120" stroke="#C8A27A" stroke-width="3" stroke-dasharray="8 6"/>${hgT(0, 26, '통행료', 46, '#C8463A')}</g>`;
  if (t >= tMine - 0.1 && !crumble) g += gfChipAt(t, tMine, DX, 200, '에드의 진리의 문 = 연금술', { size: 36, bg: '#fff' });
  // 되찾을 동생의 몸: 점선 윤곽 → 정답에서 색으로
  const restore = emE(t, tAns + 0.4, tAns + 1.2), BXp = 330;
  if (t >= tBody - 0.2) { const bk = gfIn(t, tBody - 0.2);
    g += `<g opacity="${f1(clamp(bk, 0, 1) * (0.35 + 0.65 * restore))}">${restore < 1 ? `<g filter="url(#hgGray)" opacity="${f1(1 - restore)}">${hgBro({ t, seed: 7, x: BXp, y: 880, s: 0.74, turn: 0.4, look: [0.8, 0], ex: emEx('z멍'), pose: A2.pose({}) })}</g>` : ''}${restore > 0 ? `<g opacity="${f1(restore)}">${hgBro({ t, seed: 7, x: BXp, y: 880, s: 0.74, turn: 0.4, look: [0.8, -0.2], ex: emEx('z반짝'), pose: t > tAns + 1.2 ? '만세' : A2.pose({}) })}</g>` : ''}</g>`;
    if (t < tStone) g += gfChipAt(t, tBody, BXp, 400, '되찾을 것: 동생의 몸', { size: 30, bg: '#fff' }); }
  // 현자의 돌 카드: 제로가 손바닥으로 밀어냄
  const ZX = 640, ZY = 880, push = emE(t, tNo - 0.2, tNo + 0.15);
  if (t >= tStone - 0.2 && t < L12.t0 + 0.5) { const ck = gfIn(t, tStone - 0.2), away = emE(t, tNo + 0.35, tNo + 1.0), x = lerp(900, 1500, away), y = lerp(430, -150, away);
    g += `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(-8 + 30 * away)}) scale(${f1(ck * (1 - 0.5 * away) * 100) / 100})" opacity="${f1(1 - away)}"><rect x="-150" y="-120" width="300" height="240" rx="20" fill="#2A0608" stroke="#FF4A4A" stroke-width="5"/><g transform="translate(0 -26)">${hgRedStone(0.8, t)}</g>${hgT(0, 86, '완벽한 거래 수단', 30, '#FFD6DC')}</g>`;
    if (t >= tNo) g += `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(30 * away)})" opacity="${f1(1 - away)}">${gfStamp(t, tNo + 0.05, '거부', { size: 54, rot: 10 })}</g>`; }
  // 저울 문지기
  const kk = gfIn(t, L13.t0 - 0.2), KX = 1000, rise = emE(t, L13.t0 - 0.2, L13.t0 + 0.5);
  if (kk > 0.01 && t < tAns + 1.4) { const talk = (t >= L14.t0 && t <= L14.t1) || (t >= L18.t0 && t <= L18.t1) ? 1 : 0, sur = t >= Math.min(tSur - 0.3, L13.t0 + 0.6) && t < L15.t0 ? 1 : 0, sm = t >= tSmile ? 1 : t >= L16.t1 ? 0.4 : 0;
    g += `<g opacity="${hgOp((1 - emE(t, tAns + 0.9, tAns + 1.4)))}">${hgKeeper(KX, lerp(1300, 880, rise), 0.78, t, { talk, surprise: sur, smile: sm, glow: 0.3 + 0.5 * sm, tilt: t >= tAns ? -10 * emE(t, tAns, tAns + 0.5) : 3 * Math.sin(t * 1.5) })}</g>`;
    if (t >= tSur && t < L15.t0) g += gfEmote(t, tSur, KX + 90, 880 - 0.78 * 520, 'bang', { hold: 0.9 }); }
  // 제로: 흑백 → 정답에서 색이 돌아옴
  const color = emE(t, tAns + 0.2, tAns + 1.0), turnDoor = t >= tMine - 0.2 && t < L13.t0 ? 1 : 0;
  const zex = t < tStone ? 'z진지' : t < tNo + 0.4 ? 'z결심' : t < tGrin ? 'z진지' : t < tAns ? 'z히죽' : 'z빵긋';
  const zpose = push > 0 && t < tNo + 0.6 ? A2.pose({ hR: [lerp(282, 400, push), lerp(330, 250, push)], reach: { R: 1.4 } }) : turnDoor ? A2.pose({ hR: [400, 280], reach: { R: 1.4 } }) : t > tAns + 0.8 ? '만세' : A2.pose({});
  const zopt = { t, seed: 4, x: ZX, y: ZY, s: 0.95, turn: 0.5, look: t < L13.t0 ? [0.9, -0.1] : [0.8, -0.3], ex: emEx(zex), pose: zpose };
  g += shadow(ZX, ZY + 2, 70, 0.25) + (color < 1 ? `<g opacity="${f1(1 - color)}">${hgZ(Object.assign({ gray: 1 }, zopt))}</g>` : '') + (color > 0 ? `<g opacity="${f1(color)}">${hgZ(zopt)}</g>` : '');
  // g16: 모두 — 제로 둘레에 떠오르는 사람들
  if (t >= tAll - 0.3) { const cols = ['#36B5C2', '#7CC47A', '#B48BE8', '#E8835A', '#5AA0E8']; let ring = '';
    cols.forEach((c, i) => { const k = gfIn(t, tAll - 0.3 + i * 0.08), an = Math.PI * (1.05 + i * 0.22), x = ZX + Math.cos(an) * 300, y = 480 + Math.sin(an) * 260; if (k > 0.01) ring += `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * 100) / 100})"><circle r="62" fill="#fff" ${HGK(5)}/><g transform="translate(0 52)">${emMini(0, 0, 0.75, { col: c })}</g></g>` + `<path d="M${f1(ZX)} 520 L${f1(x)} ${f1(y)}" stroke="#FFB347" stroke-width="5" stroke-dasharray="8 10" opacity="${f1(0.7 * k)}"/>`; });
    g += `<g opacity="${hgOp(1 - emE(t, tAns + 1.6, tAns + 2.2))}">${ring}</g>`; }
  // g17x: 정적 — 빛이 모인다 / g18: 정답
  let over = '';
  if (t >= LX.t0 - 0.2 && t < tAns + 0.3) over += gfRays(t, KX, 600, 700, '#FFE9A8', 16, 0.35 * emE(t, LX.t0 - 0.2, tAns), 6);
  if (t >= tAns) { over += gfConfetti(t, tAns + 0.05, { n: 48, d: 3.0 }) + `<rect width="1920" height="1080" fill="#fff" opacity="${f1(0.7 * dzBump(t, tAns - 0.02, tAns + 0.03, tAns + 0.08, tAns + 0.5))}"/>`;
    const w1 = gfIn(t, tAns + 0.7), w2 = gfIn(t, tAns + 1.1);
    over += hgWin(1360, 300, 560, 150, w1, '', hgT(0, 2, '스킬: 연금술', 40, '#fff') + hgT(0, 50, '영구 삭제', 30, '#FF8A8A') + `<path data-qa="cover" d="M-140 -10 H140" stroke="#FF4A4A" stroke-width="6"/>`, { bg: '#2A0608', st: '#FF4A4A' });
    over += hgWin(1360, 480, 560, 150, w2, '', hgT(0, 2, '대체 스탯: 연결된 사람들', 38, '#fff') + hgT(0, 50, '측정 불가 ∞', 34, '#FFE6A0'), { bg: '#3A1E08', st: '#FFB347' }); }
  const k = emE(t, L13.t0, L17.t1), sh = gfShake(t, tAns, 14, 0.4), zoom = dzBump(t, L15.t0 - 0.2, L15.t0 + 0.3, L16.t1, L16.t1 + 0.4);
  return { g, over: over + hgHud(t, 1, { crack: 0.75 + 0.25 * emE(t, tAns, tAns + 0.3), broke: t > tAns + 0.35 ? 1 : 0, tb: tAns, tb2: tAns + 0.35 }), cam: [lerp(lerp(960, 900, k), 960, zoom) + sh[0], lerp(540, 525, zoom) + sh[1], lerp(lerp(1, 1.03, k), 1.1, zoom)] }; };

/* g19~g20: 모든 걸 삼키려던 쪽은 파멸, 힘을 내려놓은 쪽은 연결 */
EM.hgfather = (t, lt, a) => { const s0 = emS0('hgfather'), L19 = emL1('g19'), L20 = emL1('g20'), tGod = hgA('g19', ['신이'], 0.1), tEat = hgA('g19', ['삼키려', '삼키'], 0.35), tRuin = hgA('g19', ['파멸'], 0.85), tDown = hgA('g20', ['내려놓고', '내려놓'], 0.25), tLink = hgA('g20', ['연결'], 0.6), tWin = hgA('g20', ['이겨낸', '이겨'], 0.9);
  let g = `<rect x="-400" y="-300" width="1360" height="1680" fill="url(#hgCrim)"/><rect x="960" y="-300" width="1360" height="1680" fill="#FFF4E2"/><circle cx="1440" cy="420" r="520" fill="url(#hgSun)" opacity=".55"/><path d="M960 -300 V1400" stroke="#141414" stroke-width="6"/><rect x="-400" y="880" width="1360" height="600" fill="#0E0306"/><rect x="960" y="880" width="1360" height="600" fill="#EAD9BC"/><path d="M-400 880 H2320" stroke="#141414" stroke-width="5"/>`;
  // 왼쪽: 그림자 + 커지는 붉은 돌 → 파멸
  const ruin = emE(t, tRuin, tRuin + 0.5), grow = emE(t, tEat, tRuin);
  if (ruin < 1) g += `<g opacity="${f1(1 - ruin)}" transform="translate(${f1(gfShake(t, tRuin - 0.4, 10, 0.4)[0])} ${f1(60 * ruin)})">${hgShadowMan(420, 880, 0.95, t, { seed: 6 })}<g transform="translate(640 ${f1(470 - 40 * grow)})">${hgRedStone(0.9 + 1.0 * grow, t)}</g></g>`;
  if (t >= tRuin) g += hgShards(t, tRuin, 560, 600, 1.2, false, 880).replace(/url\(#hgGold\)/g, '#E0283A') + gfStarBurst(t, tRuin, 600, 500, { n: 12, d: 0.6, cols: ['#E0283A', '#FF8A8A'] });
  g += gfChipAt(t, tGod - 0.1, 480, 200, '신이 되려던 아버지', { size: 36, bg: '#FFE6EC' });
  if (t >= tRuin + 0.1) g += `<g transform="translate(480 380)">${gfStamp(t, tRuin + 0.2, '파멸', { size: 60, rot: -8 })}</g>`;
  // 오른쪽: 힘을 내려놓은 제로 + 연결된 사람들
  const ZX = 1440, ZY = 880, people = [[1130, '#36B5C2', 0.7, 'bro'], [1760, '#7CC47A', 0.8, 'fr'], [1240, '#B48BE8', 0.6], [1660, '#E8835A', 0.6]];
  const lk = emE(t, tLink - 0.2, tLink + 0.8);
  people.forEach(([x, c, s, kind], i) => { const k = gfIn(t, L20.t0 + i * 0.12); if (k < 0.02) return;
    g += `<path d="M${ZX} ${ZY - 300} Q${(ZX + x) / 2} ${ZY - 460} ${x} ${ZY - 300 * s}" fill="none" stroke="#FFB347" stroke-width="7" stroke-dasharray="${f1(600 * lk)} 999" opacity=".9"/>`;
    g += `<g transform="translate(${x} ${ZY}) scale(${f1(k * 100) / 100}) translate(${-x} ${-ZY})">${kind === 'bro' ? hgBro({ t, seed: 7, x, y: ZY, s, turn: 0.3, look: [0.6, -0.2], ex: emEx('z빵긋'), pose: A2.pose({}) }) : kind === 'fr' ? hgFriend({ t, seed: 9, x, y: ZY, s, turn: -0.3, look: [-0.6, -0.2], ex: emEx('z빵긋'), pose: A2.pose({}) }) : emMini(x, ZY - 4, 1.6, { col: c })}</g>`; });
  g += shadow(ZX, ZY + 2, 66, 0.3) + hgZ({ t, seed: 4, x: ZX, y: ZY, s: 0.92, turn: 0, look: [0, -0.2], ex: emEx(t < tDown ? 'z기본' : 'z빵긋'), pose: t > tWin ? '만세' : A2.pose({}) });
  g += gfChipAt(t, tLink, 1440, 230, '계산할 수 없는 연결', { size: 38, icon: 'heart', bg: '#fff' });
  if (t >= tWin) g += `<g transform="translate(1720 330)">${gfStamp(t, tWin + 0.05, '정답', { size: 60, col: '#2FB36B', rot: 8 })}</g>` + gfConfetti(t, tWin + 0.1, { x: 1440, w: 900, n: 30 });
  return { g, over: hgHud(t, 1, { crack: 1, broke: 1 }), cam: [960, 540, 1 + 0.03 * emE(t, s0, L20.t1)] }; };

/* ---------- 5막 ---------- */
EM.hgwork = (t, lt, a) => { const s0 = emS0('hgwork'), L1 = emL1('e1'), L2 = emL1('e2'), tAll = hgA('e1', ['퍼주기'], 0.35), tHogu = hgA('e1', ['호구'], 0.7), tWork = hgA('e2', ['계약'], 0.2), tKnife = hgA('e2', ['칼'], 0.6);
  let g = hgCafeBg(t);
  const ZX = 560, ZY = 900, give = emE(t, tAll - 0.2, tHogu);
  // 상자 더미가 줄어든다(손이 상자를 하나씩 건넴)
  const n = Math.max(0, 6 - Math.floor(give * 6)); for (let i = 0; i < n; i++) g += `<g transform="translate(${360 + (i % 3) * 70} ${880 - Math.floor(i / 3) * 62})"><rect x="-32" y="-60" width="64" height="60" rx="8" fill="#D7A86E" ${HGK(4)}/></g>`;
  for (let i = 0; i < 4; i++) { const x = 900 + i * 150, k = gfIn(t, L1.t0 + i * 0.1); g += `<g opacity="${hgOp(k * (1 - emE(t, L2.t0 - 0.2, L2.t0 + 0.2)))}">${emMini(x, 900, 1.5, { col: ['#E8835A', '#5AA0E8', '#9B7FE0', '#5AC48A'][i], arm: Math.sin(t * 6 + i) > 0 ? 1 : 0.4 })}</g>`; }
  const hs = Math.sin(t * 9) * 0.5 + 0.5, hand = give > 0 && give < 1 ? [lerp(282, 400, hs), 300] : [282, 330];
  g += shadow(ZX, ZY + 2, 70, 0.3) + hgZ({ t, seed: 3, x: ZX, y: ZY, s: 0.95, turn: 0.4, look: [0.8, 0], ex: emEx(t < tHogu ? 'z빵긋' : 'z멘붕'), pose: A2.pose({ hR: hand, reach: { R: 1.4 } }), headFx: t >= tHogu + 0.1 ? `<g transform="translate(200 40) rotate(-8) scale(${f1(gfIn(t, tHogu + 0.1, 3.6, 0.4) * 100) / 100})"><rect x="-70" y="-30" width="140" height="60" rx="10" fill="#FFE14A" stroke="#141414" stroke-width="6"/><text x="0" y="16" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="38">호구</text></g>` : '' });
  // e2: 계약서 + 저울(일은 칼같이)
  if (t >= L2.t0 - 0.3) { const ck = gfIn(t, L2.t0 - 0.3);
    g += `<g transform="translate(1320 520) scale(${f1(ck * 100) / 100})"><rect x="-200" y="-260" width="400" height="520" rx="14" fill="#fff" ${HGK(6)}/>${hgT(0, -190, '계약서', 52, '#1C2236')}${[0, 1, 2, 3].map(i => `<path d="M-150 ${-120 + i * 50} H150" stroke="#C3C9D6" stroke-width="6"/>`).join('')}<g transform="translate(0 120)">${hgScaleIcon(1.6)}</g>${hgT(0, 230, '10 = 10', 44, '#2FB36B')}</g>`;
    if (t >= tKnife - 0.1) { const u = emE(t, tKnife - 0.1, tKnife + 0.25); g += `<path d="M1110 ${f1(260 + 0 * u)} L${f1(1110 + 420 * u)} 260" stroke="#2B6FE5" stroke-width="8" stroke-linecap="round"/>` + gfChipAt(t, tKnife, 1320, 860, '일 · 계약은 칼같이 ✓', { size: 38, bg: '#E6FFEE' }); } }
  const k = emE(t, s0, L2.t1);
  return { g, over: hgHud(t, 1, { crack: 1, broke: 1 }), cam: [lerp(800, 1000, emE(t, L2.t0 - 0.4, L2.t0 + 0.4)), 540, 1.03] }; };

EM.hgpush = (t, lt, a) => { const s0 = emS0('hgpush'), L3 = emL1('e3'), L4 = emL1('e4'), tLove = hgA('e3', ['아끼는'], 0.3), tPush = hgA('e3', ['치워볼', '치워'], 0.8), tDeal = hgA('e4', ['거래처'], 0.65), tMine = hgA('e4', ['내'], 0.82);
  let g = hgCafeBg(t) + hgTable() + hgCup(860, 650, 0.9) + hgCup(1100, 650, 0.9);
  const warm = emE(t, tPush, tPush + 1.2); g += `<circle cx="960" cy="420" r="700" fill="url(#hgSun)" opacity="${f1(0.45 * warm)}"/>`;
  const ZX = 640, FX = 1280, ZY = 900, push = emE(t, tPush - 0.25, tPush);
  g += shadow(FX, ZY + 2, 70, 0.3) + hgFriend({ t, seed: 9, x: FX, y: ZY, s: 0.98, turn: -0.4, look: [-0.8, 0], ex: emEx(t < tPush ? 'z기본' : 'z빵긋'), pose: A2.pose({}) });
  g += `<path d="M${ZX + 40} 640 Q960 ${600 + 14 * Math.sin(t * 3)} ${FX - 40} 640" fill="none" stroke="#FF7EB6" stroke-width="${f1(4 + 6 * warm)}" opacity="${f1(0.3 + 0.7 * warm)}"/>`;
  g += shadow(ZX, ZY + 2, 70, 0.3) + hgZ({ t, seed: 3, x: ZX, y: ZY, s: 0.98, turn: 0.4, look: [0.8, -0.1], ex: emEx(t < tLove ? 'z진지' : t < tPush ? 'z결심' : 'z빵긋'), pose: A2.pose({ hR: push > 0 && push < 1 ? [lerp(282, 430, push), lerp(330, 200, push)] : [282, 330], reach: { R: 1.5 } }) });
  // 손이 밀어낸 UI(계산기 + 저울): 오른쪽 위로 휙
  let ui = ''; const gone = emE(t, tPush, tPush + 0.45), uk = gfIn(t, L3.t0 - 0.2);
  if (gone < 1 && uk > 0.01) { const x = lerp(900, 2300, easeIn(gone)), y = lerp(330, 0, easeIn(gone)); ui += `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(40 * gone)}) scale(${f1(uk * 100) / 100})" opacity=".95"><g transform="translate(-120 0)">${hgCalcHead(0, 0, 0.9, t)}</g><g transform="translate(110 70)">${hgScaleIcon(2.4)}</g></g>`; }
  // e4: 완벽한 거래의 끝 — 명함 ×99, 내 편 0
  if (t >= L4.t0 - 0.2) { const pk = gfIn(t, L4.t0 - 0.2), cnt = Math.min(99, Math.floor(3 + 96 * emE(t, L4.t0, tDeal + 0.3)));
    let inner = hgT(-150, -80, '완벽한 거래만 하면', 34, '#C9D0E0', { w: 800 }).replace('x="-150"', 'x="0"');
    inner += `<g transform="translate(-150 40)">${[0, 1, 2, 3, 4].map(i => `<rect x="${-70 + i * 4}" y="${-40 - i * 8}" width="140" height="80" rx="8" fill="#fff" ${HGK(4)}/>`).join('')}${hgT(0, 92, `거래처 ×${cnt}`, 38, '#E8ECF5')}</g>`;
    inner += `<g transform="translate(150 30)"><path d="M0 40 C-60 0 -54 -50 -20 -54 C-4 -56 0 -40 0 -34 C0 -40 4 -56 20 -54 C54 -50 60 0 0 40 Z" fill="none" stroke="#9AA3B8" stroke-width="6" stroke-dasharray="10 8"/>${hgT(0, 104, t >= tMine ? '내 편 0' : '내 편 …', 40, '#FF6B70')}</g>`;
    ui += hgWin(960, 310, 580, 340, pk, '', inner, { bg: '#121522', st: '#9AA3B8' }); }
  const k = emE(t, s0, L4.t1);
  return { g, over: ui + hgHud(t, 1, { crack: 1, broke: 1 }), cam: [lerp(900, 960, k), 540, lerp(1.08, 1.0, k)] }; };

/* e5~e6: 노을 기차역 — 받은 10에 내 1을 얹어 11로 건넨다(첫머리의 '재료 10' 상자가 선물로 돌아옴) */
function hgStationBg(t) { let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#FFB98A"/><rect x="-400" y="250" width="2720" height="700" fill="#FFD3A0" opacity=".8"/><circle cx="1420" cy="560" r="170" fill="#FFF1C9"/><circle cx="1420" cy="560" r="480" fill="url(#hgSun)"/>`;
  g += `<g ${HGK(6)}><rect x="-300" y="120" width="2520" height="40" fill="#8A5A3A"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${-200 + i * 460}" y="160" width="26" height="720" fill="#8A5A3A"/>`).join('')}<rect x="200" y="210" width="320" height="90" rx="12" fill="#2B5D4A"/></g>${hgT(360, 270, '다음 역 →', 44, '#fff')}`;
  g += `<rect x="-400" y="820" width="2720" height="70" fill="#D8C2A0" stroke="#141414" stroke-width="6"/><path d="M-400 856 H2320" stroke="#FFE14A" stroke-width="10" stroke-dasharray="40 30"/><rect x="-400" y="890" width="2720" height="600" fill="#6B5A4A"/><path d="M-400 960 H2320 M-400 1010 H2320" stroke="#3A2E24" stroke-width="10"/>`;
  return g; }
EM.hgplatform = (t, lt, a) => { const s0 = emS0('hgplatform'), L5 = emL1('e5'), L6 = emL1('e6');
  const tGet = hgA('e5', ['받았을', '받았'], 0.18), tCalc = hgA('e5', ['계산기'], 0.35), tQuiet = hgA('e5', ['조용히'], 0.55), tMine = hgA('e5', ['얹어'], 0.68), tEl = hgA('e5', ['11로', '십일로', '십일'], 0.75), tBack = hgA('e5', ['돌려주는', '돌려'], 0.85), tFool = hgA('e5', ['어리석음'], 0.95);
  const tCold = hgA('e6', ['차가운'], 0.12), tOnly = hgA('e6', ['유일한'], 0.45), tHeart = hgA('e6', ['마음'], 0.92);
  let g = hgStationBg(t);
  const FX = 300, ZX = 760, BX = 1200, ZY = 820;
  // 친구가 상자(10)를 건넴 → 제로 → (+1) → 11 → 동생
  const u1 = emE(t, tGet - 0.4, tGet + 0.1), u2 = emE(t, tBack - 0.1, tBack + 0.45), merged = t >= tEl;
  const fH = gfHand(FX, ZY, 0.86, [390, 300]), zL = gfHand(ZX, ZY, 0.92, [20, 300]), zR = gfHand(ZX, ZY, 0.92, [390, 300]), bH = gfHand(BX, ZY, 0.74, [20, 300]);
  const bHand = [lerp(20, 120, emE(t, tBack + 0.8, tBack + 1.4)), lerp(300, 400, emE(t, tBack + 0.8, tBack + 1.4))];
  const zHands = t < tGet + 0.1 ? [lerp(118, 20, u1), lerp(330, 300, u1)] : null;
  g += shadow(FX, ZY + 2, 62, 0.3) + hgFriend({ t, seed: 9, x: FX, y: ZY, s: 0.86, turn: 0.4, look: [0.8, 0], ex: emEx('z빵긋'), pose: A2.pose({ hR: t >= L5.t0 - 0.5 && t < tGet + 0.2 ? [390, 300] : [282, 330], reach: { R: 1.5 } }) });
  const zpose = t < tGet + 0.1 ? A2.pose({ hL: zHands, reach: { L: 1.5 } }) : t < tBack + 0.5 ? A2.pose({ hL: t >= tMine - 0.3 && t < tEl ? [200, 300] : [160, 300], hR: [lerp(260, 390, u2), 300], reach: { R: 1.5 } }) : A2.pose({});
  g += shadow(ZX, ZY + 2, 66, 0.3) + hgZ({ t, seed: 3, x: ZX, y: ZY, s: 0.92, turn: t < tGet + 0.2 ? -0.4 : 0.4, look: t < tGet + 0.2 ? [-0.8, 0] : [0.8, 0], ex: emEx(t < tCalc ? 'z빵긋' : t < tMine ? 'z기본' : 'z빵긋'), pose: zpose });
  g += shadow(BX, ZY + 2, 52, 0.3) + hgBro({ t, seed: 7, x: BX, y: ZY, s: 0.74, turn: -0.4, look: [-0.8, 0], ex: emEx(t < tBack + 0.4 ? 'z기본' : 'z반짝'), pose: A2.pose({ hL: t >= tBack - 0.3 ? bHand : [118, 330], reach: { L: 1.5 } }) });
  if (t >= L5.t0 - 0.5) { let bx, by;
    if (t < tGet + 0.1) { bx = lerp(fH[0], zL[0], u1); by = lerp(fH[1], zL[1], u1) - 50 * Math.sin(Math.PI * u1); }
    else if (t < tBack - 0.1) { const mid = gfHand(ZX, ZY, 0.92, [210, 300]); bx = mid[0]; by = mid[1]; }
    else if (t < tBack + 0.45) { const mid = gfHand(ZX, ZY, 0.92, [210, 300]); bx = lerp(mid[0], bH[0], u2); by = lerp(mid[1], bH[1], u2) - 60 * Math.sin(Math.PI * u2); }
    else { const hb = gfHand(BX, ZY, 0.74, bHand); bx = hb[0]; by = hb[1]; }
    const fadeB = 1;      /* 동생이 받은 11 상자는 끝까지 손에 든다(사라지지 않게) */
    g += `<g opacity="${hgOp(fadeB)}">` + (merged && t < tBack + 0.8 ? `<circle cx="${f1(bx)}" cy="${f1(by - 40)}" r="120" fill="url(#hgGlowG)"/>` : '') + `<g transform="translate(${f1(bx)} ${f1(by + 50)})">${merged ? hgCrate(0, 0, 0.8).replace('#8FD9F2', '#FFD84A').replace('>10<', '>11<').replace('>재료<', '>선물<') : hgCrate(0, 0, 0.8).replace('>재료<', '>선물<')}</g></g>`;
    if (t >= tMine - 0.4 && t < tEl) { const ue = emE(t, tMine - 0.4, tEl - 0.05), ch = [ZX, ZY - 0.92 * 300], mid = gfHand(ZX, ZY, 0.92, [210, 300]); g += hgEmber(lerp(ch[0], mid[0], ue), lerp(ch[1], mid[1] - 40, ue), 1); } }
  // 계산기를 두드리지 않음: 작은 계산기가 떴다가 사라짐
  if (t >= tCalc - 0.1 && t < tQuiet + 0.4) { const k = gfIn(t, tCalc - 0.1) * (1 - emE(t, tQuiet - 0.1, tQuiet + 0.3)); g += `<g opacity="${hgOp(k)}">${hgCalcHead(ZX + 160, 380, 0.6 * k, t)}</g>` + (t > tQuiet - 0.1 ? gfPuff(t, tQuiet, ZX + 160, 380, 0.8, '#fff') : ''); }
  if (t >= tFool - 0.1) g += gfChipAt(t, tFool, 760, 300, '어리석음 = +1', { size: 40, icon: 'heart', bg: '#FFF3C4' }).replace('<g', `<g opacity="${hgOp(1 - emE(t, L6.t0 + 0.4, L6.t0 + 0.8))}"`);
  // e6: 형제가 노을을 바라봄 + 새 법칙 팝업
  let ui = '';
  if (t >= L6.t0 - 0.2) { const w1 = gfIn(t, tCold), w2 = gfIn(t, tOnly);
    ui += hgWin(1600, 330, 460, 110, w1, '', hgT(0, 14, '등가교환 모드: OFF', 40, '#FFE6A0'), { bg: '#3A1E08', st: '#FFB347' });
    ui += hgWin(1600, 470, 460, 110, w2, '', hgT(0, 14, '새로운 법칙: 10 + 1 = 11', 38, '#fff'), { bg: '#3A1E08', st: '#FFB347' });
    if (t >= tHeart - 0.1) ui += gfChipAt(t, tHeart, 960, 210, '손해 볼 줄 아는 마음', { size: 44, icon: 'heart', bg: '#fff' }); }
  const nl = emE(t, L6.t0 + 0.2, L6.t0 + 0.8), k6 = emE(t, L6.t0 - 0.3, L6.t1 + 0.5);
  return { g, over: ui + (nl < 1 ? hgHud(t, 1 - nl, { crack: 1, broke: 1 }) : '') + (nl > 0 ? hgHud(t, nl, { newLaw: nl }) : ''), cam: [lerp(780, 980, k6), lerp(560, 520, k6), lerp(1.12, 1.02, k6)] }; };

/* e7~e8: 질문 카드 + 시청자가 채울 빈칸(5초) */
EM.hgask = (t, lt, a) => { const s0 = emS0('hgask'), L7 = emL1('e7'), L8 = emL1('e8'), tEq = hgA('e7', ['등가교환', '등가'], 0.3), tPlus = hgA('e7', ['플러스', '얹어주는'], 0.7);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#FFE2C2"/><circle cx="960" cy="540" r="800" fill="url(#hgSun)" opacity=".5"/>`;
  const card = (x, k, top, big, col, bg) => k <= 0.01 ? '' : `<g transform="translate(${x} 500) scale(${f1(k * 100) / 100})"><rect x="-300" y="-220" width="600" height="440" rx="30" fill="${bg}" ${HGK(7)}/>${hgT(0, -120, top, 44, col, { w: 800 })}${hgT(0, 40, big, 110, col)}</g>`;
  const end = emE(t, L8.t0 - 0.2, L8.t0 + 0.4);
  g += `<g opacity="${hgOp(1 - end)}">${card(560, gfIn(t, tEq - 0.1), '등가교환', '10 = 10', '#2B4A8A', '#E6F0FF')}${card(1360, gfIn(t, tPlus - 0.1), '+1을 얹는 관계', '10 + 1', '#B8560A', '#FFF3DC')}${hgT(960, 520, '또는', 50, '#8A6A3A')}</g>`;
  if (end > 0) { g += `<g opacity="${hgOp(end)}">${hgT(960, 300, '내 +1을 건넬 사람은?', 84, '#3A2410', { serif: 1 })}<path d="M560 560 H1360" stroke="#3A2410" stroke-width="6" stroke-dasharray="26 18"/>${hgEmber(960, 470, 1.6)}${hgT(960, 700, '댓글로 그 사람을 적어 주세요', 44, '#8A6A3A', { w: 800 })}</g>`; }
  return { g, over: hgHud(t, 1, { newLaw: 1 }), cam: [960, 540, 1 + 0.02 * (t - s0) / 6] }; };
