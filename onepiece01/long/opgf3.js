/* 원피스 편 4~6장: 천국과 지옥 · 소크라테스의 고전 · 날카로운 반론 · 감옥의 웃음 · 새장을 부순 주먹 · 생중계 사죄 · 현실 · 끝 장면 · 질문
   세 인물은 얼굴 없는 색 그림자 + 이름 칩: 루피 = 주황, 후지토라 = 청록, 도플라밍고 = 우리 보라 줄 인형사. 작품 겉모습(모자 · 옷 · 무기 · 전보벌레)은 그리지 않는다. */
const OP_LUF = '#FF9A5A', OP_FUJ = '#4FB0A6';
// 무릎 꿇고 이마를 땅에 댄 그림자(도게자)
// 세 사람 카드(얼굴 없는 그림자 + 이름)
function opTrio(x, y, k, t, who, o = {}) { if (k <= 0.01) return ''; const col = who === 'luf' ? '#FFE2CC' : who === 'fuj' ? '#D6F2EE' : '#EDE2FF', nm = who === 'luf' ? '루피' : who === 'fuj' ? '후지토라' : '도플라밍고';
  const fig = who === 'dof' ? opPup(0, 120, 0.42, t, { laugh: o.laugh || 0, hR: [120, -300], hL: [-120, -220] }) : who === 'fuj' && o.kneel ? opKneel(-50, 112, 0.46) : opShade(0, 116, 0.54, who === 'luf' ? OP_LUF : OP_FUJ, 1, { t, shadow: false });
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * 1000) / 1000}) rotate(${o.rot || 0})"><rect x="-170" y="-230" width="340" height="460" rx="24" fill="#FFFFFF" ${opK(8)}/><rect x="-150" y="-210" width="300" height="330" rx="14" fill="${col}"/><clipPath id="opTrioC${who}"><rect x="-150" y="-210" width="300" height="330" rx="14"/></clipPath><g clip-path="url(#opTrioC${who})">${fig}</g>` +
    opT(0, 182, nm, 46, OP_INK, { w: 900 }) + (o.sub ? opT(0, 222, o.sub, 30, '#555', { w: 800 }) : '') + (o.hi ? `<rect x="-182" y="-242" width="364" height="484" rx="30" fill="none" stroke="#FFB020" stroke-width="12"/>` : '') + `</g>`; }
// 게임 창(제목 띠 + 안쪽)
const opWin = (x, y, w, h, k, title, inner, col = '#2F74C0') => k <= 0.01 ? '' : `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * 1000) / 1000})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="22" fill="#FFFFFF" ${opK(8)}/><path d="M${-w / 2 + 22} ${-h / 2} H${w / 2 - 22} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 22} V${-h / 2 + 70} H${-w / 2} V${-h / 2 + 22} Q${-w / 2} ${-h / 2} ${-w / 2 + 22} ${-h / 2} Z" fill="${col}"/>${opT(0, -h / 2 + 48, title, 36, '#FFFFFF', { w: 900, ls: 2 })}${inner}</g>`;
// 지하 감옥(밝은 청록 돌벽 + 횃불)
function opDungeon(t) { let g = `<rect x="-800" y="-800" width="3520" height="2680" fill="url(#opDung)"/>`;
  for (let r = 0; r < 12; r++) for (let c = 0; c < 18; c++) g += `<rect x="${-600 + c * 200 + (r % 2) * 100}" y="${-200 + r * 100}" width="196" height="96" rx="10" fill="#7EC4DA" opacity=".55"/>`;
  g += [260, 1660].map(x => `<g transform="translate(${x} 380)"><circle r="${f1(150 + Math.sin(t * 9) * 10)}" fill="url(#opGlowG)"/><rect x="-14" y="0" width="28" height="90" fill="#8A5A3A" ${opK(5)}/><path d="M0 -70 Q30 -30 18 0 H-18 Q-30 -30 0 -70 Z" fill="#FFB020" ${opK(4)}/></g>`).join('');
  g += `<rect x="-800" y="880" width="3520" height="900" fill="#6FB0C8"/><path d="M-800 880 H2720" ${opK(6, '#3A7A90')}/>`;
  return g; }
const opBars = (x0, x1, y0, y1, op = 1) => `<g opacity="${op}">${Array.from({ length: Math.round((x1 - x0) / 70) + 1 }, (_, i) => `<rect x="${x0 + i * 70 - 8}" y="${y0}" width="16" height="${y1 - y0}" rx="6" fill="#9AA6B8" ${opK(4, '#4A5A70')}/>`).join('')}<rect x="${x0 - 20}" y="${y0 - 20}" width="${x1 - x0 + 40}" height="24" rx="8" fill="#9AA6B8" ${opK(4, '#4A5A70')}/></g>`;
// 사무실(밝은 회의실)
function opOffice(t, o = {}) { let g = `<rect x="-800" y="-800" width="3520" height="2680" fill="url(#opOffice)"/>`;
  g += [0, 1, 2].map(i => `<rect x="${1300 + i * 230}" y="140" width="200" height="420" rx="8" fill="#CDE8FF" ${opK(6, '#8AA4C8')}/>${[0, 1, 2, 3].map(k => `<rect x="${1330 + i * 230}" y="${300 + k * 60}" width="40" height="${260 - k * 60}" fill="#A9C8E8"/>`).join('')}`).join('');
  g += `<g data-qa="set"><rect x="200" y="180" width="760" height="460" rx="14" fill="#FFFFFF" ${opK(8)}/>${o.board || ''}</g>`;
  g += `<rect x="-800" y="880" width="3520" height="900" fill="#C8D4E4"/><path d="M-800 880 H2720" ${opK(6, '#7A8AA8')}/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${-600 + i * 300} 880 V1100" stroke="#B4C2D6" stroke-width="4"/>`).join('');
  return g; }
const opTrophy = (x, y, s) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s * 1000) / 1000})"><path d="M-60 -140 H60 Q60 -40 0 -20 Q-60 -40 -60 -140 Z" fill="${OP_GOLD}" ${opK(6)}/><path d="M-60 -120 Q-100 -110 -80 -70 Q-70 -50 -40 -50 M60 -120 Q100 -110 80 -70 Q70 -50 40 -50" fill="none" ${opK(6)}/><rect x="-12" y="-22" width="24" height="40" fill="${OP_GOLD}" ${opK(5)}/><rect x="-50" y="16" width="100" height="24" rx="6" fill="#B07A44" ${opK(5)}/></g>`;
// 붙잡은 물건이 손을 따라오게: 제로 손 위치(세계 좌표)
const opZH = (x, y, s, h) => [x + (h[0] - 200) * s, y + (h[1] - 560) * s];

/* ---------- d1~d3: 가장 뼈 때리는 문장 · 천국과 지옥 ---------- */
EM.opkids = (t, lt, a) => { const s0 = emS0('opkids'), D1 = emL1('d1'), D2 = emL1('d2'), D3 = emL1('d3');
  const tBone = opA('d1', ['뼈'], 0.5), tPeace = opA('d2', ['평화'], 0.1), tWar = opA('d2', ['전쟁'], 0.45), tVal = opA('d2', ['가치관'], 0.75);
  const tChu = opA('d3', ['중이병', '중2병', '중'], 0.2), tWhy = opA('d3', ['결정적'], 0.4), tHeaven = opA('d3', ['천국'], 0.66), tHell = opA('d3', ['지옥'], 0.76), tBoth = opA('d3', ['둘'], 0.84);
  const sh = opCut(t, [[0], [D2.t0 - 0.12], [D3.t0 - 0.12], [tHeaven - 0.15]]);
  let g = '', ui = '', cam = [960, 540, 1];
  if (sh <= 1) { g += opWarBg(t, { off: sh === 0 ? -(t - s0) * 30 : 0 }) + `<g data-qa="set">${opFort(760, 640, 0.75)}</g>`;
    const talk = sh === 1 ? clamp(env(t) * 2.2, 0, 1) : 0;
    g += opPup(700, 640, sh === 1 ? 0.78 : 0.6, t, { laugh: sh === 1 ? 0.3 * (1 - talk) : 0.6, talk, hR: [140, -420], hL: [-150, -330], str: 300 });
    if (sh === 0) { const rw = (t - s0) * 3; g += [0, 1, 2, 3, 4].map(i => `<rect x="-800" y="${f1(((i * 240 + rw * 300) % 1300) - 100)}" width="3520" height="10" fill="#FFFFFF" opacity=".35"/>`).join('');
      ui += `<g transform="translate(1660 120)"><rect x="-200" y="-46" width="400" height="92" rx="16" fill="#141414" opacity=".8"/>${opT(-60, 18, '◀◀', 50, '#FFFFFF', { w: 900 })}${opT(70, 16, 'REPLAY', 40, '#FFFFFF', { w: 900, ls: 4 })}</g>`;
      if (t > tBone) ui += gfChipAt(t, tBone, 1200, 300, '가장 뼈 때리는 문장', { size: 42, bg: '#FFE08A' });
      cam = [900, 520, lerp(1.0, 1.15, emE(t, s0, D1.t1))]; }
    else { ui += opPanel(1380, 330, gfIn(t, tPeace - 0.1) * 0.6, 'war', t) + opPanel(1380, 640, gfIn(t, tWar - 0.1) * 0.6, 'peace', t);
      if (t > tPeace + 0.2) ui += gfChipAt(t, tPeace + 0.2, 1380, 470, '평화를 모르는 아이', { size: 30, bg: '#FFE2D6' });
      if (t > tWar + 0.2) ui += gfChipAt(t, tWar + 0.2, 1380, 780, '전쟁을 모르는 아이', { size: 30, bg: '#DFF3FF' });
      if (t > tVal) ui += `<g transform="translate(1720 485)">${gfStamp(t, tVal, '≠', { size: 64, rot: 0 })}</g>`;
      cam = [lerp(760, 700, emE(t, D2.t0, D2.t1)), 420, lerp(1.45, 1.55, emE(t, D2.t0, D2.t1))]; } }
  else if (sh === 2) {   // 흔한 '중이병' 대사? → 아님
    g += `<rect x="-800" y="-800" width="3520" height="2680" fill="#F3EDFF"/>` + gfRays(t, 960, 520, 1500, '#FFFFFF', 16, 0.5, 6) + opComic(960, 470, 1.0, t, { laugh: 0.8 });
    if (t > tChu) ui += gfChipAt(t, tChu, 1450, 230, '흔한 악당 대사?', { size: 42, bg: '#FFFFFF' });
    if (t > tWhy) ui += `<g transform="translate(1450 330)" data-qa="cover">${gfStamp(t, tWhy, '아님', { size: 60 })}</g>`;
    cam = [960, 520, lerp(1.0, 1.05, emE(t, D3.t0, tHeaven))]; }
  else {   // 위: 천국(구름 위 궁전) / 아래: 지옥(불타는 마을의 주황 하늘)
    g += `<rect x="-800" y="-800" width="3520" height="1340" fill="url(#opSky)"/>` + gfClouds(t, 120, 4, 6, 9, 1) + opPalace(960, 470, 0.7, t);
    g += `<rect x="-800" y="540" width="3520" height="1400" fill="url(#opRuin)"/>` + [[200, 0], [600, 1], [1300, 2], [1700, 3]].map(([x, i]) => `<path d="M${x - 120} 900 V${760 - i % 2 * 40} L${x - 40} ${700 - i % 2 * 40} L${x + 30} 760 L${x + 120} 740 V900 Z" fill="#B9937A" ${opK(5, '#7A5A48')}/>${opFire(x, 760 - (i % 2) * 40, 0.8, t, i)}`).join('') + `<rect x="-800" y="900" width="3520" height="900" fill="#E8C8A8"/>`;
    g += `<path d="M-800 540 H2720" stroke="#141414" stroke-width="10"/>`;
    const dn = emE(t, tHell - 0.3, tHell + 0.4);
    g += opPup(1300, lerp(410, 900, dn), 0.34, t, { bar: false, grin: lerp(0.6, 0, dn), hR: [120, -260], hL: [-120, -260] });
    if (t > tHeaven) ui += gfChipAt(t, tHeaven, 400, 300, '천국', { size: 52, bg: '#FFF6C8' });
    if (t > tHell) ui += gfChipAt(t, tHell, 400, 700, '지옥', { size: 52, bg: '#FFD7C0' });
    if (t > tBoth) ui += gfChipAt(t, tBoth, 1560, 540, '둘 다 살아 봤다', { size: 40, bg: '#FFE08A' });
    cam = [960, 540, 1]; }
  return { g, over: ui + opRuleNow(t), cam }; };

