/* 경험 기계 편 v2 연출 층 — 운영자(2026-12-09): "연출이 너무 빈약하고 군데군데 에러가 보임".
   샷 카메라(3~5초마다 컷) · 채운 세트 · 소품 · 효과 · 살아 있는 인물. emgf.js · emgf2.js · emgf3.js 다음, 장면 파일(emv2a.js · emv2b.js) 앞에 읽는다.
   규칙: 인물 발은 y 900 안팎(자막 띠 950~1030 위), 화면 글자는 핵심 낱말만, 손가락으로 화면을 누르지 않는다. */
const emfxDefs = () => `<linearGradient id="emDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CC4F2"/><stop offset="1" stop-color="#DDF2FF"/></linearGradient>
<linearGradient id="emDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E2F66"/><stop offset=".55" stop-color="#C86A7A"/><stop offset="1" stop-color="#FFC98A"/></linearGradient>
<linearGradient id="emDawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A4A86"/><stop offset=".6" stop-color="#F2A57E"/><stop offset="1" stop-color="#FFE8B8"/></linearGradient>
<linearGradient id="emNite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060A1C"/><stop offset="1" stop-color="#1B2C68"/></linearGradient>
<linearGradient id="emSeaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16306A"/><stop offset="1" stop-color="#070E26"/></linearGradient>
<radialGradient id="emLamp"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".8"/><stop offset="1" stop-color="#FFE7A8" stop-opacity="0"/></radialGradient>
<radialGradient id="emTVg"><stop offset="0" stop-color="#A8C0FF" stop-opacity=".75"/><stop offset="1" stop-color="#A8C0FF" stop-opacity="0"/></radialGradient>
<radialGradient id="emGold"><stop offset="0" stop-color="#FFE9A0" stop-opacity=".9"/><stop offset="1" stop-color="#FFC24A" stop-opacity="0"/></radialGradient>
<radialGradient id="emStageG"><stop offset="0" stop-color="#3A4C86" stop-opacity=".9"/><stop offset="1" stop-color="#141A30" stop-opacity="0"/></radialGradient>`;

/* ---------- 작은 도우미 ---------- */
const emK = (w = 6) => `stroke="#141414" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const emFull = (f, op = 1) => `<rect x="-400" y="-300" width="2720" height="1680" fill="${f}" opacity="${op}"/>`;
const emG = (tr, inner, op) => `<g transform="${tr}"${op == null ? '' : ` opacity="${f1(op)}"`}>${inner}</g>`;
const emIn = (t, a, b) => t >= a && t < b;
const emL1 = id => (emLine(id) || { t0: 1e9, t1: 1e9 });
// 샷 목록 카메라: [[시각, cx, cy, 줌, 'move'?, 걸리는 초]] — 기본은 컷, 'move'면 앞 샷에서 부드럽게 옮김. 샷 안에서는 아주 느리게 밀고 들어간다
function emShots(t, shots, push = 0.035) { let i = 0; while (i + 1 < shots.length && t >= shots[i + 1][0]) i++;
  const s = shots[i], n = shots[i + 1], dur = Math.max(0.2, (n ? n[0] : s[0] + 7) - s[0]), u = clamp((t - s[0]) / dur, 0, 1); let cx = s[1], cy = s[2], z = s[3] * (1 + push * u);
  if (s[4] === 'move' && i > 0) { const p = shots[i - 1], k = emE(t, s[0], s[0] + (s[5] || 0.7)); cx = lerp(p[1], cx, k); cy = lerp(p[2], cy, k); z = lerp(p[3] * (1 + push), z, k); }
  return [cx, cy, z]; }
// 낱말이 톡 튀어나옴(핵심 낱말만)
function emWord(t, t0, x, y, s, o = {}) { const hold = o.hold == null ? 2.0 : o.hold; if (t < t0 || t > t0 + hold + 0.25) return ''; const fs = o.size || 64, k = gfIn(t, t0) * gfOut(t, t0 + hold);
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${o.rot || 0}) scale(${f1(k * 100) / 100})"><text text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="${fs}" fill="${o.col || '#FFD84A'}" stroke="${o.stroke || '#141414'}" stroke-width="${f1(fs * 0.2)}" stroke-linejoin="round" paint-order="stroke">${esc(s)}</text></g>`; }
// 분필 글씨가 한 글자씩 써짐
const emChalkW = (x, y, s, fs, col, k, o = {}) => k <= 0 ? '' : `<text x="${x}" y="${y}" text-anchor="${o.anchor || 'start'}" font-family="${FONT}" font-weight="800" font-size="${fs}" fill="${col}" opacity=".94" letter-spacing="2">${esc(s.slice(0, Math.ceil(s.length * clamp(k, 0, 1))))}</text>`;
// 가만히 선 인물에 버릇 · 두리번(moIdle)을 입힌다. o가 준 값이 우선
function emLive(t, x, y, s, fn, o = {}) { const id = moIdle(t, { seed: o.seed || 3, s, every: o.every || 5.5, fidgets: o.fidgets, t0: o.t0 || 0, lookBias: o.lookBias });
  const b = { t, seed: o.seed || 3, x: x + (id.dx || 0), y, s, pose: id.pose, rot: id.rot, look: id.look, turn: id.turn, tilt: id.tilt, headDy: id.headDy, armFront: id.armFront, crossArms: id.crossArms };
  return shadow(x, y + 2, 70 * s, 0.25) + fn(Object.assign(b, o)); }
