/* 모노노케 히메 편 — 1장(a) 장면: 옳음과 옳음이 부딪칠 때. 헬퍼는 mngf.js */
// 이끼: 작은 초록 덩어리 무리(선으로 그리면 떠 있는 조각처럼 보임 — 다른 눈 지적)
const mnMoss = (x, y, w, seed = 1) => Array.from({ length: 9 }, (_, i) => `<ellipse cx="${f1(x + w * (i / 8 - 0.5))}" cy="${f1(y - 6 - 10 * hash(seed + i))}" rx="${f1(16 + 14 * hash(seed + i * 2))}" ry="${f1(9 + 6 * hash(seed + i * 3))}" fill="#5FAE7E" opacity=".9"/>`).join('');
const MN_C1 = '1장 · 옳음과 옳음';
// 철학자 카드(흑백 스틱맨, 실존 인물 사진 없음). 헤겔 표시 = 옆머리만 남은 머리
const MN_HEG_HAIR = `<path d="M84 196 Q74 120 110 96 Q104 150 116 196 Z M316 196 Q326 120 290 96 Q296 150 284 196 Z" fill="#9A9A9A" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>`;
function mnPhilCard(t, x, y, k, o) { if (k <= 0.01) return '';
  const port = `<g clip-path="url(#mnPCard)">${char(Object.assign({ t, seed: 9, x: 0, y: 160, s: 0.6, ex: emEx(o.ex || 'z기본'), look: o.look || [0, 0], goggles: 'none', patch: false, vest: '#3A3F4A', suit: true, tie: '#666', hairFront: MN_HEG_HAIR }, o.opt || {}))}</g>`;
  return `<g data-qa="set" transform="translate(${f1(x)} ${f1(y)}) scale(${f1(Math.min(1.04, k))}) rotate(${o.rot || 0})" filter="url(#mnBw)"><rect x="-180" y="-250" width="360" height="480" rx="14" fill="#FFFFFF" ${mnK(6)}/><rect x="-180" y="-250" width="360" height="66" rx="14" fill="#2A2A2A"/><rect x="-180" y="-210" width="360" height="26" fill="#2A2A2A"/>` +
    mnTx(0, -204, o.role, 30, '#FFFFFF', { w: 700 }) + `<rect x="-150" y="-170" width="300" height="230" rx="12" fill="#ECECEC" stroke="#141414" stroke-width="4"/>${port}` + mnTx(0, 122, o.name, 42, '#141414', { w: 900 }) + mnTx(0, 176, o.years, 28, '#555') + `</g>`; }

