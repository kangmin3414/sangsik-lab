/* 강철의 연금술사 편 — 장 카드 + 2막(전개 1: 레시피 · 실패 · 펀치 · 빌런) + 3막(전개 2: 도시 · 카페 · 정산).
   지킬 것: 작품 속 인물의 모습 · 차림은 그리지 않는다(빌런은 얼굴 · 차림 없는 그림자 + 이름표). 몸을 잃는 장면은 '상태 카드' UI로만.
   왼쪽 위 머리표: 2~3막은 법칙이 살아 있는 세계라 '절대 법칙 · 등가교환 10 = 10' 그대로. */
const hgDefs2 = () => `<radialGradient id="hgGlowR"><stop offset="0" stop-color="#FF4A4A" stop-opacity=".8"/><stop offset="1" stop-color="#FF4A4A" stop-opacity="0"/></radialGradient>
<radialGradient id="hgLamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE2A8" stop-opacity=".55"/><stop offset="1" stop-color="#FFE2A8" stop-opacity="0"/></radialGradient>
<radialGradient id="hgSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE9B0" stop-opacity=".9"/><stop offset="1" stop-color="#FFB15A" stop-opacity="0"/></radialGradient>
<linearGradient id="hgCity" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C3CFE2"/><stop offset="1" stop-color="#E9EDF3"/></linearGradient>
<linearGradient id="hgCafe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4E4CC"/><stop offset="1" stop-color="#E8D2B2"/></linearGradient>
<linearGradient id="hgCrim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12050A"/><stop offset="1" stop-color="#2C0B13"/></linearGradient>
<filter id="hgShadowF" x="-20%" y="-20%" width="140%" height="140%"><feColorMatrix type="matrix" values="0 0 0 0 .05  0 0 0 0 .02  0 0 0 0 .04  0 0 0 1 0"/></filter>`;
const hgK = clamp, hgOp = k => f1(clamp(k, 0, 1));
// 친구(카페의 상대): 초록 티 + 갈색 머리(우리 그림)
const HG_FHAIR = `<path d="M86 150 Q90 50 200 46 Q310 50 314 150 Q292 100 246 96 Q206 122 156 94 Q106 104 86 150 Z" fill="#6B4A2E" stroke="#141414" stroke-width="7" stroke-linejoin="round"/>`;
const hgFriend = o => hgZ(Object.assign({ vest: '#7CC47A', vshade: 'rgba(0,70,0,0.2)', headFx: HG_FHAIR }, o));
function hgPaperBg() { return `<rect x="-400" y="-300" width="2720" height="1680" fill="#F1E4C6"/><rect x="-400" y="-300" width="2720" height="1680" fill="#F1E4C6" filter="url(#hgPaperF)"/><rect x="60" y="60" width="1800" height="960" rx="10" fill="none" stroke="#8A6A3A" stroke-width="5"/><rect x="80" y="80" width="1760" height="920" rx="6" fill="none" stroke="#8A6A3A" stroke-width="2"/>`; }
// 작은 패널(게임 창): 가운데 원점
const hgWin = (x, y, w, h, k, title, inner, o = {}) => k <= 0.01 ? '' : `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * 1000) / 1000})"${o.qa ? ` data-qa="${o.qa}"` : ''}><rect x="${-w / 2}" y="${-h / 2 + 8}" width="${w}" height="${h}" rx="22" fill="#000" opacity=".25"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="22" fill="${o.bg || '#101A3E'}" stroke="${o.st || '#F2C14E'}" stroke-width="5"/>` +
  (title ? `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="64" rx="22" fill="${o.st || '#F2C14E'}"/><rect x="${-w / 2}" y="${-h / 2 + 40}" width="${w}" height="24" fill="${o.st || '#F2C14E'}"/>` + hgT(0, -h / 2 + 46, title, 34, o.tc || '#1C1405', { w: 800 }) : '') + inner + `</g>`;

/* ---------- 장 카드(종이 + 저울 + LAW #) ---------- */
function hgChapter(t, s0, tag, title, tilt = 0) { const k1 = gfIn(t, s0 + 0.05), k2 = gfIn(t, s0 + 0.3), k3 = gfIn(t, s0 + 0.5);
  let g = hgPaperBg() + `<g transform="translate(960 330) scale(${f1(k1 * 1.5 * 100) / 100})"><circle r="80" fill="url(#hgGlowG)"/>${hgScaleIcon(1.4, '#F7C948', tilt)}</g>`;
  g += `<g transform="translate(960 560) scale(${f1(k2 * 100) / 100})">${hgT(0, 0, tag, 92, '#8A5A12', { serif: 1, w: 900, ls: 10 })}</g><path d="M${f1(960 - 300 * k3)} 610 H${f1(960 + 300 * k3)}" stroke="#8A6A3A" stroke-width="4"/>`;
  g += `<g opacity="${hgOp(k3)}" transform="translate(0 ${f1(20 * (1 - k3))})">${hgT(960, 720, title, 78, '#2A1C0A', { serif: 1, w: 900 })}</g>`;
  return { g, cam: [960, 540, 1 + 0.025 * (t - s0)] }; }
EM.hgch1 = t => hgChapter(t, emS0('hgch1'), 'LAW #1', '등가교환의 함정');
EM.hgch2 = t => hgChapter(t, emS0('hgch2'), 'LAW #2', '조건 없는 증여', -10);
EM.hgch3 = t => hgChapter(t, emS0('hgch3'), 'FINAL', '진리의 정답', 12);

