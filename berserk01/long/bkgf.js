/* 베르세르크 편 — 훅(대본 4~16행) + 제목 카드.
   한 편을 꿰는 표시: 왼쪽 위 '영구 디버프' 상태창(우리 디자인). 붉은 표식 하나로 시작해 줄마다 디버프가 쌓인다.
   지킬 것: 가츠의 차림(망토 · 흉터 · 의수 · 갑옷), 드래곤 슬레이어 모양, 작품의 낙인 모양, 작품 인물(페무토 · 그리피스 · 해골 기사 · 고드 핸드 다섯)의 모습은 그리지 않는다.
   쇳덩이는 끝이 뭉툭한 민짜 철판(손잡이만 감음), 표식은 '원 안의 핏방울'(우리 것). 손가락 하나만 든 손 없음. 물건은 손이 옮긴다.
   헬퍼는 강철의 연금술사 편(hggf.js · hggf2.js: hgT · hgWin · hgZ · hgSubtitle)과 앞 편들(em* · ro* · dz*)을 같이 쓴다. */
const BK_RED = '#E0283A';
const bkDefs = () => `<linearGradient id="bkInk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050507"/><stop offset=".7" stop-color="#111117"/><stop offset="1" stop-color="#1B1B22"/></linearGradient>
<linearGradient id="bkStorm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16161C"/><stop offset="1" stop-color="#2A2A33"/></linearGradient>
<radialGradient id="bkRedG"><stop offset="0" stop-color="#FF3B3B" stop-opacity=".9"/><stop offset="1" stop-color="#FF3B3B" stop-opacity="0"/></radialGradient>
<radialGradient id="bkMoonG"><stop offset="0" stop-color="#E8E8E0" stop-opacity=".45"/><stop offset="1" stop-color="#E8E8E0" stop-opacity="0"/></radialGradient>
<radialGradient id="bkWhiteG"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".9"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
<radialGradient id="bkVort"><stop offset="0" stop-color="#000"/><stop offset=".55" stop-color="#14040A"/><stop offset="1" stop-color="#3A0A12" stop-opacity="0"/></radialGradient>
<pattern id="bkHatch" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0 V16" stroke="#FFFFFF" stroke-opacity=".045" stroke-width="2"/></pattern>
<pattern id="bkHatch2" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(-50)"><path d="M0 0 V11" stroke="#000" stroke-opacity=".5" stroke-width="2"/></pattern>
<pattern id="bkHatch3" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><path d="M0 0 V9" stroke="#000" stroke-opacity=".35" stroke-width="2"/></pattern>
<clipPath id="bkInsetClip"><circle r="230"/></clipPath>
<clipPath id="bkGround"><rect x="-600" y="-600" width="3200" height="1484"/></clipPath>
<clipPath id="bkCardClip"><rect x="-160" y="-180" width="320" height="250" rx="12"/></clipPath>
<radialGradient id="bkFireG"><stop offset="0" stop-color="#FF9A3A" stop-opacity=".55"/><stop offset="1" stop-color="#FF9A3A" stop-opacity="0"/></radialGradient>
<linearGradient id="bkDawnSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A3050"/><stop offset=".55" stop-color="#8A6A7A"/><stop offset="1" stop-color="#F2A96A"/></linearGradient>
<clipPath id="bkMirror"><rect x="260" y="350" width="200" height="360" rx="12"/></clipPath>`;
const bkT = (x, y, s, fs, fill, o = {}) => hgT(x, y, s, fs, fill, o);
const bkA = (id, keys, fb) => hgA(id, keys, fb);
const BKK = (w = 6, c = '#141414') => HGK(w, c);

