/* 파이트 클럽 편 제1장 '기호 소비'(a1~a13) — 밝은 크림 · 청록(카탈로그) → 형광 연두(사무실). 보드리야르는 이름표를 단 스틱맨(고인). */

/* 밝은 장 제목 카드(이 편만): 장마다 색 — 1 청록, 2 보라, 3 세피아 주황, 4 코발트 */
const FC_CH = { '제1장': ['#E4F4F1', '#2E9C94'], '제2장': ['#EEE8FA', '#7A5CC8'], '제3장': ['#FBEBDA', '#C8702A'], '제4장': ['#E3ECF8', '#2E5C9A'] };
EM.dzchap = (t, lt, a) => { const [bg, col] = FC_CH[a.n] || ['#FFF4DE', '#2A2418'], k = gfIn(lt, 0.08, 3, 0.5), sh = gfShake(lt, 0.1, 10, 0.25);
  let g = fcBg(bg) + Array.from({ length: 14 }, (_, i) => `<circle cx="${f1(-60 + i * 150 + 30 * Math.sin(lt * 1.5 + i))}" cy="${i % 2 ? 140 : 940}" r="${50 + (i % 3) * 18}" fill="${col}" opacity=".12"/>`).join('');
  g += `<g transform="translate(${960 + sh[0]} ${540 + sh[1]}) scale(${f1(Math.min(1.05, k))})"><rect x="-560" y="-210" width="1120" height="420" rx="36" fill="#FFFFFF" ${snK(9)}/><rect x="-560" y="-210" width="1120" height="110" rx="36" fill="${col}" ${snK(9)}/>${dzT(0, -134, a.n, 64, '#FFFFFF')}${dzT(0, 90, a.title, 120, '#1E1A24')}</g>`;
  return { g, cam: [960, 540, 1] }; };
/* 소비의 거리: 가게 진열창 · 차양 · 지나가는 사람(로고 없음) */
const fcStreet = (t, o = {}) => { const fy = o.fy || 840, sc = o.scroll || 0; let g = fcBg(o.sky || '#E9F3F0') + `<rect x="-400" y="${fy}" width="2720" height="600" fill="${o.floor || '#BFD8D0'}"/><path d="M-400 ${fy} H2320" stroke="#8AB0A6" stroke-width="6"/>`;
  const C = ['#E5484D', '#2E9C94', '#E8A040', '#7A5CC8', '#4A8AD0'];
  for (let i = -1; i < 7; i++) { const x = ((i * 360 - sc * t) % 2880 + 2880) % 2880 - 480, c = C[(i + 7) % 5];
    g += `<rect x="${f1(x)}" y="${fy - 560}" width="330" height="560" fill="#FFF8EC" stroke="#C8BCA6" stroke-width="5"/><rect x="${f1(x + 30)}" y="${fy - 400}" width="270" height="240" rx="6" fill="#DFF0F6" stroke="#141414" stroke-width="5"/>` +
      `<path d="M${f1(x - 10)} ${fy - 470} H${f1(x + 340)} L${f1(x + 320)} ${fy - 410} H${f1(x + 10)} Z" fill="${c}" stroke="#141414" stroke-width="5"/>` + Array.from({ length: 5 }, (_, j) => `<path d="M${f1(x + 14 + j * 66)} ${fy - 470} L${f1(x + 30 + j * 66)} ${fy - 410}" stroke="#FFFFFF" stroke-width="12" opacity=".5"/>`).join('') +
      `<rect x="${f1(x + 60)}" y="${fy - 250}" width="60" height="70" rx="6" fill="${C[(i + 9) % 5]}" stroke="#141414" stroke-width="4"/><circle cx="${f1(x + 190)}" cy="${fy - 220}" r="34" fill="${C[(i + 8) % 5]}" stroke="#141414" stroke-width="4"/><rect x="${f1(x + 236)}" y="${fy - 300}" width="40" height="120" rx="8" fill="#F2D27A" stroke="#141414" stroke-width="4"/>` +
      `<rect x="${f1(x + 120)}" y="${fy - 150}" width="90" height="150" fill="#E8D4A8" stroke="#141414" stroke-width="5"/>`; }
  if (o.walkers !== false) for (let i = 0; i < 4; i++) { const dir = i % 2 ? -1 : 1, x = ((i * 610 + dir * 70 * t) % 2600 + 2600) % 2600 - 340;
    g += `<g opacity=".85">${snMini(x, fy + 26, 0.75, { col: ['#F4F4F8', '#FFE3EA', '#E6DCFF', '#FFF3C4'][i], leg: Math.sin(t * 8 + i) * 0.5, arm: 0.2 })}</g>`; }
  return g; };
