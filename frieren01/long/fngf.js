/* 프리렌 편 — 훅(대본 1~14번) + 제목 카드.
   한 편을 꿰는 표시: 왼쪽 위 '연표'(우리 디자인). '마왕 토벌 후 ○년'으로 세다가, 한 사람이 떠난 날부터 '용사 힘멜 사후 ○년'으로 다시 센다.
   지킬 것: 작품 인물의 모습(머리 모양 · 머리색 · 옷 · 지팡이 · 검 · 장신구)과 작품 장면은 그리지 않는다. 이름 · 대사는 내레이션 · 자막 · 글자 칩에만.
   엘프 역 = 제로(주황 티) + 뾰족 귀 + 풀빛 망토, 용사 역 = 빨간 티 + 노란 머리띠, 동료 둘 = 민트 · 보라 티(모두 우리 그림). 묘비는 둥근 민짜 돌.
   헬퍼는 강철 편(hgT · hgA · hgSubtitle)과 앞 편들(em* · dz*)을 같이 쓴다. 고정 UI: 왼쪽 위 = 작품 꼬리표 → 연표. 칩 · 카드는 위쪽 200px의 왼쪽 600px와 아래 18%를 피한다. */
const FN_GOLD = '#F2D58A', FN_INK = '#141414';
const fnDefs = () => `<linearGradient id="fnDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CC8F5"/><stop offset=".7" stop-color="#D6F2FF"/><stop offset="1" stop-color="#F2FBFF"/></linearGradient>
<linearGradient id="fnNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101C58"/><stop offset=".6" stop-color="#2A4096"/><stop offset="1" stop-color="#4D6BC7"/></linearGradient>
<linearGradient id="fnDawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6C7FD6"/><stop offset=".55" stop-color="#F4B3C0"/><stop offset="1" stop-color="#FFE6B8"/></linearGradient>
<linearGradient id="fnMorn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE1FF"/><stop offset="1" stop-color="#F6FBFF"/></linearGradient>
<linearGradient id="fnPaperBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFE8FB"/><stop offset="1" stop-color="#FFF6E0"/></linearGradient>
<clipPath id="fnSlide"><rect x="0" y="-700" width="3300" height="2600"/></clipPath>
<linearGradient id="fnDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A3F6E"/><stop offset=".6" stop-color="#C98A7A"/><stop offset="1" stop-color="#F2C9A0"/></linearGradient>
<linearGradient id="fnCold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#06080E"/><stop offset="1" stop-color="#0E1826"/></linearGradient>
<linearGradient id="fnTen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8FD3FF"/><stop offset="1" stop-color="#FFE08A"/></linearGradient>
<radialGradient id="fnGlowW"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".85"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
<radialGradient id="fnGlowG"><stop offset="0" stop-color="#FFE08A" stop-opacity=".8"/><stop offset="1" stop-color="#FFE08A" stop-opacity="0"/></radialGradient>
<filter id="fnSepia"><feColorMatrix type="matrix" values=".45 .40 .15 0 .06  .38 .36 .14 0 .03  .28 .28 .12 0 0  0 0 0 1 0"/></filter>
<filter id="fnSepia2"><feColorMatrix type="matrix" values=".72 .20 .08 0 .03  .19 .68 .07 0 .015  .14 .14 .56 0 0  0 0 0 1 0"/></filter>
<filter id="fnGray"><feColorMatrix type="saturate" values="0"/></filter>
<clipPath id="fnScreenClip"><rect x="-470" y="-264" width="940" height="528" rx="18"/></clipPath>
<clipPath id="fnHCard"><rect x="-160" y="-180" width="320" height="250" rx="12"/></clipPath>`;
const fnT = (x, y, s, fs, fill, o = {}) => hgT(x, y, s, fs, fill, o);
const fnA = (id, keys, fb) => hgA(id, keys, fb);
const fnK = (w = 6, c = FN_INK) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

/* ---------- 인물(우리 그림) ---------- */
const FN_EARS = `<g fill="#fff" stroke="#141414" stroke-width="8" stroke-linejoin="round"><path d="M104 128 L6 78 Q30 158 100 206 Z"/><path d="M296 128 L394 78 Q370 158 300 206 Z"/></g><path d="M74 150 L42 122 M326 150 L358 122" stroke="#C5D3E0" stroke-width="5" stroke-linecap="round" fill="none"/>`;
const FN_CAPE = (c, c2) => `<path d="M140 258 Q92 330 84 452 Q200 486 316 452 Q308 330 260 258 Z" fill="${c}" stroke="#141414" stroke-width="7" stroke-linejoin="round"/><path d="M112 340 Q104 404 100 448 M288 340 Q296 404 300 448" stroke="${c2}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
const fnElf = o => emZ(Object.assign({ hairBack: FN_EARS, hairBehind: FN_CAPE('#6DB56F', '#4E9455') }, o));
const FN_BAND = `<path d="M86 118 Q200 84 314 118 L315 146 Q200 112 85 146 Z" fill="#FFD84A" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>`;
const FN_KNOT = `<g fill="#FFD84A" stroke="#141414" stroke-width="6" stroke-linejoin="round"><path d="M304 126 L374 112 L372 150 L306 150 Z"/><path d="M304 140 L364 180 L340 204 L298 158 Z"/></g>`;
const fnHero = o => emZ(Object.assign({ vest: '#E0524A', vshade: 'rgba(110,0,0,0.22)', hairFront: FN_BAND, hairBack: FN_KNOT }, o));
const fnPalA = o => emZ(Object.assign({ vest: '#58BFA6', vshade: 'rgba(0,80,60,0.22)', hair: '#7A5230' }, o));
const fnPalB = o => emZ(Object.assign({ vest: '#9A86E8', vshade: 'rgba(40,20,120,0.22)', hair: '#D9783A' }, o));
// 지팡이(노인): 손 자리(x, y)에서 땅(gy)까지. 인물보다 먼저 그린다(손이 앞)
const fnCane = (x, y, gy) => `<path d="M${f1(x - 26)} ${f1(y - 6)} Q${f1(x - 26)} ${f1(y - 34)} ${f1(x)} ${f1(y - 30)} L${f1(x)} ${f1(gy)}" fill="none" stroke="#141414" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/><path d="M${f1(x - 26)} ${f1(y - 6)} Q${f1(x - 26)} ${f1(y - 34)} ${f1(x)} ${f1(y - 30)} L${f1(x)} ${f1(gy)}" fill="none" stroke="#B97F4A" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
// 묘비: 둥근 민짜 돌 + 꽃 몇 송이(작품의 묘 · 동상 모양이 아님)
function fnGrave(x, y, k, t) { if (k <= 0.01) return ''; const fl = (fx, fy, c, i) => `<g transform="translate(${fx} ${fy}) rotate(${f1(Math.sin(t * 1.4 + i) * 4)})"><path d="M0 0 Q4 -26 0 -46" stroke="#3E8E52" stroke-width="5" fill="none" stroke-linecap="round"/><g transform="translate(0 -50)">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-11" rx="7" ry="11" fill="${c}" stroke="#141414" stroke-width="3" transform="rotate(${a})"/>`).join('')}<circle r="6" fill="#FFD84A" stroke="#141414" stroke-width="3"/></g></g>`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * 1000) / 1000})"><ellipse cx="0" cy="6" rx="150" ry="20" fill="#000" opacity=".25"/><path d="M-84 0 V-150 Q-84 -236 0 -236 Q84 -236 84 -150 V0 Z" fill="#B9C2CE" ${fnK(8)}/><path d="M-58 -150 Q-58 -208 0 -208" stroke="#fff" stroke-opacity=".45" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-36 -120 H36 M-24 -92 H24" stroke="#7F8A99" stroke-width="7" stroke-linecap="round"/><rect x="-112" y="-14" width="224" height="28" rx="12" fill="#8E99A8" ${fnK(7)}/>` +
    fl(-64, 2, '#FFFFFF', 0) + fl(-34, 8, '#FFB7C9', 1) + fl(52, 4, '#FFFFFF', 2) + fl(82, 8, '#FFE08A', 3) + `</g>`; }

