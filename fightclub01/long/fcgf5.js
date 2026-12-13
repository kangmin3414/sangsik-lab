/* 파이트 클럽 편 제4장 '운전대'(d1~d12) — 코발트 저녁 + 주황 불빛 → 새벽. 총 · 총 동작 · 총소리 없음, 영화 결말 구도 없음. */
const fcEve = (t, o = {}) => { const fy = o.fy || 880; let g = `<defs><linearGradient id="fcEveG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A5CA8"/><stop offset=".7" stop-color="#8A8ED8"/><stop offset="1" stop-color="#F2B48A"/></linearGradient></defs><rect x="-400" y="-300" width="2720" height="${fy + 300}" fill="url(#fcEveG)"/>`;
  g += Array.from({ length: 12 }, (_, i) => { const x = -200 + i * 200, h = 240 + (i * 97) % 260, w = 150; return `<rect x="${x}" y="${fy - h}" width="${w}" height="${h}" fill="#5A6AA8" stroke="#2A3468" stroke-width="5"/>` + Array.from({ length: Math.floor(h / 60) }, (_, r) => [0, 1].map(c => `<rect x="${x + 26 + c * 60}" y="${fy - h + 24 + r * 60}" width="36" height="30" fill="${stR(i * 9 + r * 2 + c, 3) > 0.35 ? '#FFC870' : '#4A5898'}"/>`).join('')).join(''); }).join('');
  g += `<rect x="-400" y="${fy}" width="2720" height="600" fill="#6A6EA8"/><path d="M-400 ${fy} H2320" stroke="#3A3E78" stroke-width="6"/>`;
  (o.lamps || [300, 1620]).forEach(x => { g += `<path d="M${x} ${fy} V${fy - 380} Q${x} ${fy - 420} ${x + 50} ${fy - 420}" stroke="#2A2A3E" stroke-width="12" fill="none"/><circle cx="${x + 56}" cy="${fy - 400}" r="22" fill="#FFD27A" ${snK(4)}/><circle cx="${x + 56}" cy="${fy - 400}" r="200" fill="url(#fcBulb)" opacity=".8"/>`; });
  return g; };
// 흩어지는 보랏빛 알갱이(그림자가 사라질 때)
const fcMotes = (t, t0, x, y, s, n = 26) => t < t0 ? '' : Array.from({ length: n }, (_, i) => { const u = clamp((t - t0) / 2.2 - stR(i, 7) * 0.3, 0, 1); if (u <= 0 || u >= 1) return ''; const a = stR(i, 3) * 6.28;
  return `<circle cx="${f1(x + Math.cos(a) * 160 * s * stR(i, 5) + 60 * u * Math.sin(i))}" cy="${f1(y - 380 * s * stR(i, 9) - 420 * u)}" r="${f1((10 + 14 * stR(i, 11)) * (1 - u) * s + 3)}" fill="${i % 3 ? '#A68CFF' : '#F2F0FF'}" opacity="${f1(1 - u)}"/>`; }).join('');

