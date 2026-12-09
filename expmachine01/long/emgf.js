/* 경험 기계 편 — 장면(1막: 인트로 + 전개 1). 운영자 연출 가이드(expmachine01/원본_연출가이드.txt)를 따른다.
   인물: 원래 제로(흰 머리 + 주황 티, char). 움직임: zw/motion2.js. 이름 접두사 em.
   규칙: 기기 화면은 제로 시점(두 손 + 폰)에서만, 얼굴 샷은 폰 뒷면 + 얼굴에 푸른 빛. 손가락으로 화면을 누르거나 튕기지 않는다(피드는 저절로 넘어감).
   이불을 머리까지 뒤집어쓰지 않는다(침대에 앉아 허리까지). 실제 상표 · 로고 없음. */

const EM_TEE = '#FF9A55';
const emZ = (o = {}) => { const s = char(Object.assign({ goggles: 'none', vest: EM_TEE, patch: false, tee: true, vshade: 'rgba(150,60,0,0.22)' }, o));
  return o.night ? `<g filter="url(#emNight)">${s}</g>` : `<g filter="url(#halo)">${s}</g>`; };
const emEx = n => ({ expr: n, prev: n, k: 1, blink: 0 });
const emW = (a, key, fb) => { const w = (a._words || []).find(x => x.w.includes(key)); return w ? w.t + 0.15 : fb * (a._dur || 3); };   // 줄 안에서 낱말이 시작되는 lt
const emLine = id => (TL.lines || []).find(l => l.id === id);
const emAt = (id, key, fb = 0) => { const l = emLine(id); if (!l) return 1e9; const w = (l.words || []).find(x => x.w.includes(key)); return l.t0 + (w ? w.t : fb * (l.t1 - l.t0)); };
const emS0 = sc => { const l = (TL.lines || []).find(x => x.scene === sc); return l ? l.t0 - 0.15 : 0; };   // 장면이 시작한 시각
const emE = (t, a, b) => easeInOut(clamp((t - a) / Math.max(0.01, b - a), 0, 1));
const emSerif = "'Noto Serif CJK KR', 'Noto Serif CJK JP', serif";

function emDefs() { return `
<filter id="emNight" x="-30%" y="-30%" width="160%" height="160%"><feColorMatrix type="matrix" values="0.5 0 0 0 0.01  0 0.58 0 0 0.03  0 0 0.82 0 0.09  0 0 0 1 0"/><feMorphology in="SourceAlpha" operator="dilate" radius="4" result="d"/><feFlood flood-color="#7FD8FF" flood-opacity=".35"/><feComposite in2="d" operator="in" result="rim"/><feMerge><feMergeNode in="rim"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="emBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
<filter id="emBlur2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>
<filter id="emGlowF" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<radialGradient id="emCyan" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#8FF0FF" stop-opacity=".9"/><stop offset=".45" stop-color="#3CC8F0" stop-opacity=".35"/><stop offset="1" stop-color="#1A6FB0" stop-opacity="0"/></radialGradient>
<radialGradient id="emWarm" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE3A8" stop-opacity=".85"/><stop offset=".5" stop-color="#FFC878" stop-opacity=".3"/><stop offset="1" stop-color="#FFC878" stop-opacity="0"/></radialGradient>
<radialGradient id="emPhone" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#B9E6FF" stop-opacity=".75"/><stop offset=".5" stop-color="#5AA8F0" stop-opacity=".25"/><stop offset="1" stop-color="#5AA8F0" stop-opacity="0"/></radialGradient>
<linearGradient id="emRoom" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03050B"/><stop offset=".6" stop-color="#0A1326"/><stop offset="1" stop-color="#101C36"/></linearGradient>
<linearGradient id="emGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFF6FF" stop-opacity=".55"/><stop offset=".5" stop-color="#6FD6F5" stop-opacity=".22"/><stop offset="1" stop-color="#2C8FC8" stop-opacity=".35"/></linearGradient>
<linearGradient id="emShell" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2F6FA"/><stop offset=".55" stop-color="#C9D3DE"/><stop offset="1" stop-color="#8E9AA8"/></linearGradient>
<linearGradient id="emDreamBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1B1F4E"/><stop offset=".55" stop-color="#3A2F6E"/><stop offset="1" stop-color="#5C3C7A"/></linearGradient>
<linearGradient id="emNightWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0C1838"/><stop offset="1" stop-color="#1E2C58"/></linearGradient>
<linearGradient id="emDoorLight" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFE9C2" stop-opacity=".0"/><stop offset=".4" stop-color="#FFE9C2" stop-opacity=".55"/><stop offset="1" stop-color="#FFE9C2" stop-opacity=".0"/></linearGradient>`; }