const emHeadY = (y, s) => y - 520 * s;   // 머리 위(감정 기호 자리)
// 집중선(놀람 · 충격)
const emFocus = (t, x, y, r0 = 260, r1 = 1300, col = '#fff', op = 0.5, n = 22) => `<g opacity="${op}">${Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + stR(i, Math.floor(t * 12)) * 0.2, w = 0.02 + stR(i, 3) * 0.03, q0 = r0 * (0.9 + 0.3 * stR(i, Math.floor(t * 12) + 5));
  return `<path d="M${f1(x + Math.cos(a - w) * r1)} ${f1(y + Math.sin(a - w) * r1)} L${f1(x + Math.cos(a) * q0)} ${f1(y + Math.sin(a) * q0)} L${f1(x + Math.cos(a + w) * r1)} ${f1(y + Math.sin(a + w) * r1)} Z" fill="${col}"/>`; }).join('')}</g>`;
// 속도선(가로)
const emSpeed = (t, x, y, w, h, n = 9, col = '#fff') => Array.from({ length: n }, (_, i) => { const k = (t * 3 + stR(i, 1)) % 1; return `<rect x="${f1(x + w * (1 - k) - 120)}" y="${f1(y + stR(i, 2) * h)}" width="${f1(80 + stR(i, 3) * 160)}" height="6" rx="3" fill="${col}" opacity="${f1(0.7 * Math.sin(k * Math.PI))}"/>`; }).join('');
// 물방울 · 땀방울이 튐
const emDrops = (t, t0, x, y, n = 10, col = '#9ED8FF', v = 320, d = 0.9) => { const u = t - t0; if (u < 0 || u > d) return ''; return Array.from({ length: n }, (_, i) => { const a = -Math.PI * (0.15 + 0.7 * stR(i, 7)), sp = v * (0.5 + stR(i, 8));
  return `<path d="M0 -9 Q7 2 0 7 Q-7 2 0 -9 Z" transform="translate(${f1(x + Math.cos(a) * sp * u)} ${f1(y + Math.sin(a) * sp * u + 520 * u * u)}) scale(${f1(1.2 - u / d)})" fill="${col}" stroke="#141414" stroke-width="2.5"/>`; }).join(''); };
