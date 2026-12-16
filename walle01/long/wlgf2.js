/* 월-E 편 2~3막 장면: 전개 1(헉슬리 · 쾌락의 감옥, a1~a16) · 전개 2(아렌트 · 생존과 삶, b1~b14). wlgf.js 다음에 읽는다.
   그리지 않는 것: 작품 로봇 셋 · 영화 속 의자 · 붉은 옷 · 장화 → 우리 깡통이 · 흰 로봇 · 자동항법 기둥 · 둥실 쿠션 · 하늘색(복숭아색) 잠옷 · 금 간 화분.
   존과 메리는 우리 승객 둘(제로 + 젊은 여자 승객). 철학자 · 작가는 흑백 스틱맨 카드(사진 · 초상화 없음). */
const wlDefs2 = () => `<linearGradient id="wlPink" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD9E8"/><stop offset="1" stop-color="#FFF4EA"/></linearGradient>
<linearGradient id="wlLilac" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DCD6FA"/><stop offset="1" stop-color="#FFF6EA"/></linearGradient>
<linearGradient id="wlMint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFEBDD"/><stop offset="1" stop-color="#FFF8E6"/></linearGradient>
<linearGradient id="wlPoolW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FE3F0"/><stop offset="1" stop-color="#3FB8D8"/></linearGradient>`;

const WL_MHAIR = `<path d="M86 156 Q90 60 200 54 Q310 60 314 156 Q292 104 244 98 Q206 126 156 100 Q112 106 86 156 Z" fill="#7A4630" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>`;
const wlMary = emC({ vest: '#A8DAF5', vshade: 'rgba(40,90,140,0.18)', lashes: true, longHair: '#7A4630', hairFront: WL_MHAIR });   // 메리 역(우리 승객)
const wlPassP = emC({ vest: '#FFB49A', vshade: 'rgba(160,70,40,0.18)' });                                                       // 복숭아색 잠옷(유행이 바뀌기 전)
const WL_ORW = `<path d="M92 140 Q96 58 200 52 Q304 58 308 140 Q280 96 232 88 Q180 80 140 100 Q108 112 92 140 Z" fill="#4A4A4A" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>`;

// HUD가 바뀐 순간: HUD 테두리가 한 번 밝게 번쩍(고리 대신 — 다른 눈이 떠 있는 고리를 '뜻 모를 원'으로 읽었다)
const wlHudFlash = (t, t0, col) => { const u = (t - t0) / 0.5; if (u < 0 || u > 1) return ''; const e = 10 * u; return `<rect x="${f1(48 - e)}" y="${f1(36 - e)}" width="${f1(470 + 2 * e)}" height="${f1(128 + 2 * e)}" rx="${f1(22 + e)}" fill="none" stroke="${col}" stroke-width="8" opacity="${f1(1 - u)}"/>`; };
// 위쪽 가운데 막 띠(3초 남짓 떠 있다 들어간다)
function wlStage(t, t0, num, title, col = '#E5A040') { const k = gfIn(t, t0), out = gfOut(t, t0 + 3.4, 0.3); if (k <= 0.01 || out <= 0.01) return '';
  const w = gfTextW(title, 40) + 150;
  return `<g data-qa="cover" opacity="${f1(out)}" transform="translate(960 96) scale(${f1(Math.min(1.04, k))})"><rect x="${f1(-w / 2)}" y="-44" width="${f1(w)}" height="88" rx="44" fill="#FFFDF6" stroke="${col}" stroke-width="7"/><circle cx="${f1(-w / 2 + 46)}" cy="0" r="30" fill="${col}" ${wlK(4)}/>${wlT(-w / 2 + 46, 13, String(num), 36, '#FFFFFF')}${wlT(36, 14, title, 40, '#2A2A3E')}</g>`; }
// 카드 크기 줄이기
const wlCardS = (x, y, sc, inner) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${sc})">${inner}</g>`;
// 책(우리 표지 — 실제 책 표지를 따라 그리지 않는다)
const wlBook = (x, y, s, cover, title, k, o = {}) => k <= 0.01 ? '' : `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s * Math.min(1.04, k))}) rotate(${o.rot || 0})"><rect x="-110" y="-150" width="220" height="300" rx="10" fill="${cover}" ${wlK(7)}/><rect x="-110" y="-150" width="32" height="300" rx="6" fill="#000" opacity=".16"/><rect x="-70" y="-110" width="160" height="4" fill="#FFF" opacity=".6"/>${wlT(15, -4, title, o.fs || 46, o.tc || '#FFFFFF', { serif: 1 })}${o.sub ? wlT(15, 60, o.sub, 26, o.tc || '#FFFFFF', { w: 700 }) : ''}</g>`;
const wlPed = (x, y) => `<rect x="${x - 150}" y="${y - 36}" width="300" height="36" rx="8" fill="#FFFDF6" ${wlK(6)}/><rect x="${x - 120}" y="${y}" width="240" height="${880 - y}" fill="#F2EAD8" ${wlK(6)}/>`;
// 서재(밝은 크림 책장 벽)
function wlStudy(t) { let g = wlBg('url(#wlCream)') + `<rect x="-600" y="120" width="3120" height="600" fill="#F8EBD0"/>`;
  for (let r = 0; r < 4; r++) { const y = 150 + r * 140;
    for (let i = 0; i < 40; i++) { const x = -560 + i * 70 + (r % 2) * 30, h = 70 + 30 * hash(i * 7 + r), w = 34 + 18 * hash(i * 3 + r * 5);
      g += `<rect x="${f1(x)}" y="${f1(y + 110 - h)}" width="${f1(w)}" height="${f1(h)}" rx="4" fill="${['#F2B8B8', '#B4D8F2', '#F6DE96', '#BFE4BF', '#D8C6F2', '#F6C8A0'][(i + r) % 6]}" stroke="#8A6A4A" stroke-width="3"/>`; }
    g += `<rect x="-600" y="${y + 110}" width="3120" height="18" fill="#C89A6A" stroke="#8A6A4A" stroke-width="4"/>`; }
  g += `<rect x="-600" y="720" width="3120" height="160" fill="#F2E2C0"/><path d="M-600 720 H2520" stroke="#C89A6A" stroke-width="8"/>`;
  g += `<rect x="-600" y="880" width="3120" height="900" fill="#E3C79A"/><path d="M-600 880 H2520" stroke="#141414" stroke-width="6"/>`;
  return g; }
