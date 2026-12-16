/* 모노노케 히메 편 — 3장(c) 장면: 흐린 눈 없이. 붉은 안개 → c3b에서 걷힘(왼쪽 위 눈도 맑아짐) → 새벽빛. */
const MN_C3 = '3장 · 흐린 눈 없이';
const mnCloud3 = t => 1 - emE(t, mnA('c3b', ['흐린'], 0.2) + 0.2, mnA('c3b', ['흐린'], 0.2) + 1.6);      // 3장의 눈: '흐린 눈 없이'에서 맑아짐

// c1 · c2 가장 외로운 사람: 넓은 능선 위 홀로 → 고향 문(닫힘) · 타타라바(곁눈질) · 숲(멧돼지가 등을 돌림)을 차례로
EM.mnalone = (t, lt, a) => { const s0 = emS0('mnalone'), L1 = emL1('c1'), L2 = emL1('c2'), tHome = mnA('c2', ['고향'], 0.05), tTown = mnA('c2', ['타타라', '타탈'], 0.35), tWood = mnA('c2', ['숲에서는', '숲에서', '수페'], 0.7);
  const beat = t < tHome - 0.2 ? 0 : t < tTown - 0.2 ? 1 : t < tWood - 0.2 ? 2 : 3;
  if (beat === 0) {
    let g = mnBg('#DCE3EA') + `<rect x="-700" y="-700" width="3320" height="1300" fill="#E3E8EE"/>` + mnHills([[141, 520, 140, 'mnRg3', 0.7, 0], [142, 640, 140, 'mnRg2', 0.7, 0]]) + mnSmoke(t, 200, 520, 1.2, 6, 3) + mnMist(1700, 560, 500, 120, 0.8);
    g += `<path d="${mnRidge(143, 800, 60)}" fill="url(#mnRg1)" opacity=".9"/>` + mnMists(t, [[200, 820, 700, 70, 26, 0.7], [1600, 860, 700, 60, 18, 0.6]]);
    g += gfActor(o => mnTraveler(o, 0.6), { t, seed: 3, x: 960, y: 800, s: 0.42, turn: 0, look: [Math.sin(t * 0.7) * 0.6, 0], ex: emEx('z멍'), pose: A2.pose({}) });
    return { g, over: mnHud(t, MN_C3, { cloud: 0.85 }) + mnChapter(t, s0 + 0.1, '3장', '흐린 눈 없이', 1.7), cam: [960, 600, lerp(1.0, 1.25, prog(t, s0, L1.t1))] }; }
  let g = '', P = A2.pose({}), ex = 'z울먹', look = [0, 0];
  if (beat === 1) { g = mnBg('#E9E4F0') + mnHills([[41, 560, 130, 'mnRg3', 0.6, 0]]) + `<rect x="-700" y="800" width="3320" height="1000" fill="#DDD3BE"/>` + mnHut(160, 800, 170, 120) + mnHut(420, 800, 150, 104) + mnPalisade(600, 1100, 800, 110);
    g += `<rect x="712" y="640" width="30" height="160" fill="#7A5E44" ${mnK(4)}/><rect x="918" y="640" width="30" height="160" fill="#7A5E44" ${mnK(4)}/><path d="M690 646 L830 566 L970 646 Z" fill="#B59B6E" ${mnK(4)}/><rect x="742" y="660" width="176" height="140" fill="#9C7E5C" ${mnK(4)}/><path d="M830 660 V800" stroke="#6E5440" stroke-width="4"/>`;      // 닫힌 문
    look = [-0.8, -0.1]; }
  if (beat === 2) { g = mnTown(t, { cold: 0 }); for (let i = 0; i < 3; i++) g += gfActor(o => (i % 2 ? mnPatient : mnWorker)(o), { t, seed: 100 + i, x: 820 + i * 120, y: 650, s: 0.32, turn: 0.5, look: [0.9, 0.1], ex: emEx('z의심'), pose: A2.pose({}) }); look = [-0.7, -0.2]; }
  if (beat === 3) { g = mnBg('#D8EEE2') + `<rect x="-700" y="-700" width="3320" height="1500" fill="#E2F2E8"/>`; for (let i = 0; i < 7; i++) g += mnTree(-120 + i * 360, 900, 760 + 180 * hash(i + 51), MN.emer, 0.85, i + 50, Math.sin(t + i));
    g += `<rect x="-700" y="880" width="3320" height="900" fill="#A9D3B8"/>`; for (let i = 0; i < 3; i++) g += mnBoar(1200 + i * 180, 880, 0.7, t * 0.1 + i, { col: '#3C5A4C', op: 0.85 }); look = [0.8, 0]; }
  const tx = beat === 1 ? 1300 : beat === 2 ? 1320 : 780;
  g += gfActor(o => mnTraveler(o, 0.6), { t, seed: 3, x: tx, y: 880, s: 0.62, turn: look[0] > 0 ? 0.4 : -0.4, look, ex: emEx(ex), pose: P });
  const lab = beat === 1 ? '고향 · 이미 떠난 사람' : beat === 2 ? '타타라바 · 숲 편 이방인' : '숲 · 총 냄새 나는 인간', t0 = beat === 1 ? tHome : beat === 2 ? tTown : tWood;
  return { g, over: mnHud(t, MN_C3, { cloud: 0.85 }) + mnTag(t, t0, tx, 330, lab, { size: 32 }), cam: [lerp(960, tx, 0.3), 560, 1.05 + 0.03 * Math.sin(t * 0.5)] }; };

