/* 경험 기계 편 — 장면 2: 전개 2(노직) + 심화(세 가지 이유). emgf.js 다음에 읽는다. 이름 접두사 em.
   가이드: 전개 2 = 차분한 모노톤(칠판 · 서재), 노직(실제 얼굴 대신 특징만 준 스틱맨), '1974 경험 기계' 도식(뇌 전선 + 고통 0 / 쾌락 100 게이지),
   "찝찝하고 소름" 에서 제로 얼굴로 줌인. 심화 = 01 / 과정(치트키 → 5분 뒤 허무) · 02 / 존재(생일 파티 → 가면을 벗고 시급 봉투) · 03 / 현실(피드 유리방 → 깨지며 밤하늘과 바다). */

const emC = base => (o = {}) => `<g filter="url(#halo)">${char(Object.assign({ goggles: 'none', patch: false, tee: true }, base, o))}</g>`;
// 노직(1938~2002): 숱 많은 검은 곱슬머리 · 짙은 눈썹 · 트위드 재킷 + 넥타이 · 분필(실제 얼굴을 닮게 그리지 않는다)
const EM_NOZ_HAIR = c => `<g fill="${c}" stroke="#141414" stroke-width="5">${[[100, 150, 34], [118, 104, 36], [160, 76, 38], [206, 66, 40], [252, 78, 38], [292, 110, 34], [304, 152, 30], [140, 96, 30], [232, 70, 30]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>` +
  `<path d="M90 170 Q86 80 200 62 Q314 80 310 170 Q296 124 250 116 Q200 130 150 116 Q104 124 90 170 Z" fill="${c}"/>`;