/* ---------- d4~d5: 모든 걸 누리던 아이 → 추락 → 성난 불빛 · 두 아이의 '정의' ---------- */
EM.opfall = (t, lt, a) => { const s0 = emS0('opfall'), D4 = emL1('d4'), D5 = emL1('d5');
  const tBorn = opA('d4', ['태어날'], 0.03), tAll = opA('d4', ['누리던'], 0.25), tDown = opA('d4', ['지상'], 0.42), tMob = opA('d4', ['성난', '군중'], 0.55), tHell = opA('d4', ['지옥'], 0.9);
  const tSafe = opA('d5', ['안전한'], 0.04), tMoral = opA('d5', ['도덕'], 0.3), tWarK = opA('d5', ['전쟁터'], 0.66), tPow = opA('d5', ['힘뿐'], 0.92);
  const sh = opCut(t, [[0], [tDown - 0.12], [tMob - 0.12], [D5.t0 - 0.12]]);
  let g = '', ui = '', cam = [960, 540, 1];
  const stat = (name, hp, col) => opWin(1560, 300, 460, 250, 1, 'STATUS', `${opT(-200, -20, '신분', 30, '#666', { a: 'start', w: 800 })}${opT(200, -20, name, 36, col, { a: 'end', w: 900 })}${opT(-200, 50, 'HP', 30, '#666', { a: 'start', w: 800 })}<rect x="-130" y="26" width="330" height="34" rx="12" fill="#E2E6EE" ${opK(4)}/><rect x="-130" y="26" width="${f1(330 * hp)}" height="34" rx="12" fill="${hp > 0.5 ? '#5ACB6A' : OP_RED}"/>`, hp > 0.5 ? '#C8901E' : '#A0181E');
  if (sh === 0) {   // 구름 위 테라스: 아이는 방석 위, 하얀 그림자들이 시중든다
    g += opSkyBg(t, { sx: 300 }) + gfClouds(t, 860, 6, 4, 6, 1) + `<rect x="-800" y="900" width="3520" height="900" fill="#FFFFFF"/>` + opPalace(1500, 900, 0.9, t);
    g += `<g data-qa="set"><ellipse cx="760" cy="880" rx="200" ry="50" fill="#E5484D" ${opK(6)}/><ellipse cx="760" cy="866" rx="170" ry="34" fill="#FF8A8A"/></g>`;
    g += opPup(760, 860, 0.42, t, { sit: 1, bar: false, grin: 0.8, laugh: 0.2, hR: [130, -210], hL: [-130, -210] });
    g += opShade(440, 900, 0.34, '#FFFFFF', 1, { kind: 'servant', t, hR: [556, 688], rubber: true, look: [0.7, 0.1] }) + `<g transform="translate(560 690)"><ellipse rx="70" ry="14" fill="#E2E6EE" ${opK(5)}/><circle cx="-20" cy="-18" r="18" fill="#FF8A8A" ${opK(4)}/><circle cx="20" cy="-18" r="18" fill="#FFD36A" ${opK(4)}/></g>`;
    g += opShade(1080, 900, 0.34, '#FFFFFF', 1, { kind: 'servant', t, hL: [980, 624 + Math.sin(t * 4) * 20], rubber: true, handL: 'grip', look: [-0.7, 0] }) + `<g transform="translate(${f1(980)} ${f1(620 + Math.sin(t * 4) * 20)}) rotate(${f1(Math.sin(t * 4) * 20)})"><path d="M0 0 L-40 -90 Q0 -110 40 -90 Z" fill="#FFF6C8" ${opK(5)}/></g>`;
    ui += stat('천룡인', 1, '#C8901E');
    if (t > tAll) ui += gfChipAt(t, tAll, 760, 230, '모든 걸 누리던 아이', { size: 40, bg: '#FFF6C8' });
    cam = [lerp(900, 840, emE(t, s0, tDown)), 600, lerp(1.05, 1.15, emE(t, s0, tDown))]; }
  else if (sh === 1) {   // 구름이 갈라지고 떨어진다
    const fall = emE(t, tDown - 0.1, tMob - 0.1), drop = emE(t, tDown - 0.1, tDown + 0.3);
    g += opSkyBg(t, { sx: 300 }) + `<g transform="translate(0 ${f1(-1400 * fall)})">${gfClouds(t, 860, 6, 4, 6, 1)}<path d="M-800 900 H880 L920 940 L880 1000 H-800 Z M1040 900 H2720 V1000 H1040 L1000 950 Z" fill="#FFFFFF" ${opK(6, '#A9C4E0')}/></g>`;
    g += `<rect x="-800" y="-800" width="3520" height="2680" fill="url(#opRuin)" opacity="${f1(0.7 * emE(t, tMob - 1.2, tMob - 0.1))}"/>`;
    g += `<g transform="translate(960 ${f1(lerp(860, 600, drop) + Math.sin(t * 9) * 12)}) rotate(${f1(fall * 160 + Math.sin(t * 7) * 6)})">${opPup(0, 160, 0.42, t, { bar: false, grin: 0, fear: 1, hR: [150, -300], hL: [-150, -300] })}</g>` + emSpeed(t, 960, 60, 900, 900, 10, '#FFFFFF') + gfEmote(t, tDown + 0.1, 1060, 330, 'shock', { hold: 1.6 });
    ui += stat('추락', lerp(1, 0.5, fall), '#A0181E') + gfChipAt(t, tDown, 760, 230, '지상으로', { size: 40, bg: '#FFFFFF' });
    cam = [960, 540, 1]; }
  else if (sh === 2) {   // 성난 군중의 횃불(밝은 주황 저녁) — 아이는 웅크리고 땀을 흘린다
    g += `<rect x="-800" y="-800" width="3520" height="2680" fill="url(#opRuin)"/>` + [[200, 0], [1700, 3]].map(([x, i]) => `<path d="M${x - 160} 880 V${640} L${x} 560 L${x + 160} 640 V880 Z" fill="#C9A388" ${opK(5, '#7A5A48')}/>${opFire(x, 600, 1.2, t, i)}`).join('') + `<rect x="-800" y="880" width="3520" height="900" fill="#E8C8A8"/><path d="M-800 880 H2720" ${opK(6, '#7A5A48')}/>`;
    g += opPup(960 + Math.sin(t * 50) * 3, 880, 0.5, t, { bar: false, grin: 0, fear: 1, hR: [60, -260], hL: [-60, -260] }) + gfEmote(t, tMob + 0.2, 1030, 590, 'sweat', { hold: 2.5 }) + gfEmote(t, tMob + 0.6, 880, 560, 'shock', { hold: 2.0 });
    for (let i = 0; i < 8; i++) { const x = i < 4 ? 300 + i * 130 : 1260 + (i - 4) * 130, y = 900 + (i % 2) * 20, sh2 = Math.sin(t * 6 + i) * 10;
      g += opShade(x, y, 0.32, '#8A6A5A') + `<g transform="translate(${f1(x + (i < 4 ? 50 : -50))} ${f1(y - 230 + sh2)})"><rect x="-8" y="0" width="16" height="120" fill="#6A4A2A" ${opK(4)}/>${opFire(0, 0, 0.5, t, i)}</g>`; }
    const tArr = opA('d4', ['화살을', '화살'], 0.8);
    [[800, 26, -1], [1120, -22, 1], [1190, -34, 1], [730, 38, -1]].forEach(([x, r, dir], i) => { const u = emE(t, tArr - 0.15 + i * 0.1, tArr + 0.05 + i * 0.1); if (u <= 0) return;
      g += `<g transform="translate(${f1(x + (1 - u) * dir * 620)} ${f1(884 - (1 - u) * 560)}) rotate(${r})"><path d="M0 0 V-120" stroke="#141414" stroke-width="9" stroke-linecap="round"/><path d="M0 0 V-120" stroke="#C9A26A" stroke-width="4" stroke-linecap="round"/><path d="M0 -120 l-14 -26 l14 8 l14 -8 Z" fill="#E5484D" ${opK(3)}/></g>` + (u >= 1 ? gfPuff(t, tArr + 0.05 + i * 0.1, x, 884, 0.6) : ''); });
    ui += stat('없음', 0.18, '#A0181E');
    if (t > tMob) ui += gfChipAt(t, tMob, 960, 230, '성난 군중', { size: 40, bg: '#FFE2D6' });
    if (t > tHell) ui += `<g transform="translate(640 360)">${gfStamp(t, tHell, '지옥', { size: 72 })}</g>`;
    cam = [960, 600, lerp(1.0, 1.1, emE(t, tMob, D4.t1))]; }
  else {   // 두 아이: 성 안 / 전쟁터
    g += `<rect x="-800" y="-800" width="1760" height="2680" fill="#FFF0DA"/>` + emShelf(120, 360, 600, 4) + `<rect x="-800" y="880" width="1760" height="900" fill="#E8C8A0"/>` + emTable(560, 880, 520, 200) + [[440, 660, '#FF8A8A'], [540, 650, '#FFD36A'], [640, 660, '#9BDB7E']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="34" fill="${c}" ${opK(5)}/>`).join('');
    g += gfActor(emZ, { t, seed: 101, x: 300, y: 880, s: 0.55, vest: '#FFD36A', ex: emEx('z빵긋'), look: [0.5, 0], pose: A2.pose({ hL: [150, 330], hR: [260, 320] }) }, {}) + `<g transform="translate(${f1(300 + 40 * 0.55)} ${f1(880 - 230 * 0.55)})"><rect x="-44" y="-34" width="88" height="64" rx="6" fill="#3E6FB0" ${opK(5)}/></g>`;
    g += `<rect x="960" y="-800" width="1760" height="2680" fill="url(#opRuin)"/><path d="M1100 880 L1180 720 L1260 780 L1300 640 L1380 700 L1420 880 Z M1600 880 L1650 700 L1740 760 L1800 880 Z" fill="#B9937A" ${opK(5, '#7A5A48')}/>${opFire(1500, 720, 0.8, t, 2)}<rect x="960" y="880" width="1760" height="900" fill="#D8B898"/>`;
    g += gfActor(emZ, { t, seed: 102, x: 1460, y: 880, s: 0.55, vest: '#9A8C7E', vshade: 'rgba(0,0,0,0.18)', ex: emEx('z결심'), look: [-0.3, 0], pose: A2.pose({ hR: [300, 300], hL: [120, 340] }) }, {}) + `<path d="M${f1(1460 + 100 * 0.55)} ${f1(880 - 260 * 0.55)} l80 -160" stroke="#8A6A3A" stroke-width="14" stroke-linecap="round"/>`;
    g += `<path d="M960 -100 V1200" stroke="#141414" stroke-width="10"/>`;
    if (t > tSafe) ui += gfChipAt(t, tSafe, 480, 230, '안전한 성 안의 아이', { size: 36, bg: '#FFFFFF' });
    if (t > tMoral) ui += gfChipAt(t, tMoral, 480, 330, "'정의' = 도덕 · 양심", { size: 40, bg: '#DFF3FF' });
    if (t > tWarK) ui += gfChipAt(t, tWarK, 1440, 230, '전쟁터의 아이', { size: 36, bg: '#FFFFFF' });
    if (t > tPow) ui += gfChipAt(t, tPow, 1440, 330, "'정의' = 살아남을 힘", { size: 40, bg: '#FFE2D6' });
    cam = [960, 540, 1]; }
  return { g, over: ui + opRuleNow(t), cam }; };

/* ---------- d6~d8: 논파 실패 · 아홉 권 더 · 차가운 작동 원리 ---------- */
EM.opsocra = (t, lt, a) => { const s0 = emS0('opsocra'), D6 = emL1('d6'), D7 = emL1('d7'), D8 = emL1('d8');
  const tHit = opA('d6', ['한 방'], 0.7), tMiss = opA('d6', ['못했습니다', '논파'], 0.88), t9 = opA('d7', ['9권', '구권', '아홉'], 0.35), tIdeal = opA('d7', ['이상국가'], 0.7);
  const tGear = opA('d8', ['작동'], 0.3), t99 = opA('d8', ['99', '구십구'], 0.8), tBitter = opA('d8', ['씁쓸'], 0.65);
  const sh = opCut(t, [[0], [D7.t0 - 0.12], [D8.t0 - 0.12]]);
  let g = '', ui = '', cam = [960, 540, 1];
  if (sh === 0) {   // 아테네 대결: 체력 막대 + 'MISS'
    const C = { x: 960, y: 760, z: 1.2 }, atk = emE(t, tHit - 0.3, tHit), back = emE(t, tHit, tHit + 0.5);
    let main = opGreek({ t, seed: 41, x: 700 + 160 * atk * (1 - back), y: 1000, s: 0.7, ex: emEx(t > tMiss ? 'z당황' : 'z결심'), headFx: OP_SOC, look: [0.6, 0], pose: A2.pose({ hR: [330, 260], hL: [120, 330] }) });
    main += opGreek({ t, seed: 42, x: 1240, y: 1000, s: 0.74, ex: emEx(t > tMiss ? 'z히죽' : 'z기본'), headFx: OP_THR, toga: '#F6E2D8', togaStripe: OP_RED, look: [-0.6, 0], crossArms: true });
    g += stAgora(C, t, { main });
    const hp2 = t > tMiss ? 0.97 : 1, hpb = (x, nm, v, flip) => `<g transform="translate(${x} 230)"><rect x="-330" y="-26" width="660" height="52" rx="14" fill="#FFFFFF" ${opK(6)}/><rect x="${flip ? 330 - 640 * v : -320}" y="-16" width="${f1(640 * v)}" height="32" rx="10" fill="#5ACB6A"/>${opT(flip ? 310 : -310, -40, nm, 30, OP_INK, { a: flip ? 'end' : 'start', w: 900 })}</g>`;
    ui += hpb(560, '소크라테스', 1, false) + hpb(1360, '트라시마코스', hp2, true) + opT(960, 244, 'VS', 44, OP_RED, { w: 900 });
    if (t > tHit - 0.2) ui += opBubble(t, tHit - 0.2, 700, 420, '논파!', { size: 50, tail: 40, out: tMiss + 0.3 });
    if (t > tMiss) ui += `<g transform="translate(1240 420)">${gfStamp(t, tMiss, 'MISS', { size: 70, col: '#2F74C0' })}</g>`;
    cam = [960, 540, 1]; }
  else if (sh === 1) {   // 두루마리가 쌓인다(+9권) → 이상국가 설계도
    g += `<rect x="-800" y="-800" width="3520" height="2680" fill="#FFF6E6"/>` + emShelf(-100, 300, 900, 3) + `<rect x="-800" y="880" width="3520" height="900" fill="#D9B48A"/><path d="M-800 880 H2720" ${opK(6)}/>` + emTable(820, 880, 760, 200);
    const n = Math.min(10, 1 + Math.floor(clamp((t - D7.t0) / Math.max(0.5, t9 - D7.t0 + 0.6), 0, 1) * 9));
    for (let i = 0; i < n; i++) g += opScroll(620 + (i % 2) * 30, 660 - i * 36, 1.2, (i % 3 - 1) * 4);
    g += opGreek({ t, seed: 41, x: 1060, y: 880, s: 0.62, ex: emEx(t > tIdeal ? 'z결심' : 'z졸음'), headFx: OP_SOC, look: [-0.5, 0.1], pose: A2.pose({ hR: [260, 330], hL: [140, 330] }) });
    const bp = emE(t, tIdeal - 0.2, tIdeal + 0.5);
    if (bp > 0.01) g += `<g transform="translate(1440 520)"><rect x="-260" y="-200" width="${f1(520 * bp)}" height="400" fill="#3E6FB0" ${opK(7)}/><g opacity="${f1(bp)}" stroke="#FFFFFF" stroke-width="5" fill="none"><circle r="130"/><circle r="70"/><path d="M-130 0 H130 M0 -130 V130"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${f1(Math.cos(i) * 100 - 15)}" y="${f1(Math.sin(i) * 100 - 15)}" width="30" height="30"/>`).join('')}</g></g>`;
    if (t > t9) ui += gfChipAt(t, t9, 640, 230, `+9권 · 총 10권`, { size: 44, bg: '#FFE08A' });
    if (t > tIdeal) ui += gfChipAt(t, tIdeal + 0.2, 1440, 230, '이상국가 설계', { size: 40, bg: '#DFF3FF' });
    cam = [960, 540, lerp(1.0, 1.05, emE(t, D7.t0, D7.t1))]; }
  else {   // 하늘 아래 큰 톱니(현실의 작동 원리) + 99% 막대
    g += `<rect x="-800" y="-800" width="3520" height="2680" fill="#DDEEFF"/>` + gfClouds(t, 140, 4, 6, 9, 1) + `<rect x="-800" y="880" width="3520" height="900" fill="#C8D8EC"/><path d="M-800 880 H2720" ${opK(6, '#7A8AA8')}/>`;
    g += [[700, 540, 220, 1], [1060, 380, 140, -1.6], [1080, 720, 120, -1.8]].map(([x, y, r, sp]) => `<g transform="translate(${x} ${y}) rotate(${f1(t * 30 * sp)})"><circle r="${r}" fill="#B8C8E0" ${opK(8, '#5A6A88')}/>${Array.from({ length: 10 }, (_, k) => `<rect x="-22" y="${-r - 34}" width="44" height="44" rx="6" fill="#B8C8E0" ${opK(6, '#5A6A88')} transform="rotate(${k * 36})"/>`).join('')}<circle r="${r * 0.3}" fill="#FFFFFF" ${opK(6, '#5A6A88')}/></g>`).join('');
    g += opPup(1640, 880, 0.5, t, { laugh: t > tBitter ? 0.7 : 0.2, hR: [120, -300], hL: [-120, -220] });
    if (t > tGear) ui += gfChipAt(t, tGear, 700, 230, '현실이 굴러가는 원리', { size: 40, bg: '#FFFFFF' });
    const m = emE(t, t99 - 0.6, t99 + 0.1);
    ui += `<g transform="translate(1340 420)"><rect x="-220" y="-40" width="440" height="80" rx="20" fill="#FFFFFF" ${opK(7)}/><rect x="-206" y="-26" width="${f1(412 * 0.99 * m)}" height="52" rx="14" fill="#E5484D"/>${opT(0, 16, `정확도 ${Math.round(99 * m)}%`, 38, OP_INK, { w: 900 })}</g>`;
    if (t > t99 + 0.2) ui += `<g transform="translate(1340 560)" data-qa="cover">${gfStamp(t, t99 + 0.2, '반박 난이도 SSS', { size: 44, rot: -4 })}</g>`;
    cam = [960, 540, lerp(1.0, 1.05, emE(t, D8.t0, D8.t1))]; }
  return { g, over: ui + opRuleNow(t), cam }; };

/* ---------- e1~e4: 멈춤! 반론 감지 · 제로의 질문 · 세 갈래 길 ---------- */
EM.opask = (t, lt, a) => { const s0 = emS0('opask'), E1 = emL1('e1'), E2 = emL1('e2'), E3 = emL1('e3'), E4 = emL1('e4');
  const tSharp = opA('e1', ['날카로운'], 0.4), tWord = opA('e2', ['말빨'], 0.3), tGear = opA('e2', ['기어'], 0.5), tFist = opA('e2', ['주먹'], 0.65), tDown = opA('e2', ['때려눕혔'], 0.85);
  const tRule = opA('e3', ['승자가'], 0.35), tObey = opA('e3', ['순응'], 0.75), tThree = opA('e4', ['도플라밍고', '세'], 0.4), tSplit = opA('e4', ['갈립니다'], 0.9);
  const sh = opCut(t, [[0], [E2.t0 - 0.12], [E3.t0 - 0.12], [E4.t0 - 0.12]]);
  let g = '', ui = '', cam = [960, 540, 1];
  if (sh <= 2) { g += opRoom(t);
    const talk = sh >= 1 ? clamp(env(t) * 2.2, 0, 1) : 0, base = sh === 2 ? 'z의심' : sh === 1 ? 'z결심' : 'z반짝';
    const pose = sh === 0 ? A2.pose({ hR: [330, 120], hL: [150, 330] }) : sh === 2 ? A2.pose({ hL: [40, 260], hR: [250, 330] }) : A2.pose({ hL: [150, 330], hR: [250, 330] });
    g += gfActor(emZ, { t, seed: 5, x: sh === 2 ? 1340 : 330, y: 880, s: 0.8, ex: talk > 0.05 ? moMouth('z', base, talk) : emEx(base), look: sh === 2 ? [-0.7, -0.5] : [0.2, -0.1], pose }, {});
    if (sh === 1) g += `<g transform="translate(330 ${f1(880 - 230 * 0.8)}) rotate(-4)"><rect x="-74" y="-54" width="148" height="104" rx="8" fill="#FF8A5B" ${opK(6)}/>${opT(0, 12, '만화', 34, '#FFFFFF', { w: 900 })}</g>`;
    if (sh === 0) { const pk = gfIn(t, s0 + 0.2); ui += `<rect width="1920" height="1080" fill="#FFFFFF" opacity="${f1(0.35 * pk)}"/><g transform="translate(1080 300) scale(${f1(pk * 1000) / 1000})"><rect x="-260" y="-80" width="520" height="160" rx="24" fill="#141414" opacity=".85"/><rect x="-200" y="-44" width="28" height="88" rx="6" fill="#FFFFFF"/><rect x="-150" y="-44" width="28" height="88" rx="6" fill="#FFFFFF"/>${opT(50, 26, 'PAUSE', 70, '#FFFFFF', { w: 900, ls: 6 })}</g>`;
      if (t > tSharp) ui += `<g transform="translate(1080 470) scale(${f1(gfIn(t, tSharp) * 1000) / 1000})"><rect x="-340" y="-46" width="680" height="92" rx="16" fill="${OP_RED}" ${opK(6)}/>${opT(0, 16, '⚠ 반론 감지', 46, '#FFFFFF', { w: 900 })}</g>`;
      cam = [760, 560, lerp(1.0, 1.08, emE(t, s0, E1.t1))]; }
    if (sh === 1) { // 생각 칸: 작은 그림(주황 그림자의 주먹 → 보라가 넘어진다)
      const hit = emE(t, tDown - 0.2, tDown + 0.3);
      const inner = `<rect x="-230" y="-150" width="460" height="300" fill="#FFF4E0"/>${opShade(-90, 130, 0.36, OP_LUF, 1, { t, hR: [lerp(-20, 60, hit), -10], rubber: true, ex: 'z버럭', look: [0.8, 0], shadow: false })}<g transform="translate(${f1(110 + 30 * hit)} 140) rotate(${f1(70 * hit)})">${opPup(0, 0, 0.34, t, { bar: false, grin: 1 - hit })}</g>` + (hit > 0.5 ? gfStarBurst(t, tDown, 60, -10, { n: 8, d: 0.4 }) : '');
      g += emThink(t, E2.t0, 1060, 400, 500, 330, inner);
      if (t > tWord) ui += gfChipAt(t, tWord, 900, 680, '말빨 ✗', { size: 40, bg: '#E2E6EE' });
      if (t > tFist) ui += gfChipAt(t, tFist, 1220, 680, '주먹(힘) ○', { size: 40, bg: '#FFE2CC' });
      if (t > tGear) ui += gfChipAt(t, tGear, 1060, 190, "'기어 4'", { size: 36, bg: '#FFFFFF' });
      cam = [1060, 540, 1.0]; }
    if (sh === 2) { if (t > tRule) ui += opPoint(t, tRule, '이 룰에 순응?', { ax: 1000, ay: 300 });
      if (t > tObey) g += gfEmote(t, tObey, 1420, 420, 'q', { hold: 1.6 });
      cam = [960, 540, 1.0]; } }
  else {   // 세 갈래 길 + 세 사람 카드
    g += opSkyBg(t) + opField(t, 700, { path: false });
    const sp = emE(t, tSplit - 0.4, tSplit + 0.3);
    g += `<path d="M860 1100 L900 860 Q920 780 ${f1(lerp(900, 420, sp))} 700 L${f1(lerp(960, 520, sp))} 700 Q980 800 1000 1100 Z" fill="#F4E2C4" ${opK(5, '#C9A35A')}/><path d="M900 1100 L940 820 L940 700 L980 700 L980 820 L1020 1100 Z" fill="#F4E2C4" ${opK(5, '#C9A35A')}/><path d="M920 1100 L960 860 Q980 780 ${f1(lerp(1000, 1440, sp))} 700 L${f1(lerp(1060, 1520, sp))} 700 Q1040 800 1060 1100 Z" fill="#F4E2C4" ${opK(5, '#C9A35A')}/>`;
    const k0 = E4.t0 + 0.1, dx = 360 + 120 * sp, hi = t > tThree - 0.1 && t < tSplit;
    ui += opTrio(960 - dx, 425, gfIn(t, k0) * 0.95, t, 'dof', { hi }) + opTrio(960, 425, gfIn(t, k0 + 0.15) * 0.95, t, 'luf', { hi }) + opTrio(960 + dx, 425, gfIn(t, k0 + 0.3) * 0.95, t, 'fuj', { hi });
    if (t > tSplit) ui += gfChipAt(t, tSplit, 960, 800, '세 사람, 세 가지 태도', { size: 42, bg: '#FFE08A' });
    cam = [960, 540, 1]; }
  return { g, over: ui + opRuleNow(t), cam }; };

/* ---------- e5~e10: 지하 6층 · 징징대지 않는 악당 · 신문을 보며 웃다 · 다음 강자 ---------- */
EM.opprison = (t, lt, a) => { const s0 = emS0('opprison'), E5 = emL1('e5'), E6 = emL1('e6'), E7 = emL1('e7'), E8 = emL1('e8'), E9 = emL1('e9'), E10 = emL1('e10');
  const tLv = opA('e6', ['레벨'], 0.2), tChain = opA('e6', ['쇠사슬'], 0.35), tWh1 = opA('e6', ['비겁'], 0.7), tWh2 = opA('e6', ['억울'], 0.8), tNo = opA('e6', ['않습니다'], 0.95);
  const tNews = opA('e7', ['신문'], 0.4), tLaugh = opA('e7', ['웃죠', '껄껄'], 0.75), tObey = opA('e8', ['순응'], 0.8), tDown = opA('e9', ['내려왔을'], 0.3), tNext = opA('e9', ['다음'], 0.55), tWrite = opA('e9', ['규칙'], 0.85);
  const tAdm = opA('e10', ['인정'], 0.3), tMoral = opA('e10', ['도덕'], 0.6), tNot = opA('e10', ['아닙니다'], 0.9);
  const sh = opCut(t, [[0], [E6.t0 - 0.12], [tChain - 0.15], [E7.t0 - 0.12], [E8.t0 - 0.12], [E9.t0 - 0.12], [E10.t0 - 0.12]]);
  let g = '', ui = '', cam = [960, 540, 1];
  if (sh === 0) { g += opSkyBg(t) + opField(t, 700, { path: false });
    ui += opTrio(520, 440, 0.88, t, 'dof', { hi: 1 }) + `<g opacity=".35">${opTrio(960, 440, 0.8, t, 'luf')}${opTrio(1400, 440, 0.8, t, 'fuj')}</g>` + gfChipAt(t, E5.t0 + 0.2, 560, 800, '첫 번째', { size: 40, bg: '#E7DAFF' });
    cam = [960, 540, 1]; }
  else if (sh === 1) {   // 승강기 층 표시: 아래로 6층
    g += `<rect x="-800" y="-800" width="3520" height="2680" fill="#BFE0EE"/>` + [0, 1].map(i => `<rect x="${560 + i * 410}" y="200" width="390" height="680" fill="#D8E8F2" ${opK(8, '#5A7A90')}/>`).join('') + `<rect x="-800" y="880" width="3520" height="900" fill="#8AB8CC"/>`;
    const fl = Math.min(6, 1 + Math.floor(clamp((t - E6.t0) / Math.max(0.3, tLv - E6.t0 + 0.2), 0, 1) * 5));
    g += `<g transform="translate(960 120)"><rect x="-220" y="-60" width="440" height="120" rx="20" fill="#141414" ${opK(6)}/>${opT(-60, 28, `B${fl}`, 76, '#FFB020', { w: 900 })}${opT(110, 24, '▼', 60, '#FFB020', { w: 900 })}</g>`;
    if (t > tLv) ui += gfChipAt(t, tLv, 960, 560, '임펠다운 · 레벨 6', { size: 50, bg: '#FFFFFF' });
    cam = [960, 540, 1]; }
  else {   // 지하 감옥
    g += opDungeon(t);
    const relax = sh >= 3;
    g += `<g data-qa="set"><rect x="760" y="760" width="400" height="120" rx="10" fill="#9AB8C8" ${opK(6, '#3A6A80')}/></g>`;
    // 쇠사슬(손목 → 벽)
    const hl = [-150, -300], hr = [150, -300];
    g += opPup(960, 780, 0.62, t, { sit: 1, bar: false, grin: 1, laugh: sh === 3 && t > tLaugh - 0.2 ? 1 : sh >= 4 ? 0.3 : 0.1, hL: sh === 3 ? [-200, -150] : hl, hR: sh === 3 ? [200, -150] : hr });
    const HX = 960, HY = 780 + 116 * 0.62;
    [[hl, -1], [hr, 1]].forEach(([h, sd]) => { const hx = HX + (sh === 3 ? sd * 200 : h[0]) * 0.62, hy = HY + (sh === 3 ? -150 : h[1]) * 0.62; g += `<path d="M${f1(hx)} ${f1(hy)} Q${f1(hx + sd * 120)} ${f1(hy + 80)} ${f1(hx + sd * 260)} ${f1(hy - 60)}" fill="none" stroke="#6A7A8A" stroke-width="10" stroke-dasharray="20 8"/><circle cx="${f1(hx + sd * 260)}" cy="${f1(hy - 60)}" r="16" fill="#8A9AAA" ${opK(4)}/>`; });
    if (sh === 3) g += opNews(960, HY - 150 * 0.62, 0.55, '세계 소식', { rot: -2, paper: '신문' });
    g += opBars(560, 1360, 220, 880, 0.9);
    if (sh === 2) { // 옆 방의 징징대는 악당들 + '징징 ✗'
      g += opShade(260, 900, 0.36, '#9AA6B8') + opShade(1660, 900, 0.36, '#B8A08A') + opBars(100, 420, 420, 880, 0.9) + opBars(1500, 1820, 420, 880, 0.9);
      if (t > tWh1) ui += opBubble(t, tWh1, 300, 330, '비겁하다!', { size: 40, tail: 0 });
      if (t > tWh2) ui += opBubble(t, tWh2, 1620, 330, '억울하다!', { size: 40, tail: 0 });
      if (t > tNo) ui += gfChipAt(t, tNo, 960, 230, '이 사람은 징징대지 않는다', { size: 38, bg: '#FFE08A' });
      if (t > tChain) ui += gfChipAt(t, tChain, 960, 820, '쇠사슬', { size: 34, bg: '#FFFFFF' });
      cam = [960, 540, 1]; }
    else if (sh === 3) { if (t > tLaugh) g += gfEmote(t, tLaugh, 1100, 420, 'note', { hold: 2 }) + gfEmote(t, tLaugh + 0.3, 820, 440, 'note', { hold: 1.8 });
      if (t > tNews) ui += gfChipAt(t, tNews, 1420, 300, '감옥에서 신문을 보며', { size: 36, bg: '#FFFFFF' });
      if (t > tLaugh) ui += gfChipAt(t, tLaugh, 1420, 390, '껄껄', { size: 44, bg: '#FFE08A' });
      cam = [960, 560, 1.3]; }
    else if (sh === 4) { if (t > tObey) ui += `<g transform="translate(1460 320)">${gfStamp(t, tObey, '패배 인정', { size: 60 })}</g>`; ui += gfChipAt(t, E8.t0 + 0.3, 1460, 470, '철학은 그대로', { size: 38, bg: '#E7DAFF' }); cam = [1000, 520, 1.15]; }
    else if (sh === 5) { // 생각 칸: 왕좌에서 내려온 자리, 다음 강자가 올라가 규칙을 쓴다
      const dn = emE(t, tDown - 0.3, tDown + 0.4), up = emE(t, tNext - 0.2, tNext + 0.6);
      const inner = `<rect x="-280" y="-190" width="560" height="380" fill="#FFF4E0"/><path d="M-280 190 L0 -40 L280 190 Z" fill="#E8D2B0" ${opK(5, '#8A6A3A')}/><path d="M-40 -40 V-140 Q0 -170 40 -140 V-40 Z" fill="#E5484D" ${opK(5)}/>` +
        `<g transform="translate(${f1(lerp(0, -200, dn))} ${f1(lerp(-40, 150, dn))})">${opPup(0, 0, 0.22, t, { bar: false })}</g><g transform="translate(${f1(lerp(220, 0, up))} ${f1(lerp(160, -40, up))})">${opShade(0, 0, 0.18, '#FFFFFF')}${opCrown(0, -96, 0.22)}</g>` +
        (t > tWrite ? `<g transform="translate(110 -120)"><rect x="-56" y="-36" width="112" height="72" rx="8" fill="#FFFFFF" ${opK(4)}/>${opT(0, 12, '규칙', 30, OP_RED, { w: 900 })}</g>` : '');
      g += emThink(t, E9.t0, 1380, 380, 620, 420, inner);
      if (t > tNext) ui += gfChipAt(t, tNext, 1380, 760, '다음 강자가 또', { size: 38, bg: '#FFFFFF' });
      cam = [1080, 520, 1.0]; }
    else { const k1 = gfIn(t, tAdm - 0.1), k2 = gfIn(t, tMoral - 0.1);
      ui += `<g transform="translate(560 300) scale(${f1(k1 * 1000) / 1000})"><rect x="-230" y="-70" width="460" height="140" rx="20" fill="#FFFFFF" ${opK(7)}/>${opT(0, 18, '패배 인정 ○', 48, '#1E6A3A', { w: 900 })}</g>` + `<g transform="translate(1360 300) scale(${f1(k2 * 1000) / 1000})"><rect x="-260" y="-70" width="520" height="140" rx="20" fill="#FFFFFF" ${opK(7)}/>${opT(0, 18, '도덕에 굴복 ✗', 48, '#A0181E', { w: 900 })}</g>`;
      if (t > tNot) g += gfEmote(t, tNot, 1060, 400, 'note', { hold: 1.4 });
      cam = [960, 560, 1.1]; } }
  return { g, over: ui + opRuleNow(t), cam }; };

/* ---------- e11~e19: 수단 · 본질 · 새장을 친 주먹 · IF 루트 · 보상 거부 · 망치 ---------- */
function opScore(t, x, y, k, rows) { if (k <= 0.01) return ''; let g = `<g transform="translate(${x} ${y}) scale(${f1(k * 1000) / 1000})"><rect x="-380" y="-125" width="760" height="250" rx="22" fill="#FFFFFF" ${opK(8)}/><path d="M0 -125 V125 M-380 -45 H380" stroke="#141414" stroke-width="6"/>${opT(-190, -70, '수단', 44, OP_INK, { w: 900 })}${opT(190, -70, '본질', 44, OP_INK, { w: 900 })}`;
  rows.forEach(([col, t0, txt, ok]) => { if (t < t0) return; const kk = gfIn(t, t0); g += `<g transform="translate(${col ? 190 : -190} 36) scale(${f1(kk * 1000) / 1000})">${opT(0, 16, txt, 38, ok ? '#1E6A3A' : '#A0181E', { w: 900 })}</g>`; });
  return g + `</g>`; }
EM.opluffy = (t, lt, a) => { const s0 = emS0('opluffy'), E11 = emL1('e11'), E12 = emL1('e12'), E13 = emL1('e13'), E14 = emL1('e14'), E15 = emL1('e15'), E16 = emL1('e16'), E17 = emL1('e17'), E18 = emL1('e18'), E19 = emL1('e19');
  const tMeans = opA('e12', ['맞습니다'], 0.7), tNoJ = opA('e13', ['힘 없는', '정의는'], 0.1), tCage = opA('e13', ['새장'], 0.25), tPhys = opA('e13', ['물리적인'], 0.75), tEss = opA('e14', ['정면'], 0.7);
  const tCore = opA('e15', ['핵심'], 0.6), tWin = opA('e15', ['이기는'], 0.8), tTop = opA('e16', ['정점'], 0.2), tDef = opA('e16', ['규정'], 0.7);
  const tIf = opA('e17', ['만약'], 0.03), tKing = opA('e17', ['왕이고'], 0.45), tMind = opA('e17', ['정신'], 0.85);
  const tThr = opA('e18', ['왕좌도'], 0.4), tTit = opA('e18', ['타이틀도'], 0.55), tPow = opA('e18', ['권력도'], 0.72), tLeave = opA('e18', ['떠나'], 0.9);
  const tRule = opA('e19', ['지배'], 0.2), tHam = opA('e19', ['망치'], 0.78);
  const sh = opCut(t, [[0], [E12.t0 - 0.12], [E13.t0 - 0.12], [E14.t0 - 0.12], [E15.t0 - 0.12], [E16.t0 - 0.12], [E17.t0 - 0.12], [E18.t0 - 0.12], [tLeave - 0.12], [E19.t0 - 0.12], [tHam - 0.6]]);
  let g = '', ui = '', cam = [960, 540, 1];
  const field = () => opSkyBg(t) + opField(t, 700, { path: false });
  if (sh === 0) { g += field(); ui += `<g opacity=".35">${opTrio(520, 440, 0.8, t, 'dof')}${opTrio(1400, 440, 0.8, t, 'fuj')}</g>` + opTrio(960, 440, 0.88, t, 'luf', { hi: 1 }) + gfEmote(t, E11.t0 + 0.3, 1120, 220, 'q', { hold: 1.6 }) + gfChipAt(t, E11.t0 + 0.4, 960, 820, '루피도 순응?', { size: 40, bg: '#FFE2CC' }); }
  else if (sh === 1 || sh === 3) { { const br = sh === 3 ? emE(t, tEss - 0.05, tEss + 0.15) : 0;      // v3: 두 사람을 키우고, '본질'에서 주먹이 나가고 인형사가 움찔한다
      g += field() + opShade(560, 880, 0.72, OP_LUF, 1, Object.assign({ t, look: [0.8, -0.1], ex: br > 0 ? 'z버럭' : 'z결심' }, br > 0 ? { hR: [lerp(700, 860, br), 610], rubber: true } : {})) + opPup(1380, 880, 0.84, t, { bar: false, grin: 1 - 0.6 * br, tilt: 10 * br }); }
    ui += opScore(t, 1080, 245, gfIn(t, E12.t0), [[0, tMeans, '힘 = 힘 ○', 1], [1, sh === 3 ? tEss : 1e9, '도플라밍고의 논리 ✗', 0]]);
    if (sh === 3 && t > tEss) ui += `<g transform="translate(1130 446)" data-qa="cover">${gfStamp(t, tEss + 0.1, '정면으로 부숨', { size: 46 })}</g>`;
    cam = [960, 560, 1.0]; }
  else if (sh === 2) {   // 새장: '정의' 종이는 튕겨 나가고, 주먹이 철창을 휜다
    g += opTown(t) + opCage(960, 880, 1300, 1, t, emE(t, tPhys, tPhys + 0.3) * 0.35);
    const pb = emE(t, tNoJ - 0.2, tNoJ + 0.5); if (pb < 1) g += `<g transform="translate(${f1(lerp(500, 300, pb))} ${f1(560 - 200 * Math.sin(pb * Math.PI))}) rotate(${f1(-200 * pb)})"><rect x="-60" y="-40" width="120" height="80" rx="8" fill="#FFFFFF" ${opK(5)}/>${opT(0, 12, '정의', 30, OP_INK, { w: 900 })}</g>`;
    const wind = emE(t, tPhys - 0.4, tPhys - 0.05), hit = emE(t, tPhys - 0.05, tPhys + 0.1);
    g += opShade(1280, 880, 0.66, OP_LUF, 1, { t, h: [hit > 0 ? lerp(1400, 1080, hit) : lerp(1340, 1400, wind), hit > 0 ? lerp(690, 620, hit) : lerp(800, 690, wind)], rubber: true, ex: hit > 0 ? 'z버럭' : 'z결심', look: [-0.8, 0] });
    if (t > tPhys) g += gfStarBurst(t, tPhys, 1080, 620, { n: 12, d: 0.5 });
    if (t > tCage) ui += gfChipAt(t, tCage, 520, 240, '힘 없는 정의 → 새장 그대로', { size: 36, bg: '#FFFFFF' });
    if (t > tPhys) ui += gfChipAt(t, tPhys + 0.1, 1280, 320, '물리적인 힘', { size: 42, bg: '#FFE2CC' });
    cam = [960, 560, 1.0]; }
  else if (sh === 4) {   // '승자만이 정의다'의 진짜 핵심(돋보기)
    g += `<rect x="-800" y="-800" width="3520" height="2680" fill="#F3EDFF"/>` + gfRays(t, 960, 500, 1500, '#FFFFFF', 16, 0.5, 6);
    g += `<g transform="translate(960 420)"><rect x="-460" y="-130" width="920" height="260" rx="26" fill="#FFFFFF" ${opK(9)}/>${opT(0, 34, '"승자만이 정의다"', 84, '#6B3FA0', { serif: 1, w: 900 })}</g>`;
    const mv = emE(t, E15.t0, tCore);
    g += `<g transform="translate(${f1(lerp(700, 1240, mv))} ${f1(lerp(668, 656, mv))}) rotate(-25)"><circle r="110" fill="#DDF2FF" opacity=".5" ${opK(10)}/><rect x="-18" y="110" width="36" height="170" rx="12" fill="#8A5A3A" ${opK(6)}/></g>`;
    if (t > tWin) ui += gfChipAt(t, tWin - 0.1, 700, 760, '싸움에서 이기기 ✗', { size: 40, bg: '#E2E6EE' });
    if (t > tCore) ui += gfChipAt(t, tCore, 1240, 230, '진짜 핵심은?', { size: 40, bg: '#FFE08A' });
    cam = [960, 540, 1.0]; }
  else if (sh === 5) {   // 정점의 승자가 레버(선/악)와 진실을 쥔다
    g += opSkyBg(t) + `<rect x="-800" y="880" width="3520" height="900" fill="#E8D8B8"/>` + opPyramid(960, 680, 1.15, 1, t, { mid: '', low: '' });
    const up = emE(t, tTop - 0.3, tTop + 0.4);
    g += opShade(960, lerp(880, 360, up), 0.3, '#FFFFFF') + opCrown(960, lerp(880, 360, up) - 300 * 0.3 - 66, 0.3);
    ui += opLever(1500, 520, gfIn(t, tDef - 0.4), emE(t, tDef - 0.1, tDef + 0.4), t);
    if (t > tTop) ui += gfChipAt(t, tTop, 960, 200, '정점에 선 승자', { size: 40, bg: '#FFFFFF' });
    if (t > tDef) ui += gfChipAt(t, tDef, 1500, 300, '선 · 진실을 입맛대로', { size: 36, bg: '#FFE08A' });
    cam = [960, 540, 1.0]; }
  else if (sh === 6) {   // IF 루트(가정): 주황 그림자가 왕좌에 앉았다면 → 감옥의 웃음 '정신 승리'
    g += opThrone(t) + opKing(960, 640, 0.55, OP_LUF, { fig: { t, ex: 'z히죽', look: [0.2, 0.2] } });
    if (t > tKing) g += `<g transform="translate(0 0)">${''}</g>`;
    ui += `<rect width="1920" height="1080" fill="#F6E2B0" opacity=".28"/><rect x="24" y="180" width="1872" height="680" rx="26" fill="none" stroke="#8A6A3A" stroke-width="8" stroke-dasharray="30 16"/><g transform="translate(1760 230)"><rect x="-90" y="-40" width="180" height="80" rx="16" fill="#8A6A3A"/>${opT(0, 16, 'IF 루트', 36, '#FFFFFF', { w: 900 })}</g>`;
    if (t > tKing - 0.4) ui += opBubble(t, tKing - 0.4, 1320, 330, '내 말이 곧 정의다', { size: 44, tail: -140 });
    if (t > tMind - 0.3) { const k = gfIn(t, tMind - 0.3); ui += `<g transform="translate(420 600) scale(${f1(k * 1000) / 1000})"><rect x="-230" y="-200" width="460" height="400" rx="20" fill="#BFE0EE" ${opK(7)}/>${opPup(0, 170, 0.5, t, { laugh: 1, bar: false })}${opBars(-200, 200, -180, 180, 0.8)}</g>` + `<g transform="translate(420 330)">${gfStamp(t, tMind, '정신 승리', { size: 54, col: '#6B3FA0' })}</g>`; }
    cam = [960, 540, 1.0]; }
  else if (sh === 7) {   // 보상 창: 왕좌 · 영웅 타이틀 · 정의를 규정할 권력 → 모두 [거부]
    g += field() + opShade(400, 880, 0.72, OP_LUF, 1, { t, ex: 'z의심', look: [0.8, -0.4] });
    const row = (y, txt, t0) => { const on = t > t0; return `<g transform="translate(0 ${y})"><rect x="-380" y="-40" width="760" height="80" rx="14" fill="#F4F8FF" ${opK(5)}/>${opT(-350, 14, txt, 36, on ? '#9AA6B8' : OP_INK, { a: 'start', w: 900 })}` + (on ? `<path d="M-350 2 H${f1(-350 + gfTextW(txt, 36))}" stroke="#9AA6B8" stroke-width="5"/>` : '') +
      `<rect x="120" y="-28" width="110" height="56" rx="12" fill="#5ACB6A" ${opK(4)} opacity="${on ? 0.35 : 1}"/>${opT(175, 12, '받기', 28, '#FFFFFF', { w: 900 })}<g transform="translate(300 0) scale(${on ? f1(gfBeat(t, t0, 0.2) * 0.92 * 1000) / 1000 : 1})"><rect x="-60" y="-28" width="120" height="56" rx="12" fill="${on ? OP_RED : '#FFFFFF'}" ${opK(4)}/>${opT(0, 12, '거부', 28, on ? '#FFFFFF' : OP_RED, { w: 900 })}</g></g>`; };
    ui += opWin(1120, 470, 820, 470, gfIn(t, E18.t0), '보상 획득!', row(-90, '드레스로자의 왕좌', tThr) + row(10, '영웅 타이틀', tTit) + row(110, '정의를 규정할 권력', tPow), '#C8901E');
    cam = [960, 540, 1.0]; }
  else if (sh === 8) {   // 떠난다: 항구 쪽으로 걸어가며 손을 흔든다
    g += opSkyBg(t) + `<rect x="-800" y="640" width="3520" height="300" fill="url(#opSea)"/><rect x="-800" y="880" width="3520" height="900" fill="#F4E2C4"/><path d="M-800 880 H2720" ${opK(6, '#C9A35A')}/>` +
      `<g transform="translate(1500 ${f1(700 + Math.sin(t * 2) * 6)})"><path d="M-160 0 H160 L120 70 H-120 Z" fill="#B07A44" ${opK(6)}/><path d="M0 0 V-220" stroke="#6A4A2A" stroke-width="12"/><path d="M6 -210 Q120 -150 6 -40 Z" fill="#FFFFFF" ${opK(5)}/></g>`;
    const w = emE(t, tLeave - 0.1, E18.t1 + 0.6), x = lerp(700, 1180, w);
    g += opShade(x, 880, 0.6, OP_LUF, 1, { t, hR: [x + 150, 500 + Math.sin(t * 10) * 24], rubber: true, handR: 'open', handRotR: -90, ex: 'z빵긋', look: [0.5, 0] });
    ui += gfChipAt(t, tLeave, 960, 230, '전부 걷어차고 떠난다', { size: 42, bg: '#FFE2CC' });
    cam = [960, 560, 1.0]; }
  else {   // 힘의 쓰임: 지배 ✗ / 새장을 부수는 망치 ○ → 망치가 새장을 부순다
    const br = emE(t, tHam - 0.05, tHam + 0.6);
    g += opTown(t) + opCage(960, 880, 1300, 1 - br * 0.9, t, br);
    if (br > 0.05) g += Array.from({ length: 8 }, (_, i) => stBird(700 + i * 80 + br * 400 * Math.cos(i), 500 - br * 400 - i * 20, 0.8, t, i)).join('') + `<rect x="-800" y="-800" width="3520" height="2680" fill="#FFF6C8" opacity="${f1(0.25 * Math.sin(br * Math.PI))}"/>`;
    const sw = emE(t, tHam - 0.5, tHam - 0.05), hx = lerp(1300, 1080, sw), hy = lerp(420, 640, sw);
    g += opShade(1280, 880, 0.66, OP_LUF, 1, { t, h: [hx, hy], rubber: true, ex: 'z결심', look: [-0.6, -0.4] }) + `<g transform="translate(${f1(hx)} ${f1(hy)}) rotate(${f1(lerp(-60, 20, sw))})"><rect x="-10" y="-170" width="20" height="190" rx="6" fill="#8A5A3A" ${opK(5)}/><rect x="-70" y="-220" width="140" height="70" rx="12" fill="#9AA6B8" ${opK(6)}/></g>`;
    if (t > tHam) g += gfStarBurst(t, tHam, 1060, 640, { n: 14, d: 0.6 });
    if (sh === 9) { const k = gfIn(t, E19.t0);
      ui += `<g transform="translate(960 330) scale(${f1(k * 1000) / 1000})"><rect x="-430" y="-120" width="860" height="240" rx="22" fill="#FFFFFF" ${opK(8)}/>${opT(0, -50, "아이템 · '힘'의 쓰임", 34, '#8A5A20', { w: 900 })}${opT(-210, 50, '지배 · 규칙 쓰기', 36, t > tRule ? '#A0181E' : OP_INK, { w: 900 })}${opT(210, 50, '새장 부수는 망치', 36, '#1E6A3A', { w: 900 })}<path d="M0 0 V100" stroke="#141414" stroke-width="5"/></g>`;
      if (t > tRule) ui += `<g transform="translate(750 390)" data-qa="cover">${gfStamp(t, tRule + 0.2, '✗', { size: 60, rot: 0 })}</g>`; }
    if (t > tHam) ui += opPoint(t, tHam, '규칙 갱신!', { ax: 1000, ay: 300 });
    cam = [960, 560, 1.0]; }
  return { g, over: ui + opRuleNow(t), cam }; };

/* ---------- e20~e25: 카운터 펀치 · 도게자 · 지워진 공로 · 생중계 사죄 · 안에서 깨진 공식 ---------- */
function opCamera(x, y, s, t) { return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s * 1000) / 1000})"><path d="M0 0 L-80 260 M0 0 L80 260 M0 0 V260" stroke="#4A4A5A" stroke-width="10" stroke-linecap="round"/><rect x="-120" y="-100" width="200" height="120" rx="16" fill="#3A3A4A" ${opK(6)}/><rect x="80" y="-80" width="70" height="80" rx="10" fill="#5A5A6A" ${opK(5)}/><circle cx="150" cy="-40" r="30" fill="#8FD3F0" ${opK(5)}/><circle cx="-80" cy="-70" r="12" fill="${Math.sin(t * 6) > 0 ? OP_RED : '#7A2A2A'}"/></g>`; }
function opFormulaCard(x, y, k, t, crack = 0, txt = '승자 → 진실 · 역사 조작') { if (k <= 0.01) return ''; const w = Math.max(760, gfTextW(txt, 64) + 120);
  if (crack >= 1) return ''; const sp = crack > 0.6 ? (crack - 0.6) / 0.4 : 0;
  const body = `<rect x="${-w / 2}" y="-100" width="${w}" height="200" rx="24" fill="#FFF4E8" ${opK(9)}/>${opT(0, 24, txt, 64, '#6B3FA0', { serif: 1, w: 900 })}` + (crack > 0.05 ? `<path d="M0 0 L-60 -40 L-120 -20 M0 0 L40 -70 L30 -100 M0 0 L70 30 L160 20 M0 0 L-30 60 L-10 100" fill="none" stroke="${OP_RED}" stroke-width="${f1(8 * Math.min(1, crack * 2))}" stroke-linecap="round"/><circle r="${f1(30 * crack)}" fill="#FFFFFF"/>` : '');
  if (sp <= 0) return `<g transform="translate(${x} ${y}) scale(${f1(k * 1000) / 1000})">${body}</g>`;
  return `<g transform="translate(${x} ${y})" opacity="${f1(1 - sp)}">${[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([dx, dy]) => `<g transform="translate(${f1(dx * 300 * sp)} ${f1(dy * 140 * sp + 300 * sp * sp)}) rotate(${f1(dx * 30 * sp)})"><clipPath id="opFq${dx}${dy}"><rect x="${dx < 0 ? -w / 2 - 10 : 0}" y="${dy < 0 ? -110 : 0}" width="${w / 2 + 10}" height="110"/></clipPath><g clip-path="url(#opFq${dx}${dy})">${body}</g></g>`).join('')}</g>`; }
