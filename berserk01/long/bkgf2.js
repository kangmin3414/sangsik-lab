/* 베르세르크 편 — 2막(인과율 · 그리피스의 선택 · 현실의 벽) + 3막(발버둥 치는 자 · 시지프스 · 부조리 · 반항).
   지킬 것(훅과 같음): 작품 인물의 모습(그리피스 · 페무토의 날개 · 해골 기사 · 고드 핸드 다섯)은 그리지 않는다. 그리피스는 얼굴 없는 흰 그림자, 해골 기사는 이름표와 말풍선만.
   일식은 흰 해를 가리는 검은 원(자연 현상)만, 날개 · 변신 장면 오마주 없음. 물건은 손이 옮긴다. */
const BK_HK = 0.72, bkHudS = s => `<g transform="translate(48 36) scale(${BK_HK}) translate(-48 -36)">${s}</g>`;
const bkHudAll = t => bkHudS(bkHud(t, bkRows(), 1));
const bkNie = emC({ vest: '#4A4A58', tee: false, stache: true });      // 니체(콧수염 스틱맨, 드릴 편과 같은 모습)
function bkGear(x, y, r, n, ang, o = {}) { const ri = r * 0.82; let d = ''; for (let i = 0; i < n; i++) { const a0 = ang + i * 2 * Math.PI / n, w = Math.PI / n * 0.55;
    [[a0 - w, ri], [a0 - w * 0.6, r], [a0 + w * 0.6, r], [a0 + w, ri], [a0 + Math.PI / n, ri]].forEach(([a, rr], j) => { d += `${i || j ? 'L' : 'M'}${f1(x + Math.cos(a) * rr)} ${f1(y + Math.sin(a) * rr)} `; }); }
  return `<path d="${d}Z" fill="${o.fill || '#202028'}" stroke="${o.st || '#5A5A66'}" stroke-width="${o.w || 6}" stroke-linejoin="round"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 0.3)}" fill="${o.hub || '#121218'}" stroke="${o.st || '#5A5A66'}" stroke-width="${o.w || 6}"/>`; }
// 장 카드(소울라이크 문법: 검은 바탕, 가는 가로선, 명조)
function bkChapter(t, s0, num, title) { const u = t - s0, l1 = gfIn(t, s0 + 0.15), l2 = gfIn(t, s0 + 0.45), sp = clamp(u / 0.6, 0, 1);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#07070A"/><rect x="-400" y="-300" width="2720" height="1680" fill="url(#bkHatch)"/>`;
  g += `<path d="M${f1(960 - 700 * sp)} 400 H${f1(960 + 700 * sp)} M${f1(960 - 700 * sp)} 700 H${f1(960 + 700 * sp)}" stroke="#8C8C98" stroke-opacity=".5" stroke-width="2"/>`;
  g += `<g transform="translate(960 300) scale(${f1(clamp(l1, 0, 1.2) * 0.9 * 100) / 100})">${bkMark(0, 0, 1, t, 0.7)}</g>`;
  g += `<g opacity="${f1(clamp(l1, 0, 1))}">${bkT(960, 500, num, 44, '#B8B8C4', { serif: 1, w: 700, ls: 12 })}</g><g transform="translate(960 620) scale(${f1(l2 * 100) / 100})">${bkT(0, 0, title, 96, '#F4F0E6', { serif: 1, w: 900, ls: 6 })}</g>`;
  return { g, over: bkRain(t, 0.3), cam: [960, 540, 1 + 0.02 * u] }; }