const emNozick = emC({ vest: '#7A6A58', vshade: 'rgba(0,0,0,0.22)', collar: true, tie: '#3A2E28', hairFront: EM_NOZ_HAIR('#2B2420'), browW: 16 });
const emRetro = [emC({ vest: '#D98A3A', vshade: 'rgba(0,0,0,0.2)', hair: '#5A3A2A', collar: true }), emC({ vest: '#6E8A3A', vshade: 'rgba(0,0,0,0.2)', hairFront: EM_NOZ_HAIR('#3A2A20') }), emC({ vest: '#B85A6A', vshade: 'rgba(0,0,0,0.2)', hair: '#8A5A3A', tie: '#F4E0A0', collar: true })];
const emTaeho = emC({ vest: '#3A3F4B', vshade: 'rgba(0,0,0,0.25)' });
const emGuest = i => emC({ vest: ['#F2A0B0', '#9ED0F0', '#F6D06A', '#A8D89A', '#C9A8E8', '#F0B080', '#8FD8C8', '#E8E0A0'][i % 8], vshade: 'rgba(0,0,0,0.16)', hair: i % 3 === 0 ? ['#3A2A20', '#2B2B30', '#7A4A30'][i % 3] : undefined });
const emOf = (t, x, y, s, fn, o = {}) => shadow(x, y + 2, 70 * s, 0.25) + fn(Object.assign({ t, seed: o.seed || (x | 0) % 97, x, y, s }, o));
// 공통: 분필 글씨 · 카드 · 인덱스
const emChalk = (x, y, s, fs = 60, col = '#F2F1E8', o = {}) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${o.anchor || 'middle'}" font-family="${FONT}" font-weight="800" font-size="${fs}" fill="${col}" opacity="${f1(o.op == null ? 0.92 : o.op)}" letter-spacing="2">${esc(s)}</text>`;
function emCard(x, y, w, h, title, icon, o = {}) { const k = o.k == null ? 1 : o.k; if (k <= 0) return '';
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(easeOutBack(clamp(k, 0, 1)) * (o.big || 1))})" opacity="${f1(clamp(k * 2, 0, 1) * (o.dim ? 0.5 : 1))}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="26" fill="${o.bg || '#FFF8EA'}" stroke="#141414" stroke-width="6"/>` +
    `<g transform="translate(0 ${-h * 0.12}) scale(${o.iconS || 1.5})">${EM_ICON[icon] || ''}</g><text x="0" y="${h / 2 - 34}" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="${o.fs || 34}" fill="#1E2A4A">${esc(title)}</text></g>`; }
function emIndex(s) { const [n, w] = s.split(' / '); return `<g><rect x="40" y="34" width="${w ? 250 : 200}" height="78" rx="14" fill="#0B1020" fill-opacity=".55"/><text x="60" y="94" font-family="${emSerif}" font-weight="700" font-size="${w ? 54 : 40}" fill="#FFD84A">${esc(n)}</text>` +
  (w ? `<text x="140" y="90" font-family="${emSerif}" font-weight="700" font-size="34" fill="#fff">/ ${esc(w)}</text>` : '') + `</g>`; }

/* ---------- 칠판 서재(모노톤) ---------- */
function emStudyBg(t) { let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#3C3A36"/>`;
  for (let i = 0; i < 6; i++) { const x = -360 + i * 70; g += `<rect x="${x}" y="80" width="60" height="760" fill="${['#55504A', '#4A4640', '#5E5850'][i % 3]}"/>`; }        // 왼쪽 책장
  for (let i = 0; i < 6; i++) { const x = 1880 + i * 70; g += `<rect x="${x}" y="80" width="60" height="760" fill="${['#55504A', '#4A4640', '#5E5850'][i % 3]}"/>`; }
  for (const bx of [-380, 1860]) for (let r = 0; r < 5; r++) { g += `<rect x="${bx}" y="${120 + r * 150}" width="440" height="12" fill="#2A2824"/>`; for (let k = 0; k < 11; k++) g += `<rect x="${bx + 12 + k * 38}" y="${36 + r * 150 + stR(k, r) * 30}" width="${26 + stR(r, k) * 8}" height="${84 - stR(k, r) * 30}" fill="${['#8A8276', '#6E685E', '#9A9286', '#5E584E'][(k + r) % 4]}"/>`; }
  g += `<rect x="180" y="120" width="1560" height="640" rx="10" fill="#7A6E5E"/><rect x="204" y="144" width="1512" height="592" fill="#3E4A44"/>`;                      // 칠판
  g += `<g opacity=".08">${Array.from({ length: 12 }, (_, i) => `<path d="M${260 + i * 120} ${180 + stR(i, 2) * 400} q60 -20 120 10" stroke="#fff" stroke-width="18" fill="none"/>`).join('')}</g>`;
  g += `<rect x="204" y="736" width="1512" height="22" fill="#6A5E50"/><rect x="980" y="728" width="40" height="10" rx="4" fill="#F2F1E8"/>`;
  g += `<rect x="-400" y="860" width="2720" height="600" fill="#5A4E42"/>${Array.from({ length: 30 }, (_, i) => `<path d="M${-400 + i * 100} 860 L${-400 + i * 100 - 60} 1460" stroke="#4A4036" stroke-width="3"/>`).join('')}`;
  g += `<ellipse cx="960" cy="420" rx="900" ry="520" fill="#FFF3D6" opacity=".07"/>`;
  return g; }

/* =================== 전개 2 =================== */
// 1974 · 하버드 · 노직이 걸어 들어와 칠판에 '경험 기계'
// 그 시절 사람들: "고통 ↓ 기분 좋은 시간 ↑ = 좋은 삶" — 끄덕끄덕 → 제로도 끄덕
// 찬물 확: 노직이 양동이 물을 공식에 끼얹는다 → 분필이 번져 흘러내림
// 도식: 뇌 + 전선 + 게이지 '고통 0' · '쾌락 100'. 제로가 손바닥으로 짚으며 설명
function emGauge(x, y, label, v, col, num = true) { return `<g transform="translate(${x} ${y})"><text x="0" y="-70" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="40" fill="${col}">${esc(label)}</text>` +
  `<rect x="-160" y="-36" width="320" height="56" rx="28" fill="#1E2A2A" stroke="#F2F1E8" stroke-width="5"/><rect x="-152" y="-28" width="${f1(304 * v / 100)}" height="40" rx="20" fill="${col}"/>` +
  `<text x="0" y="70" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="54" fill="#F2F1E8" opacity="${num ? 1 : 0}">${Math.round(v)}${v >= 100 ? '%' : ''}</text></g>`; }
