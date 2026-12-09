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
EM.emnoz = (t, lt, a) => { const s0 = emS0('emnoz'), u = t - s0, W = { x0: 1700, x1: 1340, t0: s0 + 0.1, t1: s0 + 2.0, s: 0.86, gait: 'brisk' };
  let g = emStudyBg(t); const q = t < W.t1 ? moWalk(t, W) : null, x = q ? q.x : 1340;
  const kY = emE(u, 0.4, 1.0), n2 = emLine('n2'), kT = n2 ? emE(t, emAt('n2', '경험', 0.4) - 0.2, emAt('n2', '경험', 0.4) + 0.5) : 0;
  g += emChalk(560, 300, '1974', 120, '#F2F1E8', { op: 0.9 * kY });
  if (kT > 0) g += `<g opacity="${f1(kT)}">${emChalk(800, 520, '경험 기계', 130, '#FFD84A')}<path d="M500 560 Q800 ${f1(580 + 10 * Math.sin(t))} 1100 556" stroke="#FFD84A" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="${f1(620 * kT)} 999"/></g>`;
  const pose = q ? q.pose : A2.pose({ hL: P['서기'].hL, hR: kT > 0 && kT < 1 ? [300, 230] : P['서기'].hR });
  g += emOf(t, x, 900, 0.86, emNozick, { pose, rot: q ? q.rot : 0, turn: q ? q.turn : -0.35, look: [-0.7, -0.2], ex: emEx('z의심'), holdR: { svg: `<rect x="-6" y="-26" width="12" height="30" rx="4" fill="#F2F1E8" stroke="#141414" stroke-width="3"/>`, rot: 0 } });
  const kN = emE(u, 1.2, 1.8);
  g += `<g opacity="${f1(kN)}"><rect x="1210" y="300" width="300" height="96" rx="14" fill="#F2F1E8"/><text x="1360" y="345" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="34" fill="#2B2B30">로버트 노직</text><text x="1360" y="380" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="24" fill="#6B6B70">하버드 대학교 · 1974</text></g>`;
  return { g, cam: [960, 540, 1.0 + 0.04 * clamp(u / 8, 0, 1)] }; };
// 그 시절 사람들: "고통 ↓ 기분 좋은 시간 ↑ = 좋은 삶" — 끄덕끄덕 → 제로도 끄덕
EM.emold = (t, lt, a) => { const s0 = emS0('emold'), u = t - s0, n4 = emLine('n4'), n5 = emLine('n5');
  let g = emStudyBg(t);
  const kF = n4 ? emE(t, n4.t0 + 0.2, n4.t0 + 1.0) : 0;
  if (kF > 0) g += `<g opacity="${f1(kF)}">${emChalk(560, 330, '고통 ↓', 92, '#FF8A80')}${emChalk(1140, 330, '기분 좋은 시간 ↑', 84, '#FFD84A')}${emChalk(860, 520, '= 좋은 삶', 110)}</g>`;
  [[520, 0], [760, 1], [1000, 2]].forEach(([x, i]) => { const nod = Math.max(0, Math.sin(t * 4 + i)) * 6 * (kF > 0 ? 1 : 0.3), cl = kF > 0.5 && Math.sin(t * 7 + i) > 0;
    g += emOf(t, x, 920, 0.72, emRetro[i], { seed: 30 + i, headDy: nod, pose: cl ? A2.pose({ hL: [186, 330], hR: [214, 330] }) : A2.pose({ hL: [190, 352], hR: [210, 352] }), look: [0.4, -0.3], ex: emEx(kF > 0.3 ? 'z빵긋' : '기본') }); });
  const kZ = n5 ? emE(t, n5.t0 - 0.2, n5.t0 + 0.4) : 0;
  if (kZ > 0) g += `<g opacity="${f1(kZ)}">` + emOf(t, 1420, 920, 0.8, emZ, { seed: 3, headDy: Math.max(0, Math.sin(t * 5)) * 7, look: [-0.6, -0.2], turn: -0.3, ex: emEx('z빵긋') }) + `</g>`;
  return { g, cam: [960, 560, 1.02] }; };
