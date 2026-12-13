/* 파이트 클럽 편 — 훅 장면(접두사 fc). 센 편(sn) · 드릴 편(dz) · 앞선 편(em · ro)의 헬퍼를 같이 쓴다.
   영화 인물의 모습 · 상징 소품 · 장면 구도는 그리지 않는다. 우리 캐릭터: 회사원 제로(셔츠 · 넥타이 · 다크서클),
   그림자(칼 융의 개념 그대로 '까만 제로': 보랏빛 테두리, 빛나는 눈, 웃는 입). 실존 브랜드의 상품명 · 로고 없음(지어낸 이름). */
const fcDefs = () => `<linearGradient id="fcNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D0F22"/><stop offset="1" stop-color="#2A2244"/></linearGradient>` +
  `<linearGradient id="fcOffice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EEF4E2"/><stop offset="1" stop-color="#CCD9BE"/></linearGradient>` +
  `<linearGradient id="fcBath" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6F98B8"/><stop offset="1" stop-color="#8DB2CC"/></linearGradient>` +
  `<linearGradient id="fcAsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6B27E"/><stop offset=".55" stop-color="#E88A86"/><stop offset="1" stop-color="#9A7A98"/></linearGradient>` +
  `<radialGradient id="fcBulb" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFD98A" stop-opacity=".85"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>` +
  `<radialGradient id="fcFire" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6C8"/><stop offset=".3" stop-color="#FFB03A"/><stop offset=".65" stop-color="#E5482D" stop-opacity=".85"/><stop offset="1" stop-color="#5A1A10" stop-opacity="0"/></radialGradient>` +
  `<radialGradient id="fcGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9C7CFF" stop-opacity=".6"/><stop offset="1" stop-color="#9C7CFF" stop-opacity="0"/></radialGradient>` +
  `<radialGradient id="fcVig" cx=".5" cy=".5" r=".7"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>` +
  `<filter id="fcShF" x="-40%" y="-30%" width="180%" height="160%"><feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 .08  0 0 0 0 .07  0 0 0 0 .12  0 0 0 1 0" result="b"/><feMorphology in="SourceAlpha" operator="dilate" radius="5" result="d"/><feGaussianBlur in="d" stdDeviation="7" result="gb"/><feFlood flood-color="#A68CFF" flood-opacity=".95"/><feComposite in2="gb" operator="in" result="gl"/><feMerge><feMergeNode in="gl"/><feMergeNode in="b"/></feMerge></filter>`;
// 밝은 집 세트(따뜻한 저녁): 벽 · 걸레받이 · 마루 + 스탠드 · 액자 · 화분
const fcHome = (t, o = {}) => gfRoom({ wall: '#F3DDBC', wall2: '#E8CDA4', floor: '#C8966A', base: '#FFF1D8', fy: 880, dots: false }) +
  (o.win ? gfWindow(o.win[0], o.win[1], o.win[2], o.win[3], t, { sky: 'gfDusk' }) : '') + (o.poster ? `<rect x="${o.poster[0] - 110}" y="${o.poster[1] - 140}" width="220" height="280" rx="8" fill="#FFF6E6" ${snK(7)}/><rect x="${o.poster[0] - 86}" y="${o.poster[1] - 116}" width="172" height="232" fill="#8FB8C8"/><circle cx="${o.poster[0] - 20}" cy="${o.poster[1] - 30}" r="44" fill="#F2C14A"/><path d="M${o.poster[0] - 86} ${o.poster[1] + 116} L${o.poster[0] - 20} ${o.poster[1] + 20} L${o.poster[0] + 30} ${o.poster[1] + 70} L${o.poster[0] + 86} ${o.poster[1] + 10} V${o.poster[1] + 116} Z" fill="#5FA07A"/>` : '') +
  (o.lamp ? fcLampOn(o.lamp, 880, t) : '') + (o.plant ? gfPlant(o.plant, 880, 0.8, t) : '');
const fcLampOn = (x, y, t) => `<circle cx="${x}" cy="${y - 330}" r="240" fill="url(#fcBulb)" opacity="${f1(0.55 + 0.05 * Math.sin(t * 3))}"/>` + fcLamp(x, y, 1);
const fcBg = fill => `<rect x="-400" y="-300" width="2720" height="1680" fill="${fill}"/>`;
// 회사원 제로: 흰 셔츠 + 넥타이 + 다크서클(머리에 붙는 것은 headFx로)
const FC_BAGS = `<path d="M148 211 Q165 225 182 211" stroke="#8C7FB0" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/><path d="M218 211 Q235 225 252 211" stroke="#8C7FB0" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>`;
const fcOff = emC({ vest: '#F4F4F8', vshade: 'rgba(60,70,120,0.15)', collar: true, tie: '#5B6B8C', tee: false });
const fcZ = o => fcOff(Object.assign({ headFx: FC_BAGS }, o));
// 철학자(고인 → 이름표를 단 스틱맨)
const FC_GLS = `<circle cx="165" cy="190" r="27" fill="none" stroke="#141414" stroke-width="6"/><circle cx="235" cy="190" r="27" fill="none" stroke="#141414" stroke-width="6"/><path d="M192 190 H208" stroke="#141414" stroke-width="6"/>`;
const FC_BAUD = FC_GLS + `<path d="M90 150 Q96 66 200 56 Q304 66 310 150 Q292 104 252 96 Q200 86 148 96 Q108 104 90 150 Z" fill="#B9B9BE" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>`;
const FC_JUNG = FC_GLS + `<path d="M172 224 Q200 208 228 224 Q200 236 172 224 Z" fill="#ECE8DE" stroke="#141414" stroke-width="5" stroke-linejoin="round"/><path d="M88 182 Q84 122 116 98 M312 182 Q316 122 284 98" stroke="#ECE8DE" stroke-width="24" stroke-linecap="round" fill="none"/><path d="M88 182 Q84 122 116 98 M312 182 Q316 122 284 98" stroke="#141414" stroke-width="4" fill="none" opacity=".5"/>`;
const fcBaud = emC({ vest: '#3A3D46', tee: false, collar: true });
const fcJung = emC({ vest: '#6A5640', tee: false, collar: true, tie: '#3A2A1E' });
// 그림자(우리 캐릭터): 까만 제로 + 보랏빛 테두리 + 빛나는 눈 + 웃는 입. 머리를 기울이지 않는다(눈 · 입은 머리 자리에 따로 그린다)
function fcShadow(x, y, s, t, k = 1, o = {}) { if (k <= 0.01) return '';
  const body = char({ t, seed: 13, x, y, s, goggles: 'none', patch: false, tee: true, vest: '#333', ex: emEx('z기본'), pose: o.pose || A2.pose({}), look: [0, 0], turn: 0, noBlink: true });
  const hx = x, hy = y - 390 * s - (o.dy || 0) * s, ey = hy + 18 * s, gr = o.grin == null ? 1 : o.grin, gl = 0.75 + 0.25 * Math.sin(t * 5);
  const eye = d => `<ellipse cx="${f1(hx + d * 36 * s)}" cy="${f1(ey)}" rx="${f1(24 * s)}" ry="${f1(8 * s)}" transform="rotate(${d * 14} ${f1(hx + d * 36 * s)} ${f1(ey)})" fill="#F2F0FF"/>`;
  const mouth = `<path d="M${f1(hx - 52 * s)} ${f1(hy + 52 * s)} Q${f1(hx)} ${f1(hy + (52 + 44 * gr) * s)} ${f1(hx + 56 * s)} ${f1(hy + 44 * s)} Q${f1(hx)} ${f1(hy + (52 + 18 * gr) * s)} ${f1(hx - 52 * s)} ${f1(hy + 52 * s)} Z" fill="#F2F0FF"/>`;
  const wisp = Array.from({ length: 5 }, (_, i) => { const u = (t * 0.5 + i / 5) % 1; return `<circle cx="${f1(x + (i - 2) * 40 * s + 20 * s * Math.sin(t * 2 + i))}" cy="${f1(y - u * 160 * s)}" r="${f1((18 + 20 * u) * s)}" fill="#1A1626" opacity="${f1(0.55 * (1 - u))}"/>`; }).join('');
  return `<g opacity="${f1(clamp(k, 0, 1))}"><ellipse cx="${f1(x)}" cy="${f1(y - 300 * s)}" rx="${f1(300 * s)}" ry="${f1(380 * s)}" fill="url(#fcGlow)" opacity="${f1(gl)}"/>${wisp}<g filter="url(#fcShF)">${body}</g><g opacity="${f1(0.85 + 0.15 * gl)}">${eye(-1)}${eye(1)}${mouth}</g></g>`; }
// 지하실에서 주먹을 주고받는 평범한 스틱맨(dir 1 = 오른쪽을 본다, pk = 뻗은 주먹 0~1, hit = 맞아서 젖혀짐)
function fcFighter(x, y, s, dir, pk, col = '#8A8F98', hit = 0) { const K = `stroke="#141414" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"`, r = lerp(30, 96, clamp(pk, 0, 1));
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s * dir)} ${f1(s)}) rotate(${f1(-hit * 16)})"><path d="M-6 0 L-28 46 M6 0 L32 44" ${K}/><path d="M-18 -50 Q0 -56 18 -50 L20 2 Q0 8 -20 2 Z" fill="${col}" ${K}/>` +
    `<circle cx="0" cy="-86" r="28" fill="#fff" stroke="#141414" stroke-width="7"/><path d="M8 -92 h5 M18 -92 h5" stroke="#141414" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M12 -44 L${f1(12 + r * 0.5)} ${f1(-44 - 8 * (1 - pk))} L${f1(12 + r)} -58" ${K}/><circle cx="${f1(12 + r)}" cy="-58" r="12" fill="#fff" stroke="#141414" stroke-width="6"/>` +
    `<path d="M-12 -44 L10 -36 L36 -70" ${K}/><circle cx="38" cy="-74" r="12" fill="#fff" stroke="#141414" stroke-width="6"/></g>`; }