EM.bkch1 = (t) => bkChapter(t, emS0('bkch1'), '제 1 장', '인과율');
EM.bkch2 = (t) => bkChapter(t, emS0('bkch2'), '제 2 장', '부조리와 반항');
// 시스템 알림창(차가운 금색 / 붉은색)
const bkSys = (x, y, w, k, lines, o = {}) => hgWin(x, y, w, 70 + 56 * lines.length, k, o.title || 'SYSTEM', lines.map((s, i) => bkT(-w / 2 + 36, -((70 + 56 * lines.length) / 2) + 108 + i * 56, s[0], 34, s[1] || '#E8E2D0', { a: 'start', w: 700 })).join(''), { bg: '#0A0A0C', st: o.st || '#8A7A3A', tc: '#0A0A0C' });
// 말판의 말(작은 사람)
const bkPiece = (x, y, s, col = '#C9C9D2', o = {}) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><ellipse cy="6" rx="40" ry="12" fill="#000" opacity=".4"/><path d="M-30 0 Q-34 -50 0 -54 Q34 -50 30 0 Z" fill="${col}" ${BKK(5)}/><circle cy="-78" r="28" fill="${col}" ${BKK(5)}/>${o.crown ? `<path d="M-24 -104 L-24 -128 L-10 -114 L0 -132 L10 -114 L24 -128 L24 -104 Z" fill="#F2C14E" ${BKK(4)}/>` : ''}${o.mark ? `<g transform="translate(0 -30)">${bkMark(0, 0, 0.5, o.t || 0, 0.5)}</g>` : ''}</g>`;

/* ---------- d1~d3: 인과율 — 톱니 · 붉은 실 · 말판 · 신의 손 · 시나리오 ---------- */
EM.bkcause = (t, lt, a) => { const s0 = emS0('bkcause'), L1 = emL1('d1'), L2 = emL1('d2'), L3 = emL1('d3');
  const tRule = bkA('d1', ['절대'], 0.7), tOne = bkA('d1', ['하나의', '하나'], 0.5), tLaw = bkA('d2', ['인과율', '인과'], 0.4);
  const tTrag = bkA('d3', ['비극'], 0.1), tBet = bkA('d3', ['배신'], 0.2), tKing = bkA('d3', ['왕이'], 0.35), tSac = bkA('d3', ['제물이', '제물', '재물'], 0.48), tHand = bkA('d3', ['신의', '손에'], 0.66), tScen = bkA('d3', ['시나리오'], 0.8);
  let g = bkNightBg(t, { storm: 1 });
  // 뒤의 큰 톱니(천천히 맞물려 돈다)
  const gk = emE(t, s0, s0 + 1.2);
  g += `<g opacity="${f1(0.85 * gk)}">${bkGear(560, 260, 260, 14, t * 0.25)}${bkGear(980, 160, 180, 10, -t * 0.36 + 0.2)}${bkGear(1360, 290, 230, 12, t * 0.28 + 0.1)}</g>`;
  // 말판
  const bk = gfIn(t, L1.t0 + 0.2, 2.6, 0.6);
  if (bk > 0.01) { let b = `<path d="M260 900 L520 620 H1400 L1660 900 Z" fill="#1E1E26" stroke="#8C8C98" stroke-width="5"/>`;
    for (let i = 1; i < 6; i++) { const yy = 620 + i * 56, xl = lerp(520, 260, i * 56 / 280), xr = lerp(1400, 1660, i * 56 / 280); b += `<path d="M${f1(xl)} ${yy} H${f1(xr)}" stroke="#3A3A44" stroke-width="3"/>`; }
    for (let i = 1; i < 8; i++) { const xt = lerp(520, 1400, i / 8), xb = lerp(260, 1660, i / 8); b += `<path d="M${f1(xt)} 620 L${f1(xb)} 900" stroke="#3A3A44" stroke-width="3"/>`; }
    g += `<g opacity="${f1(clamp(bk, 0, 1))}">${b}</g>`; }
  // 말들과 붉은 실(위의 톱니에 매달림)
  const pieces = [[640, 760, 0], [860, 700, 1], [1080, 780, 2], [1280, 700, 3], [1480, 800, 4]];
  const pick = emE(t, tHand - 0.1, tHand + 0.5), move = emE(t, tHand + 0.5, tHand + 1.3), drop = emE(t, tHand + 1.3, tHand + 1.6);
  pieces.forEach(([px, py, i]) => { const pk = gfIn(t, L1.t0 + 0.5 + i * 0.12); if (pk < 0.01) return; let x = px, y = py;
    if (i === 2) { x = lerp(px, 1180, move); y = py - 120 * pick * (1 - drop) - 40 * Math.sin(Math.PI * move); }
    const king = i === 1 && t >= tKing, sac = i === 3 && t >= tSac;
    g += `<path d="M${f1(x)} ${f1(y - 120)} Q${f1(x + 20 * Math.sin(t + i))} ${f1(y - 380)} ${f1([560, 980, 980, 1360, 1360][i])} ${[480, 330, 330, 500, 500][i]}" stroke="${BK_RED}" stroke-width="3" fill="none" opacity="${f1(0.75 * emE(t, tTrag - 0.4, tTrag + 0.4))}"/>`;
    g += `<g transform="scale(${f1(pk * 100) / 100})" transform-origin="${f1(x)} ${f1(y)}">${bkPiece(x, y, 1, king ? '#F2E2B0' : sac ? '#E8C8CC' : '#C9C9D2', { crown: king, mark: sac, t })}</g>`; });
  if (t >= tKing) g += gfChipAt(t, tKing, 860, 540, '왕', { size: 36, bg: '#F2E2B0' });
  if (t >= tSac) g += gfChipAt(t, tSac, 1280, 540, '제물', { size: 36, bg: '#F2C8CC' });
  // 신의 손: 말 하나를 집어 옮긴다(손바닥이 아래로, 손가락이 말을 감싼다)
  if (t >= tHand - 0.6 && t < tScen + 0.8) { const hy = lerp(-500, 520, emE(t, tHand - 0.6, tHand)) - 120 * pick * (1 - drop) - 40 * Math.sin(Math.PI * move) - 700 * emE(t, tHand + 1.7, tHand + 2.4), hx = lerp(1080, 1180, move);
    g += bkGodHand(hx, hy - 30, 0.42, t); }
  // 시스템 창 · 시나리오 두루마리
  let ui = '';
  ui += bkSys(1440, 330, 520, gfIn(t, tRule - 0.2) * gfOut(t, L2.t0 + 0.1), [['절대 규칙: 1개', '#F2C14E']], { title: 'SYSTEM' });
  ui += bkBanner(t, tLaw - 0.1, L2.t1 + 0.4, '인과율 因果律', { y: 470, fs: 84 });
  if (t >= tTrag - 0.1) ui += gfChipAt(t, tTrag, 400, 470, '비극', { size: 34, bg: '#E8E6DE' });
  if (t >= tBet - 0.1) ui += gfChipAt(t, tBet, 400, 540, '배신', { size: 34, bg: '#E8E6DE' });
  const sk = gfIn(t, tScen - 0.2) ; if (sk > 0.01) { const un = emE(t, tScen - 0.1, tScen + 0.7);
    ui += `<g transform="translate(1500 300) scale(${f1(sk * 100) / 100})"><rect x="-170" y="-40" width="340" height="${f1(40 + 300 * un)}" fill="#E8E2D0" ${BKK(5)}/>${[0, 1, 2, 3].map(i => un > (i + 1) / 5 ? `<path d="M-130 ${30 + i * 64} H${90 - 30 * (i % 2)}" stroke="#5A5A66" stroke-width="8" stroke-linecap="round"/>` : '').join('')}<rect x="-190" y="-60" width="380" height="40" rx="18" fill="#8A6A3A" ${BKK(5)}/>${bkT(0, -90, '시나리오', 40, '#E8E2D0', { serif: 1, w: 800 })}</g>`; }
  const k = emE(t, s0, L3.t1);
  return { g, over: bkRain(t, 0.4) + ui + bkHudAll(t), cam: [960, lerp(540, 520, k), lerp(1.0, 1.04, k)] }; };

/* ---------- d4~d7: 일식 · 갈라지는 길 · 흰 그림자가 무릎 꿇고 관리자 권한을 얻는다 ---------- */
EM.bkeclipse = (t, lt, a) => { const s0 = emS0('bkeclipse'), L4 = emL1('d4'), L5 = emL1('d5'), L6 = emL1('d6'), L7 = emL1('d7');
  const tEcl = bkA('d4', ['일식', '일십', '1,'], 0.3), tSplit = bkA('d4', ['갈립니다', '갈립'], 0.88), tGenius = bkA('d5', ['천재적인', '천재'], 0.05), tGriff = bkA('d5', ['그리피스는', '그리피스'], 0.3), tSys = bkA('d5', ['시스템'], 0.6), tKneel = bkA('d5', ['무릎을', '무릎'], 0.85);
  const tDream = bkA('d6', ['꿈을', '꿈'], 0.05), tComr = bkA('d6', ['동료를', '동료'], 0.2), tSac = bkA('d6', ['제물로', '제물', '재물'], 0.3), tGive = bkA('d6', ['포기한', '포기'], 0.55), tRuler = bkA('d6', ['지배자'], 0.7), tFem = bkA('d6', ['페무토', '페모토'], 0.85);
  const tComp = bkA('d7', ['타협해서', '타협'], 0.45), tRoute = bkA('d7', ['루트를', '루트'], 0.85);
  const red = emE(t, tEcl - 0.2, tEcl + 1.2);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#0C0A0E"/><rect x="-400" y="-300" width="2720" height="1680" fill="${BK_RED}" opacity="${f1(0.10 * red)}"/><rect x="-400" y="-300" width="2720" height="1680" fill="url(#bkHatch)"/>`;
  // 일식: 흰 해 위로 검은 원이 지나간다
  const SX = 960, SY = 190, cov = emE(t, L4.t0 - 0.2, tEcl + 0.3);
  g += `<circle cx="${SX}" cy="${SY}" r="${f1(110 + 30 * red)}" fill="none" stroke="${BK_RED}" stroke-width="${f1(10 * red)}" opacity="${f1(0.6 * red)}"/><circle cx="${SX}" cy="${SY}" r="96" fill="#E8E8E0"/><circle cx="${f1(lerp(SX - 230, SX, cov))}" cy="${SY}" r="98" fill="#050507"/>`;
  // 땅 + 갈라지는 길(왼쪽: 가츠 / 오른쪽: 그리피스)
  g += `<path d="M-400 760 Q400 700 960 720 Q1500 700 2320 760 V1400 H-400 Z" fill="#141418"/><path d="M-400 760 Q400 700 960 720 Q1500 700 2320 760" stroke="#8C8C98" stroke-width="4" fill="none"/>`;
  const sp = emE(t, tSplit - 0.3, tSplit + 0.5);
  g += `<path d="M880 1100 L1040 1100 L${f1(lerp(1000, 1300, sp))} 730 L${f1(lerp(960, 1220, sp))} 730 Z" fill="#2A2A33" stroke="#8C8C98" stroke-width="4"/><path d="M880 1100 L1040 1100 L${f1(lerp(960, 700, sp))} 730 L${f1(lerp(920, 620, sp))} 730 Z" fill="#2A2A33" stroke="#8C8C98" stroke-width="4"/>`;
  // 왼쪽 길 끝: 제로(가츠 역할) · 오른쪽 길 끝: 흰 그림자(그리피스)
  const ZX = 560, ZY = 740, GX = 1360, GY = 740;
  if (sp > 0.05) { g += `<g opacity="${f1(sp)}">` + shadow(ZX, ZY + 2, 40, 0.4) + bkZ({ t, seed: 3, x: ZX, y: ZY, s: 0.55, glow: 0.6, look: [0.6, -0.2], ex: emEx('z진지'), pose: A2.pose({}) }) + (t < tGive - 0.3 ? gfChipAt(t, tSplit, ZX, ZY - 370, '가츠', { size: 30, bg: '#E8E6DE' }) : '') + `</g>`; }
  const kneel = emE(t, tKneel - 0.2, tKneel + 0.3), dark = emE(t, tGive - 0.1, tGive + 0.7), rise = emE(t, tRuler - 0.2, tRuler + 0.8);
  if (t >= tGriff - 0.3) { const gy = GY - 160 * rise; g += `<g opacity="${f1(gfIn(t, tGriff - 0.3, 2.6, 0.6) > 0 ? 1 : 0)}">` + shadow(GX, GY + 2, 40, 0.4 * (1 - rise)) + `<g transform="translate(${GX} ${f1(gy)}) rotate(${f1(-14 * kneel * (1 - rise))}) scale(1 ${f1(1 - 0.42 * kneel * (1 - rise))}) translate(${-GX} ${f1(-gy)})">${bkShade(GX, gy, 0.55, dark > 0.5 ? '#0A0A0C' : '#F2F2EC')}</g>`;
    if (dark > 0.01 && dark < 0.99) g += `<g opacity="${f1(Math.sin(Math.PI * dark))}">${bkShade(GX, gy, 0.55, '#0A0A0C', 1)}</g>`;
    if (rise > 0.3) g += `<path d="M${GX - 32} ${f1(gy - 300)} L${GX - 32} ${f1(gy - 330)} L${GX - 14} ${f1(gy - 314)} L${GX} ${f1(gy - 338)} L${GX + 14} ${f1(gy - 314)} L${GX + 32} ${f1(gy - 330)} L${GX + 32} ${f1(gy - 300)} Z" fill="#F2C14E" ${BKK(4)} opacity="${f1(rise)}"/>`;
    g += `</g>`; g += gfChipAt(t, tGriff, GX, GY - 380 - 160 * rise, t < tFem ? '천재적인 리더 · 그리피스' : '고드 핸드 · 페무토', { size: 30, bg: t < tFem ? '#E8E6DE' : '#F2C14E' }); }
  // 거대한 톱니(인과율 시스템) — 그림자 앞에
  if (t >= tSys - 0.3) g += `<g opacity="${f1(clamp(gfIn(t, tSys - 0.3), 0, 1))}">${bkGear(1700, 470, 200, 12, t * 0.3, { st: '#8A7A3A' })}${bkT(1700, 720, '인과율 시스템', 32, '#F2C14E', { w: 800 })}</g>`;
  // 동료들(작은 그림자 다섯) → 제물로 톱니에 빨려 든다
  if (t >= tComr - 0.3) for (let i = 0; i < 5; i++) { const u = emE(t, tSac + i * 0.1, tSac + 0.8 + i * 0.1), cx = 1180 + i * 60, cy = 760;
    const x = lerp(cx, 1700, u), y = lerp(cy, 470, u) - 80 * Math.sin(Math.PI * u); if (u < 0.98) g += `<g opacity="${f1(clamp(gfIn(t, tComr - 0.3 + i * 0.06), 0, 1) * (1 - u))}">${bkShade(x, y, 0.22, u > 0.05 ? '#E8C8CC' : '#D8D8DE')}</g>`; }
  // 승리 루트(d7): 금빛 길이 오른쪽 위 깃발로
  let ui = '';
  if (t >= tRoute - 0.6) { const u = emE(t, tRoute - 0.6, tRoute + 0.4); let d = ''; for (let j = 0; j <= 20; j++) { const v = j / 20 * u, x = lerp(GX, 1760, v), y = lerp(GY - 300, 140, v) - 60 * Math.sin(Math.PI * v); d += `${j ? 'L' : 'M'}${f1(x)} ${f1(y)} `; }
    g += `<path d="${d}" stroke="#F2C14E" stroke-width="12" stroke-dasharray="24 14" fill="none"/>`; if (u > 0.95) g += `<g transform="translate(1760 140)"><path d="M0 0 V-90" stroke="#E8E2D0" stroke-width="6"/><path d="M0 -90 L60 -72 L0 -54 Z" fill="#F2C14E"/></g>` + gfChipAt(t, tRoute + 0.35, 1640, 300, '가장 확실한 승리 루트', { size: 30, bg: '#F2E2B0' }); }
  if (t >= tComp) ui += gfChipAt(t, tComp, 1360, 300, '타협', { size: 40, bg: '#F2C8CC' });
  ui += bkSys(900, 760, 640, gfIn(t, tGive - 0.2) * gfOut(t, L7.t0 + 0.1), [['그리피스 → 인간성 포기', '#FF8A90'], ['관리자 권한 획득', '#F2C14E']]);
  const k = emE(t, s0, L7.t1);
  return { g, over: ui + bkHudAll(t), cam: [lerp(960, 1000, k), lerp(540, 520, k), lerp(1.0, 1.04, k)] }; };