/* ---------- 배경 · 날씨 ---------- */
function bkNightBg(t, o = {}) { let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="url(#${o.storm ? 'bkStorm' : 'bkInk'})"/><rect x="-400" y="-300" width="2720" height="1680" fill="url(#bkHatch)"/>`;
  if (o.moon) { const [mx, my] = o.moon; g += `<circle cx="${mx}" cy="${my}" r="230" fill="url(#bkMoonG)"/><circle cx="${mx}" cy="${my}" r="72" fill="#D8D8CF" stroke="#141414" stroke-width="5"/><circle cx="${mx}" cy="${my}" r="72" fill="url(#bkHatch3)"/><circle cx="${mx - 20}" cy="${my - 12}" r="14" fill="#BDBDB3"/><circle cx="${mx + 22}" cy="${my + 20}" r="9" fill="#BDBDB3"/>`; }
  g += `<path d="M-400 760 Q-120 650 180 720 Q520 610 860 700 Q1200 620 1500 692 Q1820 626 2320 700 V1400 H-400 Z" fill="#0B0B0E" stroke="#4E4E5A" stroke-width="4"/>` +
    `<rect x="-400" y="880" width="2720" height="520" fill="#15151A"/><rect x="-400" y="880" width="2720" height="520" fill="url(#bkHatch2)"/><path d="M-400 880 H2320" stroke="#8C8C98" stroke-width="5"/>`;
  return g; }
// 빗줄기(화면 좌표, 덮개 층)
function bkRain(t, op = 1, n = 80) { if (op <= 0.01) return ''; let g = `<g opacity="${f1(op)}" stroke="#C9CCD6" stroke-width="3" stroke-linecap="round">`;
  for (let i = 0; i < n; i++) { const sp = 1500 + 600 * hash(i * 3.1), x0 = -200 + hash(i * 1.7) * 2500, ph = hash(i * 2.3), y = ((t * sp + ph * 1600) % 1600) - 260, x = x0 - y * 0.28;
    g += `<path d="M${f1(x)} ${f1(y)} l-11 42" stroke-opacity="${f1(0.14 + 0.26 * hash(i * 5.1))}"/>`; }
  return g + `</g>`; }
const bkRock = (x, y, s) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M-170 0 Q-190 -120 -110 -200 Q-20 -260 70 -220 Q170 -170 180 -60 Q186 -20 170 0 Z" fill="#1E1E24" ${BKK(6, '#8C8C98')}/><path d="M-170 0 Q-190 -120 -110 -200 Q-20 -260 70 -220 Q170 -170 180 -60 Q186 -20 170 0 Z" fill="url(#bkHatch2)"/><path d="M-90 -170 Q-40 -200 10 -190" stroke="#8C8C98" stroke-width="4" fill="none"/></g>`;

/* ---------- 표식 · 인물 ---------- */
// 우리 표식: 원 안의 핏방울(작품의 낙인 모양이 아님)
const bkMark = (x, y, s, t, glow = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${glow > 0.01 ? `<circle r="74" fill="url(#bkRedG)" opacity="${f1(glow * (0.72 + 0.28 * Math.sin(t * 5)))}"/>` : ''}<circle r="27" fill="none" stroke="${BK_RED}" stroke-width="7"/><path d="M0 -17 Q13 2 10 9 Q6 17 0 17 Q-6 17 -10 9 Q-13 2 0 -17 Z" fill="${BK_RED}"/></g>`;
// 제로(가츠 역할): 잉크 톤 회색. 목 뒤에서 붉은빛이 새어 나온다(몸 뒤에 먼저 그림)
function bkZ(o) { const s = o.s || 1, gl = o.glow == null ? 0.5 : o.glow; let g = '';
  if (gl > 0.01) g += `<circle cx="${f1(o.x + 6 * s)}" cy="${f1(o.y - 268 * s)}" r="${f1(96 * s)}" fill="url(#bkRedG)" opacity="${f1(gl * (0.75 + 0.25 * Math.sin((o.t || 0) * 5)))}"/>`;
  g += hgZ(Object.assign({ gray: 1 }, o));
  if (o.cuts) { const k = o.cuts; g += `<g opacity="${f1(k)}" stroke="${BK_RED}" stroke-width="${f1(6 * s)}" stroke-linecap="round" fill="none"><path d="M${f1(o.x + 44 * s)} ${f1(o.y - 432 * s)} l${f1(26 * s)} ${f1(-18 * s)}"/><path d="M${f1(o.x - 60 * s)} ${f1(o.y - 380 * s)} l${f1(20 * s)} ${f1(14 * s)}"/><path d="M${f1(o.x - 70 * s)} ${f1(o.y - 200 * s)} l${f1(24 * s)} ${f1(-10 * s)}"/><path d="M${f1(o.x + 60 * s)} ${f1(o.y - 150 * s)} l${f1(18 * s)} ${f1(12 * s)}"/></g>`; }
  return g; }
// 얼굴 없는 흰 그림자(친구 · 군중)
const bkShade = (x, y, s, col = '#E8E8E8', op = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})" opacity="${f1(op)}"><circle cx="0" cy="-400" r="110" fill="${col}" ${BKK(7)}/><path d="M-70 -290 Q-90 -160 -70 -40 L-40 0 H40 L70 -40 Q90 -160 70 -290 Z" fill="${col}" ${BKK(7)}/></g>`;
// 악령: 검은 덩어리 + 흰 눈(붉은 눈동자)
function bkWisp(x, y, s, t, seed = 0, op = 1) { const b = Math.sin(t * 3 + seed) * 8, w = Math.sin(t * 6 + seed) * 4;
  return `<g transform="translate(${f1(x)} ${f1(y + b)}) scale(${s})" opacity="${f1(op)}"><path d="M-46 34 Q-58 -46 0 -58 Q58 -46 46 34 Q34 ${f1(20 + w)} 22 38 Q11 ${f1(22 - w)} 0 40 Q-11 ${f1(22 + w)} -22 38 Q-34 ${f1(20 - w)} -46 34 Z" fill="#050506" stroke="#45454F" stroke-width="3"/>` +
    `<ellipse cx="-16" cy="-16" rx="10" ry="12" fill="#fff"/><ellipse cx="16" cy="-16" rx="10" ry="12" fill="#fff"/><circle cx="-14" cy="-13" r="4.5" fill="${BK_RED}"/><circle cx="18" cy="-13" r="4.5" fill="${BK_RED}"/></g>`; }
// 사람 키만 한 민짜 쇳덩이. (x, y) = 손잡이를 쥔 점, a = 기울기(0 = 위로, 180 = 아래로), L = 길이
function bkSlab(x, y, a, s, o = {}) { const L = (o.L || 380), W = 112;
  let g = `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${s})">`;
  if (o.glow) g += `<rect x="${-W / 2 - 22}" y="${-L - 118}" width="${W + 44}" height="${L + 40}" rx="30" fill="#fff" opacity="${f1(0.35 * o.glow)}" filter="url(#hgSoft)"/>`;
  g += `<rect x="-17" y="-112" width="34" height="140" rx="10" fill="#3A2E26" ${BKK(5)}/>` + [0, 1, 2, 3].map(i => `<path d="M-17 ${-98 + i * 30} L17 ${-84 + i * 30}" stroke="#7A6A5A" stroke-width="5"/>`).join('') +
    `<rect x="${-W / 2}" y="${-L - 98}" width="${W}" height="${L}" rx="10" fill="#4A4A52" ${BKK(7, '#B8B8C4')}/><rect x="${-W / 2}" y="${-L - 98}" width="${W}" height="${L}" rx="10" fill="url(#bkHatch3)"/><path d="M${-W / 2 + 18} ${-L - 80} V-118" stroke="#8C8C96" stroke-width="5"/>` +
    '';
  if (o.glow) g += `<rect x="${-W / 2}" y="${-L - 98}" width="${W}" height="${L}" rx="10" fill="none" stroke="#fff" stroke-width="${f1(6 + 6 * o.glow)}" opacity="${f1(o.glow)}"/>`;
  return g + `</g>`; }

/* ---------- 상태창(왼쪽 위) ---------- */
const bkWorkChip = (k) => k <= 0.01 ? '' : `<g data-qa="hud" transform="translate(48 36) scale(${f1(k * 100) / 100})"><rect width="${f1(gfTextW('『베르세르크』', 44) + 60)}" height="112" rx="14" fill="#0A0A0C" fill-opacity=".92" stroke="#8C8C98" stroke-width="3"/>${bkT(30, 40, '오늘의 작품', 28, '#B8B8C4', { a: 'start', w: 800 })}${bkT(30, 90, '『베르세르크』', 44, '#fff', { a: 'start', serif: 1, w: 700 })}</g>`;
// 줄: [글, 나타나는 시각, 붉은 글?]. 창은 줄 수만큼 자라고 새 줄은 번쩍 하며 들어온다
function bkHud(t, rows, k = 1) { if (k <= 0.01) return ''; const on = rows.filter(r => t >= r[1] - 0.05); if (!on.length) return '';
  const W = 560, H0 = 70, RH = 56, hh = H0 + RH * on.length - RH * (1 - clamp((t - on[on.length - 1][1] + 0.05) / 0.25, 0, 1));
  let g = `<g data-qa="hud" transform="translate(48 36) scale(${f1(k * 1000) / 1000})"><rect width="${W}" height="${f1(hh)}" rx="10" fill="#08080A" fill-opacity=".97" stroke="#6A1A22" stroke-width="3"/>` +
    `<g transform="translate(40 38)">${bkMark(0, 0, 0.62, t, 0.6)}</g>${bkT(84, 48, '영구 디버프', 30, '#FF6A72', { a: 'start', w: 800, ls: 4 })}<path d="M24 66 H${W - 24}" stroke="#6A1A22" stroke-width="2"/>`;
  on.forEach((r, i) => { const u = clamp((t - r[1]) / 0.35, 0, 1), y = H0 + RH * i + 38, fl = 1 - u;
    g += `<g opacity="${f1(clamp(u * 2, 0, 1))}" transform="translate(${f1(-20 * fl)} 0)"><path d="M34 ${y - 12} l10 10 l-10 10 l-10 -10 Z" fill="${r[2] ? BK_RED : '#9A9AA6'}"/>${bkT(60, y + 10, r[0], 32, r[2] ? '#FF8A90' : '#E8E8EE', { a: 'start', w: 700 })}</g>`;
    if (fl > 0.01) g += `<rect x="6" y="${y - 26}" width="${W - 12}" height="50" rx="6" fill="#FF3B3B" opacity="${f1(0.35 * fl)}"/>`; });
  return g + `</g>`; }
const bkRows = () => [['제물의 낙인', bkA('h3', ['낙인'], 0.6) + 0.1, 0], ['수면 불가', bkA('h5', ['잠을', '잠'], 0.7), 0], ['사후 영혼 귀속 확정', bkA('h6', ['빨려'], 0.82), 0], ['보스 격파 확률 0.00%', bkA('h8', ['0', '영', '퍼센트'], 0.2), 1]];
// 가운데 가로선 알림(소울라이크 문법, 우리 디자인)
function bkBanner(t, t0, t1, text, o = {}) { if (t < t0 - 0.01 || t > t1 + 0.6) return ''; const k = clamp((t - t0) / 0.45, 0, 1) * clamp((t1 + 0.6 - t) / 0.6, 0, 1), y = o.y || 470, col = o.col || '#E8E2D0', sp = 0.6 + 0.4 * k;
  return `<g data-qa="banner" opacity="${f1(k)}"><rect x="0" y="${y - 74}" width="1920" height="148" fill="#000" opacity=".6"/><path d="M${f1(960 - 760 * sp)} ${y - 66} H${f1(960 + 760 * sp)} M${f1(960 - 760 * sp)} ${y + 66} H${f1(960 + 760 * sp)}" stroke="${col}" stroke-opacity=".45" stroke-width="2"/>${bkT(960, y + 24, text, o.fs || 68, col, { serif: 1, w: 700, ls: 10 })}</g>`; }

/* ---------- h1~h2: 비 오는 밤 · 투표 · 인생 카드 ---------- */
function bkVoter(x, y, lit) { return `<g transform="translate(${f1(x)} ${f1(y)})"><circle cy="-34" r="20" fill="${lit ? BK_RED : '#3A3A44'}" ${BKK(4, '#9A9AA6')}/><path d="M-24 18 Q-24 -10 0 -12 Q24 -10 24 18 Z" fill="${lit ? BK_RED : '#3A3A44'}" ${BKK(4, '#9A9AA6')}/></g>`; }
function bkLifeCard(x, y, k, title, icon, o = {}) { if (k <= 0.01) return ''; const fl = o.flip || 0, sx = Math.abs(Math.cos(fl * Math.PI)), back = fl > 0.5;
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * sx * 100) / 100} ${f1(k * 100) / 100}) rotate(${o.rot || 0})"><rect x="-170" y="-200" width="340" height="400" rx="18" fill="${back ? '#1A0608' : '#E8E6DE'}" ${BKK(7)}/><rect x="-170" y="-200" width="340" height="400" rx="18" fill="url(#bkHatch3)" opacity="${back ? 0.6 : 0.25}"/>` +
    `<rect x="-150" y="-180" width="300" height="210" rx="10" fill="${back ? '#2A0A0E' : '#CFCCC2'}" stroke="#141414" stroke-width="4"/>${back ? (o.backIcon || '') : icon}${bkT(0, 120, back ? (o.backTitle || title) : title, 44, back ? '#FF8A90' : '#141414', { serif: 1, w: 800 })}</g>`; }