// a1 · a2 · a3 한지 서재: 헤겔 카드 → 두루마리 인용 → 선/악 지우고 옳음 | 옳음
EM.mnhegel = (t, lt, a) => { const s0 = emS0('mnhegel'), L1 = emL1('a1'), L2 = emL1('a2'), L3 = emL1('a3');
  const tHeg = mnA('a1', ['헤겔', '해겔'], 0.3), tBook = mnA('a1', ['미학', '미약'], 0.5), tNot = mnA('a3', ['아니라'], 0.3), tRight = mnA('a3', ['옳음', '오름'], 0.45), tHit = mnA('a3', ['부딪', '부리'], 0.7);
  let g = mnBg('#F1EADB') + `<rect x="-700" y="-700" width="3320" height="1460" fill="#EFE6D3"/>` + mnHills([[81, 520, 90, 'mnRg3', 0.25, 0]]);
  for (let i = 0; i < 9; i++) g += `<path d="M${-300 + i * 300} -700 V760" stroke="#D9CDB3" stroke-width="4"/>`;      // 창살 같은 미닫이 문살
  g += `<rect x="-700" y="760" width="3320" height="1000" fill="#B8936A"/><rect x="-700" y="760" width="3320" height="18" fill="#8C6B4A"/>`;
  // 책상 위 책 『미학 강의』
  const bk = gfIn(t, tBook - 0.15); if (bk > 0.01) g += `<g transform="translate(470 770) scale(${f1(1.6 * bk)})"><rect x="-120" y="-40" width="240" height="40" rx="4" fill="#7A3E2E" ${mnK(4)}/><rect x="-112" y="-34" width="224" height="6" fill="#EAD9B8"/>` + mnTx(0, -10, '미학 강의', 24, '#F6EBD8', { w: 900 }) + `</g>`;
  // 두루마리: a2에서 펼쳐짐
  const op = emE(t, L2.t0 - 0.3, L2.t0 + 0.5), sw = lerp(60, 1040, op), sx = 1190;
  g += `<path d="M${f1(sx - sw / 2 - 10)} 158 L${sx} 96 L${f1(sx + sw / 2 + 10)} 158" fill="none" stroke="#6E5440" stroke-width="4"/><circle cx="${sx}" cy="96" r="9" fill="#5B4636" ${mnK(3)}/>` + `<g transform="translate(${sx} 420)"><rect x="${f1(-sw / 2)}" y="-250" width="${f1(sw)}" height="470" fill="#FBF6EA" ${mnK(4)}/><rect x="${f1(-sw / 2 - 22)}" y="-262" width="24" height="494" rx="10" fill="#8C6B4A" ${mnK(4)}/><rect x="${f1(sw / 2 - 2)}" y="-262" width="24" height="494" rx="10" fill="#8C6B4A" ${mnK(4)}/></g>`;
  g += `<path d="M1500 -200 L1180 760 L1640 760 L1900 -200 Z" fill="#FFFFFF" opacity=".22"/>` + mnMotes(t, 1450, 420, 420, 560, 18, 4);      // 창에서 드는 빛줄기와 먼지
  let ui = mnHud(t, MN_C1, { cloud: 0.75 }) + mnChapter(t, s0 + 0.1, '1장', '옳음과 옳음이 부딪칠 때', 1.7);
  ui += mnPhilCard(t, 420, 430, gfIn(t, tHeg - 0.2), { role: '철학자', name: '게오르크 헤겔', years: '1770 ~ 1831', ex: 'z기본', look: [0.4, 0] });
  if (op > 0.6) { const w2 = L2.words || [], lines = ['맞서는 두 쪽은', '저마다 정당하다.', '그러나 어느 쪽도, 똑같이 정당한', '상대의 힘을 해치지 않고는', '제 뜻을 이룰 수 없다.'], keys = [['맞서'], ['저마다'], ['그러나'], ['상대'], ['제', '뜻을']], fb = [0.02, 0.15, 0.36, 0.6, 0.82];
    const out = 1 - emE(t, tNot - 0.3, tNot + 0.2);
    lines.forEach((s, i) => { const ti = mnA('a2', keys[i], fb[i]) - 0.1; ui += `<g opacity="${f1(out)}">${mnInkText(t, ti, sx, 268 + i * 74, s, 44, { d: 0.5, w: i === 1 || i === 4 ? 900 : 700, col: i === 1 || i === 4 ? MN.red : MN.ink })}</g>`; });
    ui += `<g opacity="${f1(emE(t, L2.t0, L2.t0 + 0.6) * out)}">${mnTx(sx, 625, '헤겔 『미학 강의』 · 영역본에서 옮김', 24, MN.ink2)}</g>`;
    // a3: '선 / 악'을 그었다 지우고 '옳음 | 옳음' + 가운데 금
    if (t > tNot - 0.6) { const kk = emE(t, L3.t0 - 0.1, L3.t0 + 0.4), gone = emE(t, tRight - 0.2, tRight + 0.3);
      ui += `<g opacity="${f1(kk * (1 - gone))}">${mnTx(sx - 220, 450, '선', 110, MN.ink, { w: 900 })}${mnTx(sx + 220, 450, '악', 110, MN.ink, { w: 900 })}${mnTx(sx, 440, '↔', 70, MN.ink2)}` +
        `<path d="M${sx - 330} 420 L${f1(sx - 330 + 660 * emE(t, tNot, tNot + 0.35))} 410" stroke="${MN.red}" stroke-width="10" stroke-linecap="round"/></g>`;
      const kr = emE(t, tRight - 0.1, tRight + 0.5);
      ui += `<g opacity="${f1(kr)}">${mnTx(sx - 250, 450, '옳음', 100, MN.ink, { w: 900 })}${mnTx(sx + 250, 450, '옳음', 100, MN.ink, { w: 900 })}</g>`;
      if (kr > 0.01) { const cr = emE(t, tHit, tHit + 0.5); ui += `<path d="M${sx} 230 L${sx} ${f1(lerp(230, 260, kr))}${cr > 0 ? ` L${f1(sx - 14)} ${f1(lerp(260, 330, cr))} L${f1(sx + 12)} ${f1(lerp(260, 400, cr))} L${f1(sx - 10)} ${f1(lerp(260, 470, cr))} L${f1(sx + 6)} ${f1(lerp(260, 560, cr))}` : ''}" fill="none" stroke="${MN.ink}" stroke-width="6" stroke-linejoin="round" opacity="${f1(kr)}"/>`; } } }
  return { g, over: ui, cam: [960, 540, lerp(1.0, 1.04, prog(t, s0, L3.t1))] }; };

// a4 두 기둥: 왼쪽 화톳불 주황 + 에보시 역 / 오른쪽 숲 에메랄드 + 산 역
EM.mntwo = (t, lt, a) => { const s0 = emS0('mntwo'), tE = mnA('a4', ['에보시'], 0.4), tS = mnA('a4', ['산을'], 0.62);
  let g = mnBg('#F7DEC0') + `<rect x="960" y="-700" width="2000" height="2480" fill="#D2EADB"/>`;
  g += `<ellipse cx="420" cy="620" rx="560" ry="420" fill="url(#mnGlowG)" opacity=".75"/>` + mnFurnace(t, 220, 880, 0.75) + mnPalisade(-300, 900, 880, 90);
  for (let i = 0; i < 6; i++) g += mnTree(1060 + i * 170, 900, 420 + 120 * hash(i + 3), i % 2 ? MN.emer : '#3E9A74', 0.85, i + 4, 1.2 * Math.sin(t * 1.2 + i));
  g += mnMist(1480, 760, 520, 120, 0.6) + `<rect x="-700" y="880" width="1660" height="900" fill="#E4CFAF"/><rect x="960" y="880" width="2000" height="900" fill="#BFDCC8"/><path d="M960 -700 V1780" stroke="${MN.ink}" stroke-width="6" opacity=".6"/>`;
  const ke = gfIn(t, tE - 0.15), ks = gfIn(t, tS - 0.15);
  if (ke > 0.01) g += gfActor(o => mnEboH(o), { t, seed: 21, x: 600, y: 880, s: 0.78 * ke, turn: 0.35, look: [0.6, 0], ex: emEx('z결심'), pose: A2.pose({ hR: [300, 380] }) });
  if (ks > 0.01) g += gfActor(o => mnSan(o), { t, seed: 22, x: 1330, y: 880, s: 0.78 * ks, turn: -0.35, look: [-0.6, 0], ex: emEx('z의심'), pose: A2.pose({}) });
  let ui = mnHud(t, MN_C1, { cloud: 0.75 }) + mnTag(t, tE + 0.1, 600, 300, '에보시', { size: 40 }) + mnTag(t, tS + 0.1, 1330, 300, '산', { size: 40 });
  return { g, over: ui, cam: [960, 540, lerp(1.0, 1.03, prog(t, s0, s0 + 3))] }; };