/* ---------- r1~r4: 현실 — 톱니 안을 걷는 군중 · 세 개의 벽 · 두 가지 선택 ---------- */
EM.bkcrowd = (t, lt, a) => { const s0 = emS0('bkcrowd'), L1 = emL1('r1'), L2 = emL1('r2'), L3 = emL1('r3'), L4 = emL1('r4');
  const tWall = bkA('r1', ['벽을', '벽'], 0.55), tB1 = bkA('r2', ['태어난', '환경'], 0.1), tB2 = bkA('r2', ['자본의', '격차'], 0.5), tB3 = bkA('r2', ['구조적', '불공정'], 0.85), tTwo = bkA('r3', ['두'], 0.7);
  const tSit = bkA('r4', ['주저앉아', '주저'], 0.3), tPart = bkA('r4', ['부품으로', '부품'], 0.85), tShave = bkA('r4', ['깎아내면서', '깎아'], 0.7);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#1A1A20"/><rect x="-400" y="-300" width="2720" height="1680" fill="url(#bkHatch)"/>`;
  g += [[-200, 260, 220], [140, 180, 330], [420, 300, 200], [1380, 220, 300], [1700, 280, 240], [2000, 200, 330]].map(([x, w, h]) => `<rect x="${x}" y="${880 - h - 200}" width="${w}" height="${h + 200}" fill="#24242C" stroke="#4A4A55" stroke-width="4"/>`).join('');
  g += `<g opacity=".9">${bkGear(960, 420, 420, 18, t * 0.18, { fill: '#202028', st: '#4A4A55', w: 8 })}</g>`;
  g += `<rect x="-400" y="880" width="2720" height="520" fill="#15151A"/><path d="M-400 880 H2320" stroke="#8C8C98" stroke-width="5"/>`;
  // 정장 군중: 같은 걸음으로 제자리를 걷는다(컨베이어)
  const fall = emE(t, tSit - 0.2, tSit + 0.4), up = emE(t, tPart - 0.6, tPart + 0.6);
  for (let i = 0; i < 7; i++) { const x = 300 + i * 200 + ((t * 60) % 200) - 100, sit = i === 2 ? fall : 0, climb = i === 5 ? up : 0; if (t >= L3.t1 && (i === 2 || i === 5)) continue;
    g += shadow(x, 882, 40, 0.35) + `<g filter="url(#hgGray)">${emZ({ t, seed: 20 + i, x, y: 880, s: 0.5, vest: '#3A3A44', suit: true, tee: false, ex: emEx('z무표정'), look: [0.8, 0], pose: moWalk(t + i * 0.3, { x0: 0, x1: 4000, t0: s0 - 5, t1: s0 + 60, s: 0.5 }).pose })}</g>`; }
  // r4의 두 사람(앞쪽에 크게): A 주저앉는 사람 · B 톱니에 올라타는 사람
  if (t >= L3.t1 - 0.2) { const ax = 620, bx = 1300, sitk = emE(t, tSit - 0.2, tSit + 0.4), by = 880 - 380 * up;
    g += shadow(ax, 882, 60, 0.4) + `<g filter="url(#hgGray)"><g transform="translate(${ax} 880) scale(${f1(1 + 0.08 * sitk)} ${f1(1 - 0.3 * sitk)}) translate(${-ax} -880)">${emZ({ t, seed: 31, x: ax, y: 880, s: 0.75, vest: '#3A3A44', suit: true, tee: false, ex: emEx(sitk > 0.5 ? 'z울먹' : 'z무표정'), look: [0.3, 0.6], pose: A2.pose({}), rot: 0 })}</g></g>`;
    if (sitk > 0.5) g += emThink(t, tSit, ax + 170, 520, 440, 110, bkT(0, 14, '"어차피 정해진 판이야"', 34, '#141414'), { t1: L4.t1 + 0.4, from: [ax + 40, 560] });
    if (up > 0.02) g += `<g clip-path="url(#bkGround)">${bkGear(bx, by + 150, 150, 12, -t * 1.2, { fill: '#4A4A55', st: '#9A9AA6', w: 5 })}</g>`;
    g += `<g filter="url(#hgGray)">${emZ({ t, seed: 32, x: bx, y: by, s: 0.75, vest: '#3A3A44', suit: true, tee: false, ex: emEx('z무표정'), look: [-0.2, -0.6], pose: up > 0.05 ? A2.pose({ hL: [118, 120], hR: [282, 120], reach: { L: 1.6, R: 1.6 } }) : A2.pose({}) })}</g>`;
    if (up > 0.05) g += `<g transform="translate(${bx} ${f1(by - 230)})">${bkGear(0, 0, 40, 8, t * 2, { fill: '#5A5A66', st: '#B8B8C4', w: 4 })}</g>`;
    if (t >= tShave) g += gfChipAt(t, tShave, bx, by - 560, '인간성 −', { size: 32, bg: '#F2C8CC' }); }
  // 벽 세 개(r1~r2): 군중 앞에 쌓인다
  let ui = ''; const wk = gfIn(t, tWall - 0.3, 2.6, 0.6) * gfOut(t, L3.t0 + 0.2);
  if (wk > 0.01) { const blocks = [['태어난 환경', tB1], ['자본의 격차', tB2], ['구조적 불공정', tB3]];
    let w = `<rect x="-520" y="-40" width="1040" height="80" fill="#3A3A44" ${BKK(6, '#8C8C98')}/>${bkT(0, 14, '벽', 40, '#E8E8EE', { w: 800 })}`;
    blocks.forEach(([lab, tt], i) => { if (t < tt - 0.15) return; const dk = A2.spring(t, tt - 0.15, 2.4, 0.5), yy = -120 - i * 110; w += `<g transform="translate(${-330 + i * 330} ${f1(yy - 400 * (1 - clamp(dk, 0, 1.05)))})"><rect x="-150" y="-46" width="300" height="92" fill="#4A4A55" ${BKK(6, '#B8B8C4')}/><rect x="-150" y="-46" width="300" height="92" fill="url(#bkHatch3)"/>${bkT(0, 14, lab, 34, '#fff', { w: 800 })}</g>`; });
    ui += `<g transform="translate(960 800) scale(${f1(clamp(wk, 0, 1.05) * 100) / 100})">${w}</g>`; }
  // r3: 두 가지 선택 창
  const ck = gfIn(t, tTwo - 0.2) * gfOut(t, L4.t0 + 0.1);
  if (ck > 0.01) ui += hgWin(960, 380, 760, 260, ck, '두 가지 중 하나', `${bkT(-180, 40, 'A', 64, '#E8E2D0', { serif: 1, w: 900 })}${bkT(180, 40, 'B', 64, '#E8E2D0', { serif: 1, w: 900 })}<path d="M0 -40 V90" stroke="#5A5A66" stroke-width="3"/>`, { bg: '#0A0A0C', st: '#6A6A74', tc: '#fff' });
  if (t >= tSit + 0.2) ui += gfChipAt(t, tSit + 0.2, 780, 395, 'A · 주저앉기', { size: 32, bg: '#E8E6DE' });
  if (t >= tPart - 0.2) ui += gfChipAt(t, tPart - 0.2, 1300, 160, 'B · 시스템의 부품', { size: 32, bg: '#E8E6DE' });
  const k = emE(t, s0, L4.t1);
  return { g, over: ui + bkHudAll(t), cam: [960, lerp(540, 520, k), lerp(1.0, 1.05, k)] }; };

