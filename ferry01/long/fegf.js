/* 배 두 척 편 — 훅(대본 4~13줄). 그린 세트: 밤바다 · 배 · 기폭 장치(제로 시점). 배경음 없이 파도 · 심장 · 초침.
   지킬 것: 손가락으로 누르지 않는다(둥근 손이 버튼 위에서 멈춘다). 영화 화면 · 로고 · 영화 속 인물은 그리지 않는다(글자와 우리 그림만).
   화면 밖 표시(HUD): 오른쪽 위 붉은 초읽기 [자정까지 15:00] + [생존 규칙], 왼쪽 위 심박수. 초읽기는 첫 줄부터 실제 시간으로 줄어든다. */
const feDefs = () => `<linearGradient id="feSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03050C"/><stop offset=".7" stop-color="#0A1330"/><stop offset="1" stop-color="#182A58"/></linearGradient>
<linearGradient id="feSeaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#10214C"/><stop offset="1" stop-color="#040812"/></linearGradient>
<radialGradient id="feBtnG" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#FF9A8A"/><stop offset=".45" stop-color="#E5352F"/><stop offset="1" stop-color="#7E1418"/></radialGradient>
<linearGradient id="feBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#55607A"/><stop offset="1" stop-color="#262C3E"/></linearGradient>
<radialGradient id="feWarm"><stop offset="0" stop-color="#FFD86A" stop-opacity=".75"/><stop offset="1" stop-color="#FFD86A" stop-opacity="0"/></radialGradient>
<radialGradient id="feRedG"><stop offset="0" stop-color="#FF3B30" stop-opacity=".85"/><stop offset="1" stop-color="#FF3B30" stop-opacity="0"/></radialGradient>
<radialGradient id="feVigR"><stop offset=".45" stop-color="#FF2A20" stop-opacity="0"/><stop offset="1" stop-color="#FF2A20" stop-opacity=".55"/></radialGradient>
<radialGradient id="feDark"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>
<pattern id="feHaz" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="44" height="44" fill="#F2C230"/><rect width="22" height="44" fill="#1A1A1E"/></pattern>
<linearGradient id="feWat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D1B40"/><stop offset=".55" stop-color="#0D1B40" stop-opacity=".85"/><stop offset="1" stop-color="#0D1B40" stop-opacity="0"/></linearGradient>
<pattern id="feGrid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0 H0 V48" fill="none" stroke="#9CC4FF" stroke-width="2" opacity=".25"/></pattern>`;
const FEK = (w = 6) => `stroke="#070A14" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const feT = (x, y, s, fs, fill, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${o.a || 'middle'}" font-family="${o.serif ? emSerif : FONT}" font-weight="${o.w || 900}" font-size="${fs}" fill="${fill}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.st ? ` stroke="${o.st}" stroke-width="${o.sw || fs * 0.18}" stroke-linejoin="round" paint-order="stroke"` : ''}${o.op == null ? '' : ` opacity="${f1(o.op)}"`}>${esc(s)}</text>`;

/* ---------- 자막: 아래 띠(명조체). 질문 줄(q)은 위쪽 가운데. 판을 짠 자의 말(J)은 옅은 붉은색 ---------- */
function feSubtitle(t) { const L = TL.lines || []; let l = null; for (const x of L) if (x.sub && t >= x.t0 - 0.1 && t <= x.t1 + (x.args && x.args.qc ? 0.6 : 0.35)) l = x;
  if (!l) return ''; const cues = roCues(l); let c = cues[0]; for (const q of cues) if (t >= q.t0 - 0.08) c = q;
  const fin = clamp((t - (l.t0 - 0.1)) / 0.25, 0, 1) * clamp((l.t1 + 0.35 - t) / 0.3, 0, 1);
  if (l.args && l.args.q) { const cy = 128, fs = 50, lh = 72, n = cues.length, shown = cues.filter(q => t >= q.t0 - 0.08);
    return `<g data-qa="sub" opacity="${f1(fin)}">${shown.map((q, i) => `<text x="934" y="${f1(cy + (i - (n - 1) / 2) * lh)}" text-anchor="middle" font-family="${emSerif}" font-weight="700" font-size="${fs}" fill="#fff" stroke="#000" stroke-opacity=".7" stroke-width="10" paint-order="stroke" letter-spacing="2" opacity="${f1(clamp((t - (q.t0 - 0.08)) / 0.25, 0, 1))}">${esc(q.text)}</text>`).join('')}</g>`; }
  const col = l.v === 'J' ? '#FFC9BE' : (l.v === 'Z' ? '#FFD9B8' : '#fff'), pw = Math.min(1760, gfTextW(c.text, 44) + 70);
  return `<g data-qa="sub" opacity="${f1(fin)}"><rect x="${f1(960 - pw / 2)}" y="948" width="${f1(pw)}" height="74" rx="16" fill="${l.v === 'J' ? '#1A0608' : '#0A0D18'}" opacity=".7"${l.v === 'J' ? ' stroke="#FF4A3D" stroke-width="3"' : ''}/><text x="960" y="1000" text-anchor="middle" font-family="${emSerif}" font-weight="700" font-size="44" fill="${col}" stroke="#000" stroke-opacity=".7" stroke-width="7" paint-order="stroke">${esc(c.text)}</text></g>`; }

/* ---------- 화면 밖 표시 ---------- */
const feMMSS = s => { s = Math.max(0, s); const m = Math.floor(s / 60), x = Math.floor(s % 60); return `${String(m).padStart(2, '0')}:${String(x).padStart(2, '0')}`; };
const feSec = t => 900 - Math.max(0, t - (emL1('h1').t1 + 0.25));      // 남은 초: 첫 줄('딱 15분')이 끝날 때까지 15:00, 그 뒤로 실제 시간만큼 줄어든다
// 붉은 초읽기. big = 화면 가운데 크게(첫 줄), ruleK = 둘째 칸이 열린 정도, rule = 규칙 글자가 드러난 정도(그 전엔 ???)
function feHUD(t, o = {}) { const k = o.k == null ? 1 : o.k; if (k <= 0.01) return ''; const big = clamp(o.big || 0, 0, 1), rk = clamp(o.ruleK || 0, 0, 1), rule = clamp(o.rule || 0, 0, 1), sec = o.sec == null ? feSec(t) : o.sec;
  const W = 470, H1 = 92, H2 = 72, H = H1 + H2 * rk, s = lerp(1, 2.0, big), x = lerp(1416, 960 - W, big), y = lerp(34, 420, big), fr = sec % 1, pulse = 0.35 + 0.65 * Math.pow(fr, 2), beat = 1 + 0.05 * Math.exp(-(1 - fr) * 9);
  const pop = o.pop ? 1 + 0.16 * Math.exp(-(t - o.pop) * 7) * (t >= o.pop ? 1 : 0) : 1;
  let g = `<rect x="-14" y="-14" width="${W + 28}" height="${f1(H + 28)}" rx="26" fill="#FF3B30" opacity="${f1(0.10 + 0.14 * pulse)}"/><rect width="${W}" height="${f1(H)}" rx="18" fill="#16070A" fill-opacity=".92" stroke="#FF4A3D" stroke-width="4"/>` +
    `<circle cx="34" cy="46" r="11" fill="#FF3B30" opacity="${f1(pulse)}"/>` + feT(58, 58, '자정까지', 34, '#FFB3A8', { a: 'start', w: 800 }) +
    `<g transform="translate(${W - 24} 68) scale(${f1(beat * pop * 100) / 100})">${feT(0, 0, feMMSS(sec), 62, '#FF5A4A', { a: 'end', ls: 3 })}</g>`;
  if (rk > 0.02) g += `<g opacity="${f1(rk)}"><path d="M20 ${H1} H${W - 20}" stroke="#5A1E1E" stroke-width="3"/>` + feT(24, H1 + 47, '생존 규칙', 28, '#FFB3A8', { a: 'start', w: 800 }) +
    (rule > 0.5 ? `<g transform="translate(${W - 24} ${H1 + 49}) scale(${f1((1 + 0.25 * Math.exp(-(rule - 0.5) * 30)) * 100) / 100})">${feT(0, 0, '먼저 누르면 승리', 32, '#fff', { a: 'end' })}</g>` : feT(W - 24, H1 + 49, '? ? ?', 32, '#8A5A56', { a: 'end' })) + `</g>`;
  return `<g opacity="${f1(k)}" transform="translate(${f1(x)} ${f1(y - 50 * (1 - k) * (1 - big))}) scale(${f1(s * 100) / 100})">${g}</g>`; }