/* ---------- 고정 UI(왼쪽 위): 작품 꼬리표 → 연표 ---------- */
const fnGlass = (s = 1, col = FN_GOLD, t = 0) => `<g transform="scale(${s})"><path d="M-15 -22 H15 M-15 22 H15" stroke="${col}" stroke-width="5" stroke-linecap="round"/><path d="M-12 -20 Q-12 -5 0 0 Q12 -5 12 -20 Z M-12 20 Q-12 5 0 0 Q12 5 12 20 Z" fill="none" stroke="${col}" stroke-width="4" stroke-linejoin="round"/><path d="M-8 18 Q0 7 8 18 Z" fill="${col}"/><path d="M0 2 V${f1(6 + 4 * ((t * 2) % 1))}" stroke="${col}" stroke-width="3" stroke-linecap="round"/></g>`;
const fnWorkChip = k => k <= 0.01 ? '' : `<g data-qa="hud" transform="translate(48 36) scale(${f1(k * 100) / 100})"><rect width="${f1(gfTextW('『장송의 프리렌』', 44) + 60)}" height="112" rx="16" fill="#101A3E" fill-opacity=".94" stroke="${FN_GOLD}" stroke-width="4"/>${fnT(30, 40, '오늘의 작품', 28, FN_GOLD, { a: 'start', w: 800 })}${fnT(30, 90, '『장송의 프리렌』', 44, '#fff', { a: 'start', serif: 1, w: 700 })}</g>`;
// o: text(큰 글자), post(사후로 바뀐 뒤: 차가운 흰 테), strike(0~1 줄 긋기), tb(흔들리는 시각), flash(0~1 번쩍)
function fnEra(t, o = {}) { const k = o.k == null ? 1 : o.k; if (k <= 0.01) return ''; const post = o.post, col = post ? '#E8E6DE' : FN_GOLD, W = o.w || Math.max(440, gfTextW(o.text, 46) + 150), sh = o.tb != null ? gfShake(t, o.tb, 8, 0.3) : [0, 0];
  let g = `<g data-qa="hud" transform="translate(${f1(48 + sh[0])} ${f1(36 + sh[1])}) scale(${f1(k * 1000) / 1000})"><rect width="${f1(W)}" height="112" rx="16" fill="${post ? '#07080C' : '#101A3E'}" fill-opacity=".96" stroke="${col}" stroke-width="${o.hot ? 7 : post ? 3 : 4}"/><g transform="translate(58 58)">${fnGlass(1.5, col, post ? 0 : t)}</g>` +
    fnT(112, 40, '연표', 26, post ? '#B8B8C4' : FN_GOLD, { a: 'start', w: 800, ls: 6 }) + fnT(112, 90, o.text, 44, '#fff', { a: 'start', serif: 1, w: 700 });
  if (o.strike > 0.01) g += `<path data-qa="cover" d="M106 76 H${f1(106 + (W - 136) * o.strike)}" stroke="#FF5A4A" stroke-width="6" stroke-linecap="round"/>`;
  if (o.flash > 0.01) g += `<rect width="${f1(W)}" height="112" rx="16" fill="#fff" opacity="${f1(o.flash)}"/>`;
  return g + `</g>`; }

/* ---------- 배경 ---------- */
function fnDayBg(t, o = {}) { const off = o.off || 0, sun = o.sun || [1600, 190];
  let g = `<rect x="-600" y="-600" width="3120" height="2280" fill="url(#fnDay)"/>` + (o.noSun ? '' : gfSun(sun[0], sun[1], 60, t)) + gfClouds(t, 110, 4, 3, 10, 1) + gfHill(690, 90, 1300, '#C9EDB4', off * 0.15) + gfHill(780, 64, 900, '#A6DF90', 300 + off * 0.4);
  if (o.mid) g += o.mid;
  g += `<rect x="-600" y="880" width="3120" height="900" fill="#7CCB6A"/><path d="M-600 880 H2520" stroke="#141414" stroke-width="6"/>`;
  for (let i = 0; i < 9; i++) { const x = (((i * 331 - off) % 2979) + 2979) % 2979 - 500; g += gfGrass(x, 882, 1.1, '#5FC46E'); }
  return g; }
function fnNightBg(t, o = {}) { let g = `<rect x="-600" y="-600" width="3120" height="2280" fill="url(#fnNight)"/>` + dzStars(t, 90, 23, -100, 640) + gfMoon(330, 330, 34, t);
  g += gfHill(720, 80, 1400, '#2F45A0', 200) + `<g data-qa="set">${fnHouse(1500, 742, 0.42, '#1B2A66', '#24357E', 1) + fnHouse(1610, 760, 0.5, '#1B2A66', '#24357E', 1) + fnHouse(1730, 752, 0.4, '#1B2A66', '#24357E', 1)}</g>` + gfHill(800, 56, 900, '#263A8A', 520) + `<rect x="-600" y="880" width="3120" height="900" fill="#1F2F74"/><path d="M-600 880 H2520" stroke="#6C86E0" stroke-width="6"/>`;
  return g; }
// 유성우: 화면 위쪽에서 비스듬히 떨어지는 빛줄기(자연 현상이라 단순한 선으로). k = 세기
function fnMeteors(t, k = 1, n = 9) { if (k <= 0.01) return ''; let g = `<g opacity="${f1(k)}">`;
  for (let i = 0; i < n; i++) { const per = 1.5 + hash(i * 3.3) * 1.6, ph = (t / per + hash(i * 7.1)) % 1, cyc = Math.floor(t / per + hash(i * 7.1)), x0 = 300 + hash(i * 1.9 + cyc * 0.37) * 1900, y0 = -60 + hash(i * 5.3 + cyc * 0.61) * 240, u = clamp(ph / 0.42, 0, 1); if (ph > 0.42) continue;
    const x = x0 - 560 * u, y = y0 + 330 * u, len = 150 * Math.sin(Math.PI * u), a = Math.sin(Math.PI * u);
    g += `<path d="M${f1(x)} ${f1(y)} l${f1(len * 0.86)} ${f1(-len * 0.5)}" stroke="#DDF2FF" stroke-width="5" stroke-linecap="round" opacity="${f1(a)}"/><circle cx="${f1(x)}" cy="${f1(y)}" r="6" fill="#fff" opacity="${f1(a)}"/>`; }
  return g + `</g>`; }
// 멀리 보이는 성(마왕의 성: 우리 그림). broke = 0~1 무너진 정도
function fnCastle(x, y, s, broke, t) { const eye = broke < 0.5, tilt = 5 * broke, wob = broke > 0 && broke < 1 ? Math.sin(t * 40) * 3 : 0;
  return `<g transform="translate(${f1(x + wob)} ${f1(y)}) scale(${s}) rotate(${f1(tilt)})"><path d="M-150 0 V-150 H-110 V-180 H-70 V-150 H-30 V-250 L10 -330 L50 -250 V-150 H90 V-180 H130 V-150 H170 V0 Z" fill="#4A3E6E" ${fnK(8)}/><path d="M-30 -250 L10 -330 L50 -250 Z" fill="#6A2E4E" ${fnK(8)}/>` +
    (eye ? `<circle cx="-14" cy="-200" r="12" fill="#FF5A4A"/><circle cx="34" cy="-200" r="12" fill="#FF5A4A"/>` : `<path d="M-24 -210 l20 20 m0 -20 l-20 20 M24 -210 l20 20 m0 -20 l-20 20" stroke="#141414" stroke-width="7" stroke-linecap="round"/>`) +
    `<path d="M-20 0 V-70 Q10 -100 40 -70 V0 Z" fill="#231C3A" ${fnK(6)}/>` + (broke > 0.5 ? `<g transform="translate(10 -330) scale(${f1(gfIn(broke, 0.5, 3, 0.5))})"><path d="M0 0 V-70" ${fnK(7)}/><path d="M0 -70 H54 L40 -52 L54 -34 H0 Z" fill="#fff" ${fnK(5)}/></g><path d="M90 -150 L110 -100 L84 -60 L104 0" stroke="#141414" stroke-width="6" fill="none"/>` : '') + `</g>`; }
// 보스 체력 막대(게임 문법, 우리 디자인)
function fnBoss(t, k, hp, tHit) { if (k <= 0.01) return ''; const sh = gfShake(t, tHit, 10, 0.35), W = 620;
  return `<g data-qa="set" transform="translate(${f1(960 + sh[0])} ${f1(150 + sh[1])}) scale(${f1(k * 1000) / 1000})"><rect x="${-W / 2 - 24}" y="-62" width="${W + 48}" height="124" rx="20" fill="#1B1430" ${fnK(6)}/>${fnT(-W / 2, -16, '마왕', 40, '#FFB4B4', { a: 'start' })}${fnT(W / 2, -16, hp <= 0.01 ? 'HP 0' : 'HP', 30, hp <= 0.01 ? '#9AA0AE' : '#FF8A8A', { a: 'end', w: 800 })}<rect x="${-W / 2}" y="6" width="${W}" height="30" rx="15" fill="#3A2E55" ${fnK(5)}/>` +
    (hp > 0.01 ? `<rect x="${-W / 2 + 3}" y="9" width="${f1(Math.max(24, (W - 6) * hp))}" height="24" rx="12" fill="#FF5A4A"/>` : '') + `</g>`; }