/* ---------- 공통 조각 ---------- */
// 안개(바닥에 깔리는 옅은 띠 여러 장, 천천히 흐름)
const emFog = (t, y, col = '#7FD8FF', op = 0.12, n = 6) => `<g filter="url(#emBlur)">${Array.from({ length: n }, (_, i) => { const x = ((t * (14 + i * 3) + i * 420) % 2800) - 400; return `<ellipse cx="${f1(x)}" cy="${y + (i % 3) * 18}" rx="${300 + i * 40}" ry="${36 + (i % 2) * 14}" fill="${col}" opacity="${op}"/>`; }).join('')}</g>`;
// 위에서 떨어지는 빛기둥
const emSpot = (x, y0, y1, w0, w1, col = '#9FE8FF', op = 0.14) => `<path d="M${x - w0} ${y0} L${x + w0} ${y0} L${x + w1} ${y1} L${x - w1} ${y1} Z" fill="${col}" opacity="${op}" filter="url(#emBlur2)"/>`;
// 떠다니는 빛 알갱이
const emDust = (t, n, x0, x1, y0, y1, col = '#BFF3FF', seed = 1) => Array.from({ length: n }, (_, i) => { const k = stR(i, seed), x = x0 + (x1 - x0) * k + Math.sin(t * 0.4 + i) * 20, y = y1 - ((t * (8 + k * 14) + stR(i, seed + 3) * (y1 - y0)) % (y1 - y0));
  return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(2 + k * 3)}" fill="${col}" opacity="${f1(0.25 + 0.5 * Math.abs(Math.sin(t * 1.3 + i)))}"/>`; }).join('');

/* ---------- 캡슐(경험 기계) ---------- cx, cy = 몸체 가운데, s = 크기, o.lid = 덮개 열림 0(닫힘)~1(열림), o.lock = 잠금(0~1), o.sil = 안에 누운 실루엣 */
function emCapsule(t, cx, cy, s = 1, o = {}) { const glow = 0.75 + 0.25 * Math.sin(t * 1.6), lid = clamp(o.lid == null ? 0 : o.lid, 0, 1), lk = clamp(o.lock || 0, 0, 1);
  let g = `<g transform="translate(${f1(cx)} ${f1(cy)}) scale(${s})">`;
  g += `<ellipse cx="0" cy="210" rx="560" ry="60" fill="url(#emCyan)" opacity="${f1(0.55 * glow)}"/>`;                       // 바닥에 번진 빛
  g += `<path d="M-330 150 L330 150 L380 210 L-380 210 Z" fill="#1E2838" stroke="#0A0F18" stroke-width="6"/><path d="M-360 196 H360" stroke="#3CC8F0" stroke-width="5" opacity="${f1(0.5 + 0.5 * glow)}"/>`;   // 받침
  g += `<path d="M-300 210 Q-340 260 -460 268 M300 210 Q340 260 470 262" fill="none" stroke="#141C2A" stroke-width="14" stroke-linecap="round"/>`;   // 줄
  // 아래 껍데기
  g += `<path d="M-440 40 Q-440 150 -320 150 L320 150 Q440 150 440 40 Z" fill="url(#emShell)" stroke="#0A0F18" stroke-width="7"/>`;
  for (let i = 0; i < 9; i++) g += `<circle cx="${-240 + i * 60}" cy="112" r="6" fill="#3CC8F0" opacity="${f1(0.35 + 0.65 * Math.max(0, Math.sin(t * 3 - i * 0.6)))}"/>`;
  // 안쪽 빛 + 누운 실루엣
  g += `<path d="M-420 40 Q-400 -120 0 -130 Q400 -120 420 40 Z" fill="#0E2A44"/><ellipse cx="0" cy="-20" rx="380" ry="120" fill="url(#emCyan)" opacity="${f1(0.8 * glow)}"/>`;
  if (o.sil) { const k = clamp(o.sil, 0, 1); g += `<g opacity="${f1(k)}" filter="url(#emBlur2)"><ellipse cx="-230" cy="-6" rx="70" ry="62" fill="#0B1D33"/><rect x="-170" y="-40" width="380" height="74" rx="36" fill="#0B1D33"/></g>` +
    `<path d="M-252 10 Q-232 26 -212 10" fill="none" stroke="#BFF3FF" stroke-width="6" stroke-linecap="round" opacity="${f1(k * 0.85)}"/>`; }
  // 유리 덮개(열리면 뒤로 젖혀짐)
  g += `<g transform="translate(0 40) rotate(${f1(-lid * 38)} 430 0) translate(0 -40)"><path d="M-440 40 Q-420 -150 0 -160 Q420 -150 440 40 Z" fill="url(#emGlass)" stroke="#BFF3FF" stroke-width="6" stroke-opacity=".8"/>` +
    `<path d="M-330 -60 Q-200 -138 20 -140" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".45"/><path d="M200 -120 Q300 -100 360 -50" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".3"/></g>`;
  // 잠금 표시(받침 오른쪽)
  const lc = lk > 0.5 ? '#FF5A5A' : '#3CC8F0';
  g += `<rect x="250" y="160" width="64" height="30" rx="8" fill="#0A0F18" stroke="${lc}" stroke-width="4"/><circle cx="${f1(266 + lk * 32)}" cy="175" r="9" fill="${lc}"/>`;
  return g + `</g>`; }

// 어두운 캡슐 방(바닥 반사 · 안개 · 빛기둥)
function emRoom(t, o = {}) { let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="url(#emRoom)"/>`;
  g += emSpot(960, -100, 900, 160, 520, '#9FE8FF', 0.08 * (o.spot == null ? 1 : o.spot));
  g += `<rect x="-400" y="900" width="2720" height="500" fill="#0B1424"/><path d="M-400 900 H2320" stroke="#1C2C48" stroke-width="4"/>`;
  for (let i = -8; i <= 8; i++) g += `<path d="M${960 + i * 140} 900 L${960 + i * 420} 1400" stroke="#14223C" stroke-width="3"/>`;
  return g; }

/* ---------- 꿈속 아이콘(직접 그림) ---------- */
const emJ = `stroke="#141414" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const EM_ICON = {
  money: `<g><ellipse cx="0" cy="18" rx="40" ry="12" fill="#E8C24A" ${emJ}/><rect x="-40" y="-6" width="80" height="24" fill="#E8C24A" stroke="none"/><path d="M-40 -6 V18 M40 -6 V18" ${emJ}/><ellipse cx="0" cy="-6" rx="40" ry="12" fill="#F6D86A" ${emJ}/><path d="M-6 -12 L6 -12" stroke="#B8902A" stroke-width="4"/>` +
    `<path d="M44 -40 Q34 -24 44 -18 Q54 -24 44 -40 Z" fill="#9ED8FF" stroke="#141414" stroke-width="3"/></g>`,
  boss: `<g><circle cx="0" cy="-22" r="24" fill="#5A6070" ${emJ}/><path d="M-34 36 Q-34 6 0 6 Q34 6 34 36 Z" fill="#3A3F4E" ${emJ}/><path d="M0 8 L-6 22 L0 34 L6 22 Z" fill="#C0392B"/><path d="M14 -40 l10 -10 m-4 14 l12 -4" stroke="#FF5A5A" stroke-width="5" stroke-linecap="round"/></g>`,
  broken: `<g><path d="M0 34 C-40 6 -46 -18 -26 -30 C-12 -38 -2 -28 0 -20 L-8 -4 L6 8 L-2 22 Z" fill="#FF7EA0" ${emJ}/><path d="M6 -24 C12 -36 34 -38 42 -22 C50 -4 30 16 8 34 L14 16 L2 4 L12 -10 Z" fill="#FF7EA0" ${emJ}/></g>`,
  trophy: `<g><path d="M-26 -34 H26 Q26 6 0 14 Q-26 6 -26 -34 Z" fill="#F6C944" ${emJ}/><path d="M-26 -26 Q-46 -26 -42 -8 Q-38 4 -22 2 M26 -26 Q46 -26 42 -8 Q38 4 22 2" fill="none" ${emJ}/><rect x="-6" y="14" width="12" height="12" fill="#E0A82E" ${emJ}/><rect x="-22" y="26" width="44" height="12" rx="3" fill="#B8862E" ${emJ}/><path d="M-12 -24 Q-14 -8 -6 2" stroke="#fff" stroke-width="5" opacity=".5" fill="none"/></g>`,
  heart: `<g><path d="M0 32 C-44 4 -46 -26 -24 -34 C-10 -38 -2 -28 0 -20 C2 -28 10 -38 24 -34 C46 -26 44 4 0 32 Z" fill="#FF6F91" ${emJ}/><path d="M-26 -18 Q-24 -28 -14 -28" stroke="#fff" stroke-width="5" opacity=".6" fill="none"/></g>`,
  sun: `<g>${Array.from({ length: 8 }, (_, i) => `<path d="M0 -42 V-54" transform="rotate(${i * 45})" stroke="#F6B93B" stroke-width="7" stroke-linecap="round"/>`).join('')}<circle r="30" fill="#FFD84A" ${emJ}/><path d="M-12 4 Q0 14 12 4" fill="none" stroke="#141414" stroke-width="4" stroke-linecap="round"/><circle cx="-10" cy="-8" r="4" fill="#141414"/><circle cx="10" cy="-8" r="4" fill="#141414"/></g>`,
  play: `<g><rect x="-34" y="-26" width="68" height="52" rx="12" fill="#FF5A6E" ${emJ}/><path d="M-8 -12 L14 0 L-8 12 Z" fill="#fff"/></g>`,
  glass: `<g><path d="M-18 -30 L18 -30 L14 30 L-14 30 Z" fill="#DFF3FF" fill-opacity=".8" ${emJ}/><path d="M-16 -6 L16 -6 L14 30 L-14 30 Z" fill="#BFE7F5"/><path d="M-18 -30 L18 -30 L14 30 L-14 30 Z" fill="none" ${emJ}/><path d="M-10 -22 V20" stroke="#fff" stroke-width="4" opacity=".7"/></g>`,
  level: `<g><rect x="-62" y="-22" width="124" height="44" rx="12" fill="#7CE07A" ${emJ}/><text x="0" y="10" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="26" fill="#14361A">LEVEL UP</text></g>`,
  sword: `<g transform="rotate(-35)"><rect x="-5" y="-50" width="10" height="64" rx="3" fill="#E4ECF4" ${emJ}/><rect x="-18" y="12" width="36" height="8" rx="3" fill="#B8862E" ${emJ}/><rect x="-5" y="20" width="10" height="20" rx="3" fill="#7A4A2A" ${emJ}/></g>`,
  star: `<g><path d="M0 -34 L10 -10 L34 -8 L16 8 L22 32 L0 20 L-22 32 L-16 8 L-34 -8 L-10 -10 Z" fill="#FFE14A" ${emJ}/></g>`
};
// 비눗방울 속 아이콘: pop 시각이 되면 커졌다가 반짝이며 사라진다
function emBubble(t, x, y, r, icon, o = {}) { const tIn = o.tIn == null ? -9 : o.tIn, tPop = o.tPop == null ? 1e9 : o.tPop;
  if (t < tIn) return ''; const k = easeOutBack(clamp((t - tIn) / 0.5, 0, 1)), fy = Math.sin(t * 1.2 + x * 0.01) * 10;
  if (t > tPop + 0.45) return ''; let sc = k, op = 1;
  if (t > tPop) { const u = (t - tPop) / 0.45; sc = 1 + 0.25 * u; op = 1 - u; }
  let g = `<g transform="translate(${f1(x)} ${f1(y + fy)}) scale(${f1(sc * 100) / 100})" opacity="${f1(op)}"><circle r="${r}" fill="${o.warm ? '#FFF1D6' : '#CFE8FF'}" fill-opacity=".22" stroke="#fff" stroke-opacity=".7" stroke-width="4"/>` +
    `<path d="M${-r * 0.6} ${-r * 0.45} Q${-r * 0.4} ${-r * 0.75} ${-r * 0.05} ${-r * 0.8}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>` + `<g transform="scale(${f1(r / 60)})">${EM_ICON[icon]}</g></g>`;
  if (t > tPop && t < tPop + 0.6) { const u = (t - tPop) / 0.6; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g += `<circle cx="${f1(x + Math.cos(a) * r * (1 + u))}" cy="${f1(y + fy + Math.sin(a) * r * (1 + u))}" r="${f1(5 * (1 - u))}" fill="#fff"/>`; } }
  return g; }

/* ---------- 자막(영화처럼: 흰 명조체, 인트로의 질문 문장은 화면 가운데) ---------- */
// 질문 줄 뒤에 말 없는 질문 줄(x7)이 오면 그 끝까지 질문을 남긴다
const emQHold = (L, x) => { const nx = L[L.indexOf(x) + 1]; return nx && !nx.sub && nx.args && nx.args.q ? nx.t1 - x.t1 : 0; };
const emHL = s => esc(s).replace(/'([^']+)'/g, (m, w) => `<tspan fill="#FFD84A">'${w}'</tspan>`);
function emSubtitle(t) { const L = TL.lines || []; let l = null; for (const x of L) if (x.sub && t >= x.t0 - 0.1 && t <= x.t1 + 0.35 + emQHold(L, x)) l = x;
  if (!l) return ''; const cues = cuesOf(l); let c = cues[0]; for (const q of cues) if (t >= q.t0 - 0.05) c = q;
  const fin = clamp((t - (l.t0 - 0.1)) / 0.25, 0, 1) * clamp((l.t1 + 0.35 - t) / 0.3, 0, 1);
  if (l.args && l.args.q) { const big = 54; const lines = l.sub.length > 26 ? cuesOf(l).map(q => q.text) : [l.sub];
    const hold = emQHold(L, l), te = l.t1 + hold;
    const op = clamp((t - (l.t0 - 0.1)) / 0.6, 0, 1) * clamp((te + 1.0 - t) / 0.5, 0, 1);
    if (t > te + 1.0) return '';
    // 인물 · 캡슐이 있는 장면에서는 위쪽 가운데. 마지막 질문은 화면이 어두워지면서 가운데로 내려와 여운으로 남는다
    const cy = l.scene === 'emvoid' ? 540 : (l.scene === 'emwindow' ? lerp(118, 330, hold ? emE(t, l.t1 + 0.3, l.t1 + 1.8) : 0) : 150);
    return `<g opacity="${f1(op)}">${lines.map((s, i) => `<text x="960" y="${f1(cy + (i - (lines.length - 1) / 2) * 78)}" text-anchor="middle" font-family="${emSerif}" font-weight="700" font-size="${big}" fill="#fff" stroke="#000" stroke-opacity=".55" stroke-width="10" paint-order="stroke" letter-spacing="2">${esc(s)}</text>`).join('')}</g>`; }
  if (l.scene === 'emvoid' || l.scene === 'emcap' || l.scene === 'emdream' || l.scene === 'emerase' || l.scene === 'emask' || l.scene === 'emlock') return '';   // 인트로는 질문 문장만(가이드)
  const col = l.v === 'Z' ? '#FFD9B8' : '#fff', pw = Math.min(1700, gfTextW(c.text, 44) + 70);   // 자막 띠: 어떤 배경 · 인물 위에서도 읽히게
  return `<g opacity="${f1(fin)}"><rect x="${f1(960 - pw / 2)}" y="948" width="${f1(pw)}" height="74" rx="16" fill="#0A0D18" opacity=".62"/><text x="960" y="1000" text-anchor="middle" font-family="${emSerif}" font-weight="700" font-size="44" fill="${col}" stroke="#000" stroke-opacity=".7" stroke-width="7" paint-order="stroke">${emHL(c.text)}</text></g>`; }