/* d1~d2: 저녁 거리 — 그림자가 운전대를 쥐고 있고, 제로가 눈을 감고 그 운전대를 되당긴다(번쩍) → 그림자가 알갱이로 흩어진다 */
EM.fcend = (t, lt, a) => { const s0 = emS0('fcend'), L1 = emL1('d1'), L2 = emL1('d2');
  const tLast = dzAt('d1', ['마지막'], 0.1), tStop = dzAt('d1', ['멈추'], 0.4), tPull = dzAt('d1', ['당깁', '당기'], 0.92), tMon = dzAt('d2', ['괴물'], 0.4), tGone = dzAt('d2', ['소멸'], 0.86);
  let g = fcEve(t);
  const kf = gfIn(t, tLast - 0.1) * (1 - emE(t, tStop, tStop + 0.4)); if (kf > 0.01) g += `<g transform="translate(960 170) scale(${f1(kf)})"><rect x="-260" y="-64" width="520" height="128" rx="10" fill="#2A2A2E" ${snK(6)}/>${Array.from({ length: 9 }, (_, i) => `<rect x="${-240 + i * 56}" y="-56" width="26" height="16" rx="3" fill="#F4ECD8"/><rect x="${-240 + i * 56}" y="40" width="26" height="16" rx="3" fill="#F4ECD8"/>`).join('')}${dzT(0, 16, '영화의 마지막', 48, '#F4ECD8')}</g>`;
  const zx = 760, zy = 900, zs = 1, sx = 1200, sy = 900, gone = emE(t, L2.t0 + 0.2, tGone + 0.3);
  const pull = emE(t, tPull - 0.3, tPull + 0.1), wk = emE(t, tStop, tStop + 0.6);
  // 그림자(뒤 오른쪽): 운전대를 쥐고 있다 → 흩어진다
  if (gone < 1) g += `<g opacity="${f1(1 - gone)}">${fcShadow(sx, sy, 1.05, t, 1, { pose: A2.pose({ hL: [lerp(120, 60, wk), 330] }), grin: lerp(1, 0.2, pull) })}</g>`;
  g += fcMotes(t, L2.t0 + 0.2, sx, sy, 1.05, 34);
  // 제로: 결심 → 눈 감고 운전대를 당긴다 → 눈을 뜬다
  const ex = t < tStop ? 'z멍' : t < L2.t0 ? 'z결심' : t < tGone ? 'z결심' : 'z기본';
  g += shadow(zx, zy + 2, 90, 0.3) + fcZ({ t, seed: 51, x: zx, y: zy, s: zs, turn: 0.5, look: [0.9, 0], ex: emEx(ex), pose: A2.pose(wk > 0.5 ? { hL: [300, 340], hR: [330, 310] } : {}) });
  { const kw0 = gfIn(t, s0 + 0.2), wx = lerp(sx - 84, lerp(980, 950, pull), wk), wy = lerp(sy - 242, 660, wk); if (kw0 > 0.01) g += fcWheel(wx, wy, lerp(0.75, 0.95, wk) * kw0, lerp(0, -120, pull), pull > 0.5 ? '#F2C14A' : '#9C7CFF'); }
  if (t > tPull && t < tPull + 0.7) g += `<rect x="-400" y="-300" width="2720" height="1680" fill="#FFFFFF" opacity="${f1(0.9 * (1 - (t - tPull) / 0.7))}"/>`;
  g += roChip(sx, 300, '소멸', gfIn(t, tGone), { fs: 46, bg: '#E6DCFF' }) + roChip(sx, 220, '내면의 괴물', gfIn(t, tMon) * (1 - emE(t, tGone - 0.3, tGone)), { fs: 40, bg: '#FFFFFF' });
  const zc = emE(t, tStop, tPull) * (1 - emE(t, L2.t0, L2.t0 + 0.8));
  return { g, cam: [lerp(960, 980, zc), lerp(540, 560, zc), lerp(1, 1.12, zc)] }; };