/* ---------- h1~h2: 게임의 엔딩 화면 → 그 다음 날 ---------- */
function fnEndCard(t, k, flip, o = {}) { if (k <= 0.01) return ''; const sy = Math.abs(Math.cos(flip * Math.PI)), back = flip > 0.5;
  return `<g data-qa="set" transform="translate(960 330) rotate(-2) scale(${f1(k * 1000) / 1000} ${f1(k * sy * 1000) / 1000})">` + (back ?
    `<rect x="-250" y="-150" width="500" height="300" rx="26" fill="#fff" ${fnK(8)}/><rect x="-250" y="-150" width="500" height="84" rx="26" fill="#E5484D" ${fnK(8)}/><rect x="-246" y="-96" width="492" height="30" fill="#E5484D"/>${[-150, 150].map(x => `<rect x="${x - 12}" y="-176" width="24" height="52" rx="10" fill="#3E4660" ${fnK(5)}/>`).join('')}${fnT(0, -90, '엔딩', 40, '#fff', { w: 800 })}${fnT(0, 78, '다음 날', 110, '#1C2236')}` :
    `<rect x="-330" y="-130" width="660" height="260" rx="30" fill="#FFF6D6" ${fnK(9)}/><rect x="-306" y="-106" width="612" height="212" rx="18" fill="none" stroke="#F2C14E" stroke-width="6"/>${fnT(0, 40, 'THE END', 124, '#1C2236', { ls: 6 })}${[-250, 250].map(x => `<g transform="translate(${x} -96) rotate(${f1(t * 30)})">${gfStar5(22)}</g>`).join('')}`) + `</g>`; }
EM.fnopen = (t, lt, a) => { const s0 = emS0('fnopen'), L1 = emL1('h1'), L2 = emL1('h2');
  const tKing = fnA('h1', ['마왕'], 0.3), tHit = fnA('h1', ['쓰러', '쓸어'], 0.42) + 0.25, tCheer = fnA('h1', ['환호'], 0.62), tEnd = fnA('h1', ['끝납', '끝'], 0.9);
  const tWork = fnA('h2', ['장송', '프리', '후리'], 0.2), tNext = fnA('h2', ['다음'], 0.62), tStart = fnA('h2', ['시작'], 0.86);
  const won = t >= tHit, hp = 1 - emE(t, tHit, tHit + 0.5), broke = emE(t, tHit, tHit + 0.7), go = Math.max(0, t - tStart), flip = emE(t, tNext - 0.1, tNext + 0.3);
  let g = fnDayBg(t, { mid: `<g data-qa="set">${fnCastle(1500, 760, 0.82, broke, t)}</g>`, sun: [300, 300], noSun: true }) + gfSun(260, 330, 54, t);
  // 일행 넷: 이긴 뒤 폴짝 뛰고, '다음 날'에 오른쪽으로 걷기 시작
  const cast = [[fnPalA, 430, 0.74, 11, 0.12], [fnHero, 660, 0.8, 5, 0], [fnElf, 900, 0.8, 3, 0.2], [fnPalB, 1130, 0.7, 13, 0.3]];
  cast.forEach(([fn, x0, s, seed, d], i) => { const elf = fn === fnElf, hop = won ? gfM(gfHop(t, tCheer + d, elf ? 22 : 54, 0.42), gfHop(t, tCheer + d + 0.62, elf ? 0 : 44, 0.4)) : { dy: 0, sx: 1, sy: 1, air: 0 };
    const x = x0 + go * 120, wk = go > 0 ? gfWalk(x, 0.75) : null, up = won && t < tNext && !elf;
    g += gfActor(fn, { t, seed, x, y: 880, s, turn: go > 0 ? 0.5 : 0, look: go > 0 ? [0.7, 0] : won ? [0.2, -0.3] : [0.8, -0.3],
      ex: emEx(elf ? (won ? 'z기본' : 'z멍') : won ? 'z빵긋' : 'z결심'), pose: wk ? wk.pose : up ? A2.pose({ hL: [96, 150], hR: [304, 150] }) : A2.pose({}) }, wk ? { dy: wk.dy, sy: wk.sy } : hop); });
  if (won) g += gfStarBurst(t, tHit, 1500, 560, { n: 10, d: 0.5 }) + gfConfetti(t, tCheer, { d: 3.4, n: 44 }) + (t > tCheer + 2.6 && t < tNext + 0.4 ? gfConfetti(t, tCheer + 2.6, { d: 3.0, n: 30 }) : '');
  g += fnEndCard(t, gfIn(t, tEnd - 0.15), flip);
  if (t >= tNext + 0.25) g += gfStarBurst(t, tNext + 0.25, 960, 330, { n: 8, d: 0.4 });
  const k = emE(t, s0, L2.t1);
  return { g, over: fnBoss(t, gfIn(t, s0 + 0.5) * gfOut(t, tEnd - 0.35, 0.2), hp, tHit) + fnWorkChip(gfIn(t, tWork - 0.1)), cam: [lerp(960, 990, k), lerp(540, 530, k), lerp(1.0, 1.04, k)] }; };

/* ---------- h3~h4: 10년의 길 · 천 년의 100분의 1 ---------- */
// 위 가운데 판: 함께한 여행(10칸) / 살아온 날(100칸 가운데 한 칸)
function fnSpan(t, k, o) { if (k <= 0.01) return ''; const W = 900, x0 = -W / 2 + 230, bw = 480;
  let g = `<g data-qa="set" transform="translate(1180 200) scale(${f1(k * 1000) / 1000})"><rect x="${-W / 2}" y="-112" width="${W}" height="${o.row2 > 0.01 ? 224 : 112}" rx="24" fill="#FFFBF0" ${fnK(7)}/>` + fnT(-W / 2 + 34, -42, '함께한 여행', 34, '#1E2A4A', { a: 'start' });
  for (let i = 0; i < 10; i++) { const on = o.pips > i, pk = on ? gfBeat(t, o.pipT(i), 0.35, 5, 9) : 1; g += `<g transform="translate(${x0 + 22 + i * 48.4} -54) scale(${f1(pk)})"><rect x="-20" y="-17" width="40" height="34" rx="9" fill="${on ? 'url(#fnTen)' : '#E9E2D0'}" ${fnK(4)}/></g>`; }
  if (o.pips >= 10) g += `<g transform="translate(${x0 + bw + 80} -42) scale(${f1(gfIn(t, o.pipT(9) + 0.1))})">${fnT(0, 0, '10년', 40, '#E0524A')}</g>`;
  if (o.row2 > 0.01) { const r = o.row2; g += `<g opacity="${f1(clamp(r * 1.5, 0, 1))}">` + fnT(-W / 2 + 34, 70, '살아온 날', 34, '#1E2A4A', { a: 'start' }) + `<rect x="${x0}" y="40" width="${f1(bw * clamp(r, 0, 1))}" height="34" rx="9" fill="#C9D1DC" ${fnK(4)}/>`;
    for (let i = 1; i < 20; i++) if (i / 20 < r) g += `<path d="M${f1(x0 + bw * i / 20)} 42 v30" stroke="#8E99A8" stroke-width="2"/>`;
    if (r >= 1) g += `<g transform="translate(${x0 + bw + 80} 70) scale(${f1(gfIn(t, o.t1k))})">${fnT(0, 0, '천 년+', 36, '#1E2A4A')}</g>`;
    if (o.sliver > 0.01) g += `<rect x="${f1(x0 + bw * 0.93)}" y="40" width="${f1(Math.max(5.6, 5.6))}" height="34" fill="#FFB02E" stroke="#141414" stroke-width="2" opacity="${f1(o.sliver)}"/>`;
    g += `</g>`; }
  return g + `</g>`; }