// 말풍선(짧은 낱말)
function emSay(t, t0, x, y, s, o = {}) { const hold = o.hold || 2.2; if (t < t0 || t > t0 + hold + 0.2) return ''; const fs = o.size || 40, w = gfTextW(s, fs) + 70, h = fs + 50, k = gfIn(t, t0) * gfOut(t, t0 + hold), dx = o.tail || 0;
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * 100) / 100})"><path d="M${dx - 18} ${h / 2 - 4} L${dx + (o.tailTo || -10)} ${h / 2 + 40} L${dx + 22} ${h / 2 - 4} Z" fill="#fff" ${emK(5)}/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="#fff" ${emK(5)}/><rect x="${dx - 15}" y="${h / 2 - 8}" width="34" height="8" fill="#fff"/>` +
    `<text x="0" y="${fs * 0.36}" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="${fs}" fill="${o.col || '#1E2A4A'}">${esc(s)}</text></g>`; }
// 생각 구름(안에 그림)
function emThink(t, t0, x, y, w, h, inner, o = {}) { if (t < t0) return ''; const k = gfIn(t, t0) * (o.t1 ? gfOut(t, o.t1) : 1); if (k <= 0.02) return ''; const sx = o.from || [x - w * 0.4, y + h * 0.9];
  return `<circle cx="${f1(lerp(sx[0], x - w * 0.3, 0.35))}" cy="${f1(lerp(sx[1], y + h * 0.5, 0.35))}" r="${f1(11 * k)}" fill="#fff" ${emK(4)}/><circle cx="${f1(lerp(sx[0], x - w * 0.3, 0.7))}" cy="${f1(lerp(sx[1], y + h * 0.5, 0.7))}" r="${f1(18 * k)}" fill="#fff" ${emK(4)}/>` +
    `<g transform="translate(${x} ${y}) scale(${f1(k * 100) / 100})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${Math.min(w, h) * 0.42}" fill="#fff" ${emK(6)}/>${inner}</g>`; }

/* ---------- 세트 ---------- */
// 실내: 벽 · 허리 몰딩 · 마루(원근 줄) · 걸레받이. o = { wall, wall2, trim, floor, line, base, fy, stripe, dark }
function emInterior(o = {}) { const fy = o.fy || 900; let g = `<rect x="-400" y="-300" width="2720" height="${fy + 300}" fill="${o.wall || '#F1E2C6'}"/>`;
  if (o.stripe) for (let i = 0; i < 23; i++) g += `<rect x="${-400 + i * 120}" y="-300" width="60" height="${fy + 300}" fill="${o.stripe}" opacity=".45"/>`;
  g += `<rect x="-400" y="${fy - 150}" width="2720" height="150" fill="${o.wall2 || '#E2CDA8'}"/><rect x="-400" y="${fy - 160}" width="2720" height="12" fill="${o.trim || '#FFF8EA'}"/><rect x="-400" y="${fy}" width="2720" height="${1380 - fy}" fill="${o.floor || '#C49A6C'}"/>`;
  for (let i = -8; i <= 32; i++) { const x = -400 + i * 110; g += `<path d="M${x} ${fy} L${f1(960 + (x - 960) * 1.9)} 1380" stroke="${o.line || '#A9825A'}" stroke-width="3" opacity=".55"/>`; }
  g += `<path d="M-400 ${fy + 70} H2320 M-400 ${fy + 190} H2320" stroke="${o.line || '#A9825A'}" stroke-width="2" opacity=".3"/><rect x="-400" y="${fy - 6}" width="2720" height="14" fill="${o.base || '#7A5A3E'}"/>`;
  return g + (o.dark ? emFull('#0A0F2A', o.dark) : ''); }