// a5 · a6 숲 가장자리에서 본 타타라바: 앞에 잎, 울타리 위 에보시 역. a6에서 색이 빠지고 역광 실루엣
function mnTown(t, o = {}) { const cold = o.cold || 0;
  let g = mnBg(mnLerpC('#F3E2CB', '#D9DDE2', cold)) + `<rect x="-700" y="-700" width="3320" height="1300" fill="${mnLerpC('#F6E6D2', '#E4E7EA', cold)}"/>` + mnHills([[91, 520, 110, 'mnRg3', 0.5, 0]]);
  g += `<path d="M-700 760 Q300 640 960 640 Q1600 640 2620 760 L2620 1800 L-700 1800 Z" fill="${mnLerpC('#E2CCA8', '#D3D2CC', cold)}"/>`;
  for (let i = 0; i < 14; i++) g += mnStump(220 + i * 110 + 30 * hash(i), 760 + 40 * hash(i + 3) + Math.abs(i - 7) * 8, 0.6);
  g += mnSmoke(t, 760, 470, 1.4, 8, 3) + mnSmoke(t, 1180, 480, 1.1, 7, 9);
  g += mnPalisade(560, 1380, 650, 110, mnLerpC('#8A6A4E', '#6E6A66', cold)) + mnFurnace(t, 760, 600, 0.7) + mnHut(1100, 600, 150, 90) + mnHut(1260, 610, 130, 80);
  return g; }
const mnLeaves = (t, side, op = 1) => { let g = ''; for (let i = 0; i < 7; i++) { const x = side < 0 ? -120 + 60 * hash(i) : 2040 - 60 * hash(i), y = -40 + i * 170, r = 140 + 60 * hash(i + 2), sw = 10 * Math.sin(t * 1.1 + i);
  g += `<ellipse cx="${f1(x + sw)}" cy="${f1(y)}" rx="${f1(r)}" ry="${f1(r * 0.45)}" transform="rotate(${f1(side * (30 + 20 * hash(i)))} ${f1(x)} ${f1(y)})" fill="url(#mnLeafG)" opacity="${f1(op)}"/>`; } return g; };
EM.mntown = (t, lt, a) => { const s0 = emS0('mntown'), L5 = emL1('a5'), L6 = emL1('a6'), tIron = mnA('a5', ['철을'], 0.3), tTown = mnA('a5', ['타타라', '타탈'], 0.55), tEbo = mnA('a5', ['에보시'], 0.85), tForest = mnA('a6', ['숲에서'], 0.1), tInv = mnA('a6', ['침입자'], 0.8);
  const cold = emE(t, tForest, tForest + 0.8);
  let g = mnTown(t, { cold });
  const ke = gfIn(t, tEbo - 0.3), ex = 980, ey = 650;
  if (ke > 0.01) { const fig = gfActor(o => mnEboH(o), { t, seed: 21, x: ex, y: ey, s: 0.42 * ke, turn: -0.2, look: [-0.5, 0.1], ex: emEx('z결심'), pose: A2.pose({ hR: [300, 380] }) });
    g += `<rect x="${ex - 70}" y="${ey}" width="140" height="18" fill="#7A5E44" ${mnK(3)}/>` + (cold > 0.5 ? `<g filter="url(#mnBw)" opacity=".9">${fig}</g><ellipse cx="${ex}" cy="${ey - 90}" rx="120" ry="150" fill="#FFFFFF" opacity="${f1(0.25 * cold)}"/>` : fig); }
  g += mnLeaves(t, -1, 0.6 + 0.35 * cold) + mnLeaves(t, 1, 0.6 + 0.35 * cold);
  let ui = mnHud(t, MN_C1, { cloud: 0.75 }) + mnTag(t, tTown + 0.1, 960, 300, '타타라바', { size: 40, t1: tForest - 0.1 }) + mnTag(t, tIron, 600, 360, '철', { size: 36, t1: tForest - 0.1 }) + mnTag(t, tEbo + 0.1, ex + 170, 470, '에보시', { size: 34, t1: tForest - 0.1 });
  ui += mnSeal(t, tInv, 1290, 380, '침입자', { size: 40 });
  return { g, over: ui, cam: [lerp(960, ex, emE(t, tForest, L6.t1)), lerp(540, 520, emE(t, tForest, L6.t1)), lerp(1.0, 1.5, emE(t, tForest, L6.t1 + 0.4))] }; };

