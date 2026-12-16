/* 모노노케 히메 편 — 4장 & 엔딩(d) 장면: 지워지지 않는 흉터. 색: 걷힌 새벽빛 · 아침 금빛 · 연초록. 왼쪽 위 눈은 맑음. */
const MN_C4 = '4장 · 지워지지 않는 흉터';
const mnDawnBg = () => mnBg('#F6E9D4') + `<rect x="-700" y="-700" width="3320" height="1400" fill="url(#mnDawnG)"/>`;

// d1 · d1q · d2 한지 서재: 헤겔의 '화해' 인용 → 두 원(인간 · 숲)이 겹치려다 끝내 틈을 두고 멈춤
EM.mnhegel2 = (t, lt, a) => { const s0 = emS0('mnhegel2'), L1 = emL1('d1'), Lq = emL1('d1q'), L2 = emL1('d2');
  const tRec = mnA('d1q', ['화해'], 0.75), tBut = mnA('d2', ['하지만'], 0.05), tNo = mnA('d2', ['주지'], 0.85);
  let g = mnBg('#F4ECDC') + `<rect x="-700" y="-700" width="3320" height="1460" fill="#F3EAD8"/>`; for (let i = 0; i < 9; i++) g += `<path d="M${-300 + i * 300} -700 V760" stroke="#DCCFB4" stroke-width="4"/>`;
  g += `<path d="M1500 -200 L1180 760 L1640 760 L1900 -200 Z" fill="#FFF6E0" opacity=".35"/>` + mnMotes(t, 1450, 420, 420, 560, 18, 14) + `<rect x="-700" y="760" width="3320" height="1000" fill="#BC976C"/><rect x="-700" y="760" width="3320" height="18" fill="#8C6B4A"/>`;
  const sx = 1190, sw = 1040;
  g += `<path d="M${sx - sw / 2 - 10} 158 L${sx} 96 L${sx + sw / 2 + 10} 158" fill="none" stroke="#6E5440" stroke-width="4"/><circle cx="${sx}" cy="96" r="9" fill="#5B4636" ${mnK(3)}/><g transform="translate(${sx} 420)"><rect x="${-sw / 2}" y="-250" width="${sw}" height="470" fill="#FBF6EA" ${mnK(4)}/><rect x="${-sw / 2 - 22}" y="-262" width="24" height="494" rx="10" fill="#8C6B4A" ${mnK(4)}/><rect x="${sw / 2 - 2}" y="-262" width="24" height="494" rx="10" fill="#8C6B4A" ${mnK(4)}/></g>`;
  let ui = mnHud(t, MN_C4, { cloud: 0 }) + mnChapter(t, s0 + 0.1, '4장', '지워지지 않는 흉터', 1.7) + mnPhilCard(t, 420, 430, gfIn(t, L1.t0 + 0.9), { role: '철학자', name: '게오르크 헤겔', years: '1770 ~ 1831', ex: 'z기본', look: [0.4, 0] });
  // 인용(위) → 두 원(아래)
  const out = 1 - emE(t, L2.t0 - 0.4, L2.t0 + 0.1), lines = ['행위의 참된 전개는,', '서로를 부수려 싸우던 힘들이', '마침내 화해하는 데 있다.'], keys = [['행위'], ['서로를'], ['마침내', '화해']], fb = [0.02, 0.35, 0.7];
  lines.forEach((s, i) => { ui += `<g opacity="${f1(out)}">${mnInkText(t, mnA('d1q', keys[i], fb[i]) - 0.1, sx, 300 + i * 80, s, 46, { d: 0.5, w: i === 2 ? 900 : 700, col: i === 2 ? MN.red : MN.ink })}</g>`; });
  ui += `<g opacity="${f1(emE(t, Lq.t0, Lq.t0 + 0.6) * out)}">${mnTx(sx, 590, '헤겔 『미학 강의』 · 영역본에서 줄여 옮김', 24, MN.ink2)}</g>`;
  if (t > L2.t0 - 0.4) { const kc = emE(t, L2.t0 - 0.4, L2.t0 + 0.2), mv = emE(t, L2.t0 - 0.2, tBut + 1.2), stop = t > tBut + 1.2, gap = stop ? 26 : lerp(360, 26, mv);
    const c = (x, col, lab) => `<g opacity="${f1(kc)}"><circle cx="${f1(x)}" cy="420" r="150" fill="${col}" fill-opacity=".22" stroke="${MN.ink}" stroke-width="6"/>${mnTx(x, 436, lab, 48, MN.ink, { w: 900 })}</g>`;
    ui += c(sx - 150 - gap / 2, MN.warm, '인간') + c(sx + 150 + gap / 2, MN.emer, '숲');
    if (stop) ui += `<path d="M${sx} 250 V590" stroke="#FFE7B0" stroke-width="${f1(8 + 3 * Math.sin(t * 3))}" opacity=".9"/>` + mnTag(t, tNo, sx, 640, '끝내 겹쳐지지 않는 틈', { size: 30 }); }
  return { g, over: ui, cam: [960, 540, lerp(1.0, 1.05, prog(t, s0, L2.t1))] }; };