// 이상하죠 → "찝찝하고 소름" 에서 제로 얼굴로 천천히 줌인 → 망설임
// 노직의 세 가지 이유: 뒤집힌 카드 셋

/* =================== 심화 =================== */
function emPairCards(t, s0, l, a, left, right) { const u = t - s0; let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#1B2236"/><circle cx="960" cy="540" r="700" fill="#2A3656" opacity=".6" filter="url(#emBlur)"/>`;
  const kL = emE(u, 0.2, 0.7), tR = l ? emAt(l.id, right.key, 0.55) - 0.2 : s0 + 1.5, kR = emE(t, tR, tR + 0.5), dim = emE(t, tR, tR + 0.4);
  g += emCard(620, 520, 420, 460, left.title, left.icon, { k: kL, dim: dim > 0.5, big: 1 - 0.12 * dim });
  g += emCard(1300, 520, 420, 460, right.title, right.icon, { k: kR, big: 1 + 0.08 * kR, bg: '#FFF1C8' });
  if (kR > 0.3) g += `<text x="960" y="540" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="80" fill="#FFD84A" opacity="${f1(kR)}">→</text>`;
  return g; }
// 게임(제로 시점: 두 손이 게임패드를 쥐고, 화면 속 보스가 한 방에 증발 → '승리!')
function emPad(t, sway) { return `<path d="M520 1180 Q640 1020 760 930" fill="none" stroke="#141414" stroke-width="96" stroke-linecap="round"/><path d="M520 1180 Q640 1020 760 930" fill="none" stroke="${EM_TEE}" stroke-width="80" stroke-linecap="round"/>` +
  `<path d="M1400 1180 Q1280 1020 1160 930" fill="none" stroke="#141414" stroke-width="96" stroke-linecap="round"/><path d="M1400 1180 Q1280 1020 1160 930" fill="none" stroke="${EM_TEE}" stroke-width="80" stroke-linecap="round"/>` +
  `<g transform="translate(960 ${f1(900 + sway)})"><path d="M-260 -40 Q-200 -90 -60 -80 L60 -80 Q200 -90 260 -40 Q300 60 240 110 Q180 140 130 70 L-130 70 Q-180 140 -240 110 Q-300 60 -260 -40 Z" fill="#2E3444" stroke="#141414" stroke-width="8"/>` +
  `<circle cx="150" cy="-20" r="16" fill="#FF6B6B"/><circle cx="190" cy="-50" r="16" fill="#6BCB77"/><circle cx="190" cy="10" r="16" fill="#4D96FF"/><circle cx="230" cy="-20" r="16" fill="#FFD93D"/><path d="M-200 -20 h70 M-165 -55 v70" stroke="#5A6276" stroke-width="22" stroke-linecap="round"/></g>` +
  `<circle cx="760" cy="${f1(900 + sway)}" r="62" fill="#fff" stroke="#141414" stroke-width="10"/><circle cx="1160" cy="${f1(900 + sway)}" r="62" fill="#fff" stroke="#141414" stroke-width="10"/>`; }