// 찬물 확: 노직이 양동이 물을 공식에 끼얹는다 → 분필이 번져 흘러내림
EM.emsplash = (t, lt, a) => { const s0 = emS0('emsplash'), l = emLine('n6'), tS = l ? emAt('n6', '찬물', 0.5) : s0 + 1.5, k = clamp((t - tS) / 0.5, 0, 1), drip = clamp((t - tS - 0.3) / 1.6, 0, 1);
  let g = emStudyBg(t);
  g += `<g opacity="${f1(1 - 0.75 * drip)}" transform="translate(0 ${f1(drip * 30)})">${emChalk(560, 330, '고통 ↓', 92, '#FF8A80')}${emChalk(1140, 330, '기분 좋은 시간 ↑', 84, '#FFD84A')}${emChalk(860, 520, '= 좋은 삶', 110)}</g>`;
  if (drip > 0) g += `<g opacity="${f1(0.6 * drip)}">${Array.from({ length: 16 }, (_, i) => `<path d="M${380 + i * 70} ${300 + stR(i, 3) * 200} v${f1(drip * (80 + stR(i, 4) * 160))}" stroke="#BFD8E8" stroke-width="${6 + stR(i, 5) * 6}" stroke-linecap="round"/>`).join('')}</g>`;
  // 물줄기(포물선)
  if (k > 0 && k < 1) for (let i = 0; i < 26; i++) { const u2 = clamp(k * 1.3 - i * 0.02, 0, 1), x = lerp(1400, 700 - i * 18, u2), y = 420 - Math.sin(u2 * Math.PI) * 180 + i * 6;
    g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(16 - i * 0.3)}" fill="#8FD0F0" opacity=".85"/>`; }
  const hand = A2.actK(t, tS - 0.15, 0.3, { antic: 0.25, anticAmt: 0.3, over: 0.15 });
  const pose = A2.pose({ hL: [lerp(140, 110, hand), lerp(330, 220, hand)], hR: [lerp(260, 120, hand), lerp(330, 200, hand)], reach: { L: 1.2, R: 1.2 } });
  const bucket = `<g transform="rotate(${f1(-70 * clamp(hand, 0, 1))})"><path d="M-30 -10 L30 -10 L24 50 L-24 50 Z" fill="#9AA6B4" stroke="#141414" stroke-width="5"/><path d="M-30 -10 Q0 -50 30 -10" fill="none" stroke="#141414" stroke-width="4"/></g>`;
  g += emOf(t, 1480, 900, 0.86, emNozick, { pose, look: [-0.8, -0.3], turn: -0.4, ex: emEx(t > tS ? 'z히죽' : '결심'), holdR: { svg: bucket, rot: 0 } });
  const sh = t > tS && t < tS + 0.3 ? Math.sin(t * 90) * 6 : 0; return { g, cam: [980 + sh, 540, 1.04] }; };
// 도식: 뇌 + 전선 + 게이지 '고통 0' · '쾌락 100'. 제로가 손바닥으로 짚으며 설명
function emGauge(x, y, label, v, col, num = true) { return `<g transform="translate(${x} ${y})"><text x="0" y="-70" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="40" fill="${col}">${esc(label)}</text>` +
  `<rect x="-160" y="-36" width="320" height="56" rx="28" fill="#1E2A2A" stroke="#F2F1E8" stroke-width="5"/><rect x="-152" y="-28" width="${f1(304 * v / 100)}" height="40" rx="20" fill="${col}"/>` +
  `<text x="0" y="70" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="54" fill="#F2F1E8" opacity="${num ? 1 : 0}">${Math.round(v)}${v >= 100 ? '%' : ''}</text></g>`; }
EM.emdiag = (t, lt, a) => { const s0 = emS0('emdiag'), u = t - s0, n8 = emLine('n8'), kG = n8 ? emE(t, n8.t0 + 0.2, emAt('n8', '100', 0.7) + 0.2) : 0;
  let g = emStudyBg(t);
  // 뇌(분필) + 전선 → 작은 캡슐
  g += `<g transform="translate(520 400)" opacity="${f1(emE(u, 0, 0.6))}"><path d="M-130 20 Q-150 -90 -40 -110 Q0 -150 60 -110 Q150 -100 140 0 Q150 80 60 100 Q0 130 -60 100 Q-150 100 -130 20 Z" fill="none" stroke="#F2B8C8" stroke-width="9"/>` +
    `<path d="M-60 -80 Q-20 -40 -60 0 Q-20 40 -50 80 M40 -90 Q10 -40 50 0 Q10 50 50 80" fill="none" stroke="#F2B8C8" stroke-width="6"/>` +
    `${[0, 1, 2].map(i => `<path d="M140 ${-40 + i * 40} Q260 ${-40 + i * 40 + Math.sin(t * 3 + i) * 10} 340 ${20 + i * 30}" fill="none" stroke="#7FD8FF" stroke-width="6" stroke-dasharray="14 10" stroke-dashoffset="${f1(-t * 40)}"/>`).join('')}</g>`;
  g += `<g transform="translate(1000 470) scale(0.32)">${emCapsule(t, 0, 0, 1)}</g>`;
  g += emGauge(1440, 300, '고통', lerp(60, 0, kG), '#FF6B6B', kG > 0.97) + emGauge(1440, 560, '쾌락', lerp(40, 100, kG), '#FFD84A', kG > 0.97);   // 숫자는 대본에 있는 0 · 100%만
  const pt = A2.actK(t, s0 + 0.5, 0.4, { antic: 0.12, anticAmt: 0.1 });
  g += emOf(t, 300, 920, 0.86, emZ, { seed: 4, pose: A2.pose({ hL: P['서기'].hL, hR: [lerp(260, 330, pt), lerp(330, 240, pt)] }), look: [0.8, -0.3], turn: 0.4, ex: emEx('z기본') });
  return { g, cam: [940, 540, 1.0 + 0.03 * clamp(u / 8, 0, 1)] }; };