/* d3~d4: '착한 회사원 복귀'는 ✕ — 가면 줄과 그림자 줄이 끊어지고, 제로가 금빛 운전대를 스스로 쥔다. 최종 상태창 */
EM.fcdrive = (t, lt, a) => { const s0 = emS0('fcdrive'), L3 = emL1('d3'), L4 = emL1('d4');
  const tWild = dzAt('d3', ['야성'], 0.2), tGood = dzAt('d3', ['착한'], 0.52), tNo = dzAt('d3', ['아닙니'], 0.88), tMk = L4.t0 + 0.05, tMon = dzAt('d4', ['괴물'], 0.1), tCtl = dzAt('d4', ['조종'], 0.2), tCut = dzAt('d4', ['않고'], 0.3), tWh = dzAt('d4', ['운전'], 0.65), tSelf = dzAt('d4', ['스스로'], 0.73), tDecl = dzAt('d4', ['선언', '되찾'], 0.85);
  let g = fcEve(t, { lamps: [180, 1760] }) + `<rect x="-400" y="-300" width="2720" height="1680" fill="#FFFFFF" opacity=".18"/>`;
  const p4 = emE(t, L4.t0 - 0.3, L4.t0);
  if (p4 < 1) { let p = '';
    const k1 = gfIn(t, tWild - 0.1), k2 = gfIn(t, tGood - 0.1);
    if (k1 > 0.01) p += `<g transform="translate(620 440) scale(${f1(k1)})"><rect x="-200" y="-190" width="400" height="380" rx="22" fill="#FFFFFF" ${snK(7)}/><path d="M0 70 Q-80 20 -56 -50 Q-34 0 -12 -24 Q-24 -84 22 -96 Q12 -36 46 -36 Q80 12 0 70 Z" fill="#B8B0C8" ${snK(6)}/>${dzT(0, 150, '야성 포기', 44, '#1E1A24')}</g>`;
    if (k2 > 0.01) p += `<g transform="translate(1300 440) scale(${f1(k2)})"><rect x="-200" y="-190" width="400" height="380" rx="22" fill="#FFFFFF" ${snK(7)}/>${fcMaskAt(0, -30, 0.85)}<path d="M-14 60 L0 50 L14 60 L8 110 H-8 Z" fill="#5B6B8C" ${snK(4)}/>${dzT(0, 150, '착한 회사원 복귀', 40, '#1E1A24')}</g>`;
    p += roX(790, 270, 1.0, clamp((t - tNo) / 0.25, 0, 1)) + roX(1470, 270, 1.0, clamp((t - tNo - 0.1) / 0.25, 0, 1)) + roChip(960, 140, '이런 뜻이 아니다', gfIn(t, tNo + 0.2), { fs: 44, bg: '#FFE14A' });
    g += `<g opacity="${f1(1 - p4)}">${p}</g>`; }
  if (p4 > 0.01) { let p = '';
    const zx = 960, zy = 900, zs = 0.95, cut = t > tCut, hold = emE(t, tWh - 0.2, tWh + 0.4), bob = cut ? 0 : Math.sin(t * 3);
    // 위에서 줄을 쥔 둘: 가면(왼쪽) · 작은 그림자(오른쪽)
    const km = gfIn(t, tMk), ks = gfIn(t, tMon), up = emE(t, tCut, tCut + 0.6);
    p += `<g transform="translate(560 ${f1(170 - 340 * up)}) scale(${f1(km)})"><path d="M-110 40 H110" stroke="#8A623C" stroke-width="16" stroke-linecap="round"/>${fcMaskAt(0, -20, 0.6)}</g>`;
    p += `<g transform="translate(1360 ${f1(170 - 340 * up)}) scale(${f1(ks)})"><path d="M-110 40 H110" stroke="#8A623C" stroke-width="16" stroke-linecap="round"/><g transform="scale(.32) translate(0 40)">${fcShadow(0, 0, 1, t, 1)}</g></g>`;
    const hands = [[zx - 86 * zs, zy - 154 * zs + 50 * bob], [zx + 86 * zs, zy - 154 * zs - 50 * bob]];
    if (!cut) [[560, hands[0]], [1360, hands[1]]].forEach(([x0, [hx, hy]], i) => { if ((i ? ks : km) > 0.5) p += `<path d="M${x0 + (i ? -80 : 80)} 210 L${f1(hx)} ${f1(hy)}" stroke="${i ? '#7A5CC8' : '#B8B0C8'}" stroke-width="6"/>`; });
    else { const u = clamp((t - tCut) / 0.6, 0, 1); [[560, hands[0]], [1360, hands[1]]].forEach(([x0, [hx, hy]], i) => { p += `<path d="M${x0 + (i ? -80 : 80)} ${f1(210 - 200 * up)} L${f1(lerp(x0 + (i ? -80 : 80), hx, 0.4))} ${f1(lerp(210, hy, 0.4) - 260 * u)}" stroke="${i ? '#7A5CC8' : '#B8B0C8'}" stroke-width="6" opacity="${f1(1 - u)}"/>`; }); p += gfTwinkle(t, zx - 200, 520, 30, 1, '#FFFFFF') + gfTwinkle(t, zx + 200, 520, 30, 2, '#FFFFFF'); }
    p += roChip(560, 330, '가면', km * (1 - up), { fs: 34 }) + roChip(1360, 330, '괴물', ks * (1 - up), { fs: 34 }) + roChip(960, 120, '조종당하지 않고', gfIn(t, tCtl) * (1 - emE(t, tWh - 0.3, tWh)), { fs: 40, bg: '#FFFFFF' });
    p += shadow(zx, zy + 2, 90, 0.3) + fcZ({ t, seed: 52, x: zx, y: zy, s: zs, turn: 0, look: [0, -0.2], ex: emEx(hold > 0.5 ? 'z뿌듯' : cut ? 'z반짝' : 'z멍'), pose: A2.pose(hold > 0.3 ? { hL: [130, 360], hR: [270, 360] } : cut ? {} : { hL: [110, 410 - 50 * bob], hR: [290, 410 + 50 * bob] }), rot: cut ? 0 : 3 * bob });
    if (hold > 0.01) p += `<circle cx="${zx}" cy="${zy - 240 * zs}" r="${f1(150 * hold)}" fill="url(#fcBulb)" opacity=".9"/>` + fcWheel(zx, lerp(zy - 480, zy - 200 * zs, hold), 0.8 * clamp(hold * 1.4, 0, 1), 0, '#F2C14A');
    const kw = gfIn(t, tDecl - 0.1); if (kw > 0.01) { const W = 660, rows = [['페르소나 과잉', '해제', '#3DD68C'], ['그림자 폭주', '종료', '#3DD68C'], ['상태', '운전대 회수 완료', '#FFE14A']];
      p += dzWin(960, 255, W, 280, '상태창', rows.map(([k, v, c], i) => `${dzT(40, 100 + i * 66, k, 32, '#9FB4D0', { a: 'start', w: 800 })}${dzT(W - 40, 100 + i * 66, v, 36, c, { a: 'end', w: 900 })}`).join(''), { sc: kw, col: '#FFD24A' }); }
    p += gfRing(t, tSelf, zx, zy - 250 * zs, 40, 300, '#F2C14A', 12, 0.45);
    g += `<g opacity="${f1(p4)}">${p}</g>`; }
  return { g, cam: [960, 540, 1] }; };