// 쇠창살(밝은 회색)
const wlBars = (x, y, w, h, k, col = '#9AA2AE') => k <= 0.01 ? '' : `<g opacity="${f1(clamp(k, 0, 1))}">` + Array.from({ length: Math.round(w / 70) + 1 }, (_, i) => `<rect x="${f1(x - w / 2 + i * 70 - 9)}" y="${f1(y - h)}" width="18" height="${h}" rx="8" fill="${col}" ${wlK(5)}/>`).join('') + `<rect x="${f1(x - w / 2 - 20)}" y="${f1(y - h - 24)}" width="${w + 40}" height="30" rx="10" fill="${col}" ${wlK(5)}/></g>`;
// 말랑한 쿠션 창살(파스텔 — 스스로 만든 감옥)
const wlSoftBars = (x, y, w, h, k) => k <= 0.01 ? '' : `<g>` + Array.from({ length: Math.round(w / 90) + 1 }, (_, i) => { const hh = h * clamp(k * 1.4 - i * 0.05, 0, 1); return hh < 4 ? '' : `<rect x="${f1(x - w / 2 + i * 90 - 18)}" y="${f1(y - hh)}" width="36" height="${f1(hh)}" rx="18" fill="${['#FFC6DA', '#C6E6FF', '#FFE9A8'][i % 3]}" ${wlK(5)}/>`; }).join('') + (k > 0.7 ? `<path d="M${x - w / 2 - 30} ${y - h - 10} Q${x} ${y - h - 90} ${x + w / 2 + 30} ${y - h - 10}" fill="none" stroke="#FFB8D6" stroke-width="30" stroke-linecap="round" opacity="${f1(clamp((k - 0.7) * 3.3, 0, 1))}"/><path d="M${x - w / 2 - 30} ${y - h - 10} Q${x} ${y - h - 90} ${x + w / 2 + 30} ${y - h - 10}" fill="none" stroke="#141414" stroke-width="5" opacity="${f1(clamp((k - 0.7) * 3.3, 0, 1))}"/>` : '') + `</g>`;
// 사탕 · 하트(쾌락)
const wlCandy = (x, y, s, col, r = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})"><path d="M-46 -20 L-26 0 L-46 20 Z M46 -20 L26 0 L46 20 Z" fill="${col}" ${wlK(4)}/><circle r="26" fill="${col}" ${wlK(5)}/><path d="M-14 -10 Q0 -22 14 -10" stroke="#FFF" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
// 카드(아이콘 + 글자) — 판에 붙는 작은 카드
const wlTag = (x, y, k, label, icon, o = {}) => k <= 0.01 ? '' : `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(Math.min(1.04, k) * (o.s || 1))})"><rect x="-90" y="-100" width="180" height="200" rx="18" fill="${o.bg || '#FFFFFF'}" ${wlK(6)}/><g transform="translate(0 -24)">${gfIcon(icon, 1.6, 0)}</g>${wlT(0, 74, label, 34, '#2A2A3E')}${o.x ? `<path d="M-70 -80 L70 60 M70 -80 L-70 60" stroke="#E5484D" stroke-width="14" stroke-linecap="round" opacity="${f1(o.x)}"/>` : ''}</g>`;
// 작은 청소 드론(불편함을 빨아들인다)
const wlVac = (t, x, y, s) => `<g transform="translate(${f1(x)} ${f1(y + 6 * Math.sin(t * 5))}) scale(${s})"><ellipse cx="0" cy="40" rx="70" ry="12" fill="#7FE0FF" opacity=".4"/><rect x="-70" y="-50" width="140" height="80" rx="34" fill="#F7FAFC" ${wlK(6)}/><rect x="-40" y="-30" width="80" height="26" rx="12" fill="#2A3050" ${wlK(4)}/><circle cx="${f1(-16 + 10 * Math.sin(t * 3))}" cy="-17" r="6" fill="#7FE0FF"/><circle cx="${f1(16 + 10 * Math.sin(t * 3))}" cy="-17" r="6" fill="#7FE0FF"/><path d="M-80 0 Q-130 10 -150 -20" stroke="#141414" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-80 0 Q-130 10 -150 -20" stroke="#BFD4E4" stroke-width="9" fill="none" stroke-linecap="round"/></g>`;
// 안내 로봇(스피커 달린 둥근 드론 — 우리 디자인)
const wlSpeaker = (t, x, y, s) => `<g transform="translate(${f1(x)} ${f1(y + 8 * Math.sin(t * 2.4))}) scale(${s})"><path d="M-60 -70 H60" stroke="#141414" stroke-width="6"/><ellipse cx="${f1(-60 + 6 * Math.sin(t * 30))}" cy="-74" rx="30" ry="6" fill="#BFD4E4"/><ellipse cx="${f1(60 - 6 * Math.sin(t * 30))}" cy="-74" rx="30" ry="6" fill="#BFD4E4"/><circle r="56" fill="#F7FAFC" ${wlK(6)}/><path d="M-26 -10 L-6 -10 L14 -30 V30 L-6 10 L-26 10 Z" fill="#4BB4E6" ${wlK(4)}/><path d="M26 -16 Q36 0 26 16 M34 -26 Q50 0 34 26" stroke="#4BB4E6" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
// 수영장 + 큰 우주 창(존과 메리가 처음 본 진짜 세계)
function wlPoolSet(t, rev) { let g = wlBg('url(#wlWall)');
  g += `<rect x="60" y="60" width="1800" height="470" rx="50" fill="url(#wlSpace)" ${wlK(10)}/>` + wlStars(t, 70, 13, 90, 80, 1740, 430);
  if (rev > 0.01) g += Array.from({ length: 9 }, (_, i) => { const u = ((t * 0.35 + i / 9) % 1), x0 = 200 + i * 190; return `<path d="M${f1(x0 + 160 * u)} ${f1(90 + 380 * u)} l${f1(-70)} ${f1(-60)}" stroke="#FFF6D8" stroke-width="6" stroke-linecap="round" opacity="${f1(rev * (1 - u))}"/>`; }).join('');
  g += `<path d="M60 300 H1860 M660 60 V530 M1260 60 V530" stroke="#DCEBFA" stroke-width="14"/><rect x="60" y="60" width="1800" height="470" rx="50" fill="none" ${wlK(10)}/>`;
  g += `<rect x="-600" y="560" width="3120" height="1220" fill="#EAF4FF"/><path d="M-600 560 H2520" stroke="#141414" stroke-width="6"/>`;
  g += `<rect x="-200" y="620" width="2320" height="200" rx="40" fill="url(#wlPoolW)" ${wlK(7)}/>` + Array.from({ length: 7 }, (_, i) => `<path d="M${f1(-120 + i * 320 + 40 * Math.sin(t * 1.5 + i))} ${690 + (i % 2) * 50} q40 -14 80 0 t80 0" stroke="#FFFFFF" stroke-width="6" fill="none" opacity=".75" stroke-linecap="round"/>`).join('');
  g += [[300, 700, '#FF9BB8'], [1560, 740, '#FFE14A']].map(([x, y, c], i) => `<g transform="translate(${x} ${f1(y + 6 * Math.sin(t * 2 + i))})"><ellipse rx="70" ry="30" fill="${c}" ${wlK(5)}/><ellipse rx="34" ry="13" fill="#7FE3F0" ${wlK(4)}/></g>`).join('') + `<path d="M1900 620 V560 M1950 620 V560 M1900 590 H1950" stroke="#9AA6B2" stroke-width="10"/>`;
  g += `<rect x="-600" y="840" width="3120" height="40" fill="#F7FAFC"/><path d="M-600 880 H2520" stroke="#141414" stroke-width="6"/><rect x="-600" y="880" width="3120" height="900" fill="#EAF4FF"/>`;
  if (rev < 0.99) g += `<rect x="-600" y="-600" width="3120" height="2280" fill="#F4F8FF" opacity="${f1(0.72 * (1 - rev))}"/>`;   // 안 보던 세상: 흐릿하게 덮여 있다
  return g; }
// 홀로그램 팝업(제로의 눈으로 본 화면 — 시점 장면에서만)
const wlPop = (x, y, w, h, k, title, col, o = {}) => k <= 0.01 ? '' : `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(Math.min(1.04, k))}) rotate(${o.rot || 0})" opacity="${f1(clamp(k, 0, 1))}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="26" fill="${col}" stroke="#4BB4E6" stroke-width="8" opacity=".94"/><rect x="${-w / 2 + 14}" y="${-h / 2 + 14}" width="${w - 28}" height="${h - 28}" rx="18" fill="none" stroke="#FFFFFF" stroke-width="4" opacity=".7"/>${o.icon ? `<g transform="translate(${-w / 2 + 70} 0)">${gfIcon(o.icon, 1.7, 0)}</g>` : ''}${wlT(o.icon ? 40 : 0, 16, title, o.fs || 52, '#1E2A4A')}</g>`;

/* ======================= 2막 · 전개 1: 헉슬리 ======================= */
/* a1~a3: 서재 — 두 거장. 왼쪽 오웰(『1984』, 고통과 공포) · 오른쪽 헉슬리(『멋진 신세계』, 전혀 다른 예언) */
EM.wlshelf = (t, lt, a) => { const s0 = emS0('wlshelf'), L1 = emL1('a1'), L2 = emL1('a2'), L3 = emL1('a3');
  const tLit = wlA('a1', ['디스토피아', '문학'], 0.4), tTwo = wlA('a1', ['거장', '두'], 0.75);
  const tOrw = wlA('a2', ['오웰', '조지', '우엘', '두지'], 0.1), tB1 = wlA('a2', ['천구백', '1984', '팔십사'], 0.3), tPain = wlA('a2', ['고통'], 0.48), tFear = wlA('a2', ['공포'], 0.58), tWarn = wlA('a2', ['경고'], 0.9);
  const tHux = wlA('a3', ['헉슬리', '올더스', '혹슬'], 0.25), tB2 = wlA('a3', ['신세계', '멋진'], 0.5), tDiff = wlA('a3', ['다른', '전혀'], 0.72), tProph = wlA('a3', ['예언'], 0.88);
  let g = wlStudy(t), ui = '';
  const kL = clamp(gfIn(t, tTwo - 0.25), 0, 1), kR = clamp(gfIn(t, tTwo), 0, 1);
  g += `<path d="M600 -100 L400 880 H800 Z" fill="#FFF3C4" opacity="${f1(0.5 * kL)}"/><path d="M1320 -100 L1120 880 H1520 Z" fill="#FFF3C4" opacity="${f1(0.5 * kR)}"/>`;
  const gL = emE(t, tPain - 0.2, tFear + 0.3), pR = emE(t, tB2, tDiff + 0.3);
  if (gL > 0.01) g += `<rect x="-600" y="-600" width="1560" height="2280" fill="#9AA4B4" opacity="${f1(0.3 * gL)}"/>`;
  if (pR > 0.01) g += `<rect x="960" y="-600" width="1560" height="2280" fill="#FFC2DA" opacity="${f1(0.26 * pR)}"/>`;
  g += wlPed(600, 720) + wlPed(1320, 720);
  const bump = (tt) => emE(t, tt - 0.1, tt + 0.15) * (1 - emE(t, tt + 0.15, tt + 0.5));      // v2: '두 거장'에서 두 책이 함께 받침대에 오르고, 이름이 불릴 때 톡 튄다
  g += wlBook(600, 590, 0.68 * (1 + 0.1 * bump(tB1)), '#5A6270', '1984', gfIn(t, tTwo - 0.15), { rot: -3, sub: '조지 오웰' }) + wlBook(1320, 590, 0.68 * (1 + 0.1 * bump(tB2)), '#F49AC0', '멋진 신세계', gfIn(t, tTwo + 0.05), { fs: 34, rot: 3, sub: '올더스 헉슬리' });
  g += wlCardS(230, 430, 0.72, wlPhilCard(t, 0, 0, gfIn(t, tOrw - 0.15), { role: '영국 작가', name: '조지 오웰', years: '1903 ~ 1950', seed: 23, ex: 'z결심', look: [0.4, 0], opt: { headFx: WL_ORW, pencil: true }, rot: -3 }));
  g += wlCardS(1690, 430, 0.72, wlPhilCard(t, 0, 0, gfIn(t, tHux - 0.15), { role: '영국 작가', name: '올더스 헉슬리', years: '1894 ~ 1963', seed: 21, ex: 'z의심', look: [-0.4, 0], opt: { headFx: WL_HUX }, rot: 3 }));
  // 왼쪽: 고통 · 공포(회색 구름 + 쇠사슬) / 오른쪽: 사탕 · 하트
  if (t > tPain - 0.2) g += `<g opacity="${f1(gL)}">${[[470, 250], [640, 220], [780, 270]].map(([x, y], i) => { const cx = x + 10 * Math.sin(t + i); return `<g transform="translate(${f1(cx)} ${y})"><path d="M-80 30 Q-110 30 -104 4 Q-100 -24 -66 -22 Q-56 -60 -10 -56 Q30 -74 56 -36 Q100 -40 104 0 Q110 30 78 30 Z" fill="#8E98A8" ${wlK(4)}/>${i === 1 ? `<path d="M-6 34 L-24 78 L0 74 L-14 112" stroke="#FFD84A" stroke-width="9" fill="none" stroke-linejoin="round" opacity="${f1(0.6 + 0.4 * Math.sin(t * 9))}"/>` : `<path d="M-30 40 l-8 22 M0 42 l-8 22 M30 40 l-8 22" stroke="#7A8AA8" stroke-width="5" stroke-linecap="round"/>`}</g>`; }).join('')}</g>`;
  if (t > tDiff - 0.3) g += Array.from({ length: 6 }, (_, i) => { const k = gfIn(t, tDiff - 0.3 + i * 0.1); return k <= 0.01 ? '' : `<g transform="translate(${1150 + (i % 3) * 140} ${260 + Math.floor(i / 3) * 110 + 10 * Math.sin(t * 2 + i)}) scale(${f1(Math.min(1, k))})">${i % 2 ? gfIcon('heart', 1.4, t) : wlCandy(0, 0, 0.8, ['#FF9BB8', '#7FE0FF', '#FFE14A'][i % 3], 20 * i)}</g>`; }).join('');
  // 가운데 제로: 왼쪽 · 오른쪽을 번갈아 본다
  const lookR = t > tHux - 0.2, lookL = t > tOrw - 0.2 && !lookR;
  g += gfActor(emZ, { t, seed: 3, x: 960, y: 880, s: 0.78, turn: lookR ? 0.6 : lookL ? -0.6 : 0, look: lookR ? [0.9, -0.1] : lookL ? [-0.9, -0.1] : [0, 0], ex: emEx(t > tDiff ? 'z반짝' : t > tFear ? 'z소름' : 'z기본'), pose: A2.pose({}) });
  ui += wlStage(t, s0 + 0.25, 2, '헉슬리 — 고통이 아니라 쾌락') + `<g opacity="${f1(gfOut(t, L2.t0, 0.3))}">${wlChip(t, tLit, 960, 260, '20세기 디스토피아 문학', { size: 44, bg: '#FFFFFF', icon: 'book' })}</g>`;
  ui += wlChip(t, tPain, 470, 360, '고통', { size: 44, bg: '#E3E7EE' }) + wlChip(t, tFear, 740, 360, '공포', { size: 44, bg: '#E3E7EE' });
  ui += wlChip(t, tProph, 1320, 360, '전혀 다른 예언', { size: 42, bg: '#FFE3EA', icon: 'spark' });
  return { g, over: ui, cam: [960, 540, lerp(1, 1.04, emE(t, L1.t0, L3.t1))] }; };      // v2: 천천히 다가가는 카메라

/* a4~a5: 헉슬리의 경고(요약) — 감옥에 갇히는 게 아니다 → 쾌락과 편리함을 사랑한 나머지 생각을 멈추고 노예가 된다 */
EM.wlcage = (t, lt, a) => { const s0 = emS0('wlcage'), L4 = emL1('a4'), L5 = emL1('a5');
  const tFut = wlA('a4', ['미래'], 0.1), tJail = wlA('a4', ['감옥', '가목'], 0.32), tFree = wlA('a4', ['자유'], 0.6), tNot = wlA('a4', ['아니다', '아니'], 0.88);
  const tPleas = wlA('a5', ['쾌락', '괴락'], 0.25), tConv = wlA('a5', ['편리함', '편리'], 0.36), tLove = wlA('a5', ['사랑'], 0.48), tThink = wlA('a5', ['생각하기', '생각'], 0.62), tStop = wlA('a5', ['멈추고', '멈추'], 0.72), tSlave = wlA('a5', ['노예'], 0.9);
  let g = wlBg('url(#wlPink)') + gfClouds(t, 120, 3, 4, 7, 0.7) + `<rect x="-600" y="880" width="3120" height="900" fill="#F6CFE0"/><path d="M-600 880 H2520" stroke="#141414" stroke-width="6"/>`, ui = '';
  const up = emE(t, tNot + 0.15, tNot + 0.8), inA5 = t > L5.t0 - 0.15;
  if (!inA5) { // a4: 회색 감방 → 창살이 위로 사라진다
    g += `<g opacity="${f1(1 - up)}"><rect x="660" y="430" width="600" height="450" fill="#D2D6DC" ${wlK(6)}/></g>`;
    g += `<g filter="${up < 0.5 ? 'url(#wlBw)' : ''}">${gfActor(wlPassP, { t, seed: 31, x: 960, y: 880, s: 0.82, turn: 0, look: up > 0.5 ? [0, -0.6] : [0, 0.3], ex: emEx(up > 0.5 ? 'z충격' : 'z울먹'), pose: A2.pose({}) })}</g>`;
    g += `<g transform="translate(0 ${f1(-700 * up)})">${wlBars(960, 880, 600, 470, gfIn(t, tJail - 0.2))}</g>`;
    ui += `<g opacity="${f1(gfOut(t, tNot, 0.3))}">${wlChip(t, tJail, 960, 330, '감옥', { size: 44, bg: '#E3E7EE' })}${wlChip(t, tFree, 1360, 520, '자유를 잃는다?', { size: 40, bg: '#FFFFFF' })}</g>`;
    ui += `<g data-qa="cover" transform="translate(960 560)">${gfStamp(t, tNot, '아니다', { size: 80, rot: -8 })}</g>`;
  } else { // a5: 둥실 쿠션 + 쾌락 · 편리함 → 생각 풍선이 터지고 → 리본이 쿠션을 감는다
    const zx = 960, zy = 800;
    g += gfStarBurst(t, L5.t0 - 0.1, zx, 600, { n: 8, d: 0.4 });
    const fl = gfIn(t, tPleas - 0.1);
    if (fl > 0.01) for (let i = 0; i < 8; i++) { const ang = i / 8 * 6.283 + t * 0.4, r = 420 + 30 * Math.sin(t * 2 + i), x = zx + r * Math.cos(ang), y = 520 + 230 * Math.sin(ang); g += `<g opacity="${f1(clamp(fl, 0, 1))}">${i % 2 ? `<g transform="translate(${f1(x)} ${f1(y)})">${gfIcon('heart', 1.3, t)}</g>` : wlCandy(x, y, 0.75, ['#FF9BB8', '#7FE0FF', '#FFE14A', '#B8F0A0'][i % 4], 30 * Math.sin(t + i))}</g>`; }
    const wrap = emE(t, tSlave - 0.1, tSlave + 0.6);
    g += wlRider(t, zx, zy, 1.0, { seed: 31, cup: 1, holo: 1, ex: emEx(t > tStop ? 'z멍' : t > tLove ? 'z하트눈' : 'z빵긋') });
    if (wrap > 0.01) { const L = 1600; g += `<path d="M${zx - 210} ${zy - 60} Q${zx} ${zy - 300} ${zx + 210} ${zy - 60} Q${zx} ${zy + 120} ${zx - 210} ${zy - 60} M${zx - 180} ${zy - 200} Q${zx} ${zy - 10} ${zx + 200} ${zy - 220}" fill="none" stroke="#FF7FB0" stroke-width="22" stroke-linecap="round" stroke-dasharray="${f1(L * wrap)} ${L}"/>`;
      const kp = gfIn(t, tSlave + 0.3); if (kp > 0.01) g += `<g transform="translate(${zx + 40} ${zy - 40}) scale(${f1(Math.min(1.04, kp))})"><path d="M-22 -30 Q-22 -62 0 -62 Q22 -62 22 -30" fill="none" stroke="#141414" stroke-width="9"/>${gfIcon('heart', 2.0, 0)}</g>`; }
    // 생각 풍선: 떴다가 '멈추고'에 쪼그라들어 터진다
    const kb = gfIn(t, tThink - 0.1) * (1 - emE(t, tStop, tStop + 0.35));
    if (kb > 0.01) g += `<g transform="translate(${zx + 230} 250) scale(${f1(Math.min(1.04, kb))})"><circle cx="-150" cy="150" r="16" fill="#FFFFFF" ${wlK(4)}/><circle cx="-110" cy="110" r="24" fill="#FFFFFF" ${wlK(4)}/><ellipse rx="150" ry="80" fill="#FFFFFF" ${wlK(6)}/>${wlT(0, 18, '생각', 56, '#3A5A78')}</g>`;
    if (t > tStop) g += gfStarBurst(t, tStop + 0.3, zx + 230, 250, { n: 7, d: 0.35 });
    ui += `<g opacity="${f1(gfOut(t, tThink - 0.2, 0.3))}">${wlChip(t, tPleas, 560, 300, '쾌락', { size: 48, bg: '#FFE3EA', icon: 'heart' })}${wlChip(t, tConv, 1360, 300, '편리함', { size: 48, bg: '#E3F4FF', icon: 'star' })}</g>`;
    ui += `<g data-qa="cover" transform="translate(560 560)">${gfStamp(t, tSlave + 0.15, '노예', { size: 64, rot: -8, col: '#E5487A' })}</g>`;
    ui += `<g opacity="${f1(clamp(gfIn(t, tSlave + 0.6), 0, 1))}">${wlChip(t, tSlave + 0.6, 1440, 760, '1946년 서문: "예속을 사랑하는 노예"', { size: 30, bg: '#FFFFFF', icon: 'book' })}</g>`;
  }
  ui += wlChip(t, s0 + 0.3, 1600, 150, '헉슬리의 경고 · 요약', { size: 34, bg: '#FFF3C4', icon: 'scroll' });
  return { g, over: ui, cam: [960, 540, lerp(1, 1.05, emE(t, L4.t0, L5.t1))] }; };      // v2: 천천히 다가가는 카메라

/* a6~a8: 라운지 — 헉슬리의 예언 그대로. 묶지 않았다(밧줄 ✕). 불편함을 청소 드론이 빨아들인다 */
EM.wlbnl = (t, lt, a) => { const s0 = emS0('wlbnl'), L6 = emL1('a6'), L7 = emL1('a7'), L8 = emL1('a8');
  const tAx = wlA('a6', ['액시엄', '액시험', '액시'], 0.2), tProph = wlA('a6', ['예언', '예연'], 0.5), tReal = wlA('a6', ['현실'], 0.75);
  const tBnl = wlA('a7', ['비엔엘', '기업'], 0.15), tForce = wlA('a7', ['강제로', '강제'], 0.45), tTie = wlA('a7', ['묶어'], 0.7), tNo = wlA('a7', ['않았'], 0.88);
  const tDis = wlA('a8', ['불편'], 0.25), tPerf = wlA('a8', ['완벽'], 0.5), tRem = wlA('a8', ['제거'], 0.7);
  const zx = 960, zy = 820;
  let g = wlLounge(t), ui = '';
  for (let c = 0; c < 6; c++) { const x = -180 + c * 460; if (Math.abs(x - zx) < 260) continue; g += wlRider(t, x, 650, 0.5, { seed: 40 + c, col: ['#FFD6E4', '#D6F0FF', '#FFF0C8'][c % 3], holo: 1 }); }
  g += wlRider(t, zx, zy, 1.0, { seed: 41, cup: 1, holo: 1, ex: emEx(t > tRem ? 'z히죽' : 'z멍') });
  // 밧줄: 점선으로 나타났다가 ✕ 뒤 사라진다
  const kr = gfIn(t, tTie - 0.2) * gfOut(t, tNo + 0.6, 0.4);
  if (kr > 0.01) g += `<g opacity="${f1(clamp(kr, 0, 1))}"><path d="M${zx - 220} ${zy - 250} Q${zx} ${zy - 150} ${zx + 220} ${zy - 250} M${zx - 220} ${zy - 120} Q${zx} ${zy - 30} ${zx + 220} ${zy - 120}" fill="none" stroke="#B88A5A" stroke-width="16" stroke-dasharray="26 14" stroke-linecap="round"/></g>`;
  if (t > tNo - 0.1 && t < tNo + 1.0) ui += `<g transform="translate(${zx} ${zy - 150}) scale(${f1(Math.min(1.04, gfIn(t, tNo - 0.05)))})" opacity="${f1(gfOut(t, tNo + 0.8, 0.25))}"><path d="M-100 -100 L100 100 M100 -100 L-100 100" stroke="#E5484D" stroke-width="26" stroke-linecap="round"/></g>`;
  // a8: 불편함 카드 넷 → 청소 드론이 빨아들인다
  const items = [['계단', 'flag'], ['요리', 'flask'], ['기다림', 'clock'], ['고민', 'q']];
  const vin = emE(t, tPerf - 0.3, tRem + 0.6);
  items.forEach(([lab, ic], i) => { const x0 = 420 + i * 360, y0 = 330, k = gfIn(t, tDis - 0.1 + i * 0.12), suck = emE(t, tRem - 0.2 + i * 0.12, tRem + 0.25 + i * 0.12);
    if (k > 0.01 && suck < 1) g += `<g opacity="${f1(1 - suck)}">${wlTag(lerp(x0, 1660, suck), lerp(y0, 250, suck), k * (1 - 0.7 * suck), lab, ic === 'q' ? 'bulb' : ic)}</g>`; });
  if (vin > 0.01 && t < L8.t1 + 0.5) g += wlVac(t, lerp(2200, 1760, vin), 250, 1.1);
  ui += `<g opacity="${f1(gfOut(t, L7.t0, 0.3))}">${wlChip(t, tAx, 760, 220, '『월-E』 속 액시엄', { size: 40, bg: '#FFFFFF' })}</g>` + `<g data-qa="cover" transform="translate(1320 220)" opacity="${f1(gfOut(t, L7.t0, 0.3))}">${gfStamp(t, tReal, '예언 적중', { size: 54, rot: -6, col: '#E5487A' })}</g>`;
  ui += `<g opacity="${f1(gfOut(t, L8.t0, 0.3))}">${wlChip(t, tBnl, 1400, 420, 'BnL · 영화 속 거대 기업', { size: 36, bg: '#FFFFFF' })}${wlChip(t, tForce, 520, 420, '강제로 묶었나?', { size: 38, bg: '#FFF0C8' })}</g>`;
  ui += `<g opacity="${f1(gfOut(t, tRem + 1.2, 0.3))}">${wlChip(t, tDis, 960, 160, '불편함', { size: 48, bg: '#FFE3E6' })}</g>`;
  ui += wlHud(t, {}) + wlHudFlash(t, tRem + 0.6, '#3DD68C');
  return { g, over: ui, cam: [960, 540, lerp(1, 1.04, emE(t, L6.t0, L8.t1))] }; };      // v2: 천천히 다가가는 카메라

/* a9~a10: 다리 뼈 · 유행 색 — 뼈 카드가 녹아내리고, 안내 로봇이 '파란색!'을 말하자 1초 만에 모든 잠옷이 바뀐다 */
EM.wlblue = (t, lt, a) => { const s0 = emS0('wlblue'), L9 = emL1('a9'), L10 = emL1('a10');
  const tWalk = wlA('a9', ['걸을', '거를'], 0.2), tBone = wlA('a9', ['뼈', '다리'], 0.55), tMelt = wlA('a9', ['녹아'], 0.75);
  const tThink = wlA('a10', ['고민'], 0.08), tRobot = wlA('a10', ['로봇'], 0.25), tTrend = wlA('a10', ['유행'], 0.35), tBlue = wlA('a10', ['파란'], 0.45), tSec = wlA('a10', ['일 초', '초'], 0.68), tAll = wlA('a10', ['모두'], 0.78);
  let g = wlLounge(t), ui = '';
  const isBlue = x => t > tSec - 0.05 + (x + 400) / 2400 * 0.9;
  for (let r = 0; r < 2; r++) for (let c = 0; c < 8; c++) { const x = -400 + c * 380 + r * 190, y = 620 + r * 40; if (r === 1 && Math.abs(x - 960) < 320) continue;
    const b = isBlue(x); g += wlRider(t, x, y, 0.55, { seed: 50 + c + r * 8, col: ['#FFD6E4', '#D6F0FF', '#FFF0C8'][(c + r) % 3], holo: 1, who: b ? wlPass : wlPassP });
    if (Math.abs(t - (tSec - 0.05 + (x + 400) / 2400 * 0.9)) < 0.25) g += gfStarBurst(t, tSec - 0.05 + (x + 400) / 2400 * 0.9, x, y - 150, { n: 5, d: 0.3 }); }
  const zb = isBlue(960);
  g += wlRider(t, 960, 860, 1.0, { seed: 51, cup: 1, holo: 1, who: zb ? wlPass : wlPassP, ex: emEx(t > tSec + 0.6 ? 'z빵긋' : 'z멍') });
  // a9: 뼈 카드(오른쪽 위) — 녹아내린다
  const kc = gfIn(t, tBone - 0.15) * gfOut(t, L10.t0, 0.3), melt = emE(t, tMelt - 0.1, tMelt + 0.8);
  if (kc > 0.01) ui += `<g transform="translate(1480 380) scale(${f1(Math.min(1.04, kc))})"><rect x="-200" y="-190" width="400" height="380" rx="26" fill="#FFFFFF" ${wlK(7)}/>${wlT(0, -136, '다리 뼈', 40, '#3A5A78')}` +
    `<g transform="translate(0 ${f1(20 + 40 * melt)}) scale(1 ${f1(1 - 0.45 * melt)})"><path d="M-30 -110 Q-60 -130 -50 -100 Q-62 -80 -30 -84 V84 Q-62 80 -50 100 Q-60 130 -30 110 H30 Q60 130 50 100 Q62 80 30 84 V-84 Q62 -80 50 -100 Q60 -130 30 -110 Z" fill="#FFF8E7" ${wlK(6)}/></g>` +
    (melt > 0.05 ? Array.from({ length: 3 }, (_, i) => `<path d="M${-24 + i * 24} ${f1(110 + 10 * melt)} q-6 ${f1(30 * melt)} 0 ${f1(44 * melt)} q6 ${f1(-14 * melt)} 0 ${f1(-44 * melt)}" fill="#FFF8E7" ${wlK(4)}/>`).join('') : '') + `<path d="M150 -40 V60 M128 36 L150 64 L172 36" stroke="#E5484D" stroke-width="10" fill="none" stroke-linecap="round" opacity="${f1(melt)}"/></g>`;
  ui += `<g opacity="${f1(gfOut(t, L10.t0, 0.3))}">${wlChip(t, tWalk, 560, 360, '걸을 필요 없음', { size: 40, bg: '#FFFFFF' })}${wlChip(t, tMelt + 0.4, 1480, 640, '뼈 손실 · 제작진 설명', { size: 28, bg: '#FFF8E7' })}</g>`;
  // a10: 안내 로봇 + 배너
  const kr = emE(t, tRobot - 0.6, tRobot);
  if (kr > 0.01) g += wlSpeaker(t, lerp(2200, 1500, kr), 180, 1.0);
  ui += `<g opacity="${f1(gfOut(t, tAll + 0.9, 0.3))}">${wlChip(t, tThink, 520, 220, '고민할 필요 없음', { size: 38, bg: '#FFFFFF' })}</g>`;
  const kbn = gfIn(t, tTrend - 0.1);
  if (kbn > 0.01) ui += `<g transform="translate(960 330) scale(${f1(Math.min(1.04, kbn))})"><rect x="-430" y="-66" width="860" height="132" rx="30" fill="#E3F4FF" stroke="#4BB4E6" stroke-width="8"/>${wlT(0, 18, '올해의 유행 컬러: 파란색!', 56, '#1E4A8A')}${t > tBlue ? `<circle cx="360" cy="0" r="${f1(30 * Math.min(1, gfIn(t, tBlue)))}" fill="#4BA8F0" ${wlK(5)}/>` : ''}</g>`;
  ui += wlChip(t, tSec, 1500, 560, '1초', { size: 52, bg: '#FFE14A', icon: 'clock' });
  ui += wlHud(t, {});
  return { g, over: ui, cam: [960, 540, lerp(1.08, 1, emE(t, L10.t0 - 0.3, L10.t0 + 0.4))] }; };

/* a11~a14: 가장 소름 돋는 장면 — 제로(존 역)의 눈으로 본 홀로그램 팝업이 꺼지고, 존 · 메리가 고개를 들자 바로 옆의 수영장과 별 창문 */
EM.wlpool = (t, lt, a) => { const s0 = emS0('wlpool'), L11 = emL1('a11'), L12 = emL1('a12'), L13 = emL1('a13'), L14 = emL1('a14');
  const tCreep = wlA('a11', ['소름'], 0.5);
  const tOff = wlA('a12', ['꺼진'], 0.3), tJohn = wlA('a12', ['존'], 0.55), tMary = wlA('a12', ['메리'], 0.65), tUp = wlA('a12', ['고개'], 0.82);
  const tNext = wlA('a13', ['바로', '옆에'], 0.15), tPool = wlA('a13', ['수영장'], 0.35), tStar = wlA('a13', ['별이', '쏟아지'], 0.55), tWin = wlA('a13', ['창문'], 0.7), tFirst = wlA('a13', ['평생', '처음'], 0.85);
  const tSmall = wlA('a14', ['작은', '화면'], 0.12), tStim = wlA('a14', ['자극'], 0.3), tAddict = wlA('a14', ['중독'], 0.42), tReal = wlA('a14', ['진짜'], 0.65), tNever = wlA('a14', ['한 번도', '번도'], 0.82);
  const pov = t < tJohn - 0.35;
  let g = '', ui = '';
  if (pov) { // 시점: 제로(존 역)의 눈앞 홀로그램 팝업이 화면을 가득 채운다(손가락 없음)
    g = wlPoolSet(t, 0) + `<rect x="-600" y="-600" width="3120" height="2280" fill="#BFF4FF" opacity=".25"/>`;
    const pops = [[560, 300, 640, 220, '오늘의 유행: 파란색!', '#E3F4FF', 'star', -3], [1380, 260, 600, 200, '컵 식사 배달 중', '#FFE3EA', 'heart', 2], [980, 560, 760, 220, '다음 화면 자동 재생', '#FFF3C4', 'clock', 0], [400, 690, 480, 170, '♥ 9,999+', '#FFE3EA', '', -2], [1520, 680, 520, 180, '새 알림 12', '#E3F4FF', 'note', 3]];
    pops.forEach(([x, y, w, h, tx, c, ic, r], i) => { const k = gfIn(t, s0 + 0.1 + i * 0.12) * (1 - emE(t, tOff - 0.1 + i * 0.1, tOff + 0.05 + i * 0.1)), jit = 6 * Math.sin(t * 9 + i);
      g += wlPop(x + jit, y, w, h, k, tx, c, { icon: ic || undefined, rot: r, fs: 46 }); });
    g += `<path d="M-600 1080 L300 880 Q960 820 1620 880 L2520 1080 Z" fill="#A8DAF5" opacity=".0"/>`;
    ui += `<g data-qa="cover" opacity="${f1(gfOut(t, tOff - 0.2, 0.3))}">${wlChip(t, tCreep, 960, 120, '가장 소름 돋는 장면', { size: 46, bg: '#FFFFFF', icon: 'ghost' })}</g>`;
    ui += wlHud(t, { title: '외부 세계 인식', val: t > tOff + 0.4 ? '신호 끊김' : '0%', state: t > tOff + 0.4 ? '화면 꺼짐 · 진짜 세계가 보임' : '시선 고정됨 · 700년째', glitch: emE(t, tOff, tOff + 0.4) * (t < tOff + 0.5 ? 1 : 0) });
    return { g, over: ui, cam: [960, 540, 1] }; }
  // 넓은 샷: 존(제로) · 메리(우리 승객)가 나란히. 고개를 들면 흐릿하던 세상이 선명해진다
  const rev = emE(t, tNext - 0.2, tPool + 0.4), up = t > tUp - 0.1, wow = t > tFirst - 0.1;
  g = wlPoolSet(t, rev);
  const jx = 700, mx = 1220, ry = 880, rs = 0.95;
  const lookUp = up ? [0.2, -0.95] : [0.9, -0.05];
  const sitUp = lerp(-14, -2, emE(t, tUp - 0.15, tUp + 0.3));      // v2: '고개를 들었을 때' 몸을 일으켜 세운다
  g += wlRider(t, jx, ry, rs, { seed: 61, cup: 1, holo: t < tOff ? 1 : 0, look: lookUp, rot: sitUp, turn: up ? 0.2 : 0.55, ex: emEx(wow ? 'z반짝' : up ? 'z충격' : 'z멍'), col: '#D6F0FF' });
  g += wlRider(t, mx, ry, rs, { seed: 62, cup: 1, holo: 0, who: wlMary, rot: sitUp, look: up ? [-0.2, -0.95] : [0.9, -0.05], turn: up ? -0.2 : 0.55, ex: emEx(wow ? 'z반짝' : up ? 'z충격' : 'z멍'), col: '#FFD6E4' });
  if (t > tUp) ui += gfEmote(t, tUp, ...gfAbove(jx, ry - 40, 0.9, 30, -30), 'bang', { hold: 1.2 }) + gfEmote(t, tUp + 0.15, ...gfAbove(mx, ry - 40, 0.9, 30, -30), 'bang', { hold: 1.2 });
  ui += `<g opacity="${f1(gfOut(t, L13.t0 + 0.6, 0.3))}">${wlChip(t, tJohn, jx - 80, 360, '존', { size: 44, bg: '#FFFFFF' })}${wlChip(t, tMary, mx + 80, 360, '메리', { size: 44, bg: '#FFFFFF' })}</g>`;
  ui += `<g opacity="${f1(gfOut(t, L14.t0, 0.3))}">${wlChip(t, tPool, 1500, 600, '거대한 수영장', { size: 42, bg: '#E3F8FF' })}${wlChip(t, tWin, 420, 200, '별이 쏟아지는 창문', { size: 42, bg: '#FFF3C4', icon: 'star' })}${wlChip(t, tFirst, 960, 240, '평생 처음', { size: 50, bg: '#FFE3EA' })}</g>`;
  if (t > tStar) ui += gfTwinkle(t, 900, 200, 26, 1, '#FFF6D8') + gfTwinkle(t, 1500, 160, 22, 2, '#FFF6D8') + gfTwinkle(t, 300, 380, 20, 3, '#FFF6D8');
  // a14: 작은 화면 vs 진짜 세계
  if (t > L14.t0 - 0.2) { const k1 = gfIn(t, tSmall - 0.1), k2 = gfIn(t, tReal - 0.1);
    ui += `<rect x="-10" y="-10" width="1940" height="1100" fill="#F4FBFF" opacity="${f1(0.5 * clamp(k1, 0, 1))}"/>`;      // v2: 비교 카드에 눈이 가도록 뒤 풍경을 옅게
    ui += `<g transform="translate(560 330) scale(${f1(Math.min(1.04, k1))})"><rect x="-150" y="-110" width="300" height="220" rx="24" fill="#FFFFFF" ${wlK(7)}/><g transform="translate(0 -20) skewY(-6)"><rect x="-40" y="-50" width="80" height="100" rx="12" fill="#BFF4FF" stroke="#4BB4E6" stroke-width="6"/></g>${wlT(0, 84, '작은 화면', 34, '#2A2A3E')}</g>`;
    if (t > tStim) ui += wlChip(t, tStim, 900, 330, '즉각적인 자극', { size: 34, bg: '#FFE3EA', icon: 'spark' });
    if (t > tAddict) ui += `<g transform="translate(560 330)"><circle r="${f1(190 * Math.min(1, gfIn(t, tAddict)))}" fill="none" stroke="#E5487A" stroke-width="10" stroke-dasharray="30 18" transform="rotate(${f1(t * 60)})"/></g>`;
    ui += `<g transform="translate(1340 330) scale(${f1(Math.min(1.04, k2))})"><rect x="-300" y="-150" width="600" height="300" rx="30" fill="#FFF8E7" stroke="#E5A040" stroke-width="8"/>${wlT(0, -40, '진짜 세계', 60, '#B8501A', { serif: 1 })}${wlT(0, 40, '바로 옆에 있었다', 34, '#8A5A1E', { w: 700 })}</g>`;
    ui += `<g data-qa="cover" transform="translate(1600 600)">${gfStamp(t, tNever, '한 번도 안 봄', { size: 50, rot: -6 })}</g>`; }
  ui += wlHud(t, { title: '외부 세계 인식', val: rev > 0.5 ? '보임!' : '신호 끊김', state: rev > 0.5 ? '고개를 듦 · 진짜 세계' : '화면 꺼짐 · 진짜 세계가 보임' });
  return { g, over: ui, cam: [lerp(960, 960, 0), lerp(560, 520, rev), lerp(1.05, 0.95, rev)] }; };

/* a15~a16: 고통이 가둔 게 아니다(회색 쇠사슬 카드 ✕) → 안락함이 스스로 감옥에 — 말랑한 쿠션 창살, 문은 열려 있고 열쇠는 안쪽에 */
EM.wlprison = (t, lt, a) => { const s0 = emS0('wlprison'), L15 = emL1('a15'), L16 = emL1('a16');
  const tPain = wlA('a15', ['고통'], 0.15), tNot = wlA('a15', ['아니었', '게'], 0.85);
  const tPerf = wlA('a16', ['완벽'], 0.12), tNoth = wlA('a16', ['아무것도'], 0.3), tComf = wlA('a16', ['안락'], 0.5), tSelf = wlA('a16', ['스스로'], 0.66), tJail = wlA('a16', ['감옥'], 0.78);
  let g = wlLounge(t, { drift: false }), ui = '';
  const zx = 960, zy = 840;
  // a15: 회색 쇠사슬 카드
  const kc = gfIn(t, tPain - 0.1) * gfOut(t, L16.t0, 0.3);
  if (kc > 0.01) ui += `<g transform="translate(960 400) scale(${f1(Math.min(1.04, kc))})"><rect x="-260" y="-200" width="520" height="400" rx="30" fill="#E3E7EE" ${wlK(8)}/>${wlBars(0, 120, 360, 260, 1)}${wlT(0, 170, '고통 · 채찍 · 감옥', 40, '#3A4A5A')}</g>` + `<g data-qa="cover" transform="translate(960 400)" opacity="${f1(gfOut(t, L16.t0, 0.3))}">${gfStamp(t, tNot, '아님', { size: 90, rot: -10 })}</g>`;
  // a16: 쿠션 + 말랑한 창살(문은 열려 있다)
  const kb = emE(t, tSelf - 0.3, tJail + 0.4), ina = t > L16.t0 - 0.3;
  if (ina) { g += wlRider(t, zx, zy, 1.0, { seed: 71, cup: 1, holo: 1, ex: emEx(t > tComf ? 'z히죽' : 'z멍') });
    g += wlSoftBars(zx - 40, 900, 760, 600, kb);
    if (kb > 0.6) { const kd = clamp((kb - 0.6) * 2.5, 0, 1); g += `<g opacity="${f1(kd)}"><rect x="${zx + 340}" y="420" width="150" height="460" rx="18" fill="#FFF8E7" stroke="#141414" stroke-width="6" transform="rotate(18 ${zx + 340} 880)"/><circle cx="${zx + 450}" cy="660" r="12" fill="#F2C14A" ${wlK(4)}/></g><g transform="translate(${zx + 190} ${f1(470 + 6 * Math.sin(t * 2))})" opacity="${f1(kd)}"><path d="M0 -40 V0" stroke="#141414" stroke-width="4"/><circle cx="0" cy="10" r="16" fill="none" stroke="#F2C14A" stroke-width="9"/><path d="M0 26 V70 M0 50 H16 M0 64 H12" stroke="#F2C14A" stroke-width="9"/></g>`; } }
  ui += `<g opacity="${f1(clamp(gfIn(t, tNoth), 0, 1) * gfOut(t, tSelf, 0.3))}">${wlChip(t, tPerf, 600, 220, '너무 완벽', { size: 42, bg: '#FFFFFF' })}${wlChip(t, tNoth, 1320, 220, '할 일 0', { size: 42, bg: '#FFFFFF' })}</g>`;
  ui += wlChip(t, tComf, 520, 560, '안락함', { size: 46, bg: '#FFE3EA', icon: 'heart' }) + `<g data-qa="cover" transform="translate(960 220)">${gfStamp(t, tJail, '스스로 만든 감옥', { size: 66, rot: -5, col: '#E5487A' })}</g>`;
  if (kb > 0.8) ui += wlChip(t, tJail + 0.5, 1480, 420, '문은 열려 있다', { size: 34, bg: '#FFF8E7' });
  ui += wlHud(t, {});
  return { g, over: ui, cam: [960, 540, lerp(1, 1.06, emE(t, L16.t0, L16.t1))] }; };

/* ======================= 3막 · 전개 2: 아렌트 ======================= */
/* b1: 살아남는 것 vs 사는 것 — 저울 위의 카드 둘, 제로가 갸웃 */
EM.wlscale = (t, lt, a) => { const s0 = emS0('wlscale'), L = emL1('b1');
  const tSurv = wlA('b1', ['살아남'], 0.4), tLive = wlA('b1', ['사는'], 0.6), tDiff = wlA('b1', ['다를', '뭐가'], 0.85);
  let g = wlBg('url(#wlLilac)') + gfClouds(t, 130, 3, 9, 6, 0.8) + gfHill(760, 60, 1000, '#CFE8D2', 200) + `<rect x="-600" y="880" width="3120" height="900" fill="#BFE0C4"/><path d="M-600 880 H2520" stroke="#141414" stroke-width="6"/>`, ui = '';
  const tilt = 6 * Math.sin(t * 1.3) * emE(t, tDiff - 0.3, tDiff + 0.3) + (t < tDiff - 0.3 ? 0 : 0);
  const cx = 1080, cy = 300;
  g += `<path d="M${cx} ${cy} V860 M${cx - 120} 870 H${cx + 120}" stroke="#141414" stroke-width="16" stroke-linecap="round"/><path d="M${cx} ${cy} V860" stroke="#C89A6A" stroke-width="8"/><circle cx="${cx}" cy="${cy}" r="22" fill="#F2C14A" ${wlK(5)}/>`;
  const bx = 360, rad = tilt * Math.PI / 180, lx = cx - bx * Math.cos(rad), lyy = cy - bx * Math.sin(rad), rx = cx + bx * Math.cos(rad), ryy = cy + bx * Math.sin(rad);
  g += `<path d="M${f1(lx)} ${f1(lyy)} L${f1(rx)} ${f1(ryy)}" stroke="#141414" stroke-width="16" stroke-linecap="round"/><path d="M${f1(lx)} ${f1(lyy)} L${f1(rx)} ${f1(ryy)}" stroke="#C89A6A" stroke-width="8" stroke-linecap="round"/>`;
  [[lx, lyy, tSurv, '살아남는 것', 'Survive', '#E3EEF8', '#3A5A78'], [rx, ryy, tLive, '사는 것', 'Live', '#FFF3D6', '#B86A1A']].forEach(([x, y, tk, ko, en, bg, c]) => { const k = gfIn(t, tk - 0.1);
    g += `<path d="M${f1(x)} ${f1(y)} L${f1(x - 120)} ${f1(y + 200)} M${f1(x)} ${f1(y)} L${f1(x + 120)} ${f1(y + 200)}" stroke="#141414" stroke-width="5"/><path d="M${f1(x - 150)} ${f1(y + 200)} Q${f1(x)} ${f1(y + 260)} ${f1(x + 150)} ${f1(y + 200)} Z" fill="#F2C14A" ${wlK(6)}/>`;
    if (k > 0.01) g += `<g transform="translate(${f1(x)} ${f1(y + 120)}) scale(${f1(Math.min(1.04, k) * 0.86)})"><rect x="-150" y="-90" width="300" height="180" rx="22" fill="${bg}" ${wlK(7)}/>${wlT(0, -6, ko, 46, c, { serif: 1 })}${wlT(0, 56, en, 36, c, { serif: 1 })}</g>`; });
  g += gfActor(emZ, { t, seed: 3, x: 330, y: 880, s: 0.85, turn: 0.5, look: [0.8, -0.3], ex: emEx(t > tDiff ? 'z의심' : 'z기본'), pose: A2.pose({ hR: [300, 300] }) });
  ui += wlStage(t, s0 + 0.25, 3, '아렌트 — 생존과 삶', '#7A6AD8') + gfEmote(t, tDiff, ...gfAbove(330, 880, 0.85, 90, -40), 'q', { hold: 2 });
  return { g, over: ui, cam: [960, 540, lerp(1, 1.05, emE(t, L.t0, L.t1))] }; };      // v2: 천천히 다가가는 카메라

/* b2~b3: 한나 아렌트 『인간의 조건』(1958) — 활동의 세 단: 노동 · 작업 · 행위. 가장 낮은 단 = 노동하는 동물 */
EM.wlarendt = (t, lt, a) => { const s0 = emS0('wlarendt'), L2 = emL1('b2'), L3 = emL1('b3');
  const tAre = wlA('b2', ['아렌트', '한나'], 0.25), tBook = wlA('b2', ['대표작', '조건', '인간의'], 0.35), tAct = wlA('b2', ['활동'], 0.7), tSplit = wlA('b2', ['구분'], 0.88);
  const tLow = wlA('b3', ['낮은', '가장'], 0.3), tAnim = wlA('b3', ['노동하는', '동물'], 0.65), tLife = wlA('b3', ['삶'], 0.9);
  let g = wlBg('url(#wlLilac)') + gfClouds(t, 120, 3, 12, 6, 0.8) + `<rect x="-600" y="880" width="3120" height="900" fill="#E8DCC8"/><path d="M-600 880 H2520" stroke="#141414" stroke-width="6"/>`, ui = '';
  g += wlCardS(330, 420, 0.82, wlPhilCard(t, 0, 0, gfIn(t, Math.min(tAre - 0.15, s0 + 0.35)), { role: '정치철학자', name: '한나 아렌트', years: '1906 ~ 1975', seed: 22, ex: 'z결심', look: [0.4, 0], opt: { headFx: WL_ARE, suit: false, vest: '#4A4F5A', tie: undefined }, rot: -2 }));
  const kBk = gfIn(t, tBook - 0.1); if (kBk > 0.01) g += `<g opacity="${f1(clamp(kBk, 0, 1))}">${wlPed(660, 842)}</g>`;
  g += wlBook(660, 700, 0.72, '#6A8AD8', '인간의 조건', kBk, { fs: 36, sub: '1958', rot: 0 });
  // 세 단(왼쪽 아래가 가장 낮다)
  const steps = [['노동', '#F6C8A0', 0], ['작업', '#B4D8F2', 1], ['행위', '#BFE4BF', 2]];
  steps.forEach(([lab, c, i]) => { const k = gfIn(t, tAct + 0.15 + i * 0.25), x = 900 + i * 300, top = 880 - 150 - i * 150, hot = i === 0 ? emE(t, tLow - 0.1, tLow + 0.3) : 0;
    if (k > 0.01) g += `<g transform="translate(${x} 880) scale(1 ${f1(Math.min(1.04, k))}) translate(${-x} -880)"><rect x="${x}" y="${top}" width="300" height="${880 - top}" fill="${c}" ${wlK(7)}/>${hot > 0.01 ? `<rect x="${x}" y="${top}" width="300" height="${880 - top}" fill="#FFE14A" opacity="${f1(0.45 * hot)}"/>` : ''}${wlT(x + 150, top + 70, lab, 52, '#2A2A3E')}</g>`; });
  // 가장 낮은 단에 앉아 컵만 무는 작은 제로
  if (t > tAnim - 0.2) g += `<g opacity="${f1(clamp(gfIn(t, tAnim - 0.2), 0, 1))}">${wlRider(t, 1050, 700, 0.45, { seed: 81, cup: 1, holo: 1, col: '#FFD6E4' })}</g>`;
  ui += `<g opacity="${f1(gfOut(t, tAct, 0.3))}">${wlChip(t, s0 + 0.8, 1000, 260, '20세기 정치철학자', { size: 42, bg: '#FFFFFF' })}</g>` + wlChip(t, tSplit, 1350, 220, '인간의 활동 · 세 갈래', { size: 40, bg: '#FFFFFF' });
  ui += wlChip(t, tAnim, 1050, 300, '노동하는 동물 · Animal Laborans', { size: 34, bg: '#FFF0C8' });
  return { g, over: ui, cam: [960, 540, lerp(1, 1.04, emE(t, L2.t0, L3.t1))] }; };      // v2: 천천히 다가가는 카메라

/* b4~b5: 숨 · 먹기 · 소비만 도는 고리 → 생존할 뿐, 사는 것은 아니다 */
EM.wlloop = (t, lt, a) => { const s0 = emS0('wlloop'), L4 = emL1('b4'), L5 = emL1('b5');
  const tBr = wlA('b4', ['숨'], 0.1), tEat = wlA('b4', ['먹고'], 0.25), tCon = wlA('b4', ['소비'], 0.4), tBio = wlA('b4', ['생물학', '목숨'], 0.7);
  const tAre = wlA('b5', ['아렌트'], 0.05), tSurv = wlA('b5', ['생존'], 0.45), tLive = wlA('b5', ['사는'], 0.72), tNot = wlA('b5', ['아니다', '아니'], 0.85);
  let g = wlBg('url(#wlMint)') + gfClouds(t, 120, 3, 13, 6, 0.8) + `<rect x="-600" y="880" width="3120" height="900" fill="#CFE8D2"/><path d="M-600 880 H2520" stroke="#141414" stroke-width="6"/>`, ui = '';
  const cx = lerp(960, 760, emE(t, L5.t0 - 0.3, L5.t0 + 0.4)), cy = 560, R = 330, kR = gfIn(t, tBr - 0.3);      // v2: b4는 가운데, b5에서 카드 자리를 비켜 왼쪽으로
  if (kR > 0.01) g += `<g opacity="${f1(clamp(kR, 0, 1))}"><ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="${R * 0.62}" fill="none" stroke="#7FC8A8" stroke-width="22"/><ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="${R * 0.62}" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-dasharray="24 30" stroke-dashoffset="${f1(-t * 120)}"/></g>`;
  g += wlRider(t, cx, cy + 260, 0.9, { seed: 91, cup: 1, holo: 1, col: '#D6F0FF', ex: emEx('z멍') });
  [[tBr, '숨', 'spark'], [tEat, '먹기', 'heart'], [tCon, '소비', 'star']].forEach(([tk, lab, ic], i) => { const k = gfIn(t, tk - 0.1); if (k <= 0.01) return; const ang = t * 0.9 + i * 2.094, x = cx + R * Math.cos(ang), y = cy + R * 0.62 * Math.sin(ang);
    g += `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(Math.min(1.04, k))})"><circle r="70" fill="#FFFFFF" ${wlK(6)}/><g transform="translate(0 -12)">${gfIcon(i === 1 ? 'heart' : i === 2 ? 'star' : 'spark', 1.1, t)}</g>${wlT(0, 44, lab, 30, '#2A2A3E')}</g>`; });
  ui += `<g opacity="${f1(gfOut(t, L5.t0 + 0.4, 0.3))}">${wlChip(t, tBio, cx, 160, '생물학적 목숨만 유지', { size: 42, bg: '#FFFFFF' })}</g>`;
  // b5: 아렌트 카드(작게) + 생존 ✓ / 삶 ✕
  g += wlCardS(1650, 330, 0.55, wlPhilCard(t, 0, 0, gfIn(t, tAre - 0.1), { role: '철학자', name: '한나 아렌트', years: '1906 ~ 1975', seed: 22, ex: 'z결심', look: [-0.4, 0], opt: { headFx: WL_ARE, suit: false, vest: '#4A4F5A', tie: undefined } }));
  const k1 = gfIn(t, tSurv - 0.1), k2 = gfIn(t, tLive - 0.1);
  if (k1 > 0.01) ui += `<g transform="translate(1300 700) scale(${f1(Math.min(1.04, k1))})"><rect x="-150" y="-80" width="300" height="160" rx="22" fill="#E3EEF8" ${wlK(7)}/>${wlT(-20, 18, '생존', 56, '#3A5A78', { serif: 1 })}<path d="M70 -6 L92 18 L130 -30" stroke="#3DD68C" stroke-width="14" fill="none" stroke-linecap="round"/></g>`;
  if (k2 > 0.01) ui += `<g transform="translate(1640 700) scale(${f1(Math.min(1.04, k2))})"><rect x="-150" y="-80" width="300" height="160" rx="22" fill="#FFF3D6" ${wlK(7)}/>${wlT(0, 18, '삶', 64, '#B86A1A', { serif: 1 })}</g>` + (t > tNot ? `<g data-qa="cover" transform="translate(1640 700) scale(${f1(Math.min(1.1, gfIn(t, tNot)))})"><path d="M-62 -44 L62 44 M62 -44 L-62 44" stroke="#E5484D" stroke-width="16" stroke-linecap="round" opacity=".85"/></g>` : '');      // v2: '아님' 도장 대신 빨간 ✕(생존 ✓ / 삶 ✕)
  return { g, over: ui, cam: [960, 540, lerp(1, 1.05, emE(t, L4.t0, L5.t1))] }; };      // v2: 천천히 다가가는 카메라