// d3 · d3b 잿빛 산등성이에 풀이 번져 돋음 → 옛 거목의 희미한 윤곽이 나타났다 사라지고, 어린나무만 남음
EM.mnregrow = (t, lt, a) => { const s0 = emS0('mnregrow'), L3 = emL1('d3'), Lb = emL1('d3b'), tGrass = mnA('d3', ['풀이'], 0.75), tOld = mnA('d3b', ['옛', '숲이', '예수'], 0.75);
  const gw = emE(t, tGrass - 1.2, tGrass + 1.4), E = lerp(-700, 2700, gw);
  let g = mnDawnBg() + mnSun(1500, 260, 70, '#FFE2B0', 0.9) + mnHills([[171, 560, 130, 'mnRg3', 0.45, 0]]);
  g += `<path d="${mnRidge(172, 760, 90)}" fill="#A9A49C"/>` + `<clipPath id="mnGrowC"><rect x="-700" y="-700" width="${f1(E + 700)}" height="2600"/></clipPath><path d="${mnRidge(172, 760, 90)}" fill="#9FD1A8" clip-path="url(#mnGrowC)"/>`;
  for (let i = 0; i < 18; i++) { const x = -100 + i * 120 + 30 * hash(i), k = clamp((E - x) / 160, 0, 1); if (k > 0) g += `<g transform="translate(${f1(x)} ${f1(850 + 30 * hash(i + 3))}) scale(${f1(k)})"><path d="M0 0 Q-4 -22 -14 -34 M0 0 Q4 -26 12 -38" stroke="#4E9C6A" stroke-width="5" fill="none" stroke-linecap="round"/>${i % 3 === 0 ? `<circle cx="0" cy="-40" r="8" fill="#FFE08A" ${mnK(2)}/>` : ''}</g>`; }
  // 옛 숲의 유령 윤곽(d3b) → 사라짐, 어린나무만
  const gh = emE(t, Lb.t0, Lb.t0 + 0.8) * (1 - emE(t, tOld + 0.2, tOld + 1.4));
  if (gh > 0.01) for (let i = 0; i < 4; i++) g += `<g opacity="${f1(0.45 * gh)}" filter="url(#mnSoft)">${mnTree(300 + i * 440, 820, 760, '#9DB5A6', 1, i + 120, 0, '#A8A096')}</g>`;
  for (let i = 0; i < 5; i++) { const k = clamp((E - (260 + i * 360)) / 200, 0, 1); if (k > 0) g += mnTree(260 + i * 360, 830, 150 * k, '#5FAE7E', 0.9, i + 130, Math.sin(t * 1.5 + i)); }
  g += mnMists(t, [[300, 760, 700, 60, 20, 0.6]]) + `<rect x="-700" y="900" width="3320" height="900" fill="#C8BFA8"/>`;
  let ui = mnHud(t, MN_C4, { cloud: 0 }) + mnTag(t, tGrass, 1000, 330, '다시 돋은 풀', { size: 36, t1: Lb.t0 }) + mnTag(t, tOld - 0.1, 1000, 330, '옛 숲은 돌아오지 않는다', { size: 34 });
  return { g, over: ui, cam: [960, 560, lerp(1.0, 1.06, prog(t, s0, Lb.t1))] }; };