EM.fnparty = (t, lt, a) => { const s0 = emS0('fnparty'), L3 = emL1('h3'), L4 = emL1('h4');
  const tTen = fnA('h3', ['십', '10'], 0.02), tParty = fnA('h3', ['일행'], 0.42), tElf = fnA('h3', ['프리', '후리', '마법사'], 0.58), tK = fnA('h3', ['천'], 0.74);
  const t10 = fnA('h4', ['십', '10'], 0.28), tHund = fnA('h4', ['백', '100'], 0.62), tNo = fnA('h4', ['안'], 0.86);
  const walkEnd = L3.t1 + 0.2, dist = 300 * (Math.min(t, walkEnd) - s0) - 60 * emE(t, walkEnd - 0.5, walkEnd), moving = t < walkEnd - 0.1;
  let g = fnDayBg(t, { off: dist * 1.0, sun: [300, 330] });
  const pipT = i => tTen + 0.15 + i * Math.max(0.12, (tParty - tTen) / 11), pips = Array.from({ length: 10 }, (_, i) => i).filter(i => t >= pipT(i)).length;
  const cast = [[fnPalA, 300, 0.74, 11, 0], [fnHero, 520, 0.8, 5, 1.1], [fnElf, 760, 0.8, 3, 2.3], [fnPalB, 980, 0.7, 13, 3.1]];
  cast.forEach(([fn, x, s, seed, ph]) => { const elf = fn === fnElf, wk = gfWalk(dist + ph * 60, 0.75), stop = !moving;
    g += gfActor(fn, { t, seed, x, y: 880, s, turn: stop ? (elf ? 0.15 : 0.4) : 0.5, look: stop ? (elf ? [0.2, -0.5] : [0.6, -0.2]) : [0.7, 0], ex: emEx(elf ? (t >= tHund ? 'z멍' : 'z기본') : 'z빵긋'), pose: stop ? A2.pose({}) : wk.pose }, stop ? {} : { dy: wk.dy, sy: wk.sy }); });
  if (t >= tElf) g += gfChipAt(t, tElf, 760, 880 - 600 * 0.8, '마법사 · 프리렌', { size: 34, bg: '#EAF8E6' });
  if (t >= tParty && t < tElf + 0.2) g += `<g opacity="${f1(gfOut(t, tElf - 0.1, 0.25))}">${gfChipAt(t, tParty, 640, 880 - 620 * 0.8, '용사 일행', { size: 36, bg: '#FFF3C4' })}</g>`;
  // 판: 10칸 → 천 년 막대 → 한 칸짜리 조각 → 돋보기
  const row2 = emE(t, tK - 0.2, tK + 0.7), sliver = gfIn(t, t10);
  g += fnSpan(t, gfIn(t, tTen - 0.1), { pips, pipT, row2, t1k: tK + 0.7, sliver });
  if (t >= tHund - 0.1) { const lk = gfIn(t, tHund - 0.1), sx = 1180 - 450 + 230 + 480 * 0.93 + 3, sy = 257;
    g += `<g transform="translate(${f1(sx)} ${sy})"><path d="M0 22 L${f1(150 * lk)} ${f1(168 * lk)}" stroke="#141414" stroke-width="5" stroke-dasharray="10 9" fill="none"/></g><g transform="translate(${f1(sx + 190)} ${sy + 230}) scale(${f1(lk * 1000) / 1000})"><circle r="124" fill="#FFFBF0" ${fnK(9)}/><circle r="124" fill="none" stroke="#FFB02E" stroke-width="5" stroke-dasharray="6 12"/>${fnT(0, -6, '1/100', 72, '#E0524A')}${fnT(0, 50, t >= tNo ? '…도 안 됨' : '그 10년', 34, '#1E2A4A', { w: 800 })}</g>`; }
  const k = emE(t, s0, L4.t1);
  return { g, over: fnWorkChip(1), cam: [lerp(960, 985, k), lerp(540, 532, k), lerp(1.0, 1.03, k)] }; };

/* ---------- h5~h5b: 유성우 · 가벼운 약속 ---------- */
// 말풍선 그림: 언덕 + 별(더 잘 보이는 곳)
const fnSpotBubble = (x, y, k, t) => k <= 0.01 ? '' : `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * 1000) / 1000})"><path d="M-150 -110 H150 Q176 -110 176 -84 V60 Q176 86 150 86 H-70 L-104 130 L-96 86 H-150 Q-176 86 -176 60 V-84 Q-176 -110 -150 -110 Z" fill="#fff" ${fnK(7)}/><path d="M-130 60 Q-40 -50 20 20 Q70 -10 130 60 Z" fill="#8ADB6A" ${fnK(5)}/><g transform="translate(-36 -8)"><path d="M0 0 V-34" ${fnK(5)}/><path d="M0 -34 H26 L18 -25 L26 -16 H0 Z" fill="#E0524A" ${fnK(4)}/></g>${[[-90, -66, 15], [20, -76, 20], [104, -56, 13]].map(([sx, sy, r], i) => `<g transform="translate(${sx} ${sy}) rotate(${f1(t * 40 + i * 30)})">${gfStar4(r, '#FFD84A', 3)}</g>`).join('')}</g>`;
function fnPromise(t, t0) { if (t < t0) return ''; const k = gfIn(t, t0, 3, 0.45);
  return `<g data-qa="set" transform="translate(1500 420) rotate(3) scale(${f1(k * 1000) / 1000})"><circle r="250" fill="url(#fnGlowG)" opacity=".6"/><rect x="-200" y="-150" width="400" height="300" rx="26" fill="#FFFBF0" ${fnK(8)}/><rect x="-200" y="-150" width="400" height="76" rx="26" fill="#27335F" ${fnK(8)}/><rect x="-196" y="-104" width="392" height="30" fill="#27335F"/>${fnT(0, -96, '약속', 44, '#FFE08A')}${fnT(0, 30, '50년 뒤', 96, '#1E2A4A')}${fnT(0, 100, '더 잘 보이는 곳에서', 34, '#5B6478', { w: 800 })}</g>`; }
EM.fnstar = (t, lt, a) => { const s0 = emS0('fnstar'), L5 = emL1('h5'), L5b = emL1('h5b');
  const t50 = fnA('h5', ['오십', '50'], 0.12), tMet = fnA('h5', ['유성'], 0.4), tProm = fnA('h5', ['약속'], 0.86);
  const tPlace = fnA('h5b', ['보이는', '곳'], 0.25), tTake = fnA('h5b', ['데려', '주겠'], 0.5), tAfter = fnA('h5b', ['오십', '50', '뒤에'], 0.82);
  let g = fnNightBg(t) + fnMeteors(t, 1, 10);
  const say = t >= tPlace - 0.1 && t < tAfter + 0.2, done = t >= tAfter;
  const cast = [[fnPalA, 420, 0.74, 11], [fnHero, 660, 0.8, 5], [fnElf, 920, 0.8, 3], [fnPalB, 1150, 0.7, 13]];
  cast.forEach(([fn, x, s, seed]) => { const elf = fn === fnElf, hero = fn === fnHero, lookElf = (say || done) && !elf;
    const hop = hero && done ? gfHop(t, tAfter + 0.45, 26, 0.36) : {};
    g += gfActor(fn, { t, seed, x, y: 880, s, night: 0, turn: lookElf ? (x < 920 ? 0.5 : -0.5) : 0, look: lookElf ? [x < 920 ? 0.8 : -0.8, -0.1] : elf && say ? [-0.5, -0.2] : [0.15, -0.85],
      ex: emEx(elf ? (say ? 'z기본' : 'z멍') : hero && done ? 'z빵긋' : done ? 'z히죽' : lookElf ? 'z기본' : 'z반짝'), pose: elf && say ? A2.pose({ hR: [330, 250] }) : A2.pose({}) }, hop); });
  g += `<rect x="-600" y="-600" width="3120" height="2280" fill="#0A1030" opacity=".06"/>`;
  if (t < tAfter + 0.2) g += `<g opacity="${f1(gfOut(t, tAfter - 0.1, 0.25))}">${gfChipAt(t, t50, 1540, 200, '50년에 한 번', { size: 40, icon: 'star', bg: '#FFF3C4' })}</g>`;
  g += fnSpotBubble(1090, 290, gfIn(t, tPlace - 0.1) * gfOut(t, tAfter + 0.1, 0.2), t);
  g += fnPromise(t, tAfter + 0.05);
  if (done) g += gfEmote(t, tAfter + 0.5, ...gfAbove(660, 880, 0.8, -60, -30), 'note', { hold: 1.6 });
  const k = emE(t, s0, L5b.t1);
  return { g, over: fnEra(t, { text: '마왕 토벌 후 0년', k: gfIn(t, s0 + 0.3) }), cam: [lerp(960, 975, k), lerp(545, 520, k), lerp(1.0, 1.05, k)] }; };