/* b6~b10 공통: 선장실 세트(창 + 계기판) */
function wlBridgeSet(t) { let g = wlBg('url(#wlWall)');
  g += `<rect x="120" y="90" width="1680" height="470" rx="40" fill="url(#wlSpace)" ${wlK(10)}/>` + wlStars(t, 46, 7, 150, 110, 1620, 430) + `<circle cx="1500" cy="300" r="70" fill="#C9A27A" ${wlK(6)}/><path d="M120 320 H1800" stroke="#DCEBFA" stroke-width="10"/>`;
  g += `<rect x="-600" y="700" width="3120" height="1080" fill="#EAF4FF"/><path d="M-600 700 H2520" stroke="#141414" stroke-width="6"/><rect x="300" y="600" width="1320" height="100" rx="20" fill="#F7FAFC" ${wlK(7)}/>` + Array.from({ length: 10 }, (_, i) => `<circle cx="${380 + i * 120}" cy="650" r="14" fill="${['#7FE0FF', '#FFB8D6', '#3DD68C'][i % 3]}" ${wlK(4)}/>`).join('');
  return g; }
// 빨간 시스템 창(우리 글자)
const wlSys = (x, y, k, lines, o = {}) => k <= 0.01 ? '' : `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(Math.min(1.04, k))})"><rect x="-330" y="${-50 - lines.length * 30}" width="660" height="${100 + lines.length * 60}" rx="22" fill="#FFF0F1" stroke="#E5484D" stroke-width="8"/><rect x="-330" y="${-50 - lines.length * 30}" width="660" height="56" rx="22" fill="#E5484D"/>${wlT(0, -12 - lines.length * 30, o.title || '자동항법 시스템', 30, '#FFFFFF', { w: 800 })}` + lines.map((l, i) => wlT(0, 50 - lines.length * 30 + i * 60 + 20, l, 38, '#8A1E24')).join('') + `</g>`;