// 카탈로그 꼬리표: 물건의 점(ax, ay)에서 점선 → 이름 · 값 상자(lx, ly)
const fcTag = (ax, ay, lx, ly, name, price, k, o = {}) => { if (k <= 0.01) return ''; const kk = clamp(k, 0, 1), w = Math.max(gfTextW(name, 28), gfTextW(price, 34)) + 44;
  return `<g opacity="${f1(kk)}"><circle cx="${ax}" cy="${ay}" r="9" fill="#141414"/><path d="M${ax} ${ay} L${f1(lerp(ax, lx, kk))} ${f1(lerp(ay, ly, kk))}" stroke="#141414" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>` +
    `<g transform="translate(${lx} ${ly}) scale(${f1(0.6 + 0.4 * Math.min(1.04, k))})"><rect x="${f1(-w / 2)}" y="-46" width="${f1(w)}" height="92" rx="8" fill="#FFFFFF" stroke="#141414" stroke-width="4"/>${dzT(0, -10, name, 28, '#3A3A3A', { w: 700 })}${dzT(0, 34, price, 34, o.col || '#141414', { w: 900 })}</g></g>`; };
// 필름 긁힘(서브리미널 · 제목 카드)
const fcScratch = (t, n = 6, op = 0.5) => { const f = Math.floor(t * 24); return Array.from({ length: n }, (_, i) => `<path d="M${f1(stR(f * 7 + i, 1) * 1920)} 0 V1080" stroke="#F4ECD8" stroke-width="${1 + (i % 3)}" opacity="${f1(op * stR(i + f, 2))}"/>`).join('') + Array.from({ length: n * 3 }, (_, i) => `<circle cx="${f1(stR(f * 11 + i, 3) * 1920)}" cy="${f1(stR(f * 13 + i, 4) * 1080)}" r="${f1(1 + 3 * stR(i, f))}" fill="#F4ECD8" opacity="${f1(op * 0.8)}"/>`).join(''); };
// 0.15초(3프레임) 서브리미널 컷: 그림자가 웃고 사라진다. tf = 시작 시각
const fcFlash = (t, tf) => t < tf || t >= tf + 0.125 ? '' : `<rect width="1920" height="1080" fill="#0B0A12"/><circle cx="960" cy="560" r="620" fill="url(#fcGlow)"/>` + fcShadow(960, 1560, 2.5, t, 1) + fcScratch(t, 10, 0.7) + `<rect width="1920" height="1080" fill="#E9D9B0" opacity=".1"/>`;
// 작은 소품
const fcCoin = (x, y, s = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><circle r="34" fill="#F2C14A" ${snK(5)}/><circle r="24" fill="none" stroke="#C8922A" stroke-width="4"/>${dzT(0, 13, '₩', 34, '#8A5A12')}</g>`;
const fcBag = (x, y, s = 1, col = '#E8B4C8') => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M-22 -40 Q-22 -70 0 -70 Q22 -70 22 -40" fill="none" ${snK(6)}/><path d="M-46 -42 H46 L54 40 H-54 Z" fill="${col}" ${snK(6)}/></g>`;
const fcSofa = (x, y, s = 1, col = '#8FA6B8') => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><rect x="-170" y="-120" width="340" height="110" rx="26" fill="${col}" ${snK(6)}/><rect x="-200" y="-40" width="400" height="80" rx="22" fill="${col}" ${snK(6)}/><rect x="-140" y="-48" width="130" height="36" rx="12" fill="#fff" opacity=".35"/><rect x="10" y="-48" width="130" height="36" rx="12" fill="#fff" opacity=".35"/><path d="M-170 40 V64 M170 40 V64" stroke="#5A3A20" stroke-width="12" stroke-linecap="round"/></g>`;
const fcDish = (x, y, s = 1, col = '#FFFFFF', rim = '#141414') => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><ellipse cx="0" cy="0" rx="70" ry="22" fill="${col}" stroke="${rim}" stroke-width="5"/><ellipse cx="0" cy="-2" rx="40" ry="11" fill="none" stroke="${rim}" stroke-width="3" opacity=".5"/><path d="M-46 -40 Q-46 -10 0 -8 Q46 -10 46 -40 Z" transform="translate(0 -14)" fill="${col}" stroke="${rim}" stroke-width="5" stroke-linejoin="round"/></g>`;
const fcLamp = (x, y, s = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M0 0 V-260" ${snK(8)}/><path d="M-60 0 H60" ${snK(10)}/><path d="M-56 -260 L-34 -340 H34 L56 -260 Z" fill="#F6E6B8" ${snK(6)}/></g>`;

/* h1: 흔한 기억 — 지하실에서 주먹질하는 영화 */
EM.fcmemo = (t, lt, a) => { const s0 = emS0('fcmemo'), L1 = emL1('h1');
  const tAj = dzAt('h1', ['아저씨'], 0.36), tBase = dzAt('h1', ['지하실'], 0.5), tPunch = dzAt('h1', ['주먹질', '주먹', '주목'], 0.62), tMem = dzAt('h1', ['기억'], 0.86);
  let g = fcHome(t, { lamp: 110, plant: 1830, poster: [640, 360] });
  const kt = gfIn(t, L1.t0 - 0.05);
  if (kt > 0.01) g += `<g transform="translate(960 140) scale(${f1(0.8 + 0.2 * Math.min(1, kt))})" opacity="${f1(clamp(kt, 0, 1))}">${dzT(0, 0, '『파이트 클럽』', 88, '#2A1E14', { serif: 1, w: 900, st: '#FFF6E6', sw: 14 })}${dzT(0, 58, '1999년 · 영화', 34, '#C8501B', { w: 800, st: '#FFF6E6', sw: 8 })}</g>`;
  // 생각 풍선 속 지하실
  const kb = gfIn(t, s0 + 0.5, 2.6, 0.55), bx = 1180, by = 560, wob = 1 + 0.01 * Math.sin(t * 3) + 0.035 * dzBump(t, tMem, tMem + 0.15, tMem + 0.3, tMem + 0.7);
  if (kb > 0.01) { const S = clamp(kb, 0, 1.05) * wob, pk = dzBump(t, tPunch - 0.05, tPunch + 0.08, tPunch + 0.3, tPunch + 0.55), hit = dzBump(t, tPunch + 0.06, tPunch + 0.14, tPunch + 0.3, tPunch + 0.8), bob = Math.sin(t * 6) * 4;
    const kf = gfIn(t, tAj), kbs = gfIn(t, tBase);
    let inn = `<clipPath id="fcBub"><rect x="-430" y="-250" width="860" height="500" rx="90"/></clipPath><g clip-path="url(#fcBub)"><rect x="-440" y="-260" width="880" height="520" fill="#2E2018"/>` +
      Array.from({ length: 6 }, (_, i) => `<path d="M-440 ${-200 + i * 64} H440" stroke="#3E2C22" stroke-width="4"/>`).join('') + Array.from({ length: 24 }, (_, i) => `<path d="M${-420 + (i % 8) * 120 + (Math.floor(i / 8) % 2) * 60} ${-200 + Math.floor(i / 8) * 64} v64" stroke="#3E2C22" stroke-width="4"/>`).join('') +
      `<path d="M-440 206 H440 V260 H-440 Z" fill="#1C140F"/><path d="M-440 206 H440" stroke="#4A3626" stroke-width="6"/>` +
      `<path d="M0 -260 V-176" stroke="#141414" stroke-width="5"/><path d="M-26 -150 L-210 206 H210 L26 -150 Z" fill="#FFD98A" opacity="${f1(0.12 + 0.03 * Math.sin(t * 9))}"/><circle cx="0" cy="-160" r="180" fill="url(#fcBulb)" opacity=".7"/><circle cx="0" cy="-160" r="22" fill="#FFF1B8" ${snK(5)}/>`;
    if (kf > 0.01) inn += `<g opacity="${f1(clamp(kf, 0, 1))}">${shadow(-120, 206, 70, 0.4)}${shadow(120, 206, 70, 0.4)}${fcFighter(-110, 140 + bob, 1.5, 1, pk, '#8A8F98')}${fcFighter(120, 140 - bob, 1.5, -1, 0, '#6E7A86', hit)}</g>`;
    if (t > tPunch + 0.05 && t < tPunch + 0.6) { const u = (t - tPunch - 0.05) / 0.55; inn += `<g transform="translate(70 -10) scale(${f1(0.6 + 0.8 * u)})" opacity="${f1(1 - u)}"><path d="${Array.from({ length: 16 }, (_, i) => { const an = i * Math.PI / 8, rr = i % 2 ? 26 : 60; return `${i ? 'L' : 'M'}${f1(Math.cos(an) * rr)} ${f1(Math.sin(an) * rr)}`; }).join(' ')} Z" fill="#FFE14A" ${snK(5)}/></g>`; }
    inn += `</g><rect x="-430" y="-250" width="860" height="500" rx="90" fill="none" stroke="#F4ECD8" stroke-width="14"/>` + roChip(-280, -176, '지하실', kbs, { fs: 38, bg: '#F4ECD8' }) + roChip(240, -176, '스트레스받은 아저씨들', kf, { fs: 34, bg: '#F4ECD8' });
    g += [[450, 590, 14], [530, 556, 22], [620, 520, 30]].map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${f1(r * clamp(kb * 1.6 - i * 0.2, 0, 1))}" fill="#F4ECD8"/>`).join('') + `<g transform="translate(${bx} ${by}) scale(${f1(S)})">${inn}</g>`; }
  g += roChip(bx, by + 300, '흔한 기억', gfIn(t, tMem), { fs: 40, bg: '#FFE14A' });
  const zx = 330, zy = 905, zs = 0.8; g += fcSofa(zx, 880, 1.25, '#7FA0B8') + emZ({ t, seed: 3, x: zx, y: zy, s: zs, turn: 0.4, look: [0.8, -0.4], ex: emEx(t < tPunch ? 'z멍' : 'z히죽'), pose: A2.pose({ dy: 72, hL: [170, 400], hR: [232, 400], fL: [150, 534, 0], fR: [250, 534, 0] }) });
  g += `<g transform="translate(${zx} ${f1(zy + (400 + 72 - 560) * zs + 8)})"><path d="M-46 -6 Q0 46 46 -6 Z" fill="#E5484D" ${snK(5)}/><path d="M-32 2 H32" stroke="#fff" stroke-width="6"/>${[-26, -8, 10, 28, -16, 4, 20].map((dx, i) => `<circle cx="${dx}" cy="${-10 - (i > 3 ? 16 : 0) - 3 * Math.abs(Math.sin(t * 3 + i))}" r="11" fill="#FFF6D8" stroke="#C8A060" stroke-width="3"/>`).join('')}</g>`;      // 팝콘 그릇
  const sh = gfShake(t, tPunch + 0.08, 8, 0.2);
  return { g, cam: [lerp(960, 990, emE(t, s0, L1.t1)) + sh[0], 540 + sh[1], lerp(1, 1.05, emE(t, s0, L1.t1))] }; };

/* h2: 월급날 카드값이 빠져나가는 알림 → 영화를 다시 튼다 → 뼈가 시리게 꽂히는 대사 */
EM.fcpay = (t, lt, a) => { const s0 = emS0('fcpay'), L2 = emL1('h2');
  const tAd = dzAt('h2', ['어른'], 0.1), tPay = dzAt('h2', ['월급'], 0.2), tCard = dzAt('h2', ['카드값', '카드'], 0.28), tOut = dzAt('h2', ['빠져'], 0.36), tScr = dzAt('h2', ['화면'], 0.44), tRe = dzAt('h2', ['다시'], 0.56), tBone = dzAt('h2', ['뼈가', '뼈'], 0.68), tHit = dzAt('h2', ['꽂히', '꽂'], 0.84), tLine = dzAt('h2', ['대사', '데서'], 0.92);
  let g = fcHome(t, { win: [70, 170, 300, 250], plant: 1840, lamp: 860 }) + `<g transform="translate(660 300)"><rect x="-90" y="-100" width="180" height="190" rx="10" fill="#fff" ${snK(6)}/><rect x="-90" y="-100" width="180" height="44" rx="8" fill="#E5484D"/>${dzT(0, -66, '12월', 26, '#fff')}${dzT(0, 40, '25', 76, '#2A2A2A')}<circle cx="0" cy="14" r="58" fill="none" stroke="#E5484D" stroke-width="6" opacity="${f1(gfIn(t, dzAt('h2', ['월급'], 0.2)))}"/>${dzT(0, 78, '월급날', 22, '#E5484D', { w: 800 })}</g>`;
  const dimR = emE(t, dzAt('h2', ['다시'], 0.56) - 0.2, dzAt('h2', ['다시'], 0.56) + 0.3); if (dimR > 0.01) g += `<rect x="-400" y="-300" width="2720" height="1680" fill="#1A1430" opacity="${f1(0.42 * dimR)}"/>`;      // 불을 낮추고 영화를 튼다
  // 알림 창: 월급 + 카드값이 줄줄이 빠져나간다(뒤에 나올 카탈로그 값과 같은 숫자)
  const rows = [['월급', '+3,100,000', '#3DD68C', tPay], ['카드 대금', '-1,290,000', '#FF6A5A', tCard], ['할부', '-480,000', '#FF6A5A', tCard + 0.22], ['할부', '-350,000', '#FF6A5A', tOut], ['할부', '-210,000', '#FF6A5A', tOut + 0.2], ['할부', '-640,000', '#FF6A5A', tOut + 0.4]];
  const kw = gfIn(t, tPay - 0.3) * (1 - emE(t, tRe - 0.3, tRe + 0.05)), W = 720, H = 560;
  if (kw > 0.01) { let inn = rows.map(([lab, amt, col, tr], i) => { const k = gfIn(t, tr); if (k <= 0.01) return ''; const y = 104 + i * 64;
      return `<g opacity="${f1(clamp(k, 0, 1))}" transform="translate(${f1(30 * (1 - clamp(k, 0, 1)))} 0)">${dzT(48, y + 12, lab, 32, '#9FB4D0', { a: 'start', w: 800 })}${dzT(W - 48, y + 13, amt + '원', 36, col, { a: 'end', w: 900 })}<path d="M40 ${y + 32} H${W - 40}" stroke="#6FE3FF" stroke-width="2" opacity=".15"/></g>`; }).join('');
    const drain = clamp(0.06 + 0.94 * (1 - [tCard, tCard + 0.22, tOut, tOut + 0.2, tOut + 0.4].filter(x => t > x).length / 5), 0, 1) * (t > tPay ? 1 : 0);
    inn += `${dzT(48, H - 40, '잔액', 30, '#9FB4D0', { a: 'start', w: 800 })}<rect x="140" y="${H - 66}" width="${W - 190}" height="36" rx="18" fill="#0A1420" stroke="#6FE3FF" stroke-width="3"/><rect x="146" y="${H - 60}" width="${f1((W - 202) * drain)}" height="24" rx="12" fill="${drain < 0.3 ? '#FF6A5A' : '#3DD68C'}"/>`;
    g += dzWin(1300, 430, W, H, '입출금 알림', inn, { sc: kw, col: '#6FE3FF' }); }
  // 영화를 다시 튼다: 벽에 비친 영사 빛(시작 카운트)
  const kp = gfIn(t, tRe - 0.05) * (1 - emE(t, tHit - 0.1, tHit + 0.2));
  if (kp > 0.01) { const n = 3 - Math.floor(clamp((t - tRe) / 0.45, 0, 2.99)), sw = ((t - tRe) * 2.2) % 1;
    g += `<g opacity="${f1(clamp(kp, 0, 1))}"><path d="M1980 300 L1000 170 V690 Z" fill="#F4ECD8" opacity=".08"/><g transform="translate(1300 430) scale(${f1(clamp(kp, 0, 1.04))})"><rect x="-360" y="-250" width="720" height="500" rx="10" fill="#E9DFC6"/><circle r="190" fill="none" stroke="#5A5040" stroke-width="8"/><circle r="150" fill="none" stroke="#5A5040" stroke-width="5"/><path d="M-360 0 H360 M0 -250 V250" stroke="#5A5040" stroke-width="5"/><path d="M0 0 L0 -190 A190 190 0 ${sw > 0.5 ? 1 : 0} 1 ${f1(190 * Math.sin(sw * 6.283))} ${f1(-190 * Math.cos(sw * 6.283))} Z" fill="#5A5040" opacity=".35"/>${dzT(0, 70, String(n), 210, '#2A2418', { serif: 1 })}</g></g>` + roChip(1300, 760, '다시 보기', gfIn(t, tRe + 0.1) * (1 - emE(t, tHit - 0.1, tHit + 0.1)), { fs: 40, bg: '#F4ECD8' }); }
  const zx = 520, zy = 955, zs = 0.98;
  // 꽂히는 대사: 따옴표 카드가 날아와 가슴에 꽂힌다
  let gc = ''; const kh = clamp((t - (tHit - 0.25)) / 0.25, 0, 1), cx = lerp(1300, zx + 40, easeInOut(kh)), cy = lerp(430, zy - 300 * zs, easeInOut(kh)) - 120 * Math.sin(kh * Math.PI);
  if (t > tHit - 0.25) gc = `<g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${f1(lerp(-12, 8, kh))}) scale(${f1(lerp(1.3, 0.62, kh))})"><rect x="-170" y="-110" width="340" height="220" rx="16" fill="#F4ECD8" ${snK(7)}/>${dzT(-80, 60, '“', 190, '#C8201B', { serif: 1 })}${dzT(80, 150, '”', 190, '#C8201B', { serif: 1 })}</g>`;
  g += gfRing(t, tHit, zx + 40, zy - 300 * zs, 40, 300, '#FFE14A', 10, 0.4) + roChip(zx + 300, zy - 560 * zs, '대사', gfIn(t, tLine), { fs: 42, bg: '#FFE14A' });
  const cold = emE(t, tBone - 0.1, tBone + 0.4) * (1 - emE(t, tHit + 0.4, tHit + 1.2)), ex = t < tOut ? 'z기본' : t < tRe ? 'z멘붕' : t < tBone ? 'z멍' : t < tHit ? 'z소름' : 'z충격';
  g += shadow(zx, zy + 2, 96 * zs, 0.35) + fcZ({ t, seed: 4, x: zx, y: zy, s: zs, turn: 0.4, look: t < tRe ? [0.9, -0.2] : [0.8, -0.1], ex: emEx(ex), pose: A2.pose({}), shiver: cold > 0.3 });
  const [ax, ay] = gfAbove(zx, zy, zs, 0, -70); g += gfEmote(t, tOut + 0.1, ax, ay, 'sweat', { hold: 0.9 });
  g += gc;      // 카드는 제로 앞에(머리에 가려졌다)
  const over = cold > 0.01 ? `<rect width="1920" height="1080" fill="#BFE6FF" opacity="${f1(0.12 * cold)}"/><rect x="20" y="20" width="1880" height="1040" rx="40" fill="none" stroke="#E8F6FF" stroke-width="${f1(30 * cold)}" opacity=".6"/>` : '';
  const sh = gfShake(t, tHit, 12, 0.3); return { g, over, cam: [960 + sh[0], 540 + sh[1], 1] }; };

/* h3: 대사 — 싫어하는 일 → 번 돈 → 필요 없는 물건 → 잘 보이려고 → 다시 처음으로(쳇바퀴) */
EM.fcquote = (t, lt, a) => { const s0 = emS0('fcquote'), L3 = emL1('h3');
  const T = [dzAt('h3', ['싫어하는', '싫어'], 0.12), dzAt('h3', ['돈으로', '번'], 0.3), dzAt('h3', ['필요도', '필요'], 0.46), dzAt('h3', ['마음에', '마음'], 0.66)], tBuy = dzAt('h3', ['사며'], 0.56), tPpl = dzAt('h3', ['사람들'], 0.78), tShow = dzAt('h3', ['보이려', '잘'], 0.9), tLoop = L3.t1 - 0.2;
  let g = fcBg('#F3E6CA') + `<rect x="-400" y="-300" width="2720" height="380" fill="#2A2420"/><rect x="-400" y="1010" width="2720" height="400" fill="#2A2420"/>` + Array.from({ length: 30 }, (_, i) => `<rect x="${-180 + i * 78 - ((t * 60) % 78)}" y="24" width="40" height="28" rx="6" fill="#F3E6CA"/><rect x="${-180 + i * 78 - ((t * 60) % 78)}" y="1032" width="40" height="28" rx="6" fill="#F3E6CA"/>`).join('') + `<circle cx="960" cy="520" r="900" fill="#FFF8E6" opacity=".5"/>`;
  g += `<g opacity="${f1(gfIn(t, s0 + 0.2) * 0.9)}">${dzT(210, 330, '“', 240, '#C8201B', { serif: 1 })}${dzT(1720, 800, '”', 240, '#C8201B', { serif: 1 })}</g>`;
  const X = [330, 760, 1190, 1620], Y = 440, lab = ['싫어하는 일', '번 돈', '필요 없는 물건', '잘 보이려고'], col = ['#B8C4D0', '#F2D27A', '#E8B4C8', '#C9B8F0'];
  const icon = i => i === 0 ? `<rect x="-70" y="-10" width="140" height="70" rx="6" fill="#E9EEF4" ${snK(5)}/><rect x="-60" y="-30" width="120" height="24" rx="4" fill="#fff" ${snK(4)}/><rect x="-50" y="-50" width="100" height="24" rx="4" fill="#fff" ${snK(4)}/><g transform="translate(40 -92)"><path d="M-46 10 Q-50 -22 -16 -22 Q-8 -44 18 -36 Q46 -38 44 -8 Q60 4 46 18 H-40 Q-56 18 -46 10 Z" fill="#7A8494" ${snK(4)}/>${[-24, 0, 24].map(dx => `<path d="M${dx} 30 l-6 16" stroke="#6FA8DC" stroke-width="6" stroke-linecap="round"/>`).join('')}</g>`
    : i === 1 ? fcCoin(-40, 10, 1.1) + fcCoin(20, -20, 1.1) + fcCoin(50, 30, 1.1)
    : i === 2 ? fcBag(-46, 40, 0.95) + fcBag(40, 46, 0.85, '#BFD8F0') + `<rect x="-20" y="-70" width="60" height="50" rx="6" fill="#E9D4A8" ${snK(5)}/>${dzT(10, -32, '?', 40, '#8A5A12')}`
    : [-60, 0, 60].map((dx, j) => `<circle cx="${dx}" cy="${10 + (j === 1 ? -12 : 0)}" r="30" fill="#D6D2DC" ${snK(5)}/><path d="M${dx - 12} ${8 + (j === 1 ? -12 : 0)} h8 M${dx + 4} ${8 + (j === 1 ? -12 : 0)} h8" stroke="#141414" stroke-width="5" stroke-linecap="round"/>`).join('') + `<g transform="translate(0 -70)"><path d="M0 18 C-50 -14 -26 -52 0 -28 C26 -52 50 -14 0 18 Z" fill="#FF6A8A" ${snK(4)}/></g>`;
  X.forEach((x, i) => { const k = gfIn(t, T[i]); if (k <= 0.01) return; const on = t < (T[i + 1] || 1e9) ? 1 : 0.88, hi = i === 3 && t > tShow ? 1 : 0;
    g += `<g transform="translate(${x} ${Y}) scale(${f1(k)})" opacity="${f1(on)}"><rect x="-165" y="-140" width="330" height="280" rx="22" fill="${col[i]}" ${snK(7)}/><g transform="translate(0 -20)">${icon(i)}</g>${dzT(0, 112, lab[i], 38, '#1E1A24')}</g>`;
    if (i < 3) { const ka = prog(t, T[i + 1] - 0.15, T[i + 1] + 0.1); if (ka > 0.01) g += `<path d="M${x + 175} ${Y} H${f1(x + 175 + 80 * ka)}" stroke="#5A4632" stroke-width="12" stroke-linecap="round"/>` + (ka > 0.9 ? `<path d="M${x + 250} ${Y - 18} l26 18 l-26 18 Z" fill="#5A4632"/>` : ''); }
    if (hi) g += gfTwinkle(t, x + 120, Y - 120, 18, 2, '#FFE14A'); });
  // 쳇바퀴: 마지막 카드에서 처음 카드로 돌아오는 화살표 + 그 위를 도는 작은 제로
  const kl = prog(t, tShow + 0.1, tShow + 0.9);
  if (kl > 0.01) { const pts = []; for (let i = 0; i <= 40 * kl; i++) { const u = i / 40; pts.push([lerp(1620, 330, u), 610 + 150 * Math.sin(u * Math.PI)]); }
    g += `<path d="M${pts.map(p => p.map(f1).join(' ')).join(' L')}" fill="none" stroke="#E5484D" stroke-width="12" stroke-linecap="round" stroke-dasharray="2 22"/>` + (kl > 0.97 ? `<path d="M330 604 l-20 -36 l40 0 Z" fill="#E5484D" transform="rotate(180 330 590)"/>` : '') + roChip(975, 830, '다시 처음으로', gfIn(t, tShow + 0.6), { fs: 34, bg: '#FFE14A' }); }
  const ru = ((t - s0) * 0.16) % 1, rx = ru < 0.5 ? lerp(330, 1620, ru * 2) : lerp(1620, 330, (ru - 0.5) * 2), ry = ru < 0.5 ? Y - 172 : 610 + 150 * Math.sin((ru - 0.5) * 2 * Math.PI) - 10;
  if (t > T[3] + 0.2) g += `<g transform="translate(${f1(rx)} ${f1(ry)}) scale(${ru < 0.5 ? 1 : -1} 1)">${snMini(0, 0, 0.7, { col: '#F4F4F8', arm: 0.3 + 0.3 * Math.sin(t * 14), leg: Math.sin(t * 14) })}</g>`;
  return { g, cam: [960, 540, lerp(1, 1.03, emE(t, s0, L3.t1))] }; };

/* h4~h5: 이름 없는 주인공 — 형광등 사무실, 보상금 계산, 똑같은 책상들 */
EM.fcnone = (t, lt, a) => { const s0 = emS0('fcnone'), L4 = emL1('h4'), L5 = emL1('h5');
  const tName = dzAt('h4', ['이름'], 0.6), tNo = dzAt('h4', ['나오지', '않습'], 0.85), tCo = dzAt('h5', ['자동차', '대기업'], 0.22), tCalc = dzAt('h5', ['보상금', '계산'], 0.45), tPlain = dzAt('h5', ['평범'], 0.62), tWc = dzAt('h5', ['화이트', '칼라'], 0.75);
  const back = emE(t, tPlain - 0.3, tPlain + 0.6), fl = 0.9 + 0.1 * (stR(Math.floor(t * 12), 5) > 0.93 ? 0 : 1);
  let g = fcBg('url(#fcOffice)') + Array.from({ length: 4 }, (_, i) => `<rect x="${-100 + i * 560}" y="40" width="380" height="26" rx="13" fill="#F6FFF0" opacity="${f1(fl)}" stroke="#7E8C76" stroke-width="4"/>`).join('') + `<rect x="-400" y="830" width="2720" height="600" fill="#A8B89E"/><path d="M-400 830 H2320" stroke="#7E8C76" stroke-width="6"/>` + `<rect x="1080" y="110" width="300" height="230" rx="8" fill="#CFE6F2" ${snK(6)}/>` + Array.from({ length: 8 }, (_, i) => `<path d="M1084 ${136 + i * 26} H1376" stroke="#9FB4C0" stroke-width="8"/>`).join('') + gfClock(330, 200, 56, 9, 12) + gfPlant(90, 830, 0.7, t) + `<rect x="1730" y="560" width="170" height="270" rx="8" fill="#9AA8B4" ${snK(6)}/>` + [0, 1, 2].map(i => `<rect x="1750" y="${580 + i * 84}" width="130" height="66" rx="6" fill="#B8C4CE" ${snK(4)}/><rect x="1800" y="${606 + i * 84}" width="30" height="10" rx="4" fill="#5A6470"/>`).join('');
  for (let c = 0; c < 6; c++) { const x = 120 + c * 300, y = 640; if (Math.abs(x - 760) < 200) continue; g += `<g opacity="${f1(1 - back * 0.3)}">${snMini(x, y - 50, 0.95, { col: '#F4F4F8', arm: 0.15 + 0.1 * Math.max(0, Math.sin(t * 9 + c)) })}<rect x="${x - 86}" y="${y - 38}" width="172" height="66" rx="6" fill="#B9A586" ${snK(5)}/></g>`; }      // 처음부터 일하는 동료들
  // 뒤로 빠지면 보이는 똑같은 책상들
  if (back > 0.01) for (let r = 0; r < 2; r++) for (let c = 0; c < 7; c++) { const x = -60 + c * 330 + r * 160, y = 640 + r * 120, s = 0.9 + r * 0.15;
    g += `<g opacity="${f1(back)}">${snMini(x, y - 54 * s, s, { col: '#F4F4F8', arm: 0.15 })}<rect x="${x - 90 * s}" y="${y - 40 * s}" width="${180 * s}" height="${70 * s}" rx="6" fill="#B9A586" ${snK(5)}/></g>`; }
  // 제로(책상 뒤)
  const zx = 760, zy = 965, zs = 0.95 * lerp(1, 0.78, back), zxx = lerp(zx, 960, back), zyy = lerp(zy, 905, back);
  g += fcZ({ t, seed: 5, x: zxx, y: zyy, s: zs, turn: 0.2, look: t < tCalc ? [0.6, 0] : [0.3, 0.4], ex: emEx(t < tNo ? 'z멍' : t < tPlain ? 'z기본' : 'z멍'), pose: A2.pose({ hL: [160, 400], hR: [250, 404] }) });
  const dk = zs / 0.95, dy = zyy - 165 * dk; g += `<rect x="${f1(zxx - 300 * dk)}" y="${f1(dy)}" width="${f1(600 * dk)}" height="${f1(46 * dk)}" rx="8" fill="#C9B391" ${snK(6)}/><rect x="${f1(zxx - 280 * dk)}" y="${f1(dy + 46 * dk)}" width="${f1(560 * dk)}" height="${f1(160 * dk)}" fill="#B09A78" ${snK(6)}/>`;
  // 책상 위: 서류철 · 계산기 · 커피컵
  g += `<g transform="translate(${f1(zxx - 200 * dk)} ${f1(dy)}) scale(${f1(dk)})"><rect x="-50" y="-70" width="100" height="70" rx="4" fill="#E9EEF4" ${snK(4)}/><rect x="-44" y="-96" width="100" height="26" rx="4" fill="#F4E6C2" ${snK(4)}/></g><g transform="translate(${f1(zxx + 190 * dk)} ${f1(dy)}) scale(${f1(dk)})"><rect x="-44" y="-74" width="88" height="74" rx="8" fill="#5A6470" ${snK(4)}/><rect x="-32" y="-64" width="64" height="18" rx="3" fill="#BFEFC8"/>${[0, 1, 2].map(i => `<circle cx="${-22 + i * 22}" cy="-28" r="6" fill="#DDE"/>`).join('')}</g><g transform="translate(${f1(zxx + 90 * dk)} ${f1(dy - 6)}) scale(${f1(dk)})">${emCup(true, t)}</g>`;
  // 사원증: 이름 칸이 끝까지 비어 있다
  const ki = gfIn(t, L4.t0 + 0.1) * (1 - emE(t, tCo - 0.3, tCo)), cur = Math.sin(t * 8) > 0 ? 1 : 0;
  if (ki > 0.01) g += `<g transform="translate(1390 420) rotate(3) scale(${f1(ki)})"><rect x="-230" y="-150" width="460" height="300" rx="20" fill="#fff" ${snK(7)}/><rect x="-230" y="-150" width="460" height="56" rx="18" fill="#5B6B8C"/>${dzT(0, -110, '사원증', 32, '#fff')}<rect x="-200" y="-70" width="130" height="160" rx="10" fill="#DCE2EA" ${snK(4)}/><circle cx="-135" cy="-20" r="34" fill="#B8C2CE"/><path d="M-185 80 Q-135 20 -85 80" fill="#B8C2CE"/>${dzT(-40, -30, '이름', 32, '#5A6470', { a: 'start', w: 800 })}<rect x="-40" y="-10" width="230" height="60" rx="8" fill="#F2F4F7" stroke="#9AA4B0" stroke-width="3" stroke-dasharray="8 8"/>${cur && t > tName ? `<path d="M-24 4 V36" stroke="#141414" stroke-width="5"/>` : ''}${dzT(-40, 96, '소속  보상팀', 28, '#5A6470', { a: 'start', w: 800 })}</g>` + roStamp(1450, 440, 0.95, '이름 없음', clamp((t - tNo) / 0.3, 0, 1) * (1 - emE(t, tCo - 0.3, tCo)), '#E5484D', -8, '#FFF8EA');
  // 보상금 계산 창 + 자동차 회사
  const kc = gfIn(t, tCo - 0.1), kop = 1 - back, W = 640, H = 360;
  if (kc > 0.01 && kop > 0.01) { const dg = Array.from({ length: 7 }, (_, i) => t > tCalc + i * 0.08 ? String(Math.floor(stR(Math.floor(t * 10) + i, 7) * 10)) : '0').join('');
    const inn = `${dzT(40, 110, '사고 1건 보상금', 30, '#9FB4D0', { a: 'start', w: 800 })}${dzT(W - 40, 110, '× 건수', 30, '#9FB4D0', { a: 'end', w: 800 })}<path d="M40 140 H${W - 40}" stroke="#6FE3FF" stroke-width="2" opacity=".3"/>${dzT(40, 220, '합계', 34, '#EAF8FF', { a: 'start', w: 800 })}${dzT(W - 40, 222, '₩ ' + dg, 52, '#FFE14A', { a: 'end', w: 900, ls: 2 })}<path d="M40 268 H${W - 40}" stroke="#6FE3FF" stroke-width="2" opacity=".3"/>${dzT(40, 318, '리콜 비용과 견주기', 28, '#9FB4D0', { a: 'start', w: 800 })}`;
    g += dzWin(1400, 440, W, H, '보상금 계산', inn, { sc: kc, op: kop, col: '#6FE3FF' }) + `<g transform="translate(1400 170) scale(${f1(gfIn(t, tCo))})" opacity="${f1(kop)}"><path d="M-110 20 L-90 -16 Q-80 -34 -56 -34 H50 Q74 -34 90 -12 L120 20 Q128 34 120 44 H-112 Q-124 34 -110 20 Z" fill="#E5484D" ${snK(6)}/><circle cx="-62" cy="46" r="20" fill="#2A2A2A" ${snK(5)}/><circle cx="72" cy="46" r="20" fill="#2A2A2A" ${snK(5)}/><path d="M-60 -24 H-4 V6 H-80 Z M8 -24 H52 Q66 -24 76 6 H8 Z" fill="#BFE6FF"/></g>` + (kop > 0.5 ? roChip(1580, 160, '자동차 회사', gfIn(t, tCo + 0.15), { fs: 34 }) : ''); }
  g += roChip(960, 260, '평범한 화이트칼라', gfIn(t, tWc), { fs: 46, bg: '#F4F4F8' });
  const over = fcFlash(t, tWc + 0.5);      // 서브리미널 1(0.125초)
  return { g, over, cam: [960, 540, lerp(1.04, 1, back)] }; };

/* h6~h7: 잠 못 드는 밤, 변기에 앉아 넘기는 카탈로그(제로의 시점 창) → 어떤 식기 세트가 나일까 */
EM.fccat = (t, lt, a) => { const s0 = emS0('fccat'), L6 = emL1('h6'), L7 = emL1('h7');
  const tIns = dzAt('h6', ['불면증', '불면'], 0.1), tToi = dzAt('h6', ['변기'], 0.3), tCat = dzAt('h6', ['카탈로그', '이케아'], 0.45), tDish = dzAt('h6', ['식기'], 0.58), tSofa = dzAt('h6', ['소파'], 0.65), tOrd = dzAt('h6', ['주문'], 0.75), tVoid = dzAt('h6', ['공허', '공호'], 0.88);
  const tSet = dzAt('h7', ['식기', '세트'], 0.25), tMe = dzAt('h7', ['나를'], 0.5), tExp = dzAt('h7', ['표현'], 0.7);
  let g = fcBg('url(#fcBath)') + Array.from({ length: 16 }, (_, i) => `<path d="M${-200 + i * 150} -100 V820" stroke="#A8C8DC" stroke-width="4"/>`).join('') + Array.from({ length: 7 }, (_, i) => `<path d="M-400 ${i * 130} H2320" stroke="#A8C8DC" stroke-width="4"/>`).join('') + `<rect x="-400" y="820" width="2720" height="600" fill="#E6EEF2"/><path d="M-400 820 H2320" stroke="#7E9AB0" stroke-width="6"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${-200 + i * 200} 820 L${-400 + i * 240} 1100" stroke="#C8D6DE" stroke-width="4"/>`).join('') + `<circle cx="700" cy="120" r="330" fill="url(#fcBulb)" opacity=".75"/><rect x="640" y="40" width="120" height="40" rx="14" fill="#FFF3C4" ${snK(5)}/>` + `<path d="M920 380 H1060" stroke="#9AA6B4" stroke-width="10" stroke-linecap="round"/><rect x="930" y="380" width="60" height="170" rx="10" fill="#F2B8C6" ${snK(5)}/>`;
  g += `<rect x="150" y="150" width="240" height="200" rx="12" fill="#2A3A6A" stroke="#FFFFFF" stroke-width="12"/><circle cx="300" cy="220" r="34" fill="#FFF3C4"/><circle cx="318" cy="208" r="30" fill="#2A3A6A"/>` + roChip(270, 410, '새벽 3:12', gfIn(t, tIns), { fs: 38, bg: '#BFEFFF' });
  // 변기(뚜껑 닫힘) → 제로(앉음) → 손에 든 카탈로그
  const zx = 700, zy = 965, zs = 0.95;
  g += `<rect x="${zx - 175}" y="590" width="350" height="290" rx="18" fill="#E8EEF4" ${snK(6)}/><rect x="${zx - 190}" y="570" width="380" height="34" rx="10" fill="#F4F8FB" ${snK(6)}/><rect x="${zx - 160}" y="620" width="34" height="14" rx="5" fill="#9AA6B4" ${snK(3)}/><path d="M${zx - 150} 880 Q${zx} 920 ${zx + 150} 880 L${zx + 110} 960 H${zx - 110} Z" fill="#E8EEF4" ${snK(6)}/><ellipse cx="${zx}" cy="880" rx="160" ry="26" fill="#F4F8FB" ${snK(6)}/>`;
  const ex = t < tIns ? 'z멍' : t < tOrd ? 'z졸음' : t < L7.t0 ? 'z히죽' : t < tExp ? 'z의심' : 'z멍';
  g += shadow(zx, zy + 2, 110, 0.35) + fcZ({ t, seed: 6, x: zx, y: zy, s: zs, turn: 0.15, look: t < tCat ? [0.2, 0.3] : [0.2, 0.6], ex: emEx(ex), pose: A2.pose({ dy: 72, hL: [168, 392], hR: [232, 392], fL: [140, 534, 0], fR: [260, 534, 0] }) });
  const bx = zx, by = zy + (392 + 72 - 560) * zs - 6, kb = gfIn(t, tCat - 0.2);
  if (kb > 0.01) g += `<g transform="translate(${f1(bx)} ${f1(by)}) rotate(-4) scale(${f1(Math.min(1, kb))})"><rect x="-86" y="-60" width="172" height="112" rx="6" fill="#F6F2E6" ${snK(5)}/><path d="M0 -60 V52" stroke="#C9BFA8" stroke-width="4"/>${dzT(-43, 4, '카탈로그', 22, '#5A5040', { w: 800 })}<rect x="18" y="-36" width="52" height="40" rx="4" fill="#BFD8F0"/></g>`;
  // 잠 못 드는 표시
  const [ax, ay] = gfAbove(zx, zy - 72 * zs, zs, 0, -60); g += gfEmote(t, tIns + 0.1, ax, ay, 'zzz', { hold: 1.5 }) + roX(ax, ay, 0.35, clamp((t - tIns - 0.6) / 0.3, 0, 1) * (1 - emE(t, tIns + 1.3, tIns + 1.55)));      // X는 zzz가 떠 있는 동안만
  // 카탈로그 창(제로가 보는 쪽)
  const items = [['편안해 보이는 소파', '1,290,000원', 0], ['성격 대체용 식기 세트', '480,000원', 1], ['고요한 밤 스탠드', '210,000원', 2], ['흠 없는 러그', '350,000원', 3]];
  const kw = gfIn(t, tCat) * (1 - emE(t, L7.t0 - 0.3, L7.t0)), W = 820, H = 600;
  if (kw > 0.01) { let inn = items.map(([nm, pr, i]) => { const cx = 210 + (i % 2) * 400, cy = 180 + Math.floor(i / 2) * 250, hot = (i === 1 && t > tDish) || (i === 0 && t > tSofa), ord = t > tOrd + i * 0.22;
      const pic = i === 0 ? fcSofa(0, 0, 0.42) : i === 1 ? fcDish(-34, 10, 0.55) + fcDish(30, 18, 0.55, '#DDE8F4') : i === 2 ? fcLamp(0, 50, 0.3) : `<rect x="-90" y="-30" width="180" height="60" rx="8" fill="#C9A86E" ${snK(4)}/><path d="M-70 -18 H70 M-70 0 H70 M-70 18 H70" stroke="#E8D4A8" stroke-width="4"/>`;
      return `<rect x="${cx - 180}" y="${cy - 100}" width="360" height="220" rx="14" fill="#F8F6F0" stroke="${hot ? '#FFB03A' : '#D8D2C4'}" stroke-width="${hot ? 7 : 3}"/><g transform="translate(${cx} ${cy - 20})">${pic}</g>${dzT(cx, cy + 72, nm, 26, '#3A3A3A', { w: 800 })}${dzT(cx, cy + 106, pr, 30, '#141414')}` + (ord ? `<g transform="translate(${cx + 130} ${cy - 70}) scale(${f1(gfIn(t, tOrd + i * 0.22))})"><circle r="30" fill="#3DD68C" ${snK(4)}/><path d="M-13 0 l9 10 l17 -18" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` : ''); }).join('');
    g += dzWin(1400, 440, W, H, '카탈로그', inn, { sc: kw, col: '#FFB03A' }); }
  // 공허함: 주문해도 차지 않는 게이지
  const kv = gfIn(t, tVoid - 0.2) * (1 - emE(t, L7.t0 - 0.3, L7.t0)), fillv = 0.05 + 0.1 * dzBump(t, tVoid, tVoid + 0.3, tVoid + 0.4, tVoid + 0.9);
  if (kv > 0.01) g += `<g transform="translate(320 600) scale(${f1(kv)})"><rect x="-150" y="-36" width="300" height="72" rx="36" fill="#0C1426" stroke="#BFEFFF" stroke-width="5"/><rect x="-140" y="-26" width="${f1(280 * fillv)}" height="52" rx="26" fill="#9C7CFF"/>${dzT(0, -56, '마음 채움', 32, '#BFEFFF', { w: 800 })}${dzT(0, 13, Math.round(fillv * 100) + '%', 34, '#fff')}</g>`;
  // h7: 생각 풍선 — 세 식기 세트 중 어느 게 '나'일까
  const kq = gfIn(t, tSet - 0.25);
  if (kq > 0.01) { const sets = [['#FFFFFF', '#141414', '하얀 · 단정'], ['#DDE8F4', '#2E5C9A', '파란 무늬'], ['#3A3A40', '#141414', '검은 무광']];
    let inn = `<path d="M-430 -200 Q-460 -280 -330 -290 Q-260 -350 -120 -310 Q0 -360 120 -310 Q260 -350 330 -290 Q460 -280 430 -200 Q480 -60 430 60 Q440 170 300 180 Q200 230 60 200 Q-80 240 -200 190 Q-380 200 -420 80 Q-480 -60 -430 -200 Z" fill="#F4ECD8" ${snK(7)}/>`;
    sets.forEach(([c, rim, nm], i) => { const k = gfIn(t, tSet + i * 0.18), x = -270 + i * 270, pick = t > tMe ? (Math.floor((t - tMe) * 4) % 3 === i ? 1 : 0) : 0;
      if (k > 0.01) inn += `<g transform="translate(${x} -60) scale(${f1(k * (1 + 0.08 * pick))})">${fcDish(-30, 0, 0.75, c, rim)}${fcDish(34, 16, 0.75, c, rim)}${dzT(0, 92, nm, 30, '#3A3024', { w: 800 })}</g>` + (k > 0.5 ? roChip(x, 120, '= 나?', gfIn(t, tMe + i * 0.15), { fs: 30, bg: pick ? '#FFE14A' : '#fff' }) : ''); });
    g += [[880, 640, 16], [950, 590, 24], [1040, 540, 32]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${f1(r * clamp(kq, 0, 1))}" fill="#F4ECD8" ${snK(5)}/>`).join('') + `<g transform="translate(1380 420) scale(${f1(kq)})">${inn}</g>`; }
  const over = fcFlash(t, tExp + 0.1);      // 서브리미널 2(0.125초)
  return { g, over, cam: [lerp(960, 900, emE(t, L7.t0 - 0.4, L7.t0 + 0.4)), 540, 1] }; };

/* h8: 카탈로그처럼 완벽한 거실(점선 꼬리표 · 값) → 폭발 → 흔적도 없음(할부 꼬리표만 남는다). 집 안에 사람은 없다 */
EM.fcapt = (t, lt, a) => { const s0 = emS0('fcapt'), L8 = emL1('h8');
  const tOne = dzAt('h8', ['어느'], 0.08), tLove = dzAt('h8', ['애지중지', '애지'], 0.32), tPerf = dzAt('h8', ['완벽'], 0.52), tBoom = dzAt('h8', ['폭발'], 0.66), tGone = dzAt('h8', ['흔적'], 0.78);
  const pan = emE(t, s0, tBoom - 0.1), boom = t > tBoom ? 1 : 0, bu = clamp((t - tBoom) / 0.9, 0, 1), sm = emE(t, tBoom + 0.2, tGone + 0.4);
  let g = '';
  if (!boom || bu < 0.35) { g += fcBg('#F3F0E6') + `<rect x="-400" y="800" width="2720" height="600" fill="#D8B88A"/>` + Array.from({ length: 22 }, (_, i) => `<path d="M${-400 + i * 130} 800 L${-600 + i * 160} 1400" stroke="#C4A274" stroke-width="4"/>`).join('') + `<path d="M-400 800 H2320" stroke="#B8966A" stroke-width="6"/>`;
    g += `<rect x="-260" y="180" width="320" height="400" rx="8" fill="#DDE8EE" ${snK(6)}/><path d="M-100 180 V580 M-260 380 H60" stroke="#141414" stroke-width="6"/><rect x="460" y="230" width="260" height="190" rx="6" fill="#fff" ${snK(6)}/><circle cx="560" cy="320" r="50" fill="#F2C14A"/><path d="M500 390 L560 330 L640 390 Z" fill="#8FB8A8"/>`;
    g += `<ellipse cx="680" cy="900" rx="360" ry="60" fill="#E8DCC4" ${snK(5)}/>` + fcSofa(560, 820, 1.25, '#8FA6B8') + fcLamp(1000, 860, 1.25) + `<rect x="1180" y="420" width="420" height="380" rx="8" fill="#E9DCC2" ${snK(6)}/><path d="M1180 545 H1600 M1180 670 H1600" stroke="#141414" stroke-width="6"/>` + fcDish(1290, 530, 0.6) + fcDish(1400, 530, 0.6) + fcDish(1510, 530, 0.6) + fcDish(1340, 655, 0.6, '#DDE8F4', '#2E5C9A') + fcDish(1460, 655, 0.6, '#DDE8F4', '#2E5C9A') + `<rect x="1260" y="740" width="70" height="60" rx="8" fill="#5A8A5A" ${snK(5)}/><path d="M1295 740 Q1270 680 1250 660 M1295 740 Q1300 670 1320 640 M1295 740 Q1330 690 1350 680" stroke="#3E7A4A" stroke-width="12" stroke-linecap="round" fill="none"/>` +
      `<rect x="720" y="860" width="240" height="40" rx="10" fill="#C99A64" ${snK(5)}/><path d="M740 900 V950 M940 900 V950" stroke="#8A623C" stroke-width="10"/>`;
    const tg = [[560, 720, 560, 530, '편안해 보이는 소파', '1,290,000원', 0.15], [1000, 520, 1050, 340, '고요한 밤 스탠드', '210,000원', 0.3], [1400, 530, 1520, 330, '성격 대체용 식기 세트', '480,000원', 0.45], [420, 895, 430, 710, '흠 없는 러그', '350,000원', 0.6]];
    tg.forEach(([ax, ay, lx, ly, nm, pr, f]) => { g += fcTag(ax, ay, lx, ly, nm, pr, gfIn(t, lerp(s0 + 0.2, tPerf, f))); });
    g += roChip(1560, 200, '할부 잔여: 36개월', gfIn(t, tLove), { fs: 36, bg: '#FFE14A' }) + roStamp(1080, 180, 0.9, '완벽한 집', clamp((t - tPerf) / 0.3, 0, 1), '#2E8A5A', -6, '#F3FFF6'); }
  if (boom) { // 하얀 섬광 → 불덩이 → 연기
    const fr = 200 + 1400 * Math.sqrt(bu), op = 1 - emE(t, tBoom + 0.5, tGone + 0.3);
    if (bu >= 0.35) g += fcBg('#C9A89A') + `<rect x="-400" y="800" width="2720" height="600" fill="#8A7268"/>`;
    g += `<circle cx="900" cy="560" r="${f1(fr)}" fill="url(#fcFire)" opacity="${f1(op)}"/><g transform="translate(900 560) scale(${f1(0.5 + 2.2 * Math.sqrt(bu))})" opacity="${f1(op)}"><path d="${Array.from({ length: 24 }, (_, i) => { const an = i * Math.PI / 12, rr = i % 2 ? 90 : 210 + 30 * stR(i, 2); return `${i ? 'L' : 'M'}${f1(Math.cos(an) * rr)} ${f1(Math.sin(an) * rr)}`; }).join(' ')} Z" fill="#FFE14A" ${snK(8)}/></g>`;
    g += Array.from({ length: 14 }, (_, i) => { const an = stR(i, 3) * 6.283, d = 900 * bu * (0.5 + stR(i, 4)), x = 900 + Math.cos(an) * d, y = 560 + Math.sin(an) * d * 0.7 + 600 * bu * bu; return `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(20 + 30 * stR(i, 5))}" height="${f1(14 + 20 * stR(i, 6))}" fill="${['#8FA6B8', '#C99A64', '#E9DCC2', '#F6E6B8'][i % 4]}" ${snK(4)} transform="rotate(${f1(t * 400 * (stR(i, 7) - 0.5))} ${f1(x)} ${f1(y)})" opacity="${f1(1 - bu * 0.6)}"/>`; }).join('');
    g += Array.from({ length: 12 }, (_, i) => `<circle cx="${f1(300 + i * 130 + 30 * Math.sin(t + i))}" cy="${f1(820 - sm * (200 + 260 * stR(i, 8)))}" r="${f1(80 + 140 * sm)}" fill="#6E6066" opacity="${f1(0.8 * sm)}"/>`).join('');
    // 할부 꼬리표만 살아남아 천천히 내려온다(타 버린 가장자리)
    const kd = emE(t, tGone, L8.t1 + 0.8); g += `<g transform="translate(${f1(1560 - 260 * kd)} ${f1(200 + 420 * kd)}) rotate(${f1(-8 * Math.sin(t * 3))})">${roChip(0, 0, '할부 잔여: 36개월', 1, { fs: 36, bg: '#E8D27A' })}</g>`;
    if (t < tBoom + 0.12) g += `<rect x="-400" y="-300" width="2720" height="1680" fill="#FFFFFF" opacity="${f1(1 - (t - tBoom) / 0.12)}"/>`; }
  const sh = gfShake(t, tBoom, 26, 0.6);
  return { g, cam: [lerp(760, 1160, pan) + sh[0], 540 + sh[1], lerp(1.12, 1.0, pan)] }; };

/* h9: 잿더미 앞 — 출장에서 돌아온 제로, 인생 카드가 뒤집히고, 연기 속에서 그림자가 일어선다 */
EM.fcash = (t, lt, a) => { const s0 = emS0('fcash'), L9 = emL1('h9');
  const tAsh = dzAt('h9', ['잿더미', '제덤', '잿'], 0.18), tLife = dzAt('h9', ['인생'], 0.42), tFlip = dzAt('h9', ['뒤집어', '뒤집'], 0.56), tMan = dzAt('h9', ['남자'], 0.66), tCome = dzAt('h9', ['등장'], 0.92);
  let g = fcBg('url(#fcAsh)') + `<circle cx="1500" cy="420" r="140" fill="#FFE2A8" opacity=".85"/>` + gfHill(820, 60, 900, '#B88A98', 0) + `<rect x="-400" y="860" width="2720" height="500" fill="#6A5660"/><path d="M-400 860 H2320" stroke="#4A3A44" stroke-width="6"/>`;
  g += `<path d="M700 870 L780 720 L840 780 L900 660 L980 760 L1060 700 L1140 800 L1240 740 L1320 870 Z" fill="#1E1A1E" ${snK(6)}/>` + [[820, 760], [960, 700], [1100, 760], [1240, 790]].map(([x, y], i) => `<path d="M${x} ${y} l${30 + 10 * i} -40" stroke="#141414" stroke-width="12" stroke-linecap="round"/>`).join('');
  g += Array.from({ length: 10 }, (_, i) => { const u = ((t - s0) * 0.12 + i / 10) % 1; return `<circle cx="${f1(760 + i * 60 + 60 * Math.sin(t * 0.7 + i))}" cy="${f1(760 - u * 760)}" r="${f1(60 + 120 * u)}" fill="#8A7A88" opacity="${f1(0.45 * (1 - u))}"/>`; }).join('');
  // 그림자가 연기 속에서 일어선다
  const km = emE(t, tMan - 0.3, tMan + 0.5), shx = 1430, shy = 955;
  g += fcShadow(shx, shy + 160 * (1 - km), 1.05, t, km, { grin: emE(t, tMan, tCome) });
  g += gfRing(t, tCome, shx, shy - 400, 60, 460, '#A68CFF', 12, 0.5) + roChip(shx, 300, '인생을 뒤집는 남자', gfIn(t, tCome + 0.15), { fs: 40, bg: '#E6DCFF' });
  // 제로(작은 가방) + 발치에 내려앉은 할부 꼬리표
  const zx = 430, zy = 955, zs = 0.95, ex = t < tAsh ? 'z충격' : t < tMan ? 'z멍' : 'z소름';
  g += shadow(zx, zy + 2, 96, 0.4) + fcZ({ t, seed: 8, x: zx, y: zy, s: zs, turn: t < tMan ? 0.3 : 0.6, look: t < tMan ? [0.9, 0.1] : [1, -0.3], ex: emEx(ex), pose: A2.pose({ hR: [292, 400] }) });
  const hx = zx + 92 * zs, hy = zy - 160 * zs; g += `<path d="M${f1(hx - 20)} ${f1(hy + 6)} Q${f1(hx)} ${f1(hy - 20)} ${f1(hx + 20)} ${f1(hy + 6)}" fill="none" ${snK(6)}/><rect x="${f1(hx - 60)}" y="${f1(hy + 6)}" width="120" height="96" rx="12" fill="#7A5A3E" ${snK(6)}/><path d="M${f1(hx - 60)} ${f1(hy + 40)} H${f1(hx + 60)}" stroke="#5A3E28" stroke-width="5"/>`;
  g += `<g transform="translate(${zx - 210} 880) rotate(-6)">${roChip(0, 0, '할부 잔여: 36개월', 1, { fs: 30, bg: '#E8D27A' })}</g>`;
  // 인생 카드: 뒤집힌다
  const kl = gfIn(t, tLife - 0.1), fk = clamp((t - tFlip) / 0.45, 0, 1), sy = Math.max(0.05, Math.abs(Math.cos(fk * Math.PI))), back = fk > 0.5;
  if (kl > 0.01) g += `<g transform="translate(${zx + 40} 300) rotate(${f1(back ? 180 * easeInOut(fk) - 180 : 0)}) scale(${f1(kl * sy)} ${f1(kl)})"><rect x="-150" y="-90" width="300" height="180" rx="18" fill="${back ? '#2A2244' : '#F4ECD8'}" stroke="${back ? '#A68CFF' : '#141414'}" stroke-width="7"/>${back ? dzT(0, 26, '? ? ?', 70, '#E6DCFF') : dzT(0, 20, '내 인생', 56, '#2A2418')}</g>`;
  const [ax, ay] = gfAbove(zx, zy, zs, 0, -60); g += gfEmote(t, tAsh + 0.1, ax, ay, 'shock', { hold: 0.8 });
  return { g, cam: [lerp(900, 960, emE(t, tMan - 0.3, tCome)), 540, lerp(1.06, 1, emE(t, tMan - 0.3, tCome))] }; };

/* h10: 왜 폭력과 파괴로? — 필름 띠의 칸이 주먹 · 폭발로 채워진다. 감독은 이름표만 */
EM.fcwhy = (t, lt, a) => { const s0 = emS0('fcwhy'), L10 = emL1('h10');
  const tWhy = dzAt('h10', ['도대체', '왜'], 0.05), tDir = dzAt('h10', ['핀처', '감독'], 0.28), tVio = dzAt('h10', ['폭력'], 0.6), tDes = dzAt('h10', ['파괴'], 0.7), tFill = dzAt('h10', ['채워'], 0.82);
  let g = fcBg('#6A2A2C') + `<rect x="160" y="300" width="1600" height="440" fill="#F3E6CA" opacity=".18"/>` + [0, 1].map(side => `<g transform="translate(${side ? 1920 : 0} 0) scale(${side ? -1 : 1} 1)"><path d="M-100 -40 H300 Q240 300 280 600 Q230 820 300 1120 H-100 Z" fill="#C8323A" ${snK(7)}/>${[60, 140, 220].map(x => `<path d="M${x} -40 Q${x - 30} 400 ${x + 10} 1120" stroke="#8A1E26" stroke-width="10" fill="none"/>`).join('')}</g>`).join('') + `<path d="M-100 -40 H2020 V70 Q960 130 -100 70 Z" fill="#A82830" ${snK(7)}/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${120 + i * 210} 1080 v-110 q0 -30 30 -30 h120 q30 0 30 30 v110" fill="#8A2A30" ${snK(6)}/>`).join('');
  const sx = -((t - s0) * 14), FY = 520;
  g += `<g transform="translate(${f1(sx)} 0)"><rect x="-200" y="${FY - 170}" width="2600" height="340" fill="#1E1C22" ${snK(6)}/>` + Array.from({ length: 34 }, (_, i) => `<rect x="${-180 + i * 78}" y="${FY - 152}" width="40" height="26" rx="5" fill="#0A0A0C"/><rect x="${-180 + i * 78}" y="${FY + 126}" width="40" height="26" rx="5" fill="#0A0A0C"/>`).join('');
  const fr = [['폭력', tVio], ['파괴', tDes], ['?', tFill], ['?', tFill + 0.25]];
  fr.forEach(([lab, tf], i) => { const x = 330 + i * 420, k = gfIn(t, tf); g += `<rect x="${x - 180}" y="${FY - 110}" width="360" height="220" rx="8" fill="#2A2830" stroke="#3A3842" stroke-width="4"/>`;
    if (k > 0.01) { const ic = i === 0 ? `<circle cx="0" cy="-10" r="56" fill="#F4ECD8" ${snK(6)}/><path d="M-30 -40 Q-30 -60 -10 -60 M0 -40 Q0 -62 20 -60 M30 -36 Q32 -56 46 -50" stroke="#141414" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-56 -10 H-90 M-56 10 H-96" stroke="#FFE14A" stroke-width="8" stroke-linecap="round"/>`
        : i === 1 ? `<path d="${Array.from({ length: 16 }, (_, j) => { const an = j * Math.PI / 8, rr = j % 2 ? 30 : 74; return `${j ? 'L' : 'M'}${f1(Math.cos(an) * rr)} ${f1(Math.sin(an) * rr - 10)}`; }).join(' ')} Z" fill="#FF8A3A" ${snK(5)}/>` : dzT(0, 30, '?', 120, '#A68CFF');
      g += `<g transform="translate(${x} ${FY}) scale(${f1(k)})">${ic}${dzT(0, 92, i < 2 ? lab : '', 34, '#F4ECD8')}</g>`; } });
  g += `</g>`;
  g += roChip(960, 830, '감독 데이빗 핀처', gfIn(t, tDir), { fs: 40, bg: '#F4ECD8' });
  const kw = gfIn(t, tWhy); if (kw > 0.01) g += `<g transform="translate(860 200) scale(${f1(kw)})">${dzBrush(0, 40, '왜', 180, '#F4ECD8')}</g>`;
  const kq = gfIn(t, L10.t1 - 0.3); if (kq > 0.01) g += `<g transform="translate(1060 200) scale(${f1(kq)})">${dzBrush(0, 40, '?', 180, '#FFB03A')}</g>`;
  const sh = gfShake(t, tVio, 10, 0.25), sh2 = gfShake(t, tDes, 14, 0.3);
  return { g, cam: [960 + sh[0] + sh2[0], 540 + sh[1] + sh2[1], 1] }; };

/* h11: 보드리야르와 융이 제로의 머릿속을 해부한다 — 위층(착한 회사원) / 지하실(갇힌 그림자) */
EM.fcphil = (t, lt, a) => { const s0 = emS0('fcphil'), L11 = emL1('h11');
  const tB = dzAt('h11', ['보드리야르', '보드리', '장'], 0.08), tJ = dzAt('h11', ['융'], 0.2), tCut = dzAt('h11', ['해부', '해보'], 0.36), tTy = dzAt('h11', ['타일러'], 0.44), tMad = dzAt('h11', ['폭력광', '미친'], 0.52), tNot = dzAt('h11', ['아니라'], 0.58), tSup = dzAt('h11', ['억눌려', '억눌'], 0.74), tDang = dzAt('h11', ['위험'], 0.84), tNat = dzAt('h11', ['본성'], 0.9);
  let g = fcBg('#EADFC8') + [80, 1520].map(x => `<rect x="${x}" y="130" width="320" height="700" rx="8" fill="#9A6A42" ${snK(7)}/>` + [0, 1, 2, 3].map(r => `<path d="M${x} ${300 + r * 170} H${x + 320}" stroke="#141414" stroke-width="7"/>` + Array.from({ length: 7 }, (_, i) => `<rect x="${x + 18 + i * 42}" y="${300 + r * 170 - 120 + (i % 3) * 8}" width="32" height="${120 - (i % 3) * 8}" rx="4" fill="${['#C8501B', '#2E5C9A', '#3E7A4A', '#E8B84A', '#7A4A8A'][(i + r) % 5]}" ${snK(3)}/>`).join('')).join('')).join('') + `<rect x="-400" y="860" width="2720" height="500" fill="#B88A5E"/><path d="M-400 860 H2320" stroke="#8A623C" stroke-width="6"/>`;
  // 머리 단면 그림
  const kh = gfIn(t, s0 + 0.25, 2.4, 0.5), op = emE(t, tCut - 0.1, tCut + 0.5), HX = 960, HY = 450, R = 320;
  if (kh > 0.01) { let inn = `<clipPath id="fcHead"><circle cx="0" cy="0" r="${R}"/></clipPath><g clip-path="url(#fcHead)"><rect x="-${R}" y="-${R}" width="${2 * R}" height="${R + 30}" fill="#DCE6CC"/><rect x="-${R}" y="30" width="${2 * R}" height="${R}" fill="#6A5478"/>` +
      `<path d="M-${R} 30 H${R}" stroke="#141414" stroke-width="10"/>` + snMini(-10, -16, 1.1, { col: '#F4F4F8', arm: 0.2 }) + `<rect x="-120" y="-20" width="240" height="40" rx="6" fill="#C9B391" ${snK(5)}/>` +
      `<g opacity="${f1(op)}">${dzT(0, -210, '위층 · 착한 회사원', 30, '#3A4A30', { w: 800 })}</g>`;
    const push = dzBump(t, tSup, tSup + 0.15, tSup + 0.5, tSup + 1.2) + 0.4 * Math.max(0, Math.sin(t * 9)) * (t > tSup ? 1 : 0);
    inn += fcShadow(20, 290, 0.48, t, op, { grin: 1 }) + Array.from({ length: 9 }, (_, i) => `<path d="M${-200 + i * 50} 50 V${R}" stroke="#7A7A88" stroke-width="10" transform="translate(${f1((i % 2 ? 1 : -1) * 3 * push)} 0)"/>`).join('') + `<path d="M-220 60 H220" stroke="#7A7A88" stroke-width="12"/>` + `<g opacity="${f1(op)}">${dzT(-160, 110, '지하실', 30, '#E6DCFF', { w: 800 })}</g></g>`;
    if (op < 0.99) inn += `<g opacity="${f1(1 - op)}"><circle cx="0" cy="0" r="${R}" fill="#FFFFFF"/><circle cx="-62" cy="20" r="18" fill="#141414"/><circle cx="62" cy="20" r="18" fill="#141414"/><path d="M-26 110 Q0 122 26 110" fill="none" ${snK(8)}/></g>`;      // 해부 전: 제로의 큰 얼굴
    inn += `<circle cx="0" cy="0" r="${R}" fill="none" ${snK(12)}/><path d="M-${R + 30} 30 H${R + 30}" stroke="#FFE14A" stroke-width="6" stroke-dasharray="14 12" opacity="${f1(op)}"/>`;
    g += `<g transform="translate(${HX} ${HY}) scale(${f1(kh)})">${inn}</g>`; }
  g += roStamp(HX + 40, HY + 200, 0.9, '미친 폭력광', clamp((t - tMad) / 0.3, 0, 1) * (1 - emE(t, tSup - 0.2, tSup)), '#E5484D', -8, '#FFF0EE') + roX(HX + 40, HY + 200, 0.6, clamp((t - tNot) / 0.3, 0, 1) * (1 - emE(t, tSup - 0.2, tSup)));
  g += roChip(HX, 870, '억눌린 본성', gfIn(t, tNat - 0.1), { fs: 44, bg: '#E6DCFF' }) + gfRing(t, tDang, HX, HY + 180, 60, 380, '#A68CFF', 12, 0.5);
  // 철학자 둘(고인 → 스틱맨 + 이름표)
  const kb = gfIn(t, tB - 0.25, 2.4, 0.5), bxx = lerp(-200, 250, clamp(kb, 0, 1.03)), kj = gfIn(t, tJ - 0.25, 2.4, 0.5), jx = lerp(2120, 1670, clamp(kj, 0, 1.03)), ps = 0.74, py = 955;
  if (kb > 0.01) g += shadow(bxx, py + 2, 70, 0.35) + fcBaud({ t, seed: 11, x: bxx, y: py, s: ps, turn: 0.4, look: [0.9, -0.3], ex: emEx('z의심'), pose: A2.pose({}), headFx: FC_BAUD }) + roChip(bxx, py - 610 * ps, '장 보드리야르 · 철학자', gfIn(t, tB + 0.1), { fs: 30 });
  if (kj > 0.01) g += shadow(jx, py + 2, 70, 0.35) + fcJung({ t, seed: 12, x: jx, y: py, s: ps, turn: -0.4, look: [-0.9, -0.3], ex: emEx('z의심'), pose: A2.pose({}), headFx: FC_JUNG }) + roChip(jx, py - 610 * ps, '칼 융 · 심리학자', gfIn(t, tJ + 0.1), { fs: 30 });
  const sh = gfShake(t, tSup, 8, 0.3); return { g, cam: [960 + sh[0], 540 + sh[1], lerp(1, 1.04, emE(t, tSup, L11.t1))] }; };

/* h12: 제목 카드(채널 이름은 여기에만) */
EM.fctitle = (t, lt, a) => { const s0 = emS0('fctitle'), t1 = s0 + 0.3, t2 = s0 + 0.85, t3 = s0 + 1.45, t4 = s0 + 1.85;
  const ink = (tk, inner) => t < tk ? '' : `<g transform="translate(960 0) scale(${f1((1 + 0.35 * (1 - clamp((t - tk) / 0.12, 0, 1))) * 100) / 100}) translate(-960 0)" opacity="${f1(clamp((t - tk) / 0.08, 0, 1))}">${inner}</g>`;
  let g = fcBg('#4A1418') + `<circle cx="960" cy="470" r="760" fill="#8A2A2E" opacity=".55"/>` + fcScratch(t, 5, 0.35) + ink(t1, dzBrush(960, 380, '필요도 없는 물건을 사려고', 92, '#F4ECD8')) + ink(t2, dzBrush(960, 560, '싫어하는 일을 하는 어른들', 118, '#F4ECD8'));
  if (t >= t3) g += dzT(960, 690, '『파이트 클럽』 × 칼 융 · 보드리야르', 46, '#D8C9A2', { serif: 1, w: 700, op: clamp((t - t3) / 0.3, 0, 1) });
  if (t >= t4) g += `<g transform="translate(1500 820) rotate(-4) scale(${f1((1 + 1.2 * (1 - clamp((t - t4) / 0.12, 0, 1))) * 100) / 100})"><rect x="-150" y="-46" width="300" height="88" rx="10" fill="#C8201B"/>${dzT(0, 16, '제로의 세계', 44, '#FFF6E0', { ls: 4 })}</g>`;
  const sh = [gfShake(t, t1, 10, 0.25), gfShake(t, t2, 14, 0.3)].reduce((p, q) => [p[0] + q[0], p[1] + q[1]], [0, 0]); return { g, cam: [960 + sh[0], 540 + sh[1], 1] }; };