// c3 · c3b 렌즈: 붉은 안개 + 흐림 속 괴물 실루엣 → (1초 정적) 청년의 눈 아주 가까이 → 초점이 잡히며 지친 두 사람의 얼굴
EM.mnlens = (t, lt, a) => { const s0 = emS0('mnlens'), L3 = emL1('c3'), Lb = emL1('c3b'), tClear = mnA('c3b', ['흐린'], 0.2) + 0.2, tAns = mnA('c3b', ['답합니다', '정하겠다'], 0.85);
  const eyeT0 = L3.t1 + 0.1, eyeT1 = Lb.t0 + 0.35;
  if (t > eyeT0 && t < eyeT1) { // 눈 클로즈업(1.2초 안팎)
    let g = mnBg('#F3EEE3') + `<circle cx="960" cy="540" r="620" fill="url(#mnMistG)" opacity=".6"/>`; const bl = t > eyeT1 - 0.35 ? 1 : 0;
    g += mnTraveler({ t, seed: 3, x: 960, y: 540 + 390 * 4.2, s: 4.2, turn: 0, look: [0, 0], ex: { expr: 'z결심', prev: 'z결심', k: 1, blink: (t > eyeT0 + 0.45 && t < eyeT0 + 0.6) ? 1 : 0 }, pose: A2.pose({}) }, 0.6);
    return { g, over: mnHud(t, MN_C3, { cloud: 0.85 }), cam: [960, 470, 1.0 + 0.04 * prog(t, eyeT0, eyeT1)] }; }
  const clear = emE(t, tClear, tClear + 1.4), haze = t < eyeT0 ? emE(t, s0, s0 + 1.2) : 1 - clear;
  let g = mnBg(mnLerpC('#E8D8D0', '#F6EAD8', clear)) + `<rect x="-700" y="-700" width="3320" height="1460" fill="${mnLerpC('#E6D2C8', '#F8E8D2', clear)}"/>`;
  for (let i = 0; i < 8; i++) g += `<rect x="${-300 + i * 340}" y="-700" width="30" height="1460" fill="#C9A47A"/>`;
  g += `<ellipse cx="300" cy="640" rx="560" ry="380" fill="url(#mnGlowG)" opacity=".55"/>` + mnFurnace(t, 220, 880, 0.9) + mnEmbers(t, 100, 400, 760, 10, 13) + `<rect x="-700" y="880" width="3320" height="900" fill="#D9BE98"/>`;
  g += gfActor(o => mnEbo(o), { t, seed: 21, x: 640, y: 880, s: 0.85, turn: 0.35, look: [0.7, 0], ex: emEx(clear > 0.5 ? 'z멍' : 'z결심'), pose: A2.pose({}), sweat: clear > 0.5 }, {});
  g += gfActor(o => mnSan(o), { t, seed: 22, x: 1300, y: 880, s: 0.85, turn: -0.35, look: [-0.7, 0], ex: emEx(clear > 0.5 ? 'z울먹' : 'z결심'), pose: A2.pose({}) });
  if (haze > 0.01) { g += mnBlot(640, 560, 300, haze, 91, { t, op: 0.6 * haze, sy: 1.3 }) + mnBlot(1300, 560, 300, haze, 93, { t, op: 0.6 * haze, sy: 1.3 }); }
  if (clear > 0.6) g += `<g opacity="${f1(prog(clear, 0.6, 1))}"><path d="M612 470 q6 12 0 20" fill="none" stroke="#7FC4F0" stroke-width="5"/><circle cx="676" cy="500" r="5" fill="#7FC4F0"/></g>`;      // 땀방울
  const bi = haze > 0.8 ? 4 : haze > 0.6 ? 3 : haze > 0.4 ? 2 : haze > 0.2 ? 1 : haze > 0.05 ? 0 : -1;
  let ui = mnHud(t, MN_C3, { cloud: t < tClear ? 0.9 : mnCloud3(t) }) + `<ellipse cx="960" cy="540" rx="1250" ry="760" fill="url(#mnRedG)" opacity="${f1(0.6 * haze)}"/>`;
  ui += mnInkText(t, s0 + 0.4, 960, 300, '흐린 눈 — 증오의 필터', 52, { col: MN.red, t1: eyeT0 - 0.2, d1: 0.3 }) + mnInkText(t, tClear + 0.5, 960, 300, '흐린 눈 없이 — 똑똑히 보기', 56, { d: 0.9 });
  return { g, over: ui, cam: [960, 560, lerp(1.06, 1.0, clear)], filt: bi >= 0 ? 'mnBlur' + bi : null }; };