// 심전도 한 박(0~1)
const feEcg = ph => ph > 0.10 && ph < 0.15 ? -34 * (1 - Math.abs((ph - 0.125) / 0.025)) : ph >= 0.15 && ph < 0.19 ? 14 * (1 - Math.abs((ph - 0.17) / 0.02)) : ph > 0.30 && ph < 0.44 ? -8 * Math.sin((ph - 0.30) / 0.14 * Math.PI) : ph > 0.0 && ph < 0.06 ? -4 * Math.sin(ph / 0.06 * Math.PI) : 0;
const feBeats = (t, bpm) => t * bpm / 60;      // 지금까지 뛴 박 수(장면 안에서 bpm이 조금씩 달라도 그림이 튀지 않을 만큼만 쓴다)
function feEcgPath(t, bpm, x0, x1, y, amp = 1, px = 150) { let d = ''; const b = feBeats(t, bpm); for (let x = x0; x <= x1; x += 5) { const ph = (((b - (x1 - x) / px) % 1) + 1) % 1; d += `${x === x0 ? 'M' : 'L'}${x} ${f1(y + feEcg(ph) * amp)}`; } return d; }
// 왼쪽 위 심박수
function feBPM(t, o = {}) { const k = o.k == null ? 1 : o.k; if (k <= 0.01) return ''; const bpm = o.bpm || 100, ph = ((feBeats(t, bpm) % 1) + 1) % 1, hb = 1 + 0.28 * Math.exp(-(((ph - 0.12 + 1) % 1)) * 9), hot = clamp((bpm - 100) / 28, 0, 1);
  return `<g opacity="${f1(k)}" transform="translate(40 ${f1((o.y || 34) - 50 * (1 - k))})"><rect width="450" height="92" rx="18" fill="#0A0D18" fill-opacity=".86" stroke="${gfMix('#3A4670', '#FF4A3D', hot)}" stroke-width="4"/>` +
    emHeart(46, 38, 0.36 * hb, '#FF4A5A') + `<path d="${feEcgPath(t, bpm, 92, 240, 50, 0.72, 96)}" fill="none" stroke="#FF6A5A" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>` +
    feT(256, 58, 'BPM', 26, '#AFC0E0', { a: 'start', w: 800 }) + feT(432, 66, String(Math.round(bpm)), 54, gfMix('#FFD0C8', '#FF5A4A', hot), { a: 'end' }) + `</g>`; }

/* ---------- 밤바다 ---------- */
const feWave = (y, amp, wl, ph, x0 = -400, x1 = 2320, step = 40) => { let d = `M${x0} ${f1(y + amp * Math.sin((x0 / wl + ph) * 6.283))}`; for (let x = x0 + step; x <= x1; x += step) d += ` L${x} ${f1(y + amp * Math.sin((x / wl + ph) * 6.283))}`; return d; };
function feSky(t, o = {}) { const hy = o.hy || 600, [mx, my] = o.moon || [330, 170]; let g = `<rect x="-400" y="-300" width="2720" height="${hy + 302}" fill="url(#feSky)"/>`;
  g += Array.from({ length: 26 }, (_, i) => `<circle cx="${f1(-380 + stR(i, 31) * 2680)}" cy="${f1(-200 + stR(i, 32) * (hy + 80))}" r="${f1(1 + stR(i, 33) * 2)}" fill="#C8D6FF" opacity="${f1(0.12 + 0.3 * Math.abs(Math.sin(t * (0.4 + stR(i, 34)) + i)))}"/>`).join('');
  g += `<ellipse cx="${mx}" cy="${my}" rx="330" ry="150" fill="#6E86D0" opacity=".16" filter="url(#emBlur2)"/><circle cx="${mx}" cy="${my}" r="46" fill="#C9D6FF" opacity=".5" filter="url(#emBlur)"/>`;
  // 구름 띠(달을 반쯤 가린다)
  g += [[mx + 40, my + 26, 300, 46], [mx - 240, my - 30, 240, 36], [1180, 130, 420, 50], [1680, 260, 360, 44], [760, 330, 380, 40], [60, hy - 120, 420, 40], [1500, hy - 90, 520, 44]].map(([x, y, rx, ry], i) => `<ellipse cx="${f1(x + Math.sin(t * 0.05 + i) * 30)}" cy="${y}" rx="${rx}" ry="${ry}" fill="#070B1A" opacity=".82"/>`).join('');
  return g; }
function feSea(t, o = {}) { const hy = o.hy || 600, n = o.n || 9; let g = `<rect x="-400" y="${hy}" width="2720" height="${1500 - hy}" fill="url(#feSeaG)"/><path d="M-400 ${hy} H2320" stroke="#3A52A0" stroke-width="3" opacity=".6"/>`;
  for (let i = 0; i < n; i++) { const k = (i + 1) / n, y = hy + 8 + (1100 - hy) * k * k, amp = 2.5 + 15 * k, wl = 240 + 560 * k;
    g += `<path d="${feWave(y, amp, wl, t * (0.09 + 0.07 * k) * (i % 2 ? 1 : -1) + i * 0.37)}" fill="none" stroke="#4460B0" stroke-width="${f1(2 + 5 * k)}" stroke-linecap="round" opacity="${f1(0.14 + 0.2 * k)}"/>`; }
  return g; }
// 배 앞의 물(선체 아랫부분을 가린다) + 불빛이 물에 비친 줄
const feWater = (t, y, x0, x1, ph = 0) => `<path d="${feWave(y, 6, 280, t * 0.22 + ph, x0, x1, 30)} L${x1} ${y + 90} L${x0} ${y + 90} Z" fill="url(#feWat)"/><path d="${feWave(y, 6, 280, t * 0.22 + ph, x0, x1, 30)}" fill="none" stroke="#5A78C8" stroke-width="4" stroke-linecap="round" opacity=".5"/>`;
const feGlint = (t, cx, y, w, lit = 1, n = 7, col = '#FFD86A') => Array.from({ length: n }, (_, i) => { const x = cx - w / 2 + w * (i + 0.5) / n + Math.sin(t * 1.3 + i * 2.1) * 8, len = 40 + stR(i, 41) * 90;
  return `<path d="M${f1(x)} ${f1(y + 16)} q${f1(Math.sin(t * 2 + i) * 9)} ${f1(len / 2)} 0 ${f1(len)}" fill="none" stroke="${col}" stroke-width="${f1(5 + stR(i, 42) * 5)}" stroke-linecap="round" opacity="${f1((0.10 + 0.16 * Math.abs(Math.sin(t * 1.7 + i * 1.3))) * lit)}"/>`; }).join('');