/* b6~b8: 오토는 악당이 아니다 — 명령을 완벽하게 수행하는 시스템(우리 기둥 + 우리 글자 '[지령: 생존 최우선 · 지구 귀환 금지]') */
EM.wlauto = (t, lt, a) => { const s0 = emS0('wlauto'), L6 = emL1('b6'), L7 = emL1('b7'), L8 = emL1('b8');
  const tCtrl = wlA('b6', ['통제'], 0.3), tAuto = wlA('b6', ['오토'], 0.7);
  const tVill = wlA('b7', ['악당'], 0.4), tNot = wlA('b7', ['아닙', '아니'], 0.8);
  const tSafe = wlA('b8', ['안전'], 0.25), tSurv = wlA('b8', ['생존'], 0.4), tOrd = wlA('b8', ['명령'], 0.55), tPerf = wlA('b8', ['완벽'], 0.7), tSys = wlA('b8', ['시스템'], 0.9);
  let g = wlBridgeSet(t), ui = '';
  g += wlAuto(t, 1180, 900, 1.35, { hot: emE(t, tAuto - 0.2, tAuto + 0.3) * 0.5 + (t > tOrd ? 0.4 : 0) });
  ui += wlChip(t, tCtrl, 560, 240, '액시엄을 통제하는 AI', { size: 40, bg: '#FFFFFF' });
  ui += `<g opacity="${f1(gfOut(t, L8.t0 + 0.2, 0.3))}">${wlChip(t, tVill, 600, 420, '악당?', { size: 52, bg: '#E3E7EE' })}<g data-qa="cover" transform="translate(600 520)">${gfStamp(t, tNot, '아님', { size: 64, rot: -8 })}</g></g>`;
  ui += wlSys(560, 470, gfIn(t, tOrd - 0.2), ['지령: 생존 최우선', '지구 귀환 금지'], { title: '자동항법 지령' });
  const chk = [['안전', tSafe, 1], ['생존', tSurv, 1], ['지구 귀환', tPerf, 0]];
  chk.forEach(([lab, tk, ok], i) => { const k = gfIn(t, tk); if (k <= 0.01) return; ui += `<g transform="translate(1560 ${300 + i * 110}) scale(${f1(Math.min(1.04, k))})"><rect x="-150" y="-44" width="300" height="88" rx="20" fill="#FFFFFF" ${wlK(6)}/>${wlT(-30, 14, lab, 36, '#2A2A3E')}${ok ? `<path d="M90 -4 L108 16 L136 -22" stroke="#3DD68C" stroke-width="12" fill="none" stroke-linecap="round"/>` : `<path d="M94 -20 L130 16 M130 -20 L94 16" stroke="#E5484D" stroke-width="12" stroke-linecap="round"/>`}</g>`; });
  if (t > tSys) ui += wlChip(t, tSys, 1560, 660, '완벽하게 수행', { size: 34, bg: '#FFF0F1' });
  ui += wlHud(t, {});
  return { g, over: ui, cam: [lerp(960, 1000, emE(t, L6.t0, L6.t1)), 540, lerp(1, 1.06, emE(t, L6.t0, L6.t1))] }; };