EM.opfuji = (t, lt, a) => { const s0 = emS0('opfuji'), E20 = emL1('e20'), E21 = emL1('e21'), E22 = emL1('e22'), E23 = emL1('e23'), E24 = emL1('e24'), EX = emL1('e24x'), E25 = emL1('e25');
  const tFormula = opA('e20', ['승자가', '공식'], 0.3), tCounter = opA('e20', ['카운터'], 0.55), tFin = opA('e20', ['결정타'], 0.75);
  const tFuji = opA('e21', ['후지토라'], 0.3), tDog = opA('e21', ['도게자'], 0.6);
  const tAla = opA('e22', ['알라바스타'], 0.1), tSave = opA('e22', ['구한'], 0.4), tErase = opA('e22', ['지우고'], 0.52), tFake = opA('e22', ['조작'], 0.92), tSaid = opA('e23', ['말대로'], 0.6);
  const tTop = opA('e24', ['최고'], 0.3), tLive = opA('e24', ['생중계'], 0.5), tBow = opA('e24', ['박고'], 0.7), tExp = opA('e24', ['폭로'], 0.92), tBreak = opA('e25', ['깨부숴', '깨부'], 0.7), tIn = opA('e25', ['내부'], 0.55);
  const sh = opCut(t, [[0], [E21.t0 - 0.12], [E22.t0 - 0.12], [E23.t0 - 0.12], [E24.t0 - 0.12], [E25.t0 - 0.12]]);
  let g = '', ui = '', cam = [960, 540, 1];
  if (sh === 0) {   // 공식 카드 + 카운터 글러브 + 세 번째 카드
    g += `<rect x="-800" y="-800" width="3520" height="2680" fill="#E8F6F4"/>` + gfRays(t, 960, 480, 1500, '#FFFFFF', 16, 0.6, 6) + `<rect x="-800" y="880" width="3520" height="900" fill="#BFE2DA"/>`;
    const fl = emE(t, tCounter - 0.4, tCounter);
    g += opFormulaCard(960, 380, gfIn(t, s0 + 0.1), t, t > tCounter ? 0.04 : 0) + (t > tFormula ? gfRing(t, tFormula, 960, 380, 200, 520, '#FFFFFF', 12, 0.5) : '');
    const tDf = opA('e20', ['도플라밍고와', '도플라밍고'], 0.06), tFk = opA('e20', ['푸코의', '푸코'], 0.14), hit = emE(t, tCounter - 0.35, tCounter + 0.05), scare = t > tCounter - 0.45;
    if (t > tDf - 0.1 && hit < 1) g += `<g opacity="${f1(1 - hit)}" transform="translate(${f1(-240 * hit)} 0)">` + opPup(330, 880, 0.42 * gfIn(t, tDf - 0.1), t, scare ? { grin: 0, fear: 1 } : { grin: 0.9, laugh: 0.3 }) + `</g>`;
    if (t > tFk - 0.1 && hit < 1) g += `<g opacity="${f1(1 - hit)}" transform="translate(${f1(240 * hit)} 0)">` + opPhilCard(1620, 680, gfIn(t, tFk - 0.1) * 0.8, t, 'foucault') + `</g>`;
    if (fl > 0.01) g += `<g transform="translate(${f1(lerp(2200, 1480, fl))} 380) rotate(${f1(lerp(-30, 0, fl))})"><path d="M-80 -70 Q-120 0 -80 70 H60 Q120 60 120 0 Q120 -60 60 -70 Z" fill="${OP_RED}" ${opK(7)}/><rect x="60" y="-50" width="140" height="100" rx="12" fill="#FFFFFF" ${opK(6)}/></g>`;
    if (t > tCounter) ui += gfChipAt(t, tCounter, 1500, 560, 'COUNTER!', { size: 48, bg: '#FFE08A' }) + gfStarBurst(t, tCounter, 1380, 380, { n: 10, d: 0.5 });
    ui += opTrio(400, 600, gfIn(t, tFin) * 0.62, t, 'fuj', { hi: 1 }) + (t > tFin ? gfChipAt(t, tFin + 0.1, 400, 860, '결정타', { size: 40, bg: '#FFE08A' }) : '');
    cam = [960, 540, 1.0]; }
  else if (sh === 1) {   // 도게자
    g += opSkyBg(t) + `<rect x="-800" y="620" width="3520" height="300" fill="url(#opSea)"/>` + [0, 1, 2].map(i => `<path d="M${f1(-200 + ((t * 30 + i * 500) % 700))} ${660 + i * 50} q40 -12 80 0 t80 0" fill="none" stroke="#DDF2FF" stroke-width="4"/>`).join('') + `<g transform="translate(1560 ${f1(640 + Math.sin(t * 2) * 5)})"><path d="M-160 0 H160 L120 70 H-120 Z" fill="#B07A44" ${opK(6)}/><path d="M0 0 V-200" stroke="#6A4A2A" stroke-width="12"/><path d="M6 -190 Q110 -140 6 -40 Z" fill="#FFFFFF" ${opK(5)}/></g><rect x="-800" y="880" width="3520" height="900" fill="#E8C89A"/>` + Array.from({ length: 14 }, (_, i) => `<path d="M${-700 + i * 240} 880 V1100" stroke="#C9A372" stroke-width="6"/>`).join('') + `<path d="M-800 880 H2720" ${opK(6, '#8A6A3A')}/>`;
    const bw = emE(t, tDog - 0.5, tDog);
    g += bw < 0.5 ? opShade(960, 880, 0.8, OP_FUJ, 1, { t, ex: 'z결심', look: [0, 0.3] }) : opKneel(940, 880, 1.0);
    if (bw >= 1) g += `<circle cx="${f1(940 + 230 * 0.75)}" cy="880" r="${f1(40 + (t - tDog) * 60)}" fill="url(#opSmoke)" opacity="${f1(Math.max(0, 1 - (t - tDog)))}"/>`;
    if (t > tFuji) ui += gfChipAt(t, tFuji, 960, 230, '해군 대장 · 후지토라', { size: 42, bg: '#D6F2EE' });
    if (t > tDog) ui += gfChipAt(t, tDog, 960, 330, '도게자 = 무릎 꿇고 사죄', { size: 40, bg: '#FFFFFF' });
    cam = [960, 600, 1.05]; }
  else if (sh === 2) {   // 과거의 사막 왕국: 머리기사가 고쳐 쓰인다
    g += `<rect x="-800" y="-800" width="3520" height="2680" fill="url(#opDesert)"/>` + gfSun(1600, 200, 60, t) + `<g data-qa="set" opacity=".9"><rect x="1240" y="460" width="560" height="420" fill="#F2D8A8" ${opK(6, '#A07A4A')}/>${[1340, 1520, 1700].map(x => `<path d="M${x - 70} 460 Q${x} 330 ${x + 70} 460 Z" fill="#F7E4BC" ${opK(6, '#A07A4A')}/>`).join('')}</g><path d="M-800 880 Q960 840 2720 880 V1800 H-800 Z" fill="#F2D29A" ${opK(5, '#C9A35A')}/>`;
    const sw = emE(t, tErase, tFake - 0.2);
    g += opNews(700, 520, 1.15, sw < 0.5 ? '해적이 나라를 구했다' : '해군, 악당 체포!', { rot: -3, fs: 46, hc: sw < 0.5 ? '#C8781E' : '#2F74C0', pic: sw < 0.5 ? '#FFE2CC' : '#DFF3FF', picIn: `<g transform="translate(-115 128)">${opShade(0, 0, 0.26, sw < 0.5 ? OP_LUF : '#FFFFFF')}</g>` });
    const wipe = sw > 0.02 && sw < 0.98;
    if (wipe) { const ex = 760 + Math.sin(t * 14) * 120, ey = 440; g += opArm(1107, 750, ex, ey) + `<g transform="translate(${f1(ex)} ${f1(ey - 30)}) rotate(-20)"><rect x="-50" y="-30" width="100" height="60" rx="10" fill="#FFB7C9" ${opK(5)}/></g>`; }
    g += opKing(1180, 880, 0.5, '#FFFFFF', wipe ? { fig: { pose: A2.pose({ hL: [60, 310] }), handL: 'grip', look: [-0.7, -0.3] } } : {});
    if (t > tAla) ui += gfChipAt(t, tAla, 1500, 260, '과거 · 알라바스타', { size: 40, bg: '#FFFFFF' });
    ui += gfChipAt(t, tErase, 1500, 360, '세계정부(승자)가 고쳐 씀', { size: 36, bg: '#FFE08A' });
    if (t > tFake) ui += `<g transform="translate(700 760)">${gfStamp(t, tFake, '역사 조작', { size: 56 })}</g>`;
    cam = [lerp(860, 800, emE(t, E22.t0, E22.t1)), 540, lerp(1.0, 1.06, emE(t, E22.t0, E22.t1))]; }
  else if (sh === 3) {   // 정확히 그의 말대로: 규칙 판을 짚는다
    g += opMarbleBg(t) + opComic(960, 470, 1.0, t, { laugh: 1 });
    if (t > tSaid) ui += opPoint(t, tSaid, '그의 말 그대로', { ax: 1300, ay: 220 });
    cam = [960, 520, 1.0]; }
  else if (sh === 4) {   // 생중계: 광장의 큰 화면 · 카메라 앞에서 머리를 박는다
    g += opTown(t);
    for (let i = 0; i < 10; i++) { const x = 200 + i * 170 + (i > 4 ? 280 : 0), y = 920 + (i % 2) * 24; g += opMini(x, y, 1.5, ['#FF9AA8', '#8FD3F0', '#B8E28A', '#FFD36A'][i % 4], t, i, { fight: 0.05 }); }
    const bw = emE(t, tBow - 0.5, tBow);
    g += opCamera(560, 640, 0.9, t) + (bw < 0.5 ? opShade(1200, 880, 0.62, OP_FUJ, 1, { t, ex: 'z결심' }) : opKneel(1160, 880, 0.78));
    // 큰 화면(같은 장면이 비친다)
    g += `<g transform="translate(1500 330)"><rect x="-230" y="-150" width="460" height="300" rx="16" fill="#3A3A4A" ${opK(7)}/><rect x="-210" y="-130" width="420" height="260" fill="#DFF3FF"/>${bw < 0.5 ? opShade(0, 120, 0.3, OP_FUJ, 1, { ex: 'z결심' }) : opKneel(-20, 120, 0.36)}<circle cx="-180" cy="-100" r="12" fill="${OP_RED}"/>${opT(-120, -88, 'LIVE', 30, OP_RED, { w: 900 })}</g>`;
    if (t > tBow) g += [300, 640, 980, 1400, 1700].map((x, i) => gfEmote(t, tBow + i * 0.08, x, 780, 'bang', { hold: 1.4 })).join('');
    if (t > tTop && t < EX.t0) ui += gfChipAt(t, tTop, 1200, 230, '승자 측 최고 권력자', { size: 36, bg: '#D6F2EE' });
    if (t > tLive && t < EX.t0) ui += gfChipAt(t, tLive, 560, 330, '생중계', { size: 40, bg: '#FFD7D7' });
    if (t > tExp && t < EX.t0) ui += opNews(960, 470, gfIn(t, tExp - 0.1) * 0.7, '정부의 거짓말', { hc: '#A0181E' }) + `<g transform="translate(1080 560)" data-qa="cover">${gfStamp(t, tExp + 0.2, '폭로', { size: 60 })}</g>`;
    // e24x: 셔터 번쩍 + 정적
    if (t > EX.t0 + 0.15 && t < EX.t0 + 0.6) ui += `<rect width="1920" height="1080" fill="#FFFFFF" opacity="${f1(0.85 * (1 - (t - EX.t0 - 0.15) / 0.45))}"/>`;
    cam = t > EX.t0 ? [1160, 700, 1.4] : [960, 560, lerp(1.0, 1.06, emE(t, E24.t0, E24.t1))]; }
  else {   // 공식이 안에서부터 깨진다
    g += `<rect x="-800" y="-800" width="3520" height="2680" fill="#E8F6F4"/>` + gfRays(t, 960, 480, 1500, '#FFFFFF', 16, 0.6, 6) + `<rect x="-800" y="880" width="3520" height="900" fill="#BFE2DA"/>`;
    const cr = emE(t, E25.t0 + 0.2, tBreak + 0.8);
    g += (cr < 0.6 ? `<circle cx="960" cy="420" r="${f1(60 + 260 * cr)}" fill="url(#opGlowG)" opacity="${f1(0.9 * cr / 0.6)}"/>` : '') + opFormulaCard(960, 420, 1, t, cr, '승자 = 진실 독점') + `<g opacity=".55">${opKneel(300, 860, 0.5)}</g>`;
    if (t > tIn) ui += gfChipAt(t, tIn, 960, 650, '승자의 내부에서', { size: 40, bg: '#D6F2EE' });
    if (t > tBreak) ui += opPoint(t, tBreak, '진실 독점 해제', { ax: 1300, ay: 300 });
    cam = [960, 540, 1.0]; }
  return { g, over: ui + opRuleNow(t), cam }; };