// a7 · a8 · a9 담장 안: 풀무를 밟는 여성들, 작업대의 환자들, 울타리 밖 그림자와 빈 그릇
EM.mninside = (t, lt, a) => { const s0 = emS0('mninside'), L7 = emL1('a7'), L8 = emL1('a8'), L9 = emL1('a9');
  const tWall = mnA('a7', ['담장'], 0.4), tBel = mnA('a8', ['풀무', '풀물'], 0.22), tPat = mnA('a8', ['환자'], 0.62), tRes = mnA('a8', ['대접'], 0.88), tSword = mnA('a9', ['칼'], 0.68), tHunger = mnA('a9', ['굶주'], 0.78), tGuard = mnA('a9', ['지키는'], 0.88), tIron = mnA('a9', ['철은'], 0.12);
  const inside = t > tWall + 0.45;
  if (!inside) { // 문으로 밀려 들어감
    const k = emE(t, s0, tWall + 0.45); let g = mnTown(t, { cold: 0.15 * (1 - k) }) + `<rect x="900" y="560" width="120" height="90" fill="#3B2A22" opacity=".0"/>`;
    g += `<rect x="930" y="540" width="70" height="110" fill="#FFB35C" opacity="${f1(0.5 + 0.5 * k)}" ${mnK(4)}/>`;
    return { g, over: mnHud(t, MN_C1, { cloud: 0.75 }) + mnTag(t, tWall - 0.1, 965, 440, '담장 안으로', { size: 34 }), cam: [965, 600, lerp(1.2, 3.4, k * k)] }; }
  let g = mnBg('#F8E2C4') + `<rect x="-700" y="-700" width="3320" height="1460" fill="#F6DDBC"/>`;
  for (let i = 0; i < 8; i++) g += `<rect x="${-300 + i * 340}" y="-700" width="30" height="1460" fill="#C9A47A"/>`;      // 지붕 기둥
  g += `<ellipse cx="300" cy="620" rx="700" ry="480" fill="url(#mnGlowG)" opacity="${f1(0.7 + 0.1 * Math.sin(t * 4))}"/>` + mnFurnace(t, 260, 880, 1.15) + mnEmbers(t, 120, 520, 760, 18, 7, 1.1);
  g += `<rect x="-700" y="880" width="3320" height="900" fill="#D9BE98"/>`;
  // 풀무판(긴 널) 위의 여성 넷: 두 명씩 번갈아 밟음
  const ph = t * 2.4, tilt = 5 * Math.sin(ph), bx = 900;
  g += `<g transform="translate(${bx} 840) rotate(${f1(tilt)})"><rect x="-330" y="-14" width="660" height="28" rx="6" fill="#8A6A4E" ${mnK(4)}/><rect x="-300" y="-40" width="12" height="40" fill="#6E5440"/><rect x="288" y="-40" width="12" height="40" fill="#6E5440"/><path d="M-330 -40 H330" stroke="#6E5440" stroke-width="8"/></g><path d="M${bx - 30} 880 L${bx} 846 L${bx + 30} 880 Z" fill="#6E5440" ${mnK(3)}/>`;
  for (let i = 0; i < 4; i++) { const x = bx - 240 + i * 160, side = i < 2 ? -1 : 1, up = side * Math.sin(ph) * 22 * ((x - bx) / 300), legUp = Math.max(0, Math.sin(ph + (i % 2) * Math.PI));
    const wP = A2.pose({ hL: [70, 210], hR: [330, 210], fL: [160, 534 - 30 * legUp, 0], fR: [240, 534 - 30 * (1 - legUp), 0] }), y = 826 - up, h1 = gfHand(x, y, 0.42, wP.hL), h2 = gfHand(x, y, 0.42, wP.hR);
    g += `<path d="M${f1(h1[0])} -700 L${f1(h1[0])} ${f1(h1[1])} M${f1(h2[0])} -700 L${f1(h2[0])} ${f1(h2[1])}" stroke="#8C6B4A" stroke-width="6"/>`;      // 천장에서 내려온 줄을 두 손으로 잡음
    g += gfActor(o => mnWorker(o), { t, seed: 40 + i, x, y, s: 0.42, turn: 0.15 * (i % 2 ? 1 : -1), look: [0, 0], ex: emEx(t > tRes ? 'z빵긋' : 'z결심'), pose: wP }); }
  // 작업대의 환자 둘(쇠 조각을 두드림)
  const kp = gfIn(t, tPat - 0.3), wb = 1560;
  if (kp > 0.01) { g += `<g transform="translate(${wb} 880) scale(${f1(Math.min(1, kp))})"><rect x="-230" y="-120" width="460" height="24" fill="#8A6A4E" ${mnK(4)}/><rect x="-210" y="-96" width="20" height="96" fill="#6E5440"/><rect x="190" y="-96" width="20" height="96" fill="#6E5440"/>` +
      [-90, 40, 130].map((x, i) => `<rect x="${x}" y="-138" width="56" height="18" rx="4" fill="${i === 1 ? '#FFB35C' : '#7C8590'}" ${mnK(3)}/>`).join('') + `</g>`;
    for (let i = 0; i < 2; i++) { const x = wb - 130 + i * 260, hit = Math.max(0, Math.sin(t * 5 + i * 1.7)); g += gfActor(o => mnPatient(Object.assign({ holdR: { rot: -60 + 50 * hit, svg: `<g><rect x="-5" y="-60" width="10" height="64" fill="#8A6A4E" ${mnK(3)}/><rect x="-18" y="-74" width="36" height="18" rx="4" fill="#6F7884" ${mnK(3)}/></g>` } }, o)),
      { t, seed: 50 + i, x, y: 880, s: 0.5 * Math.min(1, kp), turn: i ? -0.4 : 0.4, look: [i ? -0.5 : 0.5, 0.3], ex: emEx(t > tRes ? 'z빵긋' : 'z기본'), pose: A2.pose({ hR: [lerp(300, 320, hit), lerp(330, 380, hit)], hL: i ? [100, 380] : [110, 380] }) }); } }
  // a9: 울타리 밖 그림자(창 · 투구) + 빈 그릇, 에보시 역이 달군 쇠를 들어 올림
  let ui = mnHud(t, MN_C1, { cloud: 0.75 }) + mnTag(t, tBel + 0.1, 900, 300, '풀무', { size: 36, t1: L8.t1 }) + mnTag(t, tPat + 0.1, wb, 300, '쫓겨난 환자들', { size: 34, t1: L8.t1 });
  if (t > L9.t0 - 0.15) { const k9 = 1, sh = emE(t, tSword - 0.2, tSword + 0.6);
    g = mnBg('#F8E2C4') + `<rect x="-700" y="-700" width="3320" height="1460" fill="#F6DDBC"/><ellipse cx="260" cy="700" rx="520" ry="360" fill="url(#mnGlowG)" opacity=".6"/><rect x="-700" y="880" width="3320" height="900" fill="#D9BE98"/>`;
    g += `<g>` + mnPalisade(-300, 2300, 560, 150) +
      Array.from({ length: 7 }, (_, i) => { const x = 140 + i * 260 + 40 * hash(i), y = 400 - 40 * sh + 8 * Math.sin(t * 2 + i); return `<g opacity="${f1(0.7 * sh)}"><path d="M${x} ${y + 120} L${x} ${y - 90}" stroke="${MN.ink2}" stroke-width="8"/><path d="M${x - 14} ${y - 90} L${x} ${y - 130} L${x + 14} ${y - 90} Z" fill="${MN.ink2}"/><path d="M${x + 30} ${y + 40} Q${x + 70} ${y - 10} ${x + 110} ${y + 40} Z" fill="${MN.ink2}"/></g>`; }).join('') + `</g>`;
    const lift = emE(t, tGuard - 0.4, tGuard + 0.3), P = A2.pose({ hR: [lerp(300, 350, lift), lerp(380, 180, lift)] });
    if (k9 > 0.5) { g += `<circle cx="960" cy="560" r="${f1(220 + 380 * lift)}" fill="url(#mnGlowG)" opacity="${f1(0.35 + 0.5 * lift)}"/>`;
      const INGOT = { svg: `<g transform="translate(0 -30)"><rect x="-60" y="-24" width="120" height="44" rx="8" fill="#FF9A48" ${mnK(4)}/><rect x="-44" y="-16" width="88" height="10" rx="4" fill="#FFE08A"/></g>` };
      g += gfActor(o => mnEbo(Object.assign({ holdR: INGOT }, o)), { t, seed: 21, x: 960, y: 880, s: 0.72, turn: 0.2, look: [0.5, lift > 0.5 ? -0.5 : 0], ex: emEx('z결심'), pose: P });
      if (lift > 0.3) g += `<path d="M${f1(960 - 520 * lift)} 880 Q960 ${f1(880 - 700 * lift)} ${f1(960 + 520 * lift)} 880" fill="none" stroke="#FFB35C" stroke-width="10" opacity="${f1(0.7 * lift)}"/>`;
      for (let i = 0; i < 4; i++) g += gfActor(o => (i % 2 ? mnPatient : mnWorker)(o), { t, seed: 60 + i, x: [520, 680, 1240, 1400][i], y: 880, s: 0.46, turn: i < 2 ? 0.4 : -0.4, look: [i < 2 ? 0.5 : -0.5, -0.3], ex: emEx(lift > 0.5 ? 'z빵긋' : 'z당황'), pose: A2.pose({}) }); }
    ui += mnTag(t, tSword, 520, 250, '무사들의 칼', { size: 34 }) + mnTag(t, tHunger, 1420, 250, '굶주림', { size: 34 });
    if (t > tHunger) ui += `<g transform="translate(1420 340) scale(${f1(gfIn(t, tHunger))})"><path d="M-60 0 Q0 60 60 0 Z" fill="#F6EEE0" ${mnK(4)}/><path d="M-66 0 H66" ${mnK(4)}/></g>`; }
  const camz = t < tPat - 0.4 ? lerp(1.35, 1.12, emE(t, tWall + 0.45, tWall + 2.6)) : t < L9.t0 - 0.3 ? 1.06 : lerp(1.0, 1.08, emE(t, L9.t0, L9.t1)), cx = t < tPat - 0.4 ? lerp(800, 960, emE(t, tWall + 0.45, tWall + 1.6)) : lerp(960, 1100, emE(t, tPat - 0.4, tPat + 0.4) * (1 - emE(t, L9.t0 - 0.3, L9.t0 + 0.3)));
  return { g, over: ui, cam: [cx, 540, camz] }; };