// 이상하죠 → "찝찝하고 소름" 에서 제로 얼굴로 천천히 줌인 → 망설임
EM.emcreep = (t, lt, a) => { const s0 = emS0('emcreep'), u = t - s0, n10 = emLine('n10'), n11 = emLine('n11'), tC = n10 ? emAt('n10', '찝찝', 0.55) - 0.3 : 1e9, kZ = emE(t, tC, tC + 1.6), cold = clamp((t - tC) / 0.8, 0, 1) * (n11 ? 1 - 0.6 * emE(t, n11.t0, n11.t0 + 0.6) : 1);
  let g = emStudyBg(t) + `<g transform="translate(560 470) scale(0.4)">${emCapsule(t, 0, 0, 1)}</g>`;
  const back = n11 ? emE(t, n11.t0 + 0.3, n11.t0 + 1.0) : 0, shiver = t > tC && t < tC + 2.5 ? Math.sin(t * 60) * 2.2 : 0;
  g += emOf(t, 1150 + 60 * back + shiver, 920, 0.9, emZ, { seed: 6, tilt: t < tC ? -8 : 0, look: n11 && t > n11.t0 ? [-0.9, 0] : [0, 0], turn: n11 && t > n11.t0 ? -0.4 : 0, ex: emEx(n11 && t > n11.t0 ? '걱정' : (t > tC ? 'z소름' : 'z의심')),
    pose: back > 0 ? A2.pose({ hL: [150, 320], hR: [250, 320] }) : P['서기'] });
  g += `<rect x="-400" y="-300" width="2720" height="1680" fill="#3A6A9A" opacity="${f1(0.22 * cold)}"/>`;
  return { g, cam: [lerp(980, 1150, kZ) - lerp(0, 200, back), lerp(560, 600, kZ), lerp(1.0, 2.1, kZ) - 0.6 * back] }; };
// 노직의 세 가지 이유: 뒤집힌 카드 셋
EM.emthree = (t, lt, a) => { const s0 = emS0('emthree'), u = t - s0;
  let g = emStudyBg(t);
  [0, 1, 2].forEach(i => { const k = emE(u, 0.4 + i * 0.35, 0.9 + i * 0.35); g += emCard(560 + i * 400, 440, 300, 380, '', '', { k, bg: '#2E3A36' }) + (k > 0.5 ? `<text x="${560 + i * 400}" y="470" text-anchor="middle" font-family="${emSerif}" font-weight="700" font-size="110" fill="#FFD84A" opacity="${f1(k)}">0${i + 1}</text>` : ''); });
  g += emOf(t, 1640, 920, 0.86, emNozick, { pose: A2.pose({ hL: P['서기'].hL, hR: [330, 250] }), look: [-0.8, -0.2], turn: -0.4, ex: emEx('z히죽') });
  return { g, cam: [1080, 540, 1.0] }; };

/* =================== 심화 =================== */
function emPairCards(t, s0, l, a, left, right) { const u = t - s0; let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#1B2236"/><circle cx="960" cy="540" r="700" fill="#2A3656" opacity=".6" filter="url(#emBlur)"/>`;
  const kL = emE(u, 0.2, 0.7), tR = l ? emAt(l.id, right.key, 0.55) - 0.2 : s0 + 1.5, kR = emE(t, tR, tR + 0.5), dim = emE(t, tR, tR + 0.4);
  g += emCard(620, 520, 420, 460, left.title, left.icon, { k: kL, dim: dim > 0.5, big: 1 - 0.12 * dim });
  g += emCard(1300, 520, 420, 460, right.title, right.icon, { k: kR, big: 1 + 0.08 * kR, bg: '#FFF1C8' });
  if (kR > 0.3) g += `<text x="960" y="540" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="80" fill="#FFD84A" opacity="${f1(kR)}">→</text>`;
  return g; }