/* d5~d6: 줄타기 — 왼쪽 '카탈로그 인생'(남들 시선) / 오른쪽 '분노 폭발'. 기울 때마다 영혼 게이지가 마르거나 불길이 솟는다 */
EM.fcrope = (t, lt, a) => { const s0 = emS0('fcrope'), L5 = emL1('d5'), L6 = emL1('d6');
  const tRope = dzAt('d5', ['줄타기', '출타기'], 0.6), tEye = dzAt('d6', ['시선'], 0.05), tCat = dzAt('d6', ['카탈로그'], 0.19), tSoul = dzAt('d6', ['영혼'], 0.34), tDry = dzAt('d6', ['말라'], 0.41), tRev = dzAt('d6', ['반대로'], 0.49), tAng = dzAt('d6', ['분노'], 0.66), tBoom = dzAt('d6', ['폭발'], 0.7), tSmash = dzAt('d6', ['부서', '부숴'], 0.83);
  let g = `<defs><linearGradient id="fcAft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8AB4E8"/><stop offset="1" stop-color="#F6D6A8"/></linearGradient></defs><rect x="-400" y="-300" width="2720" height="1680" fill="url(#fcAft)"/>` + gfHill(1000, 40, 600, '#B8C8E0', 0) + gfHill(1040, 30, 500, '#9AB0D0', 200);
  // 왼쪽 절벽: 카탈로그 인생 · 오른쪽 절벽: 분노
  g += `<path d="M-400 560 H380 L340 1400 H-400 Z" fill="#F4E6CC" ${snK(8)}/><path d="M1540 560 H2320 V1400 H1580 Z" fill="#E8B4A0" ${snK(8)}/>`;
  g += fcSofa(160, 520, 0.6, '#8FA6B8') + fcLamp(310, 560, 0.55) + fcTag(160, 470, 120, 360, '카탈로그 인생', '★★★★★', gfIn(t, tCat), {});
  const ke = gfIn(t, tEye); if (ke > 0.01) g += [[60, 230], [190, 180], [320, 240]].map(([x, y], i) => `<g transform="translate(${x} ${y}) scale(${f1(ke)})"><ellipse rx="44" ry="28" fill="#FFFFFF" ${snK(5)}/><circle r="16" fill="#2A2A2E"/></g>`).join('') + roChip(190, 110, '남들 시선', ke, { fs: 32, bg: '#FFFFFF' });
  const fl = gfIn(t, tAng - 0.2); g += Array.from({ length: 4 }, (_, i) => { const h = (60 + 50 * Math.abs(Math.sin(t * 5 + i))) * (0.4 + 0.6 * fl) * (t > tBoom ? 1.6 : 1); return `<path d="M${1640 + i * 150} 560 q-40 ${f1(-h * 0.6)} 0 ${f1(-h)} q40 ${f1(h * 0.4)} 0 ${f1(h)} Z" fill="${i % 2 ? '#FF7A3A' : '#FFB43A'}" ${snK(5)}/>`; }).join('') + roChip(1830, 300, '분노 폭발', gfIn(t, tAng), { fs: 36, bg: '#FFD0D4' });
  if (t > tSmash) g += `<path d="M1700 560 L1740 640 L1700 720 L1760 820" stroke="#141414" stroke-width="8" fill="none"/>` + gfRing(t, tSmash, 1800, 520, 30, 260, '#FF7A3A', 12, 0.4);
  // 줄 + 제로(균형 막대)
  const tilt = t < tCat ? 4 * Math.sin(t * 2) : t < tRev ? -18 * emE(t, tCat, tSoul) : lerp(-18, 20, emE(t, tRev, tAng)) + 3 * Math.sin(t * 6);
  const kr = gfIn(t, s0 - 0.1), zx = 960 + tilt * 2, zy = 620, zs = 0.75;
  g += `<path d="M380 560 Q960 ${f1(640 + Math.abs(tilt))} 1540 560" stroke="#5A4632" stroke-width="8" fill="none"/>`;
  g += `<g transform="rotate(${f1(tilt)} ${f1(zx)} ${zy})">${fcZ({ t, seed: 53, x: zx, y: zy, s: zs, turn: 0, look: [tilt < -5 ? -0.6 : tilt > 5 ? 0.6 : 0, 0.3], ex: emEx(t < tCat ? 'z결심' : t < tRev ? 'z울먹' : 'z버럭'), pose: A2.pose({ hL: [60, 330], hR: [340, 330] }) })}<path d="M${f1(zx - 360)} ${f1(zy - 175)} H${f1(zx + 360)}" stroke="#8A623C" stroke-width="12" stroke-linecap="round"/></g>`;
  // 영혼 게이지(마른다) · 분노 게이지(솟는다)
  const vSoul = lerp(0.8, 0.1, emE(t, tSoul, tDry + 0.8)), vAng = lerp(0.2, 0.98, emE(t, tAng, tSmash + 0.4));
  g += fcVGauge(560, 900, 220, vSoul, '#9AD0C8', '영혼', Math.round(vSoul * 100) + '%', gfIn(t, tSoul - 0.2)) + fcVGauge(1360, 900, 220, vAng, '#FF7A6A', '분노', Math.round(vAng * 100) + '%', gfIn(t, tAng - 0.2));
  g += roChip(960, 120, '매일 줄타기', gfIn(t, tRope), { fs: 44, bg: '#FFFFFF' });
  return { g, cam: [960, 540, 1] }; };