/* =================== 장면 =================== */
const EM = {};
// 0. 암전 → 멀리 푸른빛 하나
EM.emvoid = (t, lt, a) => { const k = clamp((t - emAt('i1', '상상', 0.6)) / 2.0, 0, 1);
  return { g: `<rect x="-400" y="-300" width="2720" height="1680" fill="#000"/><circle cx="960" cy="560" r="${f1(40 + 160 * k)}" fill="url(#emCyan)" opacity="${f1(k * 0.7)}"/>`, cam: [960, 540, 1] }; };
// 1. 캡슐이 서서히 드러남 → 제로가 정면을 본다(무표정) → 캡슐 안 실루엣(인서트)
EM.emcap = (t, lt, a) => { const s0 = emS0('emcap'), u = t - s0, rev = emE(u, 0, 1.6), zIn = emE(u, 1.0, 1.8), ins = a._id === 'i3' && lt > emW(a, '눕기', 0.35) - 0.2;
  if (ins) { // 인서트: 유리 너머 누워서 미소 짓는 실루엣
    const k = emE(lt, emW(a, '눕기', 0.35) - 0.2, emW(a, '눕기', 0.35) + 0.6);
    return { g: emRoom(t, { spot: 0.4 }) + emCapsule(t, 960, 560, 1.9, { sil: k }) + emDust(t, 26, 300, 1620, 200, 800) + emFog(t, 900, '#7FD8FF', 0.1), cam: [960, 520, 1.05 + 0.04 * clamp(lt / 6, 0, 1)] }; }
  let g = `<g opacity="${f1(rev)}">` + emRoom(t) + emCapsule(t, 960, 700, 1.05) + emFog(t, 890, '#7FD8FF', 0.12) + emDust(t, 22, 300, 1620, 300, 880) + `</g>`;
  if (zIn > 0) g += `<g opacity="${f1(zIn)}">${shadow(960, 1002, 70, 0.3)}${emZ({ t, seed: 3, x: 960, y: 1010, s: 0.98, night: true, ex: emEx('기본'), look: [0, 0.05], still: false })}</g>`;
  return { g, cam: [960, 600 - 30 * rev, 1.0 + 0.1 * clamp(u / 5, 0, 1)] }; };