/* ---------- 배(옆모습, 뱃머리가 오른쪽). 원점 = 물에 닿는 선의 가운데, 길이 약 770 ---------- */
// o: lit 창 불빛(0~1) · bars 창살 · heads 창 안의 사람 · xray 선체 안의 폭탄(0~1) · flip · deck(배와 같이 흔들리는 덧그림) · dim
function feFerry(cx, wy, s, t, o = {}) { const lit = o.lit == null ? 1 : o.lit, K = FEK(6), wall = o.wall || '#8E9AB8', hull = o.hull || '#1A2444', stripe = o.stripe || '#D8DEEA', ph = o.ph || 0;
  const bob = Math.sin(t * 0.9 + ph) * 5, roll = Math.sin(t * 0.7 + ph + 1) * 0.8, wc = gfMix('#1A2238', '#FFD86A', lit);
  const win = (x, y, w, h, i = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${wc}" stroke="#070A14" stroke-width="4"/>` +
    (o.heads && lit > 0.3 && (i % 3 !== 1) ? `<circle cx="${x + w / 2 + (i % 2 ? 6 : -5)}" cy="${y + h * 0.7}" r="${f1(h * 0.27)}" fill="#2A2233" opacity=".8"/>` : '') +
    (o.bars ? [0.3, 0.52, 0.74].map(f => `<path d="M${f1(x + w * f)} ${y} V${y + h}" stroke="#070A14" stroke-width="4"/>`).join('') : '');
  let b = `<rect x="-128" y="-316" width="64" height="86" fill="${o.fun || '#B9483A'}" ${K}/><rect x="-128" y="-316" width="64" height="22" fill="#11141F" ${K}/>`;
  b += `<path d="M118 -290 V-372" fill="none" ${K}/><circle cx="118" cy="-378" r="8" fill="#FF4A3D" opacity="${f1(Math.sin(t * 3 + ph) > 0.2 ? 1 : 0.25)}"/>`;
  b += `<rect x="56" y="-292" width="130" height="62" rx="8" fill="${wall}" ${K}/>` + win(72, -280, 98, 30, 1);
  b += `<rect x="-236" y="-236" width="440" height="72" rx="8" fill="${wall}" ${K}/>` + [-216, -150, -84, -18, 48, 114].map((x, i) => win(x, -220, 50, 34, i)).join('');
  b += `<rect x="-306" y="-168" width="590" height="92" rx="8" fill="${gfMix(wall, '#000000', 0.14)}" ${K}/>` + [-286, -214, -142, -70, 2, 74, 146, 218].map((x, i) => win(x, -150, 54, 44, i + 1)).join('');
  b += `<path d="M284 -116 H378 M300 -116 V-90 M340 -116 V-90 M-362 -112 H-306 M-340 -112 V-86" fill="none" stroke="#C8D0E0" stroke-width="5" stroke-linecap="round" opacity=".85"/>`;
  b += (o.deck || '');
  b += `<path d="M-372 -84 L398 -98 L350 6 L-356 6 Q-374 6 -374 -14 Z" fill="${hull}" ${K}/><path d="M-372 -84 L398 -98 L390 -78 L-372 -64 Z" fill="${stripe}" ${K}/>`;
  if (o.xray > 0.01) { const xr = clamp(o.xray, 0, 1), bl = i => (Math.floor(t * 4) % 4 === i % 4) ? 1 : 0.25;
    b += `<g opacity="${f1(xr)}"><rect x="-300" y="-58" width="590" height="56" rx="10" fill="#1C0608" stroke="#FF4A3D" stroke-width="4" stroke-dasharray="14 10"/><rect x="-300" y="-58" width="590" height="56" rx="10" fill="#FF3B30" opacity="${f1(0.10 + 0.08 * Math.sin(t * 6))}"/>` +
      `<path d="M-262 -46 ${Array.from({ length: 8 }, (_, i) => `L${-262 + i * 74} -50 L${-262 + i * 74 + 37} -44`).join(' ')}" fill="none" stroke="#E8C23A" stroke-width="3"/>` +
      Array.from({ length: 8 }, (_, i) => { const x = -284 + i * 74; return `<rect x="${x}" y="-44" width="44" height="40" rx="5" fill="#6A3A2A" stroke="#070A14" stroke-width="4"/><path d="M${x} -32 h44 M${x} -16 h44" stroke="#070A14" stroke-width="3"/><circle cx="${x + 22}" cy="-50" r="6" fill="#FF3B30" opacity="${bl(i)}"/>`; }).join('') + `</g>`; }
  const dim = o.dim ? `<g opacity="${f1(o.dim)}"><path d="M-372 -84 L398 -98 L350 6 L-356 6 Z M-306 -168 h590 v92 h-590 Z M-236 -236 h440 v72 h-440 Z M56 -292 h130 v62 h-130 Z M-128 -316 h64 v86 h-64 Z" fill="#04060E"/></g>` : '';
  return `<g transform="translate(${f1(cx)} ${f1(wy + bob * s)}) rotate(${f1(roll)}) scale(${o.flip ? -s : s} ${s})">${b}${dim}</g>`; }
// 자물쇠
const fePadlock = (x, y, s, k) => k <= 0.01 ? '' : `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(easeOutBack(clamp(k, 0, 1)) * s * 100) / 100})"><path d="M-26 -8 V-34 A26 26 0 0 1 26 -34 V-8" fill="none" stroke="#141414" stroke-width="22" stroke-linecap="round"/><path d="M-26 -8 V-34 A26 26 0 0 1 26 -34 V-8" fill="none" stroke="#C9CED8" stroke-width="12" stroke-linecap="round"/><rect x="-46" y="-12" width="92" height="74" rx="14" fill="#E5484D" ${emK(6)}/><circle cx="0" cy="18" r="10" fill="#141414"/><rect x="-4" y="20" width="8" height="24" rx="3" fill="#141414"/></g>`;

/* ---------- 기폭 장치(앞면). 원점 = 몸통 가운데, 몸통 300 × 380. glow = 버튼 불빛(0~1) ---------- */
function feDet(x, y, s, t, o = {}) { const gl = clamp(o.glow || 0, 0, 1), led = Math.sin(t * 7) > 0 ? 1 : 0.25;
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(o.rot || 0)}) scale(${f1(s * 1000) / 1000})">` +
    `<path d="M-96 -190 V-262" fill="none" stroke="#070A14" stroke-width="18" stroke-linecap="round"/><path d="M-96 -190 V-262" fill="none" stroke="#8A93A6" stroke-width="8" stroke-linecap="round"/><circle cx="-96" cy="-272" r="13" fill="#FF3B30" ${FEK(5)} opacity="${f1(0.5 + 0.5 * led)}"/>` +
    `<rect x="-150" y="-190" width="300" height="380" rx="34" fill="url(#feBody)" ${FEK(9)}/><rect x="-150" y="-150" width="300" height="46" fill="url(#feHaz)" ${FEK(6)}/>` +
    `<rect x="-112" y="-84" width="96" height="40" rx="8" fill="#0C1A14" ${FEK(5)}/><circle cx="-90" cy="-64" r="7" fill="#4FE08A" opacity="${f1(led)}"/><path d="M-72 -64 h44" stroke="#2E7D52" stroke-width="5" stroke-linecap="round"/>` +
    `<circle cx="82" cy="-64" r="20" fill="#C9CED8" ${FEK(5)}/><path d="M82 -78 V-58" stroke="#070A14" stroke-width="6" stroke-linecap="round"/>` +
    (gl > 0.02 ? `<circle cx="0" cy="62" r="${f1(150 + 30 * gl)}" fill="url(#feRedG)" opacity="${f1(0.55 * gl)}"/>` : '') +
    `<circle cx="0" cy="62" r="100" fill="#1A1D28" ${FEK(8)}/><circle cx="0" cy="62" r="88" fill="none" stroke="#F2C230" stroke-width="7" stroke-dasharray="20 14"/>` +
    `<circle cx="0" cy="56" r="72" fill="url(#feBtnG)" ${FEK(8)}/><ellipse cx="-22" cy="26" rx="30" ry="15" fill="#fff" opacity="${f1(0.4 + 0.3 * gl)}" transform="rotate(-24 -22 26)"/>` +
    (gl > 0.02 ? `<circle cx="0" cy="56" r="72" fill="#FFD0C0" opacity="${f1(0.22 * gl)}"/>` : '') + `</g>`; }