/* ---------- f1~f4: 만화책을 덮고 현실로 · 회의실의 '정석' · 손 안의 여론 · 지워진 옳은 논리 · 차가운 도시 ---------- */
EM.opreal = (t, lt, a) => { const s0 = emS0('opreal'), F1 = emL1('f1'), F2 = emL1('f2'), F3 = emL1('f3'), F4 = emL1('f4');
  const tClose = opA('f1', ['덮고'], 0.25), tWork = opA('f2', ['직장'], 0.05), tStd = opA('f2', ['정석'], 0.35), tNet = opA('f2', ['인터넷'], 0.45), tFact = opA('f2', ['팩트'], 0.88);
  const tRight = opA('f3', ['옳은'], 0.35), tExcuse = opA('f3', ['변명'], 0.65), tGone = opA('f3', ['지워져'], 0.85), tCold = opA('f4', ['차가운'], 0.75);
  const sh = opCut(t, [[0], [F2.t0 - 0.12], [tNet - 0.12], [F3.t0 - 0.12], [F4.t0 - 0.12]]);
  let g = '', ui = '', cam = [960, 540, 1];
  const board = (wiped, stamped) => `${opT(580, 250, '이번 분기 방식', 36, OP_INK, { w: 900 })}<g opacity="${f1(1 - wiped)}"><rect x="260" y="300" width="300" height="250" rx="12" fill="#FFF4D6" ${opK(5)}/>${opT(410, 350, '옳은 논리', 34, '#1E6A3A', { w: 900 })}${[0, 1, 2].map(i => `<path d="M290 ${400 + i * 40} H530" stroke="#C9BFA8" stroke-width="8" stroke-linecap="round"/>`).join('')}</g><rect x="600" y="300" width="300" height="250" rx="12" fill="#DFF3FF" ${opK(5)}/>${opT(750, 350, '이긴 팀 방식', 32, '#2F74C0', { w: 900 })}${[0, 1, 2].map(i => `<rect x="${640 + i * 80}" y="${520 - (i + 1) * 40}" width="50" height="${(i + 1) * 40}" fill="#5AB4F0"/>`).join('')}`;
  if (sh === 0) {   // 방: 만화책을 덮는다 → 창밖의 도시
    g += opRoom(t) + gfActor(emZ, { t, seed: 5, x: 1340, y: 880, s: 0.8, ex: emEx('z기본'), look: t > tClose ? [0.8, -0.3] : [0, 0.3], pose: A2.pose({ hL: [150, 330], hR: [250, 330] }) }, {});
    const cl = emE(t, tClose - 0.3, tClose + 0.2), hy = 880 - 230 * 0.8;
    g += cl < 1 ? opBook(1340, 880 - 180 * 0.8, 0.4, '', { open: 1 - cl * 0.5, inner: '' }) : `<g transform="translate(1340 ${f1(hy)}) rotate(-4)"><rect x="-74" y="-54" width="148" height="104" rx="8" fill="#FF8A5B" ${opK(6)}/>${opT(0, 12, '만화', 34, '#FFFFFF', { w: 900 })}</g>`;
    cam = t > tClose + 0.3 ? [lerp(1200, 1320, emE(t, tClose + 0.3, F1.t1 + 0.2)), lerp(540, 430, emE(t, tClose + 0.3, F1.t1 + 0.2)), lerp(1.0, 1.3, emE(t, tClose + 0.3, F1.t1 + 0.2))] : [1200, 540, 1.0]; }
  else if (sh === 1 || sh === 3) {   // 회의실: 이긴 팀 방식 = 정석 / 옳은 논리 = 패배자의 변명 → 지워진다
    const wp = sh === 3 ? emE(t, tGone - 0.3, tGone + 0.5) : 0, wiping = wp > 0.02 && wp < 0.98;
    g += opOffice(t, { board: board(wp, sh === 3 && t > tExcuse) });
    g += gfActor(emZ, Object.assign({ t, seed: 120, x: 1200, y: 880, s: 0.62, vest: '#5AB4F0', tie: '#2F74C0', ex: emEx('z뿌듯'), look: [-0.5, -0.2] }, wiping ? { pose: A2.pose({ hL: [60, 310] }), handL: 'grip' } : {}), {}) + opTrophy(1200 + 0.62 * 60, 880 - 0.62 * 250, 0.5);
    g += gfActor(emZ, { t, seed: 121, x: 1500, y: 880, s: 0.62, vest: '#8FD3F0', ex: emEx('z빵긋'), look: [-0.6, -0.2] }, {});
    g += gfActor(emZ, { t, seed: 122, x: 300, y: 880, s: 0.62, vest: '#C9B8E8', tie: '#6B3FA0', ex: emEx(sh === 3 ? (t > tExcuse ? 'z울먹' : 'z결심') : 'z기본'), look: [0.6, -0.3], pose: sh === 3 && t < tExcuse ? A2.pose({ hR: [330, 220], hL: [150, 330] }) : undefined }, {});
    if (sh === 1) { if (t > tStd) ui += `<g transform="translate(750 430)">${gfStamp(t, tStd, '정석', { size: 60, col: '#2F74C0' })}</g>`; if (t > tWork) ui += gfChipAt(t, tWork, 1350, 230, '실적을 낸 팀', { size: 38, bg: '#FFE08A' }); cam = [960, 520, 1.0]; }
    else { if (t > tRight) ui += gfChipAt(t, tRight, 280, 140 + 120, '옳은 논리였는데', { size: 34, bg: '#FFFFFF' });
      if (t > tExcuse && wp < 0.6) ui += `<g transform="translate(410 430)" data-qa="cover">${gfStamp(t, tExcuse, '패배자의 변명', { size: 40 })}</g>`;
      if (wp > 0.02 && wp < 0.98) { const ex = 410 + Math.sin(t * 14) * 110, ey = 420; g += opArm(1113, 725, ex, ey) + `<g transform="translate(${f1(ex)} ${f1(ey - 30)}) rotate(-20)"><rect x="-50" y="-30" width="100" height="60" rx="10" fill="#FFB7C9" ${opK(5)}/></g>`; }
      cam = [lerp(700, 640, emE(t, F3.t0, F3.t1)), 520, 1.1]; } }
  else if (sh === 2) {   // 제로의 손 안 휴대폰(제로 시점): 큰 목소리 댓글이 위로, 작은 댓글은 묻힌다
    g += `<rect x="-800" y="-800" width="3520" height="2680" fill="#FFF0DA"/><rect x="-800" y="700" width="3520" height="900" fill="#E3B98A"/>`;
    const sc = (t - tNet) * 60, ph = `<rect x="-230" y="-420" width="460" height="840" rx="50" fill="#2A2A3A" ${opK(8)}/><rect x="-206" y="-370" width="412" height="740" rx="20" fill="#FFFFFF"/>`;
    const cmt = (y, txt, big, fire) => `<g transform="translate(0 ${f1(y)})"><rect x="-190" y="-50" width="380" height="100" rx="14" fill="${big ? '#FFE2D6' : '#F4F6FA'}" ${opK(3, '#C9CED8')}/>${opT(-170, 8, txt, big ? 34 : 24, big ? OP_INK : '#9AA6B8', { a: 'start', w: big ? 900 : 700 })}${fire ? `<g transform="translate(150 0)">${opFire(0, 10, 0.4, t, y)}</g>` : ''}</g>`;
    let feed = cmt(-300, '승자 = 팩트!!', 1, 1) + cmt(-180, '이긴 쪽이 맞음', 1, 1) + cmt(-60, '숫자가 증명함', 1, 1) + `<g opacity="${f1(1 - emE(t, tFact - 0.3, tFact + 0.3) * 0.7)}">${cmt(60 + Math.min(120, sc), '근데 원래 논리는…', 0, 0)}</g>` + cmt(300, '팩트로 굳음', 1, 0);
    g += `<g transform="translate(960 520)">${ph}<clipPath id="opPhC"><rect x="-206" y="-370" width="412" height="740" rx="20"/></clipPath><g clip-path="url(#opPhC)">${feed}</g></g>`;
    g += `<circle cx="760" cy="760" r="60" fill="#FFFFFF" ${opK(7)}/><circle cx="1160" cy="760" r="60" fill="#FFFFFF" ${opK(7)}/><path d="M700 1100 L740 790 M1220 1100 L1180 790" stroke="${OP_INK}" stroke-width="50" stroke-linecap="round"/><path d="M700 1100 L740 790 M1220 1100 L1180 790" stroke="#F7A86A" stroke-width="34" stroke-linecap="round"/>`;
    if (t > tFact) ui += `<g transform="translate(1440 420)">${gfStamp(t, tFact, '팩트', { size: 70, col: '#141414' })}</g>`;
    ui += gfChipAt(t, tNet, 440, 300, '인터넷 여론전', { size: 40, bg: '#FFFFFF' });
    cam = [960, 540, 1.0]; }
  else {   // 도시: 건물 화면마다 '승자 = 정의'
    g += opSkyBg(t, { sky: 'opSky' }) + `<g data-qa="set">${[0, 1, 2, 3, 4, 5, 6].map(i => { const x = -100 + i * 300, h = 420 + (i * 53 % 4) * 80; return `<rect x="${x}" y="${880 - h}" width="240" height="${h}" fill="${['#B8C8E0', '#C8D4E8', '#A8BCD8'][i % 3]}" ${opK(6, '#6A7A98')}/>` + Array.from({ length: Math.floor(h / 90) }, (_, r) => `<rect x="${x + 30}" y="${900 - h + r * 90}" width="70" height="50" fill="#E9F6FF"/><rect x="${x + 140}" y="${900 - h + r * 90}" width="70" height="50" fill="#E9F6FF"/>`).join(''); }).join('')}</g>`;
    g += [[320, 300], [1220, 260]].map(([x, y]) => `<g transform="translate(${x} ${y})"><rect x="-160" y="-60" width="320" height="120" rx="10" fill="#2A2A3A" ${opK(6)}/>${opT(0, 14, '승자 = 정의', 40, '#FFE08A', { w: 900 })}</g>`).join('');
    g += `<rect x="-800" y="880" width="3520" height="900" fill="#C8D0DC"/><path d="M-800 880 H2720" ${opK(6, '#6A7A98')}/>` + gfActor(emZ, { t, seed: 5, x: 960, y: 880, s: 0.55, ex: emEx('z멍'), look: [0, -0.8] }, {});
    if (t > tCold) g += `<rect x="-800" y="-800" width="3520" height="2680" fill="#BFE0FF" opacity="${f1(0.25 * emE(t, tCold - 0.2, tCold + 0.6))}"/>`;
    if (t > tCold) ui += gfChipAt(t, tCold, 960, 330, '부정할 수 없는 차가운 현실', { size: 40, bg: '#DFF3FF' });
    cam = [960, lerp(500, 560, emE(t, F4.t0, F4.t1)), lerp(1.0, 1.1, emE(t, F4.t0, F4.t1))]; }
  return { g, over: ui + opRuleNow(t), cam }; };