// 2. 꿈속: 걱정은 방울째 터지고, 성공 · 사랑 · 좋은 일이 피어난다
EM.emdream = (t, lt, a) => { const s0 = emS0('emdream'), u = t - s0;
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="url(#emDreamBg)"/>` + Array.from({ length: 18 }, (_, i) => `<circle cx="${f1((stR(i, 2) * 2400 - 240 + t * (6 + i)) % 2400 - 240)}" cy="${f1(stR(i, 3) * 1080)}" r="${f1(30 + stR(i, 4) * 70)}" fill="${['#8FB8FF', '#C9A8FF', '#FFB8E0'][i % 3]}" opacity=".12" filter="url(#emBlur2)"/>`).join('');
  g += emDust(t, 30, 0, 1920, 0, 1080, '#fff', 4);
  const l4 = emLine('i4'), l5 = emLine('i5'), l6 = emLine('i6');
  if (l4) { g += emBubble(t, 700, 470, 120, 'money', { tIn: l4.t0 + 0.1, tPop: emAt('i4', '없어', 0.8) + 0.1 }); }
  if (l5) { g += emBubble(t, 1080, 380, 110, 'boss', { tIn: l5.t0 + 0.1, tPop: emAt('i5', '없고', 0.45) + 0.1 }) + emBubble(t, 1300, 600, 105, 'broken', { tIn: emAt('i5', '믿었던', 0.5), tPop: emAt('i5', '없죠', 0.9) + 0.1 }); }
  if (l6) { g += `<circle cx="960" cy="560" r="${f1(200 + 400 * emE(t, l6.t0, l6.t1))}" fill="url(#emWarm)" opacity="${f1(0.7 * emE(t, l6.t0, l6.t0 + 2))}"/>`;
    g += emBubble(t, 620, 520, 120, 'trophy', { tIn: emAt('i6', '성공', 0.3), warm: true }) + emBubble(t, 960, 400, 130, 'heart', { tIn: emAt('i6', '사랑', 0.5), warm: true }) + emBubble(t, 1300, 540, 120, 'sun', { tIn: emAt('i6', '기분', 0.65), warm: true });
    const kk = emE(t, emAt('i6', '생생', 0.85), l6.t1 + 0.5); for (let i = 0; i < 12; i++) g += gfTwinkle(t, 260 + i * 130, 200 + stR(i, 7) * 700, 16 * kk, i, '#FFF4C8'); }
  return { g, cam: [960, 540, 1.0 + 0.05 * clamp(u / 14, 0, 1)] }; };
// 3. '가짜'라는 기억이 지워진다 → '진짜 현실'
EM.emerase = (t, lt, a) => { const s0 = emS0('emerase'), u = t - s0, tE = emAt('i7', '지워', 0.8), tR = emAt('i8', '진짜', 0.5);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="url(#emDreamBg)"/>` + emDust(t, 30, 0, 1920, 0, 1080, '#fff', 6);
  g += emCapsule(t, 960, 680, 1.25, { sil: 1 });
  // 메모 카드 '이건 가짜'(실루엣 머리 위) — 지우개 빛이 지나가며 지운다
  const cx = 660, cy = 330, wipe = clamp((t - tE + 0.2) / 0.9, 0, 1), show = emE(t, s0 + 0.3, s0 + 0.9);
  g += `<g opacity="${f1(show)}" transform="translate(${cx} ${cy}) rotate(-4)"><rect x="-170" y="-60" width="340" height="120" rx="14" fill="#FFF6D6" stroke="#141414" stroke-width="5"/>` +
    `<defs><clipPath id="emWipe"><rect x="${f1(-180 + 360 * wipe)}" y="-80" width="400" height="160"/></clipPath></defs><g clip-path="url(#emWipe)"><text x="0" y="18" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="54" fill="#C0392B">이건 가짜</text></g>` +
    (wipe > 0 && wipe < 1 ? `<rect x="${f1(-180 + 360 * wipe - 14)}" y="-70" width="28" height="140" rx="10" fill="#BFF3FF" opacity=".9" filter="url(#emGlowF)"/>` : '') + `</g>`;
  const kR = emE(t, tR - 0.1, tR + 0.6);
  if (kR > 0) g += `<g opacity="${f1(kR)}" transform="translate(${cx} ${cy}) rotate(-4) scale(${f1(0.8 + 0.2 * kR)})"><text x="0" y="18" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="54" fill="#1E7A4A">진짜 현실</text></g>`;
  return { g, cam: [900, 520, 1.0 + 0.06 * clamp(u / 7, 0, 1)] }; };
