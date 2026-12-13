/* 센 편 제4장(현실 연결 · 클라이맥스): 세 갈래(d1~d2) → 주머니 속 카드(d3) → 내일도 출근(d4~d5) → 입는 옷과 달라붙는 옷(d6) → 마지막 선(d7~d8) → 괄호 밖(d9~d11) → 빈 이름 카드(d12).
   작품 인물은 그리지 않는다. 제로(작업복 · 정장), 관리자, 빈칸이, 도장이. */
const snCard = (x, y, s, rot, txt, o = {}) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(s)})"><rect x="-200" y="-116" width="400" height="240" rx="16" fill="#000" opacity=".18"/><path d="M-206 -122 H206 V104 Q150 124 100 110 Q20 130 -80 112 Q-150 126 -206 108 Z" fill="${o.bg || '#FFD3DE'}" ${snK(7)}/><path d="M-150 -122 L-110 -20 M60 -122 L20 0 M206 -40 L110 20" stroke="#E7AEBE" stroke-width="4" fill="none" opacity="${o.blank ? 0 : 0.8}"/>${txt ? dzT(0, 20, txt, o.fs || 78, o.col || '#5A2A3A', { serif: 1 }) : `<path d="M-130 30 H130" stroke="#B88A98" stroke-width="8" stroke-linecap="round" stroke-dasharray="34 18"/>`}${o.sub ? dzT(0, -66, o.sub, 30, '#A06A7A', { w: 800 }) : ''}<path d="M130 -86 q14 -22 28 0 q-14 22 -28 0 M150 -100 v-16 M150 -72 v16 M134 -86 h-14 M166 -86 h14" stroke="#F2B72E" stroke-width="6" fill="none" stroke-linecap="round" opacity="${o.blank ? 0 : 1}"/></g>`;
const snSky = (k = 1) => `<rect x="-400" y="-300" width="2720" height="1680" fill="url(#snDusk)" opacity="${f1(k)}"/>`;

/* d1~d2: 먹히지도, 괴물이 되지도 않고 나왔다. 마법도 초능력도 아니다 */
EM.snex = (t, lt, a) => { const s0 = emS0('snex'), L1 = emL1('d1'), L2 = emL1('d2');
  const tHaku = dzAt('d1', ['하쿠', '학후'], 0.2), tEaten = dzAt('d1', ['먹히'], 0.34), tGao = dzAt('d1', ['가오', '가우', '가온'], 0.46), tMon = dzAt('d1', ['괴물'], 0.58), tOut = dzAt('d1', ['빠져', '온천장'], 0.8), tMagic = dzAt('d2', ['마법'], 0.3), tPower = dzAt('d2', ['초능력'], 0.5), tNot = dzAt('d2', ['아닙', '아닌'], 0.88);
  let g = snColdBg(t);
  // 왼쪽 길: 관리자 / 오른쪽 길: 빈칸이 / 가운데: 나가는 문
  const kh = gfIn(t, tHaku - 0.15), kg = gfIn(t, tGao - 0.15), lit = emE(t, tOut - 0.2, tOut + 0.4), p2 = emE(t, L2.t0 - 0.3, L2.t0 + 0.2);
  g += `<ellipse cx="960" cy="640" rx="320" ry="420" fill="url(#snGoldG)" opacity="${f1(0.45 * lit)}"/><rect x="830" y="330" width="260" height="570" rx="16" fill="${lit > 0.5 ? '#DFF5E4' : '#141C28'}" ${snK(8)}/><rect x="856" y="356" width="208" height="544" rx="8" fill="${lit > 0.5 ? '#FFFDF0' : '#0A1018'}"/><rect x="860" y="262" width="200" height="56" rx="10" fill="${lit > 0.5 ? '#3FA66A' : '#3A4652'}" ${snK(5)}/>${dzT(960, 302, '나가는 문', 32, '#fff', { w: 800 })}`;
  if (kh > 0.01) g += `<g opacity="${f1(clamp(kh, 0, 1) * (1 - 0.55 * p2))}">` + shadow(360, 932, 80, 0.3) + snMgr({ t, seed: 51, x: 360, y: 930, s: 0.8 * clamp(kh, 0, 1.05), turn: 0.3, look: [0.4, 0.1], ex: emEx('z멍'), pose: A2.pose({}), noBlink: true }) + (kh > 0.9 ? snIdCard(360, 930, 0.8, '대리', '') : '') + `</g>` + roChip(360, 420, '시스템에 먹힘', gfIn(t, tEaten) * (1 - p2), { fs: 38, bg: '#E8ECEF' });
  if (kg > 0.01) g += `<g opacity="${f1(1 - 0.55 * p2)}">` + shadow(1560, 934, 90, 0.3) + snBlank(1560, 930, 1.05 * clamp(kg, 0, 1.05), t, { q: 0.5 }) + `</g>` + roChip(1560, 420, '괴물이 됨', gfIn(t, tMon) * (1 - p2), { fs: 38, bg: '#E8ECEF' });
  // 제로(작업복): 가운데 문으로 걸어 나간다
  const wk = emE(t, tOut - 0.3, tOut + 1.0) * (1 - p2), zx = lerp(960, 960, wk), zy = 940 - 20 * wk, zs = lerp(0.9, 0.72, wk);
  g += shadow(zx, zy + 2, 90 * zs, 0.35) + snWorker({ t, seed: 52, x: zx, y: zy, s: zs, turn: 0, look: [0, wk > 0.2 ? -0.5 : 0.1], ex: emEx(t < tOut ? 'z의심' : p2 > 0.5 ? 'z의심' : 'z결심'), pose: wk > 0.02 && wk < 0.98 ? walkPose(t * 7, 0.5) : A2.pose({}) });
  g += roChip(960, 190, '어떻게 빠져나왔나?', gfIn(t, tOut + 0.3) * (1 - p2), { fs: 44, bg: '#FFF3C4' });
  // d2: 마법 · 초능력 카드에 X
  [['마법', 560, tMagic, '#B9A0E0', `<path d="M-50 40 L40 -50" ${snK(12)}/><path d="M40 -50 l10 -30 l12 28 l30 4 l-24 18 l8 30 l-26 -16 l-26 16 l8 -30 Z" fill="#FFE14A" ${snK(5)}/>`], ['초능력', 1360, tPower, '#8FD3C8', `<path d="M10 -80 L-40 0 H0 L-16 70 L50 -20 H8 Z" fill="#FFE14A" ${snK(6)}/>`]].forEach(([nm, x, tt, col, icon]) => { const k = gfIn(t, tt - 0.1) * p2;
    if (k > 0.01) g += `<g transform="translate(${x} 480) scale(${f1(k)})"><rect x="-170" y="-220" width="340" height="440" rx="22" fill="#FFF8EA" ${snK(8)}/><rect x="-146" y="-196" width="292" height="230" rx="16" fill="${col}"/><g transform="translate(0 -80)">${icon}</g>${dzT(0, 110, nm, 70, '#1E120C')}${dzT(0, 168, '각성', 30, '#8A6A4A', { w: 800 })}</g>` + roX(x, 480, 1.6, clamp((t - tNot) / 0.3, 0, 1)); });
  const sh = gfShake(t, tNot, 10, 0.3); return { g, cam: [960 + sh[0], 540 + sh[1], 1] }; };