/* ---------- 2막 무대: 밤의 지하 작업실(우리 그림) ---------- */
function hgRoomBg(t, red = 0) { let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="${gfMix('#1E2346', '#3A0E14', red)}"/>`;
  for (let r = 0; r < 9; r++) for (let c = 0; c < 14; c++) { const x = -200 + c * 180 + (r % 2) * 90, y = -60 + r * 100; if (y > 800) continue; g += `<rect x="${x}" y="${y}" width="170" height="90" rx="10" fill="none" stroke="${gfMix('#2C3363', '#561820', red)}" stroke-width="4"/>`; }
  g += `<g ${HGK(6)}><rect x="250" y="150" width="200" height="170" rx="12" fill="#0B0F24"/><circle cx="395" cy="205" r="30" fill="#FFF3C4"/><path d="M350 150 V320 M250 235 H450" stroke-width="6"/></g>`;
  g += `<circle cx="640" cy="180" r="420" fill="url(#hgLamp)" opacity="${f1(0.9 * (1 - red))}"/><path d="M640 -20 V120" stroke="#141414" stroke-width="5"/><path d="M600 120 H680 L660 160 H620 Z" fill="#F7C948" ${HGK(5)}/>`;
  g += `<rect x="-400" y="880" width="2720" height="600" fill="${gfMix('#141834', '#22080C', red)}"/><path d="M-400 880 H2320" stroke="#3A427A" stroke-width="5"/>`;
  return g; }
// 재료 아이콘(연성진으로 날아간다)
const HG_ING = { water: `<path d="M0 -46 Q34 -4 30 16 Q26 44 0 44 Q-26 44 -30 16 Q-34 -4 0 -46 Z" fill="#7FD3FF" ${HGK(5)}/><path d="M-12 10 Q-14 26 0 30" stroke="#fff" stroke-width="5" fill="none"/>`,
  carbon: `<path d="M-34 10 L-22 -26 L10 -34 L34 -8 L26 26 L-10 34 Z" fill="#3A3A40" ${HGK(5)}/><path d="M-14 -12 L4 -18" stroke="#8A8A96" stroke-width="5"/>`,
  amm: `<rect x="-20" y="-20" width="40" height="62" rx="10" fill="#B7F0C0" ${HGK(5)}/><rect x="-10" y="-40" width="20" height="22" rx="4" fill="#E8E8E8" ${HGK(5)}/><path d="M-20 10 H20" stroke="#4CAF68" stroke-width="5"/>` };
function hgFly(t, t0, from, to, icon, s = 1, d = 0.6) { if (t < t0) return ''; const u = clamp((t - t0) / d, 0, 1), e = easeInOut(u), x = lerp(from[0], to[0], e), y = lerp(from[1], to[1], e) - 220 * Math.sin(Math.PI * u);
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s}) rotate(${f1(u < 1 ? 360 * u : 0)})">${icon}</g>`; }
EM.hgrecipe = (t, lt, a) => { const s0 = emS0('hgrecipe'), L1 = emL1('d1'), L2 = emL1('d2'), L3 = emL1('d3');
  const tBel = hgA('d1', ['진심', '믿었'], 0.6), tMom = hgA('d2', ['어머니'], 0.05), tW = hgA('d2', ['물'], 0.3), tC = hgA('d2', ['탄소'], 0.42), tA = hgA('d2', ['암모니아'], 0.55), tWt = hgA('d2', ['무게'], 0.75), tIn = hgA('d2', ['넣었'], 0.92), tPerf = hgA('d3', ['완벽'], 0.6);
  const CX = 780, CY = 870; let g = hgRoomBg(t);
  g += hgCircle(CX, CY, 310, 70, emE(t, s0 + 0.1, s0 + 1.3), 0.2 + 0.5 * emE(t, tIn, tIn + 0.6), t, { col: '#E8ECFF' });
  // 레시피 창
  const rows = [['물', '35 L', tW, 'water'], ['탄소', '20 kg', tC, 'carbon'], ['암모니아', '4 L', tA, 'amm'], ['···', '···', tA + 0.5, null]];
  let inner = ''; rows.forEach((r, i) => { const y = -150 + i * 80, on = t >= r[2]; inner += `<rect x="-240" y="${y - 30}" width="480" height="64" rx="12" fill="${on ? '#1E2C5E' : '#16204A'}"/>` + (r[3] ? `<g transform="translate(-200 ${y + 4}) scale(.55)">${HG_ING[r[3]]}</g>` : '') + hgT(-150, y + 14, r[0], 36, '#fff', { a: 'start' }) + hgT(150, y + 14, r[1], 36, '#FFE6A0', { a: 'end' }) +
    (on ? `<g transform="translate(206 ${y + 2}) scale(${f1(gfIn(t, r[2], 3.6, 0.4) * 100) / 100})"><circle r="20" fill="#2FB36B"/><path d="M-9 0 L-2 8 L10 -8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` : ''); });
  const mk = clamp(emE(t, tW, tWt + 0.2), 0, 1), done = t >= tPerf - 0.05;
  inner += hgT(-240, 200, '재료 일치율', 30, '#C9D3F2', { a: 'start', w: 800 }) + `<g transform="translate(0 230)"><rect x="-240" y="-18" width="480" height="36" rx="18" fill="#0B1230" stroke="#3B4C86" stroke-width="4"/><rect x="-236" y="-14" width="${f1(472 * mk)}" height="28" rx="14" fill="${done ? '#F7C948' : '#7FE07A'}"/></g>` + hgT(240, 200, `${Math.round(100 * mk)}%`, 34, done ? '#F7C948' : '#fff', { a: 'end' });
  g += hgWin(1480, 470, 560, 560, gfIn(t, L1.t0 + 0.2), '인체 연성 레시피', inner);
  if (t >= tPerf - 0.1) g += `<g transform="translate(1480 800)">${gfStamp(t, tPerf, '계산 완벽', { size: 50, col: '#2FB36B', rot: 8 })}</g>`;
  // 되찾고 싶은 것: 엄마
  const mk2 = gfIn(t, tMom - 0.1);
  if (mk2 > 0.01) g += `<g transform="translate(${CX} 330) scale(${f1(mk2 * 100) / 100})"><rect x="-200" y="-74" width="400" height="148" rx="24" fill="#FFF6E8" ${HGK(6)}/><g transform="translate(-130 0) scale(1.6)">${gfIcon('heart', 1, t)}</g>${hgT(40, -12, '되찾고 싶은 것', 30, '#8A6A3A', { w: 800 })}${hgT(40, 44, '엄마', 56, '#C8463A')}</g>`;
  // 재료가 창에서 연성진으로
  const P0 = [1260, 340], spots = [[CX - 120, CY - 30], [CX, CY - 40], [CX + 120, CY - 30]];
  ['water', 'carbon', 'amm'].forEach((k, i) => { const t0 = [tW, tC, tA][i] + 0.05; if (t < t0) return; if (t < t0 + 0.6) g += hgFly(t, t0, [P0[0], P0[1] + i * 80], spots[i], HG_ING[k], 0.9); else g += `<g transform="translate(${spots[i][0]} ${spots[i][1] + 4 * Math.sin(t * 2 + i)})">${HG_ING[k]}</g>`; });
  // 형제(색)
  const bel = dzBump(t, tBel, tBel + 0.15, tBel + 0.3, tBel + 0.5), ZX = 360, BX = 190, ZY = 890;
  g += shadow(BX, ZY + 2, 52, 0.3) + hgBro({ t, seed: 7, x: BX, y: ZY, s: 0.7, turn: 0.4, look: t < tMom ? [0.5, -0.4] : [0.8, 0.2 + 0.5 * bel], ex: emEx(t < tPerf ? 'z결심' : 'z반짝'), pose: t > tPerf ? '만세' : A2.pose({}) });
  g += shadow(ZX, ZY + 2, 66, 0.3) + hgZ({ t, seed: 3, x: ZX, y: ZY, s: 0.9, turn: 0.4, look: t < tMom ? [0.6, -0.3] : [0.8, 0.2 + 0.5 * bel], ex: emEx(t < tIn ? 'z결심' : t < tPerf ? 'z진지' : 'z뿌듯'), pose: A2.pose({ hL: [120, 320], hR: [292, 300] }) });
  const [ax, ay] = gfAbove(ZX, ZY, 0.9, 0, -70), [bx, by] = gfAbove(BX, ZY, 0.7, 0, -70);
  g += gfEmote(t, tBel, ax, ay, 'heart', { hold: 0.9 }) + gfEmote(t, tBel + 0.1, bx, by, 'heart', { hold: 0.8 }) + gfEmote(t, tPerf + 0.1, ax, ay, 'spark', { hold: 0.8 });
  const k = emE(t, s0, L3.t1);
  return { g, over: hgHud(t, 1), cam: [lerp(940, 990, k), lerp(540, 555, k), lerp(1.0, 1.05, k)] }; };

/* d4~d6: 대실패 — 연성진이 붉게, 오류 창, 상태 카드, 계산 불가의 영혼 */
function hgBodyIcon(miss) { // 정면 몸 아이콘. miss: 'legL'(인물의 왼쪽 = 보는 사람의 오른쪽) | 'all'
  const on = '#F2F4FA', off = 'none', dash = 'stroke-dasharray="10 9"', part = (d, k) => `<path d="${d}" fill="none" stroke="${(miss === 'all' || miss === k) ? '#8A8FA3' : '#141414'}" stroke-width="12" stroke-linecap="round" ${(miss === 'all' || miss === k) ? dash : ''}/>`;
  return `<circle cx="0" cy="-118" r="40" fill="${miss === 'all' ? off : on}" stroke="${miss === 'all' ? '#8A8FA3' : '#141414'}" stroke-width="10" ${miss === 'all' ? dash : ''}/>` + part('M0 -76 V40', 'body') + part('M0 -50 L-58 0', 'armR') + part('M0 -50 L58 0', 'armL') + part('M0 40 L-40 120', 'legR') + part('M0 40 L40 120', 'legL'); }
function hgStatus(x, y, k, name, miss, label, t, tX) { if (k <= 0.01) return ''; const x2 = t >= tX ? gfIn(t, tX, 3.4, 0.4) : 0;
  return `<g transform="translate(${x} ${y}) scale(${f1(k * 100) / 100})"><rect x="-190" y="-230" width="380" height="460" rx="26" fill="#1A1020" stroke="#FF6A6A" stroke-width="5"/><rect x="-190" y="-230" width="380" height="68" rx="26" fill="#FF6A6A"/><rect x="-190" y="-186" width="380" height="24" fill="#FF6A6A"/>${hgT(0, -182, name, 38, '#2A0808', { w: 900 })}` +
    `<g transform="translate(0 40)">${hgBodyIcon(miss)}</g>` + (x2 > 0.01 ? `<g transform="translate(0 190) scale(${f1(x2 * 100) / 100})"><rect x="-170" y="-34" width="340" height="62" rx="14" fill="#3A0A0A"/>${hgT(0, 10, label, 36, '#FF8A8A')}</g>` : '') + `</g>`; }