EM.emgame = (t, lt, a) => { const s0 = emS0('emgame'), u = t - s0, d3 = emLine('d3'), tGod = emAt('d2', '무적', 0.5), tHit = d3 ? emAt('d3', '쓰러', 0.5) - 0.4 : 1e9, tWin = d3 ? emAt('d3', '승리', 0.75) : 1e9;
  let scr = `<rect x="-560" y="-300" width="1120" height="600" fill="#2A1F4A"/>` + Array.from({ length: 30 }, (_, i) => `<rect x="${-560 + (i % 10) * 112}" y="${180 + Math.floor(i / 10) * 40}" width="108" height="36" fill="${i % 2 ? '#3E2E6A' : '#46357A'}"/>`).join('');
  const god = t > tGod, hit = clamp((t - tHit) / 0.25, 0, 1), gone = clamp((t - tHit - 0.2) / 0.8, 0, 1);
  // 주인공(작은 기사) + 금빛 무적 기운
  const hx = -320 + 380 * clamp((t - tHit + 0.35) / 0.35, 0, 1) * (1 - clamp((t - tHit - 0.4) / 0.4, 0, 1));
  scr += `<g transform="translate(${f1(hx)} 120)">${god ? `<circle r="${f1(70 + 8 * Math.sin(t * 10))}" fill="#FFE14A" opacity=".35"/>` : ''}<rect x="-30" y="-60" width="60" height="70" rx="10" fill="#5ABCD8" stroke="#141414" stroke-width="5"/><circle cx="0" cy="-84" r="28" fill="#fff" stroke="#141414" stroke-width="5"/><g transform="translate(40 -30) rotate(-40)"><rect x="-5" y="-60" width="10" height="70" fill="#E4ECF4" stroke="#141414" stroke-width="3"/></g></g>`;
  // 보스(큰 덩어리 괴물) → 한 방에 증발
  if (gone < 1) { let boss = `<g transform="translate(260 40) scale(${f1(1 + 0.08 * Math.sin(t * 3))})" opacity="${f1(1 - gone)}"><path d="M-150 120 Q-180 -60 -60 -130 Q0 -170 60 -130 Q180 -60 150 120 Z" fill="#7A2E5A" stroke="#141414" stroke-width="6"/>` +
      `<circle cx="-50" cy="-40" r="22" fill="#FFE14A"/><circle cx="50" cy="-40" r="22" fill="#FFE14A"/><path d="M-60 40 L-30 20 L0 40 L30 20 L60 40" fill="none" stroke="#fff" stroke-width="8"/><path d="M-100 -120 L-80 -170 L-50 -130 M100 -120 L80 -170 L50 -130" fill="#5A1E3E" stroke="#141414" stroke-width="5"/></g>`;
    if (gone > 0) boss += Array.from({ length: 40 }, (_, i) => `<rect x="${f1(260 + (stR(i, 1) - 0.5) * 300 + (stR(i, 2) - 0.5) * 400 * gone)}" y="${f1(40 + (stR(i, 3) - 0.5) * 260 - 200 * gone * stR(i, 4))}" width="16" height="16" fill="#7A2E5A" opacity="${f1(1 - gone)}"/>`).join('');
    scr += boss; }
  if (hit > 0 && hit < 1) scr += `<circle cx="260" cy="40" r="${f1(60 + 300 * hit)}" fill="none" stroke="#fff" stroke-width="${f1(20 * (1 - hit))}"/>`;
  // HP 바 · GOD MODE · 승리!
  scr += `<rect x="40" y="-270" width="480" height="28" rx="8" fill="#1A1030" stroke="#fff" stroke-width="3"/><rect x="44" y="-266" width="${f1(472 * (1 - hit))}" height="20" rx="6" fill="#FF5A6E"/>`;
  if (god) scr += `<g transform="translate(-380 -230) scale(${f1(easeOutBack(clamp((t - tGod) / 0.4, 0, 1)))})"><rect x="-140" y="-34" width="280" height="68" rx="14" fill="#FFE14A" stroke="#141414" stroke-width="5"/><text x="0" y="14" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="38" fill="#3A2A00">GOD MODE</text></g>`;
  if (t > tWin - 0.2) scr += `<g transform="scale(${f1(easeOutBack(clamp((t - tWin + 0.2) / 0.4, 0, 1)))})"><text x="0" y="40" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="170" fill="#FFE14A" stroke="#141414" stroke-width="12" paint-order="stroke">승리!</text></g>`;
  const sway = Math.sin(t * 2) * 4 + (t > tHit && t < tHit + 0.3 ? Math.sin(t * 80) * 6 : 0);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#0E1220"/><g transform="translate(960 430)"><rect x="-600" y="-340" width="1200" height="680" rx="20" fill="#05070C" stroke="#141414" stroke-width="10"/>` +
    `<defs><clipPath id="emTv"><rect x="-560" y="-300" width="1120" height="600" rx="8"/></clipPath></defs><g clip-path="url(#emTv)">${scr}</g></g>`;
  g += `<ellipse cx="960" cy="430" rx="900" ry="500" fill="#7A5AFF" opacity=".08"/>` + emPad(t, sway);
  if (t > tHit - 0.1 && t < tHit + 0.3) g += `<circle cx="1150" cy="${f1(880 + sway)}" r="${f1(40 + 120 * (t - tHit + 0.1))}" fill="none" stroke="#FFE14A" stroke-width="6" opacity=".7"/>`;   // 패드가 번쩍(손가락을 그리지 않음)
  return { g, cam: [960, 540, 1.0] }; };