/* d3: 옛 옷 주머니 속 송별 카드 */
EM.snpk = (t, lt, a) => { const s0 = emS0('snpk'), L = emL1('d3');
  const tOld = dzAt('d3', ['옛날', '옷'], 0.16), tPocket = dzAt('d3', ['주머니'], 0.24), tCardW = dzAt('d3', ['송별', '카드'], 0.32), tFriends = dzAt('d3', ['친구'], 0.46), tText = dzAt('d3', ['치히로', '치희로', '잘'], 0.58), tKeep = dzAt('d3', ['끝까지'], 0.8), tNever = dzAt('d3', ['잊지'], 0.88);
  const warm = emE(t, tCardW, tCardW + 1.2);
  let g = snColdBg(t) + (warm > 0.01 ? `<g opacity="${f1(warm)}">${snSky(1)}<rect x="-400" y="900" width="2720" height="500" fill="#7CC68A"/>${gfRays(t, 1250, 430, 900, '#FFF3C4', 16, 0.22)}</g>` : '');
  // 접어 둔 옛 옷(주황 티)과 주머니
  const kc = gfIn(t, tOld - 0.2), out = easeInOut(clamp((t - tCardW + 0.2) / 0.8, 0, 1));
  if (kc > 0.01) g += `<g transform="translate(520 660) rotate(-4) scale(${f1(kc)})"><path d="M-210 -150 L-110 -190 Q0 -150 110 -190 L210 -150 L250 -40 L170 0 L160 190 H-160 L-170 0 L-250 -40 Z" fill="#F08A3C" ${snK(8)}/><path d="M-110 -190 Q0 -110 110 -190" fill="none" ${snK(7)}/><rect x="20" y="10" width="130" height="130" rx="12" fill="#E07A2C" ${snK(6)}/><path d="M20 30 H150" stroke="#141414" stroke-width="5" stroke-dasharray="10 8"/></g>` + roChip(520, 380, '옛날 옷', gfIn(t, tOld) * (1 - emE(t, tText - 0.3, tText)), { fs: 38 }) + gfRing(t, tPocket, 605, 730, 40, 220, '#FFE14A', 10, 0.4);
  // 카드: 주머니에서 나와 화면 가운데로
  const cx = lerp(605, 1250, out), cy = lerp(730, 470, out) - 120 * Math.sin(out * Math.PI), cs = lerp(0.2, 1.5, out);
  if (t > tCardW - 0.2) g += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(480 * out)}" fill="url(#snGoldG)" opacity="${f1(0.55 * out)}"/>` + snCard(cx, cy, cs, lerp(-20, -4, out), t > tText - 0.1 ? '치히로, 잘 지내' : '', { fs: 50, sub: t > tFriends ? '친구들이' : '' });
  // 제로(작업복): 카드를 본다
  const zx = 250, zy = 950, zs = 0.7; g += shadow(zx, zy + 2, 74, 0.3) + snWorker({ t, seed: 53, x: zx, y: zy, s: zs, turn: 0.4, look: [0.9, -0.3], ex: emEx(t < tCardW ? 'z멍' : t < tKeep ? 'z울먹' : 'z히죽'), pose: t > tKeep ? A2.pose({ hL: [170, 300], hR: [230, 300] }) : A2.pose({}) });
  // 번호가 깨지고 본명이 돌아온다
  const kb = clamp((t - tNever) / 0.3, 0, 1);
  const over = snToast(132, '등록 코드: #1000', gfIn(t, s0 + 0.4) * (1 - kb), '#6FE3FF') + (kb > 0 ? `<g transform="translate(70 132)" opacity="${f1(1 - kb)}"><path d="M40 0 l30 30 l-20 14 l34 22 M210 0 l-26 34 l22 12 l-30 20" stroke="#fff" stroke-width="5" fill="none"/></g>` : '') + snToast(132, '본명 복구: 치히로', gfIn(t, tNever + 0.2), '#3FD6A6');
  const sh = gfShake(t, tNever + 0.2, 8, 0.25);
  return { g: g + gfRing(t, tNever + 0.2, 250, 600, 60, 400, '#3FD6A6', 12, 0.4), over, cam: [960 + sh[0], 540 + sh[1], lerp(1, 1.04, warm)] }; };