EM.hgfail = (t, lt, a) => { const s0 = emS0('hgfail'), L4 = emL1('d4'), L5 = emL1('d5'), L6 = emL1('d6');
  const tRes = hgA('d4', ['결과'], 0.1), tBad = L4.t1 + 0.05,      /* 실패는 말이 끝난 뒤에(큰 소리가 낱말을 덮지 않게) */ tLeg = hgA('d5', ['다리'], 0.25), tBody = hgA('d5', ['육체', '전부'], 0.6), tSoul = hgA('d6', ['영혼'], 0.15), tCost = hgA('d6', ['재료비', '재료'], 0.45), tNot = hgA('d6', ['아니었', '아니'], 0.8);
  const red = emE(t, tBad - 0.05, tBad + 0.25), CX = 780, CY = 870; let g = hgRoomBg(t, red);
  const charge = emE(t, L4.t0, tBad);
  g += hgCircle(CX, CY, 310, 70, 1, red > 0.5 ? 0.9 : 0.3 + 0.7 * charge, t, red > 0.5 ? { col: '#FF4A4A', glowId: 'hgGlowR', spark: '#FFB0B0' } : { col: '#E8ECFF' });
  // 재료 일치율 창 → 오류 창
  const tWarn = hgA('d4', ['끔찍'], 0.55);
  if (t < tBad) g += t < tWarn ? hgWin(1480, 470, 560, 300, 1, '인체 연성 레시피', hgT(0, 40, '재료 일치율 100%', 52, '#F7C948') + hgT(0, 100, '연성 시작…', 32, '#C9D3F2', { w: 800 }))
    : hgWin(1480, 470, 560, 300, 1, '인체 연성 레시피', hgT(0, 40, '⚠ 반응 불안정', 52, '#FF6A6A', { op: Math.sin(t * 28) > 0 ? 1 : 0.55 }) + hgT(0, 100, '계산 밖의 무언가…', 32, '#FFB0B0', { w: 800 }), { bg: '#2A0608', st: '#FF4A4A' });
  else { const ek = gfIn(t, tBad, 3.2, 0.4) * (1 - emE(t, tLeg - 0.5, tLeg - 0.2)), sh = gfShake(t, tBad, 14, 0.5);
    g += `<g transform="translate(${f1(sh[0])} ${f1(sh[1])})">` + hgWin(1480, 470, 600, 320, ek, 'FATAL ERROR', `<g transform="translate(0 -10)"><circle cx="0" cy="-20" r="44" fill="#FF4A4A"/>${hgT(0, -2, '!', 64, '#fff')}</g>` + hgT(0, 100, '영혼은 계산 불가', 50, '#FF8A8A'), { bg: '#2A0608', st: '#FF4A4A', tc: '#fff' }) + `</g>`; }
  // 형제: 실패의 순간 뒤로 튕김
  const kb = emE(t, tBad, tBad + 0.3), ZY = 890, ZX = 420 - 60 * kb, BX = 255 - 50 * kb, dim = 0.55 * dzBump(t, tLeg - 0.35, tLeg - 0.1, L5.t1 + 0.2, L5.t1 + 0.6);
  g += shadow(BX, ZY + 2, 52, 0.3) + hgBro({ t, seed: 7, x: BX, y: ZY, s: 0.7, turn: 0.4, rot: -8 * kb, look: [0.8, 0.1], ex: emEx(t < tBad ? 'z결심' : 'z충격'), pose: t > tBad ? '허우적' : A2.pose({}) });
  g += shadow(ZX, ZY + 2, 66, 0.3) + hgZ({ t, seed: 3, x: ZX, y: ZY, s: 0.9, turn: 0.4, rot: -6 * kb, look: [0.8, 0.1], ex: emEx(t < tBad ? 'z결심' : 'z충격'), pose: t > tBad ? '허우적' : A2.pose({ hL: [120, 320], hR: [292, 300] }) });
  // 빛이 붉게 바뀐 순간의 노이즈 띠
  let gl = ''; const gu = t - tBad; if (gu > 0 && gu < 0.7) for (let i = 0; i < 7; i++) { const y = (hash(i * 3.1 + Math.floor(gu * 20)) * 1080), h = 10 + 40 * hash(i * 7.7 + Math.floor(gu * 20)); gl += `<rect x="-200" y="${f1(y)}" width="2400" height="${f1(h)}" fill="${i % 2 ? '#FF3B3B' : '#7FE0FF'}" opacity=".35" transform="translate(${f1((hash(i + Math.floor(gu * 24)) - 0.5) * 80)} 0)"/>`; }
  // 상태 카드(d5)
  let cards = '';
  if (t >= tLeg - 0.35 && t < L6.t0 + 0.4) { const out = 1 - emE(t, L6.t0, L6.t0 + 0.35);
    cards += `<rect x="-400" y="-300" width="2720" height="1680" fill="#000" opacity="${hgOp(dim)}"/>` + hgStatus(700, 470, gfIn(t, tLeg - 0.3) * out, '에드', 'legL', '왼쪽 다리 −1', t, tLeg + 0.15) + hgStatus(1220, 470, gfIn(t, tBody - 0.3) * out, '알폰스', 'all', '육체 전부 −1', t, tBody + 0.2); }
  // 영혼(d6): 연성진 위로 떠오르는 빛, 가격표가 붙으려다 튕김
  if (t >= tSoul - 0.2) { const sk = gfIn(t, tSoul - 0.2), y = CY - 260 - 30 * emE(t, tSoul - 0.2, tSoul + 1) + 8 * Math.sin(t * 3);
    g += `<g transform="translate(${CX} ${f1(y)}) scale(${f1(sk * 100) / 100})"><circle r="150" fill="url(#hgGlowB)"/><path d="M0 60 C-90 0 -80 -80 -30 -84 C-6 -86 0 -60 0 -50 C0 -60 6 -86 30 -84 C80 -80 90 0 0 60 Z" fill="#EAF8FF" stroke="#7FD3FF" stroke-width="6"/>${hgT(0, 130, '영혼 · 생명', 38, '#EAF8FF', { st: '#141414', sw: 8 })}</g>`;
    const tg = emE(t, tCost - 0.1, tCost + 0.35), bounce = t > tCost + 0.35 ? hgWob(t, tCost + 0.35, 18, 2.6, 3) : 0, tx = lerp(1500, CX + 170, tg) + bounce * 2, ty = lerp(260, y - 40, tg);
    if (t >= tCost - 0.15) g += `<g transform="translate(${f1(tx)} ${f1(ty)}) rotate(${f1(-12 + bounce)})"><path d="M-110 -44 H90 L130 0 L90 44 H-110 Z" fill="#FFF1C4" ${HGK(6)}/><circle cx="96" cy="0" r="10" fill="none" stroke="#141414" stroke-width="5"/>${hgT(-14, 14, '재료비 ₩???', 36, '#5A3A12')}</g>`;
    if (t >= tNot - 0.12) g += `<g transform="translate(${CX + 260} ${f1(y - 150)})">${gfStamp(t, tNot, '계산 불가', { size: 50, rot: -8 })}</g>`; }
  const sh = gfShake(t, tBad, 22, 0.5), zin = emE(t, L6.t0, L6.t0 + 0.8);
  return { g, over: cards + gl + (red > 0.01 ? `<rect width="1920" height="1080" fill="#FF2A2A" opacity="${f1(0.18 * dzBump(t, tBad - 0.05, tBad, tBad + 0.15, tBad + 0.6))}"/>` : '') + hgHud(t, 1, { tb: tBad }), cam: [lerp(960, CX - 110, zin) + sh[0], lerp(540, 610, zin) + sh[1], lerp(1, 1.08, zin)] }; };