/* ---------- h6~h8x: 50년 · 그대로인 얼굴과 굽은 허리 · 묘비 ---------- */
// 해와 달이 빠르게 도는 하늘(세월). k = 0(낮) ~ 1(밤)
function fnTimeSky(t, P, dark) { const ph = (P || 0) % 1, a = Math.PI * ph, x = 960 - Math.cos(a) * 1100, y = 700 - Math.sin(a) * 640, isSun = Math.floor(P || 0) % 2 === 0;
  let g = `<rect x="-600" y="-600" width="3120" height="2280" fill="url(#fnDay)"/><rect x="-600" y="-600" width="3120" height="2280" fill="url(#fnNight)" opacity="${f1(dark)}"/>`;
  if (P != null) g += isSun ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="56" fill="#FFD84A" ${fnK(7)}/>` : `<circle cx="${f1(x)}" cy="${f1(y)}" r="46" fill="#F2F0E0" ${fnK(7)}/><circle cx="${f1(x - 14)}" cy="${f1(y - 8)}" r="10" fill="#D6D2BC"/>`;
  return g; }
EM.fnskip = (t, lt, a) => { const s0 = emS0('fnskip'), L6 = emL1('h6'), L7 = emL1('h7'), L8 = emL1('h8'), LX = emL1('h8x');
  const tReal = fnA('h6', ['정말'], 0.3), tPass = fnA('h6', ['지납', '지나'], 0.78), r0 = L6.t0 + 0.1, r1 = L7.t0 - 0.15;
  const tSame = fnA('h7', ['그대로'], 0.3), tBent = fnA('h7', ['허리'], 0.58), tOld = fnA('h7', ['노인'], 0.78);
  const tProm = fnA('h8', ['약속'], 0.02), tSee = fnA('h8', ['보고', '함께'], 0.4), tGone = fnA('h8', ['떠납', '떠나', '세상'], 0.82), tStone = LX.t0 + 0.15;
  const tA = lerp(r0, r1, 0.42), tB = lerp(r0, r1, 0.76), age = 0.5 * emE(t, tA - 0.1, tA + 0.12) + 0.5 * emE(t, tB - 0.1, tB + 0.12), yr = Math.round(50 * emE(t, r0, r1)), rolling = t >= r0 && t < r1, night8 = emE(t, L8.t0 - 0.5, L8.t0 + 0.6), gone = emE(t, tGone, tGone + 0.9);
  const EX = 1130, HX = 700, S = 0.9, Y = 880, ru = t - r0, P = rolling ? 0.25 + 0.9 * ru + (3.4 - 0.9) * ru * ru / (2 * Math.max(0.1, r1 - r0)) : null;
  const flick = P == null ? 0 : (Math.floor(P) % 2 === 0 ? 0.85 * (1 - clamp(Math.sin(Math.PI * (P % 1)) * 3, 0, 1)) : 0.85), nightK = rolling ? flick : night8;
  let g = fnTimeSky(t, P, nightK);
  if (nightK > 0.01) g += `<g opacity="${f1(nightK)}">${dzStars(t, 70, 23, -100, 640)}</g>` + fnMeteors(t, night8 * (1 - 0.6 * emE(t, tStone, tStone + 1)), 10);
  const hillC = (c1, c2) => gfMix(c1, c2, nightK);
  g += gfHill(700, 86, 1300, hillC('#C9EDB4', '#2F45A0'), 100) + [[250, 772, 0.5, r0 - 9], [380, 784, 0.44, tA], [130, 790, 0.4, tB]].map(([hx, hy, hs, ht]) => t >= ht ? `<g transform="translate(${hx} ${hy}) scale(${f1(gfIn(t, ht, 3.4, 0.5))}) translate(${-hx} ${-hy})">${fnHouse(hx, hy, hs, hillC('#E8875A', '#1B2A66'), hillC('#FFF8EC', '#24357E'), nightK > 0.5 ? 1 : 0)}</g>` : '').join('') + gfHill(790, 60, 900, hillC('#A6DF90', '#263A8A'), 420) + `<rect x="-600" y="880" width="3120" height="900" fill="${hillC('#7CCB6A', '#1F2F74')}"/><path d="M-600 880 H2520" stroke="${hillC('#141414', '#6C86E0')}" stroke-width="6"/>`;
  // 자라는 나무(세월): 50년 동안 어린 나무가 큰 나무가 된다
  g += gfTree(1740, 880, lerp(0.35, 1.1, age), t, hillC('#5FC46E', '#2F4A9A'));
  // 묘비(용사가 서 있던 자리)
  g += fnGrave(HX, Y, 1.25 * gfIn(t, tStone, 2.6, 0.5), t) + (t >= tStone ? gfPuff(t, tStone, HX, Y - 20, 1.2, '#DDE6F2') : '');
  // 용사: 젊은 모습 → 굽은 노인(세피아가 겹친다) → 빛이 되어 사라짐
  if (gone < 1) { const hunch = 10 * age, dy = 30 * age, cane = gfIn(t, tB), hw = gfHand(HX, Y, S, [296, 392 + dy * 0.2]);
    const look = t >= L8.t0 ? [0.3, -0.8] : t >= L7.t0 ? [0.7, -0.1] : [0.5, 0], ex = emEx(t >= L8.t0 ? 'z뿌듯' : age > 0.6 ? 'z기본' : 'z빵긋');
    const pose = A2.pose({ dy, hR: [lerp(252, 296, cane), lerp(338, 392, cane)], hL: [lerp(148, 130, age), lerp(338, 360, age)] }), base = { t, seed: 5, x: HX, y: Y, s: S * lerp(1, 0.94, age), rot: hunch, look, ex, pose, turn: t >= L8.t0 ? 0.1 : 0.35 }, jl = gfM(gfJelly(t, tA, 0.12), gfJelly(t, tB, 0.14)); base.sx = jl.sx; base.sy = jl.sy;
    let h = '';
    if (cane > 0.01) h += `<g opacity="${f1(cane)}">${fnCane(hw[0] + 6, hw[1] + 8, Y)}</g>`;
    h += shadow(HX, Y + 2, 74, 0.25) + (age < 0.25 ? fnHero(base) : `<g filter="url(#${age < 0.75 ? 'fnSepia2' : 'fnSepia'})">${fnHero(Object.assign({}, base, { beard: age > 0.75 ? '#F4F4F0' : null }))}</g>`) + gfRing(t, tA, HX, Y - 250, 120, 300, '#F2D58A', 9, 0.45) + gfRing(t, tB, HX, Y - 250, 120, 300, '#C9B38A', 9, 0.45);
    g += `<g opacity="${f1(1 - gone)}" transform="translate(0 ${f1(-40 * gone)})">${h}</g>`;
    if (gone > 0.01) for (let i = 0; i < 12; i++) { const u = clamp(gone * 1.4 - hash(i * 2.1) * 0.4, 0, 1); g += `<circle cx="${f1(HX - 70 + hash(i * 3.7) * 140 + Math.sin(t * 2 + i) * 14)}" cy="${f1(Y - 120 - 380 * hash(i * 5.3) - 220 * u)}" r="${f1(7 + 6 * hash(i))}" fill="url(#fnGlowW)" opacity="${f1(Math.sin(Math.PI * u))}"/>`; } }
  // 엘프(제로): 그대로
  const elook = t >= tStone ? [-0.8, 0.35] : t >= L8.t0 && gone < 0.3 ? [-0.1, -0.85] : gone >= 0.3 ? [-0.8, 0.1] : t >= L7.t0 ? [-0.7, 0] : [-0.4, 0];
  g += gfActor(fnElf, { t, seed: 3, x: EX, y: Y, s: S, turn: t >= tStone || (t >= L7.t0 && t < L8.t0) || gone >= 0.3 ? -0.4 : -0.1, look: elook, ex: emEx(t >= tStone ? 'z멍' : t >= L8.t0 ? 'z기본' : 'z멍'), pose: A2.pose({}) });      // 떠나는 순간에도 얼굴은 덤덤하다(무너지는 것은 4막 장례식에서)
  if (t >= tOld && t < L8.t0) g += gfEmote(t, tOld + 0.15, ...gfAbove(EX, Y, S, 190, 110), 'bang', { hold: 1.1 });
  if (nightK > 0.01) g += `<rect x="-600" y="-600" width="3120" height="2280" fill="#0A1030" opacity="${f1((rolling ? 0.2 : 0.1) * nightK)}"/>`;
  // 딱지
  if (t >= tSame && t < L8.t0) g += gfRing(t, tSame, EX, Y - 420 * S, 60, 200, '#7BDA7F', 10, 0.5) + gfChipAt(t, tSame, EX + 30, Y - 610 * S, '그날 그대로', { size: 36, bg: '#EAF8E6' });
  if (t >= tBent && t < L8.t0) g += gfChipAt(t, tBent, HX - 40, Y - 590 * S, '용사 · 힘멜', { size: 36, bg: '#F6E9D2' }) + gfChipAt(t, tOld, HX - 250, Y - 330 * S, '+50년', { size: 40, bg: '#fff' });
  if (rolling || (t >= tPass && t < L7.t0)) g += `<g data-qa="set" transform="translate(1400 300) scale(${f1(gfIn(t, r0, 3.4, 0.6) * gfOut(t, L7.t0 - 0.05, 0.2) * 1000) / 1000})"><rect x="-230" y="-100" width="460" height="200" rx="26" fill="#FFFBF0" ${fnK(8)}/>${fnT(-20, 46, String(yr), 150, '#1E2A4A', { a: 'end' })}${fnT(10, 40, '년 뒤', 64, '#1E2A4A', { a: 'start' })}</g>`;
  const k = emE(t, s0, LX.t1), zin = emE(t, tGone, LX.t1);
  return { g, over: fnEra(t, { text: `마왕 토벌 후 ${yr}년`, flash: t >= r1 ? 0.6 * (1 - clamp((t - r1) / 0.4, 0, 1)) : 0 }), cam: [lerp(lerp(960, 940, k), 900, zin), lerp(540, 560, zin), lerp(lerp(1.0, 1.03, k), 1.12, zin)] }; };

/* ---------- h9~h12: 연표 — '마왕 토벌 후'가 아니라 '용사 힘멜 사후' ---------- */
// 전체 화면 세트 넷(우리 그림): 0 새벽의 묘비 언덕, 1 한낮의 들판, 2 마을, 3 눈 덮인 산. 장면이 옆으로 밀리며 바뀌어도 왼쪽 위 연표는 같은 기준으로 흐른다
function fnHouse(x, y, s, roof = '#E8875A', wall = '#FFF8EC', lit = 0) { return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><rect x="-80" y="-130" width="160" height="130" fill="${wall}" ${fnK(7)}/><path d="M-104 -124 L0 -216 L104 -124 Z" fill="${roof}" ${fnK(7)}/><rect x="-22" y="-70" width="44" height="70" rx="6" fill="#B97F4A" ${fnK(5)}/><rect x="-62" y="-104" width="32" height="32" rx="4" fill="${lit ? '#FFE08A' : '#BFE6FF'}" ${fnK(4)}/><rect x="32" y="-104" width="32" height="32" rx="4" fill="${lit ? '#FFE08A' : '#BFE6FF'}" ${fnK(4)}/></g>`; }
function fnPlace(i, t, o = {}) {
  if (i === 0) { const up = o.sun == null ? 1 : o.sun, sy = lerp(900, 620, up);      // 새벽: 묘비가 있는 언덕
    return `<rect x="-600" y="-600" width="3120" height="2280" fill="url(#fnDawn)"/><circle cx="1500" cy="${f1(sy)}" r="170" fill="url(#fnGlowG)"/><circle cx="1500" cy="${f1(sy)}" r="62" fill="#FFE08A" ${fnK(7)}/>` + gfClouds(t, 150, 3, 7, 8, 0.9) + gfHill(700, 86, 1300, '#B4B8EE', 100) + gfHill(790, 60, 900, '#9BA6E6', 420) +
      `<rect x="-600" y="880" width="3120" height="900" fill="#86C9A0"/><path d="M-600 880 H2520" stroke="#141414" stroke-width="6"/>` + gfTree(1740, 880, 1.1, t, '#6CBF86') + fnGrave(700, 880, 1.25, t); }
  if (i === 1) return fnDayBg(t, { off: o.off || 0, sun: [1560, 210], mid: gfTree(400, 800, 0.5, t) + gfPine(1320, 806, 0.5, t) }) + gfTree(1700, 880, 0.9, t) + [[240, 0], [520, 1], [1380, 2], [1540, 0]].map(([x, k]) => `<g transform="translate(${x} 884)"><path d="M0 0 V-26" stroke="#3E8E52" stroke-width="5"/><circle cy="-32" r="11" fill="${['#fff', '#FFB7C9', '#FFE08A'][k]}" stroke="#141414" stroke-width="4"/></g>`).join('');
  if (i === 2) return `<rect x="-600" y="-600" width="3120" height="2280" fill="#FFE9C7"/>` + gfSun(1700, 230, 54, t) + gfClouds(t, 120, 3, 11, 8, 0.9) + gfHill(760, 50, 1100, '#F6D7A8', 200) + [0, 1, 2].map(k => `<circle cx="${f1(1480 + 50 + Math.sin(t * 0.8 + k) * 10)}" cy="${f1(880 - 330 - k * 46 - ((t * 30) % 46))}" r="${16 + k * 5}" fill="#fff" opacity="${f1(0.85 - k * 0.22)}"/>`).join('') +
    fnHouse(330, 880, 1.25, '#E8875A') + fnHouse(1480, 880, 1.45, '#6FB7D9') + fnHouse(1800, 880, 1.05, '#F2B84B') + `<rect x="-600" y="880" width="3120" height="900" fill="#E3C08E"/><path d="M-600 880 H2520" stroke="#141414" stroke-width="6"/>`;
  return `<rect x="-600" y="-600" width="3120" height="2280" fill="#DCEBFA"/><path d="M-600 880 L-120 380 L160 620 L520 250 L900 640 L1220 420 L1560 700 L1860 470 L2520 880 Z" fill="#fff" ${fnK(7)}/><path d="M520 250 L640 380 L560 400 L470 520 L420 356 Z M1220 420 L1320 520 L1250 560 L1180 500 Z M-120 380 L-20 470 L-90 520 Z" fill="#C5D9EE"/>` + gfPine(300, 880, 0.9, t) + gfPine(1700, 880, 1.0, t) +
    `<rect x="-600" y="880" width="3120" height="900" fill="#F4F8FB"/><path d="M-600 880 H2520" stroke="#141414" stroke-width="6"/>` + Array.from({ length: 26 }, (_, k) => `<circle cx="${f1(hash(k * 3.1) * 1920 + Math.sin(t + k) * 20)}" cy="${f1((t * (70 + 50 * hash(k)) + hash(k * 7.3) * 880) % 880)}" r="${f1(4 + 4 * hash(k * 1.7))}" fill="#fff" stroke="#9DB7D6" stroke-width="2"/>`).join(''); }