// 5분 뒤: 신났던 제로 → 허무한 얼굴로 패드를 내려놓고, 화면 빛이 꺼진다
// 택시 마라톤
// 결과표 → 벽 넘기(두 번 미끄러지고 끝내 넘어 뿌듯)
// 생일 파티: 웃음 · 박수 · "네가 내 친구라서 너무 고마워"
function emPartyRoom(t, o = {}) { const dim = o.dim || 0;
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="${dim ? '#2A2436' : '#FFE4EC'}"/><rect x="-400" y="900" width="2720" height="500" fill="${dim ? '#1E1A28' : '#E8C4A8'}"/>`;
  g += `<path d="M-200 120 Q300 220 960 140 Q1600 220 2120 120" fill="none" stroke="#8A6A8A" stroke-width="5"/>` + Array.from({ length: 16 }, (_, i) => { const x = -160 + i * 150, y = 150 + Math.sin(i * 1.3) * 26; return `<path d="M${x} ${y} l40 0 l-20 46 Z" fill="${['#FF7EA0', '#FFD84A', '#7FD8FF', '#A8E08A'][i % 4]}" opacity="${dim ? 0.4 : 1}"/>`; }).join('');
  const defl = o.deflate || 0;
  [[260, 330, '#FF7EA0'], [400, 260, '#7FD8FF'], [1560, 300, '#FFD84A'], [1700, 250, '#A8E08A']].forEach(([x, y, c], i) => { const sy = y + defl * (300 + i * 60), r = 54 * (1 - 0.4 * defl);
    g += `<path d="M${x} ${sy + r} Q${x + 10} ${sy + r + 90} ${x - 10} ${sy + r + 200}" fill="none" stroke="#8A8A8A" stroke-width="3"/><ellipse cx="${x}" cy="${f1(sy + Math.sin(t + i) * 6)}" rx="${f1(r * 0.85)}" ry="${f1(r)}" fill="${c}" stroke="#141414" stroke-width="5" opacity="${dim ? 0.6 : 1}"/>`; });
  g += `<rect x="760" y="700" width="400" height="200" rx="12" fill="#C98A5A" stroke="#141414" stroke-width="6"/><rect x="840" y="600" width="240" height="110" rx="20" fill="#FFF1F4" stroke="#141414" stroke-width="6"/><path d="M840 640 Q960 670 1080 640" stroke="#FF7EA0" stroke-width="10" fill="none"/>`;
  for (let i = 0; i < 5; i++) g += `<rect x="${878 + i * 40}" y="560" width="10" height="44" fill="#9ED0F0" stroke="#141414" stroke-width="3"/>` + (o.noFlame ? '' : `<path d="M${883 + i * 40} ${552} q-8 -14 0 -28 q8 14 0 28 Z" fill="#FFB547"/>`);
  return g; }
const EM_GUESTS = [[300, 930, 0.62], [520, 960, 0.66], [1400, 960, 0.66], [1620, 930, 0.62], [430, 880, 0.52], [1500, 880, 0.52], [210, 860, 0.48], [1720, 860, 0.48]];
function emHat(c) { return `<path d="M168 70 L200 -40 L232 70 Z" fill="${c}" stroke="#141414" stroke-width="5"/><circle cx="200" cy="-44" r="12" fill="#FFD84A" stroke="#141414" stroke-width="4"/>`; }
const EM_MASK = `<g><ellipse cx="200" cy="190" rx="98" ry="70" fill="#FFF6E0" stroke="#141414" stroke-width="5"/><path d="M150 176 q15 -14 30 0 M220 176 q15 -14 30 0" fill="none" stroke="#141414" stroke-width="6" stroke-linecap="round"/><path d="M160 214 Q200 250 240 214" fill="none" stroke="#141414" stroke-width="7" stroke-linecap="round"/><ellipse cx="150" cy="206" rx="14" ry="7" fill="#FF9BB0"/><ellipse cx="250" cy="206" rx="14" ry="7" fill="#FF9BB0"/></g>`;
EM.emparty = (t, lt, a) => { const s0 = emS0('emparty'), u = t - s0, d10 = emLine('d10'), d11 = emLine('d11');
  let g = emPartyRoom(t);
  EM_GUESTS.slice().sort((p, q) => p[1] - q[1]).forEach(([x, y, s], i) => { const clap = Math.sin(t * 9 + i) > 0, laugh = d10 && t > d10.t0;
    g += emOf(t, x, y, s, emGuest(i), { seed: 40 + i, headFx: emHat(['#FF7EA0', '#7FD8FF', '#A8E08A', '#FFD84A'][i % 4]), headDy: laugh ? Math.abs(Math.sin(t * 8 + i)) * 6 : 0,
      pose: laugh && clap ? A2.pose({ hL: [184, 320], hR: [216, 320] }) : A2.pose({ hL: [170, 330], hR: [230, 330] }), look: [x < 960 ? 0.7 : -0.7, -0.1], turn: x < 960 ? 0.3 : -0.3, ex: emEx(laugh ? (i === 2 ? 'z울먹' : 'z빵긋') : 'z기본') }); });
  g += emOf(t, 960, 1000, 0.82, emZ, { seed: 12, headFx: emHat('#FF5A6E'), ex: emEx(d11 && t > d11.t0 ? 'z반짝' : 'z빵긋'), headDy: Math.abs(Math.sin(t * 6)) * 4 });
  if (d10 && t > emAt('d10', '고마워', 0.7) - 1.2) { const k = emE(t, emAt('d10', '고마워', 0.7) - 1.2, emAt('d10', '고마워', 0.7) - 0.8);
    g += `<g opacity="${f1(k)}" transform="translate(1400 470)"><rect x="-250" y="-60" width="500" height="110" rx="30" fill="#fff" stroke="#141414" stroke-width="5"/><path d="M-20 48 L0 90 L20 48" fill="#fff" stroke="#141414" stroke-width="5"/><text x="0" y="12" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="34" fill="#C2456A">네가 내 친구라서 고마워 ♥</text></g>`; }
  if (d11 && t > d11.t0) g += Array.from({ length: 30 }, (_, i) => { const k = ((t - d11.t0) * 0.6 + stR(i, 1)) % 1; return `<rect x="${f1(stR(i, 2) * 1920)}" y="${f1(-40 + k * 1100)}" width="14" height="8" fill="${['#FF7EA0', '#FFD84A', '#7FD8FF', '#A8E08A'][i % 4]}" transform="rotate(${f1(k * 600 + i * 20)} ${f1(stR(i, 2) * 1920)} ${f1(-40 + k * 1100)})"/>`; }).join('');
  return { g, cam: [960, 600, 1.05 + 0.05 * clamp(u / 10, 0, 1)] }; };
// 암전 → 손님들이 웃는 가면을 벗고(무표정) '시급' 봉투를 챙겨 나간다
EM.emmask = (t, lt, a) => { const s0 = emS0('emmask'), tB = emAt('d12', '알고', 0.25) - 0.2, tOff = emAt('d12', '연기자', 0.6) - 0.5, black = t > tB && t < tB + 0.5;
  if (black) return { g: `<rect x="-400" y="-300" width="2720" height="1680" fill="#000"/>`, cam: [960, 540, 1] };
  const after = t > tB, mOff = clamp((t - tOff) / 0.6, 0, 1), leave = emE(t, tOff + 0.8, tOff + 3.2);
  let g = emPartyRoom(t, { dim: after ? 1 : 0 });
  EM_GUESTS.slice().sort((p, q) => p[1] - q[1]).forEach(([x, y, s], i) => { const dir = x < 960 ? -1 : 1, X = x + dir * 900 * leave;
    const env2 = `<g transform="translate(0 0)"><rect x="-34" y="-22" width="68" height="44" rx="4" fill="#F4EBDA" stroke="#141414" stroke-width="4"/><text x="0" y="10" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="22" fill="#5A4A30">시급</text></g>`;
    g += emOf(t, X, y, s, emGuest(i), { seed: 40 + i, headFx: emHat('#7A7A8A') + (mOff < 1 ? `<g transform="translate(${f1(dir * 120 * mOff)} ${f1(-60 * mOff)}) rotate(${f1(dir * 30 * mOff)} 200 190)" opacity="${f1(1 - mOff)}">${EM_MASK}</g>` : ''),
      ex: emEx('기본'), look: [dir * 0.8, 0], turn: dir * 0.4 * (leave > 0 ? 1 : 0), holdR: mOff > 0.5 ? { svg: env2, rot: 0 } : null }); });
  g += emOf(t, 960, 1000, 0.82, emZ, { seed: 12, headFx: emHat('#FF5A6E'), ex: emEx(after ? 'z당황' : 'z빵긋'), look: [Math.sin(t * 2) * 0.8, 0] });
  g += `<rect x="-400" y="-300" width="2720" height="1680" fill="#101830" opacity="${f1(after ? 0.35 : 0)}"/>`;
  return { g, cam: [960, 600, 1.05] }; };
// 텅 빈 파티장에 혼자 → 섬뜩
// 진짜 사랑받을 만한 사람: 지친 동료에게 따뜻한 컵을 건네고, 진짜 웃음
// 누군가 짜놓은 좁은 울타리(무대 세트 같은 그림 벽)
// 그림 벽이 데이터 조각과 머릿속 상상(구름)으로 갈라진다
// 똑같은 사각형 피드 벽으로 막힌 좁은 유리방
function emGlassRoom(t, crack = 0) { let g = '';
  for (let r = 0; r < 9; r++) for (let c = 0; c < 4; c++) { const yy = ((r * 130 - t * 60) % 1170 + 1170) % 1170 - 200; for (const x0 of [470, 1190]) { const x = x0 + c * 66;
      g += `<rect x="${x}" y="${f1(yy)}" width="60" height="120" rx="8" fill="${['#FF8A65', '#7E57C2', '#42A5F5'][(r + c) % 3]}" opacity=".85"/><circle cx="${x + 30}" cy="${f1(yy + 50)}" r="14" fill="#fff" opacity=".7"/>`; } }
  g += `<rect x="740" y="160" width="440" height="760" fill="#8FD8FF" fill-opacity=".1" stroke="#BFF3FF" stroke-width="8"/><path d="M780 200 L840 200 M780 200 L780 320" stroke="#fff" stroke-width="8" opacity=".5"/>`;
  if (crack > 0) g += `<g stroke="#fff" stroke-width="5" fill="none" opacity="${f1(crack)}">${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4 + 0.3, r1 = 260 * crack; return `<path d="M960 500 L${f1(960 + Math.cos(a) * r1 * 0.5)} ${f1(500 + Math.sin(a) * r1 * 0.5 + 10)} L${f1(960 + Math.cos(a) * r1)} ${f1(500 + Math.sin(a) * r1)}"/>`; }).join('')}</g>`;
  return g; }
// 유리가 깨지며 광활한 밤하늘과 바다
