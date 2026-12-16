/* 모노노케 히메 편 — 2장(b) 장면: 증오라는 이름의 재앙신. 색: 채도가 빠진 밝은 잿빛 한지 + 붉은 점 하나(쇠구슬). 검게 칠하지 않는다. */
const MN_C2 = '2장 · 증오라는 재앙신';
const MN_GRAY = '#E8E6E1';
// 수묵 그림 속 작은 사람 · 나무 · 짐승(그림 안의 그림이라 아주 단순하게)
const mnPicMan = (x, y, s, col = MN.ink) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><circle cx="0" cy="-70" r="16" fill="none" stroke="${col}" stroke-width="5"/><path d="M0 -54 V-14 M0 -40 L-18 -24 M0 -40 L18 -24 M0 -14 L-12 12 M0 -14 L12 12" stroke="${col}" stroke-width="5" stroke-linecap="round" fill="none"/></g>`;
const mnPicTree = (x, y, s, col = MN.ink2) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M0 0 V-34" stroke="${col}" stroke-width="5"/><path d="M-22 -26 L0 -70 L22 -26 Z" fill="${col}" opacity=".8"/></g>`;
const mnPicBoar = (x, y, s, col = MN.ink2) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><ellipse cx="0" cy="-16" rx="28" ry="15" fill="${col}"/><path d="M-16 -4 V8 M14 -4 V8" stroke="${col}" stroke-width="5"/><path d="M26 -20 L36 -14" stroke="${col}" stroke-width="5"/></g>`;
function mnHangScroll(t, x, y, k, inner, title) { const h = lerp(40, 520, k), w = 360;
  return `<path d="M${x - w / 2 - 6} ${y - 30} L${x} ${y - 78} L${x + w / 2 + 6} ${y - 30}" fill="none" stroke="#6E5440" stroke-width="4"/><circle cx="${x}" cy="${y - 78}" r="8" fill="#5B4636"/>` +
    `<rect x="${x - w / 2 - 14}" y="${y - 34}" width="${w + 28}" height="18" rx="8" fill="#8C6B4A" ${mnK(3)}/><rect x="${x - w / 2}" y="${y - 18}" width="${w}" height="${f1(h)}" fill="#FBF7EE" ${mnK(3)}/>` +
    (k > 0.85 ? `<g opacity="${f1(prog(k, 0.85, 1))}">${inner}</g>` : '') + `<rect x="${x - w / 2 - 14}" y="${f1(y - 18 + h)}" width="${w + 28}" height="20" rx="9" fill="#8C6B4A" ${mnK(3)}/>` +
    (title && k > 0.9 ? mnTx(x, y + 470, title, 32, MN.ink, { w: 900 }) : ''); }

// b1 · b1b · b2 서재의 두 족자: 인간중심주의 / 생태중심주의 → 먹 한 방울이 떨어져 방이 잿빛으로
EM.mnscroll2 = (t, lt, a) => { const s0 = emS0('mnscroll2'), L1 = emL1('b1b'), L2 = emL1('b2');
  const tAn = mnA('b1b', ['인간중심', '인간 중심'], 0.3), tEco = mnA('b1b', ['생태중심', '생태 중심'], 0.85), tMiya = mnA('b2', ['미야자키', '미여'], 0.08), tGod = mnA('b2', ['재앙신', '제양', '향신'], 0.7);
  const gray = emE(t, tGod - 0.1, tGod + 1.6);
  let g = mnBg(mnLerpC('#F1EADB', MN_GRAY, gray)) + `<rect x="-700" y="-700" width="3320" height="1460" fill="${mnLerpC('#EFE6D3', '#E2E0DB', gray)}"/>`;
  for (let i = 0; i < 9; i++) g += `<path d="M${-300 + i * 300} -700 V760" stroke="${mnLerpC('#D9CDB3', '#CFCCC6', gray)}" stroke-width="4"/>`;
  g += `<rect x="-700" y="760" width="3320" height="1000" fill="${mnLerpC('#B8936A', '#A8A29A', gray)}"/>` + mnMotes(t, 960, 400, 1400, 600, 16, 31);
  const kL = emE(t, tAn - 0.5, tAn + 0.3), kR = emE(t, tEco - 0.5, tEco + 0.3);
  const inL = mnPicMan(620, 380, 2.2) + [0, 1, 2, 3].map(i => mnPicTree(500 + i * 80, 600, 0.7)) .join('');
  const ring = [0, 1, 2, 3, 4, 5].map(i => { const a = i / 6 * Math.PI * 2 - Math.PI / 2, x = 1300 + Math.cos(a) * 110, y = 470 + Math.sin(a) * 110; return i % 3 === 0 ? mnPicMan(x, y + 30, 0.8) : i % 3 === 1 ? mnPicTree(x, y + 30, 0.8) : mnPicBoar(x, y + 20, 0.8); }).join('');
  const inR = `<circle cx="1300" cy="470" r="110" fill="none" stroke="${MN.ink3}" stroke-width="4" stroke-dasharray="10 8"/>` + ring;
  g += mnHangScroll(t, 620, 200, kL, inL, '인간중심주의') + mnHangScroll(t, 1300, 200, kR, inR, '생태중심주의');
  // 먹 한 방울 → 바닥에서 번져 방이 잿빛으로
  if (t > tGod - 0.7) { const fall = prog(t, tGod - 0.7, tGod - 0.1); g += fall < 1 ? `<circle cx="960" cy="${f1(lerp(-40, 790, fall * fall))}" r="12" fill="${MN.ink}"/>` : mnBlot(960, 800, 900, emE(t, tGod - 0.1, tGod + 1.8), 41, { t, op: 0.32, sy: 0.25 }); }
  let ui = mnHud(t, MN_C2, { cloud: 0.8 }) + mnTag(t, mnA('b1', ['충돌'], 0.7) - 0.05, 960, 430, '두 생각의 충돌', { size: 40, t1: tAn - 0.3 }) + mnChapter(t, s0 + 0.1, '2장', '증오라는 이름의 재앙신', 1.7) + mnTag(t, tMiya, 960, 846, '미야자키 하야오 감독', { size: 30, t1: tGod + 0.4 });
  return { g, over: ui, cam: [960, 520, lerp(1.0, 1.06, prog(t, s0, L2.t1))] }; };

// b3 · b4 잿빛 숲의 멧돼지 신 → 붉은 쇠구슬 하나 → 상처에서 먹이 번져 형체 없는 재앙신으로
function mnGrayWood(t, seed = 1) { let g = mnBg(MN_GRAY) + `<rect x="-700" y="-700" width="3320" height="1500" fill="#ECEAE6"/>` + mnHills([[seed + 101, 600, 120, 'mnRgK', 0.35, 0]]);
  for (let i = 0; i < 9; i++) g += mnTree(-250 + i * 290, 860, 520 + 160 * hash(seed + i), '#8C9296', 0.55, seed + i, 0.6 * Math.sin(t * 0.8 + i), '#6E6A66');
  for (let i = 0; i < 5; i++) g += mnPine(-100 + i * 520, 900, 520 + 120 * hash(seed + i + 9), '#5E6468', 0.7, seed + i * 3, 0.5 * Math.sin(t * 0.7 + i));
  return g + `<rect x="-700" y="880" width="3320" height="900" fill="#D9D6D0"/>` + mnMists(t, [[300, 760, 600, 70, 20, 0.7], [1500, 820, 700, 70, 14, 0.6]]); }
EM.mnnago = (t, lt, a) => { const s0 = emS0('mnnago'), L3 = emL1('b3'), L4 = emL1('b4');
  const tNago = mnA('b3', ['나고'], 0.85), tShot = mnA('b4', ['쏜', '쇠구슬'], 0.15), tIn = mnA('b4', ['박힌'], 0.35), tPain = mnA('b4', ['고통'], 0.5), tGod = mnA('b4', ['재앙신', '제양', '향신'], 0.85);
  let g = mnGrayWood(t, 7);
  const bx = 1220, by = 880, bs = 1.45, hit = t > tIn, ink = emE(t, tIn, tGod + 0.4);
  // 숲을 지키던 신: 옅은 빛을 두른 큰 멧돼지(일반 동물 모습)
  g += `<ellipse cx="${bx}" cy="${by - 120}" rx="${f1(330 * (1 - ink))}" ry="${f1(200 * (1 - ink))}" fill="url(#mnMistG)" opacity="${f1(0.9 * (1 - ink))}"/>`;
  g += mnBoar(bx, by, bs, t * 0.15, { col: mnLerpC('#7D8A90', MN.ink, ink), flip: true, op: 1 });
  if (ink > 0.01) { g += mnBlot(bx + 40, by - 130, 260, ink, 51, { t, op: 0.85 * ink, sy: 0.65 });
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, L = 120 + 160 * ink, wv = 22 * Math.sin(t * 3 + i * 1.3);
      g += `<path d="M${f1(bx + 40)} ${by - 130} Q${f1(bx + 40 + Math.cos(a) * L * 0.5 + wv)} ${f1(by - 130 + Math.sin(a) * L * 0.5 - wv)} ${f1(bx + 40 + Math.cos(a) * L)} ${f1(by - 130 + Math.sin(a) * L * 0.6)}" fill="none" stroke="${MN.ink}" stroke-width="${f1(10 * ink)}" stroke-linecap="round" opacity="${f1(0.8 * ink)}"/>`; } }
  // 붉은 쇠구슬: 왼쪽에서 아주 느리게 날아와 박힘(이 장면의 유일한 색)
  if (t > tShot - 0.3) { const fl = emE(t, tShot - 0.3, tIn), px = lerp(-80, bx + 10, fl), py = lerp(640, by - 140, fl);
    g += fl < 1 ? `<path d="M${f1(px - 220 * fl)} ${f1(py + 30 * fl)} L${f1(px)} ${f1(py)}" stroke="${MN.red}" stroke-width="3" opacity=".35"/><circle cx="${f1(px)}" cy="${f1(py)}" r="11" fill="${MN.red}"/>` : `<circle cx="${bx + 10}" cy="${by - 140}" r="${f1(9 + 3 * Math.sin(t * 4))}" fill="${MN.red}"/>`; }
  let ui = mnHud(t, MN_C2, { cloud: 0.8 }) + mnTag(t, tNago - 0.1, bx, 360, '나고 · 숲을 지키던 멧돼지 신', { size: 32, t1: tShot }) + mnTag(t, tGod + 0.1, bx, 360, '재앙신', { size: 40 });
  const sh = hit ? 10 * Math.sin(t * 40) * (1 - emE(t, tIn, tIn + 0.4)) : 0;
  return { g, over: ui, cam: [lerp(1000, bx - 60, emE(t, L3.t0, tIn)) + sh, lerp(540, 600, emE(t, L3.t0, tIn)), lerp(1.0, 1.35, emE(t, L3.t0, tIn)) * lerp(1, 1.08, ink)] }; };

// b5 · b6 가로 두루마리를 따라가는 고리: 에보시의 총(약자를 지키려던) → 괴물이 된 나고 → 아시타카의 팔. 아래 붓글씨 '선의 → 상처 → 증오 → 저주'
EM.mnchain = (t, lt, a) => { const s0 = emS0('mnchain'), L5 = emL1('b5'), L6 = emL1('b6');
  const tWeak = mnA('b6', ['약자'], 0.08), tGun = mnA('b6', ['총이'], 0.28), tMon = mnA('b6', ['괴물로'], 0.42), tHate = mnA('b6', ['증오는', '증오'], 0.62), tArm = mnA('b6', ['팔로'], 0.9);
  let g = `<rect x="-700" y="-700" width="5200" height="2500" fill="${MN_GRAY}"/>` + `<path d="M-700 840 ${Array.from({ length: 67 }, (_, i) => { const x = -700 + i * 80; return `L${x} ${f1(580 - 46 * Math.sin(x / 310) - 22 * Math.sin(x / 120 + 1))}`; }).join(' ')} L4580 840 Z" fill="#DCDBD5"/>` + `<rect x="-700" y="840" width="5200" height="900" fill="#D9D6D0"/>`;
  // ① 에보시 역과 뒤의 사람들
  g += gfActor(o => mnEbo(o), { t, seed: 21, x: 520, y: 800, s: 0.6, turn: 0.4, look: [0.8, 0], ex: emEx('z결심'), pose: A2.pose({ hR: [320, 330] }) });
  for (let i = 0; i < 3; i++) g += gfActor(o => (i % 2 ? mnPatient : mnWorker)(o), { t, seed: 70 + i, x: 300 - i * 90, y: 800, s: 0.44, turn: 0.3, look: [0.6, -0.2], ex: emEx('z빵긋'), pose: A2.pose({}) });
  // 붉은 점이 ①에서 ②로
  const f1k = emE(t, tGun - 0.1, tMon - 0.1); if (t > tGun - 0.1) g += `<circle cx="${f1(lerp(620, 1580, f1k))}" cy="${f1(lerp(560, 600, f1k) - 80 * Math.sin(f1k * Math.PI))}" r="10" fill="${MN.red}"/>`;
  // ② 나고 → 먹 덩어리
  const kk = emE(t, tMon - 0.2, tMon + 0.8); g += mnBoar(1620, 800, 1.0, t * 0.2, { col: mnLerpC('#7D8A90', MN.ink, kk), flip: true }) + mnBlot(1640, 700, 190, kk, 61, { t, op: 0.8 * kk, sy: 0.7 });
  // ③ 증오가 아시타카의 팔로(먹 줄기)
  const k3 = emE(t, tHate - 0.1, tArm + 0.2), P = A2.pose({ hL: [90, 370] }), hw = gfHand(2700, 800, 0.62, P.hL);
  if (k3 > 0.01) g += `<path d="M1760 700 Q2200 ${f1(560 - 60 * Math.sin(t))} ${f1(lerp(1760, hw[0], k3))} ${f1(lerp(700, hw[1], k3))}" fill="none" stroke="${MN.ink}" stroke-width="10" stroke-linecap="round" opacity=".8"/>`;
  g += gfActor(o => mnTraveler(o, emE(t, tArm - 0.2, tArm + 0.6), t > tArm - 0.2), { t, seed: 3, x: 2700, y: 800, s: 0.62, turn: -0.3, look: t > tArm ? [-0.4, 0.5] : [-0.7, 0], ex: emEx(t > tArm ? 'z충격' : 'z기본'), pose: P });
  // 붓으로 잇는 고리 선 + 아래 붓글씨
  const words = [['선의', 520, tWeak], ['상처', 1250, tGun + 0.4], ['증오', 1900, tMon + 0.3], ['저주', 2700, tArm]];
  words.forEach(([w, x, t0], i) => { if (t > t0) g += `<g data-qa="set" opacity="${f1(emE(t, t0, t0 + 0.4))}">${mnTx(x, 925, w, 56, i === 0 ? MN.red : MN.ink, { w: 900 })}${i ? mnTx(x - 330 + (i === 1 ? 0 : 0), 920, '→', 44, MN.ink2) : ''}</g>`; });
  const cx = lerp(700, 2560, emE(t, L5.t1 - 0.2, tArm + 0.3));
  return { g, over: mnHud(t, MN_C2, { cloud: 0.85 }), cam: [cx, 600, lerp(1.0, 1.08, prog(t, s0, L6.t1))] }; };

// b7 서로를 악마로 보는 두 무리(생각 풍선 속 상대는 먹 괴물), b7b 숲의 숨(빛) → 붉은 점 → 빛이 꺼짐
EM.mnblind = (t, lt, a) => { const s0 = emS0('mnblind'), L7 = emL1('b7'), L7b = emL1('b7b');
  const tDev = mnA('b7', ['악마'], 0.55), tBlind = mnA('b7', ['멉니다', '눈이'], 0.85), tGun = mnA('b7b', ['총이'], 0.4), tHead = mnA('b7b', ['떨어'], 0.8), tSpirit = mnA('b7b', ['사슴신'], 0.55);
  if (t < L7b.t0 - 0.15) {
    const red = emE(t, tDev - 0.3, tBlind + 0.4);
    let g = mnGrayWood(t, 13) + `<rect x="-700" y="-700" width="1660" height="2480" fill="#F2E4D6" opacity=".55"/>`;
    for (let i = 0; i < 4; i++) g += gfActor(o => (i === 1 ? mnEboH : i % 2 ? mnPatient : mnWorker)(o), { t, seed: 80 + i, x: 260 + i * 130, y: 880, s: 0.5, turn: 0.45, look: [0.9, 0], ex: emEx(t > tBlind ? 'z버럭' : 'z결심'), pose: A2.pose(i === 1 ? { hR: [300, 380] } : {}) });
    for (let i = 0; i < 3; i++) g += mnBoar(1300 + i * 170, 880 - i * 6, 0.8 - i * 0.08, t + i, { col: '#5E6468', flip: true });
    // 생각 풍선: 상대가 먹 괴물로 보인다
    const kb = gfIn(t, tDev - 0.1);
    if (kb > 0.01) { const bub = (x, flip) => `<g transform="translate(${x} 430) scale(${f1(kb)})"><ellipse cx="0" cy="0" rx="170" ry="110" fill="#FFFFFF" ${mnK(4)}/><circle cx="${flip ? 150 : -150}" cy="120" r="16" fill="#FFFFFF" ${mnK(3)}/><circle cx="${flip ? 180 : -180}" cy="160" r="9" fill="#FFFFFF" ${mnK(3)}/>${mnBlot(0, 0, 80, 1, flip ? 3 : 9, { t, op: 0.9, sy: 0.8 })}<circle cx="-22" cy="-10" r="9" fill="#FFFFFF"/><circle cx="22" cy="-10" r="9" fill="#FFFFFF"/></g>`;
      g += bub(460, true) + bub(1460, false); }
    g += `<ellipse cx="960" cy="560" rx="1300" ry="760" fill="url(#mnRedG)" opacity="${f1(0.55 * red)}"/>`;
    return { g, over: mnHud(t, MN_C2, { cloud: lerp(0.85, 1, red) }) + mnTag(t, tDev + 0.2, 460, 270, '저쪽은 악마', { size: 32 }) + mnTag(t, tDev + 0.2, 1460, 270, '저쪽은 악마', { size: 32 }), cam: [960, 540, lerp(1.0, 1.08, prog(t, L7.t0, L7.t1))] }; }
  // b7b
  let g = mnGrayWood(t, 17); const out = emE(t, tHead, tHead + 1.2), ox = 1180, oy = 560;
  g += `<circle cx="${ox}" cy="${oy}" r="${f1(260 * (1 - 0.6 * out))}" fill="url(#mnLeafG)" opacity="${f1(0.55 * (1 - out))}"/><circle cx="${ox}" cy="${oy}" r="${f1(90 * (1 - 0.7 * out) + 6 * Math.sin(t * 2))}" fill="${mnLerpC('#DFF6E4', '#9A9A9A', out)}" opacity="${f1(1 - 0.5 * out)}"/>` + mnMotes(t, ox, oy, 500, 360, 14, 5);
  if (t > tGun - 0.2) { const fl = emE(t, tGun - 0.2, tHead), px = lerp(-60, ox, fl), py = lerp(700, oy, fl); g += fl < 1 ? `<path d="M${f1(px - 200)} ${f1(py + 40)} L${f1(px)} ${f1(py)}" stroke="${MN.red}" stroke-width="3" opacity=".35"/><circle cx="${f1(px)}" cy="${f1(py)}" r="10" fill="${MN.red}"/>` : ''; }
  if (out > 0.01) g += mnBlot(ox, oy + 40, 420, out, 71, { t, op: 0.55 * out, sy: 0.5 });
  return { g, over: mnHud(t, MN_C2, { cloud: 1 }) + mnTag(t, tSpirit, ox, 300, '사슴신 · 숲의 숨', { size: 34, t1: tHead + 0.6 }), cam: [lerp(1000, ox, emE(t, L7b.t0, tHead)), 540, lerp(1.0, 1.25, emE(t, L7b.t0, tHead + 0.6))] }; };

// b8 검은 물결: 가운데서 퍼져 마을과 숲을 함께 덮음(하늘은 밝은 잿빛 그대로)
EM.mnflood = (t, lt, a) => { const s0 = emS0('mnflood'), L8 = emL1('b8'), tNo = mnA('b8', ['승자'], 0.25), tWave = mnA('b8', ['물결'], 0.75);
  const k = emE(t, s0 + 0.2, L8.t1 + 0.4), R = lerp(80, 1500, k);
  let g = mnBg('#ECEAE6') + mnHills([[121, 560, 120, 'mnRgK', 0.35, 0]]) + `<rect x="-700" y="820" width="3320" height="900" fill="#DCD8D0"/>`;
  g += mnPalisade(-200, 520, 820, 110, '#8A7E72') + mnHut(120, 820, 150, 90, '#9A9288', '#E2DDD4') + mnHut(360, 820, 130, 80, '#9A9288', '#E2DDD4');
  for (let i = 0; i < 7; i++) { const x = 1250 + i * 130, hitk = clamp((R - Math.abs(x - 960)) / 200, 0, 1); g += mnTree(x, 830, 360 + 80 * hash(i + 4), mnLerpC(MN.emer, '#4A4E52', hitk), 0.85 - 0.3 * hitk, i + 90, -20 * hitk); }
  // 작은 사람과 멧돼지: 물결에 함께 잠김
  for (let i = 0; i < 3; i++) { const x = 640 + i * 70, hk = clamp((R - Math.abs(x - 960)) / 160, 0, 1); g += `<g opacity="${f1(1 - 0.75 * hk)}">${gfActor(o => mnWorker(o), { t, seed: 90 + i, x, y: 820, s: 0.3, turn: 0.4, look: [0.9, 0], ex: emEx(t > tNo ? 'z충격' : 'z기본'), pose: A2.pose({}) })}</g>`; }
  for (let i = 0; i < 2; i++) { const x = 1150 + i * 90, hk = clamp((R - Math.abs(x - 960)) / 160, 0, 1); g += `<g opacity="${f1(1 - 0.75 * hk)}">${mnBoar(x, 820, 0.5, t + i, { col: '#5E6468', flip: true })}</g>`; }
  // 물결: 가운데서 좌우로 흐르는 먹(밝은 바탕 위 반투명 잿빛)
  for (let j = 0; j < 3; j++) { const rr = R * (1 - j * 0.12); let d = `M${f1(960 - rr)} 860`; for (let x = -rr; x <= rr; x += 60) d += ` L${f1(960 + x)} ${f1(820 - (150 - j * 30) * Math.sqrt(Math.max(0, 1 - (x / (rr + 1)) ** 2)) - 18 * Math.sin(x * 0.02 + t * 3 + j))}`; d += ` L${f1(960 + rr)} 860 Z`; g += `<path d="${d}" fill="${MN.ink}" opacity="${f1(0.22 + 0.12 * j)}"/>`; }
  let ui = mnHud(t, MN_C2, { cloud: 1 }) + mnTag(t, tNo, 960, 300, '승자도 패자도 없이', { size: 36 });
  return { g, over: ui, cam: [960, 560, lerp(1.15, 1.0, k)] }; };

// b9 · b9b · b9c 고요한 물가: 청년의 그림자 안에서만 먹이 번진다
EM.mnpond = (t, lt, a) => { const s0 = emS0('mnpond'), L9 = emL1('b9'), Lb = emL1('b9b'), Lc = emL1('b9c'), tMon = mnA('b9b', ['괴물로'], 0.7), tWake = mnA('b9c', ['깨어나', '깨어'], 0.6), tUs = mnA('b9c', ['우리'], 0.05);
  const ink = emE(t, tMon - 0.2, tWake + 0.6), wy = 760;
  let g = mnBg('#E4E6E8') + `<rect x="-700" y="-700" width="3320" height="1460" fill="#ECEEEF"/>` + mnHills([[131, 560, 120, 'mnRg3', 0.5, 0]]) + mnSun(1500, 230, 50, '#F3E6D2', 0.7);
  g += `<path d="M-700 ${wy} H2620 V1780 H-700 Z" fill="#C9D3D9"/>` + `<path d="M-700 ${wy} Q300 ${wy - 14} 700 ${wy} L720 ${wy + 6} Q300 ${wy - 2} -700 ${wy + 10} Z" fill="#B7A98E"/>`;
  const x = 760, P = A2.pose({}), ex = t > tWake ? 'z충격' : t > tMon ? 'z당황' : 'z멍';
  // 물에 비친 모습(뒤집힘) + 그 안에만 번지는 먹
  const xx = x - (t > tWake ? 30 * emE(t, tWake, tWake + 0.4) : 0), me = () => gfActor(o => mnTraveler(o, 0.6), { t, seed: 3, x: xx, y: wy, s: 0.8, turn: 0.3, look: [0.3, 0.8], ex: emEx(ex), pose: P });
  g += `<g opacity=".5" filter="url(#mnSoft)" transform="translate(0 ${2 * wy}) scale(1 -1)">${me()}</g>`;
  if (ink > 0.01) { g += mnBlot(x, wy + 230, 190, ink, 81, { t, op: 0.7 * ink, sy: 0.9 }); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; g += `<path d="M${x} ${wy + 230} q${f1(Math.cos(a) * 90 * ink + 20 * Math.sin(t * 2 + i))} ${f1(Math.sin(a) * 70 * ink)} ${f1(Math.cos(a) * 180 * ink)} ${f1(Math.sin(a) * 150 * ink)}" fill="none" stroke="${MN.ink}" stroke-width="7" stroke-linecap="round" opacity="${f1(0.6 * ink)}"/>`; } }
  for (let i = 0; i < 3; i++) { const ph = ((t * 0.4 + i / 3) % 1); g += `<ellipse cx="${x}" cy="${wy + 230}" rx="${f1(60 + 360 * ph)}" ry="${f1(14 + 60 * ph)}" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="${f1(0.6 * (1 - ph))}"/>`; }
  g += me();
  let ui = mnHud(t, MN_C2, { cloud: 1 }) + mnTag(t, tUs, 1300, 360, '우리 안에서도', { size: 38 });
  return { g, over: ui, cam: [lerp(900, 820, emE(t, Lb.t0, Lc.t1)), lerp(560, 700, emE(t, Lb.t0, Lc.t1)), lerp(1.0, 1.35, emE(t, Lb.t0, Lc.t1))] }; };