// 종이 두루마리 위의 천 년 자: 0의 자리가 한 사람이 떠난 날로 옮겨 온다
function fnRuler(t, k, o) { if (k <= 0.01) return ''; const X0 = 260, X1 = 1660, Y = 560, W = X1 - X0, gx = X0 + W * 0.94, jx = gx - W * 0.06, mv = o.move, zx = lerp(X0, gx, mv), dim = o.dim, C = '#1E2A4A';
  let g = `<g data-qa="set" opacity="${f1(k)}"><path d="M${X0} ${Y} H${f1(gx)}" stroke="${C}" stroke-width="6" stroke-linecap="round" opacity="${f1(1 - 0.7 * dim)}"/><path d="M${f1(gx)} ${Y} H${X1}" stroke="${C}" stroke-width="6" stroke-linecap="round"/>`;
  for (let i = 0; i <= 20; i++) { const x = X0 + W * i / 20; g += `<path d="M${f1(x)} ${Y - (i % 5 ? 14 : 28)} V${Y}" stroke="${C}" stroke-width="${i % 5 ? 3 : 5}" opacity="${f1(x < gx - 4 ? 1 - 0.7 * dim : 1)}"/>`; }
  g += fnT((X0 + gx) / 2 - 80, Y + 86, '엘프가 살아온 천 년', 46, '#5B6478', { serif: 1, w: 700, op: 1 - 0.5 * dim });
  if (o.ten > 0.01) g += `<g opacity="${f1(o.ten)}"><circle cx="${f1(jx + 7)}" cy="${Y - 6}" r="${f1(44 + 6 * Math.sin(t * 4))}" fill="url(#fnGlowG)"/><rect x="${f1(jx)}" y="${Y - 30}" width="14" height="30" fill="url(#fnTen)" stroke="#141414" stroke-width="3"/><path d="M${f1(jx + 7)} ${Y - 40} V${Y - 96}" stroke="#C98A1B" stroke-width="4" stroke-dasharray="6 6"/>${fnT(jx - 40, Y - 116, '함께 걸은 10년', 46, '#B7791F', { serif: 1, w: 900 })}</g>`;
  if (o.grave > 0.01) g += `<g transform="translate(${f1(gx)} ${Y}) scale(${f1(o.grave)})"><path d="M-19 0 V-36 Q-19 -58 0 -58 Q19 -58 19 -36 V0 Z" fill="#B9C2CE" stroke="#141414" stroke-width="5"/></g>`;
  g += `<g transform="translate(${f1(zx)} ${Y}) rotate(${f1(mv > 0 && mv < 1 ? -8 : hgWob(t, o.tLand, 7, 3, 5))})"><path d="M0 26 V124" stroke="#141414" stroke-width="7" stroke-linecap="round"/><rect x="-78" y="118" width="156" height="62" rx="12" fill="#E0524A" ${fnK(6)}/>${fnT(0, 164, '0년', 44, '#fff')}</g>`;
  if (mv >= 1) g += gfRing(t, o.tLand, gx, Y, 20, 150, '#E0524A', 8, 0.45) + `<g opacity="${f1(clamp((t - o.tLand) / 0.3, 0, 1))}">${fnT(gx - 100, Y + 164, '한 사람이 떠난 날 =', 42, C, { a: 'end', serif: 1, w: 700 })}</g>`;
  return g + `</g>`; }
