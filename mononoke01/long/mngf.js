/* 모노노케 히메 편 — 밝은 한지 위 수묵 · 담채. 접두사 mn. 도입(h) 장면 + 공통 도우미.
   작품의 인물 · 장면 구도는 그리지 않는다(AGENTS 1번): 우리 스틱맨 + 역할 표시 하나(붕대 감은 오른팔 · 머리의 잎 하나 · 쇠망치).
   검은 화면 없음(AGENTS 6번): 먹은 밝은 한지 위에서만 번진다. */
const mnA = dzAt;
const MN = { ink: '#23262B', ink2: '#4A525C', ink3: '#8C96A0', paper: '#F3EEE3', paper2: '#EAE3D3', red: '#B8322A', warm: '#E8833A', ember: '#FFB35C', emer: '#2F8A68', emer2: '#9FD6BC', slate: '#D7DFE8' };
const mnK = (w, c = MN.ink) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const mnBg = fill => `<rect x="-700" y="-700" width="3320" height="2480" fill="${fill}"/>`;
const mnTx = (x, y, s, fs, fill = MN.ink, o = {}) => dzT(x, y, s, fs, fill, Object.assign({ serif: true, w: 700 }, o));
const mnLerpC = gfMix;

/* ---------- defs ---------- */
const MN_RG = [['mnRg0', '#3E4A58'], ['mnRg1', '#5E6E80'], ['mnRg2', '#8797A8'], ['mnRg3', '#AAB7C4'], ['mnRgW', '#7A4A2A'], ['mnRgG', '#1F6B50'], ['mnRgG2', '#4E9C7C'], ['mnRgK', '#555A60']];
const mnDefs = () => MN_RG.map(([id, c]) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".92"/><stop offset=".35" stop-color="${c}" stop-opacity=".55"/><stop offset=".8" stop-color="${c}" stop-opacity=".12"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>`).join('') +
  `<radialGradient id="mnMistG"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".9"/><stop offset=".6" stop-color="#FFFFFF" stop-opacity=".45"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>` +
  `<radialGradient id="mnInkG"><stop offset="0" stop-color="${MN.ink}" stop-opacity=".9"/><stop offset=".55" stop-color="${MN.ink}" stop-opacity=".55"/><stop offset="1" stop-color="${MN.ink}" stop-opacity="0"/></radialGradient>` +
  `<radialGradient id="mnGlowG"><stop offset="0" stop-color="#FFC56E" stop-opacity=".9"/><stop offset=".5" stop-color="#FF9A48" stop-opacity=".35"/><stop offset="1" stop-color="#FF9A48" stop-opacity="0"/></radialGradient>` +
  `<radialGradient id="mnSmokeG"><stop offset="0" stop-color="#9A9590" stop-opacity=".55"/><stop offset=".6" stop-color="#B5B0AA" stop-opacity=".28"/><stop offset="1" stop-color="#C8C3BC" stop-opacity="0"/></radialGradient>` +
  `<radialGradient id="mnRedG"><stop offset="0" stop-color="#C8463C" stop-opacity=".75"/><stop offset="1" stop-color="#C8463C" stop-opacity="0"/></radialGradient>` +
  `<radialGradient id="mnLeafG"><stop offset="0" stop-color="#2E7F5E" stop-opacity=".95"/><stop offset=".7" stop-color="#2E7F5E" stop-opacity=".6"/><stop offset="1" stop-color="#2E7F5E" stop-opacity="0"/></radialGradient>` +
  `<linearGradient id="mnSoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9C7A6"/><stop offset="1" stop-color="#C9B28A"/></linearGradient>` +
  `<filter id="mnBw"><feColorMatrix type="saturate" values="0"/></filter>` +
  `<filter id="mnSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>` +
  `<filter id="mnBlur8" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8"/></filter>` +
  [2, 4, 7, 11, 16].map((d, i) => `<filter id="mnBlur${i}" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="${d}"/></filter>`).join('') +
  `<linearGradient id="mnNightG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A68B8"/><stop offset="1" stop-color="#93ABDD"/></linearGradient>` +
  `<linearGradient id="mnDawnG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F9D8B4"/><stop offset=".55" stop-color="#FCEBD2"/><stop offset="1" stop-color="#EAF1DE"/></linearGradient>` +
  `<clipPath id="mnPCard"><rect x="-150" y="-170" width="300" height="230" rx="12"/></clipPath>`;

/* ---------- 산 · 안개 · 먹 ---------- */
const _mnRidge = {};
// 부드러운 능선(위쪽 가장자리) 경로. 같은 seed면 같은 모양(캐시)
function mnRidge(seed, y0, amp, o = {}) { const key = [seed, y0, amp, o.peak || 0, o.step || 70].join('|'); if (_mnRidge[key]) return _mnRidge[key];
  const x0 = -800, x1 = 2720, st = o.step || 70, pts = [];
  for (let x = x0, i = 0; x <= x1; x += st, i++) { const n = hash(seed * 13.7 + i * 0.91) * 0.6 + hash(seed * 3.1 + Math.floor(i / 3) * 2.3) * 0.4; const pk = o.peak ? Math.exp(-(((x - o.peak[0]) / o.peak[1]) ** 2)) * o.peak[2] : 0; pts.push([x, y0 - amp * n - pk]); }
  let d = `M${x0} 1800 L${pts[0][0]} ${f1(pts[0][1])}`;
  for (let i = 1; i < pts.length; i++) { const p = pts[i - 1], q = pts[i]; d += ` Q${f1(p[0])} ${f1(p[1])} ${f1((p[0] + q[0]) / 2)} ${f1((p[1] + q[1]) / 2)}`; }
  d += ` L${x1} 1800 Z`; return (_mnRidge[key] = d); }
const mnHills = (layers, dx = 0) => layers.map(([seed, y0, amp, grad, op, par, o]) => `<path d="${mnRidge(seed, y0, amp, o || {})}" fill="url(#${grad})" opacity="${op}" transform="translate(${f1(dx * (par || 0))} 0)"/>`).join('');
const mnMist = (x, y, w, h, op = 1) => op <= 0.01 ? '' : `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(w)}" ry="${f1(h)}" fill="url(#mnMistG)" opacity="${f1(op)}"/>`;
const mnMists = (t, list) => list.map(([x, y, w, h, sp, op]) => mnMist(((x + t * sp) % 3200 + 3200) % 3200 - 700, y, w, h, op)).join('');
// 먹 번짐: 가장자리가 울퉁불퉁한 덩어리. k = 퍼진 정도(0~1)
function mnBlot(x, y, r, k, seed = 1, o = {}) { if (k <= 0.01) return ''; const n = 22, R = r * k; let d = '';
  for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, rr = R * (0.78 + 0.32 * hash(seed + i * 1.7) + 0.06 * Math.sin((o.t || 0) * 1.3 + i)); d += (i ? ' L' : 'M') + f1(x + Math.cos(a) * rr) + ' ' + f1(y + Math.sin(a) * rr * (o.sy || 1)); }
  return `<path d="${d} Z" fill="${o.fill || 'url(#mnInkG)'}" opacity="${f1(o.op == null ? 1 : o.op)}"/>`; }