/* d4~d5: 때려치우라는 말이 아니다. 내일도 출근한다 */
EM.snre = (t, lt, a) => { const s0 = emS0('snre'), L4 = emL1('d4'), L5 = emL1('d5');
  const tQuit = dzAt('d4', ['때려', '회사를'], 0.34), tSelf = dzAt('d4', ['자아'], 0.5), tIrr = dzAt('d4', ['무책임'], 0.68), tNot = dzAt('d4', ['아닙', '아닌'], 0.92), tTmr = dzAt('d5', ['내일'], 0.2), tGo = dzAt('d5', ['출근'], 0.42), tCoal = dzAt('d5', ['석탄'], 0.62), tEat = dzAt('d5', ['먹고'], 0.84);
  const p2 = emE(t, L5.t0 - 0.3, L5.t0 + 0.3);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#C9D2DA"/><rect x="-400" y="900" width="2720" height="500" fill="#8E9AA4"/>` + Array.from({ length: 8 }, (_, i) => `<rect x="${-80 + i * 270}" y="80" width="240" height="470" rx="6" fill="#DCE4EA" stroke="#A8B4BE" stroke-width="5"/>`).join('');
  if (p2 > 0.01) g += `<g opacity="${f1(p2)}"><rect x="-400" y="-300" width="2720" height="1200" fill="#F7D9B0"/><circle cx="300" cy="300" r="110" fill="#FFF3C4"/><rect x="-400" y="900" width="2720" height="500" fill="#9AA4AC"/><g transform="translate(160 -40) scale(1.0)">${snTower(1420, 900, t, 0)}</g></g>`;
  // 제로(정장)
  const wk = emE(t, tGo - 0.2, tCoal - 0.25) * p2, zx = lerp(520, 800, wk), zy = 940, zs = 0.86, carry = t > tCoal - 0.2 && p2 > 0.5;      // 석탄은 멈춰 서서 두 손으로 든다(떠 있었다)
  g += shadow(zx, zy + 2, 86, 0.35) + snSuit({ t, seed: 54, x: zx, y: zy, s: zs, turn: 0.4, look: [0.8, 0], ex: emEx(p2 < 0.5 ? (t < tQuit ? 'z멍' : t < tNot ? 'z당황' : 'z의심') : t < tGo ? 'z하품' : 'z결심'), pose: wk > 0.02 && wk < 0.98 ? walkPose(t * 7, 0.7) : carry ? A2.pose({ hL: [262, 352], hR: [352, 352] }) : A2.pose({}) }) + snIdCard(zx, zy, zs, '김 대리', '', { dx: 10 });
  // d4: 확성기의 뻔한 말 → X
  if (p2 < 0.99) { const km = gfIn(t, tQuit - 0.3), no = clamp((t - tNot) / 0.3, 0, 1);
    g += `<g opacity="${f1(1 - p2)}">` + (km > 0.01 ? `<g transform="translate(1500 520) scale(${f1(km)})"><path d="M-40 -40 L120 -110 V110 L-40 40 Z" fill="#E5484D" ${snK(8)}/><rect x="-100" y="-40" width="70" height="80" rx="12" fill="#F4ECD8" ${snK(7)}/><path d="M-70 40 v70" ${snK(14)}/>${[0, 1, 2].map(i => `<path d="M${150 + i * 34} ${-60 - i * 22} q${24 + i * 8} ${60 + i * 22} 0 ${120 + i * 44}" stroke="#E5484D" stroke-width="9" fill="none" stroke-linecap="round" opacity="${f1(0.4 + 0.4 * Math.sin(t * 9 - i))}"/>`).join('')}</g>` : '') +
      (t > tQuit ? `<g transform="translate(1040 330) rotate(-3) scale(${f1(gfIn(t, tQuit))})"><rect x="-330" y="-110" width="660" height="220" rx="30" fill="#fff" ${snK(7)}/>${dzT(0, -16, '당장 때려치우고', 54, '#1E120C')}${t > tSelf ? dzT(0, 56, '자아를 찾으세요!', 54, '#1E120C') : ''}</g>` : '') + roX(1040, 330, 1.9, no) + roStamp(1040, 560, 1.0, '무책임한 소리', clamp((t - tIrr) / 0.25, 0, 1), '#E5484D', -5, '#FFF8EA') + `</g>`; }
  // d5: 알람 · 출근 · 석탄 = 밥
  if (p2 > 0.01) { g += roChip(520, 250, '내일 아침 7:00', gfIn(t, tTmr) * p2, { fs: 44, bg: '#FFF3C4' });
    const kcoal = gfIn(t, tCoal - 0.1), toRice = emE(t, tEat - 0.2, tEat + 0.3), hx = zx + 112, hy = zy - 205;
    if (kcoal > 0.01) g += `<g transform="translate(${f1(hx)} ${f1(hy)}) scale(${f1(kcoal)})"><g opacity="${f1(1 - toRice)}"><path d="M-40 10 l22 -34 l40 -8 l26 30 l-18 34 l-46 6 Z" fill="#0A0A0C" stroke="#3A3A44" stroke-width="5"/></g><g opacity="${f1(toRice)}"><path d="M-50 -6 Q0 60 50 -6 Z" fill="#fff" ${snK(6)}/><path d="M-44 -6 Q0 -60 44 -6 Z" fill="#FFFDF0" ${snK(6)}/><path d="M-10 -52 q6 -16 0 -30 M12 -52 q6 -16 0 -30" stroke="#B9C1C9" stroke-width="5" fill="none" stroke-linecap="round"/></g></g>` + roChip(hx + 150, hy - 90, toRice > 0.5 ? '= 먹고사는 일' : '석탄 나르기', kcoal, { fs: 38, bg: toRice > 0.5 ? '#DFF5E4' : '#E8ECEF' }); }
  const sh = gfShake(t, tNot, 10, 0.3); return { g, cam: [960 + sh[0], 540 + sh[1], 1] }; };