EM.fncount = (t, lt, a) => { const s0 = emS0('fncount'), L9 = emL1('h9'), L10 = emL1('h10'), L11 = emL1('h11'), LX = emL1('h11x'), L12 = emL1('h12');
  const tDev = fnA('h9', ['장치'], 0.55), tNext = fnA('h9', ['다음'], 0.8);
  const tChange = fnA('h10', ['바뀔', '장면'], 0.05), tCap = fnA('h10', ['연표'], 0.5), tDemon = fnA('h10', ['마왕'], 0.62), tNot = fnA('h10', ['아니'], 0.9);
  const tAlways = fnA('h11', ['언제'], 0.02), tHero = fnA('h11', ['용사'], 0.3), tPost = fnA('h11', ['사후'], 0.6);
  const tCal = fnA('h12', ['달력'], 0.25), tTen = fnA('h12', ['십', '10'], 0.42), tDeath = fnA('h12', ['죽음'], 0.68), tRe = fnA('h12', ['다시'], 0.84);
  const tCard = LX.t0 - 0.05, tPaper = L12.t0 - 0.2, POST = { text: '용사 힘멜 사후 28년', post: 1, w: 540 };
  // (3) h12: 밝은 하늘 아래 펼친 두루마리 달력
  if (t >= tPaper) { const u = clamp((t - tPaper) / 0.4, 0, 1), mv = emE(t, tDeath - 0.35, tDeath + 0.25);
    let g = `<rect x="-600" y="-600" width="3120" height="2280" fill="url(#fnPaperBg)"/>` + gfClouds(t, 60, 3, 5, 6, 0.7);
    g += `<g data-qa="set" transform="translate(960 250) scale(${f1(gfIn(t, tPaper, 3, 0.6))})"><path d="M-560 -62 H560 M-560 44 H560" stroke="#1E2A4A" stroke-opacity=".35" stroke-width="3"/>${fnT(0, 22, '용사 힘멜 사후 28년', 92, '#1E2A4A', { serif: 1, w: 900, ls: 4 })}</g>`;
    g += `<g transform="translate(0 ${f1(40 * (1 - easeInOut(u)))})" opacity="${f1(u)}"><rect x="150" y="360" width="1620" height="412" rx="20" fill="#FFF8E7" ${fnK(8)}/><path d="M190 400 H1730 M190 732 H1730" stroke="#E8D9B4" stroke-width="4"/><rect x="118" y="342" width="64" height="448" rx="32" fill="#E0A86B" ${fnK(8)}/><rect x="1738" y="342" width="64" height="448" rx="32" fill="#E0A86B" ${fnK(8)}/></g>`;
    g += fnRuler(t, emE(t, tCal - 0.3, tCal + 0.3), { move: mv, tLand: tDeath + 0.25, dim: emE(t, tRe - 0.1, tRe + 0.5), ten: gfIn(t, tTen), grave: gfIn(t, tDeath - 0.45) });
    g += gfTwinkle(t, 240, 300, 16, 1, '#F2C14E') + gfTwinkle(t, 1680, 310, 20, 2.3, '#F2C14E');
    return { g, over: fnEra(t, POST), cam: [960, 540, lerp(1.0, 1.02, emE(t, tPaper, L12.t1))] }; }
  // (2) h11x: 글자만 남는 짧은 컷(명조 글자 한 줄, 낮은 종 한 번)
  if (t >= tCard) { const u = clamp((t - tCard) / 0.3, 0, 1), fs = 118;
    let g = `<rect x="-600" y="-600" width="3120" height="2280" fill="url(#fnNight)"/>` + dzStars(t, 60, 9, 40, 1000) + `<g data-qa="set" opacity="${f1(u)}"><path d="M${f1(960 - 600 * u)} 428 H${f1(960 + 600 * u)} M${f1(960 - 600 * u)} 598 H${f1(960 + 600 * u)}" stroke="#E8E6DE" stroke-opacity=".5" stroke-width="3"/>${fnT(960, 552, '용사 힘멜 사후 28년', fs, '#FFFFFF', { serif: 1, w: 900, ls: 6 })}</g>`;
    return { g, over: fnEra(t, POST), cam: [960, 540, 1 + 0.012 * (t - tCard)] }; }
  // (1) h9~h11: 화면 전체의 장면이 바뀐다
  const sw = [tChange, tChange + 1.0, tDemon + 0.75, tAlways + 0.1, tPost + 0.5];      // '사후'라는 말 위에서는 바꾸지 않는다(소리가 겹침)
  let idx = 0, wp = 0; sw.forEach(x => { if (t >= x + 0.32) idx++; else if (t >= x) wp = (t - x) / 0.32; });
  const P = n => n === 0 ? 0 : 1 + ((n - 1) % 3), w = easeInOut(clamp(wp, 0, 1)), sun = emE(t, s0, L9.t1 + 0.4);
  let g = fnPlace(P(idx), t, { sun, off: t * 200 });
  if (w > 0) g += `<g transform="translate(${f1(1960 * (1 - w))} 0)" clip-path="url(#fnSlide)">${fnPlace(P(idx + 1), t, { sun: 1, off: t * 200 })}<path d="M0 -600 V1700" stroke="#141414" stroke-width="10"/></g>`;
  const walking = t >= tChange - 0.2, ex0 = lerp(1130, 900, emE(t, tChange - 0.2, tChange + 1.4)), wk = gfWalk(t * 250, 0.75);
  g += gfActor(fnElf, { t, seed: 3, x: ex0, y: 880, s: 0.9, turn: walking ? 0.5 : t >= tNext ? 0.4 : -0.4, look: walking ? [0.7, 0] : t >= tNext ? [0.8, -0.1] : [-0.8, 0.3], ex: emEx(walking ? 'z기본' : 'z멍'), pose: walking ? wk.pose : A2.pose({}) }, walking ? { dy: wk.dy, sy: wk.sy } : {});
  // 왼쪽 위 연표를 짚는다
  const typed = (str, t0, d = 0.5) => str.slice(0, Math.max(1, Math.round(str.length * clamp((t - t0) / d, 0, 1))));
  let hud, ui = '';
  if (t < tChange) hud = fnEra(t, { text: '마왕 토벌 후 50년', w: 540 });
  else if (t < tHero) hud = fnEra(t, { text: '마왕 토벌 후 ○○년', w: 540, strike: emE(t, tNot, tNot + 0.25), tb: t >= tNot ? tNot : null, flash: 0.7 * (1 - clamp((t - tChange) / 0.4, 0, 1)), hot: t >= tCap - 0.2 });
  else hud = fnEra(t, { text: typed('용사 힘멜 사후 28년', tHero, Math.max(0.5, tPost + 0.3 - tHero)), post: 1, w: 540, flash: 0.8 * (1 - clamp((t - tHero) / 0.5, 0, 1)), hot: 1 });
  if (t >= tDev && t < tChange) ui += `<g opacity="${f1(gfOut(t, tChange - 0.3, 0.25))}">${gfChipAt(t, tDev, 960, 250, '이 작품의 장치는?', { size: 42, bg: '#FFF3C4' })}</g>`;
  if (t >= tCap - 0.2 && t < tHero + 0.2) ui += gfRing(t, tCap - 0.2, 318, 92, 80, 330, '#FFD84A', 10, 0.55) + `<g data-qa="set" opacity="${f1(gfOut(t, tHero - 0.1, 0.25))}"><g transform="translate(${f1(640 + 10 * Math.sin(t * 6))} 92) scale(${f1(gfIn(t, tCap - 0.1))})"><path d="M70 0 H0 m30 -24 l-30 24 l30 24" fill="none" ${fnK(9)}/></g>${gfChipAt(t, tCap - 0.1, 920, 92, '화면에 뜨는 연표', { size: 40, bg: '#FFF3C4' })}</g>`;
  if (t >= tNot && t < tHero) ui += `<g data-qa="cover" transform="translate(700 214)">${gfStamp(t, tNot + 0.1, '아님', { size: 56, rot: -8 })}</g>`;
  if (t >= tHero) ui += gfRing(t, tHero, 318, 92, 80, 330, '#FFFFFF', 10, 0.55) + gfStarBurst(t, tHero + 0.05, 318, 92, { n: 8, d: 0.45 });
  if (t >= tPost + 0.25) ui += gfChipAt(t, tPost + 0.25, 900, 92, '장면이 바뀌어도, 언제나', { size: 38, bg: '#E8E6DE' });
  const k = emE(t, s0, L11.t1);
  return { g, over: ui + hud, cam: [lerp(960, 975, k), lerp(540, 534, k), lerp(1.0, 1.03, k)] }; };