// c4 · c5 · c5b · c6 들판의 사람들: 붉은 안개 → 땅을 가르는 먹선(내 편 / 네 편) → 저쪽에 '악당' 낙관 → 청년이 금 위에 서서 낙관을 걷어냄
EM.mnsplit = (t, lt, a) => { const s0 = emS0('mnsplit'), L4 = emL1('c4'), L5 = emL1('c5'), L5b = emL1('c5b'), L6 = emL1('c6');
  const tSplit = mnA('c5', ['갈라'], 0.45), tEasy = mnA('c5', ['편해'], 0.8), tVil = mnA('c5b', ['악당'], 0.2), tRef = mnA('c6', ['거부'], 0.75), tCome = L6.t0 - 0.1;
  const red = emE(t, L4.t0, L4.t1) * (1 - emE(t, tRef, tRef + 0.8)), sp = emE(t, tSplit - 0.2, tSplit + 0.6) * (1 - 0.7 * emE(t, tRef + 0.2, tRef + 1.2)), vil = emE(t, tVil, tVil + 0.6) * (1 - emE(t, tRef, tRef + 0.8));
  let g = mnBg('#F2EBDD') + `<rect x="-700" y="-700" width="3320" height="1520" fill="#F4EEE2"/>` + mnHills([[151, 600, 120, 'mnRg3', 0.45, 0]]) + `<rect x="-700" y="820" width="3320" height="900" fill="#E2D6BC"/>`;
  // 땅을 가르는 먹선
  if (sp > 0.01) g += `<path d="M960 ${f1(lerp(820, 600, sp))} L948 700 L972 780 L954 860 L966 1100" fill="none" stroke="${MN.ink}" stroke-width="${f1(10 * sp)}" stroke-linecap="round"/>`;
  const ppl = [[0, mnWorker], [1, mnPatient], [2, mnWorker], [3, mnPatient], [4, mnWorker], [5, mnPatient]];
  ppl.forEach(([i, fn]) => { const left = i < 3, base = left ? 520 + i * 120 : 1160 + (i - 3) * 120, x = base + (left ? -120 : 120) * sp, ex = left ? (t > tEasy && t < tRef ? 'z히죽' : 'z기본') : vil > 0.5 ? 'z당황' : 'z기본';
    const fig = gfActor(o => fn(o), { t, seed: 110 + i, x, y: 840, s: 0.5, turn: left ? 0.4 : -0.4, look: [left ? 0.8 : -0.8, 0], ex: emEx(ex), pose: A2.pose({}) });
    g += !left && vil > 0.01 ? `<g>${fig}</g>` + mnBlot(x, 700, 90, vil, 120 + i, { t, op: 0.75 * vil, sy: 1.6 }) : fig; });
  // 청년이 금 위로 걸어 들어옴(c6)
  if (t > tCome) { const w = emE(t, tCome, tRef - 0.2), x = lerp(-80, 960, w), ww = gfWalk(x, 0.7, 0.05), moving = w > 0.02 && w < 0.98;
    g += gfActor(o => mnTraveler(o, 0.5), { t, seed: 3, x, y: 840, s: 0.6, turn: moving ? 0.5 : 0, look: moving ? [0.9, 0] : [Math.sin((t - tRef) * 2) * 0.6, 0], ex: emEx('z결심'), pose: moving ? ww.pose : A2.pose({ hR: [lerp(286, 330, emE(t, tRef - 0.3, tRef)), lerp(406, 250, emE(t, tRef - 0.3, tRef))] }) }, moving ? { dy: ww.dy, sy: ww.sy } : {}); }
  let ui = mnHud(t, MN_C3, { cloud: mnCloud3(t) + 0.4 * red }) + `<ellipse cx="960" cy="560" rx="1300" ry="760" fill="url(#mnRedG)" opacity="${f1(0.45 * red)}"/>`;
  ui += mnTag(t, tSplit + 0.2, 640, 330, '우리 편', { size: 40, t1: tRef + 0.3 }) + mnTag(t, tSplit + 0.2, 1280, 330, '저쪽 편', { size: 40, t1: tRef + 0.3 }) + mnSeal(t, tVil + 0.1, 1280, 470, '악당', { size: 50, t1: tRef });
  ui += mnInkText(t, L4.t0 + 0.2, 960, 250, '흐린 눈의 유혹', 50, { col: MN.red, t1: tSplit - 0.2, d1: 0.4 });
  return { g, over: ui, cam: [960, 560, lerp(1.0, 1.06, prog(t, s0, L6.t1))] }; };