/* d7: 영화 속 카드 빌딩(넘어지는 블록) ↔ 현실의 저녁 도시 — '현실에선 불가' */
EM.fccity = (t, lt, a) => { const s0 = emS0('fccity'), L = emL1('d7');
  const tCard = L.t0 + 0.1, tFall = dzAt('d7', ['무너져'], 0.18), tMov = dzAt('d7', ['영화처럼'], 0.3), tReal = dzAt('d7', ['현실'], 0.57), tNo = dzAt('d7', ['없습니', '순'], 0.88);
  const rl = emE(t, tReal - 0.3, tReal + 0.3);
  let g = fcEve(t, { lamps: [] });
  // 영화 프레임(작아지며 왼쪽 위로)
  const fx = lerp(960, 520, rl), fy = lerp(470, 330, rl), fs = lerp(1, 0.6, rl);
  let film = `<rect x="-520" y="-330" width="1040" height="620" rx="12" fill="#2A2A2E" ${snK(8)}/><rect x="-480" y="-270" width="960" height="500" fill="#E8EEF8"/>` + Array.from({ length: 14 }, (_, i) => `<rect x="${-500 + i * 72}" y="-318" width="36" height="28" rx="4" fill="#F4ECD8"/><rect x="${-500 + i * 72}" y="252" width="36" height="28" rx="4" fill="#F4ECD8"/>`).join('');
  for (let i = 0; i < 5; i++) { const x = -360 + i * 180, h = 300 + (i % 2) * 60, fall = clamp((t - tFall - i * 0.12) / 0.6, 0, 1), rot = 70 * easeInOut(fall);
    film += `<g transform="translate(${x + 60} 230) rotate(${f1(rot)})"><rect x="-60" y="${-h}" width="120" height="${h}" rx="14" fill="${['#F2C14A', '#9AD0C8', '#E8A0B4', '#BFD8F0', '#C9B8F0'][i]}" ${snK(6)}/><rect x="-36" y="${-h + 30}" width="40" height="30" rx="6" fill="#E8C04A" ${snK(4)}/><path d="M-40 ${-60} H40" stroke="#141414" stroke-width="5"/></g>`; }
  film += dzT(0, -220, '영화', 40, '#5A6470');
  g += `<g transform="translate(${f1(fx)} ${f1(fy)}) scale(${f1(fs * gfIn(t, tCard - 0.2))})">${film}</g>` + roChip(fx, fy - 330 * fs - 30, '신용카드 회사가 무너지는', gfIn(t, tMov) * (1 - rl), { fs: 36, bg: '#FFFFFF' });
  if (rl > 0.01) g += roChip(1400, 200, '현실', rl, { fs: 46, bg: '#FFE14A' });
  g += roStamp(1300, 500, 1.4, '현실에선 불가', clamp((t - tNo) / 0.3, 0, 1), '#E5484D', -8, '#FFFFFF');
  g += shadow(1480, 902, 70, 0.3) + fcZ({ t, seed: 54, x: 1480, y: 900, s: 0.8, turn: -0.4, look: [-0.8, -0.2], ex: emEx(t > tNo ? 'z민망' : 'z멍'), pose: A2.pose({}) });
  return { g, cam: [960, 540, 1] }; };