/* ---------- f5~f8x: 깨달음과 감동 — 이긴 쪽의 제로가 동료의 지워진 논리를 되살려 화면에 띄운다 → 실이 내려오다 끊어진다 ---------- */
EM.opend = (t, lt, a) => { const s0 = emS0('opend'), F5 = emL1('f5'), F6 = emL1('f6'), F7 = emL1('f7'), F8 = emL1('f8'), FX = emL1('f8x');
  const tAns = opA('f5', ['명확'], 0.8), tThrone = opA('f6', ['왕좌'], 0.15), tDrunk = opA('f6', ['취하지'], 0.45), tLie = opA('f6', ['거짓'], 0.65), tLive = opA('f6', ['생중계'], 0.78), tCour = opA('f6', ['용기'], 0.9);
  const tDoubt = opA('f7', ['의심'], 0.8), tEyes = opA('f7', ['부릅뜨는'], 0.92), tStop = opA('f8', ['멈추는'], 0.2), tToy = opA('f8', ['장난감'], 0.8);
  const sh = opCut(t, [[0], [F6.t0 - 0.12], [F7.t0 - 0.12], [F8.t0 - 0.12]]);
  let g = '', ui = '', cam = [960, 540, 1];
  if (sh === 0) {   // 도시에 햇살이 들고, 제로가 만화책을 다시 편다
    g += opSkyBg(t) + `<g data-qa="set">${[0, 1, 2, 3, 4, 5, 6].map(i => { const x = -100 + i * 300, h = 420 + (i * 53 % 4) * 80; return `<rect x="${x}" y="${880 - h}" width="240" height="${h}" fill="${['#FFE2B8', '#FFD6C8', '#E2F0D8'][i % 3]}" ${opK(6, '#8A7A68')}/>`; }).join('')}</g><rect x="-800" y="880" width="3520" height="900" fill="#F4E2C4"/>`;
    const lb = emE(t, s0, tAns);
    g += `<path d="M820 -200 L1100 -200 L1120 880 L800 880 Z" fill="#FFF6C8" opacity="${f1(0.55 * lb)}"/>` + gfActor(emZ, { t, seed: 5, x: 960, y: 880, s: 0.75, ex: emEx(t > tAns ? 'z반짝' : 'z기본'), look: [0, -0.5], pose: A2.pose({ hL: [150, 330], hR: [250, 330] }) }, {}) + `<g transform="translate(960 ${f1(880 - 230 * 0.75)}) rotate(-4)"><rect x="-74" y="-54" width="148" height="104" rx="8" fill="#FF8A5B" ${opK(6)}/>${opT(0, 12, '만화', 34, '#FFFFFF', { w: 900 })}</g>`;
    if (t > tAns) ui += gfChipAt(t, tAns, 960, 260, '『원피스』가 남긴 답', { size: 44, bg: '#FFF6C8' }) + gfStarBurst(t, tAns, 960, 400, { n: 10, d: 0.6 });
    cam = [960, lerp(540, 520, lb), lerp(1.0, 1.1, lb)]; }
  else if (sh === 1) {   // 회의실: 트로피는 내려놓고, 휴지통의 동료 카드를 꺼내 화면(LIVE)에 띄운다
    const ph = t < tDrunk - 0.2 ? 0 : t < tLie - 0.2 ? 1 : 2;
    const back = emE(t, tLive - 0.6, tLive + 0.1);
    const brd = `${opT(580, 250, '이번 분기 방식', 36, OP_INK, { w: 900 })}<rect x="600" y="300" width="300" height="250" rx="12" fill="#DFF3FF" ${opK(5)}/>${opT(750, 350, '이긴 팀 방식', 32, '#2F74C0', { w: 900 })}` +
      (back > 0.98 ? `<rect x="260" y="300" width="300" height="250" rx="12" fill="#FFF4D6" ${opK(5)}/>${opT(410, 350, '옳은 논리', 34, '#1E6A3A', { w: 900 })}<rect x="280" y="470" width="260" height="56" rx="10" fill="#C9B8E8" ${opK(4)}/>${opT(410, 508, '동료의 아이디어', 26, OP_INK, { w: 900 })}` : '') +
      (t > tLive ? `<circle cx="250" cy="215" r="12" fill="${OP_RED}"/>${opT(300, 226, 'LIVE', 30, OP_RED, { w: 900 })}` : '');
    g += opOffice(t, { board: brd });
    // 빈 '왕좌'(의자) — 제로는 앉지 않는다
    g += `<g transform="translate(1560 880)"><rect x="-80" y="-260" width="160" height="200" rx="20" fill="#C8303A" ${opK(6)}/><rect x="-100" y="-80" width="200" height="40" rx="12" fill="#E5484D" ${opK(6)}/><path d="M0 -40 V0 M-60 0 H60" stroke="#4A4A5A" stroke-width="12"/>${opCrown(0, -270, 0.45)}</g>`;
    if (t > tThrone && ph < 2) ui += gfChipAt(t, tThrone, 1560, 420, '규칙 독점 ✗', { size: 34, bg: '#E2E6EE' });
    // 휴지통 + 동료 카드
    g += `<g transform="translate(1000 880)"><path d="M-60 -130 H60 L50 0 H-50 Z" fill="#9AA6B8" ${opK(6)}/></g>`;
    const zx = ph === 0 ? 1300 : ph === 1 ? 1300 : lerp(1040, 640, emE(t, tLie - 0.2, tLive - 0.3)), zs = 0.66;
    const carry = ph === 2 && back < 0.98;
    const hR = carry ? [330, 160] : ph === 1 ? [300, 360] : [260, 300];
    g += gfActor(emZ, { t, seed: 5, x: zx, y: 880, s: zs, ex: emEx(ph === 2 ? 'z결심' : t > tDrunk ? 'z빵긋' : 'z뿌듯'), look: ph === 2 ? [-0.6, -0.3] : [-0.3, -0.1], pose: A2.pose({ hR, hL: [140, 340] }) }, {});
    const [hx, hy] = opZH(zx, 880, zs, hR);
    if (ph === 0) g += opTrophy(hx, hy + 20, 0.5); else g += opTrophy(1440, 880 - 6, 0.45) + `<rect x="1380" y="874" width="120" height="10" fill="#B07A44"/>`;
    if (t > tDrunk && ph === 1) ui += gfChipAt(t, tDrunk, 1300, 300, '권력에 취하지 않는 태도', { size: 36, bg: '#FFE08A' });
    if (ph === 2 && back < 0.98) { const lift = emE(t, tLie - 0.2, tLie + 0.2); g += `<g transform="translate(${f1(lerp(1000, hx, lift))} ${f1(lerp(760, hy - 40, lift))}) rotate(${f1(lerp(30, -4, lift))})"><rect x="-80" y="-56" width="160" height="112" rx="10" fill="#FFF4D6" ${opK(5)}/>${opT(0, -4, '옳은 논리', 26, '#1E6A3A', { w: 900 })}</g>`; }
    // 동료(왼쪽) — 되살아난 카드를 보고 얼굴이 밝아진다
    g += gfActor(emZ, { t, seed: 122, x: 260, y: 880, s: 0.62, vest: '#C9B8E8', tie: '#6B3FA0', ex: emEx(back > 0.98 ? 'z반짝' : 'z울먹'), look: [0.6, -0.3] }, {});
    if (back > 0.98) g += gfEmote(t, tLive + 0.15, 260, 500, 'heart', { hold: 2.4 }) + gfConfetti(t, tLive + 0.1, { x: 420, y: 420, n: 24 });
    if (t > tCour) ui += gfChipAt(t, tCour, 1480, 260, '진실을 생중계할 용기', { size: 40, bg: '#FFD7D7' });
    cam = [lerp(1100, 760, emE(t, tLie - 0.4, tLive)), 540, lerp(1.0, 1.08, emE(t, tLie, tCour))]; }
  else {   // 의심하는 눈 → 실이 내려온다 → (f8x) 끊어지고 막대가 떨어진다
    const bg = opOffice(t, { board: `${opT(580, 250, '이번 분기 방식', 36, OP_INK, { w: 900 })}<rect x="260" y="300" width="300" height="250" rx="12" fill="#FFF4D6" ${opK(5)}/>${opT(410, 350, '옳은 논리', 34, '#1E6A3A', { w: 900 })}<rect x="600" y="300" width="300" height="250" rx="12" fill="#DFF3FF" ${opK(5)}/>${opT(750, 350, '이긴 팀 방식', 32, '#2F74C0', { w: 900 })}` });
    g += bg;
    const toy = sh === 3 && t > tToy, snap = t > FX.t0 + 0.4, fall = emE(t, FX.t0 + 0.4, FX.t0 + 1.2);
    // 뒤쪽 동료들(장난감으로 굳는다)
    [[1500, 140], [1720, 141]].forEach(([x, sd]) => { g += toy && !snap ? char({ t, seed: sd, x, y: 880, s: 0.55, vest: '#E8C878', goggles: 'none', patch: false, ex: emEx('z멍'), still: 1, look: [-0.5, 0], pose: A2.pose({ hL: [110, 380], hR: [290, 380] }) }) + opWind(x, 880, 0.55, t) : gfActor(emZ, { t, seed: sd, x, y: 880, s: 0.55, vest: '#8FD3F0', ex: emEx(snap ? 'z빵긋' : 'z기본'), look: [-0.5, -0.2] }, {}); });
    g += gfActor(emZ, { t, seed: 122, x: 700, y: 880, s: 0.62, vest: '#C9B8E8', tie: '#6B3FA0', ex: emEx(snap ? 'z빵긋' : sh === 3 ? 'z당황' : 'z기본'), look: [0.6, -0.2] }, {});
    const zx = 1060, zs = 0.75;
    g += gfActor(emZ, { t, seed: 5, x: zx, y: 880, s: zs, ex: emEx(snap ? 'z결심' : sh === 2 ? 'z결심' : 'z당황'), look: snap ? [0, -0.6] : sh === 2 ? [-0.6, -0.6] : [0, -0.5], pose: A2.pose({ hL: [150, 330], hR: [250, 330] }) }, {});
    if (sh === 2) { if (t > tDoubt) ui += opPoint(t, tDoubt, "'정의'? 아니면 '핑계'?", { ax: 1200, ay: 300 }); cam = [960, lerp(540, 470, emE(t, F7.t0, F7.t1)), lerp(1.0, 1.35, emE(t, F7.t0, F7.t1))]; }
    else { // 실 + 막대
      const dn = emE(t, tStop - 0.2, tToy), [lx, ly] = opZH(zx, 880, zs, [150, 330]), [rx, ry] = opZH(zx, 880, zs, [250, 330]), barY = lerp(-120, 120, dn);
      if (!snap) { g += [[lx, ly], [rx, ry], [700 - 40, 880 - 0.62 * 230], [700 + 40, 880 - 0.62 * 230]].map(([x, y], i) => `<path d="M${f1(zx + (i - 1.5) * 60)} ${f1(barY)} Q${f1(x + Math.sin(t * 2 + i) * 10)} ${f1((barY + y) / 2)} ${f1(x)} ${f1(lerp(barY, y - 10, dn))}" fill="none" stroke="#F4FAFF" stroke-width="4"/><path d="M${f1(zx + (i - 1.5) * 60)} ${f1(barY)} Q${f1(x + Math.sin(t * 2 + i) * 10)} ${f1((barY + y) / 2)} ${f1(x)} ${f1(lerp(barY, y - 10, dn))}" fill="none" stroke="#9FB4D0" stroke-width="1.6"/>`).join('');
        g += `<g transform="translate(${zx - 40} ${f1(barY)})"><rect x="-180" y="-10" width="360" height="20" rx="8" fill="#B07A44" ${opK(5)}/><rect x="-10" y="-60" width="20" height="120" rx="8" fill="#B07A44" ${opK(5)}/></g>`; }
      else { // 두 동강 난 막대가 떨어져 바닥에 닿는다
        const yy = lerp(barY, 896, fall * fall);
        g += `<g transform="translate(${f1(zx - 160 - 20 * fall)} ${f1(yy)}) rotate(${f1(-180 * fall)})"><rect x="-90" y="-10" width="180" height="20" rx="8" fill="#B07A44" ${opK(5)}/></g><g transform="translate(${f1(zx + 120 + 150 * fall)} ${f1(yy)}) rotate(${f1(196 * fall)})"><rect x="-90" y="-10" width="180" height="20" rx="8" fill="#B07A44" ${opK(5)}/><rect x="-10" y="-60" width="20" height="120" rx="8" fill="#B07A44" ${opK(5)}/></g>`;
        if (t < FX.t0 + 0.9) g += [[lx, ly], [rx, ry]].map(([x, y]) => `<path d="M${f1(x)} ${f1(y - 20)} l-30 -40 M${f1(x)} ${f1(y - 20)} l30 -40" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="${f1(1 - (t - FX.t0 - 0.4) / 0.5)}"/>`).join('') + gfStarBurst(t, FX.t0 + 0.4, zx, 500, { n: 12, d: 0.5 });
        if (fall >= 1) g += gfPuff(t, FX.t0 + 1.2, zx - 180, 880, 1.2) + gfPuff(t, FX.t0 + 1.2, zx + 270, 880, 1.2); }
      if (t > tToy) ui += gfChipAt(t, tToy, 1610, 300, '누군가의 장난감', { size: 38, bg: '#FFE08A' });
      cam = snap ? [lerp(1000, 960, emE(t, FX.t0 + 0.4, FX.t1)), lerp(480, 540, emE(t, FX.t0 + 0.4, FX.t1)), lerp(1.25, 1.0, emE(t, FX.t0 + 0.4, FX.t1))] : [lerp(960, 1000, dn), lerp(540, 480, dn), lerp(1.0, 1.25, dn)]; } }
  return { g, over: ui + opRuleNow(t), cam }; };