/* ---------- a1~a4: 선택지를 찢는다 · 해골 기사의 호칭 ---------- */
EM.bkskull = (t, lt, a) => { const s0 = emS0('bkskull'), L1 = emL1('a1'), L2 = emL1('a2'), L3 = emL1('a3'), L4 = emL1('a4');
  const tRip = bkA('a1', ['찢어버립니다', '찢어'], 0.85), tKnight = bkA('a2', ['해골'], 0.35), tOdd = bkA('a2', ['기묘한', '기묘'], 0.8), tName = bkA('a2', ['이름'], 0.55), tPoor = bkA('a4', ['초라하고', '초라'], 0.4);
  const tSw = tRip - 0.25, sw = emE(t, tSw, tSw + 0.35);
  let g = bkNightBg(t, { moon: [1640, 170] });
  const ZX = 560, ZY = 880, S = 0.95;
  // 쇳덩이: 들고 있다가 찢을 때 휘두르고, 다시 세워 든다
  const a0 = t < tSw ? 15 : t < tSw + 0.35 ? lerp(15, 150, sw) : lerp(150, 15, emE(t, tSw + 0.8, tSw + 1.4)), hand = t < tSw ? [340, 230] : [lerp(340, 380, sw), lerp(230, 300, sw)];
  const hw = gfHand(ZX, ZY, S, hand);
  g += shadow(ZX, ZY + 2, 76, 0.45) + bkZ({ t, seed: 3, x: ZX, y: ZY, s: S, glow: 0.7, cuts: 1, look: t < L2.t0 ? [0.8, 0] : [0.9, -0.1], ex: emEx(t < tSw + 0.6 ? 'z버럭' : t < tPoor ? 'z진지' : 'z민망'), pose: A2.pose({ hR: hand, reach: { R: 1.6 } }) });
  g += `<g clip-path="url(#bkGround)">${bkSlab(hw[0], hw[1], a0, S, {})}</g>`;
  // 찢기는 선택지 창(A / B)
  let ui = ''; const ck = gfIn(t, L1.t0 - 0.1), rip = emE(t, tRip - 0.05, tRip + 0.6);
  if (ck > 0.01 && rip < 0.99) { const W = 640, H = 240, X = 1180, Y = 430, half = (sx, dir) => `<g transform="translate(${f1(X + dir * (W / 4 + 260 * rip))} ${f1(Y + 160 * rip * rip)}) rotate(${f1(dir * 24 * rip)}) scale(${f1(ck * 100) / 100})" opacity="${f1(1 - rip)}"><path d="M${-W / 4} ${-H / 2} H${W / 4} ${dir > 0 ? `L${W / 4} ${H / 2} H${-W / 4} L${-W / 4 + 10} 40 L${-W / 4 - 12} 0 L${-W / 4 + 8} -40 Z` : `L${W / 4 - 10} -40 L${W / 4 + 12} 0 L${W / 4 - 8} 40 L${W / 4} ${H / 2} H${-W / 4} Z`}" fill="#0A0A0C" stroke="#6A6A74" stroke-width="5"/>${bkT(0, 24, dir < 0 ? 'A · 주저앉기' : 'B · 부품', 38, '#E8E2D0', { serif: 1, w: 800 })}</g>`;
    ui += half(0, -1) + half(0, 1); if (t >= tRip - 0.05 && t < tRip + 0.5) ui += gfStarBurst(t, tRip - 0.05, X, Y, { n: 10, d: 0.5, cols: ['#fff', '#C9CCD6'] }); }
  // 해골 기사: 이름표 + 오른쪽 가장자리에서 오는 말풍선만
  if (t >= tKnight - 0.1) g += gfChipAt(t, tKnight, 1560, 300, '해골 기사 · 정체불명의 조력자', { size: 32, bg: '#D8D8DE' }) + `<path d="M1700 340 Q1760 420 1830 380" stroke="#8C8C98" stroke-width="4" fill="none" stroke-dasharray="10 10"/>`;
  const bb = gfIn(t, L3.t0 - 0.15) * gfOut(t, L4.t1 + 0.3);
  if (bb > 0.01) ui += `<g transform="translate(1280 520) scale(${f1(bb * 100) / 100})"><path d="M-330 -110 H330 Q360 -110 360 -80 V80 Q360 110 330 110 H170 L330 190 L90 110 H-330 Q-360 110 -360 80 V-80 Q-360 -110 -330 -110 Z" fill="#E8E2D0" ${BKK(7)}/>${bkT(0, 8, '발버둥 치는 자', 72, '#141414', { serif: 1, w: 900 })}${bkT(0, 70, 'STRUGGLER', 30, '#6A6A74', { serif: 1, w: 700, ls: 10 })}</g>`;
  // 이름표: 가츠 → 발버둥 치는 자(a4에서 축 처진다)
  const nk = t >= L3.t1 ? 1 : 0, droop = emE(t, tPoor - 0.1, tPoor + 0.4);
  g += `<g transform="translate(${ZX} ${f1(ZY - 600 * S)}) rotate(${f1(-12 * droop)})">${gfChipAt(t, L1.t0, 0, 0, nk ? '발버둥 치는 자' : '가츠', { size: 34, bg: nk ? '#D8D8DE' : '#E8E6DE' })}</g>`;
  if (t >= tPoor) ui += gfEmote(t, tPoor, ...gfAbove(ZX, ZY, S, 90, -60), 'sweat', { hold: 1.2 });
  const k = emE(t, s0, L4.t1);
  return { g, over: bkRain(t, 0.6) + ui + bkHudAll(t), cam: [lerp(940, 980, k), 540, lerp(1.0, 1.04, k)] }; };