const mnSun = (x, y, r, col = '#FBE7C2', op = 1) => `<circle cx="${x}" cy="${y}" r="${r * 1.9}" fill="url(#mnMistG)" opacity="${f1(op * 0.7)}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="${f1(op)}"/>`;

/* ---------- 나무 · 숲 ---------- */
// 수묵 소나무: 줄기 + 층층 가지(번진 붓질)
function mnPine(x, y, h, col = MN.ink2, op = 1, seed = 1, sway = 0) { let g = `<g opacity="${f1(op)}" transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(sway)})"><path d="M0 0 Q${f1(-6 + 10 * hash(seed))} ${f1(-h * 0.5)} ${f1(4 * hash(seed + 2))} ${-h}" ${mnK(Math.max(3, h * 0.035), col)} fill="none"/>`;
  for (let i = 0; i < 5; i++) { const yy = -h * (0.35 + i * 0.15), w = h * (0.34 - i * 0.055) * (0.85 + 0.3 * hash(seed + i)), dir = i % 2 ? 1 : -1;
    g += `<ellipse cx="${f1(dir * w * 0.25)}" cy="${f1(yy)}" rx="${f1(w)}" ry="${f1(h * 0.055)}" fill="${col}" opacity=".78"/>`; }
  return g + `</g>`; }
// 넓은잎나무: 줄기 + 잎 덩어리
function mnTree(x, y, h, col = MN.emer, op = 1, seed = 1, sway = 0, trunk = '#5B4636') { let g = `<g opacity="${f1(op)}" transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(sway)})"><path d="M${f1(-h * 0.045)} 0 L${f1(-h * 0.02)} ${f1(-h * 0.62)} L${f1(h * 0.02)} ${f1(-h * 0.62)} L${f1(h * 0.045)} 0 Z" fill="${trunk}"/>`;
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 + seed, rr = h * 0.16 * (0.7 + 0.5 * hash(seed + i * 3)), cx = Math.cos(a) * h * 0.18, cy = -h * 0.72 + Math.sin(a) * h * 0.13;
    g += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(rr)}" fill="${col}" opacity="${f1(0.55 + 0.3 * hash(seed + i))}"/>`; }
  return g + `<circle cx="0" cy="${f1(-h * 0.74)}" r="${f1(h * 0.2)}" fill="${col}" opacity=".85"/></g>`; }
