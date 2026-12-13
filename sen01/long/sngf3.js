/* 센 편 제2장(전개 2): 노동 소외(b1~b3) → 이름을 빼앗는 메커니즘(b4~b6) → 강의 주인이 관리자가 되기까지(b7~b11) → 명함(b12~b14) → 거울(b15~b16).
   하쿠의 모습은 그리지 않는다. 우리 캐릭터 '관리자'(셔츠에 사원증을 건 스틱맨). 이름은 내레이션 · 자막 · 팻말 글자로만. */
const snMgr = emC({ vest: '#DDE3E8', tee: false });
// 사원증(목줄 + 카드). 캐릭터 좌표(가슴)에서 세계 좌표로
const snIdCard = (x, y, s, l1, l2, o = {}) => { const cx = x + (o.dx || 0) * s, cy = y - 205 * s, hw = l2 ? 104 : 58; /* 둘째 줄이 있으면 넓은 카드(글자가 카드 밖으로 나갔다) */ return `<path d="M${f1(x - 30 * s)} ${f1(y - 300 * s)} L${f1(cx)} ${f1(cy - 40 * s)} L${f1(x + 30 * s)} ${f1(y - 300 * s)}" fill="none" stroke="${o.cord || '#2E6FD8'}" stroke-width="${f1(7 * s)}" stroke-linejoin="round"/><g transform="translate(${f1(cx)} ${f1(cy)}) scale(${f1(s)})"><rect x="${-hw}" y="-40" width="${2 * hw}" height="${l2 ? 92 : 84}" rx="10" fill="${o.bg || '#fff'}" ${snK(5)}/><rect x="${-hw}" y="-40" width="${2 * hw}" height="20" rx="8" fill="${o.cord || '#2E6FD8'}"/>${dzT(0, 8, l1, 28, o.col || '#1E2A4A')}${l2 ? dzT(0, 38, l2, 22, '#5A6774', { w: 800 }) : ''}</g>`; };
const snGear = (x, y, r, rot, fill, n = 10) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)})">${Array.from({ length: n }, (_, i) => `<rect x="${f1(-r * 0.16)}" y="${f1(-r * 1.2)}" width="${f1(r * 0.32)}" height="${f1(r * 0.4)}" rx="${f1(r * 0.06)}" fill="${fill}" ${snK(5)} transform="rotate(${i * 360 / n})"/>`).join('')}<circle r="${r}" fill="${fill}" ${snK(6)}/><circle r="${f1(r * 0.36)}" fill="#141C28" ${snK(5)}/></g>`;
const snColdBg = (t, floor = 900) => `<rect x="-400" y="-300" width="2720" height="1680" fill="url(#snCold)"/>` + Array.from({ length: 13 }, (_, i) => `<path d="M${i * 160} 0 V1080" stroke="#6FE3FF" stroke-width="2" opacity=".05"/>`).join('') + `<rect x="-400" y="${floor}" width="2720" height="600" fill="#0A1420"/><path d="M-400 ${floor} H2320" stroke="#24405A" stroke-width="6"/>`;
const snPanel = (x, y, w, h, title, k, col = '#6FE3FF') => k <= 0.01 ? '' : `<g opacity="${f1(clamp(k * 2, 0, 1))}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="#0B1626" fill-opacity=".9" stroke="${col}" stroke-width="5"/>${dzT(x + 30, y + 52, title, 36, col, { a: 'start', w: 800 })}</g>`;