/* d6: 옷을 입고 일하는 것 / 옷이 피부에 달라붙는 것 */
EM.snwe = (t, lt, a) => { const s0 = emS0('snwe'), L = emL1('d6');
  const tCloth = dzAt('d6', ['옷을', '직급'], 0.14), tWear = dzAt('d6', ['입고'], 0.3), tSkin = dzAt('d6', ['피부'], 0.56), tStick = dzAt('d6', ['달라붙', '달라'], 0.66), tDiff = dzAt('d6', ['완전히', '다른'], 0.86);
  let g = snColdBg(t) + `<path d="M960 150 V900" stroke="#3A4E66" stroke-width="6" stroke-dasharray="20 16"/>`;
  // 왼쪽: 퇴근하면 벗어서 건다
  const offK = emE(t, tWear + 0.5, tWear + 1.1), kL = gfIn(t, tCloth - 0.1);
  g += snPanel(110, 150, 780, 760, '입고 일하는 것', gfIn(t, tWear - 0.1), '#8FD3A8') + snPanel(1030, 150, 780, 760, '달라붙어 버리는 것', gfIn(t, tStick - 0.1), '#FF7A6A');
  if (kL > 0.01) { const zx = 380, zy = 850, zs = 0.82; g += shadow(zx, zy + 2, 80, 0.3) + (offK > 0.5 ? emZ : snSuit)({ t, seed: 55, x: zx, y: zy, s: zs * clamp(kL, 0, 1.03), turn: 0.3, look: [0.6, 0], ex: emEx(offK > 0.5 ? 'z빵긋' : 'z기본'), pose: offK > 0.2 && offK < 0.8 ? A2.pose({ hR: [330, 280] }) : A2.pose({}) });
    if (offK < 0.5) g += snIdCard(zx, zy, zs, '김 대리', '', { dx: 10 });
    // 옷걸이
    g += `<path d="M700 330 V850 M640 850 H760" stroke="#9AA6B4" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M700 350 H640" stroke="#9AA6B4" stroke-width="10" stroke-linecap="round" fill="none"/>` + (offK > 0.5 ? `<g transform="translate(640 380) scale(${f1(gfIn(t, tWear + 0.9))})"><path d="M-70 0 L-30 -24 Q0 -6 30 -24 L70 0 L84 190 H-84 Z" fill="#44546E" stroke="#C9D2DA" stroke-width="6" stroke-linejoin="round"/><path d="M0 -8 V190" stroke="#141414" stroke-width="5"/><rect x="-30" y="60" width="64" height="44" rx="6" fill="#fff" ${snK(4)}/>${dzT(2, 92, '김 대리', 17, '#1E2A4A')}</g>` : '') + roChip(500, 240, '퇴근하면 벗는다', gfIn(t, tWear + 1.0), { fs: 36, bg: '#DFF5E4' }); }
  // 오른쪽: 옷 색이 얼굴까지 번지고 벗겨지지 않는다
  const kR = gfIn(t, tSkin - 0.2), spread = emE(t, tStick - 0.1, tStick + 1.2);
  if (kR > 0.01) { const zx = 1420, zy = 850, zs = 0.82, pull = Math.sin(t * 10) * 10 * (spread > 0.3 ? 1 : 0); g += shadow(zx, zy + 2, 80, 0.3) + snSuit({ t, seed: 56, x: zx, y: zy, s: zs * clamp(kR, 0, 1.03), turn: 0.3, look: [0.4, 0.3], ex: emEx(spread > 0.4 ? 'z당황' : 'z기본'), pose: spread > 0.3 ? A2.pose({ hL: [130 - pull, 300], hR: [270 + pull, 300] }) : A2.pose({}) });
    const hx = zx, hy = zy - 390 * zs, hr = 116 * zs;
    if (spread > 0.01) g += `<clipPath id="snHd"><circle cx="${f1(hx)}" cy="${f1(hy)}" r="${f1(hr - 4)}"/></clipPath><g clip-path="url(#snHd)"><rect x="${f1(hx - hr)}" y="${f1(hy + hr - 2 * hr * 0.62 * spread)}" width="${f1(2 * hr)}" height="${f1(2 * hr)}" fill="#2F3A4E" opacity=".86"/></g>` + [-1, 1].map(d => `<path d="M${f1(zx + d * 150 + d * pull)} ${f1(zy - 250)} l${d * 26} -10 M${f1(zx + d * 150 + d * pull)} ${f1(zy - 220)} l${d * 30} 0" stroke="#FF7A6A" stroke-width="6" stroke-linecap="round" opacity="${f1(spread)}"/>`).join('');
    g += (kR > 0.3 ? snIdCard(zx, zy, zs * clamp(kR, 0, 1.03), '김 대리', '', { dx: 10, cord: '#E5484D' }) : '') + roChip(1420, 240, '벗겨지지 않는다', gfIn(t, tStick + 0.6), { fs: 36, bg: '#FFE7DF', col: '#8A1A14' }); }
  g += roStamp(960, 520, 1.1, '다른 문제', clamp((t - tDiff) / 0.25, 0, 1), '#FFD24A', -5, '#141C28');
  const sh = gfShake(t, tDiff, 10, 0.3); return { g, cam: [960 + sh[0], 540 + sh[1], 1] }; };