/* ---------- a5~a8: 카뮈 · 『시지프스 신화』 · 산비탈의 바위 ---------- */
const bkSlope = (x) => 900 - (x - 200) * 0.42;          // 산비탈: x 200(아래) → 1640(꼭대기 근처)
function bkBoulder(x, y, r, rot) { return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)})"><path d="M${-r} 0 Q${-r} ${-r * 1.02} 0 ${-r} Q${r * 1.05} ${-r * 0.96} ${r} 0 Q${r * 0.98} ${r} 0 ${r} Q${-r * 1.02} ${r * 0.97} ${-r} 0 Z" fill="#5A5A64" ${BKK(7)}/><path d="M${-r * 0.5} ${-r * 0.3} Q${-r * 0.1} ${-r * 0.5} ${r * 0.3} ${-r * 0.4}" stroke="#8C8C98" stroke-width="6" fill="none"/><path d="M${-r} 0 Q${-r} ${-r * 1.02} 0 ${-r} Q${r * 1.05} ${-r * 0.96} ${r} 0 Q${r * 0.98} ${r} 0 ${r} Q${-r * 1.02} ${r * 0.97} ${-r} 0 Z" fill="url(#bkHatch3)"/></g>`; }
function bkMountainBg(t) { let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#1A1A22"/><rect x="-400" y="-300" width="2720" height="1680" fill="url(#bkHatch)"/>`;
  g += `<path d="M-400 ${bkSlope(-400)} L1700 ${f1(bkSlope(1700))} L1800 ${f1(bkSlope(1700) + 10)} L2320 ${f1(bkSlope(1700) + 60)} V1400 H-400 Z" fill="#26262E" stroke="#B8B8C4" stroke-width="6"/><path d="M-400 ${bkSlope(-400)} L1700 ${f1(bkSlope(1700))} L2320 ${f1(bkSlope(1700) + 60)} V1400 H-400 Z" fill="url(#bkHatch2)"/>`;
  g += `<g transform="translate(1720 ${f1(bkSlope(1700) - 4)})"><path d="M0 0 V-120" stroke="#E8E2D0" stroke-width="6"/><path d="M0 -120 L70 -100 L0 -80 Z" fill="#8C8C98"/></g>`;
  return g; }