// 제로 시점의 두 손(둥근 손) + 기폭 장치. hover = 오른손이 버튼 위에 떠 있는 정도(누르지 않는다), trem = 떨림(px)
function fePov(t, o = {}) { const cx = o.cx || 960, s = o.s || 1, rise = clamp(o.rise == null ? 1 : o.rise, 0, 1), cy = (o.cy || 740) + 820 * (1 - easeInOut(rise)), tr = o.trem == null ? 3 : o.trem, hv = clamp(o.hover || 0, 0, 1);
  const dx = (Math.sin(t * 31) + Math.sin(t * 17.3) * 0.6) * tr, dy = Math.cos(t * 27) * tr * 0.8, R = 80 * s;
  const opn = clamp(o.open || 0, 0, 1), hL = [cx - (172 + 96 * opn) * s, cy + (84 + 30 * opn) * s], hR0 = [cx + (172 + 96 * opn) * s, cy + (84 + 30 * opn) * s], hR1 = [cx + 104 * s + Math.sin(t * 43) * tr * 1.6, cy + 150 * s - 26 * s + Math.cos(t * 37) * tr * 1.6], e = easeInOut(hv), hR = [lerp(hR0[0], hR1[0], e), lerp(hR0[1], hR1[1], e) - 60 * s * Math.sin(e * Math.PI)];
  const arm = (h, sx) => `<path d="M${f1(cx + sx * 560 * s)} ${f1(cy + 560 * s)} Q${f1(h[0] + sx * 150 * s)} ${f1(h[1] + 250 * s)} ${f1(h[0])} ${f1(h[1])}" fill="none" stroke="#141414" stroke-width="${f1(40 * s)}" stroke-linecap="round"/>`;
  const hand = (h, r = R) => `<circle cx="${f1(h[0])}" cy="${f1(h[1])}" r="${f1(r)}" fill="#fff" stroke="#141414" stroke-width="${f1(12 * s)}"/><path d="M${f1(h[0] - r * 0.45)} ${f1(h[1] + r * 0.36)} Q${f1(h[0])} ${f1(h[1] + r * 0.72)} ${f1(h[0] + r * 0.45)} ${f1(h[1] + r * 0.36)}" fill="none" stroke="#D5E2EE" stroke-width="${f1(9 * s)}" stroke-linecap="round"/>`;
  return `<g transform="translate(${f1(dx)} ${f1(dy)})">` + arm(hL, -1) + feDet(cx, cy, s, t, { glow: o.glow, rot: o.rot || -2 }) + hand(hL) +
    (hv > 0.3 ? `<ellipse cx="${f1(hR[0] - 10 * s)}" cy="${f1(hR[1] + 26 * s)}" rx="${f1(R * 0.9)}" ry="${f1(R * 0.7)}" fill="#000" opacity="${f1(0.28 * hv)}"/>` : '') + arm(hR, 1) + hand(hR) + `</g>`; }
// 갑판 난간 · 바닥(앞쪽)
function feRail(y0 = 700, o = {}) { const fy = o.fy || y0 + 150; let g = `<rect x="-400" y="${fy}" width="2720" height="${1500 - fy}" fill="#161C30"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M-400 ${fy + 30 + i * i * 6 + i * 22} H2320" stroke="#0B0F1E" stroke-width="${3 + i}" opacity=".8"/>`).join('') + `<path d="M-400 ${fy} H2320" stroke="#3A4670" stroke-width="5"/>`;
  g += Array.from({ length: 8 }, (_, i) => { const x = -160 + i * 320; return `<rect x="${x - 11}" y="${y0 - 10}" width="22" height="${fy - y0 + 14}" rx="6" fill="#8A93A6" ${FEK(5)}/>`; }).join('');
  g += `<rect x="-400" y="${y0 - 16}" width="2720" height="26" rx="10" fill="#B8C2D6" ${FEK(6)}/><rect x="-400" y="${y0 + 62}" width="2720" height="16" rx="8" fill="#8A93A6" ${FEK(5)}/>`;
  return g; }
const feFar = (t, x, y, s = 0.2, o = {}) => feFerry(x, y, s, t, Object.assign({ flip: true, lit: 1, ph: 2.2, wall: '#56607E', hull: '#101730', stripe: '#6E7896', fun: '#5A3A3A' }, o)) + feGlint(t, x, y, 700 * s, 1, 5) + `<ellipse cx="${x}" cy="${y - 30}" rx="${f1(560 * s)}" ry="${f1(200 * s)}" fill="url(#feWarm)" opacity="${f1(0.22 + 0.06 * Math.sin(t * 2))}"/>`;
// 작은 사람(시민 = 옷 색, 죄수 = 줄무늬, 교도관 = 남색 + 모자)
const feCiv = (x, y, s, i, o = {}) => emMini(x, y, s, Object.assign({ col: ['#F2A03A', '#6FB6E8', '#E88AA8', '#8ACB9A', '#B89AE8', '#E8D06A'][i % 6] }, o));
const feCon = (x, y, s, o = {}) => emMini(x, y, s, Object.assign({ col: 'url(#roStripe)', face: 'none' }, o)) + `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M-13 -88 l10 4 M13 -88 l-10 4" stroke="#141414" stroke-width="5" stroke-linecap="round"/><path d="M-9 -68 h18" stroke="#141414" stroke-width="5" stroke-linecap="round"/></g>`;
const feGuard = (x, y, s, o = {}) => emMini(x, y, s, Object.assign({ col: '#2E4A8A' }, o)) + `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M-30 -100 Q0 -128 30 -100 Z" fill="#1E2F5A" ${emK(5)}/><path d="M-34 -100 H40" stroke="#141414" stroke-width="7" stroke-linecap="round"/></g>`;

/* ================= 장면 ================= */
// h1 · h2 — 검은 화면에 초읽기 → 밤바다의 배 → 선체 안의 폭탄 → 갇힘
EM.fesea = (t, lt, a) => { const s0 = emS0('fesea'), h1 = emL1('h1'), h2 = emL1('h2'), tK = emAt('h1', '딱', 0.5), tOpen = h1.t1 + 0.1, big = 1 - emE(t, tOpen, tOpen + 0.7);
  const tYou = emAt('h2', '당신', 0), tSea = emAt('h2', '밤바다', 0.3), tB = emAt('h2', '폭탄', 0.45), tL = emAt('h2', '갇혀', 0.82);
  const xr = emE(t, tB - 0.1, tB + 0.35), kY = gfIn(t, tYou + 0.05), kL = gfIn(t, tL - 0.05), hy = 600, fx = 960, wy = 716;
  let g = feSky(t, { hy }) + feSea(t, { hy }) + feFar(t, 1690, hy + 4, 0.13, { lit: 0.8 });
  const you = `<g transform="translate(330 -84)">${emMini(0, -19, 0.42, { face: 'none' })}` + (kY > 0.01 ? `<g transform="translate(0 ${f1(-98 + Math.sin(t * 5) * 4)}) scale(${f1(kY)})"><path d="M-13 0 H13 L0 18 Z" fill="#FFD84A" ${emK(4)}/>${feT(0, -12, '당신', 38, '#FFD84A', { st: '#070A14', sw: 8 })}</g>` : '') + `</g>`;
  g += feGlint(t, fx, wy, 620, 1, 9) + feFerry(fx, wy, 1, t, { heads: true, xray: xr, deck: you }) + feWater(t, wy + 2, fx - 470, fx + 470);
  if (xr > 0.02) g += `<g opacity="${f1(xr)}"><path d="M${fx - 250} ${wy - 62} L${fx - 330} ${wy - 150}" stroke="#FF4A3D" stroke-width="5" stroke-linecap="round"/></g>` + roChip(fx - 372, wy - 178, '폭탄', gfIn(t, tB + 0.05), { fs: 46, bg: '#E5484D', col: '#fff', rot: -4 });
  if (kL > 0.01) { const rk = emE(t, tL - 0.05, tL + 0.4); g += `<ellipse cx="${fx}" cy="${wy - 150}" rx="${f1(lerp(760, 520, rk))}" ry="${f1(lerp(420, 270, rk))}" fill="none" stroke="#FF4A3D" stroke-width="7" stroke-dasharray="26 18" stroke-dashoffset="${f1(-t * 30)}" opacity="${f1(0.85 * rk)}"/>` + fePadlock(fx, wy - 432, 1.0, kL) + gfRing(t, tL, fx, wy - 420, 30, 150, '#FF8A7A', 10, 0.45); }
  g += emFull('url(#feDark)', 0.7);
  const blk = 1 - emE(t, tOpen, tOpen + 0.9);
  return { g, black: blk, over: feHUD(t, { k: clamp((t - 0.08) / 0.25, 0, 1), big, pop: tK + 0.5 }),
    cam: emShots(t, [[s0 - 1, 960, 540, 1.0], [tOpen, 960, 520, 1.0], [tB - 0.25, 900, 590, 1.5, 'move', 0.8], [tL - 0.3, 960, 500, 1.12, 'move', 0.9]], 0.03) }; };