EM.emcard1 = (t, lt, a) => ({ g: emPairCards(t, emS0('emcard1'), emLine('d1'), a, { title: '이긴 기분', icon: 'trophy' }, { title: '해내는 과정', icon: 'sword', key: '힘으로' }), cam: [960, 540, 1.0] });
EM.emcard2 = (t, lt, a) => ({ g: emPairCards(t, emS0('emcard2'), emLine('d8'), a, { title: '행복한 척하는 껍데기', icon: 'sun' }, { title: '진짜 그런 사람', icon: 'heart', key: '진짜' }), cam: [960, 540, 1.0] });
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
EM.emgameoff = (t, lt, a) => { const s0 = emS0('emgameoff'), tLater = emAt('d4', '분만', 0.35) - 0.2, tOff = emAt('d4', '끄고', 0.8) - 0.1, later = t > tLater, off = clamp((t - tOff) / 0.3, 0, 1);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#141828"/><rect x="-400" y="820" width="2720" height="600" fill="#1C2034"/>`;
  g += `<rect x="560" y="640" width="800" height="200" rx="40" fill="#3A3150"/><rect x="520" y="560" width="880" height="140" rx="40" fill="#4A3E66"/>`;   // 소파
  const pad = `<g transform="translate(0 6) scale(0.32)"><path d="M-260 -40 Q-200 -90 -60 -80 L60 -80 Q200 -90 260 -40 Q300 60 240 110 Q180 140 130 70 L-130 70 Q-180 140 -240 110 Q-300 60 -260 -40 Z" fill="#2E3444" stroke="#141414" stroke-width="14"/></g>`;
  const up = !later ? A2.actK(t, s0 + 0.1, 0.35, { antic: 0.12, anticAmt: 0.12 }) : 0, down = off;
  const pose = !later ? A2.pose({ hL: [lerp(186, 130, up), lerp(330, 170, up)], hR: [lerp(214, 270, up), lerp(330, 170, up)], dy: 60, reach: { L: 1.3, R: 1.3 } }) : A2.pose({ hL: [186, lerp(330, 400, down)], hR: [214, lerp(330, 400, down)], dy: 60 });
  g += emOf(t, 960, 780, 0.95, emZ, { seed: 8, pose, ex: emEx(!later ? 'z반짝' : 'z멍'), look: later ? [0, 0.3] : [0, -0.2], holdR: { svg: pad, rot: 0 } });
  g += `<ellipse cx="960" cy="500" rx="560" ry="420" fill="#8FA8FF" opacity="${f1(0.22 * (1 - off))}"/>`;               // 화면 빛(우리 뒤쪽의 TV)
  if (later) g += `<g transform="translate(320 200)"><rect x="-120" y="-44" width="240" height="88" rx="44" fill="#0B1020" fill-opacity=".7"/><text x="0" y="16" text-anchor="middle" font-family="${emSerif}" font-weight="700" font-size="46" fill="#fff">5분 뒤</text></g>`;
  g += `<rect x="-400" y="-300" width="2720" height="1680" fill="#000" opacity="${f1(0.35 * off)}"/>`;
  return { g, cam: [960, 560, 1.15] }; };
// 택시 마라톤
EM.emtaxi = (t, lt, a) => { const s0 = emS0('emtaxi'), u = t - s0, tT = emAt('d5', '택시', 0.3) - 0.3, tM = emAt('d5', '1등', 0.8) - 0.3, cx = lerp(-400, 1220, emE(t, tT, tT + 1.4)), out = emE(t, tT + 1.5, tT + 2.0);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#BFE6FF"/>` + stCloud(400 + t * 10 % 400, 160, 1.0) + stCloud(1400, 120, 0.8);
  g += `<rect x="-400" y="640" width="2720" height="260" fill="#6E6A66"/><rect x="-400" y="900" width="2720" height="500" fill="#9AC77A"/><path d="M-400 770 H2320" stroke="#fff" stroke-width="10" stroke-dasharray="60 50"/>`;
  g += `<rect x="1440" y="300" width="20" height="600" fill="#555"/><rect x="1820" y="300" width="20" height="600" fill="#555"/><rect x="1430" y="300" width="420" height="90" fill="#FF6B6B" stroke="#141414" stroke-width="5"/><text x="1640" y="362" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="54" fill="#fff">결승선</text>`;
  // 땀 흘리는 선수들(멀리)
  for (let i = 0; i < 3; i++) { const W = { x0: -200 - i * 160, x1: 600 - i * 160, t0: s0, t1: s0 + 9, s: 0.5, gait: 'stomp' }, q = moWalk(t, W);
    g += emOf(t, q.x, 700, 0.5, emC({ vest: ['#4D96FF', '#6BCB77', '#FFD93D'][i], vshade: 'rgba(0,0,0,0.2)' }), { pose: q.pose, rot: q.rot, turn: q.turn, sweat: true, ex: emEx('지침') }); }
  // 택시(상표 없음)
  g += `<g transform="translate(${f1(cx)} 760)"><rect x="-200" y="-110" width="400" height="110" rx="26" fill="#F6C944" stroke="#141414" stroke-width="7"/><path d="M-120 -110 L-80 -180 L90 -180 L130 -110 Z" fill="#F6C944" stroke="#141414" stroke-width="7"/><rect x="-90" y="-168" width="80" height="50" fill="#BFE6FF"/><rect x="10" y="-168" width="80" height="50" fill="#BFE6FF"/>` +
    `<rect x="-36" y="-212" width="72" height="30" rx="6" fill="#fff" stroke="#141414" stroke-width="4"/><text x="0" y="-189" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="20" fill="#141414">택시</text><circle cx="-120" cy="0" r="40" fill="#2B2B30"/><circle cx="120" cy="0" r="40" fill="#2B2B30"/></g>`;
  if (out > 0) { const kM = emE(t, tM, tM + 0.5), medal = kM > 0 ? { svg: `<g transform="translate(0 40)"><path d="M-10 -40 L0 0 L10 -40" stroke="#C0392B" stroke-width="8"/><circle cx="0" cy="12" r="26" fill="#F6C944" stroke="#141414" stroke-width="5"/><text x="0" y="22" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="28">1</text></g>`, rot: 0 } : null;
    g += `<g opacity="${f1(out)}">` + emOf(t, 1320, 900, 0.8, emZ, { seed: 9, ex: emEx(kM > 0.5 ? 'z민망' : 'z빵긋'), look: [-0.6, 0], holdL: medal ? medal : null, pose: kM > 0 ? A2.pose({ hL: [170, 250], hR: P['서기'].hR, reach: { L: 1.2 } }) : P['서기'] }) + `</g>`; }
  return { g, cam: [lerp(700, 1200, emE(u, 0.5, 2.5)), 560, 1.0] }; };