// c7 풀무를 함께 밟음 / c7b 피 흘리는 숲(붉은 잎이 지고, 다친 멧돼지 곁에 무릎을 꿇음)
EM.mnwitness = (t, lt, a) => { const s0 = emS0('mnwitness'), L7 = emL1('c7'), L7b = emL1('c7b'), tFeel = mnA('c7', ['고단'], 0.75), tBreath = mnA('c7b', ['숨을'], 0.7);
  if (t < L7b.t0 - 0.15) {
    let g = mnBg('#F8E2C4') + `<rect x="-700" y="-700" width="3320" height="1460" fill="#F6DDBC"/>`; for (let i = 0; i < 8; i++) g += `<rect x="${-300 + i * 340}" y="-700" width="30" height="1460" fill="#C9A47A"/>`;
    g += `<ellipse cx="300" cy="620" rx="700" ry="480" fill="url(#mnGlowG)" opacity=".75"/>` + mnFurnace(t, 260, 880, 1.15) + mnEmbers(t, 120, 520, 760, 16, 17, 1.1) + `<rect x="-700" y="880" width="3320" height="900" fill="#D9BE98"/>`;
    const ph = t * 2.4, bx = 1000; g += `<g transform="translate(${bx} 840) rotate(${f1(5 * Math.sin(ph))})"><rect x="-330" y="-14" width="660" height="28" rx="6" fill="#8A6A4E" ${mnK(4)}/></g><path d="M${bx - 30} 880 L${bx} 846 L${bx + 30} 880 Z" fill="#6E5440" ${mnK(3)}/>`;
    for (let i = 0; i < 4; i++) { const x = bx - 240 + i * 160, up = (i < 2 ? -1 : 1) * Math.sin(ph) * 22 * ((x - bx) / 300), legUp = Math.max(0, Math.sin(ph + (i % 2) * Math.PI)), y = 826 - up, me = i === 2;
      const wP = A2.pose({ hL: [70, 210], hR: [330, 210], fL: [160, 534 - 30 * legUp, 0], fR: [240, 534 - 30 * (1 - legUp), 0] }), h1 = gfHand(x, y, me ? 0.46 : 0.42, wP.hL), h2 = gfHand(x, y, me ? 0.46 : 0.42, wP.hR);
      g += `<path d="M${f1(h1[0])} -700 L${f1(h1[0])} ${f1(h1[1])} M${f1(h2[0])} -700 L${f1(h2[0])} ${f1(h2[1])}" stroke="#8C6B4A" stroke-width="6"/>`;
      g += me ? gfActor(o => mnTraveler(o, 0.6), { t, seed: 3, x, y, s: 0.46, turn: -0.2, look: [-0.5, 0], ex: emEx(t > tFeel ? 'z결심' : 'z기본'), pose: wP, sweat: t > tFeel }) : gfActor(o => mnWorker(o), { t, seed: 40 + i, x, y, s: 0.42, turn: 0.15, look: [0.4, 0], ex: emEx('z빵긋'), pose: wP }); }
    return { g, over: mnHud(t, MN_C3, { cloud: mnCloud3(t) }) + mnTag(t, tFeel, 1000, 330, '사람들의 고단함', { size: 34 }), cam: [1000, 600, lerp(1.25, 1.4, prog(t, L7.t0, L7.t1))] }; }
  let g = mnBg('#EFD9CC') + `<rect x="-700" y="-700" width="3320" height="1500" fill="#F2DED2"/>`;
  for (let i = 0; i < 7; i++) g += mnTree(-120 + i * 360, 900, 700 + 160 * hash(i + 71), i % 2 ? '#7A9A84' : '#A86A5A', 0.8, i + 70, 0.6 * Math.sin(t + i), '#5B4636');
  g += `<rect x="-700" y="880" width="3320" height="900" fill="#CDBFAE"/>` + mnFallLeaves(t, 12, 41, '#C25A48');
  // 다친 멧돼지(누운 몸, 느린 숨)
  const br = 1 + 0.04 * Math.sin(t * 1.6), bx = 1180;
  g += mnBoarLie(bx, 880, 1.25, br) + mnBlot(bx - 40, 838, 46, 1, 141, { fill: '#B8463C', op: 0.6, sy: 0.45 });
  const kneel = emE(t, L7b.t0, L7b.t0 + 1.0), P = A2.pose({ dy: lerp(0, 110, kneel), hR: [lerp(286, 400, kneel), lerp(406, 470, kneel)] });
  g += gfActor(o => mnTraveler(o, 0.6), { t, seed: 3, x: 860, y: 880, s: 0.72, turn: 0.5, look: [0.7, 0.4], ex: emEx('z울먹'), pose: P });
  return { g, over: mnHud(t, MN_C3, { cloud: mnCloud3(t) }) + mnTag(t, tBreath, 1180, 360, '사라져 가는 신들의 숨', { size: 32 }), cam: [1040, 640, lerp(1.1, 1.3, prog(t, L7b.t0, L7b.t1))] }; };