const mnStump = (x, y, s = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M-30 0 L-24 -34 L24 -34 L30 0 Z" fill="#8A6A4E" ${mnK(4)}/><ellipse cx="0" cy="-34" rx="24" ry="8" fill="#D9B98E" ${mnK(4)}/><path d="M-10 -34 A10 4 0 0 0 10 -34" fill="none" stroke="#8A6A4E" stroke-width="2"/></g>`;
// 연기 기둥(위로 오르며 흩어짐)
const mnSmoke = (t, x, y, s = 1, n = 6, seed = 1) => Array.from({ length: n }, (_, i) => { const ph = ((t * 0.18 + i / n + hash(seed + i) * 0.2) % 1), r = (30 + 70 * ph) * s;
  return `<circle cx="${f1(x + Math.sin(ph * 4 + i) * 26 * s + ph * 80 * s)}" cy="${f1(y - ph * 380 * s)}" r="${f1(r)}" fill="url(#mnSmokeG)" opacity="${f1((1 - ph) * 0.9)}"/>`; }).join('');

/* ---------- 마을 (타타라바 역 · 고향 마을) ---------- */
const mnPalisade = (x0, x1, y, h = 120, col = '#8A6A4E') => { let g = ''; for (let x = x0; x <= x1; x += 26) { const hh = h * (0.9 + 0.2 * hash(x)); g += `<path d="M${x - 11} ${y} L${x - 11} ${f1(y - hh)} L${x} ${f1(y - hh - 18)} L${x + 11} ${f1(y - hh)} L${x + 11} ${y} Z" fill="${col}" ${mnK(3)}/>`; } return g; };
const mnHut = (x, y, w, h, roof = '#9C8A6A', wall = '#E6D8BC') => `<g transform="translate(${f1(x)} ${f1(y)})"><rect x="${f1(-w / 2)}" y="${f1(-h)}" width="${w}" height="${h}" fill="${wall}" ${mnK(4)}/><rect x="-14" y="${f1(-h * 0.6)}" width="28" height="${f1(h * 0.6)}" fill="#7A5E44" ${mnK(3)}/><path d="M${f1(-w / 2 - 26)} ${f1(-h)} L0 ${f1(-h - w * 0.42)} L${f1(w / 2 + 26)} ${f1(-h)} Z" fill="${roof}" ${mnK(4)}/></g>`;
const mnFurnace = (t, x, y, s = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><circle cx="0" cy="-60" r="${f1(170 + 8 * Math.sin(t * 5))}" fill="url(#mnGlowG)" opacity=".9"/><rect x="-110" y="-150" width="220" height="150" fill="#B9A58A" ${mnK(5)}/><path d="M-140 -150 L0 -230 L140 -150 Z" fill="#7E6A54" ${mnK(5)}/><rect x="40" y="-280" width="40" height="110" fill="#8F7D68" ${mnK(4)}/><rect x="-46" y="-90" width="92" height="90" rx="40" fill="#FF9A48" ${mnK(4)}/><path d="M-30 0 Q-20 ${f1(-40 - 10 * Math.sin(t * 9))} 0 -64 Q20 ${f1(-40 - 10 * Math.cos(t * 8))} 30 0 Z" fill="#FFE08A"/></g>`;

/* ---------- 인물 (우리 디자인) ---------- */
// 아시타카 역: 제로 + 회청 여행옷. 표시 = 오른 아래팔의 흰 붕대 + 번지는 먹 얼룩
const mnBand = (ink = 0.6, t = 0) => ({ follow: true, svg: `<g><rect x="-60" y="-17" width="48" height="34" rx="9" fill="#F8F4EA" ${mnK(5)}/><path d="M-52 -15 L-46 15 M-40 -16 L-34 16 M-28 -16 L-22 16" stroke="#B8B0A0" stroke-width="3"/>` +
  (ink > 0.01 ? `<g opacity="${f1(ink)}"><path d="M-58 -4 Q-70 ${f1(-14 + 4 * Math.sin(t * 3))} -82 ${f1(-6 + 5 * Math.sin(t * 2.4))} M-58 6 Q-72 ${f1(14 + 4 * Math.cos(t * 2.8))} -86 ${f1(10 + 4 * Math.sin(t * 3.1))}" fill="none" stroke="#2A2420" stroke-width="5" stroke-linecap="round"/><ellipse cx="-36" cy="0" rx="14" ry="9" fill="#2A2420" opacity=".55"/></g>` : '') + `</g>` });
const mnTrav = emC({ vest: '#6F86A0', vshade: 'rgba(20,40,70,0.22)' });
const mnTraveler = (o, ink = 0.6, band = true) => mnTrav(Object.assign(band ? { holdL: mnBand(ink, o.t || 0) } : {}, o));      // 붕대는 화면 왼쪽 팔 = 정면을 본 인물의 오른팔(다른 눈 지적). band = false: 저주를 받기 전
// 산 역: 우리 젊은 여성 + 연초록 옷. 표시 = 머리에 꽂은 초록 잎 하나
const MN_SAN_HAIR = `<path d="M86 156 Q90 60 200 54 Q310 60 314 156 Q292 100 240 96 Q200 120 160 98 Q110 104 86 156 Z" fill="#3B2A22" stroke="#141414" stroke-width="6" stroke-linejoin="round"/><g transform="translate(286 86) rotate(28)"><path d="M0 0 Q26 -30 62 -6 Q30 22 0 0 Z" fill="#5FB37A" stroke="#141414" stroke-width="5" stroke-linejoin="round"/><path d="M4 -1 Q30 -6 58 -6" fill="none" stroke="#2F6B45" stroke-width="3"/></g>`;
const mnSan = emC({ vest: '#8DC08E', vshade: 'rgba(30,80,50,0.2)', lashes: true, longHair: '#3B2A22', hairFront: MN_SAN_HAIR });
// 에보시 역: 우리 여성 + 쪽빛 옷 + 단발. 표시 = 쇠망치
const MN_EBO_HAIR = `<path d="M80 200 Q70 56 200 50 Q330 56 320 200 Q318 236 296 246 Q300 170 270 116 Q200 132 130 116 Q100 170 104 246 Q82 236 80 200 Z" fill="#33262A" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>`;
const mnEbo = emC({ vest: '#46598A', vshade: 'rgba(20,30,70,0.25)', lashes: true, hairFront: MN_EBO_HAIR });
const MN_HAMMER = { rot: -70, svg: `<g><rect x="-6" y="-92" width="12" height="96" rx="4" fill="#8A6A4E" ${mnK(4)}/><rect x="-26" y="-112" width="52" height="26" rx="5" fill="#6F7884" ${mnK(4)}/></g>` };
const mnEboH = o => mnEbo(Object.assign({ holdR: MN_HAMMER }, o));
// 타타라바 사람들
const MN_BUN = `<path d="M92 150 Q96 62 200 56 Q304 62 308 150 Q280 104 200 100 Q120 104 92 150 Z" fill="#4A3426" stroke="#141414" stroke-width="6" stroke-linejoin="round"/><circle cx="200" cy="44" r="30" fill="#4A3426" stroke="#141414" stroke-width="6"/>`;
const mnWorker = emC({ vest: '#E8945A', vshade: 'rgba(120,50,0,0.2)', lashes: true, hairFront: MN_BUN });
const MN_WRAP = `<path d="M84 150 Q200 120 316 150 L316 176 Q200 146 84 176 Z" fill="#F4EFE4" stroke="#141414" stroke-width="5" stroke-linejoin="round"/>`;
const mnPatient = emC({ vest: '#C8B79C', vshade: 'rgba(80,60,30,0.2)', headFx: MN_WRAP });

/* ---------- 화면 표시 ---------- */
// 왼쪽 위 한지 딱지(이 편의 표시): 먹으로 그린 눈 + 장 이름. cloud 1 = 붉은 안개로 흐린 눈, 0 = 맑은 눈
function mnHud(t, label, o = {}) { const k = o.k == null ? 1 : o.k; if (k <= 0.01) return ''; const cl = o.cloud == null ? 0.75 : o.cloud, w = 92 + gfTextW(label, 30, 700) * 1.1;
  return `<g data-qa="hud" opacity="${f1(k)}" transform="translate(40 30)"><rect x="0" y="0" width="${f1(w)}" height="70" rx="6" fill="#F7F2E6" stroke="${MN.ink}" stroke-width="2.5"/><path d="M8 62 H${f1(w - 8)}" stroke="${MN.ink3}" stroke-width="1.5"/>` +
    `<g transform="translate(40 35)"><path d="M-26 0 Q0 -20 26 0 Q0 20 -26 0 Z" fill="#FFFFFF" ${mnK(3.5)}/><circle cx="0" cy="0" r="8.5" fill="${MN.ink}"/><circle cx="3" cy="-3" r="2.6" fill="#fff"/>` +
    (cl > 0.01 ? `<ellipse cx="0" cy="0" rx="${f1(28 + 3 * Math.sin(t * 1.3))}" ry="16" fill="url(#mnRedG)" opacity="${f1(cl)}"/>` : '') + `</g>` +
    mnTx(78, 45, label, 30, MN.ink, { a: 'start' }) + `</g>`; }
// 한지 딱지(세트 안의 이름 · 낱말). 번지듯 나타남
function mnTag(t, t0, x, y, text, o = {}) { if (t < t0) return ''; const k = emE(t, t0, t0 + 0.45), fs = o.size || 36, w = gfTextW(text, fs, 700) + 44, op = (o.op == null ? 1 : o.op) * k * (o.t1 ? 1 - emE(t, o.t1, o.t1 + 0.35) : 1); if (op <= 0.01) return '';
  return `<g data-qa="set" opacity="${f1(op)}" transform="translate(${f1(x)} ${f1(y + (1 - k) * 8)}) rotate(${o.rot || 0})"><rect x="${f1(-w / 2)}" y="${f1(-fs * 0.85)}" width="${f1(w)}" height="${f1(fs * 1.5)}" rx="4" fill="${o.bg || '#FBF7EE'}" stroke="${o.col || MN.ink}" stroke-width="2.5"/>` + mnTx(0, fs * 0.28, text, fs, o.col || MN.ink) + `</g>`; }
// 붉은 낙관(도장 대신)
function mnSeal(t, t0, x, y, text, o = {}) { if (t < t0) return ''; const k = gfIn(t, t0, 3.0, 0.5), fs = o.size || 40, n = [...text].length, w = fs * n * (n > 2 ? 1.02 : 1.1) + 30, h = fs * 1.45, op = o.t1 ? 1 - emE(t, o.t1, o.t1 + 0.4) : 1; if (op <= 0.01) return '';
  return `<g data-qa="set" opacity="${f1(op * 0.92)}" transform="translate(${f1(x)} ${f1(y)}) rotate(${o.rot || -4}) scale(${f1(k * 1000) / 1000})"><rect x="${f1(-w / 2)}" y="${f1(-h / 2)}" width="${f1(w)}" height="${f1(h)}" rx="6" fill="${MN.red}"/><rect x="${f1(-w / 2 + 6)}" y="${f1(-h / 2 + 6)}" width="${f1(w - 12)}" height="${f1(h - 12)}" rx="4" fill="none" stroke="#F6E9DF" stroke-width="2"/>` + mnTx(0, fs * 0.36, text, fs, '#FBF1E8', { w: 900 }) + `</g>`; }
// 먹이 번지듯 나타나는 큰 글자(흐림 → 또렷)
function mnInkText(t, t0, x, y, text, fs, o = {}) { if (t < t0) return ''; const k = emE(t, t0, t0 + (o.d || 0.9)), out = o.t1 ? 1 - emE(t, o.t1, o.t1 + (o.d1 || 0.6)) : 1, op = k * out; if (op <= 0.01) return '';
  const bl = (1 - k) * 0.9 + (1 - out) * 0.9;
  return `<g opacity="${f1(op)}"${bl > 0.25 ? ' filter="url(#mnSoft)"' : ''} data-qa="set">` + mnTx(x, y, text, fs, o.col || MN.ink, { ls: o.ls, w: o.w || 700 }) + `</g>`; }

/* =================== 도입 =================== */
// h1 · h2 새벽 안개 산길: 겹겹 먹 산 + 작은 청년이 왼쪽에서 오른쪽으로
EM.mnmist = (t, lt, a) => { const s0 = emS0('mnmist'), L2 = emL1('h2'), e = L2.t1 + 0.2, k = prog(t, s0, e);
  const tEnd = mnA('h1', ['엔딩'], 0.3), tNot = mnA('h1', ['개운'], 0.75), tDrop = mnA('h2', ['먹먹'], 0.6);
  const camx = lerp(900, 1040, k), dx = camx - 960;
  let g = mnBg('#E6ECF1') + `<rect x="-700" y="-700" width="3320" height="1300" fill="#D5DEE8"/>` + mnSun(1460, 250, 60, '#FBE3C4', 0.9);
  g += mnHills([[3, 520, 140, 'mnRg3', 0.75, 0.75, { peak: [1300, 260, 120] }], [5, 600, 170, 'mnRg2', 0.8, 0.55], [8, 700, 150, 'mnRg1', 0.85, 0.35]], dx);
  g += mnMists(t, [[200, 560, 520, 70, 18, 0.9], [1300, 640, 600, 80, 12, 0.85], [2200, 600, 480, 60, 22, 0.8]]);
  // 먹먹함: 하늘에 먹 한 방울이 떨어져 번진다
  if (t > tDrop - 0.5) { const fall = prog(t, tDrop - 0.5, tDrop), sp = emE(t, tDrop, tDrop + 2.2); g += fall < 1 ? `<circle cx="1180" cy="${f1(lerp(-40, 330, fall * fall))}" r="9" fill="${MN.ink}"/>` : mnBlot(1180, 330, 230, sp, 4, { t, op: 0.5 * (1 - 0.35 * sp), sy: 0.7 }); }
  // 길(능선)과 청년
  g += `<path d="${mnRidge(11, 820, 60)}" fill="url(#mnRg0)" opacity=".9"/><path d="M-700 820 Q400 790 960 806 Q1500 822 2620 792" fill="none" stroke="#5A6470" stroke-width="5" opacity=".6"/>`;
  const x = lerp(260, 1660, k), w = gfWalk(x, 0.7, 0.05);
  const up = emE(t, tDrop - 0.6, tDrop + 0.2);
  g += gfActor(o => mnTraveler(o, 0.55), { t, seed: 3, x, y: 812, s: 0.34, turn: lerp(0.55, 0.2, up), look: [lerp(0.8, 0.3, up), lerp(0, -0.9, up)], ex: emEx('z멍'), pose: w.pose }, { dy: w.dy, sy: w.sy });      // 먹먹한 새벽길: 웃지 않는다. 먹 방울에서 하늘을 올려다봄
  g += mnMists(t, [[600, 880, 700, 70, 30, 0.75], [1700, 900, 650, 60, 26, 0.7]]);
  let ui = mnHud(t, '서장 · 저주를 품은 청년', { k: emE(t, s0 + 0.6, s0 + 1.4), cloud: 0.75 });
  ui += mnSeal(t, tEnd, 1560, 470, '끝', { size: 44, t1: tNot + 0.4, rot: -6 });
  const zin = emE(t, tDrop - 1.2, tDrop + 1.5);      // 먹먹함: 청년과 번지는 먹을 한 화면에 담도록 다가감
  return { g, over: ui, cam: [lerp(camx, (x + 1180) / 2, zin), lerp(540, 600, zin), lerp(lerp(1.0, 1.035, k), 1.45, zin)] }; };

// h3 오른팔 클로즈업: 붕대 사이 먹 무늬가 꿈틀
EM.mnarm = (t, lt, a) => { const s0 = emS0('mnarm'), L = emL1('h3'), tArm = mnA('h3', ['오른'], 0.55), wake = emE(t, tArm, tArm + 1.2);
  let g = mnBg('#EFE9DC') + mnHills([[21, 520, 120, 'mnRg3', 0.45, 0], [22, 640, 120, 'mnRg2', 0.35, 0]]) + mnMist(960, 600, 1200, 160, 0.8);
  const br = 6 * Math.sin(t * 1.6), hx = 1120, hy = 520 + br, ex = 260, ey = 1180;
  g += `<path d="M${ex} ${ey} L${hx - 70} ${f1(hy + 40)}" ${mnK(46)} fill="none"/><path d="M${ex} ${ey} L${hx - 70} ${f1(hy + 40)}" stroke="#FFFFFF" stroke-width="26" stroke-linecap="round" fill="none"/>`;
  // 붕대: 손목 쪽 아래팔에 감김
  const ang = Math.atan2(hy + 40 - ey, hx - 70 - ex) * 180 / Math.PI;
  g += `<g transform="translate(${hx - 70} ${f1(hy + 40)}) rotate(${f1(ang)})"><rect x="-330" y="-40" width="300" height="80" rx="18" fill="#F8F4EA" ${mnK(7)}/>` + [0, 1, 2, 3, 4, 5].map(i => `<path d="M${-316 + i * 48} -38 L${-288 + i * 48} 38" stroke="#BDB4A3" stroke-width="5"/>`).join('');
  // 먹 무늬: 붕대 틈에서 꿈틀(오른팔 낱말에서 깨어남)
  const wv = (i, ph) => `M${-300 + i * 56} ${f1(-4 + 18 * Math.sin(t * 2.2 + ph))} Q${-280 + i * 56} ${f1(-26 + 10 * Math.sin(t * 3 + ph))} ${-256 + i * 56} ${f1(2 + 14 * Math.cos(t * 2.6 + ph))}`;
  g += `<g opacity="${f1(0.35 + 0.6 * wake)}">` + [0, 1, 2, 3, 4].map(i => `<path d="${wv(i, i * 1.3)}" fill="none" stroke="#2A2420" stroke-width="${f1(7 + 3 * wake)}" stroke-linecap="round"/>`).join('') +
    `<path d="M-330 -10 Q${f1(-380 - 30 * wake)} ${f1(-30 + 8 * Math.sin(t * 2))} ${f1(-420 - 50 * wake)} ${f1(-12 + 10 * Math.sin(t * 2.3))}" fill="none" stroke="#2A2420" stroke-width="8" stroke-linecap="round" opacity="${f1(wake)}"/></g></g>`;
  g += `<circle cx="${hx}" cy="${f1(hy)}" r="86" fill="#FFFFFF" ${mnK(9)}/><path d="M${hx - 40} ${f1(hy + 30)} Q${hx} ${f1(hy + 62)} ${hx + 40} ${f1(hy + 30)}" fill="none" stroke="#D5DEE8" stroke-width="8"/>`;
  let ui = mnHud(t, '서장 · 저주를 품은 청년', { cloud: 0.75 }) + mnTag(t, tArm + 0.1, 1460, 330, '오른팔', { size: 40 });
  return { g, over: ui, cam: [960, 540, lerp(1.0, 1.06, prog(t, s0, L.t1))] }; };

// h4 재앙신 → 한 획 → 먹이 청년의 오른팔로 스며듦
EM.mncurse = (t, lt, a) => { const s0 = emS0('mncurse'), L = emL1('h4'), tGod = mnA('h4', ['재앙', '제양'], 0.12), tDown = mnA('h4', ['쓰러'], 0.3), tName = mnA('h4', ['아시타카'], 0.42), tArm = mnA('h4', ['오른'], 0.72), tCurse = mnA('h4', ['저주'], 0.85);
  let g = mnBg('#EDE6D6') + mnHills([[31, 560, 120, 'mnRg3', 0.6, 0], [32, 650, 110, 'mnRg2', 0.5, 0]]) + `<rect x="-700" y="760" width="3320" height="1000" fill="#E2D8C2"/>`;
  g += mnPalisade(-200, 420, 790, 150) + mnHut(140, 790, 160, 110) + mnHut(-60, 790, 140, 96);
  // 짐승: 형체 없는 먹 덩어리가 오른쪽에서 달려온다 → 한 획에 흩어져 웅덩이가 됨
  const run = emE(t, s0, tDown), bx = lerp(1750, 1060, run), hit = emE(t, tDown, tDown + 0.5), fade = emE(t, tDown + 0.3, tDown + 1.6);
  if (fade < 1) { const bob = 8 * Math.abs(Math.sin(t * 7)); g += mnBlot(bx, 690 - bob, 150, 1 - 0.55 * hit, 9, { t, op: 0.85 * (1 - fade), sy: 0.72 }) + mnBlot(bx + 70, 640 - bob, 70, 1 - 0.6 * hit, 3, { t, op: 0.8 * (1 - fade) });
    for (let i = 0; i < 6; i++) { const lx = bx - 90 + i * 34, sw = 14 * Math.sin(t * 9 + i * 1.4); g += `<path d="M${f1(lx)} 740 Q${f1(lx + sw)} 770 ${f1(lx + sw * 1.4)} 796" fill="none" stroke="${MN.ink}" stroke-width="10" stroke-linecap="round" opacity="${f1(0.7 * (1 - fade) * (1 - hit))}"/>`; } }
  if (t > tDown - 0.1) { const sl = emE(t, tDown - 0.1, tDown + 0.15), so = 1 - emE(t, tDown + 0.6, tDown + 1.2); g += `<path d="M${f1(lerp(880, 1300, 0))} 560 L${f1(lerp(880, 1300, sl))} ${f1(lerp(560, 820, sl))}" stroke="${MN.ink}" stroke-width="16" stroke-linecap="round" opacity="${f1(so)}"/>`;
    g += mnBlot(1080, 812, 190, emE(t, tDown + 0.2, tDown + 1.0), 5, { op: 0.45, sy: 0.18 }); }
  // 웅덩이에서 먹 한 줄기가 청년의 오른팔로
  const reach = emE(t, tArm - 0.3, tArm + 0.5), ink = emE(t, tArm, tCurse + 0.4);
  const tx = 760, P = A2.pose({ hL: [lerp(110, 80, reach), lerp(400, 370, reach)] }), hw = gfHand(tx, 880, 0.62, P.hL);      // 오른손(화면 왼쪽 팔)은 몸 바깥쪽 그대로 — 먹 줄기가 발 앞으로 돌아와 감긴다
  if (reach > 0.01) g += `<path d="M1040 812 Q${f1(lerp(1040, 760, reach))} ${f1(lerp(812, 930, reach))} ${f1(lerp(1040, hw[0] - 30, reach))} ${f1(lerp(812, hw[1] + 50, reach))} T${f1(lerp(1040, hw[0] - 4, reach))} ${f1(lerp(812, hw[1] + 6, reach))}" fill="none" stroke="#2A2420" stroke-width="9" stroke-linecap="round" opacity="${f1(0.85 * (1 - emE(t, tCurse + 0.3, tCurse + 1.0)))}"/>`;
  g += gfActor(o => mnTraveler(o, ink * 0.9, t > tArm + 0.2), { t, seed: 3, x: tx, y: 880, s: 0.62, turn: 0.45, look: t > tArm ? [0.4, 0.6] : [0.9, -0.05], ex: emEx(t > tCurse ? 'z충격' : t > tDown ? 'z결심' : 'z기본'), pose: P });
  let ui = mnHud(t, '서장 · 저주를 품은 청년', { cloud: 0.75 }) + mnTag(t, tGod + 0.1, 1450, 420, '재앙신', { t1: tDown + 0.8 }) + mnTag(t, tName, 760, 330, '아시타카', { size: 40, t1: tArm });
  const camz = lerp(1.0, 1.55, emE(t, tArm + 0.2, tCurse + 0.3)), cx = lerp(960, hw[0] + 40, emE(t, tArm + 0.2, tCurse + 0.3)), cy = lerp(540, hw[1] - 60, emE(t, tArm + 0.2, tCurse + 0.3));
  return { g, over: ui, cam: [cx, cy, camz] }; };

// h5 새벽 마을 문: 배웅하는 사람 없이 서쪽으로
EM.mngate = (t, lt, a) => { const s0 = emS0('mngate'), L = emL1('h5'), tEye = mnA('h5', ['눈으로'], 0.4), tNo = mnA('h5', ['배웅'], 0.55), tWest = mnA('h5', ['서쪽'], 0.85);
  let g = mnBg('#E9E4F0') + `<rect x="-700" y="-700" width="3320" height="1300" fill="#E2DDEE"/>` + mnSun(300, 360, 56, '#FCE0C8', 0.85);
  g += mnHills([[41, 560, 130, 'mnRg3', 0.6, 0], [42, 660, 110, 'mnRg2', 0.55, 0]]) + `<rect x="-700" y="800" width="3320" height="1000" fill="#DDD3BE"/>`;
  g += mnHut(160, 800, 170, 120) + mnHut(420, 800, 150, 104) + mnTree(-40, 800, 300, '#6E8A7C', 0.8, 3) + mnTree(560, 800, 240, '#7E9A8A', 0.7, 5);
  // 마을 문: 기둥 둘 + 가로대 + 이엉 지붕 + 양옆 울타리
  g += mnPalisade(600, 700, 800, 110) + mnPalisade(960, 1100, 800, 110) + `<rect x="712" y="640" width="30" height="160" fill="#7A5E44" ${mnK(4)}/><rect x="918" y="640" width="30" height="160" fill="#7A5E44" ${mnK(4)}/><path d="M690 646 L830 566 L970 646 Z" fill="#B59B6E" ${mnK(4)}/><path d="M716 646 L830 582 L944 646" fill="none" stroke="#8C7550" stroke-width="4"/>` +
    `<path d="M742 680 L800 700 L800 800 L742 800 Z" fill="#9C7E5C" ${mnK(4)}/><path d="M918 680 L860 700 L860 800 L918 800 Z" fill="#9C7E5C" ${mnK(4)}/>`;      // 열린 문짝 두 장 + 이엉 세모 지붕(도리이처럼 보이지 않게)
  // 아무도 없는 문 앞: 배웅 자리에 바람만
  if (t > tNo) g += `<g opacity="${f1(emE(t, tNo, tNo + 0.6) * 0.7)}">${[0, 1, 2].map(i => `<path d="M${780 + i * 28} ${f1(700 + 8 * Math.sin(t * 2 + i))} q24 -10 48 0 t48 0" fill="none" stroke="${MN.ink3}" stroke-width="4" stroke-linecap="round"/>`).join('')}</g>`;
  // 길 표지 西
  const sk = gfIn(t, tWest - 0.2); if (sk > 0.01) g += `<g transform="translate(1560 800) scale(${f1(sk)})"><rect x="-8" y="-210" width="16" height="210" fill="#7A5E44" ${mnK(4)}/><path d="M-70 -200 H60 L96 -170 L60 -140 H-70 Z" fill="#F3EBDA" ${mnK(5)}/>` + mnTx(-4, -156, '西', 40, MN.ink, { w: 900 }) + `</g>`;
  const walk = emE(t, s0 + 0.2, L.t1 + 0.2), x = lerp(830, 1420, walk), w = gfWalk(x, 0.75, 0.045);
  g += gfActor(o => mnTraveler(o, 0.6), { t, seed: 3, x, y: 870, s: 0.5, turn: t < tEye ? -0.25 : 0.55, look: t < tEye ? [-0.6, -0.1] : [0.9, -0.05], ex: emEx(t > tEye ? 'z결심' : 'z멍'), pose: walk > 0.02 && walk < 0.99 ? w.pose : A2.pose({}) }, walk > 0.02 && walk < 0.99 ? { dy: w.dy, sy: w.sy } : {});
  g += mnMists(t, [[300, 860, 600, 60, 20, 0.6]]);
  let ui = mnHud(t, '서장 · 저주를 품은 청년', { cloud: 0.75 }) + mnTag(t, tWest + 0.15, 1560, 520, '서쪽으로', { size: 36 });
  return { g, over: ui, cam: [lerp(940, 1060, prog(t, s0, L.t1)), 540, 1.02] }; };

// h6 서쪽 땅: 왼쪽 베어진 숲 · 연기 · 울타리 / 오른쪽 깊은 숲. 가운데 먹선
function mnWestLand(t, o = {}) { const cut = o.cut || 0, surge = o.surge || 0, mid = o.mid == null ? 960 : o.mid;
  let g = mnBg('#F2E6D6') + `<rect x="${mid}" y="-700" width="2400" height="2480" fill="#DDEDE3"/>`;
  g += `<rect x="-700" y="-700" width="${mid + 700}" height="2480" fill="#F6E2CC"/>` + mnHills([[51, 560, 120, 'mnRg3', 0.45, 0]]);
  g += `<rect x="-700" y="800" width="${mid + 700}" height="1000" fill="#E4D2B6"/><rect x="${mid}" y="800" width="2400" height="1000" fill="#CFE3D4"/>`;
  g += mnSmoke(t, 260, 620, 1.2, 7, 2) + mnSmoke(t, 560, 650, 0.9, 6, 7) + mnFurnace(t, 300, 800, 0.85) + mnEmbers(t, 180, 460, 700, 10, 3, 0.8) + mnPalisade(-300, 760, 800, 120);
  for (let i = 0; i < 5; i++) g += mnStump(520 + i * 90 + (i % 2) * 20, 860 + (i % 2) * 30, 0.9);
  // 오른쪽 숲(덮치는 낱말에서 왼쪽으로 몸을 기울임)
  for (let i = 0; i < 9; i++) { const x = mid + 90 + i * 120 + 30 * hash(i), h = 380 + 160 * hash(i + 9); g += mnTree(x, 820 + (i % 2) * 20, h, i % 2 ? MN.emer : '#3E9A74', 0.92, i + 2, -surge * (6 + 4 * hash(i)) + 1.2 * Math.sin(t * 1.3 + i)); }
  // 베어지는 나무
  if (cut < 1) g += mnTree(780, 830, 420, '#4E9C7C', 1, 31, -88 * emE(cut, 0, 1) * 1, '#5B4636');
  else g += mnStump(780, 830, 1.1);
  g += `<path d="M${mid} -700 V1780" stroke="${MN.ink}" stroke-width="6" opacity=".55"/>`;
  return g; }
EM.mnwest = (t, lt, a) => { const s0 = emS0('mnwest'), L = emL1('h6'), tCut = mnA('h6', ['베어', '배어'], 0.4), tPounce = mnA('h6', ['덮치는'], 0.62);
  const cut = prog(t, tCut, tCut + 0.8), surge = emE(t, tPounce, tPounce + 0.5) * (1 - 0.4 * emE(t, tPounce + 1.2, tPounce + 2));
  let g = mnWestLand(t, { cut: cut >= 1 ? 1 : cut, surge });
  // 숲의 신(멧돼지 먹 그림자) 셋이 울타리로
  if (t > tPounce - 0.2) { const r = emE(t, tPounce - 0.2, tPounce + 1.4); for (let i = 0; i < 3; i++) g += mnBoar(lerp(1500 + i * 120, 900 + i * 90, r), 830 + i * 18, 0.7 - i * 0.12, t + i, { op: 0.85, flip: true }); }
  let ui = mnHud(t, '서장 · 저주를 품은 청년', { cloud: 0.75 }) + mnTag(t, tCut + 0.1, 420, 300, '인간의 마을', { size: 34 }) + mnTag(t, tPounce + 0.1, 1500, 300, '숲의 신들', { size: 34 });
  return { g, over: ui, cam: [960, 540, lerp(1.0, 1.04, prog(t, s0, L.t1))] }; };
// 멧돼지(일반 동물) 먹 그림자. flip = 왼쪽을 봄
function mnBoar(x, y, s, t, o = {}) { const b = 6 * Math.abs(Math.sin(t * 6)), op = o.op == null ? 1 : o.op, col = o.col || MN.ink2;
  return `<g opacity="${f1(op)}" transform="translate(${f1(x)} ${f1(y - b * s)}) scale(${f1((o.flip ? -1 : 1) * s)} ${f1(s)})"><path d="M-120 -40 Q-110 -130 10 -140 Q110 -140 140 -80 L180 -60 Q186 -40 160 -30 L140 -20 Q110 0 -100 0 Q-130 -10 -120 -40 Z" fill="${col}"/>` +
    [-80, -30, 50, 100].map((lx, i) => `<path d="M${lx} -6 L${f1(lx + 10 * Math.sin(t * 9 + i * 1.6))} 40" stroke="${col}" stroke-width="16" stroke-linecap="round"/>`).join('') + `<path d="M150 -50 Q176 -70 164 -92" fill="none" stroke="#F3EEE3" stroke-width="7" stroke-linecap="round"/><circle cx="128" cy="-86" r="6" fill="#F3EEE3"/></g>`; }

// h7 · h8 · h8x 한복판: 양쪽 빛이 가운데서 겹치고 '악당' 글자가 번졌다 사라짐
EM.mnmid = (t, lt, a) => { const s0 = emS0('mnmid'), L7 = emL1('h7'), L8 = emL1('h8'), tIn = mnA('h7', ['한복판'], 0.3), tBad = mnA('h8', ['악당'], 0.4), tNone = mnA('h8', ['없다'], 0.75);
  const close = emE(t, tIn, L7.t1 + 0.5), mid = 960;
  let g = mnWestLand(t, { cut: 1, surge: 0.25 * Math.sin(t * 0.6) });
  // 양쪽 빛이 가운데로: 왼쪽 불빛 / 오른쪽 숲안개
  g += `<ellipse cx="${f1(lerp(200, 840, close))}" cy="600" rx="${f1(lerp(260, 520, close))}" ry="380" fill="url(#mnGlowG)" opacity="${f1(0.55 * close + 0.2)}"/>` + mnMist(lerp(1720, 1080, close), 640, lerp(300, 560, close), 360, 0.5 * close + 0.25);
  const walk = emE(t, s0, L7.t1 + 0.3), x = lerp(560, mid, walk), w = gfWalk(x, 0.75, 0.045), moving = walk > 0.01 && walk < 0.99;
  g += gfActor(o => mnTraveler(o, 0.6), { t, seed: 3, x, y: 880, s: 0.62, turn: moving ? 0.5 : 0, look: t > tBad ? [0, -0.2] : moving ? [0.9, 0] : [Math.sin(t * 0.8) * 0.7, 0], ex: emEx(t > tNone ? 'z멍' : t > tBad ? 'z의심' : 'z결심'), pose: moving ? w.pose : A2.pose({}) }, moving ? { dy: w.dy, sy: w.sy } : {});
  let ui = mnHud(t, '서장 · 저주를 품은 청년', { cloud: 0.75 });
  ui += mnInkText(t, tBad - 0.1, 960, 390, '악당', 150, { d: 0.6, t1: tNone + 0.25, d1: 1.2, ls: 18 });
  if (t > tNone) ui += mnBlot(960, 350, 260, emE(t, tNone + 0.2, tNone + 1.6), 17, { op: 0.18 * (1 - emE(t, tNone + 1.2, tNone + 2.4)), sy: 0.5 });
  return { g, over: ui, cam: [lerp(900, 960, close), lerp(540, 560, close), lerp(1.0, 1.18, emE(t, tBad - 0.3, L8.t1 + 1.2))] }; };

// h9 · h10 언덕 단면: 나무 두 그루의 뿌리가 땅속에서 부딪치고, 한쪽에 금
EM.mnroots = (t, lt, a) => { const s0 = emS0('mnroots'), L9 = emL1('h9'), L10 = emL1('h10'), tHeg = mnA('h9', ['헤겔', '해결', '해겔'], 0.1), tEco = mnA('h9', ['생태'], 0.35), tHit = mnA('h10', ['부딪', '부리'], 0.3), tScar = mnA('h10', ['상처'], 0.55);
  const grow = emE(t, L9.t1 - 0.6, tHit + 0.2), crack = emE(t, tScar, tScar + 0.6);
  let g = mnBg('#EEF0E6') + `<rect x="-700" y="-700" width="3320" height="1220" fill="#E3ECEF"/>` + mnHills([[61, 430, 110, 'mnRg3', 0.5, 0]]) + mnSun(1700, 160, 50, '#FBE9C9', 0.8);
  g += `<path d="M-700 520 Q400 500 960 512 Q1500 524 2620 500 L2620 1800 L-700 1800 Z" fill="url(#mnSoil)"/><path d="M-700 520 Q400 500 960 512 Q1500 524 2620 500" fill="none" stroke="#7A6A4E" stroke-width="5"/>`;
  for (let i = 0; i < 14; i++) g += `<circle cx="${f1(-200 + i * 170 + 40 * hash(i))}" cy="${f1(620 + 300 * hash(i + 5))}" r="${f1(5 + 8 * hash(i + 2))}" fill="#B49C74" opacity=".7"/>`;
  g += mnTree(520, 515, 330, '#C47A3C', 1, 4, 1.5 * Math.sin(t), '#5B4636') + mnTree(1400, 515, 340, MN.emer, 1, 8, 1.5 * Math.sin(t + 1), '#5B4636');
  // 뿌리: 양쪽에서 가운데로 자람
  const root = (x0, dir, k, seed, col) => { let d = ''; for (let j = 0; j < 4; j++) { const ex = x0 + dir * (120 + 340 * k) * (1 - j * 0.15), ey = 560 + 80 + j * 70 + 30 * hash(seed + j);
      d += `<path d="M${x0} 530 Q${f1(x0 + dir * 60)} ${f1(600 + j * 30)} ${f1(ex)} ${f1(ey)}" fill="none" stroke="${col}" stroke-width="${f1(16 - j * 3)}" stroke-linecap="round"/>`; } return d; };
  g += root(520, 1, grow, 3, '#6B4F38') + root(1400, -1, grow, 7, '#5D4A36');
  if (crack > 0.01) g += `<path d="M${f1(900)} 660 L${f1(lerp(900, 930, crack))} ${f1(lerp(660, 700, crack))} L${f1(lerp(930, 912, crack))} ${f1(lerp(700, 728, crack))} L${f1(lerp(912, 946, crack))} ${f1(lerp(728, 760, crack))}" fill="none" stroke="${MN.red}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
  let ui = mnHud(t, '서장 · 저주를 품은 청년', { cloud: 0.75 }) + mnTag(t, tHeg, 280, 420, '헤겔의 비극론', { size: 34 }) + mnTag(t, tEco, 1660, 420, '생태 윤리학', { size: 34 });
  return { g, over: ui, cam: [960, lerp(540, 590, emE(t, L9.t1 - 0.5, tHit)), lerp(1.0, 1.08, emE(t, L9.t1 - 0.5, tScar + 1))] }; };

// h10x 제목 카드(채널 이름 없음)
EM.mntitle = (t, lt, a) => { const s0 = emS0('mntitle');
  let g = mnBg('#F3EEE3') + mnHills([[71, 760, 120, 'mnRg3', 0.35, 0], [72, 860, 100, 'mnRg2', 0.3, 0]]) + mnMist(960, 760, 1300, 140, 0.9);
  const br = emE(t, s0 + 0.1, s0 + 0.9);
  g += `<path d="M${f1(560)} 640 Q960 ${f1(610)} ${f1(lerp(560, 1360, br))} 636" fill="none" stroke="${MN.ink}" stroke-width="14" stroke-linecap="round" opacity=".85"/>`;
  let ui = mnInkText(t, s0 + 0.2, 960, 500, '악당이 없는 전쟁', 104, { d: 0.9, ls: 6 }) + mnInkText(t, s0 + 0.8, 960, 720, '『모노노케 히메』 × 헤겔', 46, { d: 0.8, col: MN.ink2 });
  return { g, over: ui, cam: [960, 540, lerp(1.0, 1.03, prog(t, s0, s0 + 3))] }; };

/* ---------- 연출 공통 장치(2026-12-16 운영자 "연출 퀄리티를 높히고") ---------- */
// 입자: 불티(위로 · 깜빡), 떨어지는 잎, 빛 속 먼지
const mnEmbers = (t, x0, x1, y0, n = 14, seed = 1, s = 1) => Array.from({ length: n }, (_, i) => { const ph = ((t * (0.22 + 0.12 * hash(seed + i)) + hash(seed * 3 + i)) % 1), x = x0 + (x1 - x0) * hash(seed + i * 1.7) + 40 * Math.sin(t * 1.3 + i) * ph, y = y0 - ph * 520 * s, fl = 0.5 + 0.5 * Math.sin(t * 13 + i * 2.1);
  return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1((2.5 + 3 * hash(seed + i * 5)) * s)}" fill="${fl > 0.5 ? '#FFD27A' : '#FF8A3D'}" opacity="${f1((1 - ph) * (0.5 + 0.5 * fl))}"/>`; }).join('');
const mnFallLeaves = (t, n = 10, seed = 1, col = '#6DBA8C', x0 = -100, x1 = 2020, y0 = -60, y1 = 900) => Array.from({ length: n }, (_, i) => { const ph = ((t * (0.07 + 0.04 * hash(seed + i)) + hash(seed * 7 + i)) % 1), x = x0 + (x1 - x0) * hash(seed + i * 2.3) + 70 * Math.sin(t * 0.9 + i * 1.3), y = y0 + (y1 - y0) * ph, r = (t * 90 + i * 40) % 360;
  return `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="13" ry="6" transform="rotate(${f1(r)} ${f1(x)} ${f1(y)})" fill="${col}" opacity="${f1(0.85 * Math.min(1, (1 - ph) * 4))}"/>`; }).join('');
const mnMotes = (t, cx, cy, w, h, n = 16, seed = 1) => Array.from({ length: n }, (_, i) => { const x = cx + w * (hash(seed + i) - 0.5) + 18 * Math.sin(t * 0.5 + i), y = cy + h * (hash(seed + i * 3) - 0.5) + 14 * Math.cos(t * 0.4 + i * 1.7);
  return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.8 + 2 * hash(seed + i * 7))}" fill="#FFFFFF" opacity="${f1(0.35 + 0.35 * Math.sin(t * 1.5 + i))}"/>`; }).join('');
// 장 제목: 한지 띠 위에 먹으로 번지듯(장이 시작하는 숨 1초 동안)
function mnChapter(t, t0, num, title, d = 2.0) { if (t < t0 - 0.05 || t > t0 + d + 0.6) return ''; const k = emE(t, t0, t0 + 0.4) * (1 - emE(t, t0 + d, t0 + d + 0.5)); if (k <= 0.01) return '';
  return `<g opacity="${f1(k)}"><rect x="0" y="400" width="1920" height="230" fill="#F6F1E6" opacity=".86"/><path d="M${f1(760 - 160 * k)} 590 Q960 572 ${f1(1160 + 160 * k)} 588" stroke="${MN.ink}" stroke-width="8" stroke-linecap="round" fill="none" opacity=".8"/></g>` +
    mnInkText(t, t0 + 0.05, 960, 470, num, 34, { d: 0.5, t1: t0 + d, d1: 0.5, col: MN.red, w: 900 }) + mnInkText(t, t0 + 0.15, 960, 552, title, 72, { d: 0.6, t1: t0 + d, d1: 0.5, ls: 4 }); }
// 장면 사이: 붓으로 한 번 쓸어 덮었다가 걷는 한지 전환(검게 꺼지지 않음). u: -1 → 0(다 덮음) → 1
function mnWipe(u) { if (u <= -1 || u >= 1) return ''; const cover = u < 0, E = cover ? lerp(-400, 2400, u + 1) : lerp(-400, 2400, u);
  let edge = ''; for (let y = -40; y <= 1120; y += 40) edge += ` L${f1(E + 34 * Math.sin(y * 0.021 + u * 3) + 18 * Math.sin(y * 0.07))} ${y}`;
  const poly = cover ? `M-200 -40${edge} L-200 1120 Z` : `M2120 -40${edge} L2120 1120 Z`, line = `M${edge.slice(2)}`;
  return `<g data-qa="cover"><path d="${poly}" fill="#F3EEE3"/><path d="${line}" fill="none" stroke="${MN.ink2}" stroke-width="26" stroke-linecap="round" opacity=".22" filter="url(#mnSoft)"/><path d="${line}" fill="none" stroke="${MN.ink}" stroke-width="5" opacity=".35"/></g>`; }