/* d8~d9: 오늘 밤 내 방 — 차가운 스캔 선이 물건과 벽의 가면을 훑는다. 제로가 묻는다: 나일까, 가면일까? */
EM.fcscan = (t, lt, a) => { const s0 = emS0('fcscan'), L8 = emL1('d8'), L9 = emL1('d9');
  const tNight = dzAt('d8', ['밤'], 0.09), tRoom = dzAt('d8', ['방을', '내방'], 0.14), tStuff = dzAt('d8', ['물건'], 0.32), tMask = dzAt('d8', ['가면'], 0.56), tOnce = dzAt('d8', ['번만'], 0.72), tCold = dzAt('d8', ['차갑'], 0.8), tLook = dzAt('d8', ['둘러'], 0.88);
  const tMe = dzAt('d9', ['나일까'], 0.3), tOr = dzAt('d9', ['아니면'], 0.44), tEyes = dzAt('d9', ['눈에'], 0.7), tMk = dzAt('d9', ['가면'], 0.9);
  let g = gfRoom({ wall: '#D8D4F0', wall2: '#C8C2E8', floor: '#A890C0', base: '#EEE8FA', fy: 880, dots: false }) + gfWindow(1420, 140, 380, 290, t, { sky: 'gfNight' }) + `<circle cx="1540" cy="220" r="34" fill="#FFF6D8" ${snK(4)}/>` + fcLampOn(1820, 880, t);
  // 물건들
  const IT = [[fcSofa(360, 830, 1.0, '#8FA6B8'), 360, 680, '소파'], [`<rect x="760" y="760" width="260" height="30" rx="8" fill="#E8D4A8" ${snK(6)}/><path d="M790 790 V880 M990 790 V880" stroke="#8A623C" stroke-width="12"/>` + fcDish(850, 748, 0.55) + fcDish(930, 748, 0.55, '#DDE8F4', '#2E5C9A'), 890, 640, '한정판 그릇'], [fcBag(1180, 850, 1.1, '#E8B4C8') + fcBag(1270, 860, 1.0, '#BFD8F0'), 1220, 700, '쇼핑백']];
  IT.forEach(([svg]) => g += svg);
  // 벽에 걸린 가면(물건)
  g += `<circle cx="640" cy="300" r="10" fill="#8A623C"/>` + fcMaskAt(640, 380, 0.7, -6) + roChip(640, 500, '내 가면', gfIn(t, tMask), { fs: 30, bg: '#FFFFFF' });
  // 차가운 스캔 선
  const sc = clamp((t - tLook + 0.3) / 1.6, 0, 1), sx = lerp(-100, 2020, sc);
  if (sc > 0 && sc < 1) g += `<rect x="${f1(sx - 60)}" y="-300" width="120" height="1680" fill="#7AE8F0" opacity=".25"/><path d="M${f1(sx)} -300 V1380" stroke="#3ADCE8" stroke-width="8"/>`;
  IT.forEach(([, x, y, nm], i) => { const k = gfIn(t, Math.max(tStuff + i * 0.2, tLook - 0.3 + (x + 100) / 2120 * 1.6)); if (k > 0.01) g += roChip(x, y - 40, nm + ' — 필요?', k, { fs: 28, bg: '#E8FAFC' }); });
  g += roChip(960, 100, '딱 한 번만, 차갑게', gfIn(t, tCold), { fs: 40, bg: '#E8FAFC' });
  // 제로: 쇼핑백 하나를 들고 묻는다(d9은 제로 목소리)
  const zx = 1560, zy = 900, zs = 0.9, talk = t > L9.t0 - 0.1 && t < L9.t1 + 0.1;
  g += shadow(zx, zy + 2, 80, 0.3) + fcZ({ t, seed: 55, x: zx, y: zy, s: zs, turn: -0.3, look: [-0.5, 0.3], ex: talk ? emTalkEx('z의심', t) : emEx(t > tRoom ? 'z멍' : 'z기본'), pose: A2.pose({ hR: [300, 380] }) }) + fcBag(zx + 90 * zs, zy - 150 * zs, 0.8, '#F2D27A');
  const km = gfIn(t, tMe - 0.1), kk = gfIn(t, tMk - 0.1);
  if (km > 0.01) g += `<g transform="translate(1230 300) scale(${f1(km)})"><rect x="-120" y="-90" width="240" height="180" rx="18" fill="#FFFFFF" ${snK(7)}/>${emMini(0, 40, 0.9, { col: '#F4F4F8' })}${dzT(0, -54, '나', 40, '#1E1A24')}</g>`;
  if (kk > 0.01) g += `<g transform="translate(950 300) scale(${f1(kk)})"><rect x="-120" y="-90" width="240" height="180" rx="18" fill="#FFFFFF" ${snK(7)}/>${fcMaskAt(0, 20, 0.45)}${dzT(0, -54, '가면', 40, '#1E1A24')}</g>`;
  if (t > tOr) g += gfEmote(t, tOr, ...gfAbove(zx, zy, zs, -40, -40), 'q', { hold: 4 });
  const ke = gfIn(t, tEyes) * (1 - emE(t, L9.t1, L9.t1 + 0.3)); if (ke > 0.01) g += [[1320, 140], [1460, 110]].map(([x, y]) => `<g transform="translate(${x} ${y}) scale(${f1(ke)})"><ellipse rx="40" ry="26" fill="#FFFFFF" ${snK(5)}/><circle r="14" fill="#2A2A2E"/></g>`).join('');
  return { g, cam: [960, 540, 1] }; };