const BK_ICON_STORM = `<g transform="translate(0 -76)"><path d="M-70 10 Q-80 -40 -30 -44 Q-10 -80 30 -60 Q76 -66 74 -20 Q100 0 76 20 H-60 Q-90 18 -70 10 Z" fill="#3A3A44" ${'stroke="#141414" stroke-width="5"'}/><path d="M-8 24 L-26 64 H-4 L-18 100 L24 52 H2 L16 24 Z" fill="#F2F2EA" stroke="#141414" stroke-width="4"/>${[-50, 44, -30, 60].map((x, i) => `<path d="M${x} ${34 + i * 6} l-8 22" stroke="#8C9CB8" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>`;
const BK_ICON_HANDS = `<g transform="translate(0 -60)"><circle cx="-50" cy="-56" r="26" fill="#fff" stroke="#141414" stroke-width="5"/><path d="M-50 -30 V40 M-50 40 L-70 80 M-50 40 L-30 80 M-50 0 L-90 22 M-50 0 L0 10" stroke="#141414" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="50" cy="-56" r="26" fill="#fff" stroke="#141414" stroke-width="5"/><path d="M50 -30 V40 M50 40 L30 80 M50 40 L70 80 M50 0 L90 22 M50 0 L0 10" stroke="#141414" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="0" cy="10" r="9" fill="#141414"/></g>`;
const BK_ICON_BROKEN = `<g transform="translate(0 -60)"><circle cx="-50" cy="-56" r="26" fill="#5A2A2E" stroke="#141414" stroke-width="5"/><path d="M-50 -30 V40 M-50 40 L-70 80 M-50 40 L-30 80 M-50 0 L-90 22 M-50 0 L-16 10" stroke="#C9A0A4" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="50" cy="-56" r="26" fill="#5A2A2E" stroke="#141414" stroke-width="5"/><path d="M50 -30 V40 M50 40 L30 80 M50 40 L70 80 M50 0 L90 22 M50 0 L16 10" stroke="#C9A0A4" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-6 -20 L8 0 L-8 18 L6 40" stroke="${BK_RED}" stroke-width="7" fill="none"/></g>`;
EM.bkopen = (t, lt, a) => { const s0 = emS0('bkopen'), L1 = emL1('h1'), L2 = emL1('h2');
  const tWork = bkA('h1', ['베르세르크', '베르'], 0.62), tNine = bkA('h1', ['아홉'], 0.5), tGuts = bkA('h1', ['가츠', '가치'], 0.86);
  const tTrag = bkA('h2', ['비극'], 0.3), tFriend = bkA('h2', ['친구'], 0.6), tBet = bkA('h2', ['배신'], 0.82);
  const ZX = 560, ZY = 880, S = 1.02, sad = t >= tBet + 0.2;
  let g = bkNightBg(t, { moon: [1560, 190] });
  // 제로: 빗속을 걸어 들어와 선다
  const mw = moWalk(t, { x0: ZX - 260, x1: ZX, t0: s0, t1: s0 + 1.6, s: S }), walk = t < s0 + 1.6 ? 0 : 1, x = t < s0 + 1.6 ? mw.x : ZX;
  g += shadow(x, ZY + 2, 82, 0.45) + bkZ({ t, seed: 3, x, y: ZY, s: S, glow: 0.3, look: t < L2.t0 ? [0.6, -0.1] : sad ? [0.3, 0.5] : [0.7, 0], ex: emEx(sad ? 'z울먹' : 'z진지'), pose: walk < 1 ? mw.pose : A2.pose({}) });
  if (t >= tGuts - 0.1) g += gfChipAt(t, tGuts, x, ZY - 620 * S, '주인공 · 가츠', { size: 36, bg: '#E8E6DE' });
  // h1: 투표 창
  const pk = gfIn(t, L1.t0 + 0.6) * gfOut(t, L2.t0 - 0.1);
  if (pk > 0.01) { let inner = ''; for (let i = 0; i < 10; i++) { const lit = t >= tNine - 0.35 + i * 0.05 && i < 9; inner += bkVoter(-220 + (i % 5) * 110, -10 + Math.floor(i / 5) * 110, lit); }
    if (t >= tNine + 0.2) inner += `<g transform="translate(0 196) scale(${f1(gfIn(t, tNine + 0.2) * 100) / 100})">${bkT(0, 0, '10명 중 9명', 44, '#FF8A90', { w: 800 })}</g>`;
    g += hgWin(1380, 470, 640, 470, pk, '가장 가혹한 주인공은?', `<g transform="translate(0 -20)">${inner}</g>`, { bg: '#0E0E12', st: '#8C8C98', tc: '#fff' }); }
  // h2: 인생 카드 두 장
  const c1 = gfIn(t, tTrag - 0.2), c2 = gfIn(t, tFriend - 0.2), fl = emE(t, tBet - 0.05, tBet + 0.3);
  g += bkLifeCard(1170, 470, c1, '탄생 — 비극', BK_ICON_STORM, { rot: -3 }) + bkLifeCard(1590, 470, c2, '믿었던 친구', BK_ICON_HANDS, { rot: 3, flip: fl, backTitle: '믿었던 친구', backIcon: BK_ICON_BROKEN });
  if (t >= tBet + 0.2) g += `<g transform="translate(1590 330)">${gfStamp(t, tBet + 0.25, '배신', { size: 60, rot: -8 })}</g>`;
  if (c1 > 0.01 && t < tFriend) g += `<path d="M1170 700 Q1380 760 1590 700" stroke="#8C8C98" stroke-width="4" stroke-dasharray="14 12" fill="none" opacity="${f1(c1 * 0.7)}"/>`;
  const k = emE(t, s0, L2.t1);
  return { g, over: bkRain(t, 1) + bkWorkChip(gfIn(t, tWork - 0.1)), cam: [lerp(940, 980, k), lerp(540, 530, k), lerp(1.0, 1.05, k)] }; };