// 4. 질문: 왼쪽은 캡슐의 푸른빛, 오른쪽은 조금 열린 현실의 문. 제로가 정면 → 왼쪽 → 오른쪽을 본다
EM.emask = (t, lt, a) => { const s0 = emS0('emask'), u = t - s0, l10 = emLine('i10'), l11 = emLine('i11');
  const kL = l10 ? emE(t, l10.t0, l10.t0 + 0.8) * (l11 ? 1 - 0.6 * emE(t, l11.t0, l11.t0 + 0.8) : 1) : 0, kR = l11 ? emE(t, l11.t0, l11.t0 + 0.8) : 0;
  let g = emRoom(t, { spot: 0.5 }) + emCapsule(t, 420, 760, 0.62) + `<ellipse cx="420" cy="620" rx="${f1(300 + 120 * kL)}" ry="${f1(240 + 80 * kL)}" fill="url(#emCyan)" opacity="${f1(0.25 + 0.5 * kL)}"/>`;
  // 현실의 문(오른쪽): 문틈으로 새는 따뜻한 낮빛
  g += `<rect x="1380" y="360" width="250" height="540" fill="#1A2234" stroke="#0A0F18" stroke-width="6"/><path d="M1380 360 L${f1(1380 + 70 + 40 * kR)} 380 L${f1(1380 + 70 + 40 * kR)} 880 L1380 900 Z" fill="#FFE2B0" opacity="${f1(0.55 + 0.35 * kR)}"/>` +
    `<path d="M1630 360 L1630 900 L${f1(1450 + 40 * kR)} 880 L${f1(1450 + 40 * kR)} 380 Z" fill="#2A3448" stroke="#0A0F18" stroke-width="6"/><circle cx="${f1(1474 + 40 * kR)}" cy="640" r="8" fill="#C9A04A"/>` +
    `<path d="M${f1(1450 + 40 * kR)} 900 L${f1(1700 + 120 * kR)} 1080 L1300 1080 L1380 900 Z" fill="#FFE2B0" opacity="${f1(0.15 + 0.3 * kR)}" filter="url(#emBlur2)"/>`;
  g += emFog(t, 900, '#7FD8FF', 0.08);
  const look = l11 && t > l11.t0 + 0.2 ? [0.9, 0] : (l10 && t > l10.t0 + 0.2 ? [-0.9, 0] : [0, 0]), turn = look[0] * 0.4;
  const id = moIdle(t, { seed: 5, s: 0.84 });
  g += shadow(960 + id.dx, 1002, 70, 0.3) + emZ({ t, seed: 5, x: 960 + id.dx, y: 1000, s: 0.84, night: true, pose: id.pose, rot: id.rot, look, turn, ex: emEx(t > (l11 ? l11.t0 : 1e9) ? 'z의심' : '기본') });
  return { g, cam: [960, 600, 1.02 + 0.04 * clamp(u / 10, 0, 1)] }; };
// 5. 덮개가 천천히 닫히고 '철컥' 잠김
EM.emlock = (t, lt, a) => { const l = emLine('i12'), tLock = l ? l.t1 - 0.05 : 0, close = l ? emE(t, l.t0 + 0.2, tLock) : 1, lk = t > tLock ? 1 : 0;
  const shake = t > tLock && t < tLock + 0.25 ? Math.sin(t * 90) * 4 * (1 - (t - tLock) / 0.25) : 0, dim = clamp((t - tLock - 0.6) / 1.6, 0, 1);
  let g = emRoom(t, { spot: 0.5 }) + `<g transform="translate(${f1(shake)} 0)">${emCapsule(t, 960, 600, 1.7, { lid: 1 - close, lock: lk, sil: 0.0 })}</g>` + emFog(t, 900, '#7FD8FF', 0.1);
  if (t > tLock && t < tLock + 0.5) g += `<circle cx="${f1(960 + 1.7 * 282)}" cy="${f1(600 + 1.7 * 175)}" r="${f1(30 + (t - tLock) * 220)}" fill="none" stroke="#FF5A5A" stroke-width="${f1(10 * (1 - (t - tLock) / 0.5))}"/>`;
  g += `<rect x="-400" y="-300" width="2720" height="1680" fill="#000" opacity="${f1(dim * 0.55)}"/>`;
  return { g, cam: [1100, 640, 1.15 + 0.1 * (l ? clamp((t - l.t0) / (l.t1 - l.t0 + 2), 0, 1) : 0)] }; };