/* d7~d8: 작가의 첫 번째 펀치(용수철 장갑 상자) → 물건이면 완벽, 관계면 괴물 */
function hgMonsterFace(x, y, k, t) { if (k <= 0.01) return ''; const blink = (Math.sin(t * 2.3) > 0.97) ? 0.2 : 1;
  return `<g transform="translate(${x} ${y}) scale(${f1(k * 100) / 100})"><ellipse cx="-40" cy="0" rx="24" ry="${f1(30 * blink)}" fill="#FFF36A" ${HGK(5)}/><ellipse cx="40" cy="0" rx="24" ry="${f1(30 * blink)}" fill="#FFF36A" ${HGK(5)}/><circle cx="-36" cy="6" r="10" fill="#141414"/><circle cx="44" cy="6" r="10" fill="#141414"/><path d="M-74 -40 L-18 -18 M74 -40 L18 -18" stroke="#141414" stroke-width="10" stroke-linecap="round"/></g>`; }
EM.hgpunch = (t, lt, a) => { const s0 = emS0('hgpunch'), L7 = emL1('d7'), L8 = emL1('d8');
  const tAuth = hgA('d7', ['작가'], 0.1), tP = hgA('d7', ['펀치'], 0.75), tHit = L7.t1 + 0.08, tThing = hgA('d8', ['물건'], 0.45), tPerf = hgA('d8', ['완벽한'], 0.55), tHum = hgA('d8', ['인간과', '인간'], 0.68), tMon = hgA('d8', ['괴물'], 0.9);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#F6EFE2"/>` + Array.from({ length: 14 }, (_, i) => `<path d="M${-300 + i * 180} -300 L${-300 + i * 180 + 600} 1400" stroke="#EDE2CD" stroke-width="40"/>`).join('') + `<path d="M-400 880 H2320" stroke="#141414" stroke-width="5"/><rect x="-400" y="880" width="2720" height="500" fill="#E6D8BE"/>`;
  const split = emE(t, L8.t0 - 0.2, L8.t0 + 0.3);
  // 상자 → 용수철 장갑
  if (split < 1) { const bx = 960, by = 880, op = 1 - split, sp = clamp((t - tP) / 0.18, 0, 1), ext = t < tP ? 0 : easeOutBack(sp) * 300 + 20 * hgWob(t, tP + 0.18, 1, 3, 3);
    let spr = ''; const n = 9; for (let i = 0; i <= n; i++) { const y = by - 200 - (ext * i / n); spr += `${i ? 'L' : 'M'}${bx + (i % 2 ? -26 : 26)} ${f1(y)} `; }
    g += `<g opacity="${hgOp(op)}">${t >= tP ? `<path d="${spr}" fill="none" stroke="#8C93A6" stroke-width="9" stroke-linejoin="round"/><g transform="translate(${bx} ${f1(by - 230 - ext)}) scale(${f1(1 + 0.25 * dzBump(t, tHit - 0.05, tHit, tHit + 0.1, tHit + 0.4))})"><path d="M-80 -60 Q-90 -130 -10 -130 Q80 -130 84 -60 Q90 10 40 30 H-50 Q-90 20 -80 -60 Z" fill="#E5484D" ${HGK(7)}/><path d="M-80 -40 Q-130 -60 -112 -10 Q-100 20 -70 10" fill="#E5484D" ${HGK(7)}/><rect x="-56" y="28" width="100" height="40" rx="8" fill="#fff" ${HGK(6)}/></g>` : ''}` +
      `<rect x="${bx - 150}" y="${by - 200}" width="300" height="200" rx="16" fill="#F7C948" ${HGK(7)}/><g transform="rotate(${f1(-118 * clamp(sp * 3, 0, 1))} ${bx - 150} ${by - 200})"><rect x="${bx - 150}" y="${by - 222}" width="300" height="24" rx="6" fill="#E8B52E" ${HGK(6)}/></g>${hgT(bx, by - 120, '첫 번째', 40, '#5A3A12')}${hgT(bx, by - 62, '펀치', 56, '#C8463A')}</g>`;
    if (t >= tHit) g += gfStarBurst(t, tHit, 960, 300, { n: 12, d: 0.6, cols: ['#E5484D', '#F7C948', '#fff'] }) + `<g transform="translate(1300 280) rotate(-10) scale(${f1(gfIn(t, tHit, 3.6, 0.4) * (1 - split) * 100) / 100})">${hgT(0, 0, 'POW!', 110, '#F7C948', { st: '#141414', sw: 14 })}</g>`;
    g += `<g opacity="${hgOp(1 - split)}">${gfChipAt(t, tAuth - 0.05, 560, 300, '작가 · 아라카와 히로무', { size: 40, icon: 'book', bg: '#fff' })}</g>`; }
  // d8: 둘로 나뉜 화면
  if (split > 0) { g += `<g opacity="${hgOp(split)}"><path d="M960 120 V880" stroke="#141414" stroke-width="6" stroke-dasharray="20 16"/>`;
    g += gfChipAt(t, L8.t0, 480, 200, '물건 거래', { size: 44, bg: '#E6F2FF' }) + gfChipAt(t, L8.t0 + 0.1, 1440, 200, '인간 · 관계', { size: 44, bg: '#FFE6EC' });
    const box = (lb) => `<g transform="translate(0 -6)"><rect x="-44" y="-74" width="88" height="74" rx="10" fill="#D7A86E" ${HGK(5)}/><path d="M-44 -48 H44" stroke="#8A5A2A" stroke-width="5"/>${hgT(0, -16, lb, 30, '#3A2410')}</g>`;
    g += hgScale(480, 860, 0.95, { tilt: hgWob(t, tThing, 4, 2, 3), L: t > tThing - 0.2 ? box('10') : '', R: t > tThing ? box('10') : '', eq: emE(t, tPerf - 0.2, tPerf), glow: 0.3 });
    if (t >= tPerf - 0.1) g += `<g transform="translate(480 330)">${gfStamp(t, tPerf, '완벽 ✓', { size: 46, col: '#2FB36B', rot: -6 })}</g>`;
    const mon = emE(t, tMon - 0.2, tMon + 0.25), hrt = (c) => `<g transform="translate(0 -40) scale(1.5)">${gfIcon('heart', 1, t)}</g>`;
    g += (mon > 0 ? `<circle cx="1440" cy="560" r="${f1(330 * mon)}" fill="#3A0A14" opacity="${f1(0.25 * mon)}"/>` : '') + hgScale(1440, 860, 0.95, { tilt: hgWob(t, tHum + 0.3, 8, 2, 2) + 6 * Math.sin(t * 9) * mon, L: t > tHum ? hrt() : '', R: t > tHum + 0.15 ? hrt() : '', trap: mon, snap: clamp((t - tMon - 0.25) / 0.15, 0, 1) * 0.8 });
    g += hgMonsterFace(1440, 860 - 330 * 0.95, mon, t);
    if (t >= tMon + 0.2) g += `<g transform="translate(1700 330)">${gfStamp(t, tMon + 0.3, '괴물', { size: 64, rot: 8 })}</g>`;
    g += `</g>`; }
  const sh = gfShake(t, tHit, 26, 0.4), kk = emE(t, s0, L7.t1);
  return { g, over: hgHud(t, 1), cam: split < 1 ? [960 + sh[0], lerp(560, 520, kk) + sh[1], lerp(1.05, 1.12, kk)] : [960, 540, 1] }; };

/* d9~d13: 최악의 빌런 — 그림자 + 이름표, 저울에 무엇을 올렸나, 위반? 아니다, 끝까지 계산 */
function hgShadowMan(x, y, s, t, o = {}) { // 얼굴 · 차림 없는 그림자(작품 인물의 모습이 아님)
  let g = `<g filter="url(#hgShadowF)">${char({ t, seed: o.seed || 2, x, y, s, ex: emEx('z무표정'), look: [0, 0], pose: A2.pose({ hL: [130, 340], hR: [270, 340] }), vest: '#222', goggles: 'none', patch: false })}</g>`;
  if (o.glint) { const gl = 0.5 + 0.5 * Math.sin(t * 5 + (o.seed || 0)); g += `<g opacity="${f1(gl)}"><rect x="${f1(x - 52 * s)}" y="${f1(y - 400 * s)}" width="${f1(40 * s)}" height="${f1(14 * s)}" rx="5" fill="#fff"/><rect x="${f1(x + 12 * s)}" y="${f1(y - 400 * s)}" width="${f1(40 * s)}" height="${f1(14 * s)}" rx="5" fill="#fff"/></g>`; }
  return g; }