/* ---------- h3~h6: 표식 · 디버프 설명 · 악령 · 소용돌이 ---------- */
function bkVortex(x, y, r, t, k) { if (k <= 0.01) return ''; let g = `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * 100) / 100})"><circle r="${r * 1.35}" fill="url(#bkVort)"/>`;
  for (let i = 0; i < 4; i++) { const ph = t * 2.2 + i * Math.PI / 2; let d = ''; for (let j = 0; j <= 26; j++) { const u = j / 26, an = ph + u * 5.4, rr = r * (1 - u * 0.92); d += `${j ? 'L' : 'M'}${f1(Math.cos(an) * rr)} ${f1(Math.sin(an) * rr * 0.6)} `; } g += `<path d="${d}" fill="none" stroke="${i % 2 ? '#5A1018' : '#2A2A33'}" stroke-width="${10 - i}" stroke-linecap="round"/>`; }
  return g + `<circle r="22" fill="#000"/></g>`; }
const bkSoul = (x, y, s, t) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><circle r="60" fill="url(#bkWhiteG)"/><path d="M0 -44 Q30 -10 24 16 Q16 38 0 38 Q-16 38 -24 16 Q-30 -10 0 -44 Z" fill="#F4F4EE" stroke="#141414" stroke-width="4"/><circle cx="-8" cy="12" r="4" fill="#141414"/><circle cx="8" cy="12" r="4" fill="#141414"/></g>`;
EM.bkbrand = (t, lt, a) => { const s0 = emS0('bkbrand'), L3 = emL1('h3'), L4 = emL1('h4'), L5 = emL1('h5'), L6 = emL1('h6');
  const tNeck = bkA('h3', ['목'], 0.15), tBrand = bkA('h3', ['낙인'], 0.6), tAwful = bkA('h4', ['끔찍'], 0.6);
  const tNight = bkA('h5', ['밤마다', '밤'], 0.05), tGhost = bkA('h5', ['악령'], 0.18), tSleep = bkA('h5', ['잠을', '잠'], 0.7);
  const tLong = bkA('h6', ['천수'], 0.3), tDie = bkA('h6', ['죽는'], 0.5), tVort = bkA('h6', ['소용돌이'], 0.75), tSuck = bkA('h6', ['빨려'], 0.82);
  const night = t >= L5.t0 - 0.3, ZX = night ? 700 : 560, ZY = 880, S = night ? 0.9 : 1.02;
  let g = bkNightBg(t, { moon: t >= L6.t0 - 0.3 ? null : night ? [1640, 180] : [1560, 190] });
  if (night) g += bkRock(ZX - 150, ZY, 1.1);
  // 악령: 가장자리에서 스멀스멀 다가온다(h5), h6에 물러난다
  if (night) { const come = emE(t, tGhost - 0.3, tGhost + 1.6), back = emE(t, tLong - 0.2, tLong + 0.8);
    [[-120, 520, 1.0, 0], [-160, 760, 0.8, 1], [2040, 470, 1.1, 2], [2080, 700, 0.9, 3], [1980, 300, 0.7, 4], [-80, 300, 0.7, 5]].forEach(([x0, y0, s, i]) => { const tx = x0 < 960 ? ZX - 430 + 60 * (i % 3) : ZX + 380 + 120 * (i % 3), xx = lerp(x0, tx, come * (1 - 0.7 * back)) + 14 * Math.sin(t * 1.7 + i);
      g += bkWisp(xx, y0 + 30 * Math.sin(t * 1.1 + i), s * 1.5, t, i, 0.95 * (1 - 0.6 * back)); }); }
  g += shadow(ZX, ZY + 2, 80 * S, 0.45) + bkZ({ t, seed: 3, x: ZX, y: ZY, s: S, glow: t >= tBrand - 0.2 ? 0.9 : 0.4, look: night ? [0.6, 0] : [-0.4, 0.1], ex: emEx(!night ? (t < tAwful ? 'z진지' : 'z소름') : t < tLong ? 'z멍' : 'z소름'), pose: A2.pose({}) });
  // h3: 확대 원(뒷목) + 연결선
  const ik = gfIn(t, tNeck - 0.1, 3.0, 0.5) * gfOut(t, tAwful - 0.45, 0.25);
  if (ik > 0.01) { const IX = 1300, IY = 470, drip = emE(t, tBrand + 0.1, tBrand + 1.2);
    let inner = `<rect x="-240" y="-240" width="480" height="480" fill="#2A2A31"/><rect x="-240" y="-240" width="480" height="480" fill="url(#bkHatch)"/>` +
      `<circle cx="0" cy="-190" r="190" fill="#F2F2EC" ${BKK(8)}/><path d="M-70 -30 Q-74 60 -90 120 H90 Q74 60 70 -30 Z" fill="#F2F2EC" ${BKK(8)}/><path d="M-240 150 Q-120 90 -80 110 Q0 150 80 110 Q120 90 240 150 V260 H-240 Z" fill="#6A6A74" ${BKK(8)}/><path d="M-240 150 Q-120 90 -80 110 Q0 150 80 110 Q120 90 240 150 V260 H-240 Z" fill="url(#bkHatch3)"/>`;
    if (t >= tBrand - 0.3) { const bk = gfIn(t, tBrand - 0.3, 3.2, 0.4); inner += `<g transform="translate(0 30) scale(${f1(bk * 1.9 * 100) / 100})">${bkMark(0, 0, 1, t, 1)}</g><path d="M6 66 Q4 ${f1(66 + 60 * drip)} 10 ${f1(70 + 70 * drip)}" stroke="${BK_RED}" stroke-width="9" stroke-linecap="round" fill="none"/>`; }
    g += `<path d="M${ZX + 40} ${ZY - 290} L${IX - 200} ${IY + 60}" stroke="#C9CCD6" stroke-width="4" stroke-dasharray="12 10" opacity="${f1(ik * 0.8)}"/>` +
      `<g transform="translate(${IX} ${IY}) scale(${f1(ik * 100) / 100})"><g clip-path="url(#bkInsetClip)">${inner}</g><circle r="230" fill="none" stroke="#E8E8EE" stroke-width="8"/>${bkT(0, 290, '뒷목', 36, '#E8E8EE', { w: 800 })}</g>`; }
  // h4: 설명 창(짧게)
  const dk = gfIn(t, tAwful - 0.2) * gfOut(t, L5.t0 - 0.35);
  if (dk > 0.01 && ik < 0.05) g += hgWin(1340, 470, 640, 330, dk, '제물의 낙인', `<g transform="translate(-250 30)">${bkMark(0, 0, 1.2, t, 0.8)}</g>${bkT(-170, 10, '효과', 30, '#FF8A90', { a: 'start', w: 800 })}${bkT(-170, 66, '???', 52, '#E8E8EE', { a: 'start' })}`, { bg: '#0E0E12', st: '#6A1A22', tc: '#fff' });
  // h5: 잠 못 듦
  if (night && t < L6.t0 + 0.2) { g += emThink(t, tNight + 0.4, ZX + 240, ZY - 600 * S, 200, 110, bkT(0, 16, 'Zzz', 52, '#141414'), { t1: L6.t0 - 0.1, from: [ZX + 60, ZY - 520 * S] });
    if (t >= tSleep && t < L6.t0 - 0.1) g += `<path data-qa="cover" d="M${ZX + 160} ${f1(ZY - 600 * S + 30)} L${ZX + 320} ${f1(ZY - 600 * S - 30)}" stroke="${BK_RED}" stroke-width="12" stroke-linecap="round" opacity="${f1(emE(t, tSleep, tSleep + 0.2))}"/>`; }
  // h6: 수명 막대 → 영혼 → 소용돌이
  if (t >= L6.t0 - 0.2) { const bk = gfIn(t, L6.t0 - 0.2) * gfOut(t, tDie + 0.6), fill = emE(t, L6.t0 + 0.2, tLong + 0.3), VX = 1330, VY = 360;
    if (bk > 0.01) g += `<g transform="translate(1180 690) scale(${f1(bk * 100) / 100})"><rect x="-260" y="-44" width="520" height="88" rx="12" fill="#0E0E12" ${BKK(4, '#8C8C98')}/>${bkT(-236, 12, '수명', 30, '#B8B8C4', { a: 'start', w: 800 })}<rect x="-150" y="-14" width="300" height="28" rx="8" fill="#2A2A33"/><rect x="-150" y="-14" width="${f1(300 * fill)}" height="28" rx="8" fill="#D8D8CF"/>${fill > 0.98 ? bkT(236, 12, '천수', 30, '#fff', { a: 'end', w: 800 }) : ''}</g>`;
    g += bkVortex(VX, VY, 190, t, gfIn(t, tVort - 0.5, 2.4, 0.6));
    if (t >= tDie) { const u = emE(t, tDie, tSuck + 0.7), sx = lerp(ZX, VX, u), sy = lerp(ZY - 330 * S, VY, u) - 160 * Math.sin(Math.PI * u), sc = lerp(0.9, 0.2, emE(t, tSuck, tSuck + 0.7));
      if (u < 0.999) g += bkSoul(sx, sy, sc, t); } }
  const zIn = ik > 0.05 ? 0 : 0, k = emE(t, s0, L6.t1);
  return { g, over: bkRain(t, night ? 0.55 : 1) + bkWorkChip(gfOut(t, tBrand, 0.2)) + bkHud(t, bkRows(), 1), cam: [lerp(960, 980, k), lerp(540, 520, k), lerp(1.0, 1.04, k) + zIn] }; };

/* ---------- h7~h8: 하늘에서 내려오는 손 · 보스 막대 · 성립 불가 ---------- */
function bkGodHand(x, y, s, t) { return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s}) rotate(180)"><path d="M-170 120 Q-190 -40 -150 -120 L-160 -330 Q-160 -370 -126 -372 Q-92 -370 -90 -330 L-86 -170 L-80 -420 Q-80 -460 -44 -462 Q-8 -460 -8 -420 L-4 -180 L8 -440 Q10 -480 46 -480 Q82 -478 80 -438 L74 -170 L96 -380 Q100 -416 134 -414 Q166 -410 164 -372 L150 -120 L200 -210 Q224 -244 256 -228 Q282 -210 266 -176 L170 80 Q140 160 40 180 H-80 Q-160 170 -170 120 Z" fill="#060608" stroke="#5A1018" stroke-width="10" stroke-linejoin="round"/>` +
  `<path d="M-120 60 Q-20 100 100 50" stroke="#2A2A33" stroke-width="6" fill="none"/><path d="M-170 120 Q-190 -40 -150 -120 L-160 -330 Q-160 -370 -126 -372 Q-92 -370 -90 -330 L-86 -170 L-80 -420 Q-80 -460 -44 -462 Q-8 -460 -8 -420 L-4 -180 L8 -440 Q10 -480 46 -480 Q82 -478 80 -438 L74 -170 L96 -380 Q100 -416 134 -414 Q166 -410 164 -372 L150 -120 L200 -210 Q224 -244 256 -228 Q282 -210 266 -176 L170 80 Q140 160 40 180 H-80 Q-160 170 -170 120 Z" fill="url(#bkHatch)"/></g>`; }