/* d10~d11: 지하실 문이 열린다 — 안의 실루엣은 얼굴 대신 '?' → 댓글 말풍선 */
EM.fcface = (t, lt, a) => { const s0 = emS0('fcface'), L10 = emL1('d10'), L11 = emL1('d11');
  const tCel = dzAt('d10', ['지하실', '치아실'], 0.12), tFace = dzAt('d10', ['얼굴'], 0.8), tCm = L11.t0 + 0.05, tHon = dzAt('d11', ['솔직'], 0.45);
  let g = fcCellar(t, { bulbs: [960] });
  const op = emE(t, tCel, tFace), dx = 960, dy = 880, dw = 360, dh = 560;
  g += `<rect x="${dx - dw / 2 - 24}" y="${dy - dh - 24}" width="${dw + 48}" height="${dh + 24}" rx="14" fill="#8A623C" ${snK(8)}/><rect x="${dx - dw / 2}" y="${dy - dh}" width="${dw}" height="${dh}" fill="#3A2A2E"/>`;
  // 안쪽 실루엣: 얼굴 대신 '?'
  const kq = gfIn(t, tFace - 0.2), pq = 1 + 0.08 * Math.sin(t * 6) * (t > tFace ? 1 : 0);
  g += `<g opacity="${f1(op)}"><ellipse cx="${dx}" cy="${dy - 260}" rx="160" ry="240" fill="url(#fcGlow)" opacity=".8"/><circle cx="${dx}" cy="${dy - 330}" r="62" fill="#1A1626"/><path d="M${dx - 70} ${dy - 250} Q${dx} ${dy - 280} ${dx + 70} ${dy - 250} L${dx + 80} ${dy - 60} H${dx - 80} Z" fill="#1A1626"/></g>`;
  if (kq > 0.01) g += `<g transform="translate(${dx} ${dy - 330}) scale(${f1(kq * pq)})"><circle r="70" fill="#F2F0FF" ${snK(6)}/>${dzT(0, 34, '?', 96, '#7A5CC8')}</g>`;
  // 문짝(왼쪽 경첩으로 열린다)
  const w = dw * (1 - 0.82 * op); g += `<rect x="${dx - dw / 2}" y="${dy - dh}" width="${f1(w)}" height="${dh}" fill="#B88A5A" ${snK(7)}/><circle cx="${f1(dx - dw / 2 + w - 30)}" cy="${dy - dh / 2}" r="14" fill="#F2D27A" ${snK(4)}/>`;
  g += roChip(dx, 140, '당신의 지하실', gfIn(t, tCel), { fs: 44, bg: '#FFF6E0' }) + roChip(dx, 230, '지금 어떤 얼굴?', gfIn(t, tFace), { fs: 40, bg: '#E6DCFF' });
  // 댓글 말풍선(손가락 없음, 커서만 깜박)
  const kc = gfIn(t, tCm); if (kc > 0.01) { const cur = Math.floor(t * 2.5) % 2;
    g += `<g transform="translate(1520 520) scale(${f1(kc)})"><rect x="-260" y="-150" width="520" height="280" rx="30" fill="#FFFFFF" ${snK(8)}/><path d="M-120 130 L-150 200 L-60 130" fill="#FFFFFF" ${snK(6)}/>${dzT(-210, -84, '댓글', 40, '#7A5CC8', { a: 'start' })}<path d="M-210 -20 H210 M-210 40 H120" stroke="#D6D0E8" stroke-width="14" stroke-linecap="round"/>${cur ? `<path d="M${t > tHon ? 140 : -200} 70 v44" stroke="#141414" stroke-width="6"/>` : ''}</g>`; }
  const kz = gfIn(t, tCm - 0.2); if (kz > 0.01) g += shadow(380, 902, 80, 0.3) + fcZ({ t, seed: 56, x: 380, y: 900, s: 0.85, turn: 0.4, look: [0.8, -0.2], ex: emEx('z빵긋'), pose: A2.pose({}) });
  return { g, cam: [960, 540, 1] }; };