// c8 · c9 밝은 남색 밤의 타타라바: 산 역이 울타리에서 뛰어들고, 에보시 역이 칼을 들고, 청년이 사이에 서서 두 손목을 붙잡음 → 두 사람 뒤에 똑같은 먹 그림자
function mnNightTown(t) { let g = mnBg('#3D5AA8') + `<rect x="-700" y="-700" width="3320" height="1500" fill="url(#mnNightG)"/>` + `<circle cx="1560" cy="200" r="64" fill="#FFF3D0"/><circle cx="1560" cy="200" r="130" fill="#FFF3D0" opacity=".18"/>`;
  for (let i = 0; i < 30; i++) g += `<circle cx="${f1(-200 + 2400 * hash(i + 3))}" cy="${f1(40 + 420 * hash(i + 7))}" r="${f1(1.5 + 2 * hash(i))}" fill="#FFFFFF" opacity="${f1(0.4 + 0.5 * Math.abs(Math.sin(t + i)))}"/>`;
  g += mnPalisade(-300, 2300, 700, 150, '#6A5848') + `<rect x="-700" y="700" width="3320" height="1000" fill="#5D6E9E"/>`;
  for (let i = 0; i < 4; i++) { const x = 100 + i * 560; g += `<circle cx="${x}" cy="520" r="70" fill="url(#mnGlowG)" opacity=".8"/><rect x="${x - 14}" y="500" width="28" height="40" rx="8" fill="#FFB35C" ${mnK(3)}/>`; }
  return g + mnEmbers(t, 0, 1920, 760, 10, 51, 0.7); }