// 결과표 → 벽 넘기(두 번 미끄러지고 끝내 넘어 뿌듯)
EM.emwall = (t, lt, a) => { const s0 = emS0('emwall'), d7 = emLine('d7'), u = t - s0;
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#F6E7C8"/><circle cx="1500" cy="200" r="120" fill="#FFE08A" opacity=".8"/><rect x="-400" y="900" width="2720" height="500" fill="#C9A878"/>`;
  if (!d7 || t < d7.t0 - 0.1) { const kS = emE(u, 0.2, 0.7), fade = emE(t, emAt('d6', '아니에', 0.8) - 0.4, emAt('d6', '아니에', 0.8) + 0.4);
    g += `<g transform="translate(960 480) rotate(${f1(-4 + 10 * fade)}) scale(${f1(easeOutBack(kS))})" opacity="${f1(1 - 0.7 * fade)}"><rect x="-260" y="-320" width="520" height="640" rx="16" fill="#fff" stroke="#141414" stroke-width="6"/><text x="0" y="-210" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="54" fill="#1E2A4A">결과표</text>` +
      `<path d="M-180 -120 H180 M-180 -50 H180 M-180 20 H120" stroke="#C9C2B2" stroke-width="14" stroke-linecap="round"/><g transform="translate(80 180) rotate(-12)"><circle r="90" fill="none" stroke="#E5484D" stroke-width="10"/><text x="0" y="22" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="64" fill="#E5484D">1등</text></g></g>`;
    return { g, cam: [960, 540, 1.0] }; }
  // 벽
  g += `<rect x="900" y="380" width="260" height="520" fill="#B86A44" stroke="#141414" stroke-width="7"/>` + Array.from({ length: 9 }, (_, r) => `<path d="M900 ${438 + r * 58} H1160" stroke="#8A4A2E" stroke-width="4"/>` + `<path d="M${r % 2 ? 990 : 1060} ${380 + r * 58} V${438 + r * 58}" stroke="#8A4A2E" stroke-width="4"/>`).join('');
  const f1t = emAt('d7', '넘어지', 0.3), f2t = emAt('d7', '안', 0.5), top = emAt('d7', '넘었', 0.75) - 0.6;
  // 오르기 위치: 0(바닥) ~ 1(벽 위). 두 번 미끄러짐
  const climb = tt => { if (tt < f1t) return clamp((tt - d7.t0) / (f1t - d7.t0), 0, 1) * 0.6; if (tt < f1t + 0.4) return 0.6 * (1 - (tt - f1t) / 0.4);
    if (tt < f2t) return clamp((tt - f1t - 0.4) / (f2t - f1t - 0.4), 0, 1) * 0.75; if (tt < f2t + 0.4) return 0.75 * (1 - (tt - f2t) / 0.4); return clamp((tt - f2t - 0.4) / (top - f2t - 0.4), 0, 1); };
  const c = climb(t), onTop = t > top, x = onTop ? 1030 : 860, y = onTop ? 380 : lerp(900, 520, c);
  const pose = onTop ? A2.pose({ hL: [120, 200], hR: [280, 200], reach: { L: 1.4, R: 1.4 } }) : A2.pose({ hL: [300, lerp(240, 180, Math.abs(Math.sin(t * 6)))], hR: [300, lerp(180, 240, Math.abs(Math.sin(t * 6)))], reach: { L: 1.3, R: 1.3 } });
  g += emOf(t, x, y, 0.8, emZ, { seed: 11, pose, sweat: !onTop, look: onTop ? [0, -0.3] : [0.8, -0.6], turn: onTop ? 0 : 0.5, ex: emEx(onTop ? 'z뿌듯' : (c < 0.05 && t > f1t ? '지침' : '결심')) });
  if (onTop) g += `<circle cx="1030" cy="200" r="${f1(160 + 20 * Math.sin(t * 4))}" fill="url(#emWarm)" opacity=".7"/>` + Array.from({ length: 8 }, (_, i) => gfTwinkle(t, 880 + i * 40, 160 + stR(i, 3) * 120, 14, i, '#FFE14A')).join('');
  return { g, cam: [1000, onTop ? 520 : 600, 1.1] }; };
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
EM.emempty = (t, lt, a) => { const s0 = emS0('emempty'), u = t - s0, d14 = emLine('d14'), shud = d14 && t > d14.t0 + 0.4;
  let g = emPartyRoom(t, { dim: 1, deflate: emE(u, 0, 6), noFlame: u > 1.5 });
  g += emOf(t, 960 + (shud ? Math.sin(t * 60) * 2 : 0), 1000, 0.82, emZ, { seed: 12, headFx: emHat('#7A5A6E'), ex: emEx(shud ? 'z소름' : '걱정'), look: [Math.sin(t * 0.8) * 0.6, 0.1] });
  return { g, cam: [960, 640, 1.2 + 0.15 * clamp(u / 8, 0, 1)] }; };
