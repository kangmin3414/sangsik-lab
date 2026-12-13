/* 센 편 제1장(전개 1): 수직 단면을 아래에서 위로(a1~a8) → 생존 규칙(a9~a12) → 일하게 해 주세요(a13).
   가마할아범 · 숯검댕이 · 온천장 주인의 모습은 그리지 않는다(이름은 내레이션 · 자막 · 명단 글자로만). 일꾼은 평범한 스틱맨. */
const snKf = (t, keys) => { let c = keys[0].slice(1); for (let i = 1; i < keys.length; i++) { const k = emE(t, keys[i][0] - 0.55, keys[i][0] + 0.55); c = c.map((v, j) => lerp(v, keys[i][j + 1], k)); } return c; };
// 작은 사람(emMini)에 밝은 테두리를 한 겹 깐다: 어두운 방에서 검은 팔다리가 배경에 묻혔다(완성본 시트에서 다리가 안 보임)
const snMini = (x, y, s, o = {}) => { const m = emMini(x, y, s, o); return m.replace('stroke="#141414" stroke-width="5"', 'stroke="#EFE7D6" stroke-width="12" opacity=".8"').replace(/fill="#[0-9A-Fa-f]{3,6}"/g, 'fill="#EFE7D6"') + m; };
const snW = (x, floor, s, o) => snMini(x, floor - 44 * s, s, o);      // 바닥선에 선 작은 사람
const snCoins = (x, y, n, seed, sp = 26) => Array.from({ length: n }, (_, i) => `<ellipse cx="${f1(x + (stR(i, seed) - 0.5) * sp * 4)}" cy="${f1(y - stR(i, seed + 1) * sp * 1.6 - (1 - Math.abs(stR(i, seed) - 0.5) * 2) * sp * 1.4)}" rx="15" ry="9" fill="#FFD24A" stroke="#141414" stroke-width="3.5"/>`).join('');
// 층 표시(화면 고정): TOP / 2F / B1 가운데 지금 층이 켜지고, 밝혀진 층에는 계급 이름이 붙는다
const SN_FL = [['TOP', '자본가층', '#F2C14A'], ['2F', '감정노동층', '#FF7A6A'], ['B1', '육체노동층', '#9FB2C4']];
const snLift = (t, cur, tags, k) => k <= 0.01 ? '' : `<g transform="translate(${f1(56 - 80 * (1 - clamp(k, 0, 1)))} 250)" opacity="${f1(clamp(k * 2, 0, 1))}">` + SN_FL.map(([n, cls, col], i) => { const on = cur === i, kt = gfIn(t, tags[i]);
  return `<g transform="translate(0 ${i * 92})"><rect width="${f1(132 + 236 * clamp(kt, 0, 1))}" height="76" rx="14" fill="#071226" fill-opacity=".94" stroke="${on ? col : '#3A4E66'}" stroke-width="${on ? 6 : 3}"/>${dzT(66, 52, n, 40, on ? col : '#6E86A0', { w: 900 })}` + (kt > 0.3 ? dzT(146, 51, cls, 36, on ? '#fff' : '#8FA4BA', { a: 'start', w: 800, op: clamp(kt, 0, 1) }) : '') + `</g>`; }).join('') + `</g>`;