// d4 새벽의 폐허: 한쪽 어깨를 천으로 감싼 에보시 역이 남은 손으로 가리키면, 새 집의 뼈대가 하나씩 선다
EM.mnrebuild = (t, lt, a) => { const s0 = emS0('mnrebuild'), L4 = emL1('d4'), tLost = mnA('d4', ['잃고', '잃은'], 0.3), tAgain = mnA('d4', ['처음부터', '다시'], 0.45), tGood = mnA('d4', ['좋은'], 0.7);
  let g = mnDawnBg() + mnSun(1560, 240, 60, '#FFE2B0', 0.9) + mnHills([[181, 580, 110, 'mnRg3', 0.4, 0]]) + `<rect x="-700" y="840" width="3320" height="900" fill="#D8C8AC"/>`;
  for (let i = 0; i < 5; i++) { const x = 1020 + i * 170 + 30 * hash(i), h = 90 + 70 * hash(i + 2); g += `<rect x="${f1(x)}" y="${f1(840 - h)}" width="26" height="${f1(h)}" fill="#7A6656" ${mnK(3)}/><path d="M${f1(x)} ${f1(840 - h)} l6 -14 l8 10 l6 -16 l6 20 Z" fill="#3A322C"/>`; }      // 불탄 기둥
  for (let i = 0; i < 3; i++) { const k = gfIn(t, tGood + i * 0.35), x = 1200 + i * 230; if (k > 0.01) g += `<g transform="translate(${x} 840) scale(${f1(Math.min(1.02, k))})"><path d="M-80 0 V-150 M80 0 V-150 M-80 -150 H80 M-100 -150 L0 -230 L100 -150 M-80 -75 H80" fill="none" stroke="#A8865E" stroke-width="12" stroke-linecap="round"/></g>`; }
  const SHAWL = `<path d="M214 250 Q150 238 112 278 Q94 360 116 446 Q172 458 222 418 Q196 330 214 250 Z" fill="#EDE6D8" stroke="#141414" stroke-width="5" stroke-linejoin="round"/><path d="M132 300 Q150 360 140 430 M170 282 Q182 350 176 434" fill="none" stroke="#C9BFAE" stroke-width="4" stroke-linecap="round"/>`;
  const pt = emE(t, tAgain - 0.3, tAgain + 0.3), P = A2.pose({ hR: [lerp(286, 380, pt), lerp(406, 260, pt)], hL: [156, 322] });
  g += gfActor(o => mnEbo(o), { t, seed: 21, x: 820, y: 840, s: 0.8, turn: 0.35, look: [0.8, -0.2], ex: emEx(t > tGood ? 'z뿌듯' : 'z결심'), pose: P });
  g += `<g transform="translate(820 840) scale(0.8) translate(-200 -560)">${SHAWL}</g>`;      // 왼쪽 어깨를 감싼 천(잃은 팔을 가림)
  for (let i = 0; i < 3; i++) g += gfActor(o => (i % 2 ? mnPatient : mnWorker)(o), { t, seed: 140 + i, x: 360 + i * 120, y: 840, s: 0.46, turn: 0.4, look: [0.8, -0.2], ex: emEx(t > tGood ? 'z빵긋' : 'z울먹'), pose: A2.pose({}) });
  let ui = mnHud(t, MN_C4, { cloud: 0 }) + mnTag(t, tAgain, 1200, 380, '처음부터 다시', { size: 36 });
  return { g, over: ui, cam: [lerp(880, 980, prog(t, s0, L4.t1)), 560, 1.06] }; };