function bkPhilCard(x, y, k, t, who) { if (k <= 0.01) return ''; const fig = who === 'nie' ? bkNie({ t, seed: 12, x: 0, y: 120, s: 0.62, ex: emEx('z진지'), look: [-0.2, 0] }) : char({ t, seed: 11, x: 0, y: 120, s: 0.62, ex: emEx('z진지'), look: [-0.3, 0], hairFront: BK_CHAIR, vest: '#8C7E66', suit: true, goggles: 'none', patch: false });
  const nm = who === 'nie' ? ['독일 철학자', '프리드리히 니체', '1844 ~ 1900'] : ['프랑스 철학자', '알베르 카뮈', '1913 ~ 1960'];
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * 100) / 100}) rotate(-3)" filter="url(#hgGray)"><rect x="-190" y="-260" width="380" height="520" rx="22" fill="#fff" ${BKK(7)}/><rect x="-190" y="-260" width="380" height="74" rx="22" fill="#2A2A2A"/><rect x="-190" y="-210" width="380" height="24" fill="#2A2A2A"/>` +
    bkT(0, -210, nm[0], 32, '#fff', { w: 800 }) + `<rect x="-160" y="-180" width="320" height="250" rx="12" fill="#ECECEC" stroke="#141414" stroke-width="4"/><g transform="translate(0 40)"><g clip-path="url(#bkCardClip)">${fig}</g></g>` + bkT(0, 150, nm[1], who === 'nie' ? 44 : 52, '#141414') + bkT(0, 205, nm[2], 30, '#555', { w: 700 }) + `</g>`; }
EM.bksisy = (t, lt, a) => { const s0 = emS0('bksisy'), L5 = emL1('a5'), L6 = emL1('a6'), L7 = emL1('a7'), L8 = emL1('a8');
  const tCamus = bkA('a5', ['카뮈는', '카뮈', '카뮤'], 0.25), tBook = bkA('a5', ['시지프스', '신화'], 0.4), tStr = bkA('a5', ['발버둥을', '발버둥'], 0.6), tPeak = bkA('a5', ['정점으로', '정점'], 0.82);
  const tSis = bkA('a6', ['시지프스는', '시지프스'], 0.2), tPun = bkA('a6', ['형벌을', '형벌'], 0.4), tPush = bkA('a6', ['밀어'], 0.8), tTop = bkA('a7', ['정상까지', '정상'], 0.2), tFall = bkA('a8', ['굴러떨어집니다', '굴러'], 0.3), tLoop = bkA('a8', ['영원히', '반복'], 0.8);
  const mtn = t >= L6.t0 - 0.3;
  let g = mtn ? bkMountainBg(t) : bkNightBg(t, { moon: [1640, 170] }), ui = '';
  if (!mtn) { // a5: 카뮈 카드 · 책 · 발버둥이 정점(받침대)으로
    g += bkPhilCard(560, 520, gfIn(t, Math.min(tCamus - 0.2, L5.t0 + 0.3)), t, 'camus');
    const bk = gfIn(t, tBook - 0.2); if (bk > 0.01) g += `<g transform="translate(900 520) scale(${f1(bk * 100) / 100}) rotate(4)"><rect x="-120" y="-160" width="240" height="320" rx="8" fill="#3A3A44" ${BKK(6)}/><rect x="-100" y="-140" width="200" height="280" rx="4" fill="none" stroke="#B8B8C4" stroke-width="3"/>${bkT(0, -40, '시지프스', 40, '#E8E2D0', { serif: 1, w: 800 })}${bkT(0, 14, '신화', 40, '#E8E2D0', { serif: 1, w: 800 })}${bkT(0, 110, '1942', 28, '#B8B8C4', { w: 700 })}</g>`;
    const pk = gfIn(t, tStr - 0.3, 2.6, 0.6); if (pk > 0.01) { const lift = emE(t, tStr, tPeak + 0.2);
      g += `<g opacity="${f1(clamp(pk, 0, 1))}"><path d="M1240 880 L1300 600 H1620 L1680 880 Z" fill="#2A2A33" stroke="#B8B8C4" stroke-width="5"/><rect x="1290" y="580" width="340" height="30" rx="8" fill="#F2C14E" ${BKK(5)}/>${bkT(1460, 760, '인간 존엄의 정점', 34, '#F2C14E', { w: 800 })}</g>` +
        `<g transform="translate(1460 ${f1(lerp(900, 530, lift))})">${gfChipAt(t, tStr, 0, 0, '발버둥', { size: 44, bg: '#E8E2D0' })}</g>`;
      if (t >= tPeak + 0.2) g += gfStarBurst(t, tPeak + 0.2, 1460, 530, { n: 10, d: 0.6, cols: ['#F2C14E', '#fff'] }); } }
  else { // a6~a8: 산비탈의 바위
    const R = 110, up = emE(t, tPush - 0.6, tTop + 0.3), down = emE(t, tFall - 0.15, tFall + 1.1), bxU = lerp(520, 1560, up), bx = t < tFall - 0.15 ? bxU : lerp(1560, 340, down);
    const by = bkSlope(bx) - R * 0.98 - (t >= tFall - 0.15 ? 26 * Math.abs(Math.sin(down * Math.PI * 4)) : 0), rot = t < tFall - 0.15 ? up * 420 : 420 - down * 900;
    const zx = t < tFall - 0.15 ? bxU - R - 46 : lerp(1560 - R - 46, 1380, emE(t, tFall, tFall + 0.6)), zy = bkSlope(zx);
    g += bkBoulder(bx, by, R, rot);
    g += shadow(zx, zy + 2, 50, 0.4) + `<g transform="rotate(${f1(-22 * (t < tFall - 0.15 ? 1 : 1 - emE(t, tFall, tFall + 0.5)))} ${f1(zx)} ${f1(zy)})">${bkZ({ t, seed: 3, x: zx, y: zy, s: 0.62, glow: 0.4, cuts: 0.6, look: t < tFall ? [0.9, -0.2] : [-0.8, 0.4], ex: emEx(t < tFall ? 'z버럭' : 'z멍'), pose: t < tFall - 0.15 ? A2.pose({ hL: [360, 250], hR: [390, 300], reach: { L: 1.6, R: 1.6 } }) : A2.pose({}) })}</g>`;
    if (t < L7.t0) g += gfChipAt(t, tSis, zx, zy - 430, '시지프스', { size: 30, bg: '#E8E6DE' });
    if (t >= tPun) ui += `<g transform="translate(1280 700)">${gfStamp(t, tPun, '신들의 형벌', { size: 46, rot: -6 })}</g>`;
    if (t >= tTop - 0.2 && t < tFall) ui += gfChipAt(t, tTop, 1600, 210, '정상!', { size: 36, bg: '#F2E2B0' });
    if (t >= tFall + 0.4) { const n = Math.min(3, Math.floor((t - tFall - 0.4) / 0.6)); ui += gfChipAt(t, tFall + 0.4, 1500, 840, n < 2 ? `반복 ${n + 1}회차` : t >= tLoop ? '반복 ∞' : `반복 ${n + 1}회차`, { size: 38, bg: '#E8E6DE' }); } }
  const k = emE(t, s0, L8.t1);
  return { g, over: bkRain(t, 0.25) + ui + bkHudAll(t), cam: [lerp(960, 980, k), lerp(540, 520, k), lerp(1.0, 1.03, k)] }; };