// 6. "에이, 당연히 현실에 남지" — 자신만만한 제로(속생각 풍선 속 캡슐에 X)
function emTalkEx(base, t) { const k = env(t); return k > 0.05 ? moMouth('z', base, k) : emEx(base); }
EM.emthink = (t, lt, a) => { const s0 = emS0('emthink'), u = t - s0, l14 = emLine('e14'), l15 = emLine('e15');
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#26324A"/><circle cx="960" cy="520" r="620" fill="#3A4A6A" opacity=".55" filter="url(#emBlur)"/>` + emDust(t, 16, 300, 1620, 200, 900, '#C9D8F0', 9);
  g += `<rect x="-400" y="900" width="2720" height="500" fill="#1C2638"/>`;
  const st = A2.actK(t, l14 ? l14.t0 - 0.1 : 1e9, 0.35, { antic: 0.12, anticAmt: 0.1 });
  let pose = P['서기'], cross = false, hk = 0;
  if (l14 && t > l14.t0 - 0.1) cross = true;                                                               // 팔짱
  if (l15 && t > l15.t0) { cross = false; hk = A2.actK(t, l15.t0 + 0.1, 0.35, { antic: 0.14, anticAmt: 0.15, over: 0.1 }); pose = A2.pose({ hL: P['서기'].hL, hR: [lerp(P['서기'].hR[0], 290, hk), lerp(P['서기'].hR[1], 250, hk)] }); }   // 주먹 불끈
  const chin = l14 && t > l14.t0 ? -4 : 0, nod = (l14 && t > l14.t0 && t < l14.t1) ? Math.sin(t * 5) * 2 : 0;
  g += shadow(960, 902, 70, 0.3) + emZ({ t, seed: 7, x: 960, y: 900, s: 0.95, pose, crossArms: cross, handR: hk > 0.5 ? 'fist' : undefined, tilt: chin, headDy: nod, look: [0.2, -0.1], ex: emTalkEx(t > (l14 ? l14.t0 - 0.2 : 1e9) ? 'z히죽' : '기본', t) });
  // 속생각 풍선: 캡슐 + 빨간 X
  const kB = l14 ? emE(t, l14.t0 + 0.1, l14.t0 + 0.5) : 0;
  if (kB > 0) g += `<g opacity="${f1(kB)}" transform="translate(1330 360) scale(${f1(0.7 + 0.3 * kB)})"><circle cx="-210" cy="170" r="14" fill="#fff"/><circle cx="-180" cy="130" r="22" fill="#fff"/><ellipse cx="0" cy="0" rx="190" ry="130" fill="#fff" stroke="#141414" stroke-width="6"/>` +
    `<g transform="scale(0.28) translate(0 30)">${emCapsule(t, 0, 0, 1)}</g><path d="M-80 -70 L80 70 M80 -70 L-80 70" stroke="#E5484D" stroke-width="18" stroke-linecap="round"/></g>`;
  return { g, cam: [1060, 600, 1.22 + 0.08 * clamp(u / 5, 0, 1)] }; };
// 7. "말은 다들 멋있게 해요" → 가슴에 손 → 제로 둘레에 유리 캡슐 윤곽이 희미하게 드러남
EM.emdoubt = (t, lt, a) => { const s0 = emS0('emdoubt'), u = t - s0, l17 = emLine('e17'), l18 = emLine('e18');
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#26324A"/><circle cx="960" cy="520" r="620" fill="#3A4A6A" opacity=".55" filter="url(#emBlur)"/><rect x="-400" y="900" width="2720" height="500" fill="#1C2638"/>`;
  const kH = l17 ? A2.actK(t, emAt('e17', '가슴', 0.3) - 0.1, 0.5, { antic: 0.1, anticAmt: 0.05 }) : 0, kG = l18 ? emE(t, l18.t0 + 0.3, l18.t1) : 0;
  const pose = A2.pose({ hL: P['서기'].hL, hR: [lerp(P['서기'].hR[0], 214, clamp(kH, 0, 1.05)), lerp(P['서기'].hR[1], 318, clamp(kH, 0, 1.05))] });
  const look = kG > 0.3 ? [Math.sin(t * 1.4) * 0.9, -0.2] : [0, 0];
  g += shadow(960, 902, 70, 0.3) + emZ({ t, seed: 7, x: 960, y: 900, s: 0.95, pose, look, turn: look[0] * 0.35, ex: emEx(kG > 0.4 ? '걱정' : (kH > 0.5 ? 'z기본' : 'z히죽')) });
  if (kG > 0) g += `<g opacity="${f1(kG)}"><path d="M660 900 L660 420 Q660 200 960 190 Q1260 200 1260 420 L1260 900" fill="url(#emGlass)" fill-opacity=".35" stroke="#BFF3FF" stroke-width="6" stroke-opacity=".8"/>` +
    `<path d="M720 420 Q740 260 900 236" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".35"/><ellipse cx="960" cy="902" rx="320" ry="40" fill="url(#emCyan)" opacity=".5"/></g>`;
  return { g, cam: [960, 580 - 20 * clamp(u / 6, 0, 1), 1.38 - 0.2 * emE(u, 0, 3)] }; };
// 침실(밤): 창밖 불빛 · 커튼 · 협탁 · 침대. o.k = 폰 불빛 세기
function emBedroom(t, o = {}) { let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#0B1220"/>`;
  g += `<rect x="1180" y="150" width="520" height="420" fill="url(#emNightWin)" stroke="#05080F" stroke-width="10"/>`;
  for (let i = 0; i < 14; i++) { const bx = 1190 + i * 38, bh = 80 + stR(i, 3) * 180; g += `<rect x="${bx}" y="${570 - bh}" width="34" height="${bh}" fill="#14204A"/>`; for (let k = 0; k < bh / 26; k++) if (stR(i * 9 + k, 5) > 0.55) g += `<rect x="${bx + 8}" y="${578 - bh + k * 26}" width="8" height="10" fill="#FFD98A" opacity="${f1(0.4 + 0.5 * Math.abs(Math.sin(t * 0.2 + i + k)))}"/>`; }
  g += `<path d="M1440 150 V570 M1180 360 H1700" stroke="#05080F" stroke-width="8"/><path d="M1130 120 Q1160 360 1140 640 L1210 640 Q1230 360 1200 120 Z M1750 120 Q1720 360 1740 640 L1670 640 Q1650 360 1680 120 Z" fill="#1E2A44"/>`;
  g += `<rect x="-400" y="820" width="2720" height="600" fill="#0E1728"/>`;
  // 침대(머리판 · 베개 · 이불)
  g += `<rect x="520" y="430" width="760" height="300" rx="30" fill="#2A2238"/><rect x="480" y="700" width="900" height="210" rx="26" fill="#3A3150"/>`;
  g += `<rect x="1420" y="640" width="160" height="200" rx="10" fill="#241E30"/><rect x="1450" y="590" width="40" height="50" rx="6" fill="#3A3150"/><path d="M1440 590 L1470 540 L1500 590 Z" fill="#4A405E"/>`;   // 협탁 + 꺼진 스탠드
  return g; }