// d5 · d6 · d6b · d6c · d6x 새벽 능선의 두 사람: 말 → 미소 → 숲과 마을이 양쪽에 펼쳐지며 카메라가 멀어짐 → 같은 하늘 아래 넓은 여백(정적 2.5초)
EM.mnfarewell = (t, lt, a) => { const s0 = emS0('mnfarewell'), L5 = emL1('d5'), L6 = emL1('d6'), L6b = emL1('d6b'), L6c = emL1('d6c'), Lx = emL1('d6x');
  const tForest = mnA('d6b', ['숲에서'], 0.35), tTown = mnA('d6b', ['타타라', '타탈'], 0.75), tTog = mnA('d6c', ['함께'], 0.1), tMeet = mnA('d6c', ['만나러'], 0.55);
  const apart = emE(t, tTog - 0.2, Lx.t0 + 0.6), wide = emE(t, tTog - 0.4, Lx.t1);
  let g = mnDawnBg() + mnSun(960, 300, 80, '#FFE0A8', 1) + `<path d="M960 300 L-300 -200 L-300 80 Z M960 300 L2220 -200 L2220 80 Z" fill="#FFF3D6" opacity=".35"/>` + mnHills([[191, 600, 120, 'mnRg3', 0.4, 0]]);
  const fk = emE(t, tForest - 0.2, tForest + 0.8), tk = emE(t, tTown - 0.2, tTown + 0.8);
  for (let i = 0; i < 6; i++) g += `<g opacity="${f1(fk)}">${mnTree(-400 + i * 150, 820, 360 + 100 * hash(i + 7), i % 2 ? MN.emer : '#3E9A74', 0.9, i + 150, Math.sin(t + i))}</g>`;
  g += `<g opacity="${f1(tk)}">${mnSmoke(t, 1960, 640, 0.9, 5, 6)}${mnPalisade(1800, 2200, 820, 100)}${mnFurnace(t, 1900, 820, 0.6)}${mnHut(2060, 820, 140, 80)}</g>`;
  g += `<path d="${mnRidge(193, 820, 40)}" fill="#C9C29E"/>` + `<rect x="-900" y="860" width="3720" height="900" fill="#BFB894"/>`;
  const sx = lerp(820, 180, apart), ax = lerp(1100, 1740, apart);
  g += gfActor(o => mnSan(o), { t, seed: 22, x: sx, y: 840, s: 0.7, turn: t < L6.t0 ? 0.45 : lerp(0.45, -0.4, apart), look: t < L6.t0 ? [0.8, 0.2] : [apart > 0.6 ? -0.6 : 0.8, 0], ex: emEx(t < L6.t0 ? 'z울먹' : 'z뿌듯'), pose: A2.pose({}) });
  g += gfActor(o => mnTraveler(o, 0.25), { t, seed: 3, x: ax, y: 840, s: 0.7, turn: t < L6.t0 ? -0.45 : lerp(-0.45, 0.4, apart), look: t < L6.t0 ? [-0.8, 0] : [apart > 0.6 ? 0.6 : -0.8, 0], ex: emEx(t > L6.t0 ? 'z빵긋' : 'z멍'), pose: A2.pose(t > tMeet && t < Lx.t0 ? { hR: [340, 220] } : {}) });
  for (let i = 0; i < 3; i++) { const ph = ((t - Lx.t0 + 3) * 0.12 + i * 0.2) % 1; if (t > L6c.t0) g += `<path d="M${f1(400 + 1100 * ph)} ${f1(260 + 40 * i + 20 * Math.sin(t * 2 + i))} q14 -10 28 0 q14 -10 28 0" fill="none" stroke="${MN.ink2}" stroke-width="4" stroke-linecap="round"/>`; }      // 새
  let ui = mnHud(t, MN_C4, { cloud: 0 }) + mnTag(t, tForest, 240, 360, '산은 숲에서', { size: 34, t1: Lx.t0 }) + mnTag(t, tTown, 1700, 360, '나는 타타라바에서', { size: 34, t1: Lx.t0 }) + mnTag(t, tTog + 0.2, 960, 440, '함께 살아가자', { size: 40, t1: Lx.t1 - 0.3 });
  return { g, over: ui, cam: [960, lerp(560, 520, wide), lerp(1.12, 0.82, wide)] }; };

// d7 · d8 · d9 우리 현실(먹으로 그린 오늘의 거리): 제로가 걷는다 → 크레인과 나무 · 이웃 · 세대 → 길바닥의 금 양쪽에 선 두 사람
function mnCity(t, o = {}) { let g = mnBg('#EEF0F2') + `<rect x="-700" y="-700" width="5200" height="1500" fill="#F1F2F3"/>`;
  for (let i = 0; i < 14; i++) { const x = -300 + i * 300, h = 260 + 220 * hash(i + 3); g += `<rect x="${x}" y="${f1(800 - h)}" width="220" height="${f1(h)}" fill="${i % 3 ? '#C9CFD6' : '#B9C2CC'}" ${mnK(3, '#5A6470')}/>` + Array.from({ length: Math.floor(h / 70) }, (_, j) => `<rect x="${x + 30}" y="${f1(800 - h + 30 + j * 70)}" width="160" height="26" fill="#EEF2F6" opacity=".9"/>`).join(''); }
  return g + `<rect x="-700" y="800" width="5200" height="900" fill="#D9D6CF"/><path d="M-700 830 H4500" stroke="#B8B2A6" stroke-width="6"/>`; }