/* 밝은 사무실 뒤 배경: 형광등 · 블라인드 창 · 뒷줄 책상에서 일하는 동료들 */
const fcOfficeRoom = (t, o = {}) => { const fy = o.fy || 840; let g = fcBg('url(#fcOffice)') + Array.from({ length: 4 }, (_, i) => `<rect x="${-100 + i * 560}" y="40" width="380" height="26" rx="13" fill="#F6FFF0" stroke="#7E8C76" stroke-width="4"/>`).join('');
  g += `<rect x="1380" y="140" width="420" height="300" rx="8" fill="#DFF0F6" stroke="#141414" stroke-width="6"/>` + Array.from({ length: 8 }, (_, i) => `<path d="M1384 ${170 + i * 34} H1796" stroke="#B8C8C8" stroke-width="8"/>`).join('') + gfClock(250, 200, 56, 9, 12);
  g += `<rect x="-400" y="${fy}" width="2720" height="600" fill="#A8B89E"/><path d="M-400 ${fy} H2320" stroke="#7E8C76" stroke-width="6"/>`;
  if (o.crowd !== false) for (let c = 0; c < 7; c++) { const x = -40 + c * 320, y = fy - 210; if (o.skip && Math.abs(x - o.skip) < 220) continue;
    g += `<g opacity=".9">${snMini(x, y - 50, 0.9, { col: '#F4F4F8', arm: 0.15 + 0.1 * Math.max(0, Math.sin(t * 9 + c)) })}<rect x="${x - 100}" y="${y - 30}" width="200" height="60" rx="6" fill="#B9A586" ${snK(5)}/><rect x="${x - 50}" y="${y - 100}" width="100" height="70" rx="6" fill="#5A6470" ${snK(4)}/></g>`; }
  return g; };