/* b1~b3: 노동 소외 */
EM.snali = (t, lt, a) => { const s0 = emS0('snali'), L1 = emL1('b1'), L2 = emL1('b2'), L3 = emL1('b3');
  const tYear = dzAt('b1', ['1844', '천팔백', '1천'], 0.16), tBook = dzAt('b1', ['경제학', '수고'], 0.26), tSys = dzAt('b1', ['자본주의', '시스템'], 0.42), tBreak = dzAt('b1', ['망가'], 0.56), tAli = dzAt('b1', ['노동', '소외'], 0.78);
  const tWork = dzAt('b3', ['일을', '인간이'], 0.06), tReal = dzAt('b3', ['실현'], 0.2), tNot = dzAt('b3', ['아니라'], 0.3), tMach = dzAt('b3', ['거대한', '기계'], 0.4), tSwap = dzAt('b3', ['대체'], 0.5), tPart = dzAt('b3', ['부속', '부소'], 0.6), tSelf = dzAt('b3', ['자기', '자신'], 0.76), tCut = dzAt('b3', ['단절'], 0.86);
  let g = snColdBg(t);
  const p2 = emE(t, L3.t0 - 0.3, L3.t0 + 0.3);      // b3부터 두 판
  // 마르크스
  const mx = lerp(430, 190, p2), my = 940, ms = lerp(0.95, 0.66, p2);
  g += shadow(mx, my + 2, 90 * ms, 0.35) + snMarx({ t, seed: 31, x: mx, y: my, s: ms, turn: 0.4, look: [0.9, -0.2], ex: emEx('z결심'), pose: A2.pose({ hR: [330, 250] }), headFx: SN_HAIR }) + roChip(mx, my - 610 * ms, '칼 마르크스', gfIn(t, s0 + 0.3) * (1 - p2), { fs: 34 });
  // 책 + 연도
  const kb = gfIn(t, tBook - 0.1) * (1 - p2), ky = gfIn(t, tYear) * (1 - p2);
  if (kb > 0.01) g += `<g transform="translate(900 430) rotate(-5) scale(${f1(kb)})"><rect x="-150" y="-200" width="300" height="400" rx="10" fill="#7A1E22" ${snK(8)}/><rect x="-150" y="-200" width="36" height="400" fill="#5A1418" ${snK(6)}/><rect x="-96" y="-150" width="226" height="170" rx="6" fill="#F4ECD8" ${snK(4)}/>${dzT(17, -92, '경제학', 50, '#2A1A12', { serif: 1 })}${dzT(17, -36, '철학 수고', 50, '#2A1A12', { serif: 1 })}${dzT(17, 120, '칼 마르크스', 30, '#F4ECD8', { w: 800 })}</g>`;
  g += roChip(900, 180, '1844년', ky, { fs: 52, bg: '#FFE14A' });
  // 톱니가 사람을 망가뜨린다 → '노동 소외'
  const ks = gfIn(t, tSys) * (1 - p2), crack = emE(t, tBreak, tBreak + 0.3);
  if (ks > 0.01) g += `<g transform="translate(1420 400) scale(${f1(ks)})">${snGear(-70, 0, 110, t * 40, '#6E8296')}${snGear(110, 70, 76, -t * 58 + 10, '#55687A', 8)}<g transform="translate(40 -170) rotate(${f1(18 * crack)})">${snMini(0, 0, 1.2, { col: '#C9D2DA', face: 'none', arm: 1.2 * crack })}</g>` + (crack > 0.3 ? `<path d="M30 -260 l-14 30 l22 10 l-16 34" stroke="#FF5A4A" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : '') + `</g>`;
  const ka = gfIn(t, tAli);
  if (ka > 0.01) g += `<g transform="translate(${f1(lerp(1340, 960, p2))} ${f1(lerp(760, 150, p2))}) scale(${f1(ka * lerp(1, 0.6, p2))})">${dzBrush(0, 50, '노동 소외', 170, '#F4ECD8')}</g>`;
  // b3: 왼쪽 = 일로 나를 실현 / 오른쪽 = 갈아 끼우는 부속
  if (p2 > 0.01) { const kL = gfIn(t, tWork - 0.1), kR = gfIn(t, tMach - 0.15), no = clamp((t - tNot) / 0.3, 0, 1);
    g += snPanel(400, 250, 600, 600, '일로 나를 실현한다', kL, '#8FD3A8') + snPanel(1060, 250, 780, 600, '갈아 끼우는 부속', kR, '#FF7A6A');
    if (kL > 0.01) { g += `<g opacity="${f1(1 - 0.6 * no)}">` + emZ({ t, seed: 32, x: 560, y: 800, s: 0.56, turn: 0.4, look: [0.8, 0.1], ex: emEx('z뿌듯'), pose: A2.pose({ hR: [320, 300] }) }) + `<g transform="translate(790 800) scale(${f1(gfIn(t, tReal - 0.2))})"><path d="M-50 0 Q-86 -90 -30 -150 H30 Q86 -90 50 0 Z" fill="#E9A05A" ${snK(6)}/><path d="M-40 -150 Q0 -176 40 -150" ${snK(6)} fill="#C9803A"/><path d="M-56 -70 Q0 -50 56 -70" stroke="#fff" stroke-width="6" fill="none"/></g>` + (t > tReal ? `<path d="M640 600 Q700 540 760 600" stroke="#FF8FB0" stroke-width="8" fill="none" stroke-dasharray="6 14" stroke-linecap="round"/><text x="700" y="556" text-anchor="middle" font-size="54" fill="#FF8FB0" font-family="${FONT}">♥</text>` + gfTwinkle(t, 860, 620, 18, 1, '#FFE14A') : '') + `</g>` + roX(700, 560, 1.5, no); }
    if (kR > 0.01) { g += `<g transform="translate(1450 470)">${snGear(0, 0, 130, t * 36, '#6E8296', 12)}</g>`;
      for (let i = 0; i < 5; i++) { const x = 1170 + i * 140, mid = i === 2, up = mid ? emE(t, tSwap, tSwap + 0.35) * (1 - emE(t, tPart - 0.05, tPart + 0.3)) : 0, gone = mid && t > tSwap + 0.4 && t < tPart;
        g += `<rect x="${x - 54}" y="690" width="108" height="108" rx="14" fill="#141C28" stroke="#3A4E66" stroke-width="4"/>` + (mid && up > 0 ? snGear(x + 150 * emE(t, tSwap + 0.2, tSwap + 0.5), 744 - 190 * up, 36, t * 90, '#C9D2DA', 8) : '') + (gone ? '' : snGear(x, 744 - (mid && t >= tPart ? 160 * (1 - emE(t, tPart, tPart + 0.3)) : 0), 36, t * 90 + i * 20, mid && t >= tPart ? '#FFD24A' : '#8FA4BA', 8)); }
      g += roChip(1450, 880, '대체 가능', gfIn(t, tSwap + 0.2), { fs: 40, bg: '#FFE7DF', col: '#8A1A14' });
      // 나와 나 사이가 끊긴다
      const kc = gfIn(t, tSelf - 0.1), cut = emE(t, tCut, tCut + 0.25);
      if (kc > 0.01) g += `<g transform="translate(1130 470) scale(${f1(kc)})">${snMini(-10, 0, 1.0, { col: '#5E7A8C' })}<g transform="translate(${f1(120 + 30 * cut)} ${f1(-40 + 90 * cut * cut)}) rotate(${f1(24 * cut)})"><rect x="-44" y="-22" width="88" height="44" rx="8" fill="#FFF8EA" ${snK(4)}/>${dzT(0, 12, '나', 34, '#1E2A4A')}</g>` + (cut < 0.5 ? `<path d="M26 -44 H76" stroke="#FFE14A" stroke-width="7" stroke-dasharray="8 8"/>` : `<path d="M26 -44 h18 M52 -60 l10 -14 M56 -40 h16 M52 -26 l10 14" stroke="#FF5A4A" stroke-width="6" stroke-linecap="round"/>`) + `</g>` + roChip(1150, 620, '단절', gfIn(t, tCut + 0.1), { fs: 38, bg: '#FFE7DF', col: '#8A1A14' }); } }
  const sh = gfShake(t, tAli, 12, 0.3), sh2 = gfShake(t, tCut, 8, 0.25);
  return { g, cam: [960 + sh[0] + sh2[0], 540 + sh[1] + sh2[1], 1] }; };

/* b4~b6: 이름을 기억하면 떠난다 / 잊으면 영구히 */
EM.snmech = (t, lt, a) => { const s0 = emS0('snmech'), L4 = emL1('b4'), L5 = emL1('b5'), L6 = emL1('b6');
  const tTake = dzAt('b4', ['이름', '빼앗'], 0.2), tEq = dzAt('b4', ['바로', '노동'], 0.52), tMeta = dzAt('b4', ['은유', '완벽'], 0.86);
  const tReal = dzAt('b5', ['진짜', '이름'], 0.14), tOut = dzAt('b5', ['일', '밖의'], 0.3), tRem = dzAt('b5', ['기억'], 0.46), tLeave = dzAt('b5', ['떠나'], 0.86);
  const tForget = dzAt('b6', ['잊고'], 0.12), tCode = dzAt('b6', ['직무', '코드'], 0.3), tSys = dzAt('b6', ['시스템'], 0.56), tPerm = dzAt('b6', ['영구', '연구'], 0.72), tRule = dzAt('b6', ['지배'], 0.82);
  const p2 = emE(t, L5.t0 - 0.3, L5.t0 + 0.2), red = emE(t, tForget - 0.1, tForget + 0.6);
  let g = snColdBg(t) + (red > 0.01 ? `<rect x="-400" y="-300" width="2720" height="1680" fill="#3A0A0E" opacity="${f1(0.35 * red)}"/>` : '');
  // b4: [이름 빼앗기] = [노동 소외]
  if (p2 < 0.99) { const k1 = gfIn(t, tTake - 0.15), k2 = gfIn(t, tEq + 0.15), ke = gfIn(t, tEq);
    g += `<g opacity="${f1(1 - p2)}">` + (k1 > 0.01 ? `<g transform="translate(560 500) rotate(-3) scale(${f1(k1)})"><rect x="-230" y="-250" width="460" height="500" rx="22" fill="#EAD9B0" ${snK(8)}/>${snKan(0, 60, '千', 240, '#C8201B')}<rect x="-110" y="-110" width="220" height="220" rx="18" fill="none" stroke="#C8201B" stroke-width="12"/>${dzT(0, 200, '이름 빼앗기', 50, '#2A1A12')}</g>` : '') + (ke > 0.01 ? `<g transform="translate(960 500) scale(${f1(ke)})">${dzT(0, 50, '=', 190, '#FFE14A', { w: 900 })}</g>` : '') + (k2 > 0.01 ? `<g transform="translate(1360 500) rotate(3) scale(${f1(k2)})"><rect x="-230" y="-250" width="460" height="500" rx="22" fill="#0B1626" stroke="#6FE3FF" stroke-width="8"/>${snGear(0, -40, 84, t * 40, '#6E8296')}${dzT(0, 200, '노동 소외', 54, '#EAF8FF')}</g>` : '') + roStamp(960, 820, 1.0, '은유', clamp((t - tMeta) / 0.25, 0, 1), '#FFD24A', -6, '#141C28') + `</g>`; }
  // b5~b6: 제로(작업복) + 이름 카드 + 나가는 문
  if (p2 > 0.01) { const zx = 520, zy = 930, zs = 0.9, lost = emE(t, tForget, tForget + 0.8), walk = emE(t, tLeave - 0.2, tLeave + 1.2) * (1 - red);
    // 나가는 문
    const lock = emE(t, tSys - 0.1, tSys + 0.3), lit = emE(t, tRem, tRem + 0.4) * (1 - red);
    g += `<g opacity="${f1(p2)}"><rect x="1500" y="420" width="250" height="480" rx="14" fill="${lit > 0.5 ? '#DFF5E4' : '#141C28'}" ${snK(8)}/><rect x="1524" y="444" width="202" height="456" rx="8" fill="${lit > 0.5 ? '#FFFDF0' : '#0A1018'}"/>` + (lit > 0.3 ? `<ellipse cx="1625" cy="700" rx="300" ry="360" fill="url(#snGoldG)" opacity="${f1(0.3 * lit)}"/>` : '') + `<rect x="1530" y="350" width="190" height="56" rx="10" fill="${lit > 0.5 ? '#3FA66A' : '#3A4652'}" ${snK(5)}/>${dzT(1625, 390, '나가는 문', 32, '#fff', { w: 800 })}` +
      (lock > 0.01 ? Array.from({ length: 6 }, (_, i) => `<rect x="1524" y="${f1(444 + i * 76 - 500 * (1 - lock))}" width="202" height="66" rx="6" fill="#3A4652" ${snK(5)}/>`).join('') + (lock > 0.9 ? `<g transform="translate(1625 680)"><rect x="-44" y="-10" width="88" height="74" rx="12" fill="#FFD24A" ${snK(6)}/><path d="M-26 -10 v-26 a26 26 0 0 1 52 0 v26" fill="none" ${snK(9)}/></g>` : '') : '') + `</g>`;
    if (walk > 0.01 && lock < 0.1) g += `<path d="M${f1(zx + 120)} 930 H${f1(zx + 120 + 820 * clamp(walk * 1.6, 0, 1))}" stroke="#8FD3A8" stroke-width="10" stroke-dasharray="10 26" stroke-linecap="round" opacity="${f1(p2)}"/>`;
    g += shadow(zx, zy + 2, 90, 0.35) + snWorker({ t, seed: 33, x: zx, y: zy, s: zs, turn: 0.35, look: lost > 0.5 ? [0, 0.1] : [0.8, -0.1], ex: emEx(lost > 0.6 ? 'z멍' : t > tLeave ? 'z결심' : 'z히죽'), pose: lost > 0.6 ? A2.pose({}) : A2.pose({ hR: [320, 290] }), noBlink: lost > 0.8 });
    // 손에 든 이름 카드(흐려진다) → 가슴의 번호표
    const hx = zx + 120 * zs, hy = zy - 290 * zs, kn = gfIn(t, tReal - 0.1) * (1 - lost);
    if (kn > 0.01) g += `<circle cx="${f1(hx + 40)}" cy="${f1(hy)}" r="150" fill="url(#snGoldG)" opacity="${f1(0.5 * kn)}"/><g transform="translate(${f1(hx + 40)} ${f1(hy + 60 * lost)}) rotate(-5) scale(${f1(kn)})"><rect x="-104" y="-38" width="208" height="76" rx="12" fill="#FFF8EA" ${snK(6)}/>${dzT(0, 22, '치히로', 52, '#1E2A4A')}</g>`;
    const kt = gfIn(t, tCode); if (kt > 0.01) g += `<g transform="translate(${zx} ${zy - 232 * zs}) scale(${f1(kt)})"><rect x="-92" y="-38" width="184" height="76" rx="10" fill="#0E1A2A" stroke="#6FE3FF" stroke-width="6"/>${dzT(0, 16, '센 #1000', 36, '#6FE3FF')}</g>`;
    // 일 밖의 나(생각 풍선): 집 · 친구 · 좋아하는 것
    const kbub = gfIn(t, tOut - 0.1) * (1 - lost);
    if (kbub > 0.01) g += `<g transform="translate(900 330) scale(${f1(kbub)})"><ellipse rx="270" ry="150" fill="#fff" ${snK(7)}/><circle cx="-220" cy="150" r="24" fill="#fff" ${snK(6)}/><circle cx="-268" cy="200" r="13" fill="#fff" ${snK(5)}/>${dzT(0, -84, '일 밖의 나', 38, '#3A4652', { w: 800 })}<g transform="translate(-150 20)"><path d="M-44 30 V-10 L0 -50 L44 -10 V30 Z" fill="#F7C873" ${snK(5)}/><rect x="-12" y="0" width="24" height="30" fill="#B5652A"/></g><g transform="translate(0 30)">${snMini(-26, 0, 0.6, { col: '#8FD3C8' })}${snMini(26, 0, 0.6, { col: '#F2A7B5' })}</g><g transform="translate(150 16)"><path d="M0 34 C-70 -20 -36 -66 0 -34 C36 -66 70 -20 0 34 Z" fill="#FF8FB0" ${snK(5)}/></g></g>`;
    g += roStamp(1625, 258, 0.9, '영구', clamp((t - tPerm) / 0.25, 0, 1), '#E5484D', -8, '#FFF8EA'); }
  const over = snToast(132, '직무 코드: 센', gfIn(t, tCode + 0.2)) + snToast(210, '계약 기간: 무기한', gfIn(t, tPerm + 0.15), '#FF7A6A');
  const sh = gfShake(t, tSys + 0.25, 12, 0.3), sh2 = gfShake(t, tMeta, 8, 0.25);
  return { g, over, cam: [960 + sh[0] + sh2[0], 540 + sh[1] + sh2[1], 1] }; };

/* b7~b11: 강의 주인 → 강이 메워짐 → 이름을 잊음 → 전속 관리자 */
EM.snriv = (t, lt, a) => { const s0 = emS0('snriv'), L7 = emL1('b7'), L8 = emL1('b8'), L9 = emL1('b9'), L10 = emL1('b10'), L11 = emL1('b11');
  const tHaku = dzAt('b7', ['하쿠', '완성'], 0.6), tGod = dzAt('b8', ['강을', '다스'], 0.3), tNm = dzAt('b8', ['니기', '코하쿠'], 0.6);
  const tDev = dzAt('b9', ['개발'], 0.08), tFill = dzAt('b9', ['메워', '매워'], 0.22), tLost = dzAt('b9', ['갈', '잃자'], 0.36), tIn = dzAt('b9', ['밑으로', '들어'], 0.58), tForget = dzAt('b9', ['잊어'], 0.88);
  const tMid = dzAt('b11', ['중간', '관리자'], 0.3), tErr = dzAt('b11', ['더러운', '심부름'], 0.52), tDog = dzAt('b11', ['충견'], 0.8);
  const off = emE(t, L10.t0 - 0.35, L10.t0 + 0.1);      // 뒤쪽(사무실 복도)
  let g = '';
  if (off < 0.99) { const fill = emE(t, tFill - 0.05, tFill + 0.9), day = 1 - emE(t, L8.t0 - 0.4, L8.t0 + 0.2);
    // 강(b8) — b7에서는 어두운 무대
    g += `<rect x="-400" y="-300" width="2720" height="1680" fill="${fill > 0.5 ? '#8E98A2' : '#9ED8F2'}"/><rect x="-400" y="-300" width="2720" height="900" fill="#BFEFFF" opacity="${f1(1 - fill)}"/><circle cx="1560" cy="190" r="90" fill="#FFF3B0" opacity="${f1(1 - fill)}"/><path d="M-400 620 Q300 540 960 610 Q1500 660 2320 580 V1400 H-400 Z" fill="#7CC68A"/><path d="M-400 700 Q500 640 960 720 Q1500 790 2320 700 V1400 H-400 Z" fill="${fill > 0.5 ? '#7A848E' : '#3FA9E0'}"/>` +
      (fill < 0.5 ? Array.from({ length: 9 }, (_, i) => `<path d="M${f1(-200 + ((t * 120 + i * 260) % 2500))} ${760 + (i % 3) * 70} q40 -18 80 0 q40 18 80 0" stroke="#EAF8FF" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>`).join('') + [[300, 690], [1700, 700], [1240, 705]].map(([x, y]) => `<path d="M${x} ${y} q-10 -70 -30 -100 M${x + 10} ${y} q4 -80 0 -120 M${x + 20} ${y} q16 -60 40 -90" stroke="#2E7D4A" stroke-width="8" fill="none" stroke-linecap="round"/>`).join('') : '');
    // 아파트(개발)가 내려앉는다
    [[330, 0], [760, 0.18], [1250, 0.34], [1660, 0.5]].forEach(([x, d], i) => { const k = clamp((t - tFill - d) / 0.3, 0, 1), y = 900 - 1500 * (1 - k * k), h = 430 + (i % 2) * 90; if (t > tFill + d - 0.02) g += `<g transform="translate(${x} ${f1(y)})"><rect x="-150" y="${-h}" width="300" height="${h}" fill="#B9C1C9" ${snK(7)}/>${Array.from({ length: Math.floor(h / 70) }, (_, r) => [0, 1, 2].map(c => `<rect x="${-112 + c * 82}" y="${-h + 26 + r * 68}" width="56" height="40" fill="#6E7A86"/>`).join('')).join('')}</g>`; });
    if (fill > 0.3) g += `<rect x="-400" y="900" width="2720" height="500" fill="#6E7780"/>`;
    // 팻말(이름은 글자로만)
    const kn = gfIn(t, tNm - 0.15), wipe = emE(t, tForget, tForget + 0.6);
    if (kn > 0.01) g += `<g transform="translate(1180 640) rotate(${f1(-3 + 9 * emE(t, tLost, tLost + 0.3))}) scale(${f1(kn)})"><rect x="-14" y="0" width="28" height="270" fill="#8A5A2E" ${snK(6)}/><rect x="-330" y="-110" width="660" height="130" rx="12" fill="#D9B47A" ${snK(7)}/><g opacity="${f1(1 - wipe)}">${dzT(0, -24, '니기하야미 코하쿠누시', 54, '#2A1A12')}</g>` + (wipe > 0.01 ? `<rect x="-290" y="-80" width="${f1(580 * wipe)}" height="70" rx="6" fill="#141414"/>` : '') + `</g>`;
    // 관리자(아직은 강의 주인): 바위 위에 서 있다가 → 탑으로
    const goK = emE(t, tIn - 0.1, tIn + 1.3), rx = lerp(620, 2100, goK), ry = 900;
    g += `<ellipse cx="620" cy="906" rx="150" ry="34" fill="#7E868E" ${snK(6)}/>` + shadow(rx, ry + 2, 80, 0.3) + snMgr({ t, seed: 34, x: rx, y: ry, s: 0.86, turn: goK > 0.02 ? 0.5 : 0.3, look: [0.6, fill > 0.3 ? 0.3 : -0.2], ex: emEx(fill < 0.1 ? 'z빵긋' : goK > 0.02 ? 'z울먹' : 'z충격'), pose: goK > 0.02 && goK < 0.98 ? walkPose(t * 7, 0.8) : A2.pose({}) });
    if (fill < 0.1 && t > tGod) g += gfTwinkle(t, 520, 560, 20, 1, '#FFF3B0') + gfTwinkle(t, 740, 520, 16, 2, '#FFF3B0') + roChip(620, 380, '강의 주인', gfIn(t, tGod) * (1 - emE(t, tDev - 0.2, tDev)), { fs: 40 });
    g += roChip(1500, 300, '온천장으로', gfIn(t, tIn) * (1 - emE(t, tForget - 0.2, tForget)), { fs: 40, bg: '#FFE7DF', col: '#8A1A14' });
    if (day > 0.01) g += `<rect x="-400" y="-300" width="2720" height="1680" fill="#0A0A10" opacity="${f1(0.86 * day)}"/>` + (t > tHaku - 0.1 ? `<g opacity="${f1(day)}"><ellipse cx="620" cy="700" rx="260" ry="330" fill="url(#snGoldG)" opacity=".3"/></g>` : ''); }
  if (off > 0.01) { // b10~b11: 복도. 사원증 · 상태창 · 심부름 · 목줄
    g += `<g opacity="${f1(off)}">` + snColdBg(t) + Array.from({ length: 5 }, (_, i) => `<rect x="${120 + i * 400}" y="250" width="230" height="650" rx="6" fill="#101C2C" stroke="#24405A" stroke-width="5"/>`).join('') + `</g>`;
    const run = emE(t, tErr, tErr + 0.3), tug = emE(t, tDog - 0.1, tDog + 0.25), mx = 620 + 26 * Math.sin(t * 9) * run * (1 - tug), my = 930, ms = 0.9;
    g += shadow(mx, my + 2, 90, 0.35) + snMgr({ t, seed: 35, x: mx, y: my - 26 * tug, s: ms, turn: 0.3, look: [0.4, tug > 0.3 ? -0.8 : 0.1], ex: emEx(tug > 0.3 ? 'z당황' : 'z멍'), pose: run > 0.5 && tug < 0.3 ? A2.pose({ hL: [130, 330], hR: [270, 330] }) : A2.pose({}), noBlink: true });
    { const kc = tug < 0.5 ? 1 - run : 1; if (kc > 0.02) g += `<g opacity="${f1(kc)}">` + snIdCard(mx, my - 26 * tug, ms, '대리', '본명: 데이터 손실', { cord: tug > 0.3 ? '#E5484D' : '#2E6FD8' }) + `</g>`; }      // 상자를 들면 사원증은 상자 뒤
    if (tug > 0.01) g += `<path d="M${f1(mx + 74)} ${f1(my - 262 * ms - 26 * tug)} L${f1(lerp(mx + 74, 1100, tug))} ${f1(lerp(my - 262 * ms, -40, tug))}" stroke="#E5484D" stroke-width="8" stroke-linecap="round"/>` + roChip(1210, 96, 'TOP에서 당기는 줄', gfIn(t, tDog + 0.2), { fs: 34, bg: '#FFE7DF', col: '#8A1A14' });
    if (run > 0.01 && tug < 0.5) g += [0, 1, 2].map(i => `<g transform="translate(${f1(mx + 4)} ${f1(my - 150 - i * 70 + Math.sin(t * 9 + i) * 4)}) rotate(${f1(Math.sin(t * 9 + i) * 3)}) scale(${f1(run)})"><rect x="-86" y="-36" width="172" height="72" rx="8" fill="${['#6A4A2A', '#7A5A36', '#5A3E22'][i]}" ${snK(6)}/>${dzT(0, 12, '심부름', 30, '#F4ECD8', { w: 800 })}<path d="M40 -20 q16 10 4 26" stroke="#3A2A14" stroke-width="5" fill="none"/></g>`).join('');
    // 상태창
    const kw = gfIn(t, L10.t0 + 0.15), blink = 0.55 + 0.45 * Math.sin(t * 9);
    const inner = dzT(40, 112, '이름', 34, '#8FB4D8', { a: 'start', w: 800 }) + `<rect x="230" y="84" width="300" height="40" rx="6" fill="#02060C" stroke="#FF5A4A" stroke-width="3"/>` + dzT(552, 112, '(손상됨)', 30, '#FF7A6A', { a: 'start', w: 800 }) +
      (t > tMid ? dzT(40, 188, '현재 역할', 34, '#8FB4D8', { a: 'start', w: 800 }) + dzT(230, 188, '온천장 주인 전속 관리자', 36, '#fff', { a: 'start', w: 800, op: clamp((t - tMid) / 0.2, 0, 1) }) : '') +
      (t > tErr + 0.3 ? dzT(40, 264, '자아 잔여량', 34, '#8FB4D8', { a: 'start', w: 800 }) + `<rect x="230" y="236" width="360" height="36" rx="18" fill="#141C28" stroke="#3A4E66" stroke-width="3"/><rect x="234" y="240" width="28" height="28" rx="14" fill="#FF5A4A" opacity="${f1(blink)}"/>` + dzT(612, 264, '08%', 36, '#FF7A6A', { a: 'start', w: 900, op: blink }) : '');
    if (kw > 0.01) g += dzWin(1380, 400, 760, 330, '직원 상태', inner, { sc: kw, col: '#FF7A6A' });
    g += roStamp(1380, 700, 1.0, '충견', clamp((t - tDog - 0.3) / 0.25, 0, 1), '#E5484D', -8, '#FFF8EA') + gfEmote(t, L10.t0 + 0.3, mx + 150, my - 560, 'q', { hold: 2.0 }); }
  const sh = [tFill, tFill + 0.18, tFill + 0.34, tFill + 0.5].map(x => gfShake(t, x + 0.3, 12, 0.25)).reduce((p, q) => [p[0] + q[0], p[1] + q[1]], [0, 0]), sh2 = gfShake(t, tDog, 10, 0.3);
  return { g, cam: [960 + sh[0] + sh2[0], 540 + sh[1] + sh2[1], 1] }; };

/* b12~b14: 우리 현실의 명함 */
EM.sncards = (t, lt, a) => { const s0 = emS0('sncards'), L12 = emL1('b12'), L13 = emL1('b13'), L14 = emL1('b14');
  const tCard = dzAt('b12', ['명함', '명암'], 0.5), tK = [dzAt('b13', ['김'], 0.02), dzAt('b13', ['박'], 0.38), dzAt('b13', ['이', '팀장'], 0.72)], tNat = dzAt('b14', ['자연'], 0.72);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#C9D2DA"/><rect x="-400" y="640" width="2720" height="760" fill="#7A6652"/><path d="M-400 640 H2320" stroke="#5A4A3A" stroke-width="10"/>` + Array.from({ length: 6 }, (_, i) => `<rect x="${-60 + i * 360}" y="60" width="320" height="420" rx="6" fill="#DCE4EA" stroke="#A8B4BE" stroke-width="5"/>`).join('');
  const zx = 300, zy = 940, zs = 0.78; g += shadow(zx, zy + 2, 80, 0.3) + snSuit({ t, seed: 36, x: zx, y: zy, s: zs, turn: 0.4, look: [0.9, 0.2], ex: emEx(t < L13.t0 ? 'z의심' : t < tNat ? 'z멍' : 'z히죽'), pose: t < L13.t0 ? '턱괴기' : A2.pose({}) }) + snIdCard(zx, zy, zs, '김 대리', '', { dx: 10 });
  [['김 대리', 880, 600, -7, '#2E6FD8'], ['박 과장', 1230, 560, 2, '#3FA66A'], ['이 팀장', 1580, 610, 8, '#C8201B']].forEach(([nm, x, y, r, col], i) => { const k = gfIn(t, i === 0 ? Math.min(tCard, tK[0]) : tK[i]), on = t >= tK[i], pop = 1 + 0.12 * dzBump(t, tK[i], tK[i] + 0.1, tK[i] + 0.2, tK[i] + 0.45);
    if (k > 0.01) g += `<g transform="translate(${x} ${y}) rotate(${r}) scale(${f1(k * pop)})"><rect x="-150" y="-92" width="320" height="196" rx="10" fill="#000" opacity=".2"/><rect x="-160" y="-100" width="320" height="196" rx="10" fill="#fff" ${snK(6)}/><rect x="-160" y="-100" width="20" height="196" fill="${col}"/><rect x="-120" y="-76" width="60" height="16" rx="6" fill="${col}"/>` + (on ? dzT(10, 14, nm, 66, '#1E2A4A') : `<rect x="-90" y="-26" width="200" height="50" rx="8" fill="#DCE4EA"/>`) + `<path d="M-110 52 H60 M-110 74 H10" stroke="#A8B4BE" stroke-width="7" stroke-linecap="round"/></g>`; });
  g += roStamp(1230, 330, 1.0, '자연스러운 일', clamp((t - tNat) / 0.25, 0, 1), '#3FA66A', -5, '#F4FFF6') + roChip(1230, 200, '직급으로 불리는 것', gfIn(t, L14.t0 + 0.3) * (t < tNat ? 1 : 1), { fs: 40 });
  return { g, cam: [960, 540, lerp(1.04, 1, emE(t, s0, s0 + 0.8))] }; };

/* b15~b16: 사원증을 벗었는데 거울 속 얼굴이 비어 있다 */
EM.snmir = (t, lt, a) => { const s0 = emS0('snmir'), L15 = emL1('b15'), L16 = emL1('b16');
  const tHome = dzAt('b15', ['퇴근', '집에'], 0.14), tWk = dzAt('b15', ['주말'], 0.34), tOff = dzAt('b15', ['떼어', '직급'], 0.5), tWho = dzAt('b15', ['누구'], 0.7), tLike = dzAt('b15', ['좋아'], 0.8), tNo = dzAt('b15', ['기억'], 0.9);
  const tSign = dzAt('b16', ['사인', '계약서'], 0.4), tFg = dzAt('b16', ['잊어'], 0.62), tBe = dzAt('b16', ['되어', '하쿠'], 0.78);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#10182A"/><rect x="-400" y="900" width="2720" height="500" fill="#0A1020"/><path d="M-400 900 H2320" stroke="#24304A" stroke-width="6"/>`;
  // 창 + 달력 + 서랍장
  const sat = t >= tWk;
  g += `<rect x="150" y="180" width="330" height="380" rx="10" fill="#1A2A4A" ${snK(7)}/><path d="M315 180 V560 M150 370 H480" stroke="#141414" stroke-width="6"/><circle cx="400" cy="260" r="30" fill="#FFF3C4"/>` + [[200, 520, 46], [262, 480, 86], [330, 500, 66], [420, 470, 96]].map(([x, y, h]) => `<rect x="${x}" y="${560 - h}" width="44" height="${h}" fill="#0C1426"/>`).join('');
  { const kcal = 1 - emE(t, L16.t0 - 0.4, L16.t0); if (kcal > 0.02)
  g += `<g transform="translate(640 300)" opacity="${f1(kcal)}"><rect x="-80" y="-90" width="160" height="180" rx="10" fill="#fff" ${snK(6)}/><rect x="-80" y="-90" width="160" height="48" rx="10" fill="${sat ? '#E5484D' : '#2E6FD8'}"/>${dzT(0, -54, sat ? '주말' : '평일', 30, '#fff', { w: 800 })}${dzT(0, 50, sat ? '토' : '금', 84, sat ? '#E5484D' : '#1E2A4A')}</g>`; }
  g += `<rect x="760" y="700" width="330" height="200" rx="10" fill="#3A2E28" ${snK(7)}/><path d="M760 800 H1090" stroke="#141414" stroke-width="5"/><circle cx="925" cy="750" r="9" fill="#B8862E"/><circle cx="925" cy="850" r="9" fill="#B8862E"/>`;
  // 제로(정장): 들어온다 → 사원증을 벗어 서랍장에 놓는다
  const wk = emE(t, s0, tHome + 0.5), zx = lerp(-160, 560, wk), zy = 930, zs = 0.88, offK = emE(t, tOff - 0.25, tOff + 0.35), blank = emE(t, tWho - 0.1, tNo + 0.3);
  g += shadow(zx, zy + 2, 88, 0.35) + snSuit({ t, seed: 37, x: zx, y: zy, s: zs, turn: 0.45, look: [0.9, t > tWho ? -0.1 : 0.2], ex: emEx(t < tOff ? 'z졸음' : t < tWho ? 'z멍' : blank > 0.6 ? 'z소름' : 'z의심'), pose: wk < 0.98 ? walkPose(t * 6, 0.6) : offK > 0.05 && offK < 0.95 ? A2.pose({ hR: [330, 300] }) : A2.pose({}) });
  if (offK < 0.05) g += snIdCard(zx, zy, zs, '김 대리', '', { dx: 10 });
  else { const e = easeInOut(clamp(offK, 0, 1)), cx = lerp(zx + 120, 925, e), cy = lerp(zy - 260, 676, e) - 90 * Math.sin(e * Math.PI) * 0; g += `<g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${f1(-10 * (1 - e))})"><path d="M-40 -30 q40 -50 80 0" fill="none" stroke="#2E6FD8" stroke-width="6" opacity="${f1(1 - e)}"/><rect x="-60" y="-26" width="120" height="50" rx="8" fill="#fff" ${snK(5)}/><rect x="-60" y="-26" width="120" height="14" rx="6" fill="#2E6FD8"/>${dzT(0, 16, '김 대리', 26, '#1E2A4A')}</g>`; }
  // 거울(서 있는 타원 거울): 안의 얼굴이 지워진다
  const mxc = 1420, myc = 560;
  g += `<rect x="${mxc - 16}" y="${myc + 300}" width="32" height="70" fill="#5A4636" ${snK(6)}/><ellipse cx="${mxc}" cy="${myc + 372}" rx="120" ry="22" fill="#5A4636" ${snK(6)}/><ellipse cx="${mxc}" cy="${myc}" rx="236" ry="330" fill="#8A6A3E" ${snK(8)}/><clipPath id="snMir"><ellipse cx="${mxc}" cy="${myc}" rx="212" ry="306"/></clipPath><g clip-path="url(#snMir)"><rect x="${mxc - 240}" y="${myc - 340}" width="480" height="680" fill="#22324E"/><path d="M${mxc - 240} ${myc - 100} L${mxc + 240} ${myc - 300} V${myc - 200} L${mxc - 240} ${myc} Z" fill="#fff" opacity=".06"/>` +
    (wk > 0.6 ? snSuit({ t, seed: 37, x: mxc - 10, y: myc + 420, s: 0.92, turn: -0.3, look: [-0.6, 0], ex: emEx(blank > 0.2 ? 'z멍' : 'z졸음'), pose: A2.pose({}), noBlink: true }) + (blank > 0.01 ? `<circle cx="${mxc - 18}" cy="${myc + 420 - 392 * 0.92}" r="${f1(101 * 0.92)}" fill="#fff" opacity="${f1(blank)}"/>` : '') : '') + `</g>`;
  if (blank > 0.3) g += dzT(mxc - 18, myc + 420 - 392 * 0.92 + 26, '?', 110, '#B9C1C9', { w: 900, op: clamp((blank - 0.3) * 2, 0, 1) });
  // 좋아하던 것이 물음표로
  const kl = gfIn(t, tLike - 0.1) * (1 - emE(t, L16.t0 - 0.4, L16.t0));
  if (kl > 0.01) g += `<g transform="translate(905 318) scale(${f1(kl * 0.9)})"><ellipse rx="170" ry="96" fill="#fff" ${snK(6)}/><circle cx="-120" cy="110" r="18" fill="#fff" ${snK(5)}/>${dzT(-78, 24, '?', 80, '#B9C1C9', { w: 900 })}${dzT(0, 24, '?', 80, '#B9C1C9', { w: 900 })}${dzT(78, 24, '?', 80, '#B9C1C9', { w: 900 })}</g>`;
  g += roChip(300, 110, '퇴근 후', gfIn(t, tHome) * (1 - emE(t, tWk - 0.2, tWk)), { fs: 40 }) + roChip(300, 110, '주말', gfIn(t, tWk) * (1 - emE(t, tOff + 0.6, tOff + 0.9)), { fs: 40 });
  // b16: 계약서에 서명 → 자아 잔여량이 줄어든다
  const ks = gfIn(t, tSign - 0.5);
  if (ks > 0.01) { const sg = prog(t, tSign - 0.1, tSign + 0.7), lv = lerp(0.62, 0.3, emE(t, tFg - 0.2, L16.t1 + 0.4));
    g += `<g transform="translate(1000 400) rotate(-3) scale(${f1(ks)})"><rect x="-170" y="-210" width="340" height="420" rx="6" fill="#EAD9B0" ${snK(6)}/>${snKan(0, -130, '契約書', 50, '#2A1A12')}<path d="M-120 -104 H120" stroke="#2A1A12" stroke-width="4"/>${[0, 1, 2].map(i => `<path d="M-120 ${-56 + i * 46} H${116 - i * 40}" stroke="#4A3626" stroke-width="6" stroke-linecap="round" opacity=".5"/>`).join('')}${dzT(-120, 112, '서명', 24, '#6A4A2A', { a: 'start', w: 800 })}<path d="M-120 164 H120" stroke="#8A6A3E" stroke-width="3"/><path d="M-100 150 q20 -50 40 -6 q14 30 34 -14 q16 -36 36 4 q14 26 60 -10" stroke="#1E2A4A" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="330" stroke-dashoffset="${f1(330 * (1 - sg))}"/></g>`;
    const inner = dzT(40, 112, '이름', 34, '#8FB4D8', { a: 'start', w: 800 }) + dzT(230, 112, '흐려지는 중', 36, '#FFD24A', { a: 'start', w: 800, op: clamp((t - tFg) / 0.2, 0, 1) }) + dzT(40, 188, '자아 잔여량', 34, '#8FB4D8', { a: 'start', w: 800 }) + `<rect x="250" y="160" width="330" height="36" rx="18" fill="#141C28" stroke="#3A4E66" stroke-width="3"/><rect x="254" y="164" width="${f1(322 * lv)}" height="28" rx="14" fill="${lv < 0.4 ? '#FF7A6A' : '#FFD24A'}"/><path d="M600 170 l14 20 l14 -20 Z" fill="#FF7A6A" opacity="${f1(0.5 + 0.5 * Math.sin(t * 8))}"/>`;
    g += dzWin(455, 330, 680, 250, '직원 상태', inner, { sc: gfIn(t, tFg - 0.15), col: '#FFD24A' }); }
  const dark = emE(t, tNo, tNo + 0.5) * (1 - emE(t, L16.t0 - 0.3, L16.t0 + 0.1));
  return { g, over: dark > 0.01 ? `<rect width="1920" height="1080" fill="#000" opacity="${f1(0.28 * dark)}"/>` : '', cam: [lerp(960, 1130, emE(t, tWho - 0.4, tWho + 0.6) * (1 - emE(t, L16.t0 - 0.3, L16.t0 + 0.3))), lerp(540, 520, emE(t, tWho - 0.4, tWho + 0.6) * (1 - emE(t, L16.t0 - 0.3, L16.t0 + 0.3))), lerp(1, 1.3, emE(t, tWho - 0.4, tWho + 0.6) * (1 - emE(t, L16.t0 - 0.3, L16.t0 + 0.3)))] }; };