/* d12: 끝 카드(말 없음) — 새벽 언덕을 걷는 제로, 땅에 드리운 그림자가 씩 웃는다(통합). 채널명 · 끝인사 없음 */
EM.fcdawn = (t, lt, a) => { const s0 = emS0('fcdawn');
  let g = gfRoom({ wall: '#FFE6C8', wall2: '#FFD8B0', floor: '#9AC88A', base: '#FFF1D8', fy: 1200, dots: false }) + `<rect x="-400" y="-300" width="2720" height="1680" fill="url(#gfDawn)"/>` + `<circle cx="1500" cy="760" r="150" fill="#FFD27A" opacity=".95"/><circle cx="1500" cy="760" r="320" fill="url(#fcBulb)" opacity=".7"/>` + gfHill(820, 50, 700, '#B8D8A8', 0) + gfHill(880, 30, 520, '#9AC88A', 300) + `<rect x="-400" y="900" width="2720" height="600" fill="#86B878"/>`;
  const zx = 520 + 46 * lt, zy = 900, zs = 0.9;
  // 땅에 눕힌 그림자(납작하게 · 기울여서): 발끝에서 뒤쪽 왼쪽으로
  g += `<g transform="translate(${f1(zx)} ${zy}) matrix(1 0 0.7 -0.5 0 0) translate(${f1(-zx)} ${-zy})">${fcShadow(zx, zy, zs, t, 0.85, { pose: walkPose(t * 5, 0.5), grin: -1 })}</g>`;
  g += fcZ({ t, seed: 57, x: zx, y: zy, s: zs, turn: 0.6, look: [1, -0.1], ex: emEx('z기본'), pose: walkPose(t * 5, 0.5) });
  const kc = gfIn(lt, 0.5); if (kc > 0.01) g += `<g transform="translate(1160 300) scale(${f1(kc)})"><rect x="-480" y="-150" width="960" height="300" rx="30" fill="#FFFFFF" ${snK(8)}/>${dzT(0, -36, '오늘, 당신의 지하실은?', 60, '#1E1A24')}<rect x="-300" y="30" width="600" height="80" rx="14" fill="#FFF6E0" stroke="#C8BCA6" stroke-width="5" stroke-dasharray="16 12"/></g>`;
  return { g, cam: [960, 540, 1] }; };