// 진짜 사랑받을 만한 사람: 지친 동료에게 따뜻한 컵을 건네고, 진짜 웃음
EM.emreal = (t, lt, a) => { const s0 = emS0('emreal'), u = t - s0, give = emE(u, 1.2, 2.2), smile = u > 2.4;
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#FCEBD2"/><rect x="-400" y="900" width="2720" height="500" fill="#E2C49E"/><rect x="200" y="160" width="520" height="380" fill="#BFE6FF" stroke="#8A6A4A" stroke-width="12"/><circle cx="600" cy="260" r="60" fill="#FFE08A"/>`;
  g += `<circle cx="960" cy="480" r="${f1(400 + 60 * give)}" fill="url(#emWarm)" opacity="${f1(0.5 * give)}"/>`;
  const cup = { svg: `<g><path d="M-18 -30 L18 -30 L14 14 L-14 14 Z" fill="#fff" stroke="#141414" stroke-width="4"/><path d="M18 -20 q14 0 12 14 q-2 10 -12 8" fill="none" stroke="#141414" stroke-width="4"/>${[0, 1].map(i => { const k = (t * 0.6 + i * 0.5) % 1; return `<path d="M${-6 + i * 10} ${f1(-38 - k * 40)} q6 -10 0 -20" fill="none" stroke="#C9A88A" stroke-width="4" opacity="${f1(1 - k)}"/>`; }).join('')}</g>`, rot: 0 };
  g += emOf(t, lerp(760, 820, give), 900, 0.86, emZ, { seed: 13, pose: A2.pose({ hL: P['서기'].hL, hR: [lerp(214, 320, give), lerp(330, 300, give)] }), look: [0.8, 0], turn: 0.4, ex: emEx('z빵긋'), holdR: give < 0.95 ? cup : null });
  g += emOf(t, 1220, 900, 0.88, emTaeho, { seed: 14, pose: give > 0.95 ? A2.pose({ hL: [130, 300], hR: P['서기'].hR }) : P['서기'], look: [-0.8, 0], turn: -0.4, ex: emEx(smile ? 'z빵긋' : '지침'), holdL: give > 0.95 ? cup : null });
  if (smile) { const k = emE(u, 2.4, 3.2); g += `<g transform="translate(1020 ${f1(420 - 60 * k)}) scale(${f1(k)})">${EM_ICON.heart}</g>`; }
  return { g, cam: [990, 600, 1.15] }; };
// 누군가 짜놓은 좁은 울타리(무대 세트 같은 그림 벽)
EM.emfence = (t, lt, a) => { const s0 = emS0('emfence'), u = t - s0, kF = emE(u, 0.4, 1.4);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#1B2236"/>`;
  g += `<rect x="560" y="260" width="800" height="560" fill="#BFE6FF" stroke="#8A8A8A" stroke-width="6"/><circle cx="1180" cy="360" r="60" fill="#FFE08A"/><path d="M560 640 Q760 560 960 640 Q1160 720 1360 620 L1360 820 L560 820 Z" fill="#9AD07A"/>` +
    `<path d="M560 260 L540 830 M1360 260 L1380 830" stroke="#5A5A5A" stroke-width="10"/><rect x="560" y="820" width="800" height="20" fill="#5A4A3A"/>`;   // 그림 판(뒤에 받침대)
  g += `<rect x="-400" y="840" width="2720" height="600" fill="#2A3048"/>`;
  for (let i = 0; i < 16; i++) { const x = 620 + i * 46, h = 120 * kF; g += `<rect x="${x}" y="${f1(940 - h)}" width="24" height="${f1(h)}" fill="#F4F1EA" stroke="#141414" stroke-width="4"/><path d="M${x} ${f1(940 - h)} l12 -18 l12 18" fill="#F4F1EA" stroke="#141414" stroke-width="4"/>`; }
  g += `<rect x="610" y="${f1(940 - 80 * kF)}" width="740" height="14" fill="#F4F1EA" stroke="#141414" stroke-width="3"/>`;
  g += emOf(t, 960, 960, 0.78, emZ, { seed: 15, ex: emEx('z멍'), look: [Math.sin(t) * 0.5, 0] });
  for (let i = 0; i < 16; i++) { const x = 620 + i * 46, h = 120 * kF; g += `<rect x="${x}" y="${f1(1000 - h * 0.6)}" width="24" height="${f1(h * 0.6)}" fill="#E4E0D6" stroke="#141414" stroke-width="4" opacity=".9"/>`; }
  return { g, cam: [960, 600, 1.05 + 0.08 * clamp(u / 6, 0, 1)] }; };