EM.mnnight = (t, lt, a) => { const s0 = emS0('mnnight'), L8 = emL1('c8'), L9 = emL1('c9');
  const tLeap = mnA('c8', ['뛰어든'], 0.25), tBetween = mnA('c8', ['사이에'], 0.68), tStop = mnA('c8', ['멈춰'], 0.88), tSame = mnA('c9', ['똑같은'], 0.35), tShout = mnA('c9', ['외치'], 0.85);
  let g = mnNightTown(t);
  // 산 역: 울타리 위에서 뛰어내림(포물선)
  const jp = emE(t, tLeap - 0.3, tLeap + 0.7), sx = lerp(1700, 1240, jp), sy = lerp(560, 880, jp) - 260 * Math.sin(jp * Math.PI);
  const step = emE(t, tBetween - 0.6, tStop - 0.1), ex = lerp(480, 650, emE(t, L8.t0, tLeap)), sx2 = jp >= 1 ? lerp(1240, 1270, step) : sx;
  const BL = { follow: true, svg: `<path d="M16 -9 L90 -7 L110 0 L90 7 L16 9 Z" fill="#C9D1D8" ${mnK(3)}/><path d="M20 0 L100 0" stroke="#9AA4AE" stroke-width="2"/><rect x="8" y="-18" width="9" height="36" rx="3" fill="#5B4636" ${mnK(2)}/>` };
  const held = t > tStop - 0.1, raiseP = A2.pose({ hR: [366, 306] });
  const shadow = emE(t, tSame - 0.2, tSame + 0.6);
  if (shadow > 0.01) g += mnBlot(ex - 40, 600, 230, shadow, 151, { t, op: 0.45 * shadow, sy: 1.6 }) + mnBlot(sx2 + 40, 600, 230, shadow, 151, { t, op: 0.45 * shadow, sy: 1.6 });
  g += gfActor(o => mnEbo(Object.assign({ holdR: BL }, o)), { t, seed: 21, x: ex, y: 880, s: 0.8, turn: 0.45, look: [0.9, 0], ex: emEx(held ? 'z충격' : 'z결심'), pose: raiseP });
  g += `<g transform="translate(${f1(2 * sx2)} 0) scale(-1 1)">` + gfActor(o => mnSan(Object.assign({ holdR: BL }, o)), { t, seed: 22, x: sx2, y: jp >= 1 ? 880 : sy, s: 0.8, turn: 0.45, look: [0.9, 0], ex: emEx(held ? 'z충격' : 'z결심'), pose: jp < 1 ? A2.pose(P_JUMP) : raiseP }) + `</g>`;
  // 청년: 가운데로 뛰어들어 두 손목을 붙잡음
  const run = emE(t, tBetween - 0.4, tStop - 0.1), tx = lerp(-100, 960, run), w = gfWalk(tx, 0.9, 0.06), moving = run > 0.02 && run < 0.98;
  const hold = A2.pose({ hL: [4, 318], hR: [396, 318] });
  if (run > 0.01) g += gfActor(o => mnTraveler(o, 0.6 + 0.4 * shadow), { t, seed: 3, x: tx, y: 880, s: 0.8, turn: moving ? 0.5 : 0, look: [0, -0.1], ex: emEx('z결심'), pose: moving ? w.pose : hold }, moving ? { dy: w.dy, sy: w.sy } : {});
  if (t > tShout) g += `<g opacity="${f1(emE(t, tShout, tShout + 0.3) * (1 - emE(t, L9.t1, L9.t1 + 0.5)))}">${[0, 1, 2].map(i => `<path d="M${960 + (i - 1) * 60} 300 L${960 + (i - 1) * 90} 250" stroke="#FFF3D0" stroke-width="7" stroke-linecap="round"/>`).join('')}</g>`;
  let ui = mnHud(t, MN_C3, { cloud: 0 }) + mnTag(t, tSame + 0.2, 960, 240, '두 사람 안의 같은 증오', { size: 34, bg: '#F7F2E6' });
  return { g, over: ui, cam: [960, 600, lerp(1.0, 1.18, emE(t, tStop - 0.3, L9.t1))] }; };
const P_JUMP = { hL: [60, 250], hR: [340, 250], fL: [150, 500, 20], fR: [250, 490, -20] };