const mnNeighbor = emC({ vest: '#8E9AB8', vshade: 'rgba(30,40,80,0.2)' });
const mnYouth = emC({ vest: '#7FB77E', vshade: 'rgba(20,60,20,0.2)', hair: '#3A2A20' });
const mnElder = emC({ vest: '#A89884', vshade: 'rgba(60,40,20,0.2)', hairFront: `<path d="M92 150 Q96 70 200 62 Q304 70 308 150 Q280 110 200 106 Q120 110 92 150 Z" fill="#DADADA" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>` });
EM.mnnow = (t, lt, a) => { const s0 = emS0('mnnow'), L7 = emL1('d7'), L8 = emL1('d8'), L9 = emL1('d9');
  const tReal = mnA('d7', ['현실'], 0.6), tDev = mnA('d8', ['개발'], 0.05), tDig = mnA('d8', ['나의', '생존'], 0.35), tGen = mnA('d8', ['세대'], 0.75);
  let g = mnCity(t);
  // 개발과 보존: 크레인 · 언덕의 나무 한 그루
  g += `<path d="M900 800 V320 M900 330 H1260 M1220 330 V420" stroke="#E0A33A" stroke-width="12" fill="none"/><rect x="1200" y="420" width="40" height="30" fill="#E0A33A"/>` + `<path d="M1300 800 Q1450 640 1640 800 Z" fill="#A9C9A0"/>` + mnTree(1470, 700, 260, MN.emer, 0.9, 7, Math.sin(t));
  // 이웃 둘(문 앞), 세대(노인 · 젊은이)
  g += `<rect x="2100" y="560" width="110" height="240" fill="#8A6A4E" ${mnK(3)}/><rect x="2480" y="560" width="110" height="240" fill="#6E7E9E" ${mnK(3)}/>`;
  const dig = emE(t, tDig - 0.3, tDig + 0.3), gen = emE(t, tGen - 0.3, tGen + 0.3);
  g += gfActor(o => mnNeighbor(o), { t, seed: 160, x: 2600, y: 800, s: 0.55, turn: -0.4, look: [-0.8, 0], ex: emEx(dig > 0.5 ? 'z의심' : 'z기본'), pose: A2.pose({}) });
  g += gfActor(o => mnElder(o), { t, seed: 161, x: 3300, y: 800, s: 0.55, turn: 0.4, look: [0.8, 0], ex: emEx(gen > 0.5 ? 'z의심' : 'z기본'), pose: A2.pose({}) }) + gfActor(o => mnYouth(o), { t, seed: 162, x: 3560, y: 800, s: 0.55, turn: -0.4, look: [-0.8, 0], ex: emEx(gen > 0.5 ? 'z삐짐' : 'z기본'), pose: A2.pose({}) });
  // 제로(오늘의 우리)
  const zx = lerp(300, 2200, emE(t, s0, L8.t1 - 0.4)), w = gfWalk(zx, 0.7, 0.05), moving = t < L8.t1 - 0.4;
  if (t < L9.t0 - 0.15) g += gfActor(o => emZ(o), { t, seed: 3, x: zx, y: 800, s: 0.6, turn: moving ? 0.5 : 0, look: [0.8, 0], ex: emEx(t > tReal ? 'z멍' : 'z기본'), pose: moving ? w.pose : A2.pose({}) }, moving ? { dy: w.dy, sy: w.sy } : {});
  let ui = mnHud(t, MN_C4, { cloud: 0 });
  ui += mnTag(t, tDev, 960, 250, '개발과 보존', { size: 36, t1: tDig - 0.2 }) + mnTag(t, tDig, 960, 250, '나의 생존과 남의 존엄', { size: 36, t1: tGen - 0.2 }) + mnTag(t, tGen, 960, 250, '서로 다른 세대와 생각', { size: 36, t1: L8.t1 + 0.2 });
  let cx = t < tDev - 0.3 ? lerp(700, 1100, prog(t, s0, tDev)) : t < tDig - 0.3 ? 1250 : t < tGen - 0.3 ? 2380 : 3440;
  if (t > L9.t0 - 0.15) { // d9: 금 양쪽의 두 사람
    let g2 = mnCity(t) + `<path d="M960 830 L944 900 L976 980 L950 1080" fill="none" stroke="${MN.ink}" stroke-width="8" stroke-linecap="round"/>`;
    g2 += gfActor(o => emZ(o), { t, seed: 3, x: 640, y: 800, s: 0.75, turn: 0.4, look: [-0.3, 0.2], ex: emEx('z멍'), pose: A2.pose({}) }) + gfActor(o => mnNeighbor(o), { t, seed: 160, x: 1280, y: 800, s: 0.75, turn: -0.4, look: [0.3, 0.2], ex: emEx('z멍'), pose: A2.pose({}) });
    return { g: g2, over: ui + mnTag(t, L9.t0 + 0.6, 960, 300, '끝내 다 이해하지 못한 채', { size: 34 }), cam: [960, 560, lerp(1.0, 1.08, prog(t, L9.t0, L9.t1))] }; }
  return { g, over: ui, cam: [cx, 560, 1.0] }; };