// 그림 벽이 데이터 조각과 머릿속 상상(구름)으로 갈라진다
EM.emdata = (t, lt, a) => { const s0 = emS0('emdata'), u = t - s0, kD = emE(t, emAt('d17', '데이터', 0.55) - 0.3, emAt('d17', '데이터', 0.55) + 0.4), kI = emE(t, emAt('d17', '상상력', 0.75) - 0.3, emAt('d17', '상상력', 0.75) + 0.4);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#141A2C"/>`;
  for (let r = 0; r < 8; r++) for (let c = 0; c < 12; c++) { const x = 560 + c * 66, y = 260 + r * 70, k = clamp(kD * 2 - (c + r) * 0.06, 0, 1);
    g += `<rect x="${x}" y="${y}" width="60" height="62" rx="6" fill="${k > 0.5 ? ['#3CC8F0', '#2B6FB0', '#7FD8FF'][(r + c) % 3] : '#BFE6FF'}" opacity="${f1(0.4 + 0.6 * (k > 0.5 ? (0.5 + 0.5 * Math.sin(t * 4 + r + c)) : 1))}"/>`; }
  if (kD > 0.5) g += `<text x="960" y="230" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="44" fill="#7FD8FF" opacity="${f1(kD)}">미리 입력된 데이터</text>`;
  g += `<rect x="-400" y="840" width="2720" height="600" fill="#20263A"/>`;
  g += emOf(t, 1420, 940, 0.8, emZ, { seed: 15, ex: emEx('z의심'), look: [-0.8, -0.4], turn: -0.4 });
  if (kI > 0) g += `<g opacity="${f1(kI)}" transform="translate(1400 300)"><circle cx="-60" cy="120" r="14" fill="#fff"/><ellipse cx="0" cy="0" rx="190" ry="110" fill="#fff" stroke="#141414" stroke-width="5"/><g transform="scale(0.8)">${EM_ICON.trophy}</g><g transform="translate(-100 -10) scale(0.6)">${EM_ICON.heart}</g><g transform="translate(100 -10) scale(0.6)">${EM_ICON.star}</g></g>` +
    `<path d="M1220 360 Q1100 360 960 ${f1(420 + Math.sin(t * 3) * 10)}" fill="none" stroke="#FFD84A" stroke-width="8" stroke-dasharray="16 12" stroke-dashoffset="${f1(-t * 60)}" opacity="${f1(kI)}"/>`;
  return { g, cam: [1000, 560, 1.0] }; };
// 똑같은 사각형 피드 벽으로 막힌 좁은 유리방
function emGlassRoom(t, crack = 0) { let g = '';
  for (let r = 0; r < 9; r++) for (let c = 0; c < 4; c++) { const yy = ((r * 130 - t * 60) % 1170 + 1170) % 1170 - 200; for (const x0 of [470, 1190]) { const x = x0 + c * 66;
      g += `<rect x="${x}" y="${f1(yy)}" width="60" height="120" rx="8" fill="${['#FF8A65', '#7E57C2', '#42A5F5'][(r + c) % 3]}" opacity=".85"/><circle cx="${x + 30}" cy="${f1(yy + 50)}" r="14" fill="#fff" opacity=".7"/>`; } }
  g += `<rect x="740" y="160" width="440" height="760" fill="#8FD8FF" fill-opacity=".1" stroke="#BFF3FF" stroke-width="8"/><path d="M780 200 L840 200 M780 200 L780 320" stroke="#fff" stroke-width="8" opacity=".5"/>`;
  if (crack > 0) g += `<g stroke="#fff" stroke-width="5" fill="none" opacity="${f1(crack)}">${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4 + 0.3, r1 = 260 * crack; return `<path d="M960 500 L${f1(960 + Math.cos(a) * r1 * 0.5)} ${f1(500 + Math.sin(a) * r1 * 0.5 + 10)} L${f1(960 + Math.cos(a) * r1)} ${f1(500 + Math.sin(a) * r1)}"/>`; }).join('')}</g>`;
  return g; }