/* b9~b10: 오토의 계산기 — 지구 귀환 = 미친 짓. 먼지 · 땀 · 다칠 수도 → 거부 */
EM.wlcalc = (t, lt, a) => { const s0 = emS0('wlcalc'), L9 = emL1('b9'), L10 = emL1('b10');
  const tCalc = wlA('b9', ['계산기', '계산'], 0.25), tBack = wlA('b9', ['돌아가'], 0.55), tMad = wlA('b9', ['미친'], 0.82);
  const tDust = wlA('b10', ['먼지'], 0.2), tSweat = wlA('b10', ['땀'], 0.45), tHurt = wlA('b10', ['다칠'], 0.72);
  let g = wlBridgeSet(t), ui = '';
  g += wlAuto(t, 1540, 900, 1.2, { hot: 0.5 + 0.3 * Math.sin(t * 4) });
  const kp = gfIn(t, tCalc - 0.2);
  if (kp > 0.01) { ui += `<g transform="translate(760 450) scale(${f1(Math.min(1.04, kp))})"><rect x="-460" y="-300" width="920" height="600" rx="34" fill="#F7FAFC" stroke="#E5484D" stroke-width="9"/><rect x="-460" y="-300" width="920" height="80" rx="34" fill="#E5484D"/>${wlT(0, -246, '오토의 계산기', 40, '#FFFFFF', { w: 800 })}` +
      wlT(-400, -140, '지구 귀환', 50, '#2A2A3E', { a: 'start' }) + (t > tBack ? wlT(400, -140, '= ?', 50, '#E5484D', { a: 'end' }) : '');
    [[tDust, '먼지', 'cloud'], [tSweat, '땀', 'sweat'], [tHurt, '부상 위험', 'bandage']].forEach(([tk, lab], i) => { const k = gfIn(t, tk - 0.05); if (k <= 0.01) return;
      ui += `<g transform="translate(-400 ${-40 + i * 90}) scale(${f1(Math.min(1.04, k))})">${wlT(0, 14, '+ ' + lab, 42, '#8A1E24', { a: 'start' })}</g><g transform="translate(330 ${-50 + i * 90}) scale(${f1(Math.min(1.04, k))})"><rect x="-70" y="-30" width="140" height="56" rx="14" fill="#FFE3E6" ${wlK(4)}/>${wlT(0, 12, '위험', 30, '#E5484D')}</g>`; });
    ui += `</g>`; }
  ui += `<g data-qa="cover" transform="translate(760 690)">${gfStamp(t, tMad, '미친 짓', { size: 72, rot: -6 })}</g>`;
  if (t > tHurt + 0.5) ui += `<g data-qa="cover" transform="translate(1180 260)">${gfStamp(t, tHurt + 0.6, '거부', { size: 60, rot: 8 })}</g>`;
  ui += wlHud(t, {});
  return { g, over: ui, cam: [960, 540, lerp(1, 1.05, emE(t, L9.t0, L10.t1))] }; };      // v2: 천천히 다가가는 카메라