EM.bkboss = (t, lt, a) => { const s0 = emS0('bkboss'), L7 = emL1('h7'), L8 = emL1('h8');
  const tGod = bkA('h7', ['신'], 0.55), tName = bkA('h7', ['고드', '핸드'], 0.8), tZero = bkA('h8', ['0', '영', '퍼센트'], 0.2), tGame = bkA('h8', ['게임'], 0.55), tDesp = bkA('h8', ['절망'], 0.88);
  let g = bkNightBg(t, { storm: 1 });
  // 구름이 갈라지고 손이 내려온다
  const open = emE(t, L7.t0 - 0.2, tGod + 0.2), hand = A2.spring(t, tGod - 0.35, 1.6, 0.6), hy = lerp(-700, 210, clamp(hand, 0, 1.05));
  g += `<path d="M-400 -300 H${f1(960 - 420 * open)} Q${f1(900 - 300 * open)} 0 ${f1(960 - 520 * open)} 160 Q${f1(700 - 200 * open)} 230 -400 200 Z" fill="#0E0E12" stroke="#3A3A44" stroke-width="5"/><path d="M2320 -300 H${f1(960 + 420 * open)} Q${f1(1020 + 300 * open)} 0 ${f1(960 + 520 * open)} 160 Q${f1(1220 + 200 * open)} 230 2320 200 Z" fill="#0E0E12" stroke="#3A3A44" stroke-width="5"/>`;
  if (open > 0.05) g += `<rect x="${f1(960 - 420 * open)}" y="-300" width="${f1(840 * open)}" height="500" fill="${BK_RED}" opacity="${f1(0.12 * open)}"/>`;
  if (t >= tGod - 0.4) g += bkGodHand(960, hy, 1.15, t);
  const ZX = 520, ZY = 880, S = 0.72, dark = emE(t, tDesp - 0.1, tDesp + 0.5);
  g += shadow(ZX, ZY + 2, 60, 0.45) + bkZ({ t, seed: 3, x: ZX, y: ZY, s: S, glow: 0.7, look: [0.5, -0.9], ex: emEx(t < tGod ? 'z진지' : t < tDesp ? 'z충격' : 'z멍'), pose: A2.pose({}) });
  // 보스 이름표 + 체력 막대(화면 아래, 자막 위)
  let ui = ''; const bb = gfIn(t, tName - 0.1, 2.6, 0.6);
  if (bb > 0.01) ui += `<g data-qa="boss" opacity="${f1(clamp(bb, 0, 1))}"><text x="620" y="842" font-family="${emSerif}" font-weight="700" font-size="44" fill="#E8E2D0" letter-spacing="6">고드 핸드</text><rect x="620" y="862" width="${f1(1020 * clamp(bb, 0, 1))}" height="22" fill="#5A1018" stroke="#8C8C98" stroke-width="2"/><rect x="620" y="862" width="${f1(1020 * clamp(bb, 0, 1))}" height="22" fill="url(#bkHatch3)"/>${bkT(1640, 884, '∞', 46, '#FF8A90', { a: 'start', w: 800 })}</g>`;
  // h8: 대결 신청 → 성립 불가
  const wk = gfIn(t, tGame - 0.25) * gfOut(t, L8.t1 + 0.3), err = t >= tGame + 0.35;
  if (wk > 0.01) ui += hgWin(1300, 470, 560, 300, wk, err ? '오류' : '보스 대결', err ? `${bkT(0, 20, '대결 성립 불가', 52, '#FF8A90', { w: 800 })}${bkT(0, 84, '도전할 수 있는 판이 아닙니다', 28, '#B8B8C4', { w: 700 })}` : `<rect x="-150" y="-10" width="300" height="80" rx="14" fill="${t >= tGame + 0.1 ? '#2A2A33' : '#5A1018'}" stroke="#8C8C98" stroke-width="3"/>${bkT(0, 44, '대결 신청', 40, t >= tGame + 0.1 ? '#6A6A74' : '#fff', { w: 800 })}`, { bg: '#0E0E12', st: err ? '#8A1A22' : '#6A6A74', tc: '#fff' });
  if (dark > 0.01) ui = `<rect width="1920" height="1080" fill="#000" opacity="${f1(0.45 * dark)}"/>` + ui;
  ui += bkBanner(t, tDesp, L8.t1 + 0.2, '절망', { col: '#FF8A90', y: 200 });
  const k = emE(t, s0, L8.t1);
  return { g, over: bkRain(t, 0.8) + ui + bkHud(t, bkRows(), 1), cam: [960, lerp(600, 560, k), lerp(1.0, 1.06, k)] }; };