/* ---------- a9~a11: 부조리 — 묻는 인간 · 침묵하는 하늘 ---------- */
EM.bkabsurd = (t, lt, a) => { const s0 = emS0('bkabsurd'), L9 = emL1('a9'), L10 = emL1('a10'), L11 = emL1('a11');
  const tAbs = bkA('a9', ['부조리', '부졸'], 0.6), tMean = bkA('a10', ['의미와', '의미'], 0.15), tSave = bkA('a10', ['구원을', '구원'], 0.25), tSil = bkA('a10', ['침묵하고', '침묵'], 0.6), tPun = bkA('a10', ['형벌만', '형벌'], 0.8), tHell = bkA('a11', ['지옥'], 0.8);
  let g = bkNightBg(t, { storm: 1 }) + `<path d="M-400 -300 H2320 V200 Q1800 260 1300 200 Q800 270 300 210 Q0 250 -400 200 Z" fill="#0E0E12" stroke="#3A3A44" stroke-width="5"/>`;
  const ZX = 760, ZY = 880, S = 0.9, bolt = t >= tPun ? dzBump(t, tPun, tPun + 0.05, tPun + 0.2, tPun + 0.5) : 0;
  g += shadow(ZX, ZY + 2, 70, 0.45) + bkZ({ t, seed: 3, x: ZX, y: ZY, s: S, glow: 0.7, cuts: 1, look: [0.3, -0.9], ex: emEx(t < tPun ? 'z진지' : 'z충격'), pose: A2.pose({}) });
  // 물음 풍선이 하늘로 올라간다 → 하늘은 '……'
  [['의미?', tMean, 1000], ['구원?', tSave, 1240]].forEach(([s, tt, x]) => { if (t < tt - 0.1) return; const u = emE(t, tt, tt + 1.4); g += `<g transform="translate(${f1(x)} ${f1(lerp(560, 300, u))})" opacity="${f1(1 - 0.6 * emE(t, tSil, tSil + 0.6))}"><rect x="-90" y="-44" width="180" height="88" rx="40" fill="#E8E2D0" ${BKK(5)}/>${bkT(0, 14, s, 38, '#141414', { w: 800 })}</g>`; });
  if (t >= tSil - 0.1) g += `<g opacity="${f1(clamp(gfIn(t, tSil - 0.1), 0, 1))}">${bkT(1120, 140, '· · · · · ·', 60, '#8C8C98', { w: 800 })}</g>`;
  if (bolt > 0.01) g += `<path d="M1180 200 L1100 420 L1160 420 L1060 700" stroke="#F4F4EE" stroke-width="${f1(10 + 10 * bolt)}" fill="none" stroke-linejoin="round" opacity="${f1(bolt)}"/>` ;
  let ui = bkBanner(t, tAbs - 0.1, L9.t1 + 0.4, '부조리', { y: 325, fs: 96 });
  if (bolt > 0.01) ui = `<rect width="1920" height="1080" fill="#fff" opacity="${f1(0.25 * bolt)}"/>` + ui;
  // a11: 상태창이 붉게 번쩍 + "= 가츠의 지옥"
  const hk = t >= tHell - 0.1 ? dzBump(t, tHell - 0.1, tHell + 0.1, tHell + 0.6, tHell + 1.2) : 0;
  if (hk > 0.01) ui += bkHudS(`<rect x="40" y="28" width="576" height="${70 + 56 * 4 + 16}" rx="12" fill="none" stroke="${BK_RED}" stroke-width="${f1(10 * hk)}" opacity="${f1(hk)}"/>`);
  if (t >= tHell) ui += gfChipAt(t, tHell, 250, 300, '= 가츠의 지옥', { size: 40, bg: '#F2C8CC' });
  const k = emE(t, s0, L11.t1);
  return { g, over: bkRain(t, 0.7) + bkHudAll(t) + ui, cam: [lerp(960, 960, k), lerp(560, 520, k), lerp(1.0, 1.04, k)] }; };