// c10 · c10b 새벽 문: 지친 산을 부축해 걷다가 등 뒤에서 붉은 점(총탄) → 비틀하지만 문을 밀고 나감(밝은 빛)
EM.mngateout = (t, lt, a) => { const s0 = emS0('mngateout'), L10 = emL1('c10'), Lb = emL1('c10b'), tHit = mnA('c10', ['맞습니다', '총탄'], 0.8), tOut = mnA('c10b', ['나섭니다', '문을'], 0.8);
  const open = emE(t, tOut - 0.6, tOut + 0.4);
  let g = mnBg('#C9D3E6') + `<rect x="-700" y="-700" width="3320" height="1500" fill="#D3DAEA"/>` + mnPalisade(-300, 1300, 860, 170, '#6E5E50');
  g += `<rect x="1300" y="560" width="420" height="300" fill="${mnLerpC('#B9A58A', '#FFE7B8', open)}"/>` + `<circle cx="1510" cy="700" r="${f1(200 + 300 * open)}" fill="url(#mnGlowG)" opacity="${f1(0.3 + 0.6 * open)}"/>`;
  g += `<g transform="translate(1300 560) scale(${f1(1 - 0.85 * open)} 1)"><rect x="0" y="0" width="210" height="300" fill="#8A6A4E" ${mnK(4)}/></g><g transform="translate(1720 560) scale(${f1(-(1 - 0.85 * open))} 1)"><rect x="0" y="0" width="210" height="300" fill="#8A6A4E" ${mnK(4)}/></g>` + mnPalisade(1720, 2400, 860, 170, '#6E5E50') + `<rect x="1282" y="520" width="22" height="340" fill="#5B4636" ${mnK(4)}/><rect x="1716" y="520" width="22" height="340" fill="#5B4636" ${mnK(4)}/><path d="M1250 532 L1510 452 L1770 532 Z" fill="#B59B6E" ${mnK(4)}/><rect x="1270" y="530" width="480" height="22" fill="#6E5440" ${mnK(3)}/>`;
  g += `<rect x="-700" y="860" width="3320" height="900" fill="#B8B0A2"/>`;
  const walk = emE(t, s0, Lb.t1 + 0.2), stag = t > tHit ? Math.max(0, 1 - (t - tHit) / 0.8) : 0, x = lerp(420, 1560, walk) - 30 * stag, w = gfWalk(x, 0.6, 0.04);
  // 산 역: 그의 왼쪽(뒤)에 기대어 걷는다(눈 감음)
  g += gfActor(o => mnSan(o), { t, seed: 22, x: x - 150, y: 860, s: 0.7, rot: 12, turn: 0.4, look: [0.5, 0.4], ex: emEx('z기절'), pose: A2.pose({ hR: [392, 250], hL: [130, 420] }) }, { dy: w.dy * 0.6 });
  const wp = A2.pose(Object.assign({}, w.pose, { hL: [40, 300] }));
  g += gfActor(o => mnTraveler(o, 0.7), { t, seed: 3, x, y: 860, s: 0.76, rot: 6 * stag, turn: 0.5, look: [0.9, 0], ex: emEx(t > tHit ? 'z울먹' : 'z결심'), pose: wp, sweat: t > tHit }, { dy: w.dy, sy: w.sy });
  // 등 뒤에서 날아오는 붉은 점과 작은 붉은 먹 자국
  if (t > tHit - 0.5) { const fl = emE(t, tHit - 0.5, tHit); if (fl < 1) g += `<path d="M${f1(lerp(-100, x - 40, fl) - 160)} 640 L${f1(lerp(-100, x - 40, fl))} 640" stroke="${MN.red}" stroke-width="3" opacity=".4"/><circle cx="${f1(lerp(-100, x - 40, fl))}" cy="640" r="9" fill="${MN.red}"/>`;
    else g += mnBlot(x - 36, 644, 14, 1, 161, { fill: MN.red, op: 0.8 }); }
  return { g, over: mnHud(t, MN_C3, { cloud: 0 }) + mnTag(t, tOut, 1510, 420, '끝내 문을 나섬', { size: 34 }), cam: [lerp(700, 1300, walk), 600, lerp(1.15, 1.05, walk) + 0.04 * stag] }; };