/* ---------- h9~h10x: 포기하시겠습니까? → 아니오 · 쇳덩이를 메고 휘두른다 · 내려찍기 ---------- */
EM.bkstand = (t, lt, a) => { const s0 = emS0('bkstand'), L9 = emL1('h9'), L10 = emL1('h10'), LX = emL1('h10x');
  const tNo = bkA('h9', ['않습니다', '않습'], 0.85), tKey = bkA('h10', ['사람'], 0.05), tIron = bkA('h10', ['쇳덩이', '쇳덩', '쇄덩', '쇠덩'], 0.25), tShoulder = bkA('h10', ['짊어지고', '짊어', '질머'], 0.5), tBlood = bkA('h10', ['피투성이', '피투'], 0.72), tSwing = bkA('h10', ['휘두르', '휘두'], 0.9);
  const tLift0 = tShoulder - 0.55, tLift1 = tShoulder + 0.25, tSw0 = tSwing - 0.15, tSw1 = tSwing + 0.35, tUp = LX.t0 + 0.05, tSlam = LX.t0 + 0.45;
  const ZX = 640, ZY = 880, S = 0.95, SX = ZX + 260;
  let g = bkNightBg(t, {});
  // 악령 무리(오른쪽): 휘두르기에 튕겨 나가고, 내려찍기에 날아간다
  const knock = emE(t, tSw0 + 0.15, tSw0 + 0.6), blow = emE(t, tSlam, tSlam + 0.6);
  if (t >= L10.t0 - 0.5) [[1500, 520, 1.0], [1720, 700, 0.9], [1640, 360, 0.8], [1880, 520, 0.85]].forEach(([x0, y0, s], i) => { const come = emE(t, L10.t0 - 0.5, L10.t0 + 1.5), xx = lerp(x0 + 500, x0 - 160, come) + (i < 2 ? 420 * knock : 0) + 600 * blow, yy = y0 - (i < 2 ? 200 * knock : 0) - 120 * blow;
    g += bkWisp(xx, yy, s * 1.5, t, i, 1 - 0.8 * blow); });
  // 손과 쇳덩이
  let a0, hand, held = t >= tLift0 + 0.3;
  const sw = emE(t, tSw0, tSw1), up = emE(t, tUp, tSlam - 0.1), sl = emE(t, tSlam - 0.1, tSlam);
  if (t < tLift1) { const u = emE(t, tLift0 + 0.3, tLift1); a0 = lerp(180, 15, u); hand = [lerp(300, 340, u), lerp(330, 230, u)]; }      /* 한 손으로 번쩍 들어 세운다(몸 앞, 손잡이가 늘 손에 보이게) */
  else if (t < tSw1 + 0.6) { a0 = lerp(15, 150, sw); hand = [lerp(340, 380, sw), lerp(230, 300, sw)]; }
  else if (t < tUp) { a0 = lerp(150, 130, emE(t, tSw1 + 0.6, tSw1 + 1.2)); hand = [380, 300]; }
  else { a0 = lerp(130, 0, up) + 180 * sl; hand = sl <= 0 ? [lerp(380, 320, up), lerp(300, 150, up)] : [lerp(320, 340, sl), lerp(150, 95, sl)]; }
  const reach = t >= tLift0 && t < tLift0 + 0.3 ? emE(t, tLift0, tLift0 + 0.3) : 1, grip0 = [SX, ZY - (98 + 380) * S];
  const pose = t < tLift0 ? A2.pose({}) : A2.pose({ hR: t < tLift0 + 0.3 ? [lerp(282, 300, reach), lerp(330, 330, reach)] : hand, reach: { R: 1.6 } });
  const hw = gfHand(ZX, ZY, S, t < tLift0 + 0.3 ? [300, 330] : hand);
  const gp = !held ? grip0 : hw;
  // 쇳덩이 뒤(어깨에 멜 때는 몸 뒤) / 앞
  const slab = bkSlab(gp[0], gp[1], held ? a0 : 180, S, {});
  const slabBehind = false;
  if (t >= tKey - 0.4) { const sk = gfIn(t, tKey - 0.4, 2.6, 0.6); if (!held) g += `<g opacity="${f1(clamp(sk, 0, 1))}" clip-path="url(#bkGround)">${slab}</g>`; else if (slabBehind) g += `<g clip-path="url(#bkGround)">${slab}</g>`; }
  const stand = emE(t, L9.t0 + 0.2, tNo + 0.3);
  g += shadow(ZX, ZY + 2, 76, 0.45) + bkZ({ t, seed: 3, x: ZX, y: ZY, s: S, glow: 0.8, cuts: emE(t, tBlood, tBlood + 0.4), look: [0.8, t < tNo ? 0.4 : 0], ex: emEx(t < tNo ? 'z울먹' : t >= tShoulder - 0.2 && t < tSlam + 0.6 ? 'z버럭' : 'z진지'), pose: t < tNo ? A2.pose({ hL: [118, 360], hR: [282, 360] }) : pose, rot: lerp(10, 0, stand) });
  if (held && !slabBehind) g += `<g clip-path="url(#bkGround)">${slab}</g>`;
  // 휘두르기 자국(호)
  if (t >= tSw0 + 0.05 && t < tSw1 + 0.35) { const u = emE(t, tSw0 + 0.05, tSw1), fo = 1 - emE(t, tSw1, tSw1 + 0.35), R = 560 * S, c = hw; let d = ''; for (let j = 0; j <= 20; j++) { const an = (lerp(15, 15 + 135 * u, j / 20) - 90) * Math.PI / 180; d += `${j ? 'L' : 'M'}${f1(c[0] + Math.cos(an) * R)} ${f1(c[1] + Math.sin(an) * R)} `; }
    g += `<path d="${d}" stroke="#fff" stroke-width="26" fill="none" stroke-linecap="round" opacity="${f1(0.7 * fo)}"/><path d="${d}" stroke="#C9CCD6" stroke-width="10" fill="none" stroke-linecap="round" opacity="${f1(fo)}"/>`; }
  if (t >= tSw1 - 0.1) g += gfStarBurst(t, tSw1 - 0.1, 1500, 460, { n: 10, d: 0.5, cols: ['#fff', '#C9CCD6'] });
  // 사람 키 자
  if (t >= tKey - 0.1 && t < tShoulder) { const rk = gfIn(t, tKey - 0.1) * gfOut(t, tShoulder - 0.2); const top = ZY - 560 * S;
    g += `<g opacity="${f1(clamp(rk, 0, 1))}"><path d="M${SX + 110} ${ZY} V${f1(top)} M${SX + 90} ${ZY} H${SX + 130} M${SX + 90} ${f1(top)} H${SX + 130}" stroke="#E8E8EE" stroke-width="5"/><path d="M${ZX - 120} ${f1(top)} H${SX + 110}" stroke="#E8E8EE" stroke-width="3" stroke-dasharray="10 10"/>${bkT(SX + 150, f1((ZY + top) / 2), '사람 키', 36, '#E8E8EE', { a: 'start', w: 800 })}</g>`; }
  if (t >= tIron && t < tLift0 + 0.3) g += gfChipAt(t, tIron, SX + 20, ZY - 760 * S, '쇳덩이', { size: 36, bg: '#E8E6DE' });
  // 내려찍기: 땅 갈라짐 · 먼지
  if (t >= tSlam) { const c = gfHand(ZX, ZY, S, [340, 95]), u = emE(t, tSlam, tSlam + 0.3); g += `<g stroke="#E8E8EE" stroke-width="6" fill="none" opacity="${f1(1 - 0.5 * emE(t, tSlam + 0.8, tSlam + 1.4))}">${[-1, 1].map(sg => `<path d="M${f1(c[0])} ${ZY} l${f1(sg * 120 * u)} ${f1(-10 * u)} l${f1(sg * 90 * u)} ${f1(24 * u)} l${f1(sg * 120 * u)} ${f1(-6 * u)}"/>`).join('')}</g>` + gfStarBurst(t, tSlam, c[0], ZY, { n: 12, d: 0.6, cols: ['#C9CCD6', '#8C8C98'] }) + emDust(t, 14, c[0] - 300, c[0] + 300, ZY - 120, ZY, '#8C8C98', 9); }
  // 포기 창
  let ui = ''; const qk = gfIn(t, L9.t0 + 0.15) * gfOut(t, tNo + 0.45), sel = t >= tNo ? 1 : 0;
  if (qk > 0.01) ui += hgWin(1240, 430, 620, 280, qk, '', `${bkT(0, -40, '포기하시겠습니까?', 50, '#E8E2D0', { serif: 1, w: 700 })}<rect x="${sel ? 30 : -230}" y="22" width="200" height="70" rx="10" fill="${sel ? '#5A1018' : '#2A2A33'}" stroke="#E8E2D0" stroke-width="${f1(3 + 3 * gfBeat(t, tNo, 0.5, 3, 7))}"/>${bkT(-130, 70, '예', 40, sel ? '#8C8C98' : '#fff', { w: 800 })}${bkT(130, 70, '아니오', 40, sel ? '#fff' : '#8C8C98', { w: 800 })}`, { bg: '#0A0A0C', st: '#6A6A74' });
  const sh = t >= tSlam ? gfShake(t, tSlam, 16, 0.4) : [0, 0], low = emE(t, tUp, tSlam), k = emE(t, s0, L10.t1);
  return { g, over: bkRain(t, 1) + ui + bkHud(t, bkRows(), 1), cam: [lerp(lerp(940, 900, k), 820, low) + sh[0], lerp(540, 600, low) + sh[1], lerp(lerp(1.0, 1.05, k), 1.18, low)] }; };