/* d7~d8: 일은 거부하지 않았다. 다만 마지막 선은 넘겨주지 않았다 */
EM.snli = (t, lt, a) => { const s0 = emS0('snli'), L7 = emL1('d7'), L8 = emL1('d8');
  const tCon = dzAt('d7', ['계약서', '내밀'], 0.2), tNoRef = dzAt('d7', ['거부'], 0.42), tMop = dzAt('d7', ['바닥', '성실'], 0.66), tWash = dzAt('d7', ['씻겨', '오물'], 0.84), tNever = dzAt('d8', ['단', '순간'], 0.14), tSay = dzAt('d8', ['나는'], 0.3), tChi = dzAt('d8', ['치히로', '치의'], 0.5), tLine = dzAt('d8', ['마지막', '선만'], 0.66), tKeep = dzAt('d8', ['넘겨'], 0.88);
  const p2 = emE(t, L8.t0 - 0.3, L8.t0 + 0.2);
  let g = snRoom(t, 0.25);
  // 도장이(오른쪽): 계약서 → (d8) 보관함을 내민다
  const dx = 1560, dy = 950, ds = 0.9; g += shadow(dx, dy + 4, 96, 0.35) + snDojang(dx, dy, ds, t, { lookX: -1, eye: p2 > 0.5 ? 'narrow' : null, point: p2 > 0.5 ? [-120, -230] : [128, -170] });
  const kp = gfIn(t, tCon - 0.2) * (1 - emE(t, tMop - 0.4, tMop - 0.1));
  if (kp > 0.01) g += `<g transform="translate(1180 520) rotate(-4) scale(${f1(kp)})"><rect x="-130" y="-170" width="260" height="340" rx="6" fill="#EAD9B0" ${snK(6)}/>${snKan(0, -104, '契約書', 42, '#2A1A12')}${[0, 1, 2, 3].map(i => `<path d="M-90 ${-60 + i * 44} H${90 - i * 26}" stroke="#4A3626" stroke-width="6" stroke-linecap="round" opacity=".5"/>`).join('')}</g>`;
  // 제로(작업복): 고개를 끄덕 → 걸레질 → 큰 욕조를 닦는다
  const zx = lerp(620, 520, p2), zy = 950, zs = 0.88, mop = t > tMop - 0.1 && p2 < 0.5, sw = Math.sin(t * 9) * 40 * (mop ? 1 : 0);
  g += shadow(zx, zy + 2, 88, 0.35) + snWorker({ t, seed: 57, x: zx + sw * 0.2, y: zy, s: zs, turn: 0.4, look: [0.9, mop ? 0.5 : -0.1], ex: emEx(p2 > 0.5 ? 'z결심' : t < tNoRef ? 'z멍' : 'z결심'), pose: mop ? A2.pose({ hL: [250 + sw * 0.4, 330], hR: [300 + sw * 0.4, 380] }) : p2 > 0.5 ? A2.pose({ hL: [170, 300], hR: [230, 300] }) : A2.pose({}) });
  g += `<g transform="translate(${zx} ${zy - 232 * zs})"><rect x="-80" y="-32" width="160" height="64" rx="10" fill="#0E1A2A" stroke="#6FE3FF" stroke-width="5"/>${dzT(0, 14, '#1000', 38, '#6FE3FF')}</g>`;
  if (mop) { const mxp = zx + 160 + sw; g += `<path d="M${f1(zx + 84 + sw * 0.4)} ${zy - 190} L${f1(mxp)} ${zy - 16}" ${snK(11)} fill="none"/><rect x="${f1(mxp - 60)}" y="${zy - 26}" width="120" height="26" rx="10" fill="#F4ECD8" ${snK(5)}/>` + [0, 1, 2].map(i => gfTwinkle(t, zx + 200 + i * 90, zy - 20 - (i % 2) * 14, 12, i, '#BFEFFF')).join('');
    const kw = gfIn(t, tWash - 0.15), clean = emE(t, tWash, tWash + 1.2);
    if (kw > 0.01) g += `<g transform="translate(1050 950) scale(${f1(kw)})"><path d="M-190 -170 H190 L160 0 H-160 Z" fill="#B5793A" ${snK(7)}/><path d="M-190 -170 H190" stroke="#8ED4E8" stroke-width="16" stroke-linecap="round"/><path d="M-150 -220 q40 -70 110 -40 q50 -50 110 0 q60 10 40 60 H-150 Z" fill="#6A4A2A" ${snK(6)} opacity="${f1(1 - clean)}"/>${clean > 0.5 ? [-80, 0, 90].map((x, i) => gfTwinkle(t, x + 1050 - 1050, -230 - i * 20, 16, i, '#FFE14A')).join('') : ''}</g>`; }
  g += roChip(620, 330, '일은 거부하지 않았다', gfIn(t, tNoRef) * (1 - p2), { fs: 40, bg: '#DFF5E4' });
  // d8: 바닥의 선. 이름 카드는 가슴에
  if (p2 > 0.01) { const kl = prog(t, tLine - 0.2, tLine + 0.4), glow = 0.6 + 0.4 * Math.sin(t * 6);
    g += snCard(zx + 10, zy - 250 * zs - 40, 0.34 * gfIn(t, tChi - 0.2), -6, '치히로', { fs: 96 }) + emSay(t, tSay, zx + 190, zy - 590 * zs, '나는 치히로다', { hold: Math.max(1.5, L8.t1 - tSay), size: 46 });
    if (kl > 0.01) g += `<ellipse cx="1010" cy="820" rx="44" ry="${f1(170 * kl)}" fill="url(#snRedG)" opacity=".7"/><path d="M1010 ${f1(940 - 250 * kl)} V940" stroke="#FF5A4A" stroke-width="16" stroke-linecap="round" opacity="${f1(glow)}"/>` + roChip(1010, 620, '마지막 선', gfIn(t, tLine + 0.1), { fs: 44, bg: '#FFE7DF', col: '#8A1A14' });
    g += roX(dx - 168 * ds, dy - 258 * ds - 10, 0.7, clamp((t - tKeep) / 0.3, 0, 1)); }
  const sh = gfShake(t, tKeep, 10, 0.3); return { g, cam: [960 + sh[0], 540 + sh[1], lerp(1, 1.05, p2)] }; };