// h3 — 제로 시점: 두 손과 기폭 장치, 난간 너머 저쪽 배의 불빛
EM.fepov = (t, lt, a) => { const s0 = emS0('fepov'), tHand = emAt('h3', '손에는', 0.1), tFar = emAt('h3', '멀리', 0.3), tOth = emAt('h3', '다른', 0.47), tBoom = emAt('h3', '터뜨릴', 0.6), tDet = emAt('h3', '기폭', 0.73), hy = 450, fx = 1150;
  let g = feSky(t, { hy, moon: [420, 120] }) + feSea(t, { hy, n: 7 }) + feFar(t, fx, hy + 6, 0.2);
  const kT = gfIn(t, tOth - 0.05), sig = emE(t, tBoom - 0.1, tBoom + 0.5);
  if (kT > 0.01) { const w = 110, h = 62, c = (sx, sy) => `<path d="M${f1(fx + sx * w)} ${f1(hy - 40 + sy * (h - 22))} V${f1(hy - 40 + sy * h)} H${f1(fx + sx * (w - 26))}" fill="none" stroke="#FF5A4A" stroke-width="5" stroke-linecap="round"/>`;
    g += `<g transform="translate(${fx} ${hy - 40}) scale(${f1(1 + 0.5 * (1 - clamp(kT, 0, 1)))}) translate(${-fx} ${-(hy - 40)})" opacity="${f1(clamp(kT, 0, 1))}">` + c(-1, -1) + c(1, -1) + c(-1, 1) + c(1, 1) + `</g>` + roChip(fx, hy - 138, '저쪽 배', kT, { fs: 34, bg: '#16070A', col: '#FF8A7A' }); }
  g += feRail(690) + emFull('url(#feDark)', 0.55);
  // 신호선: 장치의 안테나 → 저쪽 배
  if (sig > 0.01 && sig < 1) { const x0 = 860, y0 = 760, n = 9; g += Array.from({ length: n }, (_, i) => { const k = (i + 1) / n; if (k > sig) return ''; return `<circle cx="${f1(lerp(x0, fx - 40, k))}" cy="${f1(lerp(y0, hy - 30, k) - 60 * Math.sin(k * Math.PI))}" r="${f1(9 - 4 * k)}" fill="#FF5A4A" opacity="${f1(0.9 - 0.5 * (sig - k))}"/>`; }).join(''); }
  const low = emE(t, tFar - 0.5, tFar - 0.05) * (1 - emE(t, tDet - 0.5, tDet - 0.1)), rise = emE(t, s0 + 0.05, s0 + 0.6) * (1 - 0.62 * low), gl = 0.25 + 0.75 * emE(t, tDet - 0.15, tDet + 0.3) * (0.7 + 0.3 * Math.sin(t * 8));
  g += fePov(t, { cx: 960, cy: 730, s: 1.22, rise, glow: gl, trem: 2.5 });
  const kD = gfIn(t, tDet);
  if (kD > 0.01) g += `<path d="M520 560 L760 640" stroke="#FFD84A" stroke-width="6" stroke-linecap="round" opacity="${f1(clamp(kD, 0, 1))}"/>` + roChip(400, 540, '기폭 장치', kD, { fs: 54, bg: '#FFD84A', col: '#16070A', rot: -3 }) + gfRing(t, tDet, 960, 800, 100, 260, '#FF8A7A', 10, 0.5);
  return { g, over: feHUD(t, {}) + feBPM(t, { k: clamp((t - (s0 + 0.3)) / 0.3, 0, 1), bpm: lerp(92, 104, emE(t, s0, s0 + 6)) }),
    cam: emShots(t, [[s0 - 1, 960, 600, 1.08], [tFar - 0.35, 1090, 470, 1.6, 'move', 0.9], [tDet - 0.6, 900, 640, 1.1, 'move', 0.8]], 0.03) }; };

// h4 — 필름 띠: 『다크 나이트』(글자만) + 우리 그림. 소름
EM.fefilm = (t, lt, a) => { const s0 = emS0('fefilm'), tN = emAt('h4', '다크', 0.1), tC = emAt('h4', '소름', 0.55), sl = 1 - emE(t, s0 - 0.1, s0 + 0.5), ch = t > tC ? Math.exp(-(t - tC) * 2.2) : 0, sh = Math.sin(t * 46) * 7 * ch;
  const FW = 620, FH = 360, hole = y => Array.from({ length: 34 }, (_, i) => `<rect x="${-1700 + i * 100 + 30}" y="${y}" width="40" height="26" rx="6" fill="#05070E"/>`).join('');
  const fr = (i, inner) => `<g transform="translate(${i * (FW + 30)} 0)"><rect x="${-FW / 2}" y="${-FH / 2}" width="${FW}" height="${FH}" rx="10" fill="#05070E" stroke="#3A4258" stroke-width="4"/><svg x="${-FW / 2}" y="${-FH / 2}" width="${FW}" height="${FH}" viewBox="0 0 ${FW} ${FH}">${inner}</svg></g>`;
  const sea = `<rect width="${FW}" height="${FH}" fill="url(#feSky)"/><rect y="230" width="${FW}" height="130" fill="#0B1634"/>` + feFerry(170, 250, 0.26, t, { heads: false }) + feFerry(460, 240, 0.2, t, { flip: true, ph: 2, bars: true });
  const btn = `<rect width="${FW}" height="${FH}" fill="#0A0D18"/>` + feDet(310, 200, 0.7, t, { glow: 0.6 + 0.3 * Math.sin(t * 6) });
  const k1 = gfIn(t, tN - 0.1), title = `<rect width="${FW}" height="${FH}" fill="#05070E"/>` + `<g transform="translate(310 196) scale(${f1(k1)})">${feT(0, 0, '『다크 나이트』', 70, '#F4F1EA', { serif: 1, w: 700 })}</g>` + `<g opacity="${f1(clamp(k1, 0, 1))}"><rect x="232" y="58" width="156" height="46" rx="10" fill="none" stroke="#8A93A6" stroke-width="3"/>${feT(310, 92, '영화 · 2008', 26, '#AEB8CC', { w: 700 })}</g>`;
  let g = emFull('#0A0D18') + `<ellipse cx="960" cy="460" rx="1100" ry="640" fill="url(#emStageG)" opacity=".7"/>`;
  g += `<g transform="translate(${f1(960 + sl * 1500 + sh)} 430) rotate(-3)"><rect x="-1700" y="-250" width="3400" height="500" fill="#12151F" stroke="#070A14" stroke-width="6"/>${hole(-234)}${hole(208)}` + fr(-1, sea) + fr(0, title) + fr(1, btn) + `</g>`;
  if (ch > 0.02) g += emFull('#8FD0FF', 0.16 * ch) + Array.from({ length: 10 }, (_, i) => { const an = i / 10 * 6.283 + 0.3, r0 = 470, r1 = r0 + 70 + 40 * (i % 2); return `<path d="M${f1(960 + Math.cos(an) * r0 * 1.5)} ${f1(470 + Math.sin(an) * r0 * 0.62)} L${f1(960 + Math.cos(an) * r1 * 1.5)} ${f1(470 + Math.sin(an) * r1 * 0.62)}" stroke="#BFE6FF" stroke-width="9" stroke-linecap="round" opacity="${f1(ch)}"/>`; }).join('');
  // 오른쪽 아래의 제로(상체): 소름
  const zx = 1660, zy = 1206;
  g += emZ({ t, seed: 9, x: zx + (ch > 0.02 ? Math.sin(t * 52) * 5 * ch : 0), y: zy, s: 0.92, turn: -0.35, look: [-0.7, -0.5], ex: emEx(t > tC - 0.05 ? 'z소름' : 'z멍'), pose: A2.pose({ hL: [150, 330], hR: [250, 330] }) });
  return { g, cam: emShots(t, [[s0 - 1, 960, 500, 1.0], [tC - 0.1, 960, 490, 1.08, 'move', 0.25]], 0.04) }; };