/* ---------- h11~h13: 정해진 판 · 왜 버티는가 · 카뮈 · 반항 ---------- */
const BK_CHAIR = `<path d="M86 152 Q84 54 200 40 Q316 54 314 152 Q300 106 244 98 Q176 92 126 112 Q98 126 86 152 Z" fill="#1E1E22" stroke="#141414" stroke-width="6" stroke-linejoin="round"/><path d="M130 84 Q190 66 262 80" stroke="#6A6A74" stroke-width="5" fill="none"/>`;
function bkCamusCard(x, y, k, t) { if (k <= 0.01) return ''; const port = `<g transform="translate(0 40)"><g clip-path="url(#bkCardClip)">${char({ t, seed: 11, x: 0, y: 120, s: 0.62, ex: emEx('z진지'), look: [-0.3, 0], hairFront: BK_CHAIR, vest: '#8C7E66', suit: true, goggles: 'none', patch: false })}</g></g>`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * 100) / 100}) rotate(-3)" filter="url(#hgGray)"><rect x="-190" y="-260" width="380" height="520" rx="22" fill="#fff" ${BKK(7)}/><rect x="-190" y="-260" width="380" height="74" rx="22" fill="#2A2A2A"/><rect x="-190" y="-210" width="380" height="24" fill="#2A2A2A"/>` +
    bkT(0, -210, '프랑스 철학자', 32, '#fff', { w: 800 }) + `<rect x="-160" y="-180" width="320" height="250" rx="12" fill="#ECECEC" stroke="#141414" stroke-width="4"/>${port}` +
    bkT(0, 150, '알베르 카뮈', 52, '#141414') + bkT(0, 205, '1913 ~ 1960', 30, '#555', { w: 700 }) + `</g>`; }