/* ---------- h13~h14: 왜 가장 짧았던 10년을 · 하이데거 ---------- */
// 하이데거(짧은 가르마 머리 + 콧수염 + 짙은 정장의 흑백 스틱맨 카드, 고인)
const FN_HHAIR = `<path d="M84 150 Q82 58 200 54 Q318 58 316 150 Q300 108 236 96 Q180 92 150 116 Q110 118 84 150 Z" fill="#3A3A3A" stroke="#141414" stroke-width="6" stroke-linejoin="round"/><path d="M150 116 Q196 84 250 92" stroke="#141414" stroke-width="3" fill="none" opacity=".5"/>`;
function fnHeidCard(x, y, k, t) { if (k <= 0.01) return ''; const port = `<g transform="translate(0 40)"><g clip-path="url(#fnHCard)">${char({ t, seed: 9, x: 0, y: 120, s: 0.62, ex: emEx('z의심'), look: [-0.3, 0], hairFront: FN_HHAIR, stache: '#3A3A3A', vest: '#2F3440', suit: true, tie: '#555', goggles: 'none', patch: false })}</g></g>`;
  return `<g data-qa="set" transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * 100) / 100}) rotate(3)" filter="url(#fnGray)"><rect x="-190" y="-260" width="380" height="520" rx="22" fill="#fff" ${fnK(7)}/><rect x="-190" y="-260" width="380" height="74" rx="22" fill="#2A2A2A"/><rect x="-190" y="-210" width="380" height="24" fill="#2A2A2A"/>` +
    fnT(0, -210, '독일 철학자', 32, '#fff', { w: 800 }) + `<rect x="-160" y="-180" width="320" height="250" rx="12" fill="#ECECEC" stroke="#141414" stroke-width="4"/>${port}` + fnT(0, 150, '마르틴 하이데거', 46, '#141414') + fnT(0, 205, '1889 ~ 1976', 30, '#555', { w: 700 }) + `</g>`; }
EM.fnask = (t, lt, a) => { const s0 = emS0('fnask'), L13 = emL1('h13'), L14 = emL1('h14');
  const tLong = fnA('h13', ['긴'], 0.1), tWhy = fnA('h13', ['왜'], 0.45), tShort = fnA('h13', ['짧았', '짧'], 0.58), tForget = fnA('h13', ['잊지', '잊'], 0.8);
  const tHeid = fnA('h14', ['하이데', '마르틴', '마틴'], 0.1), tHeal = fnA('h14', ['힐링', '판타지'], 0.32), tTime = fnA('h14', ['시간'], 0.6), tDeath = fnA('h14', ['죽음'], 0.68), tCold = fnA('h14', ['서늘', '선을'], 0.82);
  let g = `<rect x="-600" y="-600" width="3120" height="2280" fill="url(#fnMorn)"/>` + gfClouds(t, 520, 3, 9, 6, 0.8) + gfHill(730, 80, 1300, '#CBDCF7', 200) + gfHill(806, 56, 900, '#B7D0EE', 520) + `<rect x="-600" y="880" width="3120" height="900" fill="#A8DDB5"/><path d="M-600 880 H2520" stroke="#141414" stroke-width="6"/>` +
    [[120, 0], [560, 1], [700, 2], [1130, 0], [1260, 1], [1820, 2]].map(([x, k]) => `<g transform="translate(${x} 884)"><path d="M0 0 V-26" stroke="#3E8E52" stroke-width="5"/><circle cy="-32" r="11" fill="${['#fff', '#BFD9FF', '#FFE08A'][k]}" stroke="#141414" stroke-width="4"/></g>`).join('');
  // 위: 천 년(긴 회색 줄) / 가운데: 10년(짧고 밝은 막대)
  const lk = gfIn(t, tLong - 0.15), sk = gfIn(t, tShort - 0.15), slide = emE(t, L14.t0 - 0.2, L14.t0 + 0.6), BX = lerp(960, 760, slide);
  g += `<g data-qa="set" opacity="${f1(clamp(lk, 0, 1))}"><path d="M${f1(BX - 640 * lk)} 250 H${f1(BX + 640 * lk)}" stroke="#6F7F99" stroke-width="12" stroke-linecap="round"/>${fnT(BX, 214, '천 년', 48, '#44506B', { serif: 1, w: 900 })}</g>`;
  if (sk > 0.01) g += `<g data-qa="set" transform="translate(${f1(BX)} 430) scale(${f1(sk * 1000) / 1000})"><circle r="${f1(200 + 12 * Math.sin(t * 3))}" fill="url(#fnGlowG)" opacity=".7"/><rect x="-130" y="-34" width="260" height="68" rx="18" fill="url(#fnTen)" ${fnK(7)}/>${fnT(0, 18, '10년', 48, '#1E2A4A')}</g>` + gfTwinkle(t, BX - 190, 380, 20, 1, '#F2B84B') + gfTwinkle(t, BX + 200, 470, 16, 2.6, '#F2B84B');
  // 엘프(제로): 짧은 쪽을 올려다본다
  const ZX = lerp(420, 300, slide), ZS = 0.86;
  g += gfActor(fnElf, { t, seed: 3, x: ZX, y: 880, s: ZS, turn: 0.4, look: t >= tHeid ? [0.9, -0.3] : [0.7, -0.7], ex: emEx(t >= tHeid ? 'z기본' : t >= tForget ? 'z울먹' : 'z멍'), pose: A2.pose({}) });
  if (t >= tWhy) g += gfEmote(t, tWhy, ...gfAbove(ZX, 880, ZS, 90, -40), 'q', { hold: 2.2 });
  // 하이데거 카드 + 낱말
  g += fnHeidCard(1500, 500, gfIn(t, tHeid - 0.15), t);
  if (t >= tHeal && t < tTime + 0.2) g += `<g opacity="${f1(gfOut(t, tTime - 0.1, 0.25))}">${gfChipAt(t, tHeal, BX, 610, '힐링 판타지', { size: 42, icon: 'heart', bg: '#FFF1E0' })}</g>`;
  g += gfChipAt(t, tTime, BX - 150, 620, '시간', { size: 48, icon: 'clock', bg: '#E6F4FF' }) + gfChipAt(t, tDeath, BX + 150, 620, '죽음', { size: 48, icon: 'moon', bg: '#E8E6F5' });
  const cold = emE(t, tCold - 0.1, tCold + 0.8);
  if (cold > 0.01) for (let i = 0; i < 14; i++) { const x = 200 + hash(i * 2.9) * 1500, y = ((t * (40 + 40 * hash(i)) + hash(i * 4.1) * 900) % 900); g += `<g transform="translate(${f1(x + Math.sin(t + i) * 20)} ${f1(y)})" opacity="${f1(cold * 0.9)}">${gfStar4(9 + 7 * hash(i * 1.3), '#FFFFFF', 3)}</g>`; }
  const k = emE(t, s0, L14.t1);
  return { g, over: (cold > 0.01 ? `<rect width="1920" height="1080" fill="#5C8FE6" opacity="${f1(0.2 * cold)}"/>` : '') + fnEra(t, { text: '용사 힘멜 사후 28년', post: 1 }), cam: [lerp(960, 975, k), lerp(540, 530, k), lerp(1.0, 1.04, k)] }; };

/* ---------- h15: 제목 카드(채널 이름 없음) ---------- */
EM.fntitle = (t, lt, a) => { const s0 = emS0('fntitle'), u = t - s0;
  let g = `<rect x="-600" y="-600" width="3120" height="2280" fill="url(#fnPaperBg)"/>` + gfClouds(t, 760, 3, 4, 6, 0.7) + `<rect x="70" y="70" width="1780" height="940" rx="26" fill="#FFFBF0" fill-opacity=".72" stroke="#D9B45A" stroke-width="5"/>`;
  const ik = gfIn(t, s0 + 0.1), l1 = gfIn(t, s0 + 0.4), l2 = gfIn(t, s0 + 0.8), l3 = gfIn(t, s0 + 1.35);
  g += `<g transform="translate(960 250) scale(${f1(ik * 2.6 * 100) / 100})">${fnGlass(1, '#C98A1B', t)}</g>` + gfTwinkle(t, 820, 210, 18, 1, '#F2B84B') + gfTwinkle(t, 1110, 290, 14, 2.4, '#F2B84B');
  g += `<g opacity="${f1(clamp(l1, 0, 1))}" transform="translate(0 ${f1(20 * (1 - l1))})">${fnT(960, 480, '1,000년을 사는 엘프가', 64, '#5B6478', { serif: 1, w: 700 })}</g>`;
  g += `<g transform="translate(960 625) scale(${f1(l2 * 100) / 100})">${fnT(0, 0, "고작 '10년의 여행'을 잊지 못하는 이유", 88, '#1E2A4A', { serif: 1, w: 900 })}</g>`;
  g += `<path d="M${f1(960 - 520 * clamp(l3, 0, 1))} 690 H${f1(960 + 520 * clamp(l3, 0, 1))}" stroke="#E0A040" stroke-width="5"/>`;
  g += `<g opacity="${f1(clamp(l3, 0, 1))}">${fnT(960, 780, '『장송의 프리렌』 × 마르틴 하이데거', 40, '#7A8499', { serif: 1, w: 700 })}</g>`;
  return { g, cam: [960, 540, 1 + 0.02 * u] }; };