// 창문: kind 'day' | 'dusk' | 'night' | 'dawn'. o = { frame, curt(커튼 색), open(0~1 커튼 걷힘) }
function emWin(x, y, w, h, t, kind = 'day', o = {}) { const fr = o.frame || '#FFF8EA'; let v = `<rect width="${w}" height="${h}" fill="url(#${{ day: 'emDay', dusk: 'emDusk', night: 'emNite', dawn: 'emDawn' }[kind]})"/>`;
  if (kind === 'night') { v += Array.from({ length: 14 }, (_, i) => `<circle cx="${f1(stR(i, 1) * w)}" cy="${f1(stR(i, 2) * h * 0.5)}" r="${f1(1.5 + stR(i, 3) * 2)}" fill="#fff" opacity="${f1(0.4 + 0.5 * Math.abs(Math.sin(t * 0.8 + i)))}"/>`).join('') + `<circle cx="${w * 0.78}" cy="${h * 0.22}" r="${h * 0.09}" fill="#FFF3C8"/>`;
    for (let i = 0; i < w / 44; i++) { const bh = h * (0.2 + stR(i, 4) * 0.35); v += `<rect x="${i * 44}" y="${f1(h - bh)}" width="40" height="${f1(bh)}" fill="#111A40"/>`; for (let k = 0; k < bh / 24 - 1; k++) if (stR(i * 7 + k, 5) > 0.5) v += `<rect x="${i * 44 + 10}" y="${f1(h - bh + 10 + k * 24)}" width="9" height="10" fill="#FFD98A" opacity=".8"/>`; } }
  else { v += `<circle cx="${w * 0.74}" cy="${h * (kind === 'day' ? 0.26 : 0.62)}" r="${h * 0.13}" fill="${kind === 'day' ? '#FFF6C8' : '#FFE08A'}"/>` + (kind === 'day' ? stCloud(w * 0.25 + Math.sin(t * 0.2) * 20, h * 0.3, 0.5, 0.9) : '') +
      `<path d="M0 ${h} L0 ${h * 0.78} Q${w * 0.3} ${h * 0.6} ${w * 0.55} ${h * 0.76} Q${w * 0.8} ${h * 0.66} ${w} ${h * 0.74} L${w} ${h} Z" fill="${kind === 'day' ? '#8CCB7A' : '#4A4A7A'}"/>`; }
  let g = `<g transform="translate(${x} ${y})"><rect x="-16" y="-16" width="${w + 32}" height="${h + 32}" rx="8" fill="${fr}" ${emK(7)}/><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${v}</svg><path d="M${w / 2} 0 V${h} M0 ${h / 2} H${w}" stroke="${fr}" stroke-width="12"/><rect x="-34" y="${h + 12}" width="${w + 68}" height="20" rx="6" fill="${fr}" ${emK(6)}/>`;
  if (o.curt) { const op = o.open == null ? 0.7 : o.open, cw = (w / 2 + 30) * (1 - 0.72 * op), sw = Math.sin(t * 1.4) * 8 * (o.wind || 0);
    g += `<path d="M-40 -40 H${f1(cw - 40)} Q${f1(cw - 60 + sw)} ${h * 0.5} ${f1(cw - 30 + sw * 2)} ${h + 60} H-40 Z" fill="${o.curt}" ${emK(6)}/><path d="M${w + 40} -40 H${f1(w + 40 - cw)} Q${f1(w + 60 - cw - sw)} ${h * 0.5} ${f1(w + 30 - cw - sw * 2)} ${h + 60} H${w + 40} Z" fill="${o.curt}" ${emK(6)}/><rect x="-60" y="-56" width="${w + 120}" height="18" rx="9" fill="#6A5240" ${emK(5)}/>`; }
  return g + `</g>`; }