const hgRedStone = (s, t) => `<g transform="scale(${s})"><circle r="90" fill="url(#hgGlowR)"/><path d="M0 -60 L52 -20 L34 46 L-34 46 L-52 -20 Z" fill="#E0283A" ${HGK(6)}/><path d="M0 -60 L0 46 M-52 -20 L52 -20" stroke="#8A0A18" stroke-width="4"/><path d="M-18 -34 L-6 -44" stroke="#FFB0B8" stroke-width="6" stroke-linecap="round"/></g>`;
const hgFlame = (s, c = '#FFB0B8') => `<g transform="scale(${s})"><path d="M0 -30 C14 -12 18 0 12 14 C8 24 -8 24 -12 14 C-18 0 -10 -10 0 -30 Z" fill="${c}" stroke="#141414" stroke-width="3"/></g>`;
EM.hgvillain = (t, lt, a) => { const s0 = emS0('hgvillain'), L9 = emL1('d9'), L10 = emL1('d10'), L11 = emL1('d11'), L12 = emL1('d12'), L13 = emL1('d13');
  const tTk = hgA('d10', ['쇼우', '터커'], 0.85), tKeep = hgA('d10', ['자격'], 0.2), tMix = hgA('d10', ['합성'], 0.6), tFa = hgA('d11', ['아버지'], 0.9), tSoul = hgA('d11', ['영혼'], 0.4), tStone = hgA('d11', ['현자의'], 0.62), tNot = hgA('d12', ['아닙니다', '아닙'], 0.85), tCalc = hgA('d13', ['계산해'], 0.8), tCon = hgA('d13', ['양심'], 0.62), tRes = hgA('d13', ['결과물', '결과'], 0.92);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="url(#hgCrim)"/><rect x="-400" y="880" width="2720" height="600" fill="#0E0306"/><path d="M-400 880 H2320" stroke="#4A1420" stroke-width="5"/>`;
  const frame = (x, k, title, reveal, inner, scl) => k <= 0.01 ? '' : `<g transform="translate(${x} 400) scale(${f1(k * 100) / 100})"><rect x="-300" y="-280" width="600" height="560" rx="24" fill="#2A0E16" stroke="#A8384A" stroke-width="6"/><rect x="-270" y="-250" width="540" height="350" rx="16" fill="#7A3040"/><circle cx="0" cy="-90" r="200" fill="#B4505F" opacity=".45"/>` +
    `<g clip-path="url(#hgVclip)">${reveal < 0.5 ? hgT(0, -20, '?', 200, '#C4606F') : inner}</g><rect x="-270" y="125" width="540" height="125" rx="16" fill="#120408"/>${reveal > 0.5 ? hgT(0, 205, title, 46, '#FFD6DC') + (scl || '') : hgT(0, 205, '최악의 빌런', 40, '#C4606F')}</g>`;
  g += `<clipPath id="hgVclip"><rect x="-270" y="-250" width="540" height="350" rx="16"/></clipPath>`;
  const top = 1 - emE(t, L12.t0 - 0.2, L12.t0 + 0.3) * 0.0;
  // 1: 쇼우 터커 — 자격(문서) vs 가족(하트)
  const r1 = emE(t, tTk - 0.6, tTk - 0.3), mixK = emE(t, tMix, tMix + 0.4);
  const inner1 = `<g transform="translate(0 0)">${hgShadowMan(0, 160, 0.6, t, { glint: 1, seed: 4 })}</g>`;
  const sc1 = `<g transform="translate(0 270)">${hgT(0, 0, '', 1, '#fff')}</g>`;
  g += frame(560, gfIn(t, L9.t0 + 0.1), '쇼우 터커', r1, inner1, sc1);
  // 2: 아버지 — 한 나라의 영혼 → 붉은 돌
  const r2 = emE(t, tFa - 0.6, tFa - 0.3);
  const inner2 = `<g>${hgShadowMan(-60, 160, 0.6, t, { seed: 6 })}<g transform="translate(150 -40)">${hgRedStone(0.9 + 0.4 * emE(t, tStone, tStone + 0.5), t)}</g></g>`;
  g += frame(1360, gfIn(t, L9.t0 + 0.25), '호문쿨루스들의 아버지', r2, inner2, '');
  // 아래쪽 저울 두 개: 무엇을 무엇과 바꿨나(프레임 아래 띠)
  if (t >= tKeep - 0.2 && t < L12.t0 + 0.2) { const k = gfIn(t, tKeep - 0.2) * (1 - emE(t, L12.t0 - 0.2, L12.t0 + 0.2)), tl = -16 * mixK;
    const hearts = `<g transform="translate(0 -30)">${[-26, 26].map(dx => `<g transform="translate(${dx} 0) scale(1.1)" opacity="${f1(1 - 0.6 * mixK)}">${gfIcon('heart', 1, t)}</g>`).join('')}</g>`, cert = `<g transform="translate(0 -40)"><rect x="-40" y="-30" width="80" height="60" rx="6" fill="#FFF6E8" ${HGK(4)}/><path d="M-26 -12 H26 M-26 4 H16" stroke="#8A6A3A" stroke-width="4"/><circle cx="24" cy="18" r="10" fill="#E5484D"/></g>`;
    g += `<g opacity="${hgOp(k)}">${hgScale(560, 870, 0.42, { tilt: -tl, L: hearts, R: cert })}${hgT(560 - 92, 900, '가족', 28, '#FFD6DC', { w: 800 })}${hgT(560 + 92, 900, '자격', 28, '#FFD6DC', { w: 800 })}</g>`; }
  if (t >= tSoul - 0.2 && t < L12.t0 + 0.2) { const k = gfIn(t, tSoul - 0.2) * (1 - emE(t, L12.t0 - 0.2, L12.t0 + 0.2)), flow = emE(t, tSoul, tStone + 0.4);
    let fl = ''; for (let i = 0; i < 24; i++) { const u = clamp(flow * 1.4 - i / 40, 0, 1); if (u >= 1) continue; const p0 = hgPan(1360, 870, 0.42, 0, -1), p1 = hgPan(1360, 870, 0.42, 0, 1), x = lerp(p0[0] + (hash(i) - 0.5) * 60, p1[0], u), y = lerp(p0[1] - 30 - hash(i * 3) * 30, p1[1] - 30, u) - 70 * Math.sin(Math.PI * u); fl += `<g transform="translate(${f1(x)} ${f1(y)})">${hgFlame(0.6)}</g>`; }
    g += `<g opacity="${hgOp(k)}">${hgScale(1360, 870, 0.42, { tilt: 10 * flow, R: `<g transform="translate(0 -40)">${hgRedStone(0.45, t)}</g>` })}${fl}${hgT(1360 - 92, 900, '한 나라', 28, '#FFD6DC', { w: 800 })}${hgT(1360 + 92, 900, '현자의 돌', 28, '#FFD6DC', { w: 800 })}</g>`; }
  // d12: 규칙 위반? → 아니다
  if (t >= L12.t0 - 0.1 && t < L13.t0 + 0.3) { const k = gfIn(t, L12.t0 - 0.1) * (1 - emE(t, L13.t0, L13.t0 + 0.3));
    g += hgWin(960, 790, 640, 150, k, '', hgT(-60, 18, '등가교환을 어겼다?', 44, '#fff') + (t >= tNot - 0.1 ? `<g transform="translate(220 0)">${gfStamp(t, tNot, '아니다', { size: 52, rot: -8 })}</g>` : ''), { bg: '#2A0608', st: '#FF6A6A' }); }
  // d13: 끝까지 계산한 계산기
  if (t >= L13.t0 - 0.1) { const k = gfIn(t, L13.t0 - 0.1), done = t >= tRes - 0.1, flick = done ? (Math.sin(t * 20) > 0 ? 1 : 0.7) : 1;
    const inner = `<rect x="-300" y="-96" width="600" height="96" rx="12" fill="${done ? '#3A0608' : '#0E1E0E'}"/>` + hgT(0, -32, done ? '계산 완료' : '더 큰 것 = 대가(사람) × N', done ? 54 : 40, done ? '#FF4A4A' : '#9CFF9C', { op: flick }) +
      [0, 1, 2].map(i => `<rect x="${-270 + i * 140}" y="18" width="120" height="50" rx="12" fill="#2A2F45" ${HGK(4)}/>`).join('') + gfChipAt(t, tCon - 0.1, 200, 43, '양심', { size: 34, bg: '#fff' }) + (t >= tCon + 0.15 ? `<path data-qa="cover" d="M130 43 H270" stroke="#E5484D" stroke-width="10" stroke-linecap="round"/>` : '');
    g += hgWin(960, 800, 680, 250, k, '등가교환 계산기', `<g transform="translate(0 26)">${inner}</g>`, { bg: '#121522', st: '#9AA3B8' }); }
  const red = t >= tRes ? dzBump(t, tRes, tRes + 0.1, tRes + 0.3, tRes + 0.8) : 0, k = emE(t, s0, L13.t1);
  return { g, over: (red > 0.01 ? `<rect width="1920" height="1080" fill="#FF2A2A" opacity="${f1(0.2 * red)}"/>` : '') + hgHud(t, 1), cam: [960, lerp(530, 560, k), lerp(1.0, 1.05, k)] }; };

/* ---------- 3막: 오늘의 도시 ---------- */
function hgCityBg(t) { let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="url(#hgCity)"/>`;
  [[-300, 420, 180, '#A9B6CC'], [-80, 360, 220, '#B4C0D4'], [180, 470, 160, '#A9B6CC'], [380, 300, 200, '#B4C0D4'], [620, 420, 170, '#A9B6CC'], [1380, 330, 210, '#B4C0D4'], [1620, 440, 180, '#A9B6CC'], [1840, 360, 220, '#B4C0D4'], [2060, 470, 170, '#A9B6CC']].forEach(([x, y, w, c], i) => {
    g += `<rect x="${x}" y="${y}" width="${w}" height="${880 - y}" fill="${c}" ${HGK(5)}/>`; for (let r = 0; r < 8; r++) for (let q = 0; q < 3; q++) { const wy = y + 30 + r * 60; if (wy > 840) continue; g += `<rect x="${x + 22 + q * (w - 44) / 3}" y="${wy}" width="${(w - 44) / 3 - 14}" height="30" rx="4" fill="#E8F0FA" opacity=".8"/>`; } });
  g += `<rect x="-400" y="880" width="2720" height="600" fill="#9AA3B2"/><path d="M-400 880 H2320" stroke="#141414" stroke-width="6"/><path d="M-400 960 H2320" stroke="#B9C0CC" stroke-width="10" stroke-dasharray="60 40"/>`;
  return g; }