EM.emglassroom = (t, lt, a) => { const s0 = emS0('emglassroom'), u = t - s0;
  const l19 = emLine('d19'), crack = l19 ? emE(t, l19.t1 - 0.7, l19.t1 + 0.1) : 0;
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#0E1222"/>` + emGlassRoom(t, crack) + `<rect x="-400" y="920" width="2720" height="500" fill="#161C30"/>`;
  const press = Math.sin(u * 1.5) > 0.3;
  g += emOf(t, 960, 900, 0.82, emZ, { seed: 16, night: true, ex: emEx(u > 4 ? '걱정' : 'z멍'), look: [Math.sin(t * 1.2) * 0.9, 0], turn: Math.sin(t * 1.2) * 0.3,
    pose: press ? A2.pose({ hL: [60, 260], hR: [340, 260], reach: { L: 1.5, R: 1.5 } }) : P['서기'] });
  return { g, cam: [960, 540, 1.15 - 0.05 * clamp(u / 8, 0, 1)] }; };
// 유리가 깨지며 광활한 밤하늘과 바다
EM.emsea = (t, lt, a) => { const s0 = emS0('emsea'), u = t - s0, kB = clamp(u / 0.5, 0, 1), open = emE(u, 0.4, 2.2), d21 = emLine('d21');
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#0A1430"/><rect x="-400" y="-300" width="2720" height="1100" fill="#13234E"/>`;
  g += Array.from({ length: 120 }, (_, i) => `<circle cx="${f1(stR(i, 1) * 2400 - 240)}" cy="${f1(stR(i, 2) * 700 - 100)}" r="${f1(1 + stR(i, 3) * 2.6)}" fill="#fff" opacity="${f1((0.4 + 0.6 * Math.abs(Math.sin(t * (0.5 + stR(i, 4)) + i))) * open)}"/>`).join('');
  g += `<circle cx="1420" cy="230" r="70" fill="#FFF4D0" opacity="${f1(open)}"/><circle cx="1420" cy="230" r="200" fill="url(#emWarm)" opacity="${f1(0.4 * open)}"/>`;
  g += `<rect x="-400" y="640" width="2720" height="800" fill="#0C2A4E"/>` + Array.from({ length: 14 }, (_, i) => `<path d="M${-300 + (i % 7) * 360 + Math.sin(t + i) * 30} ${680 + Math.floor(i / 7) * 90 + i * 8} h${120 + i * 6}" stroke="#4A7AB0" stroke-width="4" opacity=".5"/>`).join('') +
    `<path d="M1380 660 L1460 660 L1440 900 L1400 900 Z" fill="#FFF4D0" opacity="${f1(0.25 * open)}"/>`;
  g += `<path d="M560 960 Q760 880 960 900 Q1160 880 1360 960 L1360 1100 L560 1100 Z" fill="#2A2A3A"/>`;   // 바위
  if (d21) { const tS = emAt('d21', '행운', 0.55) - 0.3, k = clamp((t - tS) / 1.0, 0, 1); if (k > 0 && k < 1) g += `<path d="M${f1(300 + 900 * k)} ${f1(80 + 200 * k)} l-160 -40" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="${f1(1 - k)}"/>`;
    const kP = emE(t, emAt('d21', '인연', 0.4) - 0.3, emAt('d21', '인연', 0.4) + 0.6); if (kP > 0) g += `<g opacity="${f1(kP)}">` + emOf(t, 1560, 960, 0.5, emTaeho, { seed: 17, pose: A2.pose({ hL: [120, 160], hR: P['서기'].hR, reach: { L: 1.4 } }), ex: emEx('z빵긋') }) + `</g>`; }
  g += emOf(t, 960, 920, 0.78, emZ, { seed: 16, ex: emEx(open > 0.5 ? 'z반짝' : '놀람'), look: [0.3, -0.5] });
  // 깨지는 유리 조각
  if (u < 1.4) g += `<g opacity="${f1(1 - clamp((u - 0.6) / 0.8, 0, 1))}">${Array.from({ length: 26 }, (_, i) => { const a = stR(i, 5) * Math.PI * 2, d = 40 + u * 900 * (0.4 + stR(i, 6)), x = 960 + Math.cos(a) * d, y = 500 + Math.sin(a) * d + u * u * 300;
    return `<path d="M${f1(x)} ${f1(y)} l${f1(20 + stR(i, 7) * 30)} ${f1(-10 - stR(i, 8) * 20)} l${f1(-10)} ${f1(30)} Z" fill="#BFF3FF" fill-opacity=".6" stroke="#fff" stroke-width="2" transform="rotate(${f1(u * 400 * stR(i, 9))} ${f1(x)} ${f1(y)})"/>`; }).join('')}</g>`;
  if (u < 0.15) g += `<rect x="-400" y="-300" width="2720" height="1680" fill="#fff" opacity="${f1(1 - u / 0.15)}"/>`;
  return { g, cam: [960, 560, lerp(1.3, 1.0, open)] }; };