/* ---------- f9~f13: 여러분은? — 세 카드 · 고르는 표시 · 댓글 칸 · 끝 카드 ---------- */
EM.opask2 = (t, lt, a) => { const s0 = emS0('opask2'), F9 = emL1('f9'), F10 = emL1('f10'), F11 = emL1('f11'), F12 = emL1('f12'), F13 = emL1('f13');
  const tL = opA('f10', ['힘으로'], 0.1), tD = opA('f10', ['임펠다운'], 0.4), tF = opA('f10', ['생중계'], 0.75);      // v2: 카드가 설명을 시작할 때 뜬다(이름이 나올 때까지 빈칸이던 것)
  let g = opSkyBg(t) + opCage(960, 1100, 1500, 0.5, t, 1) + opField(t, 880, { path: false }), ui = '', cam = [960, 540, 1];
  if (t < F10.t0 - 0.1) { g += gfActor(emZ, { t, seed: 5, x: 960, y: 880, s: 0.85, ex: emEx('z빵긋'), look: [0, 0], pose: A2.pose({ hL: [40, 300], hR: [360, 300] }) }, {}) + gfEmote(t, F9.t0 + 0.4, 1060, 380, 'q', { hold: 1.6 }); cam = [960, 560, lerp(1.0, 1.12, emE(t, s0, F9.t1))]; }
  else { const sel = t > F11.t0 && t < F13.t0 ? Math.floor(((t - F11.t0) / 0.9) % 3) : -1;
    const card = (x, who, t0, sub, i) => opTrio(x, 440, gfIn(t, t0) * 0.85, t, who, { sub, hi: sel === i, laugh: who === 'dof' ? 0.8 : 0, kneel: who === 'fuj' });
    ui += card(480, 'luf', tL, '힘으로 새장을 부순', 0) + card(960, 'dof', tD, '임펠다운에서 웃는', 1) + card(1440, 'fuj', tF, '생중계로 머리를 숙인', 2);
    if (t > F11.t0) ui += [480, 960, 1440].map((x, i) => `<g transform="translate(${x} 770)"><rect x="-30" y="-30" width="60" height="60" rx="10" fill="#FFFFFF" ${opK(5)}/>${sel === i ? `<path d="M-16 0 L-4 14 L18 -14" fill="none" stroke="#1E6A3A" stroke-width="8" stroke-linecap="round"/>` : ''}</g>`).join('');
    if (t > F12.t0 && t < F13.t0) { const k = gfIn(t, F12.t0); ui += `<g transform="translate(1110 160) scale(${f1(k * 1000) / 1000})"><rect x="-360" y="-50" width="720" height="100" rx="24" fill="#FFFFFF" ${opK(6)}/>${opT(-320, 14, '댓글 추가…', 36, '#9AA6B8', { a: 'start', w: 800 })}<rect x="${f1(-320 + gfTextW('댓글 추가…', 36) + 8)}" y="-22" width="4" height="44" fill="${Math.sin(t * 8) > 0 ? OP_INK : '#FFFFFF'}"/></g>`; }
    if (t >= F13.t0 - 0.1) { const k = gfIn(t, F13.t0);
      ui = `<g opacity=".25">${ui}</g><g transform="translate(960 470) scale(${f1(k * 1000) / 1000})"><rect x="-640" y="-200" width="1280" height="400" rx="30" fill="#FFFFFF" ${opK(9)}/>${opT(0, -90, '현실의 정의에 가장 가까운 태도는?', 58, OP_INK, { serif: 1, w: 900 })}<path d="M-420 40 H420" stroke="#9AA6B8" stroke-width="6" stroke-dasharray="20 14"/>${opT(0, 140, '댓글로 들려주세요', 44, '#2F74C0', { w: 900 })}</g>`; }
    cam = [960, 540, 1]; }
  return { g, over: ui + opRuleNow(t), cam }; };