EM.hgcity = (t, lt, a) => { const s0 = emS0('hgcity'), L1 = emL1('r1'), L2 = emL1('r2'), tNot = hgA('r1', ['남', '일'], 0.6), tNow = hgA('r2', ['현실'], 0.4), tHuge = hgA('r2', ['거대한', '거대'], 0.6), tWorld = hgA('r2', ['세계'], 0.85);
  let g = hgCityBg(t);
  const rise = emE(t, tHuge - 0.3, tHuge + 0.6); if (rise > 0) g += `<circle cx="1300" cy="${f1(lerp(900, 520, rise))}" r="420" fill="url(#hgSun)" opacity="${f1(rise)}"/>` + `<g opacity="${f1(rise)}">${hgScale(1300, lerp(1500, 820, rise), 1.35, { tilt: 3 * Math.sin(t * 1.4), glow: 0.4 })}</g>`;
  // 지나가는 사람들(머리 위에 작은 저울)
  for (let i = 0; i < 9; i++) { const dir = i % 2 ? 1 : -1, sp = 70 + 30 * hash(i * 3), x = ((i * 260 + dir * (t - s0) * sp) % 2400 + 2400) % 2400 - 240, y = 900 + (i % 3) * 14, col = ['#E8835A', '#5AA0E8', '#9B7FE0', '#5AC48A', '#E8C25A'][i % 5], step = Math.sin((t - s0) * 7 + i) * 0.8;
    const sk = gfIn(t, tNow + i * 0.06); g += `<g data-qa="set">${emMini(x, y, 0.95, { col, leg: step, arm: 0 })}<g transform="translate(${f1(x)} ${f1(y - 128)}) scale(${f1(sk * 0.5 * 100) / 100})">${hgScaleIcon(1, '#F7C948', 8 * Math.sin(t * 3 + i))}</g></g>`; }
  const ZX = 520, ZY = 900, look = t < tNot ? [0, 0] : t < tHuge ? [0.1, 0] : [0.7, -0.6];
  g += shadow(ZX, ZY + 2, 72, 0.3) + hgZ({ t, seed: 5, x: ZX, y: ZY, s: 1.0, turn: 0.1, look, ex: emEx(t < tNot ? 'z기본' : t < tHuge ? 'z당황' : 'z멍'), pose: A2.pose({}) });
  const [ax, ay] = gfAbove(ZX, ZY, 1, 0, -70); g += gfEmote(t, tNot + 0.1, ax, ay, 'sweat', { hold: 1 });
  g += gfChipAt(t, tWorld - 0.1, 1240, 230, '현실 = 거대한 등가교환의 세계', { size: 44, bg: '#FFF3C4' });
  const k = emE(t, s0, L2.t1);
  return { g, over: hgHud(t, 1), cam: [lerp(900, 980, k), lerp(560, 520, k), lerp(1.08, 1.0, k)] }; };

/* r3~r7: 카페 — 호의 전에 돌아가는 머릿속 계산기 */
function hgCafeBg(t, o = {}) { let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="url(#hgCafe)"/>`;
  g += `<g ${HGK(6)}><rect x="1260" y="140" width="520" height="340" rx="12" fill="#CFE6F5"/><path d="M1520 140 V480 M1260 310 H1780" stroke-width="6"/></g><rect x="1290" y="380" width="160" height="70" rx="6" fill="#B8D4E6" opacity=".7"/>`;
  g += `<g ${HGK(5)}><rect x="40" y="170" width="420" height="18" rx="6" fill="#B98B5A"/>${[0, 1, 2, 3].map(i => `<path d="M${70 + i * 100} 170 V124 Q${70 + i * 100} 106 ${96 + i * 100} 106 H${116 + i * 100} V170" fill="${['#E8835A', '#5AA0E8', '#F7C948', '#7CC47A'][i]}"/>`).join('')}</g>`;
  g += `<rect x="-400" y="880" width="2720" height="600" fill="#C9A77E"/><path d="M-400 880 H2320" stroke="#141414" stroke-width="6"/>`;
  return g; }
const hgTable = () => `<g ${HGK(7)}><rect x="760" y="650" width="400" height="34" rx="12" fill="#8A5A3A"/><rect x="944" y="684" width="32" height="196" fill="#6B4430"/><rect x="890" y="866" width="140" height="18" rx="8" fill="#6B4430"/></g>`;
const hgCup = (x, y, s = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})" ${HGK(5)}><path d="M-30 -60 H30 L24 0 H-24 Z" fill="#fff"/><rect x="-32" y="-74" width="64" height="16" rx="6" fill="#6B4430"/><path d="M-30 -36 H30" stroke="#C8A27A" stroke-width="10"/></g>`;
function hgCalcHead(x, y, k, t) { if (k <= 0.01) return ''; const sp = t * 200; return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * 100) / 100})"><rect x="-80" y="-96" width="160" height="192" rx="18" fill="#2A2F45" ${HGK(6)}/><rect x="-62" y="-80" width="124" height="44" rx="6" fill="#9CFF9C"/>${hgT(54, -46, String(Math.floor(t * 7) % 10) + '0', 32, '#0E3A0E', { a: 'end' })}` +
  [0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${-58 + c * 42}" y="${-20 + r * 36}" width="32" height="26" rx="6" fill="${(Math.floor(t * 6) + r * 3 + c) % 7 === 0 ? '#F7C948' : '#5A6385'}"/>`).join('')).join('') +
  `<g transform="translate(90 -80) rotate(${f1(sp)})"><circle r="20" fill="#8C93A6" ${HGK(4)}/><circle r="7" fill="#2A2F45"/></g></g>`; }