/* b11~b12: 활동적 삶(Vita Activa) — 마찰 속에서만 시작된다. 세 장면 카드: 내 손으로 만들기 · 낯선 사람과 부딪힘 · 내 발로 서서 고르기 */
EM.wlvita = (t, lt, a) => { const s0 = emS0('wlvita'), L11 = emL1('b11'), L12 = emL1('b12');
  const tHuman = wlA('b11', ['인간다운'], 0.2), tVita = wlA('b11', ['활동적'], 0.35), tUn = wlA('b11', ['불편'], 0.55), tUnp = wlA('b11', ['예측'], 0.65), tFric = wlA('b11', ['마찰'], 0.8);
  const tMake = wlA('b12', ['만들고', '만들'], 0.2), tBump = wlA('b12', ['부딪히고', '부딪'], 0.48), tFeet = wlA('b12', ['두 발', '발로'], 0.65), tChoose = wlA('b12', ['선택'], 0.9);
  let g = wlBg('url(#wlCream)') + gfSun(1700, 170, 56, t) + gfClouds(t, 130, 3, 14, 6, 0.8) + gfHill(760, 70, 900, '#BFE4A8', 100) + `<rect x="-600" y="880" width="3120" height="900" fill="#A8D88C"/><path d="M-600 880 H2520" stroke="#141414" stroke-width="6"/>`, ui = '';
  const inB12 = t > L12.t0 - 0.2;
  if (!inB12) {
    g += wlCardS(380, 430, 0.78, wlPhilCard(t, 0, 0, clamp(gfIn(t, s0 + 0.15), 0, 1.04), { role: '철학자', name: '한나 아렌트', years: '1906 ~ 1975', seed: 22, ex: 'z빵긋', look: [0.4, 0], opt: { headFx: WL_ARE, suit: false, vest: '#4A4F5A', tie: undefined }, rot: -2 }));
    // 마찰: 거친 돌 둘이 맞부딪쳐 불꽃
    const kf = emE(t, L11.t0 + 0.2, tFric), dx = 220 * (1 - kf) + 6 * Math.sin(t * 30) * kf;      // v2: 두 돌이 줄 내내 천천히 다가와 '마찰'에서 부딪친다
    g += `<g transform="translate(${f1(1180 - dx)} 700)"><path d="M-160 0 L-120 -90 L-20 -110 L10 -40 L-30 40 L-130 50 Z" fill="#C8B49A" ${wlK(7)}/></g><g transform="translate(${f1(1300 + dx)} 700)"><path d="M160 0 L120 -90 L20 -110 L-10 -40 L30 40 L130 50 Z" fill="#B8A48A" ${wlK(7)}/></g>`;
    if (t > tFric) g += gfStarBurst(t, tFric, 1240, 660, { n: 10, d: 0.5 }) + gfTwinkle(t, 1240, 600, 30, 4, '#FFD24A');
    ui += `<g opacity="${f1(gfOut(t, tVita - 0.1, 0.3))}">${wlChip(t, tHuman, 1240, 230, '진짜 인간다운 삶', { size: 46, bg: '#FFFFFF', icon: 'heart' })}</g>` + wlChip(t, tVita, 1240, 230, '활동적 삶 · Vita Activa', { size: 46, bg: '#FFF3C4', icon: 'sun' });
    ui += wlChip(t, tUn, 1000, 360, '불편하고', { size: 38, bg: '#FFFFFF' }) + wlChip(t, tUnp, 1480, 360, '예측 불가능한', { size: 38, bg: '#FFFFFF' }) + wlChip(t, tFric + 0.1, 1240, 470, '마찰 속에서', { size: 42, bg: '#FFE3C8' });
  } else {
    const card = (x, k, title, inner) => k <= 0.01 ? '' : `<g transform="translate(${x} 470) scale(${f1(Math.min(1.04, k))})"><rect x="-290" y="-330" width="580" height="620" rx="34" fill="#FFFDF6" ${wlK(8)}/><rect x="-262" y="-302" width="524" height="420" rx="20" fill="#DFF2FF"/><rect x="-262" y="38" width="524" height="80" fill="#A8D88C"/><path d="M-262 118 H262" stroke="#141414" stroke-width="5"/>${inner}${wlT(0, 220, title, 40, '#2A2A3E')}</g>`;
    const k1 = gfIn(t, Math.min(tMake - 0.3, L12.t0 + 0.05)), k2 = gfIn(t, tBump - 0.3), k3 = gfIn(t, tFeet - 0.3);
    // 1: 망치와 작은 나무 상자를 든 제로(손가락 누름 없음)
    const hit = Math.max(0, Math.sin(t * 6));      // 0 = 지붕에 닿음, 1 = 들어 올림
    ui += card(340, k1, '내 손으로 만들기', `${gfActor(emZ, { t, seed: 3, x: -60, y: 118, s: 0.5, turn: 0.5, look: [0.8, 0.5], ex: emEx('z결심'), pose: A2.pose({ hR: [330, 360], hL: [250, 400] }) })}<g transform="translate(110 70)"><rect x="-60" y="-50" width="120" height="70" fill="#D8A36A" ${wlK(5)}/><path d="M-70 -50 L0 -100 L70 -50 Z" fill="#B87A4A" ${wlK(5)}/><circle cx="0" cy="-16" r="14" fill="#6A4A2A"/></g><g transform="translate(5 18) rotate(${f1(70 - 50 * hit)})"><rect x="-6" y="-70" width="12" height="74" fill="#B88A5A" ${wlK(3)}/><rect x="-26" y="-88" width="52" height="22" rx="4" fill="#8A929E" ${wlK(4)}/></g>`);
    // 2: 낯선 사람과 어깨를 부딪힘(앗!)
    const bump = emE(t, tBump - 0.1, tBump + 0.15), back = emE(t, tBump + 0.15, tBump + 0.5);
    ui += card(960, k2, '낯선 사람과 부딪힘', `${gfActor(emZ, { t, seed: 4, x: -150 + 90 * bump - 30 * back, y: 118, s: 0.5, turn: 0.6, look: [0.9, 0], ex: emEx(t > tBump ? 'z당황' : 'z기본'), pose: A2.pose({}) })}${gfActor(wlMary, { t, seed: 5, x: 150 - 90 * bump + 30 * back, y: 118, s: 0.5, turn: -0.6, look: [-0.9, 0], ex: emEx(t > tBump ? 'z당황' : 'z기본'), pose: A2.pose({}) })}${t > tBump ? gfStarBurst(t, tBump, 0, -110, { n: 7, d: 0.35 }) + wlT(0, -230, '앗!', 52, '#E5487A') : ''}`);
    // 3: 내 두 발로 서서 갈림길에서 고르기
    const pick = t > tChoose - 0.1;
    ui += card(1580, k3, '내 발로 서서 고르기', `<path d="M60 118 V-120" stroke="#8A623C" stroke-width="16"/><g transform="translate(60 -150)"><path d="M0 -26 H150 L180 0 L150 26 H0 Z" fill="${pick ? '#FFE14A' : '#F2E2C0'}" ${wlK(5)}/><path d="M0 34 H-150 L-180 60 L-150 86 H0 Z" fill="#F2E2C0" ${wlK(5)}/></g>${gfActor(emZ, { t, seed: 6, x: -90, y: 118, s: 0.5, turn: pick ? 0.7 : 0.1, look: pick ? [0.9, -0.5] : [0, -0.5], ex: emEx(pick ? 'z결심' : 'z의심'), pose: A2.pose(pick ? { hR: [380, 250] } : {}) })}${pick ? gfStarBurst(t, tChoose, 140, -150, { n: 6, d: 0.35 }) : ''}`);
  }
  return { g, over: ui, cam: [960, 540, lerp(1, 1.04, emE(t, L11.t0, L12.t1))] }; };      // v2: 천천히 다가가는 카메라