// d10 · d10b · d11 오른손 클로즈업: 붕대는 없고 희미한 흉터 → 흉터가 땅의 금이 되고, 그 틈에서 새싹이 돋음
EM.mnscar = (t, lt, a) => { const s0 = emS0('mnscar'), L10 = emL1('d10'), Lb = emL1('d10b'), L11 = emL1('d11'), tScar = mnA('d10b', ['흉터'], 0.8), tLive = mnA('d11', ['살아가라고', '살아'], 0.72);
  const morph = emE(t, L11.t0 + 0.2, L11.t0 + 1.6);
  let g = mnBg('#F6EAD4') + `<rect x="-700" y="-700" width="3320" height="1400" fill="url(#mnDawnG)"/>` + mnMist(960, 620, 1200, 160, 0.7);
  if (morph < 1) { const op = 1 - morph, x = 1000, y = 1110, sc = 1.5, up = emE(t, L10.t0, L10.t0 + 0.9), sk = emE(t, tScar - 0.4, tScar + 0.4), P = A2.pose({ hL: [lerp(114, 34, up), lerp(406, 262, up)] });
    const SCAR = { follow: true, svg: `<g><circle cx="-38" cy="0" r="${f1(30 + 4 * Math.sin(t * 3))}" fill="url(#mnGlowG)" opacity="${f1(0.15 + 0.45 * sk)}"/><path d="M-50 -16 q-7 5 0 10 q7 5 0 10 q-7 5 0 10 M-34 -16 q-7 5 0 10 q7 5 0 10 q-7 5 0 10" fill="none" stroke="#C0675A" stroke-width="${f1(3.5 + 1.5 * sk)}" stroke-linecap="round" opacity="${f1(0.45 + 0.5 * sk)}"/></g>` };
    g += `<g opacity="${f1(op)}">` + mnHills([[221, 760, 60, 'mnRg3', 0.35, 0]]) + gfActor(o => mnTrav(Object.assign({ holdL: SCAR }, o)), { t, seed: 3, x, y, s: sc, turn: -0.15, look: [-0.8, 0.15], ex: emEx(t > tScar ? 'z울먹' : 'z멍'), pose: P }) + `</g>`; }
  if (morph > 0.01) { const gy = 760; g += `<g opacity="${f1(morph)}"><path d="M-700 ${gy} Q960 ${gy - 20} 2620 ${gy} V1780 H-700 Z" fill="#B9AE98"/><path d="M820 ${gy - 6} q40 30 80 4 q40 -20 80 10" fill="none" stroke="#8A7A64" stroke-width="7" stroke-linecap="round"/></g>`;
    const sp = emE(t, L11.t0 + 1.2, tLive + 0.4), sw = 6 * Math.sin(t * 1.4); if (sp > 0.01) g += `<g transform="translate(940 ${gy - 6}) scale(${f1(1.6 * sp)}) rotate(${f1(sw)})"><path d="M0 0 Q2 -40 0 -80" stroke="#4E9C6A" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M0 -60 Q-40 -86 -62 -66 Q-36 -46 0 -60 Z M0 -76 Q36 -110 64 -88 Q34 -64 0 -76 Z" fill="#7CC596" ${mnK(4)}/></g>` + mnMotes(t, 940, 520, 700, 400, 14, 61); }
  let ui = mnHud(t, MN_C4, { cloud: 0 }) + mnTag(t, tScar + 0.1, 1690, 240, '지워지지 않는 흉터', { size: 36, t1: L11.t0 + 0.4 });
  return { g, over: ui, cam: [lerp(lerp(960, 820, emE(t, L10.t0 + 0.6, tScar)), 940, morph), lerp(lerp(540, 600, emE(t, L10.t0 + 0.6, tScar)), 560, morph), lerp(lerp(1.0, 1.3, emE(t, L10.t0 + 0.6, tScar)), 1.0, morph) + 0.25 * emE(t, L11.t0 + 1.2, L11.t1)] }; };