// c11 · c12 새벽 능선: 방관자(회색, 팔짱)는 지워지고, 청년이 두 세계 사이에 두 팔을 벌려 버텨 섬
EM.mnbridge = (t, lt, a) => { const s0 = emS0('mnbridge'), L11 = emL1('c11'), L12 = emL1('c12'), tBy = mnA('c11', ['방관'], 0.75), tNot = mnA('c11', ['아니었'], 0.9), tBody = mnA('c12', ['제', '몸으로'], 0.55), tUnity = mnA('c12', ['연대'], 0.88);
  let g = mnBg('#F4E6D2') + `<rect x="960" y="-700" width="2000" height="2480" fill="#DDEEE3"/>` + mnSun(960, 260, 70, '#FFE2B0', 0.9);
  g += mnHills([[161, 600, 110, 'mnRg3', 0.4, 0]]) + mnSmoke(t, 200, 600, 1, 5, 2) + mnPalisade(-300, 520, 820, 120) + mnFurnace(t, 180, 820, 0.7);
  for (let i = 0; i < 5; i++) g += mnTree(1420 + i * 170, 830, 420 + 100 * hash(i + 6), i % 2 ? MN.emer : '#3E9A74', 0.85, i + 100, Math.sin(t + i));
  g += `<rect x="-700" y="820" width="3320" height="900" fill="#D9CDB4"/>`;
  // 방관자(회색 반투명, 팔짱) → 붓으로 그어 지움
  const by = 1 - emE(t, tNot, tNot + 0.6);
  if (t > L11.t0 && by > 0.01) g += `<g opacity="${f1(0.55 * by * emE(t, L11.t0, L11.t0 + 0.6))}" filter="url(#mnBw)">${gfActor(o => mnTrav(o), { t, seed: 9, x: 680, y: 820, s: 0.6, turn: 0, look: [0.4, 0], ex: emEx('z멍'), crossArms: true, pose: A2.pose({}) })}</g>` + (t > tNot - 0.1 ? `<path d="M560 ${560} L${f1(lerp(560, 800, emE(t, tNot - 0.1, tNot + 0.3)))} ${f1(lerp(560, 760, emE(t, tNot - 0.1, tNot + 0.3)))}" stroke="${MN.red}" stroke-width="10" stroke-linecap="round" opacity="${f1(by)}"/>` : '');
  // 청년: 두 팔을 벌려 두 세계를 잇는다(손에서 양쪽으로 뻗는 가는 먹선 · 붓질)
  const spread = emE(t, L12.t0, tBody), P = A2.pose({ hL: [lerp(114, 30, spread), lerp(406, 260, spread)], hR: [lerp(286, 370, spread), lerp(406, 260, spread)] });
  g += gfActor(o => mnTraveler(o, 0.4), { t, seed: 3, x: 960, y: 820, s: 0.72, turn: 0, look: [0, -0.2], ex: emEx('z결심'), pose: P });
  if (spread > 0.3) { const k = prog(spread, 0.3, 1), hl = gfHand(960, 820, 0.72, P.hL), hr = gfHand(960, 820, 0.72, P.hR);
    g += `<path d="M${f1(hl[0])} ${f1(hl[1])} Q${f1(lerp(hl[0], 360, 0.5))} ${f1(hl[1] - 40)} ${f1(lerp(hl[0], 300, k))} ${f1(lerp(hl[1], 640, k))}" fill="none" stroke="${MN.warm}" stroke-width="6" stroke-linecap="round" opacity=".8"/><path d="M${f1(hr[0])} ${f1(hr[1])} Q${f1(lerp(hr[0], 1560, 0.5))} ${f1(hr[1] - 40)} ${f1(lerp(hr[0], 1620, k))} ${f1(lerp(hr[1], 640, k))}" fill="none" stroke="${MN.emer}" stroke-width="6" stroke-linecap="round" opacity=".8"/>`; }
  let ui = mnHud(t, MN_C3, { cloud: 0 }) + mnTag(t, Math.min(tBy, L11.t0 + 1.0), 680, 380, '방관', { size: 36, t1: tNot + 0.5 }) + mnSeal(t, tUnity + 0.1, 960, 360, '연대', { size: 52 });
  return { g, over: ui, cam: [960, 560, lerp(1.15, 1.0, emE(t, L12.t0, L12.t1))] }; };

// 옆으로 누운 멧돼지(다친 몸, 느린 숨, 감은 눈)
function mnBoarLie(x, y, s, br = 1, col = '#5E6E66') {
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)} ${f1(s)})"><g transform="translate(0 -2) scale(1 ${f1(br)})">` +
    [-70, -20, 50, 100].map((lx, i) => `<path d="M${lx} -10 L${lx + 36} ${i % 2 ? 2 : -2}" stroke="${col}" stroke-width="15" stroke-linecap="round"/>`).join('') +
    `<path d="M-130 -30 Q-120 -110 10 -116 Q110 -116 140 -66 L176 -50 Q182 -32 158 -24 L138 -16 Q108 0 -110 0 Q-136 -8 -130 -30 Z" fill="${col}" ${mnK(4)}/>` +
    `<path d="M150 -42 Q172 -58 162 -78" fill="none" stroke="#F3EEE3" stroke-width="7" stroke-linecap="round"/><path d="M116 -78 q8 6 16 0" fill="none" stroke="#F3EEE3" stroke-width="4" stroke-linecap="round"/></g></g>`; }