// h5 — 두 배: 이쪽 = 시민, 저쪽 = 죄수(이송 중)
EM.feboats = (t, lt, a) => { const s0 = emS0('feboats'), tA = emAt('h5', '이쪽', 0), tCv = emAt('h5', '시민', 0.21), tB = emAt('h5', '저쪽', 0.3), tPr = emAt('h5', '교도소', 0.49), tCn = emAt('h5', '흉악범', 0.75), hy = 560, wy = 760, ax = 500, bx = 1420, S = 0.8;
  let g = feSky(t, { hy, moon: [960, 120] }) + feSea(t, { hy });
  g += feGlint(t, ax, wy, 500, 1, 7) + feFerry(ax, wy, S, t, { heads: true, dim: t < tA ? 0.45 : 0 }) + feWater(t, wy + 2, ax - 390, ax + 390);
  g += feGlint(t, bx, wy, 500, 1, 7) + feFerry(bx, wy, S, t, { flip: true, ph: 2.2, bars: true, wall: '#7E8698', stripe: '#8A93A6', fun: '#4A5262', dim: t < tB ? 0.6 : 0 }) + feWater(t, wy + 2, bx - 390, bx + 390, 0.4);
  g += gfRing(t, tA, ax, wy - 130, 120, 460, '#FFE9A0', 8, 0.5) + gfRing(t, tB, bx, wy - 130, 120, 460, '#FF8A7A', 8, 0.5);
  const panel = (x, k, col, lab, inner) => k <= 0.01 ? '' : `<g transform="translate(${x} 286) scale(${f1(easeOutBack(clamp(k, 0, 1)) * 1000) / 1000})"><path d="M-26 120 L0 158 L26 120 Z" fill="#FFF8EA" ${emK(6)}/><rect x="-250" y="-124" width="500" height="248" rx="26" fill="#FFF8EA" ${emK(7)}/><rect x="-250" y="-124" width="500" height="70" rx="26" fill="${col}" ${emK(7)}/><rect x="-246" y="-84" width="492" height="30" fill="${col}"/><path d="M-250 -54 H250" stroke="#141414" stroke-width="6"/>${feT(0, -72, lab, 44, '#fff')}${inner}</g>`;
  const kA = gfIn(t, tCv - 0.05), kB = gfIn(t, tCn - 0.05), hop = (i, t0) => -18 * Math.abs(Math.sin(clamp((t - t0 - i * 0.07) / 0.35, 0, 1) * Math.PI));
  g += roChip(ax, 100, '이쪽 배', gfIn(t, tA), { fs: 38, bg: '#16203A', col: '#FFE9A0' }) + roChip(bx, 100, '저쪽 배', gfIn(t, tB), { fs: 38, bg: '#16070A', col: '#FF8A7A' });
  g += panel(ax, kA, '#3E7BD6', '평범한 시민', [-176, -88, 0, 88, 176].map((x, i) => feCiv(x, 58 + hop(i, tCv), 0.62, i)).join(''));
  g += panel(bx, kB, '#4A5262', '죄수 · 이송 중', feGuard(-186, 58 + hop(0, tCn), 0.62) + [-90, -6, 78].map((x, i) => feCon(x, 58 + hop(i + 1, tCn), 0.62)).join('') + feGuard(174, 58 + hop(4, tCn), 0.62));
  g += emFull('url(#feDark)', 0.5);
  return { g, cam: emShots(t, [[s0 - 1, 960, 500, 1.0], [tA - 0.1, 880, 480, 1.07, 'move', 0.6], [tB - 0.2, 1040, 480, 1.07, 'move', 0.7]], 0.015) }; };

// 확성기(규칙이 들려오는 곳). k = 소리 세기(0~1)
const feSpeaker = (x, y, s, t, k) => `<g transform="translate(${x} ${y}) rotate(${f1(18 + Math.sin(t * 30) * 1.5 * k)}) scale(${s})"><path d="M-150 -150 L-36 -18" stroke="#070A14" stroke-width="22" stroke-linecap="round"/><path d="M-150 -150 L-36 -18" stroke="#5A6278" stroke-width="10" stroke-linecap="round"/><rect x="-62" y="-40" width="64" height="80" rx="12" fill="#5A6278" ${FEK(7)}/><path d="M0 -34 L118 -92 Q140 0 118 92 L0 34 Z" fill="#C9CED8" ${FEK(8)}/><ellipse cx="118" cy="0" rx="26" ry="92" fill="#2A2F3E" ${FEK(7)}/>` +
  [0, 1, 2].map(i => `<path d="M${170 + i * 44} ${-50 - i * 22} Q${200 + i * 50} 0 ${170 + i * 44} ${50 + i * 22}" fill="none" stroke="#FF5A4A" stroke-width="10" stroke-linecap="round" opacity="${f1(clamp(k * 1.6 - i * 0.28, 0, 1) * (0.55 + 0.45 * Math.sin(t * 16 - i * 1.4)))}"/>`).join('') + `</g>`;