/* b13~b14: 화면이 꺼진 뒤 — 존 · 메리가 쿠션 밖으로 손을 뻗어 손끝이 스친다. 작은 정전기(푸른 불꽃), 별빛이 번지고 HUD가 '생존 → 삶'으로 */
EM.wltouch = (t, lt, a) => { const s0 = emS0('wltouch'), L13 = emL1('b13'), L14 = emL1('b14');
  const tOff = wlA('b13', ['꺼진'], 0.1), tReach = wlA('b13', ['뻗어', '손을'], 0.45), tTouch = wlA('b13', ['스쳤을', '스쳤', '손끝'], 0.72), tSpark = wlA('b13', ['정전기'], 0.92);
  const tAwk = wlA('b14', ['서툴고', '어색'], 0.2), tReal = wlA('b14', ['진짜'], 0.6), tFirst = wlA('b14', ['첫 순간', '순간'], 0.9);
  let g = wlLounge(t, { drift: false }), ui = '';
  const glow = emE(t, tTouch, tTouch + 1.4);
  if (glow > 0.01) g += `<circle cx="960" cy="520" r="${f1(200 + 900 * glow)}" fill="url(#wlWarm)" opacity="${f1(0.55 * glow)}"/>` + Array.from({ length: 14 }, (_, i) => gfTwinkle(t, 120 + (i * 137) % 1700, 140 + (i * 89) % 400, 16 + (i % 3) * 6, i, '#FFE9A8')).join('');
  const reach = emE(t, tReach - 0.4, tTouch);
  const jx = 770, mx = 1150, ry = 880, lean = lerp(-6, 16, reach);
  g += wlRider(t, jx, ry, 1.0, { seed: 61, holo: 0, cup: 0, col: '#D6F0FF', turn: 0.7, look: [0.9, 0], ex: emEx(t > tAwk ? 'z민망' : t > tTouch ? 'z반짝' : 'z멍'), pose: { hR: [lerp(300, 470, reach), lerp(330, 300, reach)] }, rot: lean });
  g += `<g transform="translate(${2 * mx} 0) scale(-1 1)">${wlRider(t, mx, ry, 1.0, { seed: 62, holo: 0, cup: 0, who: wlMary, col: '#FFD6E4', turn: 0.7, look: [0.9, 0], ex: emEx(t > tAwk ? 'z민망' : t > tTouch ? 'z반짝' : 'z멍'), pose: { hR: [lerp(300, 470, reach), lerp(330, 300, reach)] }, rot: lean })}</g>`;
  if (t > tTouch - 0.05) g += gfStarBurst(t, tTouch, 960, 640, { n: 9, d: 0.45 }) + `<path d="M930 640 l14 -22 l8 16 l16 -26" stroke="#7FE0FF" stroke-width="7" fill="none" stroke-linecap="round" opacity="${f1(gfOut(t, tTouch + 0.5, 0.3))}"/>`;
  ui += `<g opacity="${f1(gfOut(t, L14.t0, 0.3))}">${wlChip(t, tOff, 960, 200, '화면이 꺼진 뒤', { size: 40, bg: '#FFFFFF' })}${wlChip(t, tSpark, 960, 340, '작은 정전기', { size: 42, bg: '#E3F8FF', icon: 'spark' })}</g>`;
  ui += wlChip(t, tAwk, 600, 300, '서툴고 어색한 감각', { size: 38, bg: '#FFFFFF' }) + wlChip(t, tFirst, 1320, 300, '진짜 삶 · 첫 순간', { size: 44, bg: '#FFF3C4', icon: 'heart' });
  const sw = t > tTouch + 0.6;
  ui += wlHud(t, { title: '모드', val: sw ? '삶' : '생존', state: sw ? '모드 전환: 생존 → 삶' : '완벽한 안락함 · 자동 주행 중', warm: sw ? 1 : 0 }) + wlHudFlash(t, tTouch + 0.6, '#E5A040');
  const z = emE(t, L14.t0 - 0.2, L14.t1);
  return { g, over: ui, cam: [960, lerp(540, 560, z), lerp(1, 1.18, z)] }; };