const fcGallery = t => fcBg('#F7F2E8') + `<rect x="-400" y="820" width="2720" height="600" fill="#D9CDB8"/><path d="M-400 820 H2320" stroke="#B8A888" stroke-width="6"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M${-60 + i * 420} 820 L${-260 + i * 520} 1100" stroke="#C8BCA6" stroke-width="4"/>`).join('');
const fcSpot = (x, y, w, t) => `<path d="M${x - 30} -40 L${x - w} ${y} H${x + w} L${x + 30} -40 Z" fill="#FFF3C4" opacity="${f1(0.38 + 0.04 * Math.sin(t * 2 + x))}"/>`;
const fcPed = (x, y, w, h) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="6" fill="#FFFFFF" ${snK(6)}/><rect x="${x - w / 2 - 12}" y="${y - 14}" width="${w + 24}" height="18" rx="6" fill="#ECE6DA" ${snK(5)}/>`;
const fcPlaque = (x, y, txt, k, col = '#2A2A2A') => k <= 0.01 ? '' : `<g transform="translate(${x} ${y}) scale(${f1(Math.min(1.04, k))})"><rect x="${f1(-gfTextW(txt, 30) / 2 - 22)}" y="-26" width="${f1(gfTextW(txt, 30) + 44)}" height="52" rx="6" fill="#2A2A2E" ${snK(4)}/>${dzT(0, 11, txt, 30, '#F2D27A', { w: 800 })}</g>`;
const fcBookCard = (x, y, k) => k <= 0.01 ? '' : `<g transform="translate(${x} ${y}) rotate(-4) scale(${f1(Math.min(1.04, k))})"><rect x="-150" y="-170" width="300" height="340" rx="22" fill="#FFFFFF" ${snK(7)}/><rect x="-110" y="-140" width="220" height="280" rx="10" fill="#E8DCC0" ${snK(7)}/><rect x="-110" y="-140" width="34" height="280" rx="8" fill="#B8A07A" ${snK(5)}/>${dzT(16, -40, '『소비의', 32, '#2A2418', { serif: 1 })}${dzT(16, 6, '사회』', 32, '#2A2418', { serif: 1 })}${dzT(16, 90, '1970', 30, '#8A5A12', { w: 800 })}</g>`;
const fcBaudAt = (x, y, s, t, o = {}) => shadow(x, y + 2, 80 * s, 0.3) + fcBaud(Object.assign({ t, seed: 21, x, y, s, turn: 0.4, look: [0.9, -0.2], ex: emEx('z기본'), pose: A2.pose({}), headFx: FC_BAUD }, o));

/* a1~a2: 집이 아니라 '기호 소비'의 전시장 */
EM.fcsign = (t, lt, a) => { const s0 = emS0('fcsign'), L1 = emL1('a1'), L2 = emL1('a2');
  const tNot = dzAt('a1', ['아니었', '아니'], 0.8), tB = dzAt('a2', ['보드리야르', '보드리', '장'], 0.15), tBook = dzAt('a2', ['소비의', '저서'], 0.35), tSign = dzAt('a2', ['기호'], 0.6), tHall = dzAt('a2', ['전시장', '전시'], 0.8);
  const gal = emE(t, tNot - 0.1, tNot + 0.5);
  let g = fcGallery(t);
  if (gal < 1) g += `<g opacity="${f1(1 - gal)}">${fcHome(t, { poster: [960, 300], plant: 1800 })}<rect x="850" y="770" width="220" height="26" rx="6" fill="#E8D4A8" ${snK(5)}/><path d="M870 796 V880 M1050 796 V880" stroke="#8A623C" stroke-width="10"/></g>`;
  // 전시품: 받침대 · 조명 · 진열장
  const P = [[430, '소파', '세련됨'], [960, '식기 세트', '안목'], [1490, '스탠드', '성공']];
  P.forEach(([x, nm, sg], i) => { const kp = gfIn(t, tNot + 0.1 + i * 0.15);
    if (gal > 0.01) g += `<g opacity="${f1(gal)}">${fcSpot(x, 820, 230, t)}${fcPed(x, 640, 260, 180)}</g>`;
    const ob = i === 0 ? fcSofa(x, lerp(847, 593, gal), 0.72, '#8FA6B8') : i === 1 ? `<rect x="${x - 120}" y="400" width="240" height="230" rx="10" fill="#DFF0F6" fill-opacity="${f1(0.55 * gal)}" stroke="#141414" stroke-width="${f1(6 * gal)}"/>` + fcDish(x - 50, lerp(752, 590, gal), 0.7) + fcDish(x + 50, lerp(752, 590, gal), 0.7, '#DDE8F4', '#2E5C9A') + fcDish(x, lerp(730, 520, gal), 0.7) : fcLamp(x, lerp(880, 630, gal), 0.9);
    g += ob + fcPlaque(x, 760, sg, gal > 0.5 ? gfIn(t, tSign + i * 0.18) : 0) + (gal > 0.5 && t < tSign ? fcTag(x + 60, lerp(800, 600, gal), x + 150, 470, nm, '?', kp) : ''); });
  g += `<g opacity="${f1(gal)}">` + [[640, 1280]].map(([a2x, b2x]) => [a2x, b2x].map(x => `<rect x="${x - 8}" y="700" width="16" height="120" fill="#C8A03A" ${snK(4)}/><circle cx="${x}" cy="696" r="14" fill="#E8C04A" ${snK(4)}/>`).join('') + `<path d="M${a2x} 712 Q960 770 ${b2x} 712" stroke="#B8283A" stroke-width="12" fill="none"/>`).join('') + `</g>`;
  // 전시장 현수막
  const kh = gfIn(t, tHall - 0.1); if (kh > 0.01) g += `<g transform="translate(960 150) scale(${f1(kh)})"><path d="M-380 -60 H380 L350 0 L380 60 H-380 L-350 0 Z" fill="#C8201B" ${snK(7)}/>${dzT(0, 20, '기호 소비 전시장', 60, '#FFF6E0')}</g>`;
  else g += roChip(960, 150, '예쁜 집?', gfIn(t, L1.t0 + 0.2) * (1 - gal), { fs: 44, bg: '#FFF6E0' });
  // 보드리야르(왼쪽에서 들어온다) + 책
  const kb = gfIn(t, tB - 0.3, 2.4, 0.5), bx = lerp(-160, 170, clamp(kb, 0, 1.03));
  if (kb > 0.01) g += fcBaudAt(bx, 955, 0.72, t, { pose: A2.pose({ hR: t > tSign ? [330, 250] : [286, 406] }) }) + roChip(bx, 955 - 610 * 0.72, '장 보드리야르', gfIn(t, tB), { fs: 30 }) + fcBookCard(bx + 70, 300, gfIn(t, tBook));
  g += gfRing(t, tSign, 960, 600, 80, 600, '#F2C14A', 12, 0.5);
  return { g, cam: [lerp(960, 960, gal), 540, lerp(1.06, 1, gal)] }; };

/* a3~a5: 배고파서 · 추워서 사는 게 아니다 → '기호(간판)'를 사서 나에게 붙인다 */
EM.fcneed = (t, lt, a) => { const s0 = emS0('fcneed'), L3 = emL1('a3'), L4 = emL1('a4'), L5 = emL1('a5');
  const tSharp = dzAt('a3', ['날카'], 0.6), tHun = dzAt('a4', ['배고', '배가'], 0.2), tCold = dzAt('a4', ['추워'], 0.5), tNo = dzAt('a4', ['사지', '않습'], 0.85);
  const tCls = dzAt('a5', ['계급'], 0.18), tFine = dzAt('a5', ['세련'], 0.32), tProve = dzAt('a5', ['증명'], 0.45), tSign = dzAt('a5', ['기호', '간판'], 0.58), tBuy = dzAt('a5', ['사서'], 0.7), tStick = dzAt('a5', ['붙이'], 0.86);
  let g = fcStreet(t, { scroll: 10 }) + `<rect x="-400" y="-300" width="2720" height="1680" fill="#FFFFFF" opacity=".35"/>`;
  const bs = lerp(0.95, 0.75, emE(t, L4.t0 - 0.2, L4.t0 + 0.3)), bxx = lerp(520, 210, emE(t, L4.t0 - 0.2, L4.t0 + 0.3));
  g += `<rect x="${f1(bxx + 70 * bs)}" y="${f1(955 - 230 * bs)}" width="${f1(150 * bs)}" height="${f1(230 * bs)}" rx="8" fill="#B88A5A" ${snK(6)}/>` + fcBaudAt(bxx, 955, bs, t, { pose: A2.pose({ hR: [330, 260] }), ex: emEx(t < tNo ? 'z결심' : 'z기본') }) + roChip(bxx, 955 - 610 * bs, '보드리야르', gfIn(t, s0 + 0.2), { fs: 30 });
  // a3: 날카로운 핵심(번쩍)
  const ks = gfIn(t, tSharp - 0.1) * (1 - emE(t, L4.t0 - 0.3, L4.t0));
  if (ks > 0.01) g += `<g transform="translate(1120 440) scale(${f1(ks)})"><path d="M-300 30 L260 -40 L300 0 L260 40 Z" fill="#DCE6F0" ${snK(7)}/><path d="M-300 30 L-360 50 L-340 0 L-360 -50 L-300 -30" fill="#8A5A3A" ${snK(6)}/>${dzT(0, 120, '핵심', 70, '#1E2A4A')}</g>` + gfTwinkle(t, 1390, 400, 26, 1, '#FFE14A');
  // a4: 필요해서 사는 것(배고픔 · 추위) → X
  const need = [[650, '배고파서', '빵', tHun], [1150, '추워서', '외투', tCold]];
  need.forEach(([x, why, it, tt]) => { const k = gfIn(t, tt) * (1 - emE(t, L5.t0 - 0.3, L5.t0)); if (k <= 0.01) return;
    const icon = it === '빵' ? `<path d="M-70 10 Q-80 -50 0 -54 Q80 -50 70 10 Z" fill="#E8B060" ${snK(6)}/><path d="M-40 -30 l12 14 M0 -36 l12 14 M40 -30 l12 14" stroke="#B07830" stroke-width="6" stroke-linecap="round"/>` : `<path d="M-60 -60 L-20 -70 L0 -50 L20 -70 L60 -60 L80 40 H-80 Z" fill="#5A7AA0" ${snK(6)}/><path d="M0 -50 V40" stroke="#141414" stroke-width="5"/>`;
    g += `<g transform="translate(${x} 470) scale(${f1(k)})"><rect x="-200" y="-180" width="400" height="360" rx="24" fill="#FFFFFF" ${snK(7)}/>${dzT(0, -110, why, 44, '#5A6470')}<g transform="translate(0 10)">${icon}</g>${dzT(0, 140, it, 46, '#1E2A4A')}</g>`; });
  g += roStamp(900, 470, 1.1, '이걸 사는 게 아니다', clamp((t - tNo) / 0.3, 0, 1) * (1 - emE(t, L5.t0 - 0.3, L5.t0)), '#E5484D', -8, '#FFF8EA');
  // a5: 간판 가게 → 제로가 '세련된 사람' 간판을 사서 가슴에 붙인다. 계급 사다리 게이지
  const ka = gfIn(t, L5.t0 - 0.1);
  if (ka > 0.01) { const signs = [['상류층', '#E8C04A', tCls], ['세련된 사람', '#9AD0C8', tFine], ['안목 있는 사람', '#E8A0B4', tProve]];
    g += `<g opacity="${f1(clamp(ka, 0, 1))}"><rect x="1240" y="250" width="560" height="560" rx="14" fill="#F4E6CC" ${snK(7)}/><path d="M1220 250 H1820 L1790 190 H1250 Z" fill="#C8501B" ${snK(6)}/>${dzT(1520, 236, '기호 상점', 36, '#FFF6E0')}`;
    signs.forEach(([nm, col, tt], i) => { const sold = i === 1 && t > tBuy; if (sold) return; const k = gfIn(t, tt); g += `<g transform="translate(1520 ${370 + i * 150}) scale(${f1(lerp(0.85, 1, clamp(k, 0, 1)))})"><rect x="-200" y="-50" width="400" height="100" rx="12" fill="${col}" ${snK(6)}/>${dzT(0, 15, nm, 40, '#1E1A24')}</g>`; });
    g += `</g>` + roChip(1520, 150, '기호 = 간판', gfIn(t, tSign), { fs: 40, bg: '#FFE14A' }); }
  const zx = 820, zy = 955, zs = 0.9, carry = clamp((t - tBuy) / 0.5, 0, 1), stuck = t > tStick;
  if (t > L5.t0 - 0.2) { g += shadow(zx, zy + 2, 90 * zs, 0.3) + fcZ({ t, seed: 22, x: zx, y: zy, s: zs, turn: 0.3, look: [0.9, -0.1], ex: emEx(stuck ? 'z뿌듯' : 'z히죽'), pose: A2.pose(stuck ? {} : { hR: [320, 300] }) });
    const sx = stuck ? zx : lerp(1520, zx + 120, easeInOut(carry)), sy = stuck ? zy - 215 * zs : lerp(520, zy - 330 * zs, easeInOut(carry)) - 80 * Math.sin(carry * Math.PI), ss = stuck ? 0.55 : lerp(1, 0.6, carry);
    if (t > tBuy) g += `<g transform="translate(${f1(sx)} ${f1(sy)}) scale(${f1(ss)})"><rect x="-200" y="-50" width="400" height="100" rx="12" fill="#9AD0C8" ${snK(7)}/>${dzT(0, 15, '세련된 사람', 40, '#1E1A24')}</g>`;
    // 계급 사다리
    const lv = stuck ? 0.86 : t > tBuy ? 0.5 : 0.2; g += `<g transform="translate(560 300)"><rect x="-26" y="-10" width="52" height="420" rx="26" fill="#FFFFFF" ${snK(5)}/><rect x="-16" y="${f1(400 - 390 * lv)}" width="32" height="${f1(390 * lv)}" rx="16" fill="#E8C04A"/>${dzT(0, -30, '계급', 30, '#5A4632')}</g>`; }
  g += gfRing(t, tStick, zx, zy - 215 * zs, 40, 320, '#9AD0C8', 10, 0.45);
  return { g, cam: [960, 540, 1] }; };

/* a6: 명품이 가득한 방, 그 안의 인간은 텅 빈 껍데기(점선만 남은 제로) */
EM.fchollow = (t, lt, a) => { const s0 = emS0('fchollow'), L = emL1('a6');
  const tSofa = dzAt('a6', ['명품'], 0.15), tTab = dzAt('a6', ['북유럽', '테이블'], 0.25), tDish = dzAt('a6', ['한정판', '그릇'], 0.36), tFull = dzAt('a6', ['가득'], 0.45), tYet = dzAt('a6', ['정작'], 0.55), tMan = dzAt('a6', ['인간'], 0.72), tShell = dzAt('a6', ['껍데기', '텅'], 0.88);
  let g = fcHome(t, { poster: [400, 330], lamp: 1600 });
  const items = [[fcSofa(560, 830, 1.1, '#8FA6B8'), tSofa, 560, 690, '명품 소파'], [`<rect x="1060" y="760" width="300" height="34" rx="8" fill="#E8D4A8" ${snK(6)}/><path d="M1090 794 V880 M1330 794 V880" stroke="#8A623C" stroke-width="12"/>`, tTab, 1210, 700, '북유럽풍 테이블'], [fcDish(1170, 750, 0.6) + fcDish(1250, 750, 0.6, '#DDE8F4', '#2E5C9A'), tDish, 1210, 610, '한정판 그릇']];
  items.forEach(([svg, tt, cx, cy, lab]) => { const k = gfIn(t, tt); if (k > 0.01) g += `<g transform="translate(${cx} ${cy + 120}) scale(${f1(k)}) translate(${-cx} ${-cy - 120})">${svg}</g>` + roChip(cx, cy - 120, lab, k, { fs: 32, bg: '#FFF6E0' }); });
  const kf = gfIn(t, tFull); if (kf > 0.01) g += [[1800, 840, '#E8B4C8'], [1700, 860, '#BFD8F0'], [300, 860, '#F2D27A'], [180, 850, '#E8B4C8']].map(([x, y, c], i) => `<g transform="translate(${x} ${y}) scale(${f1(gfIn(t, tFull + i * 0.08))})">${fcBag(0, 0, 0.9, c)}</g>`).join('');
  // 제로: '정작'부터 몸이 비어 간다(점선 윤곽만)
  const zx = 900, zy = 955, zs = 0.95, emp = emE(t, tMan - 0.2, tShell + 0.3);
  g += shadow(zx, zy + 2, 96, 0.3 * (1 - emp)) + `<g opacity="${f1(1 - 0.85 * emp)}">${fcZ({ t, seed: 23, x: zx, y: zy, s: zs, turn: 0.1, look: [0, 0.2], ex: emEx(emp > 0.3 ? 'z멍' : 'z뿌듯'), pose: A2.pose({}) })}</g>`;
  if (emp > 0.01) g += `<g opacity="${f1(emp)}" fill="none" stroke="#5A6470" stroke-width="7" stroke-dasharray="14 12"><circle cx="${zx}" cy="${f1(zy - 390 * zs)}" r="${f1(116 * zs)}"/><path d="M${f1(zx - 62 * zs)} ${f1(zy - 300 * zs)} Q${zx} ${f1(zy - 320 * zs)} ${f1(zx + 62 * zs)} ${f1(zy - 300 * zs)} L${f1(zx + 68 * zs)} ${f1(zy - 148 * zs)} Q${zx} ${f1(zy - 136 * zs)} ${f1(zx - 68 * zs)} ${f1(zy - 148 * zs)} Z"/></g>`;
  // 내면 게이지
  const kv = gfIn(t, tYet), inner = lerp(0.6, 0.0, emE(t, tMan, tShell + 0.3));
  if (kv > 0.01) g += `<g transform="translate(${zx} 250) scale(${f1(kv)})"><rect x="-170" y="-34" width="340" height="68" rx="34" fill="#FFFFFF" ${snK(5)}/><rect x="-158" y="-22" width="${f1(316 * inner)}" height="44" rx="22" fill="#9C7CFF"/>${dzT(0, -52, '내면', 32, '#5A4632')}${dzT(0, 13, Math.round(inner * 100) + '%', 32, '#1E1A24')}</g>`;
  g += roChip(zx, 860, '텅 빈 껍데기', gfIn(t, tShell), { fs: 42, bg: '#E6DCFF' });
  return { g, cam: [960, 540, lerp(1, 1.06, emE(t, tYet, L.t1))] }; };

/* a7~a8: 그림자가 찌른다 — 내가 산 물건이 나를 조종하는 줄(꼭두각시) */
EM.fcown = (t, lt, a) => { const s0 = emS0('fcown'), L7 = emL1('a7'), L8 = emL1('a8');
  const tPoke = dzAt('a7', ['찌릅', '정확'], 0.8), tOwn = dzAt('a8', ['소유한', '소유'], 0.25), tEnd = dzAt('a8', ['결국'], 0.5), tFlip = dzAt('a8', ['너를'], 0.7);
  let g = fcHome(t, { lamp: 1820 }) + `<rect x="-400" y="-300" width="2720" height="1680" fill="#2A2244" opacity=".08"/>`;
  const flip = emE(t, tFlip - 0.1, tFlip + 0.5), zx = 760, zy = 955, zs = 0.95, bob = Math.sin(t * 2.2);
  // 물건들(위) — 처음엔 제로가 풍선처럼 줄을 쥐고, 뒤집히면 물건이 줄로 제로를 조종
  const IT = [[480, 230, fcSofa(0, 0, 0.42, '#8FA6B8')], [760, 170, fcDish(-24, 0, 0.55) + fcDish(26, 10, 0.55, '#DDE8F4', '#2E5C9A')], [1040, 230, fcLamp(0, 50, 0.38)]];
  const hands = [[zx - 86 * zs, zy - 154 * zs + (flip ? -60 * bob : 0)], [zx, zy - 390 * zs - 112 * zs], [zx + 86 * zs, zy - 154 * zs + (flip ? 60 * bob : 0)]];
  const ki = gfIn(t, tOwn - 0.3);
  if (ki > 0.01) IT.forEach(([x, y, svg], i) => { const yy = y + 10 * Math.sin(t * 2 + i), hx = hands[i][0], hy = hands[i][1];
    g += `<path d="M${f1(hx)} ${f1(hy)} L${x} ${f1(yy + 40)}" stroke="${flip > 0.5 ? '#B8283A' : '#5A4632'}" stroke-width="${flip > 0.5 ? 6 : 4}" opacity="${f1(clamp(ki, 0, 1))}"/>` + `<g transform="translate(${x} ${f1(yy)}) scale(${f1(ki)})"><circle r="92" fill="#FFF6E0" ${snK(6)}/>${svg}</g>`; });
  if (flip > 0.01) g += `<path d="M380 120 H1140" stroke="#8A623C" stroke-width="16" stroke-linecap="round" opacity="${f1(flip)}"/>`;
  const pose = flip > 0.5 ? A2.pose({ hL: [110, 300 - 60 * bob], hR: [290, 300 + 60 * bob] }) : A2.pose({ hL: [120, 330], hR: [280, 330] });
  g += shadow(zx, zy + 2, 96, 0.3) + fcZ({ t, seed: 24, x: zx, y: zy + (flip > 0.5 ? -10 * Math.abs(bob) : 0), s: zs, turn: 0, look: [0, -0.6], ex: emEx(flip > 0.5 ? 'z멘붕' : 'z뿌듯'), pose, rot: flip > 0.5 ? 4 * bob : 0 });
  // 화살표: 나 → 물건 / 물건 → 나
  g += roChip(760, 60, flip > 0.5 ? '물건 → 나를 소유' : '나 → 물건을 소유', gfIn(t, tOwn), { fs: 44, bg: flip > 0.5 ? '#FFD0D4' : '#FFF6E0' });
  // 그림자(오른쪽): a7에서 나타나 찌른다
  const ks = gfIn(t, L7.t0 - 0.1, 2.4, 0.5), shx = 1500, shy = 955, pk = dzBump(t, tPoke - 0.1, tPoke + 0.1, tPoke + 0.4, tPoke + 0.7);
  g += fcShadow(shx, shy, 0.9, t, clamp(ks, 0, 1), { pose: A2.pose({ hL: [lerp(120, 20, pk), lerp(400, 300, pk)] }) });
  if (pk > 0.01) g += `<path d="M${f1(shx - 170)} ${f1(shy - 260)} L${f1(lerp(shx - 170, zx + 120, pk))} ${f1(lerp(shy - 260, zy - 280, pk))}" stroke="#A68CFF" stroke-width="10" stroke-dasharray="4 14" stroke-linecap="round"/>`;
  g += gfRing(t, tPoke + 0.1, zx + 100, zy - 280, 40, 260, '#A68CFF', 10, 0.4);
  const sh = gfShake(t, tFlip, 10, 0.3); return { g, cam: [960 + sh[0], 540 + sh[1], 1] }; };

/* a9~a11: 피드에 올릴 차 · 아파트 · 최신 기기 → 상태창 → 꼬리표가 쇠사슬이 되어 회사로 끌려간다 */
EM.fcleash = (t, lt, a) => { const s0 = emS0('fcleash'), L9 = emL1('a9'), L10 = emL1('a10'), L11 = emL1('a11');
  const tCar = dzAt('a10', ['차'], 0.25), tApt = dzAt('a10', ['아파트'], 0.6), tDev = dzAt('a10', ['기기', '최신'], 0.9);
  const tComf = dzAt('a11', ['편하게'], 0.15), tPay = dzAt('a11', ['할부금', '할부'], 0.45), tUp = dzAt('a11', ['유지비'], 0.52), tCo = dzAt('a11', ['회사'], 0.8), tLeash = dzAt('a11', ['목줄'], 0.9);
  const drag = emE(t, tCo - 0.3, L11.t1 + 0.3);
  let g = fcStreet(t, { sky: '#EAF4F6', floor: '#C8DCE0', scroll: 14 }) + `<rect x="-400" y="-300" width="2720" height="1680" fill="#FFFFFF" opacity=".45"/>`;
  // 오른쪽: 회사(사무실 문 · 책상) — 끌려갈 곳
  const kc = gfIn(t, tCo - 0.4);
  if (kc > 0.01) g += `<g opacity="${f1(clamp(kc, 0, 1))}"><rect x="1500" y="260" width="460" height="580" rx="10" fill="url(#fcOffice)" ${snK(7)}/>${Array.from({ length: 3 }, (_, i) => `<rect x="1520" y="${300 + i * 60}" width="420" height="12" rx="6" fill="#F6FFF0" stroke="#7E8C76" stroke-width="3"/>`).join('')}<rect x="1560" y="640" width="320" height="40" rx="8" fill="#C9B391" ${snK(6)}/><rect x="1580" y="680" width="280" height="150" fill="#B09A78" ${snK(6)}/>${dzT(1730, 240, '제일 싫어하는 회사', 34, '#2A2418')}</g>`;
  // 제로: 처음엔 가운데, 목줄에 끌려 오른쪽 책상으로
  const zx = lerp(760, 1560, drag), zy = 955, zs = 0.92, walking = drag > 0.02 && drag < 0.98;
  g += shadow(zx, zy + 2, 90, 0.3) + fcZ({ t, seed: 25, x: zx, y: zy, s: zs, turn: walking ? 0.6 : 0.2, look: walking ? [1, 0] : [0.4, -0.3], ex: emEx(t < L10.t0 ? 'z의심' : t < tPay ? 'z뿌듯' : t < tLeash ? 'z당황' : 'z울먹'), pose: walking ? walkPose(t * 6, 0.5) : A2.pose({}), rot: walking ? 8 : 0 });
  const [ax, ay] = gfAbove(zx, zy, zs, 0, -70); g += gfEmote(t, L9.t0 + 0.3, ax, ay, 'q', { hold: 1.2 });
  // 피드 카드 셋(하트가 오른다)
  const F = [['차', tCar, `<path d="M-100 20 L-80 -16 Q-70 -34 -46 -34 H46 Q70 -34 86 -12 L110 20 Q118 34 110 44 H-102 Q-114 34 -100 20 Z" fill="#E5484D" ${snK(6)}/><circle cx="-52" cy="46" r="18" fill="#2A2A2A"/><circle cx="62" cy="46" r="18" fill="#2A2A2A"/>`],
    ['아파트', tApt, `<rect x="-60" y="-70" width="120" height="140" fill="#C9B8F0" ${snK(6)}/>${[0, 1, 2].map(r => [0, 1].map(c => `<rect x="${-40 + c * 50}" y="${-56 + r * 42}" width="30" height="26" fill="#FFF3C4"/>`).join('')).join('')}`],
    ['최신 기기', tDev, `<rect x="-60" y="-56" width="120" height="112" rx="14" fill="#F4F4F8" ${snK(6)}/><rect x="-60" y="-56" width="120" height="30" rx="12" fill="#5A6470"/>${dzT(0, 30, 'NEW', 34, '#E5484D')}`]];
  const cf = 1 - emE(t, tPay - 0.4, tPay - 0.1);
  F.forEach(([nm, tt, icon], i) => { const k = gfIn(t, tt) * (1 - drag) * cf; if (k <= 0.01) return; const x = 360 + i * 360, hearts = Math.floor(clamp((t - tt) * 900, 0, 9999));
    g += `<g transform="translate(${x} 290) scale(${f1(0.88 * k)})"><rect x="-150" y="-170" width="300" height="340" rx="18" fill="#FFFFFF" ${snK(7)}/><rect x="-130" y="-150" width="260" height="210" rx="10" fill="#EAF4F6"/><g transform="translate(0 -40)">${icon}</g>${dzT(0, 100, nm, 36, '#1E2A4A')}<path d="M-110 136 C-130 120 -122 102 -108 108 C-94 102 -86 120 -108 136 Z" fill="#FF6A8A"/>${dzT(-80, 150, hearts.toLocaleString(), 38, '#5A6470', { a: 'start', w: 800 })}</g>`; });
  if (t > L10.t0 && drag < 1) g += roChip(720, 90, '피드에 올릴 만한', gfIn(t, L10.t0 + 0.1) * (1 - drag) * cf, { fs: 40, bg: '#FFE3EA' });
  // 상태창
  const kw = gfIn(t, tPay - 0.2) * (1 - emE(t, tCo - 0.4, tCo)), W = 640, H = 300;
  if (kw > 0.01) { const inn = `${dzT(40, 100, '소유물 스탯', 32, '#9FB4D0', { a: 'start', w: 800 })}${dzT(W - 40, 100, 'S급', 40, '#FFE14A', { a: 'end' })}${dzT(40, 170, '내면 잔여량', 32, '#9FB4D0', { a: 'start', w: 800 })}${dzT(W - 40, 170, '02%', 40, '#FF6A5A', { a: 'end' })}${dzT(40, 240, '상태 이상', 32, '#9FB4D0', { a: 'start', w: 800 })}${dzT(W - 40, 240, '할부 노예 (퇴사 불가)', 32, '#FF9A6A', { a: 'end', w: 900 })}`;
    g += dzWin(760, 300, W, H, '상태창', inn, { sc: kw, col: '#FFD24A' }); }
  // 쇠사슬 목줄: 제로 목 → 회사 책상
  const kl = clamp((t - tUp) / 0.6, 0, 1);
  if (kl > 0.01) { const nx = zx, ny = zy - 255 * zs, n = 16; let ch = '';
    const P = u => [lerp(nx + 46, 1720, u), lerp(ny, 640, u) + 50 * Math.sin(u * Math.PI) * (1 - drag)];
    for (let i = 0; i < n * kl; i++) { const u = i / n, [x, y] = P(u), [x2, y2] = P(u + 0.01), an = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI;
      ch += i % 2 ? `<path d="M${f1(x - 16 * Math.cos(an * Math.PI / 180))} ${f1(y - 16 * Math.sin(an * Math.PI / 180))} L${f1(x + 16 * Math.cos(an * Math.PI / 180))} ${f1(y + 16 * Math.sin(an * Math.PI / 180))}" stroke="#141414" stroke-width="14" stroke-linecap="round"/><path d="M${f1(x - 16 * Math.cos(an * Math.PI / 180))} ${f1(y - 16 * Math.sin(an * Math.PI / 180))} L${f1(x + 16 * Math.cos(an * Math.PI / 180))} ${f1(y + 16 * Math.sin(an * Math.PI / 180))}" stroke="#A8B0BC" stroke-width="7" stroke-linecap="round"/>`
        : `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="24" ry="13" fill="none" stroke="#141414" stroke-width="12" transform="rotate(${f1(an)} ${f1(x)} ${f1(y)})"/><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="24" ry="13" fill="none" stroke="#A8B0BC" stroke-width="6" transform="rotate(${f1(an)} ${f1(x)} ${f1(y)})"/>`; }
    g += `<ellipse cx="${f1(nx)}" cy="${f1(ny)}" rx="${f1(52 * zs)}" ry="${f1(16 * zs)}" fill="none" stroke="#141414" stroke-width="16"/><ellipse cx="${f1(nx)}" cy="${f1(ny)}" rx="${f1(52 * zs)}" ry="${f1(16 * zs)}" fill="none" stroke="#A8B0BC" stroke-width="8"/>` + ch; }
  g += roStamp(zx, zy - 600 * zs, 0.9, '목줄', clamp((t - tLeash) / 0.3, 0, 1), '#E5484D', -8, '#FFF8EA');
  return { g, cam: [lerp(960, 1080, drag), 540, 1] }; };

/* a12~a13: 복사기 — 복사본의 복사본의 복사본, '정상적인 어른' 템플릿 */
EM.fccopy = (t, lt, a) => { const s0 = emS0('fccopy'), L12 = emL1('a12'), L13 = emL1('a13');
  const tC = [dzAt('a12', ['복사본'], 0.4), dzAt('a12', ['복사본'], 0.4) + 0.55, dzAt('a12', ['복사본'], 0.55) + 1.1], tMut = dzAt('a12', ['중얼', '중활', '이유'], 0.8);
  const tReal = dzAt('a13', ['진짜'], 0.1), tCat = dzAt('a13', ['카탈로그'], 0.35), tNorm = dzAt('a13', ['정상'], 0.5), tTpl = dzAt('a13', ['템플릿', '템플'], 0.65), tDup = dzAt('a13', ['복제'], 0.8);
  let g = fcOfficeRoom(t) + `<rect x="-400" y="-300" width="2720" height="1680" fill="#FFFFFF" opacity=".3"/>`;
  const part2 = emE(t, L13.t0 - 0.3, L13.t0 + 0.2);
  if (part2 < 1) { let p1 = '';
    // 복사기
    p1 += `<rect x="260" y="560" width="360" height="280" rx="16" fill="#DCE2EA" ${snK(7)}/><rect x="240" y="520" width="400" height="60" rx="12" fill="#B8C2CE" ${snK(6)}/><rect x="560" y="640" width="120" height="16" rx="6" fill="#F4F4F8" ${snK(4)}/><circle cx="300" cy="620" r="12" fill="#3DD68C"/>`;
    p1 += shadow(170, 957, 80, 0.3) + fcZ({ t, seed: 26, x: 170, y: 955, s: 0.82, turn: 0.5, look: [0.9, 0], ex: emEx('z멍'), pose: A2.pose({ hR: [300, 330] }) });
    tC.forEach((tt, i) => { const k = gfIn(t, tt); if (k <= 0.01) return; const x = 880 + i * 330, op = [0.85, 0.55, 0.28][i];
      p1 += `<g transform="translate(${x} 430) scale(${f1(Math.min(1.04, k))})"><rect x="-140" y="-190" width="280" height="380" rx="8" fill="#FFFFFF" ${snK(6)}/><g opacity="${op}">${fcZ({ t, seed: 27 + i, x: 0, y: 160, s: 0.55, turn: 0, look: [0, 0], ex: emEx('z멍'), pose: A2.pose({}) })}</g>${dzT(0, -150, '복사본', 28, '#5A6470', { w: 800 })}</g>` + (i < 2 && t > tC[i + 1] - 0.3 ? `<path d="M${x + 150} 430 H${x + 180}" stroke="#5A4632" stroke-width="10" stroke-linecap="round"/>` : ''); });
    const [ax, ay] = gfAbove(170, 955, 0.82, 0, -70); p1 += gfEmote(t, tMut, ax, ay, 'dots', { hold: 1.2 });
    g += `<g opacity="${f1(1 - part2)}">${p1}</g>`; }
  if (part2 > 0.01) { let p2 = '';
    // 진짜 삶(사진) → 흐려진다
    const kr = gfIn(t, tReal) * (1 - emE(t, tCat - 0.2, tCat + 0.3));
    if (kr > 0.01) p2 += `<g transform="translate(300 380) rotate(-5) scale(${f1(kr)})"><rect x="-160" y="-130" width="320" height="260" rx="8" fill="#FFFFFF" ${snK(6)}/><rect x="-140" y="-110" width="280" height="180" fill="#9ED0E8"/><circle cx="70" cy="-60" r="28" fill="#FFE14A"/><path d="M-140 70 L-60 -10 L0 40 L60 -20 L140 70 Z" fill="#6AB87A"/>${dzT(0, 112, '진짜 삶', 30, '#2A2418')}</g>`;
    // 템플릿(본뜨기 판) → 똑같은 어른들이 찍혀 나온다
    const kt = gfIn(t, tNorm - 0.1);
    if (kt > 0.01) p2 += `<g transform="translate(960 250) scale(${f1(kt)})"><rect x="-260" y="-110" width="520" height="220" rx="14" fill="#F2D27A" ${snK(7)}/>${dzT(0, -40, '정상적인 어른', 48, '#2A2418')}${dzT(0, 30, '템플릿', 36, '#8A5A12')}<path d="M-200 74 H200" stroke="#8A5A12" stroke-width="6" stroke-dasharray="10 10"/></g>` + roChip(960, 90, '카탈로그가 정해 준', gfIn(t, tCat), { fs: 38, bg: '#FFFFFF' });
    const nd = clamp((t - tDup) / 1.2, 0, 1) * 9 + (t > tTpl ? 1 : 0);
    for (let i = 0; i < Math.floor(nd); i++) { const x = 300 + (i % 5) * 330, y = 955 - Math.floor(i / 5) * 0; if (i >= 5) break; p2 += shadow(x, y + 2, 60, 0.25) + fcZ({ t, seed: 30, x, y, s: 0.62, turn: 0, look: [0, 0], ex: emEx('z멍'), pose: A2.pose({}) }); }
    g += `<g opacity="${f1(part2)}">${p2}</g>` + roChip(960, 455, '복제', gfIn(t, tDup), { fs: 46, bg: '#E6DCFF' }); }
  return { g, cam: [960, 540, 1] }; };