// 터짐 표시(만화식 별 모양 + 글자)
const feBoom = (x, y, s, k, t) => k <= 0.01 ? '' : `<g transform="translate(${x} ${y}) rotate(${f1(-8 + Math.sin(t * 9) * 2)}) scale(${f1((1 + 0.9 * (1 - clamp(k * 3, 0, 1))) * s * 100) / 100})" opacity="${f1(clamp(k * 3, 0, 1))}"><path d="${Array.from({ length: 20 }, (_, i) => { const an = i / 20 * 6.283, r = i % 2 ? 62 : 118; return `${i ? 'L' : 'M'}${f1(Math.cos(an) * r * 1.15)} ${f1(Math.sin(an) * r)}`; }).join(' ')} Z" fill="#FF8A2A" ${emK(7)}/><path d="${Array.from({ length: 20 }, (_, i) => { const an = i / 20 * 6.283 + 0.16, r = i % 2 ? 40 : 78; return `${i ? 'L' : 'M'}${f1(Math.cos(an) * r * 1.15)} ${f1(Math.sin(an) * r)}`; }).join(' ')} Z" fill="#FFE04A"/>${feT(0, 24, '펑', 70, '#B3261E')}</g>`;
// h6 · h7 — 규칙은 딱 하나: 서로의 배를 터뜨리는 장치 / 먼저 누른 쪽만 산다 / 둘 다 안 누르면 자정에 둘 다
EM.ferule = (t, lt, a) => { const s0 = emS0('ferule'), h6 = emL1('h6'), h7 = emL1('h7'), in7 = t >= h7.t0 - 0.15, tR = emAt('h6', '규칙', 0.3), tOne = emAt('h6', '딱', 0.55) + 0.3;
  const tX = emAt('h7', '상대', 0.08), tF = emAt('h7', '먼저', 0.2), tBm = emAt('h7', '터뜨리는', 0.25), tLive = emAt('h7', '살려', 0.37), tBoth = emAt('h7', '둘', 0.56), tNo = emAt('h7', '누르면', 0.65), tMid = emAt('h7', '자정에', 0.69), tAll = emAt('h7', '터뜨린다', 0.92);
  const lx = 590, rx = 1330, by = 668, dy = 326, FS = 0.58, vk = env(t), spk = in7 ? clamp(vk * 1.4, 0, 1) : 0;
  let g = emFull('#070A14') + `<ellipse cx="960" cy="520" rx="1400" ry="800" fill="url(#feRedG)" opacity=".14"/><rect x="-400" y="-300" width="2720" height="1680" fill="url(#feGrid)" opacity=".35"/>`;
  g += feSpeaker(205, 132, 0.7, t, spk) + roChip(222, 300, '안내 방송', gfIn(t, s0 + 0.3), { fs: 30, bg: '#16070A', col: '#FF8A7A' });
  // h6: '규칙' 카드
  const kc = gfIn(t, tR - 0.1) * (in7 ? 1 - emE(t, h7.t0 - 0.15, h7.t0 + 0.2) : 1);
  if (kc > 0.01) g += roCard(960, 500, 760, 400, '', feT(0, 46, '규칙', 190, '#16070A') + `<g transform="translate(250 -150) rotate(8) scale(${f1(gfIn(t, tOne))})"><circle r="78" fill="#E5484D" ${emK(7)}/>${feT(0, 22, '1 / 1', 54, '#fff')}</g>`, { k: kc, rot: -2, bg: '#FFF6E0' }) + gfStarBurst(t, tOne, 1210, 350, { r0: 70, r1: 240, n: 10, d: 0.5 });
  if (in7) { const k0 = emE(t, h7.t0 - 0.1, h7.t0 + 0.3), ph2 = emE(t, tBoth - 0.45, tBoth - 0.05), p1 = 1 - ph2;      // p1 = 첫째 경우(먼저 누름), ph2 = 둘째 경우(아무도 안 누름)
    const fire = emE(t, tBm - 0.05, tBm + 0.3), boomR = gfIn(t, tBm + 0.28) * p1, live = gfIn(t, tLive + 0.25) * p1, mid = emE(t, tMid - 0.1, tMid + 0.9), boom2 = gfIn(t, tAll + 0.1), xk = emE(t, tX - 0.1, tX + 0.6);
    const pressL = t > tF && t < tBoth - 0.4 ? 0.5 + 0.5 * Math.sin((t - tF) * 14) * Math.exp(-(t - tF) * 1.2) : 0, dlx = lx + 120, drx = rx - 120;
    g += `<g opacity="${f1(k0)}"><rect x="320" y="176" width="1280" height="676" rx="30" fill="#0D1226" fill-opacity=".92" stroke="#FF4A3D" stroke-width="5"/>`;
    // 두 배 + 저마다의 장치
    g += feFerry(lx, by, FS, t, { heads: true, dim: boom2 > 0.3 ? 0.55 : 0 }) + feFerry(rx, by, FS, t, { flip: true, ph: 2, bars: true, wall: '#7E8698', stripe: '#8A93A6', fun: '#4A5262', dim: Math.max(boomR, boom2) > 0.3 ? 0.55 : 0 });
    g += `<path d="M360 ${by + 6} H1560" stroke="#3A52A0" stroke-width="6" stroke-linecap="round" opacity=".7"/>` + roChip(lx, by + 52, '이쪽 배', 1, { fs: 32, bg: '#16203A', col: '#FFE9A0' }) + roChip(rx, by + 52, '저쪽 배', 1, { fs: 32, bg: '#16070A', col: '#FF8A7A' });
    g += feDet(dlx, dy, 0.36, t, { glow: Math.max(pressL, 0.2), rot: 0 }) + feDet(drx, dy, 0.36, t, { glow: 0.2, rot: 0 });
    // 엇갈린 화살표: 내 장치 → 상대 배
    const arrow = (x0, x1, col, k, hot) => { if (k <= 0.01) return ''; const y0 = dy + 30, y1 = by - 170, ex = lerp(x0, x1, k), ey = lerp(y0, y1, k), an = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
      return `<path d="M${x0} ${y0} L${f1(ex)} ${f1(ey)}" stroke="${col}" stroke-width="${hot ? 14 : 8}" stroke-linecap="round" ${hot ? '' : 'stroke-dasharray="20 16"'} opacity="${hot ? 1 : 0.75}"/>` + (k > 0.97 ? `<path d="M0 0 L-36 -19 L-36 19 Z" transform="translate(${x1} ${y1}) rotate(${f1(an)})" fill="${col}"/>` : ''); };
    g += arrow(dlx + 76, rx - 130, '#FF8A7A', xk, false) + arrow(drx - 76, lx + 130, '#FF8A7A', xk, false) + (fire > 0.01 && p1 > 0.05 ? `<g opacity="${f1(p1)}">${arrow(dlx + 76, rx - 130, '#FFD84A', fire, true)}</g>` : '');
    g += roChip(960, 486, '상대 배', gfIn(t, tX + 0.1), { fs: 40, bg: '#FFD84A', col: '#16070A' });
    // 첫째 경우: 먼저 누른 쪽만 산다
    g += feBoom(rx, by - 150, 1.1, boomR, t) + roStamp(lx, by - 118, 0.95, '생존', live, '#2E9D5B', -8, '#EFFFF4') + gfRing(t, tBm + 0.28, rx, by - 110, 80, 300, '#FFD84A', 10, 0.45);
    if (t > tF - 0.05 && p1 > 0.05) g += `<g opacity="${f1(p1)}">` + roChip(dlx - 190, dy, '먼저 누름', gfIn(t, tF), { fs: 38, bg: '#E5484D', col: '#fff' }) + `</g>`;
    // 둘째 경우: 아무도 안 누르면 자정에 둘 다
    if (ph2 > 0.02) { const hand = -90 + 90 * mid, hit = t > tMid + 0.9;
      g += `<g opacity="${f1(ph2)}">` + roChip(dlx - 180, dy, '안 누름', gfIn(t, tBoth + 0.1), { fs: 38, bg: '#3A4670', col: '#fff' }) + roChip(drx + 180, dy, '안 누름', gfIn(t, tBoth + 0.35), { fs: 38, bg: '#3A4670', col: '#fff' });
      g += `<g transform="translate(960 286) scale(${f1(gfIn(t, tNo + 0.1) * (hit ? 1 + 0.12 * Math.exp(-(t - tMid - 0.9) * 6) : 1) * 1.15)})"><circle r="70" fill="${hit ? '#FF4A3D' : '#16203A'}" ${emK(7)}/><circle r="56" fill="#FFF8EA"/><path d="M0 -50 V-40 M50 0 H40 M0 50 V40 M-50 0 H-40" stroke="#141414" stroke-width="6" stroke-linecap="round"/><path d="M0 0 L0 -44" stroke="#141414" stroke-width="8" stroke-linecap="round"/><path d="M0 0 L0 -38" stroke="#E5484D" stroke-width="7" stroke-linecap="round" transform="rotate(${f1(hand)})"/><circle r="7" fill="#141414"/></g>` + roChip(960, 394, '자정', gfIn(t, tMid), { fs: 34, bg: hit ? '#E5484D' : '#16203A', col: '#fff' });
      g += feBoom(lx, by - 150, 1.1, boom2, t) + feBoom(rx, by - 150, 1.1, gfIn(t, tAll + 0.22), t) + `</g>`; }
    // 아래 정리 줄
    const r1 = gfIn(t, tLive + 0.5), r2 = gfIn(t, tAll + 0.55);
    g += `<g transform="translate(960 786)">` + (r1 > 0.01 ? `<g transform="translate(${r2 > 0.01 ? -316 : 0} 0) scale(${f1(clamp(r1, 0, 1.1))})" opacity="${f1(r2 > 0.01 ? 0.55 : 1)}"><rect x="-290" y="-42" width="580" height="84" rx="16" fill="#12331F" stroke="#2E9D5B" stroke-width="4"/>${feT(0, 15, '① 먼저 누른 쪽만 생존', 42, '#BFF5D2')}</g>` : '') +
      (r2 > 0.01 ? `<g transform="translate(306 0) scale(${f1(clamp(r2, 0, 1.1))})"><rect x="-304" y="-42" width="608" height="84" rx="16" fill="#3A0F12" stroke="#FF4A3D" stroke-width="4"/>${feT(0, 15, '② 둘 다 안 누르면 둘 다 펑', 42, '#FFC9BE')}</g>` : '') + `</g></g>`;
    if (boom2 > 0.01) g += emFull('#FF3B30', 0.3 * Math.exp(-(t - tAll - 0.1) * 3)); }
  g += emFull('url(#feDark)', 0.45);
  const hk = in7 ? clamp((t - (tLive + 0.6)) / 0.35, 0, 1) : 0;
  return { g, over: feHUD(t, { k: hk, ruleK: 1, rule: emE(t, tLive + 0.9, tLive + 1.3) }),
    cam: emShots(t, [[s0 - 1, 900, 500, 1.12], [h7.t0 - 0.15, 960, 520, 1.0], [tF - 0.3, 980, 500, 1.1, 'move', 0.7], [tBoth - 0.5, 960, 520, 1.02, 'move', 0.7]], 0.02) }; };

// 갑판 세트(셋째 사람 시점): 바다 · 저쪽 배 · 난간 · 바닥
function feDeckSet(t) { const hy = 470; return feSky(t, { hy, moon: [300, 120] }) + feSea(t, { hy, n: 6 }) + feFar(t, 1500, hy + 6, 0.2) + feRail(640, { fy: 800 }) +
  `<path d="M210 800 V250" stroke="#070A14" stroke-width="22" stroke-linecap="round"/><path d="M210 800 V250" stroke="#5A6278" stroke-width="10" stroke-linecap="round"/><ellipse cx="210" cy="236" rx="46" ry="20" fill="#2A2F3E" ${FEK(6)}/><ellipse cx="210" cy="250" rx="30" ry="12" fill="#FFE7A8"/><path d="M180 256 L-40 900 H460 L240 256 Z" fill="#FFE7A8" opacity=".08"/>`; }