/* d9~d11: 역할을 괄호 밖으로 → 주머니 속 카드 → 이름인가 '센'인가 */
EM.snq = (t, lt, a) => { const s0 = emS0('snq'), L9 = emL1('d9'), L10 = emL1('d10'), L11 = emL1('d11');
  const roles = [['직장', dzAt('d9', ['직장'], 0.02), 400, 300], ['직급', dzAt('d9', ['직급'], 0.14), 1500, 280], ['연봉', dzAt('d9', ['연봉'], 0.26), 330, 620], ['부모', dzAt('d9', ['부모'], 0.5), 1640, 810], ['배우자', dzAt('d9', ['배우자', '배우'], 0.6), 420, 860]], tOutW = dzAt('d9', ['괄호', '밖으로'], 0.8);
  const tPocket = dzAt('d10', ['주머니'], 0.16), tReal = dzAt('d10', ['진짜', '이름'], 0.5), tCardW = dzAt('d10', ['카드'], 0.72), tToday = dzAt('d11', ['오늘'], 0.02), tName = dzAt('d11', ['이름으로', '이름'], 0.32), tOr = dzAt('d11', ['아니면'], 0.5), tSen = dzAt('d11', ['센으로', '센'], 0.8);
  const p3 = emE(t, L11.t0 - 0.3, L11.t0 + 0.3), dusk = emE(t, L10.t0, L11.t0);
  let g = snColdBg(t) + `<g opacity="${f1(0.55 * dusk)}">${snSky(1)}</g><rect x="-400" y="900" width="2720" height="500" fill="#0A1420" opacity="${f1(1 - 0.4 * dusk)}"/>`;
  const out = emE(t, tOutW - 0.1, tOutW + 0.6);
  // 큰 괄호
  const kb = gfIn(t, tOutW - 0.3) * (1 - p3);
  if (kb > 0.01) g += `<g opacity="${f1(clamp(kb, 0, 1))}" fill="none" stroke="#FFE14A" stroke-width="18" stroke-linecap="round"><path d="M760 250 Q650 600 760 950"/><path d="M1160 250 Q1270 600 1160 950"/></g>`;
  roles.forEach(([nm, tt, x, y], i) => { const k = gfIn(t, tt) * (1 - p3), sx = lerp(lerp(960 + (i % 2 ? 110 : -110), x, 0), x, 1), px = lerp(i % 2 ? 1230 : 690, x, out), py = lerp(420 + Math.floor(i / 2) * 150, y, out); g += roChip(px, py, nm, k * (1 - 0.75 * emE(t, tCardW - 0.5, tCardW - 0.1)), { fs: 46, bg: out > 0.5 ? '#3A4652' : '#fff', col: out > 0.5 ? '#B9C1C9' : '#1E2A4A' }); });
  // 제로(정장 → 괄호 안에 혼자)
  const zx = lerp(960, 560, p3), zy = 950, zs = 0.9;
  g += shadow(zx, zy + 2, 90, 0.35) + (out > 0.6 ? emZ : snSuit)({ t, seed: 58, x: zx, y: zy, s: zs, turn: p3 > 0.5 ? 0.2 : 0, look: t > tPocket && p3 < 0.5 ? [0.4, 0.9] : [0, 0], ex: emEx(out < 0.6 ? 'z멍' : t < tPocket ? 'z의심' : p3 > 0.5 ? 'z의심' : 'z멍'), pose: t > tCardW - 0.2 && p3 < 0.5 ? A2.pose({ hR: [300, 330] }) : A2.pose({}) });
  if (out < 0.6) g += snIdCard(zx, zy, zs, '김 대리', '', { dx: 10 });
  // 주머니가 빛나고, 이름 칸이 빈 카드가 올라온다
  const kpk = emE(t, tPocket - 0.1, tPocket + 0.4) * (1 - p3), up = easeInOut(clamp((t - tCardW + 0.2) / 0.7, 0, 1)) * (1 - p3);
  if (kpk > 0.01) g += `<circle cx="${f1(zx + 60)}" cy="${f1(zy - 190)}" r="${f1(90 + 10 * Math.sin(t * 6))}" fill="url(#snGoldG)" opacity="${f1(0.8 * kpk)}"/>`;
  if (up > 0.01) g += snCard(lerp(zx + 60, 1420, up), lerp(zy - 190, 500, up), lerp(0.15, 1.15, up), -4, '', { blank: 1, sub: '진짜 내 이름', bg: '#FFF3D0' });
  // d11: 두 장의 카드
  if (p3 > 0.01) { const kN = gfIn(t, tName - 0.2), kS = gfIn(t, tSen - 0.2);
    g += `<g opacity="${f1(p3)}">` + snCard(1080, 420, 0.95 * kN, -4, '', { blank: 1, sub: '당신의 이름', bg: '#FFF3D0' }) + (kS > 0.01 ? `<g transform="translate(1560 620) rotate(5) scale(${f1(kS)})"><rect x="-190" y="-110" width="380" height="220" rx="14" fill="#0E1A2A" stroke="#6FE3FF" stroke-width="8"/>${dzT(0, -40, '누군가 붙여 준 이름', 28, '#8FB4D8', { w: 800 })}${dzT(0, 50, '센 #1000', 78, '#6FE3FF')}</g>` : '') + (t > tOr ? dzT(1330, 560, '?', 150, '#FFE14A', { w: 900, op: gfIn(t, tOr) > 0.5 ? 1 : 0 }) : '') + `</g>` + roChip(960, 150, '오늘 하루', gfIn(t, tToday) * p3, { fs: 46, bg: '#FFF3C4' }); }
  return { g, cam: [960, 540, lerp(1, 1.04, emE(t, L10.t0, L10.t1))] }; };