function bkBoard(x, y, k, t, tFix) { if (k <= 0.01) return ''; let g = `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * 100) / 100})"><rect x="-340" y="-250" width="680" height="500" rx="20" fill="#E2DED2" ${BKK(7)}/><rect x="-340" y="-250" width="680" height="500" rx="20" fill="url(#bkHatch3)" opacity=".3"/>`;
  const sq = [[-250, 150], [-150, 150], [-50, 110], [40, 40], [110, -40]]; sq.forEach(([sx, sy], i) => { g += `<rect x="${sx - 40}" y="${sy - 40}" width="80" height="80" rx="10" fill="${i ? '#F4F2EA' : '#CFE0C8'}" ${BKK(5)}/>`; });
  g += `<path d="M-250 150 H-150 L-50 110 L40 40 L110 -40 L200 -110" stroke="#141414" stroke-width="4" stroke-dasharray="8 10" fill="none"/>`;
  g += `<rect x="130" y="-220" width="190" height="200" rx="14" fill="#1A0608" ${BKK(6)}/>${bkT(225, -150, '결말', 36, '#E8E2D0', { w: 800 })}${bkT(225, -90, '패배', 52, '#FF8A90', { w: 900 })}`;
  g += `<g transform="translate(-250 135)"><circle r="34" fill="#D8D8CF" ${BKK(5)}/><circle cx="-10" cy="-4" r="5" fill="#141414"/><circle cx="10" cy="-4" r="5" fill="#141414"/><path d="M-8 12 Q0 16 8 12" stroke="#141414" stroke-width="4" fill="none"/><circle cx="20" cy="22" r="8" fill="${BK_RED}"/></g>`;
  if (t >= tFix) g += `<g transform="translate(225 -10)">${gfStamp(t, tFix, '확정', { size: 50, rot: -10 })}</g>`;
  return g + `</g>`; }
EM.bkask = (t, lt, a) => { const s0 = emS0('bkask'), L11 = emL1('h11'), L12 = emL1('h12'), L13 = emL1('h13');
  const tFix = bkA('h12', ['정해진', '정해'], 0.25), tPan = bkA('h12', ['판에서', '판'], 0.32), tHold = bkA('h12', ['버티는', '버티'], 0.8);
  const tCamus = bkA('h13', ['카뮈', '까뮈', '카뮤'], 0.25), tSword = bkA('h13', ['대검'], 0.45), tNoble = bkA('h13', ['고결한', '고결'], 0.75), tRev = bkA('h13', ['반항'], 0.82);
  const ZX = 600, ZY = 880, S = 0.95, rainOp = 1 - 0.75 * emE(t, L11.t0, L11.t0 + 1.4);
  let g = bkNightBg(t, { moon: [1660, 170] });
  const hw = gfHand(ZX, ZY, S, [340, 95]), glow = emE(t, tRev - 0.1, tRev + 0.4);
  g += shadow(ZX, ZY + 2, 76, 0.45) + bkZ({ t, seed: 3, x: ZX, y: ZY, s: S, glow: 0.7 + 0.3 * glow, cuts: 1, look: t < L13.t0 ? [0.7, 0] : [0.8, -0.2], ex: emEx('z진지'), pose: A2.pose({ hR: [340, 95], reach: { R: 1.6 } }) });
  g += `<g clip-path="url(#bkGround)">${bkSlab(hw[0], hw[1], 180, S, { glow })}</g>`;
  if (t >= tHold) g += gfEmote(t, tHold, ...gfAbove(ZX, ZY, S, 100, -60), 'q', { hold: 1.2 });
  // h12: 정해진 판
  const bk = gfIn(t, tPan - 0.35) * gfOut(t, L13.t0 + 0.2);
  g += bkBoard(1320, 470, bk, t, tFix + 0.05);
  // h13: 카뮈 카드 + 시선
  const ck = gfIn(t, tCamus - 0.2);
  g += bkCamusCard(1440, 540, ck, t);
  if (t >= tSword - 0.1) { const u = emE(t, tSword - 0.1, tSword + 0.4); const p0 = [1250, 560], p1 = [hw[0] + 66, hw[1] + 270 * S];
    g += `<path d="M${p0[0]} ${p0[1]} L${f1(lerp(p0[0], p1[0], u))} ${f1(lerp(p0[1], p1[1], u))}" stroke="#7FB4FF" stroke-width="6" stroke-dasharray="14 12"/>` + (u > 0.95 ? `<circle cx="${f1(p1[0])}" cy="${f1(p1[1])}" r="${f1(44 + 6 * Math.sin(t * 6))}" fill="none" stroke="#7FB4FF" stroke-width="5"/>` : ''); }
  let ui = bkBanner(t, tHold - 0.05, L12.t1, '왜 버티는가', { y: 150, fs: 60 }) + bkBanner(t, tRev, L13.t1 + 0.3, '반항', { y: 150, fs: 84, col: '#FFFFFF' });
  const k = emE(t, s0, L13.t1);
  return { g, over: bkRain(t, rainOp) + ui + bkHud(t, bkRows(), 1), cam: [lerp(960, 980, k), lerp(540, 530, k), lerp(1.0, 1.05, k)] }; };

/* ---------- h14: 제목 카드 ---------- */
EM.bktitle = (t, lt, a) => { const s0 = emS0('bktitle'), u = t - s0;
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#08080A"/><rect x="-400" y="-300" width="2720" height="1680" fill="url(#bkHatch)"/><rect x="70" y="70" width="1780" height="940" fill="none" stroke="#5A5A66" stroke-width="3"/>`;
  const ik = gfIn(t, s0 + 0.1), l1 = gfIn(t, s0 + 0.4), l2 = gfIn(t, s0 + 0.8), l3 = gfIn(t, s0 + 1.35);
  g += `<g transform="translate(960 290) scale(${f1(ik * 1.7 * 100) / 100})">${bkMark(0, 0, 1, t, 1)}</g>`;
  g += `<g opacity="${f1(clamp(l1, 0, 1))}" transform="translate(0 ${f1(20 * (1 - l1))})">${bkT(960, 520, '운명이 이미 정해져 있는데,', 64, '#C9C4B4', { serif: 1, w: 700 })}</g>`;
  g += `<g transform="translate(960 655) scale(${f1(l2 * 100) / 100})">${bkT(0, 0, '가츠는 왜 끝까지 검을 휘두를까?', 92, '#F4F0E6', { serif: 1, w: 900 })}</g>`;
  g += `<path d="M${f1(960 - 520 * clamp(l3, 0, 1))} 715 H${f1(960 + 520 * clamp(l3, 0, 1))}" stroke="${BK_RED}" stroke-width="4"/>`;
  g += `<g opacity="${f1(clamp(l3, 0, 1))}">${bkT(960, 800, '『베르세르크』 × 알베르 카뮈 · 니체', 40, '#8C8C98', { serif: 1, w: 700 })}</g>`;
  return { g, over: bkRain(t, 0.35), cam: [960, 540, 1 + 0.02 * u] }; };