// d12 · d13 금 건너편의 이웃: 붉은 안개 → 걷히면 지친 이웃과 아이 → 둘이 한 걸음씩, 사이에 새싹
EM.mnstep = (t, lt, a) => { const s0 = emS0('mnstep'), L12 = emL1('d12'), L13 = emL1('d13'), tEnemy = mnA('d12', ['적이라고'], 0.35), tReason = mnA('d12', ['절박한', '이유'], 0.75), tStep = mnA('d13', ['한', '걸음'], 0.6), tLook = mnA('d13', ['바라보는'], 0.4);
  const haze = emE(t, tEnemy - 0.4, tEnemy + 0.3) * (1 - emE(t, tReason - 0.2, tReason + 0.8)), step = emE(t, tStep - 0.3, tStep + 0.5);
  let g = mnCity(t) + `<rect x="-700" y="-700" width="5200" height="1500" fill="#FFE9C4" opacity=".25"/>` + `<path d="M960 830 L944 900 L976 980 L950 1080" fill="none" stroke="${MN.ink}" stroke-width="8" stroke-linecap="round" opacity="${f1(1 - 0.5 * step)}"/>`;
  const zx = lerp(620, 790, step), nx = lerp(1300, 1130, step);
  g += gfActor(o => emZ(o), { t, seed: 3, x: zx, y: 800, s: 0.75, turn: 0.45, look: [0.9, 0], ex: emEx(t > tLook ? 'z빵긋' : t > tReason ? 'z충격' : 'z의심'), pose: A2.pose({}) });
  const child = emC({ vest: '#F2C14E', vshade: 'rgba(120,80,0,0.2)' });
  g += gfActor(o => mnNeighbor(o), { t, seed: 160, x: nx, y: 800, s: 0.75, turn: -0.45, look: [-0.9, 0], ex: emEx(t > tLook ? 'z빵긋' : 'z울먹'), pose: A2.pose({ hR: [320, 450] }), sweat: t > tReason && t < tLook }) + gfActor(o => child(o), { t, seed: 170, x: nx + 140, y: 800, s: 0.42, turn: -0.3, look: [-0.6, -0.3], ex: emEx('z기본'), pose: A2.pose({ hL: [80, 300] }) });
  if (haze > 0.01) g += mnBlot(nx + 40, 620, 230, haze, 171, { t, op: 0.6 * haze, sy: 1.5 });
  const sp = emE(t, tStep + 0.1, L13.t1); if (sp > 0.01) g += `<g transform="translate(960 830) scale(${f1(sp)})"><path d="M0 0 Q2 -30 0 -60" stroke="#4E9C6A" stroke-width="6" fill="none"/><path d="M0 -44 Q-30 -64 -46 -50 Q-26 -34 0 -44 Z M0 -56 Q28 -80 48 -64 Q26 -46 0 -56 Z" fill="#7CC596" ${mnK(3)}/></g>`;
  let ui = mnHud(t, MN_C4, { cloud: 0 }) + `<ellipse cx="1300" cy="560" rx="700" ry="600" fill="url(#mnRedG)" opacity="${f1(0.5 * haze)}"/>` + mnSeal(t, tEnemy, 1340, 300, '적', { size: 50, t1: tReason - 0.1 }) + mnTag(t, tReason + 0.3, 1340, 300, '나만큼 절박한 이유', { size: 34, t1: L13.t0 + 0.6 }) + mnTag(t, tStep, 960, 300, '한 걸음', { size: 40 });
  return { g, over: ui, cam: [960, 580, lerp(1.0, 1.15, prog(t, s0, L13.t1))] }; };