const emFrame = (x, y, w, h, inner = '', col = '#8A6A4A') => `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="#FFF8EA" stroke="${col}" stroke-width="12"/><rect x="${-w / 2 + 14}" y="${-h / 2 + 14}" width="${w - 28}" height="${h - 28}" fill="#E9DDC6"/>${inner}</g>`;
function emShelf(x, y, w, seed = 1, o = {}) { let g = `<rect x="${x}" y="${y}" width="${w}" height="16" rx="5" fill="${o.col || '#8A6A4A'}" ${emK(5)}/>`, bx = x + 14;
  for (let i = 0; bx < x + w - 110; i++) { const bw = 22 + stR(i, seed) * 16, bh = 70 + stR(i, seed + 2) * 46, lean = stR(i, seed + 4) > 0.85 ? 12 : 0; g += `<rect x="${f1(bx)}" y="${f1(y - bh)}" width="${f1(bw)}" height="${f1(bh)}" rx="3" fill="${['#D9695A', '#5A8FC9', '#E8B84A', '#6AA86A', '#8A6AB8', '#E08A5A'][(i + seed) % 6]}" ${emK(4)} transform="rotate(${lean} ${f1(bx)} ${y})"/>`; bx += bw + (lean ? 16 : 3); }
  return g + emG(`translate(${x + w - 56} ${y})`, `<path d="M-22 -40 h44 l-6 40 h-32 Z" fill="#D98A5A" ${emK(4)}/><path d="M0 -40 Q-30 -70 -18 -96 M0 -40 Q4 -80 20 -100 M0 -40 Q24 -60 34 -78" fill="none" stroke="#4E9A5A" stroke-width="9" stroke-linecap="round"/>`); }
function emLampF(x, y, on = 1, s = 1) { return emG(`translate(${x} ${y}) scale(${s})`, (on > 0 ? `<circle cx="0" cy="-400" r="340" fill="url(#emLamp)" opacity="${f1(on)}"/>` : '') + `<rect x="-6" y="-380" width="12" height="380" fill="#4A4038" ${emK(4)}/><ellipse cx="0" cy="0" rx="56" ry="14" fill="#4A4038" ${emK(4)}/><path d="M-70 -360 L-44 -470 H44 L70 -360 Z" fill="${on > 0.3 ? '#FFE7A8' : '#9A8E7A'}" ${emK(6)}/>`); }
function emSofa(x, y, s = 1, col = '#6A5A9A', part = 'all') { const dk = gfMix(col, '#000000', 0.25); let g = '';
  if (part !== 'front') g += `<rect x="-330" y="-330" width="660" height="250" rx="46" fill="${col}" ${emK(7)}/><rect x="-390" y="-240" width="110" height="240" rx="40" fill="${dk}" ${emK(7)}/><rect x="280" y="-240" width="110" height="240" rx="40" fill="${dk}" ${emK(7)}/>`;
  if (part !== 'back') g += `<rect x="-300" y="-150" width="600" height="110" rx="34" fill="${gfMix(col, '#ffffff', 0.12)}" ${emK(7)}/><rect x="-310" y="-60" width="620" height="60" rx="14" fill="${dk}" ${emK(7)}/>`;
  return emG(`translate(${x} ${y}) scale(${s})`, g); }
const emRug = (x, y, rx, ry, col = '#C96A5A') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${col}" ${emK(6)}/><ellipse cx="${x}" cy="${y}" rx="${rx * 0.78}" ry="${ry * 0.7}" fill="none" stroke="#FFF1D6" stroke-width="6" stroke-dasharray="22 16" opacity=".7"/>`;
function emTable(x, y, w, h, col = '#B07A4E') { return `<rect x="${x - w / 2 + 16}" y="${y - h}" width="20" height="${h}" fill="${gfMix(col, '#000000', 0.25)}" ${emK(5)}/><rect x="${x + w / 2 - 36}" y="${y - h}" width="20" height="${h}" fill="${gfMix(col, '#000000', 0.25)}" ${emK(5)}/><rect x="${x - w / 2}" y="${y - h - 26}" width="${w}" height="30" rx="10" fill="${col}" ${emK(6)}/>`; }
// 밤하늘: 별 · 달
function emNightSky(t, o = {}) { let g = `<rect x="-400" y="-300" width="2720" height="1100" fill="url(#emNite)"/>`;
  g += Array.from({ length: o.n || 110 }, (_, i) => `<circle cx="${f1(-380 + stR(i, 11) * 2680)}" cy="${f1(-280 + stR(i, 12) * 900)}" r="${f1(1.2 + stR(i, 13) * 2.6)}" fill="#fff" opacity="${f1(0.25 + 0.6 * Math.abs(Math.sin(t * (0.5 + stR(i, 14)) + i)))}"/>`).join('');
  if (o.moon !== false) { const [mx, my] = o.moon || [1500, 170]; g += `<circle cx="${mx}" cy="${my}" r="170" fill="url(#emGold)" opacity=".45"/><circle cx="${mx}" cy="${my}" r="72" fill="#FFF3C8"/><circle cx="${mx - 22}" cy="${my - 14}" r="14" fill="#F2DFA0" opacity=".7"/><circle cx="${mx + 20}" cy="${my + 22}" r="9" fill="#F2DFA0" opacity=".7"/>`; }
  return g; }