/* ---------- a12~a15: 도피 ✗ · 헛된 희망 ✗ · 반항 ✓ · 다시 바위로 · 1초 정적 · HP 01 ---------- */
EM.bkrevolt = (t, lt, a) => { const s0 = emS0('bkrevolt'), L12 = emL1('a12'), L13 = emL1('a13'), LX = emL1('a14x'), L14 = emL1('a14'), L15 = emL1('a15');
  const tFlee = bkA('a12', ['도피도', '도피'], 0.6), tHope = bkA('a12', ['희망도', '희망'], 0.72), tRev = bkA('a12', ['반항이라고', '반항'], 0.85);
  const tKnow = bkA('a13', ['알면서도', '뻔히'], 0.3), tDown = bkA('a13', ['내려가'], 0.6), tShoulder = bkA('a13', ['어깨를', '어깨'], 0.85);
  const tWin = bkA('a14', ['이길'], 0.55), tNot = bkA('a14', ['아닙니다', '아닙'], 0.9), tTrample = bkA('a15', ['짓밟으려', '짓밟'], 0.15), tHead = bkA('a15', ['고개를', '고개'], 0.35), tSlave = bkA('a15', ['노예가', '노예'], 0.72), tHuman = bkA('a15', ['인간임을', '인간'], 0.82);
  let g = '', ui = '';
  if (t < L13.t1 + 0.2) { // a12~a13: 선택 카드 → 산비탈로 다시 내려간다
    if (t < L13.t0 - 0.2) { g = bkNightBg(t, { moon: [1640, 170] });
      [['도피', tFlee, -1], ['헛된 희망', tHope, -1], ['반항', tRev, 1]].forEach(([s, tt, ok], i) => { const ck = gfIn(t, L12.t0 + 0.2 + i * 0.15), x = 480 + i * 480, sel = ok > 0 && t >= tRev;
        if (ck < 0.01) return; g += `<g transform="translate(${x} 470) scale(${f1(ck * (sel ? gfBeat(t, tRev, 0.15, 3, 6) : 1) * 100) / 100})"><rect x="-190" y="-230" width="380" height="460" rx="16" fill="${sel ? '#1A1408' : '#0E0E12'}" stroke="${sel ? '#F2C14E' : '#6A6A74'}" stroke-width="${sel ? 8 : 4}"/><g opacity="${ok < 0 && t >= tt ? 0.45 : 1}">${bkT(0, 20, s, s.length > 3 ? 56 : 72, sel ? '#F2C14E' : '#E8E2D0', { serif: 1, w: 900 })}</g></g>`;
        if (ok < 0 && t >= tt) g += `<g transform="translate(${x} 610)">${gfStamp(t, tt + 0.05, '✗', { size: 90, rot: -8 })}</g>`; }); }
    else { g = bkMountainBg(t); const R = 110, bx = 340, by = bkSlope(bx) - R * 0.98, walk = emE(t, L13.t0, tShoulder - 0.2), zx = lerp(1380, bx + R + 50, walk), zy = bkSlope(zx), push = t >= tShoulder - 0.2;
      g += bkBoulder(bx, by, R, 0) + shadow(zx, zy + 2, 50, 0.4) + `<g transform="rotate(${f1(push ? 18 : 0)} ${f1(zx)} ${f1(zy)})">${bkZ({ t, seed: 3, x: zx, y: zy, s: 0.62, glow: 0.4, cuts: 0.6, look: [-0.9, 0], ex: emEx('z진지'), pose: push ? A2.pose({ hL: [40, 250], hR: [20, 300], reach: { L: 1.6, R: 1.6 } }) : moWalk(t, { x0: 1380, x1: bx + R + 50, t0: L13.t0, t1: tShoulder - 0.2, s: 0.62 }).pose, turn: -0.6 })}</g>`;
      if (t >= tKnow) ui += gfChipAt(t, tKnow, 680, 330, '또 굴러떨어질 걸 안다', { size: 34, bg: '#E8E6DE' });
      if (push) ui += gfChipAt(t, tShoulder, 680, 402, '그래도 어깨를', { size: 34, bg: '#F2E2B0' }); } }
  else { // a14x~a15: 밤, 무릎 꿇은 제로가 쇳덩이를 붙잡고 일어난다
    g = bkNightBg(t, { moon: [1640, 170] }); const ZX = 760, ZY = 880, S = 0.95, rise = emE(t, LX.t0 + 0.45, LX.t1 + 0.6), sl = gfHand(ZX, ZY, S, [340, 95]);
    const tRaise = bkA('a14', ['드는', '검을'], 0.45), lift = emE(t, tRaise - 0.25, tRaise + 0.45), hY = lift > 0 ? lerp(95, 230, lift) : lerp(260, 95, rise), hw = lift > 0 ? gfHand(ZX, ZY, S, [340, hY]) : sl;
    g += `<g clip-path="url(#bkGround)">${bkSlab(hw[0], hw[1], lerp(180, 15, lift), S, { glow: 0.4 * emE(t, tHuman - 0.1, tHuman + 0.4) })}</g>`;
    g += shadow(ZX, ZY + 2, 76, 0.45) + `<g transform="translate(${ZX} ${ZY}) scale(1 ${f1(lerp(0.72, 1, rise))}) translate(${-ZX} ${-ZY})">${bkZ({ t, seed: 3, x: ZX, y: ZY, s: S, glow: 0.9, cuts: 1, look: t < tHead ? [0.5, lerp(0.8, 0, rise)] : [0.8, -0.2], ex: emEx(rise < 0.5 ? 'z울먹' : t < tHuman ? 'z진지' : 'z결심'), pose: A2.pose({ hR: [340, hY], reach: { R: 1.6 } }), rot: lerp(14, 0, rise) })}</g>`;
    // 상태창: HP 01 / 100, 패시브 '반항'
    const sk = gfIn(t, L14.t0 - 0.2);
    if (sk > 0.01) ui += hgWin(1360, 380, 620, 300, sk, '상태', `${bkT(-270, -30, 'HP', 34, '#B8B8C4', { a: 'start', w: 800 })}<rect x="-200" y="-56" width="440" height="34" rx="6" fill="#2A2A33" ${BKK(3, '#6A6A74')}/><rect x="-200" y="-56" width="12" height="34" rx="6" fill="${BK_RED}"/>${bkT(260, -30, '01 / 100', 30, '#FF8A90', { a: 'end', w: 800 })}` +
      (t >= tTrample ? `${bkT(-270, 50, '패시브 강제 발동', 30, '#F2C14E', { a: 'start', w: 800 })}${bkT(-270, 100, '반항 (굴복 불가)', 40, '#fff', { a: 'start', w: 800 })}` : ''), { bg: '#0A0A0C', st: '#6A1A22', tc: '#fff' });
    if (t >= tWin - 0.1 && t < L15.t0 + 0.3) { ui += gfChipAt(t, tWin, 1360, 640, '이길 수 있어서?', { size: 36, bg: '#E8E6DE' }); if (t >= tNot) ui += `<g transform="translate(1625 640)">${gfStamp(t, tNot, '아님', { size: 44, rot: -8 })}</g>`; }
    if (t >= tSlave - 0.1) { ui += `<g transform="translate(1180 700)">${gfChipAt(t, tSlave, 0, 0, '노예', { size: 40, bg: '#D8D8DE' })}${t >= tSlave + 0.2 ? `<path data-qa="cover" d="M-70 0 H70" stroke="${BK_RED}" stroke-width="8"/>` : ''}</g>`; if (t >= tHuman) ui += gfChipAt(t, tHuman, 1460, 700, '인간', { size: 48, bg: '#F2E2B0' }); } }
  const k = emE(t, s0, L15.t1);
  return { g, over: bkRain(t, t < L13.t1 + 0.2 && t >= L13.t0 - 0.2 ? 0.25 : 0.8) + ui + bkHudAll(t), cam: [960, 540, lerp(1.0, 1.04, k)] }; };