// 8. 퇴근 후 침대: 지쳐 앉은 제로 → 폰이 켜지며 얼굴에 푸른 빛(폰 뒷면만 보임)
function emBedZero(t, o = {}) { const ph = o.phone || 0;
  const pose = A2.pose({ hL: [178, 318], hR: [222, 318], dy: 40, fL: [176, 534, 0], fR: [224, 534, 0] });
  let g = emZ({ t, seed: 9, x: o.x || 880, y: 860, s: 0.9, night: true, pose, rot: -4, tilt: 4, headDy: 4, look: ph > 0.3 ? [0.05, 0.75] : [0, 0.3], ex: emEx(o.ex || '지침'),
    holdR: ph > 0 ? { svg: `<rect x="-26" y="-58" width="52" height="92" rx="10" fill="#1A1E28" stroke="#05080F" stroke-width="5"/><circle cx="-10" cy="-44" r="5" fill="#2E3444"/>`, rot: 0 } : null });
  // 이불(허리까지)
  g += `<path d="M420 760 Q700 700 1000 720 Q1250 730 1400 780 L1400 920 L420 920 Z" fill="#5A4A86" stroke="#2A2238" stroke-width="6"/><path d="M500 780 Q760 740 1000 760 M560 840 Q800 800 1100 830" fill="none" stroke="#7A6AA8" stroke-width="6" opacity=".6"/>`;
  if (ph > 0) { const fx = (o.x || 880); g += `<ellipse cx="${fx}" cy="560" rx="${f1(220 * ph)}" ry="${f1(200 * ph)}" fill="url(#emPhone)" opacity="${f1(1.0 * ph * (0.9 + 0.1 * Math.sin(t * 7)))}"/><ellipse cx="${fx}" cy="520" rx="${f1(110 * ph)}" ry="${f1(100 * ph)}" fill="#CFEFFF" opacity="${f1(0.22 * ph)}"/>`; }
  return g; }
EM.embed = (t, lt, a) => { const s0 = emS0('embed'), u = t - s0, l20 = emLine('e20'), ph = l20 ? emE(t, emAt('e20', '스마트폰', 0.5) - 0.2, emAt('e20', '스마트폰', 0.5) + 0.3) : 0;
  let g = emBedroom(t) + emBedZero(t, { phone: ph });
  g += `<rect x="-400" y="-300" width="2720" height="1680" fill="#000" opacity="${f1(0.25 * (1 - ph))}"/>`;
  return { g, cam: [900, 600, 1.3 + 0.14 * clamp(u / 6, 0, 1)] }; };
// 9. 제로 시점: 두 손이 폰을 쥐고, 피드는 저절로 넘어간다(손가락으로 튕기지 않음)
function emFeedCard(i, t) { const pal = [['#FF8A65', '#FFE0B2'], ['#7E57C2', '#D1C4E9'], ['#26A69A', '#B2DFDB'], ['#EF5350', '#FFCDD2'], ['#42A5F5', '#BBDEFB'], ['#FFCA28', '#FFF8E1']][i % 6];
  const kind = i % 5; let art = '';
  if (kind === 0) art = `<circle cx="0" cy="-40" r="70" fill="${pal[1]}"/><path d="M-40 -60 L-20 -110 L0 -64 M40 -60 L20 -110 L0 -64" fill="${pal[1]}"/><circle cx="-22" cy="-44" r="8" fill="#222"/><circle cx="22" cy="-44" r="8" fill="#222"/>`;   // 고양이
  if (kind === 1) art = `<circle cx="0" cy="-110" r="30" fill="${pal[1]}"/><path d="M0 -80 L0 20 M0 -50 L${f1(-60 * Math.sin(t * 8))} -90 M0 -50 L60 ${f1(-40 + 30 * Math.sin(t * 8))} M0 20 L-40 90 M0 20 L40 90" stroke="${pal[1]}" stroke-width="16" stroke-linecap="round"/>`;   // 춤
  if (kind === 2) art = `<ellipse cx="0" cy="20" rx="120" ry="40" fill="${pal[1]}"/><path d="M-90 10 Q0 -120 90 10 Z" fill="#FFB74D"/>`;   // 음식
  if (kind === 3) art = `<path d="M0 -120 L30 -40 L110 -40 L45 10 L70 90 L0 40 L-70 90 L-45 10 L-110 -40 L-30 -40 Z" fill="${pal[1]}"/><text x="0" y="12" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="64" fill="#fff">!</text>`;   // 깜짝
  if (kind === 4) art = `<rect x="-110" y="-120" width="220" height="200" rx="20" fill="${pal[1]}"/><path d="M-110 40 L-40 -40 L20 20 L60 -10 L110 40" fill="none" stroke="#fff" stroke-width="12"/>`;   // 풍경
  return `<rect x="-200" y="-330" width="400" height="660" rx="16" fill="${pal[0]}"/>${art}<rect x="-170" y="240" width="220" height="16" rx="8" fill="#fff" opacity=".7"/><rect x="-170" y="270" width="150" height="14" rx="7" fill="#fff" opacity=".5"/>` +
    `<g transform="translate(160 120)"><circle r="22" fill="#fff" opacity=".85"/><path d="M0 9 C-14 0 -14 -9 -7 -11 C-3 -12 0 -9 0 -6 C0 -9 3 -12 7 -11 C14 -9 14 0 0 9 Z" fill="#FF5A6E"/></g>`; }