// 개념 무대(어두운 남색 · 조명 · 떠다니는 빛 · 큰 숫자)
function emStage(t, o = {}) { let g = emFull(o.bg || '#141A30') + `<ellipse cx="960" cy="460" rx="1000" ry="620" fill="url(#emStageG)"/>`;
  if (o.big) g += `<text x="${o.bx || 960}" y="700" text-anchor="middle" font-family="${emSerif}" font-weight="700" font-size="820" fill="#fff" opacity=".045">${esc(o.big)}</text>`;
  g += Array.from({ length: 16 }, (_, i) => { const k = (t * 0.03 * (0.5 + stR(i, 21)) + stR(i, 22)) % 1; return `<circle cx="${f1(stR(i, 23) * 1920 + Math.sin(t * 0.3 + i) * 30)}" cy="${f1(1000 - k * 1000)}" r="${f1(8 + stR(i, 24) * 22)}" fill="${o.dot || '#8FB0FF'}" opacity="${f1(0.10 * Math.sin(k * Math.PI))}"/>`; }).join('');
  return g + `<rect x="-400" y="900" width="2720" height="500" fill="${o.floor || '#0E1324'}"/><path d="M-400 900 H2320" stroke="#2A3660" stroke-width="4"/><ellipse cx="960" cy="905" rx="700" ry="30" fill="#3A4C86" opacity=".35"/>`; }
// 야외 낮: 하늘 · 구름 · 언덕
function emOutDay(t, o = {}) { const gy = o.gy || 900; return `<rect x="-400" y="-300" width="2720" height="${gy + 300}" fill="url(#${o.sky || 'emDay'})"/>` + (o.sun === false ? '' : `<circle cx="${(o.sun || [1560, 190])[0]}" cy="${(o.sun || [1560, 190])[1]}" r="210" fill="url(#emGold)" opacity=".6"/><circle cx="${(o.sun || [1560, 190])[0]}" cy="${(o.sun || [1560, 190])[1]}" r="84" fill="#FFF3B8"/>`) +
  stCloud(((t * 10 + 300) % 2900) - 400, 170, 1.0, 0.9) + stCloud(((t * 6 + 1500) % 2900) - 400, 300, 0.7, 0.8) + stCloud(((t * 8 + 2300) % 2900) - 400, 110, 0.55, 0.75) +
  `<path d="M-400 ${gy} L-400 ${gy - 170} Q0 ${gy - 290} 460 ${gy - 180} Q900 ${gy - 300} 1400 ${gy - 190} Q1900 ${gy - 280} 2320 ${gy - 170} L2320 ${gy} Z" fill="${o.hill || '#A8D89A'}"/><path d="M-400 ${gy} L-400 ${gy - 80} Q300 ${gy - 150} 900 ${gy - 80} Q1500 ${gy - 150} 2320 ${gy - 70} L2320 ${gy} Z" fill="${o.hill2 || '#8CCB7A'}"/>`; }