const feExtraC = [emC({ vest: '#6F86B8', vshade: 'rgba(0,0,0,0.25)' }), emC({ vest: '#B88A9A', vshade: 'rgba(0,0,0,0.25)' }), emC({ vest: '#7FA890', vshade: 'rgba(0,0,0,0.25)' }), emC({ vest: '#A8A07A', vshade: 'rgba(0,0,0,0.25)' })];
// h8 ~ h10 — 상상해 볼까요 → 갑판 위의 제로(기폭 장치를 든 채) → 제로 시점: 버튼 위에서 멈춘 손
EM.fedeck = (t, lt, a) => { const s0 = emS0('fedeck'), h8 = emL1('h8'), h9 = emL1('h9'), h10 = emL1('h10'), in10 = t >= h10.t0 - 0.15, tIm = emAt('h8', '상상', 0.45), tDk = emAt('h9', '판', 0.6), tCv = emAt('h9', '시민', 0.47);
  const tP1 = emAt('h10', '버튼', 0.17), tQ1 = emAt('h10', '누르실', 0.28), tOr = emAt('h10', '아니면', 0.46), tQ2 = emAt('h10', '못', 0.75);
  if (in10) { const u = emE(t, h10.t0 - 0.15, h10.t1 + 0.6), hv = emE(t, h10.t0 - 0.1, tQ1 + 0.1), back = emE(t, tQ2 - 0.1, tQ2 + 0.5), bpm = lerp(118, 128, emE(t, h10.t0, tQ1 + 0.4)), ph = ((feBeats(t, bpm) % 1) + 1) % 1, beat = Math.exp(-(((ph - 0.12 + 1) % 1)) * 7);
    let g = feSky(t, { hy: 400, moon: [300, 110] }) + feSea(t, { hy: 400, n: 6 }) + feFar(t, 1500, 406, 0.2) + feRail(650, { fy: 800 }) + emFull('url(#feDark)', 0.6);
    g += fePov(t, { cx: 960, cy: 690, s: 1.12, hover: hv * (1 - 0.35 * back), glow: 0.55 + 0.45 * beat, trem: 3 + 3 * hv });
    g += emFull('url(#feVigR)', 0.25 + 0.4 * beat);
    const chip = (x, lab, t0, col) => { const k = gfIn(t, t0); return k <= 0.01 ? '' : `<g transform="translate(${x} 470) scale(${f1(clamp(k, 0, 1.15))})"><rect x="-170" y="-46" width="340" height="92" rx="20" fill="#0A0D18" fill-opacity=".9" stroke="${col}" stroke-width="5"/><path d="M-136 -16 L-112 0 L-136 16 Z" fill="${col}"/>${feT(14, 17, lab, 46, '#fff')}</g>`; };
    const over = chip(330, '누른다', tQ1 + 0.15, '#FF5A4A') + chip(1590, '못 누른다', tQ2 + 0.2, '#7FB8FF') +
      `<path d="${feEcgPath(t, bpm, 0, 1920, 968, 1.9, 300)}" fill="none" stroke="#FF5A4A" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" opacity=".9"/>` + feHUD(t, { ruleK: 1, rule: 1 }) + feBPM(t, { bpm });
    return { g, over, cam: [lerp(960, 985, u), lerp(560, 640, u), lerp(1.0, 1.3, u)] }; }
  const kD = emE(t, h9.t0 - 0.35, h9.t0 + 0.25), zx = 960, zy = 905, tHold = h9.t0 - 0.2, hold = t > tHold;
  let g = feDeckSet(t);
  // 다른 시민들(제로를 본다)
  [[330, 890, 0.82, 0.5, 0], [540, 876, 0.8, 0.4, 1], [1370, 876, 0.8, -0.4, 2], [1590, 890, 0.82, -0.5, 3]].forEach(([x, y, s, tu, i]) => { g += shadow(x, y + 2, 60 * s, 0.3) + feExtraC[i]({ t, seed: 20 + i * 7, x, y, s, turn: tu, look: [tu * 1.6, 0], ex: emEx(i % 2 ? 'z민망' : 'z당황'), pose: A2.pose({ hL: [160, 330 + i * 4], hR: [240, 330 - i * 4] }) }); });
  if (kD < 0.999) g += emG('', emStage(t, { bg: '#0B1022' }), 1 - kD);      // h8은 어두운 무대(아직 상상 전), h9에서 갑판이 드러난다
  const det = `<g transform="translate(-28 6)">${feDet(0, 0, 0.2, t, { glow: 0.5 + 0.3 * Math.sin(t * 8), rot: 0 })}</g>`;
  const o = hold ? { seed: 6, turn: t > tDk ? 0.25 : 0, look: t > tDk ? [0.7, -0.1] : [0, 0.6], ex: emEx(t > tDk ? 'z소름' : 'z당황'), sweat: true, pose: A2.pose({ hL: [170 + Math.sin(t * 40) * 1.5, 348], hR: [230 + Math.sin(t * 40) * 1.5, 348] }), holdR: det }
    : { seed: 6, look: [-0.5, -0.6], tilt: -5, ex: emEx(t > tIm ? 'z멍' : 'z기본'), pose: A2.pose({ hL: [150, 400], hR: [232, 250] }), armFront: 'R' };
  g += shadow(zx, zy + 2, 70, 0.35) + emZ(Object.assign({ t, x: zx, y: zy, s: 1.0 }, o));
  if (!hold) g += emThink(t, tIm - 0.1, 530, 350, 420, 300, feFerry(0, 70, 0.34, t, { heads: true }) + `<path d="M-170 74 H170" stroke="#3A52A0" stroke-width="6" stroke-linecap="round"/>`, { from: [zx - 120, 470], t1: h9.t0 - 0.35 });
  else g += roChip(zx, 250, '시민 배 · 갑판', gfIn(t, tCv), { fs: 36, bg: '#16203A', col: '#FFE9A0' });
  g += emFull('#0A1440', 0.18) + emFull('url(#feDark)', 0.5);
  return { g, over: feHUD(t, { ruleK: 1, rule: 1 }) + feBPM(t, { bpm: lerp(104, 118, emE(t, s0, h10.t0)) }),
    cam: emShots(t, [[s0 - 1, 860, 530, 1.25], [h9.t0 - 0.2, 960, 540, 1.0], [tDk + 0.2, 960, 500, 1.3, 'move', 0.8]], 0.03) }; };

// h11 — 제목 카드(채널명 없음)
EM.fetitle = (t, lt, a) => { const s0 = emS0('fetitle'), k1 = gfIn(t, s0 + 0.2), k2 = gfIn(t, s0 + 0.6), kl = emE(t, s0 + 1.0, s0 + 1.6);
  let g = emFull('#05070E') + `<ellipse cx="960" cy="520" rx="1300" ry="700" fill="url(#feRedG)" opacity=".16"/>`;
  g += feFerry(330, 890, 0.42, t, { heads: true }) + feFerry(1590, 890, 0.42, t, { flip: true, ph: 2, bars: true, wall: '#7E8698', stripe: '#8A93A6', fun: '#4A5262' }) + `<path d="M-400 892 H2320" stroke="#3A52A0" stroke-width="5" opacity=".7"/><rect x="-400" y="894" width="2720" height="400" fill="#070B18"/>`;
  g += `<g transform="translate(960 372) scale(${f1(k1)})"><rect x="-190" y="-48" width="380" height="84" rx="16" fill="#16070A" stroke="#FF4A3D" stroke-width="4"/>${feT(0, 12, '배 두 척 실험', 48, '#FF8A7A')}</g>`;
  g += `<g transform="translate(960 560) scale(${f1(k2)})">${feT(0, 0, '조커가 진', 150, '#fff', { st: '#000', sw: 16 })}</g><g transform="translate(960 730) scale(${f1(gfIn(t, s0 + 0.85))})">${feT(0, 0, '진짜 이유', 170, '#FFD84A', { st: '#000', sw: 18 })}</g>`;
  g += `<path d="M${f1(960 - 400 * kl)} 780 H${f1(960 + 400 * kl)}" stroke="#FF4A3D" stroke-width="12" stroke-linecap="round" opacity="${kl > 0.01 ? 1 : 0}"/>`;
  return { g: g + emFull('url(#feDark)', 0.6), cam: emShots(t, [[s0 - 1, 960, 540, 1.0]], 0.05) }; };