EM.empov = (t, lt, a) => { const s0 = emS0('empov'), u = t - s0, l22 = emLine('e22');
  const tB = l22 ? l22.t0 : 1e9, tLux = l22 ? emAt('e22', '나가는', 0.45) - 0.5 : 1e9, step = 0.7, i0 = Math.floor(u / step), fr = (u % step) / step, sl = fr < 0.35 ? easeInOut(fr / 0.35) : 1;   // 0.7초마다 저절로 넘어감
  let scr = '';
  if (t < tB) { for (let k = -1; k <= 1; k++) scr += `<g transform="translate(0 ${f1((k - sl) * 690)})">${emFeedCard(i0 + k + 1, t)}</g>`; }
  else { const kLux = emE(t, tLux, tLux + 0.5);   // 잔고 카드(그대로) → 잘나가는 사람들
    scr += `<g opacity="${f1(1 - kLux)}"><rect x="-200" y="-330" width="400" height="660" rx="16" fill="#F4F6FA"/><text x="0" y="-150" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="34" fill="#6B7280">내 통장 잔고</text>` +
      `<text x="0" y="-60" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="40" fill="#1F2937">●●●,●●● 원</text><text x="0" y="10" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="30" fill="#9CA3AF">어제와 같음</text></g>`;
    if (kLux > 0) scr += `<g opacity="${f1(kLux)}"><rect x="-200" y="-330" width="400" height="660" rx="16" fill="#4FC3F7"/><rect x="-200" y="60" width="400" height="270" fill="#0288D1"/>` +
      `<path d="M-150 60 L130 60 L100 120 L-120 120 Z" fill="#fff"/><path d="M-20 60 L-20 -120 L90 50 Z" fill="#fff" opacity=".95"/><circle cx="120" cy="-220" r="50" fill="#FFE082"/>` +
      `${[0, 1, 2].map(k => { const yy = 200 - ((t * 120 + k * 120) % 360); return `<g transform="translate(${120 - k * 40} ${f1(yy)})"><path d="M0 12 C-18 0 -18 -12 -9 -15 C-4 -16 0 -12 0 -8 C0 -12 4 -16 9 -15 C18 -12 18 0 0 12 Z" fill="#FF5A6E" opacity="${f1(clamp(yy / 200, 0, 1))}"/></g>`; }).join('')}</g>`; }
  // 쏟아져 들어옴: 화면 밖으로 튀어나오는 조각들
  const tPour = emAt('e21', '쏟아', 0.75); let pour = '';
  if (t > tPour - 0.2 && t < tB) for (let i = 0; i < 14; i++) { const k = ((t - tPour + i * 0.11) % 1.1) / 1.1, ang = stR(i, 2) * Math.PI * 2, d = 120 + k * 700;
    pour += `<g transform="translate(${f1(960 + Math.cos(ang) * d)} ${f1(500 + Math.sin(ang) * d * 0.7)}) scale(${f1(0.4 + k * 1.2)})" opacity="${f1(1 - k)}">${EM_ICON[['play', 'heart', 'star', 'play', 'sun'][i % 5]]}</g>`; }
  const sway = Math.sin(t * 0.8) * 4;
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#0A0F1C"/><ellipse cx="960" cy="520" rx="700" ry="520" fill="url(#emPhone)" opacity=".5"/>` + emFog(t, 980, '#3A5A9A', 0.12);
  g += `<g transform="translate(960 ${f1(520 + sway)}) rotate(-3)"><rect x="-240" y="-420" width="480" height="840" rx="56" fill="#11141C" stroke="#05080F" stroke-width="8"/>` +
    `<defs><clipPath id="emScr"><rect x="-200" y="-370" width="400" height="740" rx="24"/></clipPath></defs><g clip-path="url(#emScr)"><rect x="-200" y="-370" width="400" height="740" fill="#000"/>${scr}</g>` +
    `<rect x="-60" y="-404" width="120" height="16" rx="8" fill="#05080F"/></g>`;
  // 두 손(제로 시점, 주황 소매) — 폰 옆을 쥐고만 있다
  g += `<path d="M380 1180 Q560 980 690 860" fill="none" stroke="#141414" stroke-width="96" stroke-linecap="round"/><path d="M380 1180 Q560 980 690 860" fill="none" stroke="${EM_TEE}" stroke-width="80" stroke-linecap="round"/>` +
    `<path d="M1540 1180 Q1360 980 1230 860" fill="none" stroke="#141414" stroke-width="96" stroke-linecap="round"/><path d="M1540 1180 Q1360 980 1230 860" fill="none" stroke="${EM_TEE}" stroke-width="80" stroke-linecap="round"/>` +
    `<circle cx="${f1(708)}" cy="${f1(820 + sway)}" r="64" fill="#fff" stroke="#141414" stroke-width="10"/><circle cx="${f1(1212)}" cy="${f1(820 + sway)}" r="64" fill="#fff" stroke="#141414" stroke-width="10"/>`;
  g += pour;
  return { g, cam: [960, 540, 1.0 + 0.04 * clamp(u / 10, 0, 1)] }; };
// 10. 아이콘이 안개처럼 피어올라 제로를 감싸고, 작은 유리 캡슐이 된다
EM.emfog = (t, lt, a) => { const s0 = emS0('emfog'), u = t - s0, l24 = emLine('e24'), tCap = l24 ? emAt('e24', '행복', 0.35) - 0.3 : 1e9, kC = emE(t, tCap, tCap + 1.6);
  let g = emBedroom(t) + emBedZero(t, { phone: 1, ex: t > tCap + 1.2 ? 'z멍' : '지침' });
  // 피어오르는 아이콘(게임 · 술잔 · 짧은 영상 · 하트)
  const names = ['level', 'sword', 'glass', 'play', 'heart', 'play', 'star', 'glass', 'level', 'play'];
  for (let i = 0; i < 14; i++) { const k = ((u * 0.34 + stR(i, 3)) % 1), sw = Math.sin(u * 1.1 + i) * 40;
    let x = 880 + (stR(i, 4) - 0.5) * 900 + sw, y = 900 - k * 760; const op = Math.sin(k * Math.PI) * (0.85 - 0.5 * kC);
    // 캡슐이 생기면 아이콘이 캡슐 둘레로 빨려 들어간다
    if (kC > 0) { const ang = u * 1.4 + i * 0.45; x = lerp(x, 880 + Math.cos(ang) * 420, kC); y = lerp(y, 560 + Math.sin(ang) * 260, kC); }
    g += `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(0.9 + 0.4 * k)})" opacity="${f1(clamp(op, 0, 1))}" filter="url(#emBlur2)">${EM_ICON[names[i % names.length]]}</g>`; }
  g += emFog(t, 820, '#6FA8FF', 0.16, 8);
  // 작은 유리 캡슐(제로가 갇힌 듯)
  if (kC > 0) g += `<g opacity="${f1(kC)}"><path d="M520 900 L520 520 Q520 260 880 250 Q1240 260 1240 520 L1240 900" fill="url(#emGlass)" fill-opacity=".4" stroke="#BFF3FF" stroke-width="7" stroke-opacity=".85"/>` +
    `<path d="M580 520 Q600 340 820 300" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".35"/><rect x="500" y="890" width="760" height="40" rx="12" fill="#1E2838" stroke="#3CC8F0" stroke-width="5"/>` +
    `${Array.from({ length: 8 }, (_, i) => `<circle cx="${560 + i * 92}" cy="910" r="6" fill="#3CC8F0" opacity="${f1(0.3 + 0.7 * Math.max(0, Math.sin(t * 3 - i * 0.6)))}"/>`).join('')}</g>`;
  const pull = l24 ? emE(t, l24.t1 - 0.4, l24.t1 + 2.2) : 0;
  return { g, cam: [900 - 20 * pull, 600 - 20 * pull, 1.3 - 0.3 * pull] }; };