// a10 · a11 · a12 깊은 에메랄드 숲: 쓰러진 고목 위의 산 역 → 연기가 스며들고 큰 멧돼지 그림자가 단계로 작아짐 → 이끼 낀 큰 나무에 손을 얹음
EM.mnforest = (t, lt, a) => { const s0 = emS0('mnforest'), L10 = emL1('a10'), L11 = emL1('a11'), L12 = emL1('a12');
  const tSan = mnA('a10', ['소녀', '산과'], 0.4), tMoro = mnA('a10', ['모로'], 0.85), tBurn = mnA('a11', ['불타'], 0.15), tShrink = mnA('a11', ['작아', '차가'], 0.8), tFam = mnA('a12', ['가족'], 0.75), tHome = mnA('a12', ['품어'], 0.6);
  let g = mnBg('#D8EEE2') + `<rect x="-700" y="-700" width="3320" height="1500" fill="#E2F2E8"/>`;
  for (let i = 0; i < 5; i++) g += `<path d="M${200 + i * 380} -700 L${f1(80 + i * 380)} 900 L${f1(330 + i * 380)} 900 Z" fill="#FFFFFF" opacity=".28"/>`;      // 빛줄기
  for (let i = 0; i < 10; i++) g += mnTree(-250 + i * 260, 860, 640 + 200 * hash(i + 31), '#6FB898', 0.55, i + 30, 0.8 * Math.sin(t * 0.9 + i));
  for (let i = 0; i < 7; i++) g += mnTree(-120 + i * 360, 900, 760 + 180 * hash(i + 51), MN.emer, 0.85, i + 50, 1.1 * Math.sin(t * 1.1 + i));
  g += `<rect x="-700" y="880" width="3320" height="900" fill="#A9D3B8"/>` + mnMotes(t, 700, 500, 900, 600, 20, 11);
  // 연기가 왼쪽에서 스며듦(a11)
  const smk = emE(t, tBurn - 0.2, tBurn + 1.6) * (1 - 0.6 * emE(t, L12.t0, L12.t0 + 1));
  if (smk > 0.01) for (let i = 0; i < 6; i++) g += `<ellipse cx="${f1(-200 + smk * (500 + i * 170) + 30 * Math.sin(t + i))}" cy="${f1(460 + i * 70)}" rx="${f1(260 + 40 * i)}" ry="110" fill="url(#mnSmokeG)" opacity="${f1(0.85 * smk)}"/>`;
  // 큰 멧돼지(숲의 신) → 단계로 작아짐
  const st = t < tShrink - 0.5 ? 0 : t < tShrink + 0.3 ? 1 : 2, bs = [1.15, 0.8, 0.45][st], bop = t > L11.t0 - 0.3 ? emE(t, L11.t0 - 0.3, L11.t0 + 0.4) * (1 - emE(t, L12.t0, L12.t0 + 0.6)) : 0;
  if (bop > 0.01) { g += mnBoar(1180, 880, bs, t * 0.2, { op: 0.75 * bop, col: '#3C5A4C', flip: true }); if (st) g += `<circle cx="1180" cy="${f1(880 - 90 * bs)}" r="${f1(150 * bs + 30 * (1 - emE(t, st === 1 ? tShrink - 0.5 : tShrink + 0.3, (st === 1 ? tShrink - 0.5 : tShrink + 0.3) + 0.4)))}" fill="none" stroke="${MN.ink2}" stroke-width="4" opacity="${f1(0.6 * (1 - emE(t, st === 1 ? tShrink - 0.5 : tShrink + 0.3, (st === 1 ? tShrink - 0.5 : tShrink + 0.3) + 0.5)))}"/>`; }
  // 쓰러진 고목 + 산 역
  g += `<path d="M120 900 Q180 780 600 790 Q900 800 980 840 L980 900 Z" fill="#7A5E44" ${mnK(5)}/><path d="M220 820 Q500 800 900 830" fill="none" stroke="#5B4636" stroke-width="4"/><ellipse cx="980" cy="870" rx="26" ry="32" fill="#C9A47A" ${mnK(4)}/>` + mnMoss(330, 800, 300, 3);
  // 큰 이끼 나무(a12에서 다가가 손을 얹음)
  const tx = 1640; g += `<path d="M${tx - 170} 900 Q${tx - 90} 820 ${tx - 80} 600 Q${tx - 70} 300 ${tx - 140} 60 L${tx + 140} 60 Q${tx + 70} 300 ${tx + 80} 600 Q${tx + 90} 820 ${tx + 170} 900 Z" fill="#7A5E44" ${mnK(6)}/>` + mnMoss(tx - 130, 870, 120, 7) + mnMoss(tx + 40, 880, 110, 9) + [[-260, 40, 170], [-90, -20, 190], [110, -10, 200], [270, 60, 160], [0, 90, 180]].map(([dx, dy, r], i) => `<circle cx="${tx + dx}" cy="${f1(dy + 4 * Math.sin(t * 0.8 + i))}" r="${r}" fill="${MN.emer}" opacity="${f1(0.7 + 0.15 * hash(i))}"/>`).join('');
  const go = emE(t, L12.t0 - 0.2, tHome), sx = lerp(560, tx - 175, go), sy = lerp(800, 900, go), moving = go > 0.02 && go < 0.98, w = gfWalk(sx, 0.7, 0.05);
  const touch = emE(t, tHome - 0.1, tHome + 0.4), P = moving ? w.pose : A2.pose(go >= 0.98 ? { hR: [lerp(300, 340, touch), lerp(380, 300, touch)] } : {});
  g += gfActor(o => mnSan(o), { t, seed: 22, x: sx, y: sy, s: 0.6, turn: go > 0.02 ? 0.55 : 0.25, look: go > 0.02 ? [0.8, -0.2] : t > tBurn ? [-0.8, 0] : [0.4, -0.2], ex: emEx(t > tFam ? 'z뿌듯' : t > tShrink ? 'z울먹' : t > tBurn ? 'z결심' : 'z기본'), pose: P }, moving ? { dy: w.dy, sy: w.sy } : {});
  g += mnFallLeaves(t, 9, 5);
  if (t > tFam) for (let i = 0; i < 6; i++) { const ph = ((t - tFam) * 0.25 + i / 6) % 1; g += `<ellipse cx="${f1(tx - 300 + 120 * i + 40 * Math.sin(ph * 6 + i))}" cy="${f1(150 + ph * 700)}" rx="14" ry="7" transform="rotate(${f1(ph * 360)} ${f1(tx - 300 + 120 * i)} ${f1(150 + ph * 700)})" fill="#7CC596" opacity="${f1(0.8 * (1 - ph))}"/>`; }
  let ui = mnHud(t, MN_C1, { cloud: 0.75 }) + mnTag(t, tSan + 0.1, 560, 340, '산', { size: 40, t1: L10.t1 + 0.3 }) + mnTag(t, tMoro, 1080, 300, '들개 신 모로 · 산을 길러 낸 숲', { size: 30, t1: L10.t1 + 0.4 });
  ui += mnTag(t, tFam + 0.05, tx - 330, 360, '가족', { size: 40 });
  const cz = lerp(1.0, 1.12, emE(t, L12.t0, L12.t1)), cx = lerp(960, 1300, emE(t, L12.t0 - 0.2, tHome + 0.4));
  return { g, over: ui, cam: [cx, 540, cz] }; };