EM.hgcafe = (t, lt, a) => { const s0 = emS0('hgcafe'), L3 = emL1('r3'), L4 = emL1('r4'), L5 = emL1('r5'), L6 = emL1('r6'), L7 = emL1('r7');
  const tFav = hgA('r3', ['호의'], 0.25), tCalc = hgA('r3', ['계산기'], 0.7), tCare = hgA('r4', ['챙겨'], 0.25), tBack = hgA('r4', ['돌려'], 0.8), tLove = hgA('r5', ['좋아하면', '좋아'], 0.5), tLoss = hgA('r5', ['손해'], 0.75), tHelp = hgA('r6', ['도움'], 0.6), tRat = hgA('r7', ['합리적'], 0.3), tNo = hgA('r7', ['손해', '손에'], 0.5), tSmart = hgA('r7', ['똑똑한', '똑똑'], 0.7);
  let g = hgCafeBg(t) + hgTable();
  // 컵: 제로가 손으로 밀어 친구 쪽으로(호의)
  const push = emE(t, tFav, tFav + 0.6), cupX = lerp(860, 1040, push);
  g += hgCup(cupX, 650, 0.9) + hgCup(1100, 650, 0.9);
  const ZX = 640, FX = 1280, ZY = 900;
  const zh = push > 0 && push < 1 ? [lerp(300, 380, Math.sin(Math.PI * push)), 300] : [282, 330];
  g += shadow(FX, ZY + 2, 70, 0.3) + hgFriend({ t, seed: 9, x: FX, y: ZY, s: 0.98, turn: -0.4, look: t < tHelp ? [-0.8, 0] : [-0.8, 0.3], ex: emEx(t < tHelp ? 'z빵긋' : t < tRat ? 'z당황' : 'z민망'), pose: A2.pose({ hL: [118, 330], hR: [282, 330] }) });
  g += shadow(ZX, ZY + 2, 70, 0.3) + hgZ({ t, seed: 3, x: ZX, y: ZY, s: 0.98, turn: 0.4, look: [0.8, 0], ex: emEx(t < tCalc ? 'z빵긋' : t < tRat ? 'z진지' : 'z뿌듯'), pose: A2.pose({ hL: [118, 330], hR: zh, reach: { R: 1.3 } }) });
  // 머릿속 계산기(머리 위)
  const ck = gfIn(t, tCalc - 0.1) * (1 - emE(t, L7.t0 - 0.2, L7.t0 + 0.2) * 0);
  g += hgCalcHead(ZX - 200, 330, ck * 0.85, t);
  // 생각 풍선 셋(r4 · r5 · r6 — 제로 목소리)
  const bub = (t0, t1, inner) => emThink(t, t0, 1010, 250, 640, 210, inner, { t1, from: [ZX + 60, 470] });
  g += bub(L4.t0 - 0.1, L5.t0 - 0.15, `<g transform="translate(-230 0)"><circle r="30" fill="#FFD84A" ${HGK(5)}/>${hgT(0, 12, '₩', 32, '#8A5A00')}</g>${hgT(-190, 14, '₩5,000', 44, '#141414', { a: 'start' })}<path d="M30 0 H90 M76 -14 L90 0 L76 14" stroke="#141414" stroke-width="7" fill="none" stroke-linecap="round"/>${hgT(220, 14, t > tBack - 0.1 ? '₩5,000?' : '…', 44, '#C8463A')}`);
  g += bub(L5.t0 - 0.1, L6.t0 - 0.15, `${hgT(-230, -30, '내 마음', 30, '#555', { a: 'start', w: 800 })}${hgT(60, -30, '상대 마음', 30, '#555', { a: 'start', w: 800 })}${[0, 1, 2, 3, 4, 5, 6].map(i => `<g transform="translate(${-220 + i * 34} 30) scale(.55)">${gfIcon('heart', 1, t)}</g>`).join('')}${[0, 1, 2, 3, 4].map(i => `<g transform="translate(${70 + i * 34} 30) scale(.55)" opacity=".85">${gfIcon('heart', 1, t)}</g>`).join('')}` +
    (t > tLoss - 0.1 ? `<g transform="translate(280 30) scale(${f1(gfIn(t, tLoss - 0.1, 3.4, 0.4) * 100) / 100})">${hgT(0, 12, '−2', 50, '#E5484D')}</g>` : ''));
  // r6: 친구를 훑는 스캔 틀 + 도움 지수
  if (t >= L6.t0 - 0.1 && t < L7.t0 + 0.4) { const k = gfIn(t, L6.t0 - 0.1) * (1 - emE(t, L7.t0, L7.t0 + 0.4)), sy = 380 + 480 * ((t * 1.4) % 1);
    g += `<g opacity="${hgOp(k)}">` + [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, s2]) => `<path d="M${FX + sx * 170} ${640 + s2 * 260 - s2 * 50} V${640 + s2 * 260} H${FX + sx * 170 - sx * 50}" fill="none" stroke="#2B6FE5" stroke-width="9" stroke-linecap="round"/>`).join('') + `<path d="M${FX - 160} ${f1(sy)} H${FX + 160}" stroke="#2B6FE5" stroke-width="5" opacity=".7"/>` +
      `<g transform="translate(${FX} 330)"><rect x="-170" y="-36" width="340" height="72" rx="16" fill="#fff" ${HGK(5)}/>${hgT(-150, 12, '도움 지수', 32, '#2B6FE5', { a: 'start', w: 800 })}${hgT(150, 12, t > tHelp ? '??%' : '…', 40, '#141414', { a: 'end' })}</g></g>`; }
  // r7: 똑똑함 체크 목록
  if (t >= tRat - 0.2) { const it = [['합리적', tRat], ['손해 0', tNo], ['똑똑함', tSmart]]; let inner = ''; it.forEach(([lb, t0], i) => { const y = -60 + i * 64; inner += hgT(-150, y + 14, lb, 38, '#fff', { a: 'start' }) + (t >= t0 ? `<g transform="translate(140 ${y}) scale(${f1(gfIn(t, t0, 3.6, 0.4) * 100) / 100})"><circle r="22" fill="#2FB36B"/><path d="M-10 0 L-2 9 L12 -9" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` : ''); });
    g += hgWin(960, 300, 420, 260, gfIn(t, tRat - 0.2), '', `<g transform="translate(0 10)">${inner}</g>`, { st: '#2FB36B' }); }
  const zk = emE(t, L4.t0 - 0.2, L4.t0 + 0.4) * (1 - emE(t, L6.t0 - 0.3, L6.t0 + 0.2)), fk = emE(t, L6.t0 - 0.2, L6.t0 + 0.3) * (1 - emE(t, L7.t0, L7.t0 + 0.4));
  return { g, over: hgHud(t, 1), cam: [lerp(lerp(960, 860, zk), 1160, fk), lerp(540, 500, Math.max(zk, fk)), lerp(1, 1.12, Math.max(zk, fk))] }; };