/* d12: 끝 카드. 노을 진 들길을 걸어가는 뒷모습 + 빈 이름 카드 */
EM.snend = (t, lt, a) => { const s0 = emS0('snend'), k1 = gfIn(t, s0 + 0.5), k2 = gfIn(t, s0 + 1.3), wk = emE(t, s0, s0 + 4.5);
  let g = snSky(1) + `<circle cx="1500" cy="640" r="150" fill="#FFF3C4" opacity=".9"/><circle cx="1500" cy="640" r="330" fill="url(#snGoldG)" opacity=".5"/><path d="M-400 720 Q400 640 960 700 Q1500 760 2320 680 V1400 H-400 Z" fill="#6FBF8A"/><path d="M-400 800 Q500 740 960 800 Q1500 860 2320 790 V1400 H-400 Z" fill="#4FA873"/><path d="M700 1100 Q880 860 1180 740 L1260 760 Q1040 900 980 1100 Z" fill="#E9D9A8" opacity=".85"/>` + Array.from({ length: 26 }, (_, i) => `<path d="M${f1(stR(i, 71) * 1920)} ${f1(820 + stR(i, 72) * 220)} q-4 -22 -12 -34 M${f1(stR(i, 71) * 1920 + 6)} ${f1(820 + stR(i, 72) * 220)} q4 -24 12 -36" stroke="#2E7D4A" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('');
  // 뒷모습(작게, 멀어진다)
  const zx = lerp(900, 1130, wk), zy = lerp(960, 800, wk), zs = lerp(1.9, 1.05, wk);
  g += shadow(zx, zy + 44 * zs, 40 * zs, 0.25) + snMini(zx, zy, zs, { col: EM_TEE, face: 'none', arm: 0.2 * Math.sin(t * 5), leg: Math.sin(t * 5) * 0.7 }) + `<g transform="translate(${f1(zx + 40 * zs)} ${f1(zy - 26 * zs)}) rotate(12) scale(${f1(zs * 0.5)})"><rect x="-26" y="-16" width="52" height="34" rx="5" fill="#FFF3D0" ${snK(4)}/></g>`;
  if (k1 > 0.01) g += `<g transform="translate(700 260) scale(${f1(k1)})">${dzBrush(0, 40, '오늘, 당신의 이름은?', 120, '#143A44')}</g>`;
  if (k2 > 0.01) g += snCard(520, 520, 0.8 * k2, -5, '', { blank: 1, sub: '이름', bg: '#FFF3D0' });
  return { g, cam: [960, 540, lerp(1.04, 1, wk)] }; };