// a13 · a14 · a15 반반 화면 → 두 얼굴 → 칼을 겨눈 두 사람
EM.mnclash = (t, lt, a) => { const s0 = emS0('mnclash'), L13 = emL1('a13'), L14 = emL1('a14'), L15 = emL1('a15');
  const tLive = mnA('a13', ['생존'], 0.3), tExt = mnA('a13', ['멸종'], 0.7), tMercy = mnA('a14', ['자비'], 0.3), tCry = mnA('a14', ['절규', '절교'], 0.75), tBlade = mnA('a15', ['칼을'], 0.85), tDesp = mnA('a15', ['절박'], 0.6);
  if (t < L14.t0 - 0.15) { // a13: 왼쪽 굴뚝이 늘면 오른쪽 나무가 쓰러짐
    let g = mnBg('#F7DEC0') + `<rect x="960" y="-700" width="2000" height="2480" fill="#D2EADB"/>` + `<rect x="-700" y="860" width="1660" height="900" fill="#E4CFAF"/><rect x="960" y="860" width="2000" height="900" fill="#BFDCC8"/>`;
      const nc = 2 + (t > tLive ? 1 : 0) + (t > tExt ? 1 : 0);
      for (let i = 0; i < nc; i++) { const k = i < 2 ? 1 : gfIn(t, i === 2 ? tLive : tExt); g += mnSmoke(t, 160 + i * 200, 560 + 300 * (1 - k), 1.1, 6, i + 5) + `<g transform="translate(${160 + i * 200} 860) scale(1 ${f1(k)})"><rect x="-70" y="-120" width="140" height="120" fill="#C9B08E" ${mnK(4)}/><path d="M-90 -120 L0 -170 L90 -120 Z" fill="#7E6A54" ${mnK(4)}/><rect x="-26" y="-300" width="52" height="150" fill="#A88E72" ${mnK(4)}/><rect x="-34" y="-310" width="68" height="16" fill="#8F7D68" ${mnK(3)}/><rect x="-22" y="-70" width="44" height="70" rx="18" fill="#FF9A48" ${mnK(3)}/></g>`; }
      const nf = 6 - (t > tLive ? 1 : 0) - (t > tExt ? 1 : 0);
      for (let i = 0; i < 6; i++) { const alive = i < nf, fall = alive ? 0 : emE(t, i === 5 ? tLive : tExt, (i === 5 ? tLive : tExt) + 0.7);
        g += fall >= 1 ? `<g filter="url(#mnBw)" opacity=".5">${mnStump(1080 + i * 150, 870, 0.9)}</g>` : mnTree(1080 + i * 150, 870, 400, MN.emer, 0.9 - 0.4 * fall, i + 8, -85 * fall); }
      g += `<path d="M960 -700 V1780" stroke="${MN.ink}" stroke-width="6" opacity=".6"/>`;
      return { g, over: mnHud(t, MN_C1, { cloud: 0.75 }) + mnTag(t, tLive, 480, 300, '한쪽의 생존', { size: 34 }) + mnTag(t, tExt, 1440, 300, '다른 쪽의 멸종', { size: 34 }), cam: [960, 540, 1.0] }; }
  if (t < L15.t0 - 0.15) { // a14: 두 얼굴
    let g = mnBg('#F7DEC0') + `<rect x="960" y="-700" width="2000" height="2480" fill="#D2EADB"/><ellipse cx="480" cy="560" rx="520" ry="420" fill="url(#mnGlowG)" opacity=".6"/>` + mnMist(1440, 560, 520, 300, 0.6) + `<path d="M960 -700 V1780" stroke="${MN.ink}" stroke-width="6" opacity=".6"/>`;
    g += gfActor(o => mnEbo(o), { t, seed: 21, x: 520, y: 1480, s: 1.75, turn: 0.25, look: [0.5, 0], ex: emEx('z결심'), pose: A2.pose({}) });
    g += gfActor(o => mnSan(o), { t, seed: 22, x: 1400, y: 1480, s: 1.75, turn: -0.25, look: [-0.5, 0], ex: emEx('z울먹'), pose: A2.pose({}) });      // 절규 = 눈물(버럭 표정의 둥근 김 · 화 표시는 떠 보여서 뺌)
    return { g, over: mnHud(t, MN_C1, { cloud: 0.75 }) + mnSeal(t, tMercy, 260, 300, '자비', { size: 46 }) + mnSeal(t, tCry, 1660, 300, '절규', { size: 46, rot: 5 }), cam: [960, 540, lerp(1.0, 1.04, prog(t, L14.t0, L14.t1))] }; }
  // a15: 마주 선 두 사람, 짧은 칼날, 땅에 금
  let g = mnBg('#EDE3D2') + `<rect x="-700" y="-700" width="1660" height="2480" fill="#F5DEC2"/><rect x="960" y="-700" width="2000" height="2480" fill="#D7EBDE"/>` + mnHills([[95, 560, 110, 'mnRg3', 0.4, 0]]);
  g += `<ellipse cx="200" cy="700" rx="600" ry="360" fill="url(#mnGlowG)" opacity=".55"/>` + mnPalisade(-400, 420, 880, 150) + mnSmoke(t, 120, 600, 1.1, 6, 4) + mnEmbers(t, -100, 700, 840, 14, 9);
  for (let i = 0; i < 4; i++) g += mnTree(1480 + i * 170, 890, 460 + 90 * hash(i + 2), i % 2 ? MN.emer : '#3E9A74', 0.75, i + 60, 1.2 * Math.sin(t + i));
  g += mnFallLeaves(t, 6, 21, '#6DBA8C', 1100, 2000) + `<rect x="-700" y="880" width="3320" height="900" fill="#D8CBB2"/>`;
  const step = emE(t, L15.t0, tDesp), raise = emE(t, tBlade - 0.4, tBlade + 0.2), ex = lerp(560, 760, step), sx = lerp(1360, 1160, step);
  const BL = { follow: true, svg: `<path d="M16 -9 L90 -7 L110 0 L90 7 L16 9 Z" fill="#C9D1D8" ${mnK(3)}/><path d="M20 0 L100 0" stroke="#9AA4AE" stroke-width="2"/><rect x="8" y="-18" width="9" height="36" rx="3" fill="#5B4636" ${mnK(2)}/>` };      // 짧은 칼 하나(얇게 그리면 두 자루처럼 보였음 — 다른 눈)
  g += gfActor(o => mnEbo(Object.assign({ holdR: BL }, o)), { t, seed: 21, x: ex, y: 880, s: 0.8, turn: 0.45, look: [0.9, 0], ex: emEx('z결심'), pose: A2.pose({ hR: [lerp(290, 330, raise), lerp(390, 300, raise)] }) });
  g += `<g transform="translate(${2 * sx} 0) scale(-1 1)">` + gfActor(o => mnSan(Object.assign({ holdR: BL }, o)), { t, seed: 22, x: sx, y: 880, s: 0.8, turn: 0.45, look: [0.9, 0], ex: emEx('z결심'), pose: A2.pose({ hR: [lerp(290, 330, raise), lerp(390, 300, raise)] }) }) + `</g>`;
  const cr = emE(t, tBlade, tBlade + 0.8); if (cr > 0.01) g += `<path d="M960 880 L${f1(lerp(960, 944, cr))} ${f1(lerp(880, 940, cr))} L${f1(lerp(960, 976, cr))} ${f1(lerp(880, 1010, cr))} L${f1(lerp(960, 950, cr))} ${f1(lerp(880, 1100, cr))}" fill="none" stroke="${MN.ink}" stroke-width="7" stroke-linejoin="round"/><path d="M960 -700 V${f1(lerp(-700, 880, cr))}" stroke="${MN.ink}" stroke-width="4" opacity="${f1(0.5 * cr)}"/>`;
  return { g, over: mnHud(t, MN_C1, { cloud: 0.75 }), cam: [960, lerp(560, 600, emE(t, tBlade - 0.6, L15.t1)), lerp(1.0, 1.3, emE(t, tBlade - 0.8, L15.t1 + 0.6))] }; };