// d14 엔딩 카드(말 없음): 새벽 능선 + 새싹, 얇은 명조 두 줄
EM.mnend = (t, lt, a) => { const s0 = emS0('mnend');
  let g = mnDawnBg() + mnSun(960, 380, 90, '#FFE0A8', 1) + mnHills([[201, 640, 110, 'mnRg3', 0.4, 0]]) + `<path d="${mnRidge(202, 820, 40)}" fill="#C9C29E"/><rect x="-700" y="860" width="3320" height="900" fill="#BFB894"/>`;
  g += `<g transform="translate(960 830) scale(1.6) rotate(${f1(5 * Math.sin(t * 1.3))})"><path d="M0 0 Q2 -30 0 -60" stroke="#4E9C6A" stroke-width="6" fill="none"/><path d="M0 -44 Q-30 -64 -46 -50 Q-26 -34 0 -44 Z M0 -56 Q28 -80 48 -64 Q26 -46 0 -56 Z" fill="#7CC596" ${mnK(3)}/></g>` + mnMotes(t, 960, 500, 1200, 500, 18, 71);
  let ui = `<rect x="0" y="180" width="1920" height="300" fill="#FBF5E8" opacity=".55"/>` + mnInkText(t, s0 + 0.3, 960, 300, '완전한 화해는 없다.', 66, { d: 0.9, ls: 4 }) + mnInkText(t, s0 + 1.3, 960, 410, '그래도, 함께 살아가자.', 66, { d: 0.9, ls: 4, col: MN.red });
  return { g, over: ui, cam: [960, 560, lerp(1.0, 1.04, prog(t, s0, s0 + 3.5))] }; };

// d15 · d15b 질문 카드: 시청자가 채울 빈칸
EM.mnask = (t, lt, a) => { const s0 = emS0('mnask'), L15 = emL1('d15'), Lb = emL1('d15b'), tCmt = mnA('d15b', ['댓글'], 0.5);
  let g = mnDawnBg() + mnSun(1560, 300, 70, '#FFE0A8', 1) + mnHills([[211, 640, 110, 'mnRg3', 0.4, 0]]) + `<path d="${mnRidge(212, 840, 40)}" fill="#C9C29E"/><rect x="-700" y="880" width="3320" height="900" fill="#BFB894"/>`;
  g += gfActor(o => mnSan(o), { t, seed: 22, x: 360, y: 860, s: 0.5, turn: -0.4, look: [-0.7, -0.2], ex: emEx('z빵긋'), pose: A2.pose({}) }) + gfActor(o => mnTraveler(o, 0.2), { t, seed: 3, x: 1560, y: 860, s: 0.5, turn: 0.4, look: [0.7, -0.2], ex: emEx('z빵긋'), pose: A2.pose(t > tCmt ? { hR: [340, 220] } : {}) });
  const k = gfIn(t, s0 + 0.2);
  let ui = mnHud(t, MN_C4, { cloud: 0 }) + `<g transform="translate(960 400) scale(${f1(Math.min(1.02, k))})"><rect x="-560" y="-170" width="1120" height="300" rx="10" fill="#FBF6EA" ${mnK(4)}/><rect x="-540" y="-150" width="1080" height="260" rx="6" fill="none" stroke="${MN.ink3}" stroke-width="2"/>` +
    mnTx(0, -60, '함께 살아가자던 그 대답,', 50, MN.ink, { w: 700 }) + mnTx(0, 20, '당신에게 오래 남은 장면은?', 54, MN.red, { w: 900 }) + `<path d="M-240 80 H240" stroke="${MN.ink3}" stroke-width="3" stroke-dasharray="12 10"/></g>` + mnTag(t, tCmt, 960, 620, '댓글로 · 오래 남은 장면', { size: 32 });
  return { g, over: ui, cam: [960, 560, lerp(1.0, 1.03, prog(t, s0, Lb.t1))] }; };