/* r8~r11: 관계 정산서 — 10 : 8이면 깨지고, 10 : 10이면 연결이 끝난다 */
function hgCoins(n, col = '#FFD84A') { let g = ''; for (let i = 0; i < Math.min(n, 10); i++) g += `<ellipse cx="0" cy="${-8 - i * 9}" rx="30" ry="10" fill="${col}" ${HGK(3)}/>`; return `<g transform="translate(0 -4)">${g}</g>` + hgT(0, 66, String(n), 40, '#141414', { st: '#fff', sw: 7 }); }
EM.hgsettle = (t, lt, a) => { const s0 = emS0('hgsettle'), L8 = emL1('r8'), L9 = emL1('r9'), L10 = emL1('r10'), L11 = emL1('r11');
  const tScale = hgA('r8', ['저울', '저후'], 0.45), tOdd = hgA('r8', ['기묘한', '기묘'], 0.8), tGive = hgA('r9', ['10을', '십을', '줬는데'], 0.2), tEight = hgA('r9', ['8', '팔밖에', '밖에'], 0.45), tUnfair = hgA('r9', ['억울'], 0.7), tBreak = hgA('r9', ['깨집니다', '깨집'], 0.9);
  const tRev = hgA('r10', ['반대로'], 0.05), tG2 = hgA('r10', ['줬는데'], 0.18), tPay = hgA('r10', ['갚아'], 0.38), tClear = hgA('r10', ['청산'], 0.6), tEnd = hgA('r10', ['끝나'], 0.92), tDeal = hgA('r11', ['거래만', '거래'], 0.55), tRel = hgA('r11', ['관계는', '관계'], 0.75);
  let g = hgCafeBg(t) + hgTable() + hgCup(860, 650, 0.9) + hgCup(1100, 650, 0.9);
  const ZX = 640, FX = 1280, ZY = 900, SX = 960, SYb = 650, SS = 0.5, rev = t >= tRev - 0.05;
  // 저울 UI(투명하게 떠 있는 화면 표시: 탁자 위 공중이 아니라 앞쪽 UI 층)
  const sk = gfIn(t, tScale - 0.1);
  const Lc = !rev ? (t >= tGive ? 10 : 0) : (t >= tPay ? 10 : 0), Rc = !rev ? (t >= tEight ? 8 : 0) : (t >= tG2 ? 10 : 0);
  const tilt = !rev ? (t >= tEight ? -10 + hgWob(t, tEight, 4, 2, 3) : t >= tGive ? -16 : 0) : (Lc && Rc ? hgWob(t, tPay, 6, 2.2, 3) : Rc ? 16 : 0);
  // 연결선(두 사람 가슴 사이). r9 끝에 끊어지고, r10에서 다시 이어졌다가 청산 뒤 사라진다
  const broken = !rev && t >= tBreak, faded = rev && t >= tEnd ? emE(t, tEnd, tEnd + 0.6) : 0;
  if (!broken && faded < 1) { const op = rev ? 1 - faded : 1; g += `<path d="M${ZX + 40} 640 Q${SX} ${600 + 14 * Math.sin(t * 3)} ${FX - 40} 640" fill="none" stroke="#FF7EB6" stroke-width="8" stroke-dasharray="${rev && t >= tClear ? '14 14' : '0'}" opacity="${f1(op)}"/>`; }
  if (broken && t < tRev) { const u = emE(t, tBreak, tBreak + 0.4); g += `<path d="M${ZX + 40} 640 Q${ZX + 180} ${f1(620 + 120 * u)} ${f1(SX - 30 - 40 * u)} ${f1(660 + 160 * u)}" fill="none" stroke="#FF7EB6" stroke-width="8"/><path d="M${FX - 40} 640 Q${FX - 180} ${f1(620 + 120 * u)} ${f1(SX + 30 + 40 * u)} ${f1(660 + 160 * u)}" fill="none" stroke="#FF7EB6" stroke-width="8"/>` + gfStarBurst(t, tBreak, SX, 620, { n: 8, d: 0.4, cols: ['#FF7EB6', '#fff'] }); }
  // 사람
  const fOp = rev ? 1 - 0.85 * faded : 1;
  g += `<g opacity="${f1(fOp)}">` + shadow(FX, ZY + 2, 70, 0.3) + hgFriend({ t, seed: 9, x: FX, y: ZY, s: 0.98, turn: -0.4, look: [-0.8, 0], ex: emEx(!rev ? (t < tUnfair ? 'z기본' : 'z삐짐') : (t < tClear ? 'z빵긋' : 'z무표정')), pose: A2.pose({}) }) + `</g>`;
  if (faded > 0.3) g += `<g opacity="${f1(faded)}" transform="translate(${FX + 210} 600)">${hgT(0, 0, '연결 해제됨', 34, '#8A8FA3', { w: 800 })}</g>`;
  g += shadow(ZX, ZY + 2, 70, 0.3) + hgZ({ t, seed: 3, x: ZX, y: ZY, s: 0.98, turn: 0.4, look: [0.8, 0], ex: emEx(!rev ? (t < tUnfair ? 'z진지' : 'z버럭') : (t < tEnd ? 'z뿌듯' : t < L11.t0 ? 'z멍' : 'z울먹')), pose: A2.pose({}) });
  const [ax, ay] = gfAbove(ZX, ZY, 0.98, 0, -70); g += gfEmote(t, tUnfair, ax, ay, 'vein', { hold: 0.9 }) + gfEmote(t, tOdd, ax, ay, 'q', { hold: 0.7 });
  // UI 층: 저울 + 정산서
  let ui = '';
  if (sk > 0.01) { ui += `<g transform="translate(${SX} ${SYb}) scale(${f1(sk * 100) / 100}) translate(${-SX} ${-SYb})" opacity=".96">${hgScale(SX, SYb, SS, { tilt, L: Lc ? hgCoins(Lc) : '', R: Rc ? hgCoins(Rc, '#9FE3FF') : '' })}</g>`; }
  const rk = gfIn(t, tScale + 0.1);
  if (rk > 0.01) { const rows = !rev ? [['호의 지급', t >= tGive ? '+10' : '…'], ['돌려받음', t >= tEight ? '+8' : '…'], ['차액', t >= tUnfair ? '−2 억울' : '…']] : [['호의 받음', t >= tG2 ? '+10' : '…'], ['갚음', t >= tPay ? '−10' : '…'], ['잔여 빚', t >= tClear ? '0' : '…']];
    let inner = ''; rows.forEach(([a1, b1], i) => { const y = -40 + i * 58; inner += hgT(-200, y + 12, a1, 34, '#1C2236', { a: 'start' }) + hgT(200, y + 12, b1, 36, b1.includes('억울') ? '#E5484D' : '#1C2236', { a: 'end' }) + `<path d="M-200 ${y + 30} H200" stroke="#C3C9D6" stroke-width="3" stroke-dasharray="6 6"/>`; });
    ui += hgWin(960, 260, 480, 280, rk, '관계 정산서', `<g transform="translate(0 30)">${inner}</g>`, { bg: '#FFFFFF', st: '#9AA3B8', tc: '#fff' });
    if (rev && t >= tClear) ui += `<g transform="translate(1350 200)">${gfStamp(t, tClear, '정산 완료', { size: 44, col: '#2FB36B', rot: 8 })}</g>`;
    if (rev && t >= tEnd - 0.1) ui += `<g transform="translate(1350 300)">${gfStamp(t, tEnd, '관계 종료', { size: 44, rot: -6 })}</g>`; }
  // 되감기 표시
  if (t >= tRev - 0.15 && t < tRev + 0.5) { const k = dzBump(t, tRev - 0.15, tRev, tRev + 0.2, tRev + 0.5); ui += `<rect width="1920" height="1080" fill="#fff" opacity="${f1(0.5 * k)}"/><g transform="translate(960 540) rotate(${f1(-360 * emE(t, tRev - 0.15, tRev + 0.5))})" opacity="${f1(k)}"><path d="M-70 0 A70 70 0 1 1 0 70" fill="none" stroke="#2B6FE5" stroke-width="16" stroke-linecap="round"/><path d="M-96 -6 L-70 30 L-40 -6 Z" fill="#2B6FE5"/></g>`; }
  // r11: 거래 ✓ / 관계 ✗
  if (t >= tDeal - 0.1) ui += gfChipAt(t, tDeal, 430, 470, '거래 ✓', { size: 44, bg: '#E6FFEE' });
  if (t >= tRel - 0.1) ui += gfChipAt(t, tRel, 1530, 470, '관계 ✗', { size: 44, bg: '#FFE6EC' });
  const k11 = emE(t, L11.t0 - 0.2, L11.t1);
  return { g, over: ui + hgHud(t, 1), cam: [lerp(960, 900, k11), lerp(530, 560, k11), lerp(1, 1.08, k11)] }; };