/* ---------- 소품 ---------- */
const emCup = (steam, t) => `<g><path d="M-16 -22 h32 l-4 34 h-24 Z" fill="#fff" ${emK(4)}/><path d="M-14 -10 h28" stroke="#C98A5A" stroke-width="8"/>` + (steam ? [0, 1].map(i => { const k = (t * 0.6 + i * 0.5) % 1; return `<path d="M${-6 + i * 12} ${f1(-30 - k * 36)} q7 -10 0 -20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="${f1(0.8 * (1 - k))}"/>`; }).join('') : '') + `</g>`;
const emPhoneBack = (glow = 0) => `<g>${glow ? `<ellipse cx="0" cy="-20" rx="70" ry="80" fill="url(#emPhone)" opacity="${glow}"/>` : ''}<rect x="-26" y="-58" width="52" height="92" rx="10" fill="#1A1E28" stroke="#05080F" stroke-width="5"/><circle cx="-10" cy="-42" r="6" fill="#2E3444"/></g>`;
function emHeart(x, y, s, fill = '#FF6B8A', op = 1) { return `<path transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s * 100) / 100})" d="M0 30 C-60 -14 -34 -58 0 -28 C34 -58 60 -14 0 30 Z" fill="${fill}" ${emK(5)} opacity="${op}"/>`; }
// 폴라로이드(안에 그림, 220x200 창)
function emPola(x, y, rot, inner, k = 1, id = 'p', s = 0.9) { if (k <= 0) return ''; return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${rot}) scale(${f1(easeOutBack(clamp(k, 0, 1)) * s * 100) / 100})"><rect x="-130" y="-150" width="260" height="300" fill="#fff" ${emK(5)}/><svg x="-110" y="-130" width="220" height="200" viewBox="-110 -100 220 200">${inner}</svg><rect x="-110" y="-130" width="220" height="200" fill="none" stroke="#141414" stroke-width="3"/></g>`; }
// 작은 인물 그림(폴라로이드 · 카드 안): 머리 · 몸 · 팔다리만
function emMini(x, y, s, o = {}) { const c = o.col || EM_TEE, a = o.arm || 0, l = o.leg || 0; return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s}) rotate(${o.rot || 0})" ${emK(5)} fill="none"><path d="M-8 0 L${f1(-14 - l * 12)} 44 M8 0 L${f1(14 + l * 12)} 44"/><path d="M-16 -44 L${f1(-34 - a * 6)} ${f1(-20 - a * 40)} M16 -44 L${f1(34 + a * 6)} ${f1(-20 - a * 40)}"/><path d="M-18 -50 Q0 -56 18 -50 L20 2 Q0 8 -20 2 Z" fill="${c}"/><circle cx="0" cy="-80" r="30" fill="#fff"/>` +
  (o.face === 'sad' ? `<path d="M-12 -84 l8 3 M12 -84 l-8 3 M-8 -66 q8 -8 16 0" />` : o.face === 'none' ? '' : `<path d="M-12 -84 q4 -5 8 0 M4 -84 q4 -5 8 0 M-8 -70 q8 8 16 0"/>`) + `</g>`; }

// 반창고(머리에 붙음): char의 headFx로 넘긴다. k = 붙는 정도(0~1, 톡 붙음)
const emBandage = (k = 1, cx = 238, cy = 92, rot = -24) => k <= 0 ? '' : `<g clip-path="url(#headClip)"><g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${f1(easeOutBack(clamp(k, 0, 1)) * 100) / 100})">` +
  `<rect x="-31" y="-12" width="62" height="24" rx="11" fill="#000" opacity=".12" transform="translate(2 3)"/><rect x="-31" y="-12" width="62" height="24" rx="11" fill="#F2D3A8" stroke="#141414" stroke-width="4"/>` +
  `<rect x="-11" y="-12" width="22" height="24" fill="#E6B886"/><path d="M-11 -12 V12 M11 -12 V12" stroke="#141414" stroke-width="2.5" opacity=".55"/>` +
  `${[[-22, -4], [-20, 4], [20, -4], [22, 4]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#B8865A"/>`).join('')}<path d="M-26 -7 Q-12 -10 0 -9" stroke="#fff" stroke-width="2.5" fill="none" opacity=".6"/></g></g>`;