function snB1(t, T) { let g = `<rect x="210" y="500" width="1500" height="540" fill="#201C1E"/>` + Array.from({ length: 7 }, (_, r) => Array.from({ length: 10 }, (_, c) => `<rect x="${220 + c * 150 + (r % 2) * 70}" y="${512 + r * 68}" width="132" height="54" rx="4" fill="#2A2526"/>`).join('')).join('') + `<rect x="210" y="1000" width="1500" height="40" fill="#0E0C0C"/>`;
  // 화덕(평범한 무쇠 보일러) + 굴뚝
  const fl = 0.75 + 0.25 * Math.sin(t * 9) * Math.sin(t * 5.3);
  g += `<circle cx="400" cy="850" r="330" fill="url(#snLamp)" opacity="${f1(0.5 * fl)}"/><rect x="330" y="500" width="70" height="170" fill="#3A3436" ${snK(6)}/><rect x="262" y="650" width="276" height="350" rx="30" fill="#4A4244" ${snK(7)}/><circle cx="400" cy="850" r="96" fill="#141010" ${snK(7)}/><circle cx="400" cy="850" r="78" fill="#FF8A3C" opacity="${f1(fl)}"/><path d="M360 880 q20 -70 40 -20 q16 -50 40 20 Z" fill="#FFE14A" opacity="${f1(fl)}"/>` + [0, 1, 2, 3].map(i => `<circle cx="${300 + i * 66}" cy="690" r="9" fill="#2A2426" ${snK(3)}/>`).join('');
  // 석탄 더미
  g += Array.from({ length: 16 }, (_, i) => `<path d="M${f1(1470 + stR(i, 31) * 200)} ${f1(1000 - stR(i, 32) * 96 * (1 - Math.abs(stR(i, 31) - 0.5) * 1.4))} l22 -18 l26 8 l8 24 l-28 14 Z" fill="#0A0A0C" stroke="#3A3A44" stroke-width="3"/>`).join('');
  // 일꾼들: 오른쪽 더미에서 화덕으로, 끊임없이
  for (let i = 0; i < 6; i++) { const u = ((t * 86 + i * 150) % 900), x = 1440 - u, bob = Math.abs(Math.sin(t * 8 + i * 1.7)) * 6;
    g += snW(x, 1000 - bob, 0.82, { col: '#59626E', face: 'none', arm: 1.5, leg: Math.sin(t * 8 + i * 1.7) * 0.9 }) + `<path d="M${f1(x - 24)} ${f1(1000 - bob - 150)} l20 -20 l28 6 l10 26 l-30 16 Z" fill="#0A0A0C" stroke="#3A3A44" stroke-width="3"/>` + (t > T.tBody ? gfEmote(t, T.tBody + i * 0.12, x + 30, 1000 - 190, 'sweat', { hold: 2.2 }) : ''); }
  // 햇빛 없음
  const leave = 1 - emE(t, T.tF2 - 0.5, T.tF2);      // 2층으로 올라갈 때 걷는다(자막 자리로 비침)
  const ks = gfIn(t, T.tSun) * leave;
  if (ks > 0.01) g += `<g transform="translate(1560 610) scale(${f1(ks)})"><rect x="-70" y="-60" width="140" height="120" rx="12" fill="#141214" ${snK(5)}/><circle r="26" fill="#6A6460"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M0 -36 V-48" stroke="#6A6460" stroke-width="6" stroke-linecap="round" transform="rotate(${i * 45})"/>`).join('')}</g>` + roX(1560, 610, 0.5, clamp((t - T.tSun - 0.25) / 0.25, 0, 1) * leave);
  // 근무자 명단(이름은 글자로만)
  const kb = gfIn(t, T.tArm - 0.15) * leave;
  if (kb > 0.01) g += `<g transform="translate(985 606) scale(${f1(kb)})"><rect x="-230" y="-84" width="460" height="168" rx="12" fill="#D9C9A0" ${snK(6)}/><rect x="-230" y="-84" width="460" height="46" rx="12" fill="#5A3A1E"/>${dzT(0, -50, '보일러실 근무자', 28, '#F4ECD8', { w: 800 })}` + (t > T.tArm ? dzT(0, 6, '가마할아범', 40, '#2A1A12', { op: clamp((t - T.tArm) / 0.2, 0, 1) }) : '') + (t > T.tSoot ? dzT(0, 58, '숯검댕이들', 40, '#2A1A12', { op: clamp((t - T.tSoot) / 0.2, 0, 1) }) : '') + `</g>`;
  return g + roChip(985, 566, '지하 보일러실', gfIn(t, T.tB1) * (1 - emE(t, T.tArm - 0.4, T.tArm - 0.1)), { fs: 44, bg: '#F4ECD8' }); }

function snF2(t, T) { let g = `<rect x="360" y="-100" width="1200" height="540" fill="#7A2A22"/>` + Array.from({ length: 9 }, (_, i) => `<rect x="${384 + i * 131}" y="-76" width="112" height="250" rx="6" fill="#8E3A2E" stroke="#5A1A14" stroke-width="5"/>`).join('') + `<rect x="360" y="400" width="1200" height="40" fill="#3A1410"/>` + snLantern(520, 40, 0.62, t, 3) + snLantern(1400, 40, 0.62, t, 4);
  // 큰 나무 욕조 + 김
  g += Array.from({ length: 5 }, (_, i) => { const u = ((t * 0.35 + i * 0.2) % 1); return `<circle cx="${f1(860 + i * 52 + Math.sin(t * 2 + i) * 14)}" cy="${f1(210 - u * 190)}" r="${f1(22 + u * 26)}" fill="#fff" opacity="${f1(0.28 * (1 - u))}"/>`; }).join('');
  // 손님(수건 쓴 평범한 스틱맨)과 묻은 흙
  const mud = 1 - emE(t, T.tWash, T.tWash + 2.2);
  g += `<circle cx="960" cy="196" r="54" fill="#fff" ${snK(6)}/><path d="M934 186 l20 8 M986 186 l-20 8" ${snK(6)} fill="none"/><path d="M940 222 q20 -12 40 0" ${snK(5)} fill="none"/><rect x="914" y="120" width="92" height="34" rx="12" fill="#F4F4F4" ${snK(5)}/>` + (mud > 0.02 ? `<g opacity="${f1(mud)}"><path d="M908 200 q-16 30 8 44 q24 8 30 -18 Z M990 150 q30 -6 34 22 q-10 22 -32 6 Z" fill="#6A4A2A" ${snK(4)}/></g>` : '');
  g += `<path d="M740 240 H1180 L1150 400 H770 Z" fill="#B5793A" ${snK(7)}/><path d="M740 240 H1180" stroke="#8ED4E8" stroke-width="16" stroke-linecap="round"/>` + [0, 1, 2, 3].map(i => `<path d="M${816 + i * 96} 252 L${826 + i * 90} 396" stroke="#8A5A26" stroke-width="5"/>`).join('') + `<path d="M752 300 H1168 M762 350 H1158" stroke="#5E3A1A" stroke-width="9"/>` + (mud > 0.02 ? `<path d="M800 262 q30 24 60 4 q20 26 50 6 Z M1040 330 q30 -20 60 6 q-30 22 -60 -6 Z" fill="#6A4A2A" ${snK(4)} opacity="${f1(mud)}"/>` : '');
  // 제로(번호표 작업복)가 솔로 문지른다
  const zx = 640, zs = 0.6, sw = Math.sin(t * 11) * 26 * (t > T.tWash ? 1 : 0.2), hR = [318 + sw, 300 - Math.abs(sw) * 0.3];
  g += shadow(zx, 402, 60, 0.3) + snWorker({ t, seed: 21, x: zx, y: 400, s: zs, turn: 0.45, look: [0.9, 0.1], ex: emEx(t > T.tMood ? 'z민망' : 'z결심'), pose: A2.pose({ hR, hL: [150, 330] }) });
  const bx = zx + (hR[0] - 200) * zs, by = 400 + (hR[1] - 560) * zs; g += `<g transform="translate(${f1(bx + 16)} ${f1(by)}) rotate(20)"><rect x="-6" y="-12" width="46" height="24" rx="6" fill="#B98A4A" ${snK(4)}/><path d="M40 -10 v20 M46 -10 v20 M52 -10 v20" stroke="#F4ECD8" stroke-width="4"/></g>` + (t > T.tWash ? [0, 1, 2].map(i => `<circle cx="${f1(bx + 60 + i * 22 + Math.sin(t * 9 + i) * 8)}" cy="${f1(by - 12 - i * 14)}" r="${8 + i * 3}" fill="#EAF8FF" opacity=".8" stroke="#8ED4E8" stroke-width="2"/>`).join('') : '');
  // 비위를 맞추는 직원 둘(웃는 가면)
  const bow = emE(t, T.tMood - 0.1, T.tMood + 0.3) * (0.75 + 0.25 * Math.sin(t * 5));
  [1290, 1410].forEach((x, i) => { g += `<g transform="translate(${x} 356) rotate(${f1(-46 * bow)})">${snMini(0, 0, 0.95, { col: '#E9A0A8', face: 'none', arm: -0.6 })}` + (t > T.tEmo ? `<g transform="translate(0 -76) scale(${f1(0.95 * gfIn(t, T.tEmo + i * 0.14))})"><circle r="30" fill="#FFE14A" ${snK(4)}/><circle cx="-10" cy="-6" r="4" fill="#141414"/><circle cx="10" cy="-6" r="4" fill="#141414"/><path d="M-14 6 q14 16 28 0" ${snK(4)} fill="none"/></g>` : '') + `</g>`; });
  return g + roChip(1350, 196, '웃는 얼굴 = 업무', gfIn(t, T.tEmo + 0.3), { fs: 34, bg: '#FFF3C4' }); }

function snTop(t, T, o = {}) { let g = `<rect x="510" y="-700" width="900" height="540" fill="#2E2140"/>` + Array.from({ length: 8 }, (_, i) => `<path d="M${540 + i * 116} -700 V-200" stroke="#4A3566" stroke-width="18" opacity=".55"/>`).join('') + `<rect x="510" y="-240" width="900" height="16" fill="#B8862E"/><rect x="510" y="-200" width="900" height="40" fill="#7A1E1A"/>`;
  g += [600, 1200].map(x => `<path d="M${x} -360 V-520 Q${x} -590 ${x + 60} -590 Q${x + 120} -590 ${x + 120} -520 V-360 Z" fill="#101830" ${snK(7)}/><path d="M${x + 60} -590 V-360 M${x} -470 H${x + 120}" stroke="#141414" stroke-width="5"/>`).join('') + [[640, -540], [690, -430], [1250, -500], [1290, -410]].map(([x, y], i) => gfTwinkle(t, x, y, 7, i, '#FFF3C4')).join('');
  // 샹들리에
  const kc = o.all ? 1 : gfIn(t, T.tChan - 0.1);
  if (kc > 0.01) g += `<g transform="translate(960 ${f1(-700 - 200 * (1 - clamp(kc, 0, 1)))})"><circle cx="0" cy="96" r="250" fill="url(#snGoldG)" opacity=".4"/><path d="M0 0 V54" stroke="#B8862E" stroke-width="7"/><path d="M-130 96 Q0 30 130 96 M-86 132 Q0 86 86 132" fill="none" stroke="#F2C14A" stroke-width="10" stroke-linecap="round"/>${[-130, -66, 0, 66, 130].map((x, i) => `<rect x="${x - 6}" y="${82 - Math.abs(x) * 0.08}" width="12" height="30" rx="4" fill="#FFF8EA" ${snK(3)}/><circle cx="${x}" cy="${72 - Math.abs(x) * 0.08}" r="${f1(9 + 2 * Math.sin(t * 6 + i))}" fill="#FFE14A"/>`).join('')}${[-86, 0, 86].map(x => `<path d="M${x} 136 l-10 26 h20 Z" fill="#BFEFFF" ${snK(3)}/>`).join('')}</g>`;
  // 금은보화
  const kg2 = o.all ? 1 : gfIn(t, T.tGold);
  if (kg2 > 0.01) g += `<g transform="translate(0 ${f1(40 * (1 - clamp(kg2, 0, 1)))})" opacity="${f1(clamp(kg2 * 2, 0, 1))}">${snCoins(640, -206, 26, 41)}${snCoins(1290, -206, 30, 47)}<g transform="translate(1180 -206)"><path d="M-60 0 V-56 Q0 -96 60 -56 V0 Z" fill="#8A5A2E" ${snK(6)}/><path d="M-60 -50 H60" ${snK(6)}/><rect x="-12" y="-62" width="24" height="26" rx="5" fill="#FFD24A" ${snK(4)}/></g>${snCoins(1180, -262, 8, 53, 14)}</g>` + [[610, -300], [1320, -320], [1200, -330]].map(([x, y], i) => gfTwinkle(t, x, y, 16, i + 4, '#FFE14A')).join('');
  // 등받이 높은 의자(뒷모습, 앉은 이는 보이지 않는다)
  const kch = o.all ? 1 : gfIn(t, T.tPent - 0.1);
  if (kch > 0.01) g += `<g transform="translate(960 -200) scale(${f1(kch)})"><path d="M-120 0 V-250 Q-120 -330 0 -340 Q120 -330 120 -250 V0 Z" fill="#8A1E22" ${snK(8)}/><path d="M-92 -20 V-240 Q-92 -300 0 -308 Q92 -300 92 -240 V-20" fill="none" stroke="#B8862E" stroke-width="6"/>${[[-50, -230], [50, -230], [0, -170], [-50, -110], [50, -110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#B8862E"/>`).join('')}<rect x="-150" y="-110" width="40" height="110" rx="14" fill="#6E1418" ${snK(7)}/><rect x="110" y="-110" width="40" height="110" rx="14" fill="#6E1418" ${snK(7)}/></g>`;
  return g + (o.all ? '' : roChip(1215, -300, '자본가', gfIn(t, T.tCap), { fs: 46, bg: '#FFE9A0' })); }

EM.sntow = (t, lt, a) => { const s0 = emS0('sntow'), L = id => emL1(id), L1 = L('a1'), L2 = L('a2'), L3 = L('a3'), L6 = L('a6'), L7 = L('a7'), L8 = L('a8');
  const T = { tNot: dzAt('a2', ['아닙', '아닌'], 0.3), tClass: dzAt('a2', ['계급', '개급', '철저'], 0.5), tPyr: dzAt('a2', ['피라미드', '피라', '자본주의'], 0.82), tB1: L3.t0 + 0.1, tF2: L6.t0, tSun: dzAt('a4', ['햇빛', '해빛'], 0.03), tArm: dzAt('a4', ['가마', '팔이'], 0.3), tSoot: dzAt('a4', ['숯', '까만'], 0.52), tBody: dzAt('a5', ['육체'], 0.3),
    tWash: dzAt('a6', ['씻어', '오물'], 0.38), tMood: dzAt('a6', ['비위'], 0.52), tEmo: dzAt('a6', ['감정'], 0.68), tChan: dzAt('a8', ['샹들', '서양'], 0.22), tGold: dzAt('a8', ['금은', '보화', '그문'], 0.42), tPent: dzAt('a8', ['펜트'], 0.58), tCap: dzAt('a8', ['자본가', '자본과'], 0.74) };
  const wipe = emE(t, T.tNot - 0.3, T.tNot + 0.7);
  let g = `<rect x="-2200" y="-2400" width="6400" height="5200" fill="#150A10"/><rect x="-2200" y="1040" width="6400" height="1800" fill="#0C0608"/>` + Array.from({ length: 70 }, (_, i) => `<circle cx="${f1(-1100 + stR(i, 91) * 4100)}" cy="${f1(-1080 + stR(i, 92) * 900)}" r="${f1(3 + 4 * stR(i, 93))}" fill="#FFF3C4" opacity="${f1(0.3 + 0.5 * Math.abs(Math.sin(t * (0.6 + stR(i, 94)) + i)))}"/>`).join('');
  // 뼈대: 층 사이 바닥판 + 지붕
  g += snB1(t, T) + snF2(t, T) + snTop(t, T) + `<rect x="170" y="440" width="1580" height="60" rx="8" fill="#3A2A24" ${snK(7)}/><rect x="330" y="-160" width="1260" height="60" rx="8" fill="#3A2A24" ${snK(7)}/><path d="M440 -700 L960 -900 L1480 -700 Z" fill="#5A2A1E" ${snK(8)}/><rect x="190" y="500" width="24" height="540" fill="#2A1A14"/><rect x="1706" y="500" width="24" height="540" fill="#2A1A14"/><rect x="340" y="-100" width="24" height="540" fill="#2A1A14"/><rect x="1556" y="-100" width="24" height="540" fill="#2A1A14"/><rect x="490" y="-700" width="24" height="540" fill="#2A1A14"/><rect x="1406" y="-700" width="24" height="540" fill="#2A1A14"/>`;
  // 겉모습(예쁜 건물): a2에서 걷힌다
  if (wipe < 0.99) { const win = (x, y, w, h, n, c) => Array.from({ length: n }, (_, i) => `<rect x="${f1(x + (i + 0.5) * w / n - 46)}" y="${y}" width="92" height="${h}" rx="46" fill="${c}" ${snK(6)} opacity="${f1(0.85 + 0.15 * Math.sin(t * 2 + i))}"/>`).join('');
    g += `<g opacity="${f1(1 - wipe)}"><rect x="210" y="500" width="1500" height="540" fill="#4A3028" ${snK(8)}/>${win(210, 640, 1500, 220, 6, '#FFB05A')}<rect x="360" y="-100" width="1200" height="540" fill="#9A2E24" ${snK(8)}/>${win(360, 20, 1200, 240, 5, '#FFC873')}<rect x="510" y="-700" width="900" height="540" fill="#C9973A" ${snK(8)}/>${win(510, -590, 900, 250, 3, '#FFF3C4')}<rect x="760" y="900" width="400" height="110" rx="14" fill="#F4ECD8" ${snK(7)}/>${dzT(960, 978, '온천장', 72, '#8A1A14')}</g>` + snLantern(300, 470, 0.9, t, 5) + snLantern(1620, 470, 0.9, t, 6); }
  if (wipe > 0.01 && wipe < 0.99) g += `<path d="M-200 ${f1(lerp(-900, 1040, wipe))} H2120" stroke="#6FE3FF" stroke-width="10" opacity=".8"/>`;
  // 피라미드 선
  const kp = prog(t, T.tPyr - 0.2, T.tPyr + 0.5) * (1 - emE(t, L3.t0 - 0.4, L3.t0));
  if (kp > 0.01) g += `<path d="M960 -960 L60 1060 H1860 Z" fill="none" stroke="#FFD24A" stroke-width="14" stroke-dasharray="46 30" stroke-linejoin="round" opacity="${f1(kp)}"/>` + [[-430, 'TOP'], [170, '2F'], [770, 'B1']].map(([y, n], i) => dzT(1890 - i * 30, y, n, 110, SN_FL[i][2], { a: 'start', w: 900, op: clamp(kp * 2 - i * 0.3, 0, 1) })).join('');
  // 제로(땅에서 올려다본다): a1~a2
  if (t < L3.t0) { const zx = -120, zy = 1040, zs = 1.7; g += shadow(zx, zy + 4, 150, 0.35) + emZ({ t, seed: 20, x: zx, y: zy, s: zs, turn: 0.4, look: [0.7, -0.9], ex: emEx(t < T.tNot ? 'z반짝' : 'z소름'), pose: t < T.tNot ? A2.pose({ hR: [300, 180] }) : A2.pose({}) }); }
  const cam = snKf(t, [[0, 960, 80, 0.46], [L3.t0 + 0.15, 960, 730, 1], [L6.t0 + 0.15, 960, 130, 1], [L7.t0 + 0.25, 960, -470, 1]]);
  const cur = t < L3.t0 - 0.2 ? -1 : t < L6.t0 - 0.2 ? 2 : t < L7.t0 - 0.2 ? 1 : 0;
  const dimK = emE(t, L3.t0 - 0.1, L3.t0 + 0.5), dim = (i, x, y, w) => { const on = i === 2 ? 1 - emE(t, L6.t0 - 0.3, L6.t0 + 0.3) : i === 1 ? emE(t, L6.t0 - 0.3, L6.t0 + 0.3) * (1 - emE(t, L7.t0 - 0.2, L7.t0 + 0.4)) : emE(t, L7.t0 - 0.2, L7.t0 + 0.4); return `<rect x="${x}" y="${y}" width="${w}" height="600" fill="#08040A" opacity="${f1(0.82 * dimK * (1 - on))}"/>`; };
  g += dim(2, 150, 440, 1620) + dim(1, 310, -160, 1300) + dim(0, 420, -910, 1080);
  return { g, over: snLift(t, cur, [T.tCap, T.tEmo, T.tBody], gfIn(t, L3.t0 - 0.2)), cam }; };

/* a9~a12: 생존 규칙 하나 → 어디서 많이 들어 본 규칙 */
const snPigSh = (x, y, s, op) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#0A0406" opacity="${f1(op)}"><ellipse cx="0" cy="0" rx="86" ry="56"/><circle cx="-76" cy="-22" r="42"/><path d="M-100 -56 l-8 -30 l26 16 Z M-62 -62 l10 -28 l16 24 Z"/><ellipse cx="-112" cy="-14" rx="18" ry="14"/><rect x="-52" y="40" width="20" height="40" rx="8"/><rect x="34" y="40" width="20" height="40" rx="8"/></g>`;
EM.snrule = (t, lt, a) => { const s0 = emS0('snrule'), L9 = emL1('a9'), L10 = emL1('a10'), L11 = emL1('a11'), L12 = emL1('a12');
  const tGive = dzAt('a9', ['건넨', '건낸'], 0.45), tRule = dzAt('a9', ['규칙', '생존'], 0.68), tWork = dzAt('a10', ['일하지'], 0.2), tAni = dzAt('a10', ['동물'], 0.62), tUse = dzAt('a12', ['쓸모'], 0.28), tProve = dzAt('a12', ['증명', '못하면'], 0.42), tHuman = dzAt('a12', ['인간'], 0.62);
  const mod = emE(t, L11.t0 - 0.1, L11.t0 + 0.7);      // 온천장 → 요즘 사무실
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#5A1E1C"/>` + Array.from({ length: 12 }, (_, i) => `<rect x="${-60 + i * 180}" y="60" width="150" height="560" rx="8" fill="#6E2A24" stroke="#3E1410" stroke-width="6"/>`).join('') + `<rect x="-400" y="900" width="2720" height="500" fill="#2A100C"/>` + snLantern(300, 150, 1, t, 0) + snLantern(1640, 150, 1, t, 1);
  if (mod > 0.01) g += `<g opacity="${f1(mod)}"><rect x="-400" y="-300" width="2720" height="1680" fill="#C9D2DA"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${-80 + i * 270}" y="80" width="240" height="470" rx="6" fill="#DCE4EA" stroke="#A8B4BE" stroke-width="5"/>`).join('')}<rect x="-400" y="900" width="2720" height="500" fill="#8E9AA4"/>${[400, 960, 1520].map(x => `<rect x="${x - 170}" y="-10" width="340" height="30" rx="10" fill="#fff" ${snK(4)}/><rect x="${x - 190}" y="20" width="380" height="60" fill="#fff" opacity=".25"/>`).join('')}</g>`;
  // 돼지 그림자(1.5초쯤): 일하지 않는 자 → 동물
  const ka = emE(t, tAni - 0.1, tAni + 0.5) * (1 - emE(t, L11.t0 - 0.4, L11.t0)), kw = emE(t, tWork - 0.2, tWork + 0.2) * (1 - emE(t, L11.t0 - 0.4, L11.t0));
  if (kw > 0.01) g += `<g opacity="${f1(0.5 * kw)}"><ellipse cx="1500" cy="560" rx="330" ry="250" fill="#FFB05A" opacity=".35"/><g transform="translate(1440 640) scale(2.6)" opacity="${f1(1 - ka)}" fill="#0A0406"><circle cx="0" cy="-80" r="30"/><rect x="-20" y="-50" width="40" height="54" rx="8"/><rect x="-18" y="0" width="12" height="46" rx="5"/><rect x="6" y="0" width="12" height="46" rx="5"/></g>${snPigSh(1470, 650, 1.9, ka)}<path d="M1650 720 h170 l-20 80 h-130 Z" fill="#0A0406"/></g>`;
  // 제로(번호표 작업복)
  const zx = 420, zy = 950, zs = 0.9, got = t > tGive + 0.3;
  g += shadow(zx, zy + 2, 90, 0.35) + (mod > 0.5 ? snSuit : snWorker)({ t, seed: 22, x: zx, y: zy, s: zs, turn: 0.35, look: t < L11.t0 ? [0.8, -0.1] : [0, 0], ex: emEx(t < tRule ? 'z멍' : t < tAni ? 'z의심' : t < L11.t0 ? 'z소름' : t < tUse ? 'z의심' : 'z당황'), pose: t >= L11.t0 && t < tUse ? '턱괴기' : A2.pose({}) });
  const [ax, ay] = gfAbove(zx, zy, zs, 0, -70); g += gfEmote(t, tAni + 0.2, ax, ay, 'shock', { hold: 1.2 }) + gfEmote(t, L11.t0 + 0.3, ax, ay, 'q', { hold: 1.6 });
  // 규칙 카드
  const kc = gfIn(t, tGive - 0.1) * (1 - emE(t, tUse - 0.5, tUse - 0.2)), cx0 = lerp(2100, 1010, emE(t, tGive - 0.3, tGive + 0.4)), head = mod > 0.5 ? '취업 규칙 1' : '생존 규칙 1', flip = Math.abs(Math.cos(clamp(mod, 0, 1) * Math.PI));
  if (kc > 0.01) g += `<g transform="translate(${f1(cx0)} 470) rotate(-2) scale(${f1(kc * Math.max(0.05, flip))} ${f1(kc)})"><rect x="-330" y="-220" width="660" height="440" rx="22" fill="${mod > 0.5 ? '#fff' : '#F4E6C4'}" ${snK(8)}/><rect x="-330" y="-220" width="660" height="92" rx="22" fill="${mod > 0.5 ? '#2F3A4E' : '#8A1A14'}"/><rect x="-330" y="-170" width="660" height="42" fill="${mod > 0.5 ? '#2F3A4E' : '#8A1A14'}"/>${dzT(0, -154, head, 52, '#fff')}` +
    (t < tWork - 0.1 ? dzT(0, 40, '단 하나', 96, '#8A1A14', { op: gfIn(t, dzAt('a9', ['단', '하나'], 0.86)) > 0.5 ? 1 : 0 }) : '') +
    (t > tWork - 0.1 ? `<g opacity="${f1(clamp((t - tWork + 0.1) / 0.2, 0, 1))}">${dzT(-170, -10, '일하지', 56, '#1E120C')}${dzT(-170, 60, '않는 자', 56, '#1E120C')}</g>` : '') + (t > tAni - 0.15 ? `<path d="M-40 20 h70 l-22 -22 M30 20 l-22 22" ${snK(10)} fill="none"/><g opacity="${f1(clamp((t - tAni) / 0.2, 0, 1))}">${mod > 0.5 ? dzT(190, 46, '쓸모없음', 52, '#B0302A') : dzT(190, 46, '동물', 84, '#B0302A')}</g>` : '') + `</g>`;
  // 쓸모 게이지 카드 셋
  if (t > tUse - 0.3) { [0, 1, 2].forEach(i => { const k = gfIn(t, tUse - 0.2 + i * 0.12), out = i === 2 ? emE(t, tProve, tProve + 0.9) : 0, lv = i === 2 ? lerp(0.5, 0, out) : 0.72 + 0.12 * Math.sin(t * 3 + i * 2), dead = i === 2 && t > tHuman, x = 920 + i * 330;
      if (k > 0.01) g += `<g transform="translate(${x} 480) scale(${f1(k)})"><rect x="-140" y="-200" width="280" height="400" rx="20" fill="${dead ? '#9AA4AC' : '#fff'}" ${snK(7)}/>` + (dead ? `<g transform="translate(0 -60) scale(.78)">${snPigSh(30, 0, 1, 1).replace('fill="#0A0406"', 'fill="#5E666E"')}</g>` : `<circle cx="0" cy="-96" r="44" fill="${i === 2 ? '#C9D2DA' : '#6E8296'}"/><path d="M-66 20 q66 -110 132 0 Z" fill="${i === 2 ? '#C9D2DA' : '#6E8296'}"/>`) + dzT(-104, 82, '쓸모', 34, '#3A4652', { a: 'start', w: 800 }) + `<rect x="-104" y="104" width="208" height="30" rx="15" fill="#DCE4EA" ${snK(4)}/><rect x="-100" y="108" width="${f1(200 * lv)}" height="22" rx="11" fill="${lv < 0.2 ? '#E5484D' : '#3FA66A'}"/>` + (dead ? '' : dzT(0, 176, i === 2 ? (lv <= 0.01 ? '증명 실패' : '측정 중') : '증명됨', 30, '#3A4652', { w: 800 })) + `</g>` + (dead ? roStamp(x, 640, 0.8, '인간 취급 해제', clamp((t - tHuman) / 0.25, 0, 1), '#E5484D', -8, '#FFF8EA') : ''); }); }
  const over = snToast(132, '생존 조건: 노동 미참여 시 인격 말소', gfIn(t, tAni + 0.35) * (1 - emE(t, L12.t0 - 0.3, L12.t0)), '#FF7A6A');
  const sh = gfShake(t, tAni, 10, 0.3), sh2 = gfShake(t, tHuman, 10, 0.3);
  return { g, over, cam: [960 + sh[0] + sh2[0], 540 + sh[1] + sh2[1], 1] }; };

/* a13: 스스로 찾아가 일하게 해 달라고 빌고, 이름을 계약서에 넘긴다 */
const snSuit = emC({ vest: '#2F3A4E', tee: false });      // 정장 제로(요즘 직장인)
EM.snbeg = (t, lt, a) => { const s0 = emS0('snbeg'), L = emL1('a13');
  const tGo = dzAt('a13', ['찾아가', '스스로'], 0.22), tBeg = dzAt('a13', ['일하게', '여기서'], 0.38), tBow = dzAt('a13', ['빌고', '필고', '빌'], 0.58), tPrice = dzAt('a13', ['대가'], 0.68), tName = dzAt('a13', ['이름'], 0.78), tHand = dzAt('a13', ['넘깁', '넘겨', '계약서'], 0.9);
  const T0 = { tChan: 0, tGold: 0, tPent: 0, tCap: 1e9 };
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#150A10"/><g transform="translate(-1056 1320) scale(2.1)">${snTop(t, T0, { all: 1 })}</g>`;
  // 도장이(책상 뒤가 아니라 옆에 서서 계약서를 내민다)
  const dx = 1430, dy = 900, ds = 0.86, out = emE(t, tPrice - 0.2, tPrice + 0.3);
  // 제로: 걸어 들어와 → 빈다 → 이름표를 넘긴다
  const wk = emE(t, s0 + 0.1, tGo + 0.6), zx = lerp(-160, 560, wk), zy = 900, zs = 0.86, bow = emE(t, tBow - 0.15, tBow + 0.2) * (1 - emE(t, tPrice, tPrice + 0.3));
  g += shadow(zx, zy + 2, 86, 0.35) + emZ({ t, seed: 23, x: zx, y: zy + 30 * bow, s: zs, sy: 1 - 0.16 * bow, turn: 0.45, look: [0.9, bow > 0.3 ? 0.8 : -0.1], ex: emEx(t < tBeg ? 'z결심' : t < tPrice ? 'z울먹' : t < tHand ? 'z당황' : 'z멍'), pose: wk < 0.98 ? walkPose(t * 1.5) : t < tPrice ? A2.pose({ hL: [170, 300], hR: [230, 300] }) : A2.pose({ hR: [lerp(262, 330, emE(t, tName - 0.2, tName + 0.2)), lerp(380, 300, emE(t, tName - 0.2, tName + 0.2))] }) });
  g += emSay(t, tBeg, zx + 120, zy - 600 * zs + 30, '일하게 해 주세요!', { hold: Math.max(1.2, tPrice - tBeg - 0.2), size: 44 });
  g += shadow(dx, dy + 4, 92 * ds, 0.35) + snDojang(dx, dy, ds, t, { lookX: -1, flip: false, eye: t > tPrice ? 'narrow' : null, mouth: t > tHand ? 'grin' : null, box: false });
  // 계약서(작게): 도장이가 내민다
  const px = lerp(dx - 150, 1010, out), py = lerp(dy - 220, 500, out), kp = gfIn(t, tPrice - 0.25);
  if (kp > 0.01) g += `<g transform="translate(${f1(px)} ${f1(py)}) rotate(-4) scale(${f1(kp * lerp(0.4, 1, out))})"><rect x="-150" y="-190" width="300" height="380" rx="6" fill="#EAD9B0" ${snK(6)}/>${snKan(0, -120, '契約書', 46, '#2A1A12')}<path d="M-100 -96 H100" stroke="#2A1A12" stroke-width="4"/>${[0, 1, 2].map(i => `<path d="M-104 ${-50 + i * 44} H${100 - i * 40}" stroke="#4A3626" stroke-width="6" stroke-linecap="round" opacity=".5"/>`).join('')}<rect x="-110" y="82" width="220" height="76" rx="8" fill="none" stroke="#8A6A3E" stroke-width="3" stroke-dasharray="10 8"/>${dzT(-96, 64, '이름', 22, '#6A4A2A', { a: 'start', w: 800 })}</g>`;
  // 이름표가 제로의 손에서 계약서로
  const kn = gfIn(t, tName - 0.2), fl = easeInOut(clamp((t - tHand) / 0.6, 0, 1)), hx = zx + 110, hy = zy - 230, nx = lerp(hx, 1010, fl), ny = lerp(hy, 620, fl) - 150 * Math.sin(fl * Math.PI);
  if (kn > 0.01) g += `<g transform="translate(${f1(nx)} ${f1(ny)}) rotate(${f1(lerp(-8, -4, fl))}) scale(${f1(kn * lerp(1, 0.9, fl))})"><rect x="-100" y="-34" width="200" height="68" rx="12" fill="#FFF8EA" ${snK(6)}/>${dzT(0, 20, '치히로', 48, '#1E2A4A')}</g>` + gfRing(t, tHand + 0.6, 1010, 620, 40, 300, '#C8201B', 12, 0.45);
  g += roChip(1010, 236, '일자리의 값 = 이름', gfIn(t, tHand + 0.7), { fs: 44, bg: '#FFE7DF', col: '#8A1A14' });
  const sh = gfShake(t, tHand + 0.6, 10, 0.3); return { g, cam: [960 + sh[0], 540 + sh[1], lerp(1, 1.05, emE(t, tPrice, L.t1))] }; };
