/* 배 두 척 편 — 전개 1(대본 15~23줄): 죄수의 딜레마 · 판을 짠 자 · 주차장 · 머릿속의 작은 그림자
   지킬 것: 영화 속 인물(조커)은 그리지 않는다 → 판을 짠 자 = 얼굴 없는 그림자(우리 그림). 화면 글자에도 그 이름을 붙이지 않는다(말 · 자막에만).
   살아 있는 사람(감독)은 그리지 않는다 → 이름표 + 빈 감독 의자 · 확성기 · 슬레이트. */
const FE_SH = '#05060C', FE_RIM = '#3A4670';

/* ---------- 화면 밖 표시: 왼쪽 위 '내 안의 작은 그림자' 게이지 ---------- */
const feImpIcon = (x, y, s, t, o = {}) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M-24 34 Q-28 -2 0 -4 Q28 -2 24 34 Z" fill="${FE_SH}" stroke="${o.rim || FE_RIM}" stroke-width="3"/><circle cx="0" cy="-22" r="22" fill="${FE_SH}" stroke="${o.rim || FE_RIM}" stroke-width="3"/><ellipse cx="-8" cy="-24" rx="5" ry="${f1(o.blink ? 1 : 3.4)}" fill="#F4F1EA"/><ellipse cx="8" cy="-24" rx="5" ry="${f1(o.blink ? 1 : 3.4)}" fill="#F4F1EA"/></g>`;
function feInner(t, v, o = {}) { const k = o.k == null ? 1 : o.k; if (k <= 0.01) return ''; const W = 570, bw = 250, pop = o.pop && t >= o.pop ? 1 + 0.22 * Math.exp(-(t - o.pop) * 7) : 1;
  return `<g opacity="${f1(k)}" transform="translate(40 ${f1(34 - 50 * (1 - k))})"><rect width="${W}" height="104" rx="18" fill="#0A0D18" fill-opacity=".88" stroke="#7A5AC8" stroke-width="4"/>` + feImpIcon(50, 62, 0.95, t, { rim: '#7A5AC8', blink: (t * 0.6) % 1 > 0.94 }) +
    feT(94, 42, '내 안의 작은 그림자', 28, '#D9CCFF', { a: 'start', w: 800 }) + feT(94, 82, '각성 중', 24, '#9A8AC8', { a: 'start', w: 800 }) +
    `<rect x="186" y="62" width="${bw}" height="24" rx="12" fill="#1E1638" stroke="#4A3A8A" stroke-width="3"/><rect x="189" y="65" width="${f1(Math.max(0, (bw - 6) * clamp(v, 0, 1)))}" height="18" rx="9" fill="#A07AFF"/>` +
    `<g transform="translate(${W - 20} 88) scale(${f1(pop * 100) / 100})">${feT(0, 0, Math.round(v * 100) + '%', 40, '#fff', { a: 'end' })}</g></g>`; }

/* ---------- 게임 창(RPG 알림) ---------- */
const feRpg = (x, y, w, h, k, inner, o = {}) => k <= 0.01 ? '' : `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(easeOutBack(clamp(k, 0, 1)) * 1000) / 1000})"><rect x="${-w / 2 + 8}" y="${-h / 2 + 10}" width="${w}" height="${h}" rx="16" fill="#000" opacity=".4"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="16" fill="${o.bg || '#0B1030'}" stroke="#fff" stroke-width="7"/><rect x="${-w / 2 + 12}" y="${-h / 2 + 12}" width="${w - 24}" height="${h - 24}" rx="9" fill="none" stroke="#fff" stroke-width="2.5" opacity=".55"/>${inner}</g>`;
// 경고 띠(검정 · 노랑 빗금) + 큰 글자
function feBanner(t, t0, y, tag, txt, o = {}) { const k = gfIn(t, t0); if (k <= 0.01) return ''; const h = o.h || 250, sh = t - t0 < 0.4 ? Math.sin((t - t0) * 60) * 10 * (1 - (t - t0) / 0.4) : 0, sx = clamp((t - t0) / 0.16, 0, 1);
  return `<g transform="translate(${f1(sh)} ${y})"><g transform="scale(1 ${f1(clamp(k, 0, 1.08))})"><rect x="${f1(960 - 1360 * sx)}" y="${-h / 2}" width="${f1(2720 * sx)}" height="${h}" fill="#0A0D18" fill-opacity=".96"/><rect x="${f1(960 - 1360 * sx)}" y="${-h / 2}" width="${f1(2720 * sx)}" height="26" fill="url(#feHaz)"/><rect x="${f1(960 - 1360 * sx)}" y="${h / 2 - 26}" width="${f1(2720 * sx)}" height="26" fill="url(#feHaz)"/></g>` +
    (sx >= 1 ? `<g transform="translate(${o.tx || 480} ${-h / 2 - 4}) rotate(-3) scale(${f1(gfIn(t, t0 + 0.12))})"><rect x="-96" y="-40" width="192" height="80" rx="14" fill="#E5484D" ${emK(6)}/>${feT(0, 16, tag, 46, '#fff')}</g><g transform="translate(960 ${o.ty || 46}) scale(${f1(gfIn(t, t0 + 0.05))})">${feT(0, 0, txt, o.fs || 150, o.col || '#FFD84A', { st: '#000', sw: 14 })}</g>` : '') + `</g>`; }

/* ---------- 판을 짠 자(우리 그림): 얼굴 없는 그림자 · 흰 눈 둘 · 둥근 손 · 인형 조종대 ---------- */
function fePup(x, y, s, t, o = {}) { const ek = clamp(o.eye == null ? 1 : o.eye, 0, 1.6), nar = clamp(o.narrow || 0, 0, 1), br = Math.sin(t * 1.3) * 5;
  const hp = clamp(o.happy || 0, 0, 1);      // happy = 눈이 웃는 모양(초승달)으로
  const eye = sx => `<ellipse cx="${sx * 48}" cy="-268" rx="50" ry="24" fill="#F4F1EA" opacity="${f1(0.09 * ek)}"/>` + (hp > 0.5 ? `<path d="M${sx * 48 - 27} -260 Q${sx * 48} ${f1(-260 - 30 * hp)} ${sx * 48 + 27} -260" fill="none" stroke="#F4F1EA" stroke-width="10" stroke-linecap="round" opacity="${f1(clamp(0.85 * ek, 0, 1))}"/>` : `<ellipse cx="${sx * 48}" cy="-268" rx="26" ry="${f1(10 - 6 * nar)}" fill="#F4F1EA" opacity="${f1(clamp(0.8 * ek, 0, 1))}" transform="rotate(${sx * -9} ${sx * 48} -268)"/>`);
  return `<g transform="translate(${f1(x)} ${f1(y + br)}) scale(${s})"><path d="M-560 300 Q-540 -50 -262 -108 Q-160 -128 -134 -196 Q-158 -420 0 -420 Q158 -420 134 -196 Q160 -128 262 -108 Q540 -50 560 300 Z" fill="${FE_SH}" stroke="${FE_RIM}" stroke-width="5" stroke-linejoin="round"/>${eye(-1)}${eye(1)}</g>`; }
// 조종대를 쥔 손(원점 = 손). 줄은 장면에서 따로 긋는다
const feHandBar = (x, y, s, rot = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${s})"><rect x="-110" y="18" width="220" height="22" rx="8" fill="#8A5A34" ${emK(5)}/><rect x="-11" y="-30" width="22" height="130" rx="8" fill="#A06A3E" ${emK(5)}/><circle r="56" fill="${FE_SH}" stroke="${FE_RIM}" stroke-width="5"/><path d="M-26 22 Q0 40 26 22" fill="none" stroke="#1C2238" stroke-width="6" stroke-linecap="round"/></g>`;
const feStr = (x0, y0, x1, y1, sag = 0) => `<path d="M${f1(x0)} ${f1(y0)} Q${f1((x0 + x1) / 2 + sag)} ${f1((y0 + y1) / 2)} ${f1(x1)} ${f1(y1)}" fill="none" stroke="#C9CED8" stroke-width="3" opacity=".7"/>`;
// 작은 그림자(머리에 붙일 때는 headFx로 넘긴다). k = 말하는 세기
const feImp = (x, y, s, t, o = {}) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(o.rot || 0)}) scale(${o.flip ? -s : s} ${s})"><path d="M-30 46 Q-36 -2 0 -6 Q36 -2 30 46 Z" fill="${FE_SH}" stroke="${FE_RIM}" stroke-width="4" stroke-linejoin="round"/><path d="M-24 10 Q-52 ${f1(4 - 16 * (o.arm || 0))} -58 ${f1(-14 - 22 * (o.arm || 0))}" fill="none" stroke="${FE_SH}" stroke-width="12" stroke-linecap="round"/><path d="M-24 10 Q-52 ${f1(4 - 16 * (o.arm || 0))} -58 ${f1(-14 - 22 * (o.arm || 0))}" fill="none" stroke="${FE_RIM}" stroke-width="3" stroke-linecap="round" opacity=".5"/>` +
  `<circle cx="0" cy="-30" r="28" fill="${FE_SH}" stroke="${FE_RIM}" stroke-width="4"/><ellipse cx="-13" cy="-32" rx="7" ry="${f1((t * 0.5 + 0.3) % 1 > 0.95 ? 1 : 4.5)}" fill="#F4F1EA"/><ellipse cx="7" cy="-32" rx="7" ry="${f1((t * 0.5 + 0.3) % 1 > 0.95 ? 1 : 4.5)}" fill="#F4F1EA"/></g>`;

/* ================= 장면 ================= */
// p1 · p2 — 감독(이름표 + 빈 의자) → 설계도 → [기믹: 죄수의 딜레마] → 두 집단 · 연락 불가 · 선택지 둘
const feBoatLine = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-128 0 L-140 -34 H140 L116 0 Z M-100 -34 V-74 H86 V-34 M-58 -74 V-106 H30 V-74 M-30 -106 V-134 H-4 V-106" fill="none" stroke="#DCEBFF" stroke-width="${f1(5 / s)}" stroke-linejoin="round" stroke-linecap="round"/>`;
const feChair = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-118 0 L96 -236 M118 0 L-96 -236" stroke="#141414" stroke-width="26" stroke-linecap="round"/><path d="M-118 0 L96 -236 M118 0 L-96 -236" stroke="#B07A4E" stroke-width="15" stroke-linecap="round"/><path d="M-110 -238 V-470 M110 -238 V-470" stroke="#141414" stroke-width="24" stroke-linecap="round"/><path d="M-110 -238 V-470 M110 -238 V-470" stroke="#B07A4E" stroke-width="13" stroke-linecap="round"/>` +
  `<rect x="-128" y="-250" width="256" height="30" rx="10" fill="#1E2A4A" ${emK(6)}/><rect x="-124" y="-452" width="248" height="112" rx="10" fill="#1E2A4A" ${emK(6)}/>${feT(0, -374, '감독', 62, '#F4F1EA')}<rect x="-150" y="-286" width="60" height="18" rx="8" fill="#B07A4E" ${emK(5)}/><rect x="90" y="-286" width="60" height="18" rx="8" fill="#B07A4E" ${emK(5)}/></g>`;
const feMega = (x, y, s, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-60 -22 L70 -62 Q86 0 70 62 L-60 22 Z" fill="#E5484D" ${emK(6)}/><rect x="-84" y="-24" width="30" height="48" rx="8" fill="#F4F1EA" ${emK(6)}/><ellipse cx="70" cy="0" rx="16" ry="62" fill="#8E1F26" ${emK(5)}/><path d="M-36 22 V54 H-10 V22" fill="#2A2F3E" ${emK(5)}/></g>`;
const feSlate = (x, y, s, rot, open = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-110" y="-60" width="220" height="150" rx="10" fill="#1A1D28" ${emK(6)}/><path d="M-94 -14 H94 M-94 26 H94 M-20 -14 V66" stroke="#8A93A6" stroke-width="4"/><g transform="translate(-110 -60) rotate(${f1(-22 * open)})"><rect x="0" y="-36" width="220" height="36" rx="6" fill="#F4F1EA" ${emK(6)}/>${[0, 1, 2, 3].map(i => `<path d="M${20 + i * 54} -36 l26 0 l-20 36 l-26 0 Z" fill="#1A1D28"/>`).join('')}</g></g>`;
const feSpeechX = (x, y, s, k) => k <= 0.01 ? '' : `<g transform="translate(${x} ${y}) scale(${f1(easeOutBack(clamp(k, 0, 1)) * s * 100) / 100})"><path d="M-62 -44 H62 Q78 -44 78 -28 V20 Q78 36 62 36 H-10 L-38 64 L-34 36 H-62 Q-78 36 -78 20 V-28 Q-78 -44 -62 -44 Z" fill="#F4F1EA" ${emK(6)}/><circle cx="-34" cy="-4" r="8" fill="#141414"/><circle cx="0" cy="-4" r="8" fill="#141414"/><circle cx="34" cy="-4" r="8" fill="#141414"/><path d="M-70 -62 L70 62 M70 -62 L-70 62" stroke="#141414" stroke-width="26" stroke-linecap="round"/><path d="M-70 -62 L70 62 M70 -62 L-70 62" stroke="#E5484D" stroke-width="15" stroke-linecap="round"/></g>`;
EM.fenolan = (t, lt, a) => { const s0 = emS0('fenolan'), p1 = emL1('p1'), p2 = emL1('p2'), in2 = t >= p2.t0 - 0.15;
  if (!in2) { const tNm = emAt('p1', '크리스', 0.05), tDs = emAt('p1', '설계', 0.37), tGm = emAt('p1', '게임', 0.56), tPd = emAt('p1', '죄수', 0.8), kB = emE(t, tDs - 0.2, tDs + 0.5);
    let g = emStage(t, { bg: '#141A30' });
    g += shadow(430, 902, 170, 0.35) + feChair(430, 900, 0.92) + feMega(432, 648, 0.9, -8) + feSlate(690, 812, 0.9, 8, 0.5 + 0.5 * Math.sin(clamp((t - s0 - 0.2) / 0.4, 0, 1) * Math.PI));
    // 이름표(글자만: 살아 있는 사람은 그리지 않는다)
    const kN = gfIn(t, tNm - 0.05);
    if (kN > 0.01) g += `<g transform="translate(120 ${f1(206 + 30 * (1 - clamp(kN, 0, 1)))})" opacity="${f1(clamp(kN, 0, 1))}"><rect width="640" height="156" rx="18" fill="#0A0D18" stroke="#F4F1EA" stroke-width="5"/><rect width="16" height="156" rx="6" fill="#FFD84A"/>${feT(44, 54, '감독', 36, '#BDC6D8', { a: 'start', w: 800 })}${feT(42, 128, '크리스토퍼 놀란', 72, '#F4F1EA', { a: 'start' })}</g>`;
    // 설계도(우리 그림: 배 두 척 · 엇갈린 화살표 · 시계)
    if (kB > 0.01) { const w = 840 * kB; g += `<g transform="translate(1290 470) rotate(2)"><rect x="-436" y="-292" width="32" height="584" rx="14" fill="#DCEBFF" ${emK(6)}/><g><clipPath id="feBpC"><rect x="-420" y="-280" width="${f1(w)}" height="560"/></clipPath><g clip-path="url(#feBpC)"><rect x="-420" y="-280" width="840" height="560" fill="#1F4FA8" ${emK(6)}/><rect x="-420" y="-280" width="840" height="560" fill="url(#feGrid)"/>` +
        feT(-390, -224, '장면 설계도', 40, '#DCEBFF', { a: 'start', w: 800 }) + feBoatLine(-210, 170, 1.0) + feBoatLine(210, 170, 1.0) + `<path d="M-400 176 H400" stroke="#DCEBFF" stroke-width="4" stroke-dasharray="10 12"/>` +
        `<path d="M-150 -70 L150 20 M150 -70 L-150 20" stroke="#FFB3A8" stroke-width="6" stroke-dasharray="16 12" stroke-linecap="round"/><rect x="-246" y="-126" width="72" height="92" rx="12" fill="none" stroke="#DCEBFF" stroke-width="5"/><circle cx="-210" cy="-68" r="18" fill="#FF5A4A"/><rect x="174" y="-126" width="72" height="92" rx="12" fill="none" stroke="#DCEBFF" stroke-width="5"/><circle cx="210" cy="-68" r="18" fill="#FF5A4A"/>` +
        `<circle cx="0" cy="-170" r="46" fill="none" stroke="#DCEBFF" stroke-width="5"/><path d="M0 -170 V-204 M0 -170 L22 -158" stroke="#DCEBFF" stroke-width="5" stroke-linecap="round"/>` + `</g></g>` +
        `<rect x="${f1(-420 + w - 14)}" y="-292" width="32" height="584" rx="14" fill="#DCEBFF" ${emK(6)}/></g>`;
      g += roChip(1560, 196, '게임 이론', gfIn(t, tGm), { fs: 50, bg: '#FFD84A', col: '#16070A', rot: 5 }) + gfStarBurst(t, tGm, 1560, 196, { r0: 60, r1: 200, n: 8, d: 0.45 }); }
    const kd = emE(t, tPd - 0.2, tPd + 0.1);
    g += emFull('#000', 0.55 * kd);
    return { g, over: feBanner(t, tPd - 0.12, 520, '기믹', '죄수의 딜레마', { h: 270 }),
      cam: emShots(t, [[s0 - 1, 560, 540, 1.3], [tDs - 0.3, 1010, 500, 1.02, 'move', 0.8], [tPd - 0.2, 960, 540, 1.0]], 0.025) }; }
  // p2: 두 집단 · 연락 불가 · 극한 · 선택지
  const tCt = emAt('p2', '연락', 0.03), tGr = emAt('p2', '집단', 0.14), tEx = emAt('p2', '극한', 0.19), tBe = emAt('p2', '배신', 0.47), tAl = emAt('p2', '혼자', 0.55), tOr = emAt('p2', '아니면', 0.63), tTr = emAt('p2', '믿고', 0.7), tTe = emAt('p2', '테스트', 0.86);
  const ex = emE(t, tEx - 0.1, tEx + 0.9), sq = 60 * ex, shk = ex > 0.05 ? Math.sin(t * 50) * 2.5 * ex : 0;
  let g = emFull('#0B1022') + `<rect x="-400" y="-300" width="2720" height="1680" fill="url(#feGrid)" opacity=".3"/>`;
  const room = (x0, x1, col, lab, minis, hot) => `<rect x="${f1(x0)}" y="${f1(236 + sq * 0.5)}" width="${f1(x1 - x0)}" height="${f1(394 - sq * 0.5)}" rx="20" fill="${gfMix('#16203A', '#3A1016', hot)}" stroke="${gfMix(col, '#FF4A3D', hot)}" stroke-width="7"/>` + roChip((x0 + x1) / 2, 236 + sq * 0.5, lab, gfIn(t, tGr - 0.1), { fs: 34, bg: col, col: '#fff' }) + minis;
  const lx0 = 300 + sq, lx1 = 880 - sq * 0.3, rx0 = 1040 + sq * 0.3, rx1 = 1620 - sq;
  g += room(lx0, lx1, '#3E7BD6', 'A 집단', [0, 1, 2].map(i => feCiv(lerp(lx0 + 110, lx1 - 110, i / 2) + shk * (i - 1), 560, 1.05, i, { face: ex > 0.4 ? 'sad' : undefined })).join(''), ex);
  g += room(rx0, rx1, '#4A5262', 'B 집단', [0, 1, 2].map(i => feCon(lerp(rx0 + 110, rx1 - 110, i / 2) - shk * (i - 1), 560, 1.05)).join(''), ex);
  // 가운데 벽 + 연락 불가
  g += `<rect x="924" y="196" width="72" height="470" rx="10" fill="#5A6278" ${emK(7)}/>` + Array.from({ length: 7 }, (_, i) => `<path d="M924 ${250 + i * 60} H996 M${i % 2 ? 948 : 972} ${250 + i * 60} v60" stroke="#141414" stroke-width="4" opacity=".6"/>`).join('');
  { const u = clamp((t - (tCt - 0.25)) / 0.5, 0, 1); if (u > 0 && u < 1) g += `<g transform="translate(${f1(lerp(700, 900, Math.sin(u * Math.PI)))} ${f1(380 - 60 * Math.sin(u * Math.PI))}) scale(0.5)" opacity="${f1(1 - u * 0.4)}"><path d="M-62 -44 H62 Q78 -44 78 -28 V20 Q78 36 62 36 H-10 L-38 64 L-34 36 H-62 Q-78 36 -78 20 V-28 Q-78 -44 -62 -44 Z" fill="#F4F1EA" ${emK(6)}/></g>`; }
  g += feSpeechX(960, 150, 0.8, gfIn(t, tCt + 0.1)) + roChip(960, 86, '연락 불가', gfIn(t, tCt + 0.25), { fs: 32, bg: '#E5484D', col: '#fff' });
  // 극한: 바깥에서 조여 오는 화살표 + 시한 표시
  if (ex > 0.02) g += [[250, 430, 0], [1670, 430, 180]].map(([x, y, r]) => `<g transform="translate(${f1(x + (r ? -1 : 1) * (sq - 60))} ${y}) rotate(${r})" opacity="${f1(ex)}"><path d="M-90 -26 H-10 V-56 L60 0 L-10 56 V26 H-90 Z" fill="#E5484D" ${emK(6)}/></g>`).join('') + roChip(960, 706, '극한 상황', gfIn(t, tEx + 0.15) * (1 - emE(t, tBe - 0.5, tBe - 0.2)), { fs: 40, bg: '#E5484D', col: '#fff' });
  // 선택지 둘(게임 창)
  const kc = gfIn(t, tBe - 0.25), cur = t < tOr ? 0 : 1, cb = 1 + 0.06 * Math.sin(t * 9);
  if (kc > 0.01) { const row = (y, lab, sub, col, on, k) => k <= 0.01 ? '' : `<g transform="translate(0 ${y}) scale(${f1(clamp(k, 0, 1.08))})"><rect x="-430" y="-44" width="860" height="88" rx="14" fill="${on ? col : '#16203A'}" fill-opacity="${on ? 0.95 : 0.9}" stroke="${on ? '#fff' : '#3A4670'}" stroke-width="${on ? 6 : 4}"/>` + (on ? `<path d="M-400 -18 L-372 0 L-400 18 Z" fill="#fff" transform="translate(${f1(Math.sin(t * 9) * 5)} 0)"/>` : '') + feT(-350, 16, lab, 46, '#fff', { a: 'start' }) + feT(404, 14, sub, 30, on ? '#fff' : '#8A93A6', { a: 'end', w: 800 }) + `</g>`;
    g += `<g transform="translate(960 800)">` + row(-52, '상대를 배신한다', '나 혼자 산다', '#B3261E', cur === 0, kc) + row(52, '믿고 버틴다', '같이 산다…?', '#2E6BD6', cur === 1, gfIn(t, tTr - 0.25)) + `</g>`; }
  // 시험 장치: 위 머리띠 + 깜박이는 등
  const kt = gfIn(t, tTe - 0.05);
  if (kt > 0.01) g += `<g transform="translate(1500 112) scale(${f1(clamp(kt, 0, 1.1))})"><rect x="-190" y="-44" width="380" height="88" rx="16" fill="#0A0D18" stroke="#FFD84A" stroke-width="5"/><circle cx="-146" cy="0" r="18" fill="${Math.sin(t * 10) > 0 ? '#FF4A3D' : '#5A1E1E'}" ${emK(4)}/>${feT(22, 15, '딜레마 시험 중', 38, '#FFD84A')}</g>`;
  return { g: g + emFull('url(#feDark)', 0.4), cam: emShots(t, [[p2.t0 - 0.15, 960, 440, 1.14], [tBe - 0.5, 960, 545, 1.0, 'move', 0.7]], 0.02) }; };

// p3 ~ p5 — 판을 짠 자(그림자)가 판 위로 솟는다 → 승리 확신 100% → 1,000% → 명제 카드 → 가면을 쓴 사람들 · 궁지 · 이를 드러냄
const feBoard = () => `<path d="M360 882 H1560 V936 Q1560 950 1546 950 H374 Q360 950 360 936 Z" fill="#5A3A22" ${emK(8)}/><path d="M470 690 H1450 L1560 882 H360 Z" fill="#14346E" ${emK(8)}/>` +
  [0.25, 0.5, 0.75].map(k => `<path d="M${f1(lerp(470, 360, k))} ${f1(lerp(690, 882, k))} H${f1(lerp(1450, 1560, k))}" stroke="#3A62B0" stroke-width="3" opacity=".7"/>`).join('') + Array.from({ length: 9 }, (_, i) => `<path d="M${f1(470 + (i + 1) * 98)} 690 L${f1(360 + (i + 1) * 120)} 882" stroke="#3A62B0" stroke-width="3" opacity=".7"/>`).join('');
// 가면을 쓴 작은 사람. mk = 가면이 떨어진 정도(0 = 쓰고 있음), teeth = 이를 드러낸 정도
function feMasked(x, y, s, i, t, o = {}) { const mk = clamp(o.mk || 0, 0, 1), th = clamp(o.teeth || 0, 0, 1), rot = o.rot || 0, col = ['#F2A03A', '#6FB6E8', '#E88AA8', '#8ACB9A'][i % 4];
  let g = emMini(x, y, s, { col, face: 'none', rot, arm: o.arm || 0 });
  let f = '';
  if (mk > 0.05) f += `<path d="M-15 -92 l12 6 M15 -92 l-12 6" stroke="#141414" stroke-width="5" stroke-linecap="round"/><circle cx="-9" cy="-80" r="3" fill="#141414"/><circle cx="9" cy="-80" r="3" fill="#141414"/>` +
    (th > 0.05 ? `<path d="M-16 -70 H16 V${f1(-70 + 14 * th)} H-16 Z" fill="#fff" stroke="#141414" stroke-width="3.5" stroke-linejoin="round"/><path d="M-16 ${f1(-70 + 7 * th)} l5.3 ${f1(-5 * th)} l5.3 ${f1(5 * th)} l5.4 ${f1(-5 * th)} l5.3 ${f1(5 * th)} l5.4 ${f1(-5 * th)} l5.3 ${f1(5 * th)}" fill="none" stroke="#141414" stroke-width="3"/>` : `<path d="M-9 -66 h18" stroke="#141414" stroke-width="5" stroke-linecap="round"/>`);
  g += `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s}) rotate(${rot})">${f}</g>`;
  // 가면(웃는 얼굴): 떨어지면 바닥에 눕는다
  const my = lerp(-80, 40, mk * mk), mr = 70 * mk, mx = (i % 2 ? 1 : -1) * 34 * mk, crack = o.crack || 0;
  g += `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><g transform="translate(${f1(mx)} ${f1(my)}) rotate(${f1(mr)})"><ellipse rx="29" ry="33" fill="#FFF8EA" stroke="#141414" stroke-width="4"/><path d="M-17 -6 q6 -9 12 0 M5 -6 q6 -9 12 0" fill="none" stroke="#141414" stroke-width="4" stroke-linecap="round"/><path d="M-13 9 q13 13 26 0" fill="none" stroke="#141414" stroke-width="4" stroke-linecap="round"/><ellipse cx="-19" cy="6" rx="6" ry="3.5" fill="#FF9BB0" opacity=".7"/><ellipse cx="19" cy="6" rx="6" ry="3.5" fill="#FF9BB0" opacity=".7"/>` +
    (crack > 0.05 ? `<path d="M2 -33 L-6 -14 L5 -4 L-4 12 L3 33" fill="none" stroke="#141414" stroke-width="3" stroke-linejoin="round" opacity="${f1(clamp(crack * 1.5, 0, 1))}"/>` : '') + `</g></g>`;
  return g; }
const feCloudFight = (x, y, s, t, k) => k <= 0.01 ? '' : `<g transform="translate(${x} ${y}) scale(${f1(easeOutBack(clamp(k, 0, 1)) * s * 100) / 100})">` + Array.from({ length: 11 }, (_, i) => { const an = i / 11 * 6.283, r = 150 + 30 * Math.sin(t * 13 + i * 2); return `<circle cx="${f1(Math.cos(an) * r * 1.25)}" cy="${f1(Math.sin(an) * r * 0.72)}" r="${f1(86 + 14 * Math.sin(t * 17 + i))}" fill="#E4E8F0" ${emK(6)}/>`; }).join('') + `<ellipse rx="230" ry="130" fill="#E4E8F0"/>` +
  Array.from({ length: 11 }, (_, i) => { const an = i / 11 * 6.283, r = 150 + 30 * Math.sin(t * 13 + i * 2); return `<circle cx="${f1(Math.cos(an) * r * 1.25)}" cy="${f1(Math.sin(an) * r * 0.72)}" r="${f1(78 + 14 * Math.sin(t * 17 + i))}" fill="#E4E8F0"/>`; }).join('') +
  [[-150, -60, 0], [120, -80, 1], [0, 30, 2], [170, 40, 3], [-90, 60, 4]].map(([px, py, i]) => { const on = Math.sin(t * 15 + i * 2.2) > 0; return on ? `<g transform="translate(${px} ${py}) rotate(${f1(t * 200 + i * 70)})">${gfStar4(26, '#FFD84A', 4)}</g>` : `<path d="M${px - 18} ${py - 18} L${px + 18} ${py + 18} M${px + 18} ${py - 18} L${px - 18} ${py + 18}" stroke="#E5484D" stroke-width="9" stroke-linecap="round"/>`; }).join('') + `</g>`;
EM.feboss = (t, lt, a) => { const s0 = emS0('feboss'), p3 = emL1('p3'), p4 = emL1('p4'), p5 = emL1('p5'), in5 = t >= p5.t0 - 0.15, in4 = !in5 && t >= p4.t0 - 0.15;
  if (!in5) { const t100 = emAt('p3', '100', 0.2), t1k = emAt('p3', '1000', 0.44), tSure = emAt('p3', '확신', 0.85), rise = emE(t, s0 + 0.05, s0 + 0.75), tHit = s0 + 0.7, shk = t > tHit && t < tHit + 0.45 ? Math.sin((t - tHit) * 70) * 12 * (1 - (t - tHit) / 0.45) : 0;
    const tPv = emAt('p4', '증명', 0.33), tPr = emAt('p4', '명', 0.58), tOne = emAt('p4', '하나', 0.78), py = 600 + 520 * (1 - easeInOut(rise));
    let g = emFull('#070912') + `<ellipse cx="960" cy="560" rx="1300" ry="760" fill="url(#feRedG)" opacity="${f1(0.10 + 0.08 * rise)}"/>`;
    g += `<clipPath id="feBossC"><rect x="-400" y="-300" width="2720" height="1184"/></clipPath><g clip-path="url(#feBossC)">` + fePup(960, py, 1.0, t, { eye: rise * (0.8 + 0.3 * Math.sin(t * 2.2)), narrow: emE(t, tSure - 0.2, tSure + 0.3) * 0.7 }) + `</g>`;      // 판 아래로는 보이지 않게 자른다
    const hk = clamp(gfIn(t, tHit - 0.2), 0, 1.1), hy = 520 + Math.sin(t * 1.3) * 5, hlx = 690 + Math.sin(t * 1.1) * 8, hrx = 1230 + Math.sin(t * 1.1 + 2) * 8, bx1 = 770, bx2 = 1150, bty = 716;
    g += feBoard() + feFerry(bx1, 806, 0.3, 0, { heads: false }) + feFerry(bx2, 806, 0.3, 0, { flip: true, bars: true, wall: '#7E8698', stripe: '#8A93A6', fun: '#4A5262' });
    if (hk > 0.6) g += feStr(hlx - 100, hy + 30, bx1 - 70, bty + 20, -10) + feStr(hlx + 100, hy + 30, bx1 + 60, bty, 10) + feStr(hrx - 100, hy + 30, bx2 - 60, bty, -10) + feStr(hrx + 100, hy + 30, bx2 + 70, bty + 20, 10);
    if (hk > 0.01) g += feHandBar(hlx, hy, hk, -4 + Math.sin(t * 1.1) * 3) + feHandBar(hrx, hy, hk, 4 + Math.sin(t * 1.1 + 2) * 3);      // 손은 몸이 다 솟은 뒤에 나타난다(판을 뚫고 올라오지 않게)
    if (in4) { const u = emE(t, tPv - 0.25, tPv + 0.35), cx = lerp(1230, 960, u), cy = lerp(hy + 60, 770, u) - 90 * Math.sin(u * Math.PI), kO = gfIn(t, tOne);
      if (kO > 0.01) g += `<path d="M900 120 L760 860 H1160 L1020 120 Z" fill="#FFF3C8" opacity="${f1(0.10 * clamp(kO, 0, 1))}"/>`;
      if (u > 0.01) g += `<g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${f1(lerp(18, -4, u))}) scale(${f1(lerp(0.6, 1, u))})"><rect x="-74" y="-100" width="158" height="208" rx="14" fill="#000" opacity=".35"/><rect x="-80" y="-108" width="160" height="210" rx="14" fill="#7E1418" ${emK(7)}/><rect x="-64" y="-92" width="128" height="178" rx="8" fill="none" stroke="#FFD0C0" stroke-width="3" opacity=".7"/>${feT(0, 34, '?', 110, '#FFD0C0')}</g>`;
      g += roChip(960, 560, '증명하고 싶은 명제', gfIn(t, tPr), { fs: 44, bg: '#FFF6E0', col: '#16070A', rot: -2 }) + gfRing(t, tOne, 960, 770, 60, 260, '#FFE9A0', 10, 0.5) + (kO > 0.01 ? `<g transform="translate(1100 668) rotate(10) scale(${f1(kO)})"><circle r="46" fill="#E5484D" ${emK(6)}/>${feT(0, 18, '1', 54, '#fff')}</g>` : ''); }
    g += emFull('url(#feDark)', 0.5);
    // 화면 밖: 보스 띠 + '승리 확신' 게이지
    const kb = gfIn(t, tHit), v = emE(t, t100 - 0.15, t100 + 0.45), ov = emE(t, t1k - 0.05, t1k + 0.45), num = ov > 0 ? Math.round(lerp(100, 1000, ov)) : Math.round(v * 100), bw = 760, gx = 580, gy = 148, js = ov > 0 && ov < 1 ? Math.sin(t * 80) * 4 : 0, hideG = in4 ? 1 - emE(t, p4.t0 - 0.15, p4.t0 + 0.2) : 1;
    let over = kb <= 0.01 ? '' : `<g transform="translate(${f1(960 + shk)} ${f1(74 - 90 * (1 - clamp(kb, 0, 1)))})"><rect x="-330" y="-44" width="660" height="88" rx="14" fill="#0A0D18" fill-opacity=".94" stroke="#FF4A3D" stroke-width="5"/><rect x="-316" y="-30" width="150" height="60" rx="10" fill="#E5484D"/>${feT(-241, 16, 'BOSS', 40, '#fff', { ls: 2 })}${feT(86, 18, '판을 짠 자', 50, '#fff')}</g>`;
    if (v > 0.005 && hideG > 0.01) over += `<g opacity="${f1(hideG)}" transform="translate(${f1(js)} 0)">` + feT(gx - 24, gy + 40, '승리 확신', 34, '#FFB3A8', { a: 'end', w: 800, st: '#000', sw: 7 }) + `<rect x="${gx}" y="${gy}" width="${bw}" height="52" rx="14" fill="#16070A" stroke="#FF4A3D" stroke-width="5"/><rect x="${gx + 6}" y="${gy + 6}" width="${f1((bw - 12) * v)}" height="40" rx="9" fill="#FF5A4A"/>` +
      (ov > 0.01 ? `<rect x="${gx + bw - 20}" y="${gy + 2}" width="${f1(40 + 420 * ov)}" height="48" rx="10" fill="#FFD84A" ${emK(5)}/>` + [0, 1, 2].map(i => `<path d="M${gx + bw - 6} ${gy + 6 + i * 20} l${f1(-18 - 10 * i)} ${f1(-26 + 30 * i)}" stroke="#FF4A3D" stroke-width="6" stroke-linecap="round" opacity="${f1(1 - ov * 0.4)}" transform="translate(0 ${f1(-30 * ov * (1 - i))})"/>`).join('') : '') +
      `<g transform="translate(${f1(ov > 0.01 ? gx + bw + 40 + 420 * ov : gx + bw + 24)} ${gy + (ov > 0.01 ? 150 : 44)}) scale(${f1(ov > 0.01 ? 1 + 0.25 * Math.exp(-Math.max(0, t - t1k - 0.45) * 6) : 1)})">${feT(0, 0, num.toLocaleString('en-US') + '%', ov > 0.01 ? 104 : 50, ov > 0.01 ? '#FFD84A' : '#fff', { a: ov > 0.01 ? 'end' : 'start', st: '#000', sw: ov > 0.01 ? 14 : 8 })}</g></g>` + (ov > 0 ? gfStarBurst(t, t1k + 0.45, 1620, 250, { r0: 60, r1: 260, n: 12, d: 0.5 }) : '');
    return { g: emG(`translate(${f1(shk)} ${f1(shk * 0.5)})`, g), over,
      cam: emShots(t, [[s0 - 1, 960, 560, 1.0], [t100 - 0.5, 960, 470, 1.1, 'move', 0.8], [p4.t0 - 0.15, 960, 620, 1.3, 'move', 0.8]], 0.025) }; }
  // p5: 가면을 쓴 사람들(상자 무대) · 궁지에 몰리면 · 이를 드러낸다
  const tCu = emAt('p5', '교양', 0.1), tNi = emAt('p5', '착한', 0.31), tBut = emAt('p5', '하지만', 0.38), tCo = emAt('p5', '궁지', 0.53), tPu = emAt('p5', '몰리면', 0.58), tCv = emAt('p5', '문명', 0.63), tEa = emAt('p5', '서로를', 0.8), tBi = emAt('p5', '잡아', 0.9), tEnd = emAt('p5', '먹는다', 0.92);
  const sq = emE(t, tCo - 0.1, tPu + 0.6), vk = clamp(env(t) * 1.3, 0, 1), fy = 800, base = [540, 800, 1120, 1380], tight = [756, 892, 1028, 1164], fight = gfIn(t, tEnd + 0.2);
  let g = emFull('#070912') + `<ellipse cx="960" cy="420" rx="1300" ry="700" fill="url(#feRedG)" opacity=".14"/>`;
  g += fePup(960, 500, 0.92, t, { eye: 0.75 + 0.7 * vk, narrow: 0.3 });
  const wl = 340 + 290 * sq, wr = 1580 - 290 * sq;
  g += `<rect x="340" y="300" width="1240" height="560" rx="24" fill="#161C34" ${emK(8)}/><rect x="340" y="${fy}" width="1240" height="60" fill="#0E1326"/><path d="M340 ${fy} H1580" stroke="#3A4670" stroke-width="5"/>`;
  // 줄(위에서 내려와 사람마다)
  const xs = base.map((b, i) => lerp(b, tight[i], sq)), mkT = i => clamp((t - (tCv - 0.05 + i * 0.09)) / 0.45, 0, 1), lean = emE(t, tEa - 0.1, tEa + 0.4), teeth = emE(t, tBi - 0.1, tBi + 0.2), lunge = emE(t, tBi, tEnd + 0.2);
  if (fight < 0.6) xs.forEach((x, i) => { g += feStr(lerp(base[i], 960, 0.25), 300, x, fy - 80 - 120 * 1.85 + 36, (i - 1.5) * 8); });
  // 조여 오는 벽
  if (sq > 0.01) g += `<rect x="340" y="304" width="${f1(wl - 340)}" height="${fy - 304}" fill="#7E1418" ${emK(6)}/><rect x="${f1(wl - 34)}" y="304" width="34" height="${fy - 304}" fill="url(#feHaz)" ${emK(5)}/><rect x="${f1(wr)}" y="304" width="${f1(1580 - wr)}" height="${fy - 304}" fill="#7E1418" ${emK(6)}/><rect x="${f1(wr)}" y="304" width="34" height="${fy - 304}" fill="url(#feHaz)" ${emK(5)}/>`;
  if (fight < 0.9) xs.forEach((x, i) => { const dir = i % 2 ? -1 : 1, mk = mkT(i), sh = sq > 0.1 && mk < 0.05 ? Math.sin(t * 44 + i) * 3 * sq : 0;
    g += feMasked(x + sh + dir * 26 * lunge, fy - 80, 1.85, i, t, { mk, teeth, rot: dir * (8 * lean + 8 * lunge), crack: sq, arm: 0.2 + 0.8 * lunge }); });
  // 척하는 소품: 찻잔 · 책 / 후광
  const kCu = gfIn(t, tCu) * (1 - emE(t, tCo - 0.2, tCo + 0.1)), kNi = gfIn(t, tNi) * (1 - emE(t, tCo - 0.2, tCo + 0.1));
  if (kCu > 0.01) g += roChip(670, 368, '교양 있는 척', kCu, { fs: 44, bg: '#FFF6E0', col: '#16070A', rot: -3 }) + `<g transform="translate(${xs[0] + 78} ${fy - 170}) scale(${f1(clamp(kCu, 0, 1) * 1.8)})">${emCup(true, t)}</g>` + `<g transform="translate(${xs[1] + 76} ${fy - 170}) rotate(-8) scale(${f1(clamp(kCu, 0, 1) * 1.25)})"><rect x="-26" y="-34" width="52" height="68" rx="5" fill="#8E3A4A" ${emK(5)}/><path d="M-14 -16 h28 M-14 0 h28" stroke="#FFE9A0" stroke-width="5" stroke-linecap="round"/></g>`;
  if (kNi > 0.01) g += roChip(1250, 368, '착한 척', kNi, { fs: 44, bg: '#FFF6E0', col: '#16070A', rot: 3 }) + [2, 3].map(i => `<ellipse cx="${f1(xs[i])}" cy="${fy - 80 - 124 * 1.85 + 8}" rx="${f1(50 * clamp(kNi, 0, 1))}" ry="${f1(13 * clamp(kNi, 0, 1))}" fill="none" stroke="#FFD84A" stroke-width="8"/>`).join('');
  g += roChip(960, 372, '궁지', gfIn(t, tCo + 0.05) * (1 - emE(t, tEa - 0.3, tEa)), { fs: 54, bg: '#E5484D', col: '#fff' });
  g += feCloudFight(960, fy - 210, 1.15, t, fight) + gfStarBurst(t, tEnd + 0.2, 960, fy - 210, { r0: 120, r1: 420, n: 14, d: 0.55 });
  // 상자 위에 걸친 손
  g += `<circle cx="470" cy="300" r="58" fill="${FE_SH}" stroke="${FE_RIM}" stroke-width="5"/><circle cx="1450" cy="300" r="58" fill="${FE_SH}" stroke="${FE_RIM}" stroke-width="5"/>`;
  g += emFull('url(#feDark)', 0.5) + (fight > 0.01 ? emFull('#FF3B30', 0.22 * Math.exp(-Math.max(0, t - tEnd - 0.2) * 3)) : '');
  const shk = t > tEnd + 0.2 && t < tEnd + 0.7 ? Math.sin((t - tEnd - 0.2) * 60) * 10 * (1 - (t - tEnd - 0.2) / 0.5) : 0;
  return { g: emG(`translate(${f1(shk)} 0)`, g), cam: emShots(t, [[p5.t0 - 0.15, 960, 520, 1.0], [tCo - 0.3, 960, 590, 1.22, 'move', 1.2], [tBi - 0.2, 960, 620, 1.36, 'move', 0.5]], 0.02) }; };

// p6 · p7 — 요즘 세상(거리의 제로 · 세 장면) → 주차장 쟁탈전(게임 창) → 승진 자리 하나 · 이를 드러냄
function feStreet(t) { const s = stStreet({ x: 960, y: 540, z: 1 }, t, {}), i = s.lastIndexOf('<g transform="translate(960 540) scale('); return i > 0 ? s.slice(0, i) : s; }      // 앞 층(화면을 가르는 굵은 기둥)은 뺀다
function feCar(x, y, s, col, t, o = {}) { const ang = o.angry || 0, jit = ang > 0.05 ? Math.sin(t * 38) * 2.5 * ang : 0, hd = o.head || '#fff';
  return `<g transform="translate(${f1(x + jit)} ${f1(y)}) scale(${o.flip ? -s : s} ${s}) rotate(${f1(2.5 * ang)})"><ellipse cx="0" cy="4" rx="190" ry="14" fill="#000" opacity=".3"/>` +
    (o.beam ? `<path d="M176 -70 L360 -104 V-6 Z" fill="#FFE9A0" opacity="${f1(0.2 * o.beam)}"/>` : '') +
    `<path d="M-176 -30 Q-182 -86 -124 -94 L-74 -152 Q-64 -164 -42 -164 H58 Q84 -164 100 -144 L138 -98 Q180 -92 182 -52 V-30 Z" fill="${col}" ${emK(7)}/><path d="M-58 -100 L-24 -146 H50 Q66 -146 76 -134 L106 -100 Z" fill="#CFE8FF" ${emK(6)}/>` +
    `<g><clipPath id="feCw${o.id || 0}"><path d="M-58 -100 L-24 -146 H50 Q66 -146 76 -134 L106 -100 Z"/></clipPath><g clip-path="url(#feCw${o.id || 0})"><circle cx="44" cy="-112" r="27" fill="${hd}" ${emK(5)}/><path d="M34 -124 l12 ${f1(2 + 4 * ang)} M64 -124 l-10 ${f1(2 + 4 * ang)}" stroke="#141414" stroke-width="4.5" stroke-linecap="round"/><circle cx="41" cy="-112" r="3.2" fill="#141414"/><circle cx="57" cy="-112" r="3.2" fill="#141414"/></g></g>` +
    `<path d="M14 -146 V-100" stroke="#141414" stroke-width="6"/><path d="M-176 -58 H182" stroke="#141414" stroke-width="4" opacity=".35"/><ellipse cx="170" cy="-66" rx="12" ry="16" fill="#FFE9A0" ${emK(5)}/><rect x="-182" y="-76" width="14" height="24" rx="5" fill="#E5484D" ${emK(4)}/>` +
    [-106, 110].map(wx => `<circle cx="${wx}" cy="-28" r="36" fill="#1A1D28" ${emK(7)}/><circle cx="${wx}" cy="-28" r="15" fill="#C9CED8" ${emK(4)}/>`).join('') + `</g>`; }
const feBolt = (x0, y0, x1, y1, t, seed = 0, col = '#FFD84A') => { const n = 7; let d = `M${f1(x0)} ${f1(y0)}`; for (let i = 1; i < n; i++) { const k = i / n, a = (stR(i + Math.floor(t * 14) * 7, seed) - 0.5) * 34; d += ` L${f1(lerp(x0, x1, k))} ${f1(lerp(y0, y1, k) + a)}`; } d += ` L${f1(x1)} ${f1(y1)}`;
  return `<path d="${d}" fill="none" stroke="#B3261E" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`; };
function feGarage(t) { let g = emFull('#2A3040') + `<rect x="-400" y="-300" width="2720" height="560" fill="#3A4254"/><rect x="-400" y="250" width="2720" height="20" fill="#232838"/>`;
  g += Array.from({ length: 5 }, (_, i) => `<rect x="${f1(120 + i * 480 - 150)}" y="228" width="300" height="22" rx="8" fill="#F4F6FA" opacity=".9"/><path d="M${120 + i * 480 - 190} 250 L${120 + i * 480 - 320} 900 H${120 + i * 480 + 320} L${120 + i * 480 + 190} 250 Z" fill="#F4F6FA" opacity=".035"/>`).join('');
  g += `<rect x="-400" y="270" width="2720" height="550" fill="#4A5266"/><rect x="-400" y="640" width="2720" height="60" fill="url(#feHaz)" opacity=".85"/><rect x="-400" y="820" width="2720" height="600" fill="#30364A"/><path d="M-400 820 H2320" stroke="#141414" stroke-width="6"/>`;
  // 기둥
  g += [300, 1620].map(x => `<rect x="${x - 70}" y="250" width="140" height="580" fill="#5A6278" ${emK(7)}/><rect x="${x - 70}" y="640" width="140" height="60" fill="url(#feHaz)" ${emK(5)}/><rect x="${x - 46}" y="330" width="92" height="92" rx="12" fill="#2E6BD6" ${emK(5)}/>${feT(x, 398, 'B2', 50, '#fff')}`).join('');
  // 빈자리 한 칸(가운데) + 초록 등
  g += `<path d="M770 830 L720 1010 M1150 830 L1200 1010" stroke="#F4F6FA" stroke-width="10" stroke-linecap="round"/>` + feT(960, 960, 'P', 120, '#F4F6FA', { op: 0.5 }) +
    `<path d="M960 250 V330" stroke="#141414" stroke-width="8"/><rect x="800" y="330" width="320" height="96" rx="16" fill="#0A0D18" ${emK(6)}/><circle cx="846" cy="378" r="22" fill="#4FE08A" opacity="${f1(0.6 + 0.4 * Math.sin(t * 5))}"/>${feT(990, 394, '빈자리 1', 46, '#4FE08A')}`;
  return g; }
EM.fepark = (t, lt, a) => { const s0 = emS0('fepark'), p6 = emL1('p6'), p7 = emL1('p7'), in7 = t >= p7.t0 - 0.15;
  const tW = emAt('p6', '세상', 0.22), tSee = emAt('p6', '보면', 0.38), tJk = emAt('p6', '말이', 0.62), tNot = emAt('p6', '틀리지', 0.65), tMany = emAt('p6', '너무', 0.86);
  const tLife = emAt('p7', '목숨', 0), tNo = emAt('p7', '아닌데', 0.17), tPk = emAt('p7', '주차장', 0.35), tEm = emAt('p7', '빈', 0.44), tCo = emAt('p7', '회사', 0.54), tPm = emAt('p7', '승진', 0.63), tTh = emAt('p7', '서로', 0.8) + 0.16, tShow = emAt('p7', '드러내', 0.88), tOf = tCo - 0.12;
  const gv = in7 ? lerp(lerp(0.12, 0.25, emE(t, tPk, tPk + 0.5)), 0.40, emE(t, tTh, tTh + 0.5)) : 0.12 * emE(t, tNot, tNot + 0.7);
  const over0 = feInner(t, gv, { k: clamp((t - (tJk - 0.1)) / 0.3, 0, 1), pop: in7 ? (t > tTh ? tTh + 0.5 : tPk + 0.5) : tNot + 0.7 });
  if (!in7) { const cam = emShots(t, [[s0 - 1, 960, 540, 1.0], [tJk - 0.3, 860, 500, 1.25, 'move', 0.9]], 0.025), zx = 760, zy = 905;
    let g = feStreet(t) + emFull('#1A2444', 0.3);
    const bub = (x, y, t0, inner) => { const k = gfIn(t, t0) * (1 - emE(t, tJk - 0.4, tJk - 0.1)); return k <= 0.01 ? '' : `<g transform="translate(${x} ${y}) scale(${f1(clamp(k, 0, 1.1) * 1.28 * 100) / 100})"><circle r="150" fill="#000" opacity=".25" transform="translate(8 10)"/><circle r="150" fill="#FFF8EA" ${emK(7)}/><clipPath id="feBb${x}"><circle r="143"/></clipPath><g clip-path="url(#feBb${x})">${inner}</g></g>`; };

    // ① 먼저 타려고 미는 두 사람 ② 새치기 ③ 날 선 말풍선
    g += bub(1160, 300, tW - 0.1, `<rect x="-150" y="50" width="300" height="100" fill="#D9DEE6"/><rect x="40" y="-110" width="80" height="160" fill="#8A93A6" ${emK(5)}/>` + feCiv(-52 + Math.sin(t * 12) * 5, 6, 0.9, 1, { face: 'sad', arm: 0.6 }) + feCiv(6 - Math.sin(t * 12) * 5, 10, 0.9, 2, { face: 'sad', arm: 0.6 }) + feT(-44, -92, '먼저!', 36, '#E5484D'));
    g += bub(1590, 420, tW + 0.45, `<rect x="-150" y="50" width="300" height="100" fill="#D9DEE6"/>` + [0, 1, 2].map(i => feCiv(-100 + i * 54, 10, 0.72, i + 3, { face: i ? 'sad' : undefined })).join('') + feCiv(74 + Math.sin(t * 3) * 4, 10, 0.72, 0) + `<path d="M90 -110 Q20 -130 -112 -72" fill="none" stroke="#E5484D" stroke-width="8" stroke-linecap="round" stroke-dasharray="14 10"/><path d="M-112 -72 l24 -16 l-2 26 Z" fill="#E5484D"/>` + feT(30, -84, '새치기', 30, '#E5484D'));
    g += bub(1290, 690, tSee - 0.15, [[-58, -40, '#E5484D', -8], [50, 4, '#3A4670', 6], [-40, 62, '#B3261E', -4]].map(([x, y, c, r], i) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${f1(1 + 0.08 * Math.sin(t * 10 + i * 2))})"><rect x="-64" y="-28" width="128" height="56" rx="16" fill="${c}" ${emK(5)}/>${feT(0, 12, ['#@!', '!!', 'ㅡㅡ'][i], 34, '#fff')}</g>`).join(''));
    // '그 말, 틀렸나?' 저울 바늘
    const kM = gfIn(t, tJk), nd = lerp(-50, 38, emE(t, tNot, tNot + 0.8)) + Math.sin(t * 9) * 3;
    if (kM > 0.01) g += `<g transform="translate(1300 430) scale(${f1(clamp(kM, 0, 1.08))})"><rect x="-300" y="-200" width="600" height="350" rx="26" fill="#0A0D18" fill-opacity=".94" stroke="#fff" stroke-width="6"/>${feT(0, -142, '“결국 서로를 잡아먹는다”', 36, '#FFC9BE', { serif: 1, w: 700 })}<path d="M-190 96 A190 190 0 0 1 190 96" fill="none" stroke="#3A4670" stroke-width="22" stroke-linecap="round"/><path d="M-190 96 A190 190 0 0 1 -95 -68" fill="none" stroke="#4FE08A" stroke-width="22" stroke-linecap="round"/><path d="M95 -68 A190 190 0 0 1 190 96" fill="none" stroke="#FF5A4A" stroke-width="22" stroke-linecap="round"/>${feT(-232, 132, '틀린 말', 28, '#BFF5D2', { w: 800 })}${feT(232, 132, '맞는 말?', 28, '#FFC9BE', { w: 800 })}<g transform="translate(0 96) rotate(${f1(nd)})"><path d="M0 0 V-150" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g><circle cx="0" cy="96" r="14" fill="#fff"/></g>`;
    const late = t > tJk, nod = late ? Math.max(0, Math.sin((t - tMany) * 9)) * Math.exp(-Math.max(0, t - tMany) * 3) * 12 * (t > tMany ? 1 : 0) : 0;
    g += shadow(zx, zy + 2, 70, 0.3) + emZ({ t, seed: 6, x: zx, y: zy, s: 1.0, turn: 0.3, look: late ? [0.8, -0.25] : [0.8, -0.5 + 0.3 * Math.sin(t * 1.6)], tilt: late ? 5 : 0, headDy: nod, ex: emEx(t > tNot + 0.4 ? 'z민망' : (late ? 'z의심' : 'z멍')), pose: late ? A2.pose({ hL: [150, 400], hR: [236, 252] }) : A2.pose({ hL: [150, 400], hR: [250, 400] }), armFront: late ? 'R' : undefined });
    return { g, over: over0, cam }; }
  if (t < tOf) { // 주차장
    const arr = emE(t, p7.t0 - 0.1, tPk - 0.15), ang = emE(t, tPk - 0.1, tPk + 0.3), ax = lerp(-260, 560, arr), bx = lerp(2180, 1360, arr), honk = t > tEm + 0.15, kP = gfIn(t, tPk + 0.05);
    let g = feGarage(t);
    g += feCar(ax, 900, 1.25, '#FF9A55', t, { angry: ang, beam: 1 - 0.75 * ang, id: 1 }) + feCar(bx, 900, 1.25, '#7E8AA8', t, { flip: true, angry: ang, beam: 1 - 0.75 * ang, head: '#D9DEE6', id: 2 });
    if (ang > 0.5) { const fl = 0.75 + 0.25 * Math.sin(t * 40); g += `<g opacity="${f1(fl)}">` + feBolt(ax + 78, 760, 955, 742, t, 3) + feBolt(bx - 78, 760, 965, 742, t, 5) + `</g><g transform="translate(960 742) rotate(${f1(t * 240)}) scale(${f1(1.2 + 0.3 * Math.sin(t * 30))})">${gfStar4(40, '#fff', 5)}</g>`; }
    if (honk) g += emWord(t, tEm + 0.15, bx - 60, 620, '빵!', { size: 92, col: '#FFD84A', hold: 0.6, rot: 10 });
    g += roChip(960, 152, '목숨 걸린 상황?', gfIn(t, tLife + 0.05) * (1 - emE(t, tPk - 0.25, tPk - 0.05)), { fs: 44, bg: '#0A0D18', col: '#fff' }) + roStamp(1250, 168, 0.7, '아님', gfIn(t, tNo) * (1 - emE(t, tPk - 0.25, tPk - 0.05)), '#2E9D5B', -8, '#EFFFF4');
    g += feRpg(960, 520, 900, 200, kP, feT(0, -14, '주차장 쟁탈전!', 68, '#FFD84A') + feT(0, 58, '야생의 눈치싸움 발동', 40, '#fff', { w: 800 }) + `<path d="M400 62 l16 0 l-8 12 Z" fill="#fff" opacity="${f1(Math.sin(t * 8) > 0 ? 1 : 0.2)}"/>`);
    return { g: g + emFull('url(#feDark)', 0.35), over: over0, cam: emShots(t, [[p7.t0 - 0.15, 960, 600, 1.0], [tPk - 0.2, 960, 640, 1.12, 'move', 0.5]], 0.02) }; }
  // 사무실: 승진 자리 하나
  const sn = emE(t, tTh - 0.12, tTh + 0.2), lz = 600 + 60 * sn, rz = 1320 - 60 * sn, zy = 905, kS = gfIn(t, tPm - 0.05);
  let g = emInterior({ wall: '#D5DCE8', wall2: '#BFC8D8', trim: '#F4F6FA', floor: '#7E8AA0', line: '#6A7690', base: '#4A5468' }) + emWin(250, 200, 300, 330, t, 'day') + emWin(1370, 200, 300, 330, t, 'day');
  g += `<path d="M880 -300 L640 900 H1280 L1040 -300 Z" fill="#FFF3C8" opacity=".28"/>`;
  g += `<rect x="760" y="850" width="400" height="56" rx="8" fill="#B8860B" ${emK(7)}/><rect x="810" y="800" width="300" height="54" rx="8" fill="#D9A520" ${emK(7)}/>`;
  g += `<g transform="translate(960 800)"><rect x="-16" y="-70" width="32" height="70" fill="#2A2F3E" ${emK(6)}/><rect x="-104" y="-108" width="208" height="46" rx="16" fill="#1A1D28" ${emK(7)}/><rect x="-92" y="-330" width="184" height="236" rx="34" fill="#1A1D28" ${emK(7)}/><path d="M-60 -290 H60 M-60 -236 H60 M-60 -182 H60" stroke="#3A4258" stroke-width="6" stroke-linecap="round"/><rect x="-124" y="-170" width="30" height="74" rx="12" fill="#2A2F3E" ${emK(6)}/><rect x="94" y="-170" width="30" height="74" rx="12" fill="#2A2F3E" ${emK(6)}/></g>`;
  g += [0, 1, 2].map(i => gfTwinkle(t, 840 + i * 120, 440 + (i % 2) * 60, 20, i, '#FFD84A')).join('');
  g += `<g transform="translate(960 286) scale(${f1(clamp(kS, 0, 1.1))})"><path d="M-150 -60 V-130 M150 -60 V-130" stroke="#141414" stroke-width="6"/><rect x="-210" y="-60" width="420" height="120" rx="18" fill="#B3261E" ${emK(7)}/>${feT(0, -2, '승진', 62, '#fff')}${feT(0, 44, '딱 한 자리', 32, '#FFD0C0', { w: 800 })}</g>`;
  const pz = (x, d, C, seed) => shadow(x, zy + 2, 70, 0.3) + C({ t, seed, x, y: zy, s: 1.0, turn: 0.35 * d, rot: 9 * sn * d, look: [0.9 * d, sn > 0.3 ? 0 : -0.3], ex: emEx(sn > 0.3 ? 'z버럭' : 'z의심'), pose: A2.pose(d > 0 ? { hL: [150, 400 - 60 * sn], hR: [250 + 20 * sn, 400 - 90 * sn] } : { hL: [150 - 20 * sn, 400 - 90 * sn], hR: [250, 400 - 60 * sn] }) });
  g += pz(lz, 1, emZ, 6) + pz(rz, -1, feExtraC[0], 31);
  if (sn > 0.5) g += `<g opacity="${f1(0.75 + 0.25 * Math.sin(t * 40))}">${feBolt(lz + 150, 480, 958, 470, t, 2)}${feBolt(rz - 150, 480, 962, 470, t, 7)}</g><g transform="translate(960 470) rotate(${f1(t * 240)})">${gfStar4(34, '#fff', 5)}</g>` + emWord(t, tShow, 470, 330, '으르렁', { size: 70, col: '#FF5A4A', hold: 1.4, rot: -10 }) + emWord(t, tShow + 0.18, 1450, 330, '크르릉', { size: 70, col: '#FF5A4A', hold: 1.2, rot: 10 });
  return { g, over: over0, cam: emShots(t, [[tOf, 960, 520, 1.0], [tTh - 0.25, 960, 500, 1.2, 'move', 0.5]], 0.02) }; };

// p8 · p9 — 어깨 위의 작은 그림자가 속삭인다(정글 · 밟는 발) → 머릿속 어딘가의 작은 방
const feLeaf = (x, y, s, rot, k) => `<g transform="translate(${x} ${y}) rotate(${f1(rot)}) scale(${f1(s * k * 100) / 100})"><path d="M0 0 Q-150 -190 -70 -470 Q-20 -520 0 -560 Q20 -520 70 -470 Q150 -190 0 0 Z" fill="#06180F" stroke="#113A26" stroke-width="6"/><path d="M0 0 V-540 M0 -120 L-70 -210 M0 -120 L70 -210 M0 -250 L-74 -350 M0 -250 L74 -350 M0 -390 L-50 -460 M0 -390 L50 -460" stroke="#113A26" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
const feJungle = (t, k) => k <= 0.01 ? '' : [[-40, 1120, 1.3, 28], [180, 1180, 1.1, 8], [-80, 700, 1.0, 62], [1960, 1120, 1.3, -28], [1750, 1180, 1.1, -8], [2000, 700, 1.0, -62], [-60, -40, 1.1, 132], [300, -90, 0.9, 168], [1980, -40, 1.1, -132], [1620, -90, 0.9, -168], [960, -150, 0.8, 180]].map(([x, y, s, r], i) => feLeaf(x, y, s, r + Math.sin(t * 0.9 + i) * 3, clamp(k * 1.4 - i * 0.03, 0, 1))).join('') +
  [[330, 250], [1610, 210]].map(([x, y], i) => `<g opacity="${f1(clamp(k * 2 - 1, 0, 1) * ((t * 0.7 + i * 0.4) % 1 > 0.9 ? 0.1 : 1))}"><ellipse cx="${x - 20}" cy="${y}" rx="13" ry="8" fill="#FFD84A"/><ellipse cx="${x + 20}" cy="${y}" rx="13" ry="8" fill="#FFD84A"/><circle cx="${x - 20}" cy="${y}" r="4" fill="#141414"/><circle cx="${x + 20}" cy="${y}" r="4" fill="#141414"/></g>`).join('');
const feSole = (x, y, s, op = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})" opacity="${f1(op)}"><path d="M-170 0 Q-190 -70 -110 -84 H120 Q200 -80 196 -20 Q194 0 170 0 Z" fill="#0A0D18" ${emK(8)}/><path d="M-170 0 Q-190 -70 -110 -84 H-40 V0 Z" fill="#1A1D28" ${emK(6)}/>${Array.from({ length: 6 }, (_, i) => `<path d="M${-10 + i * 32} -6 v-22" stroke="#3A4258" stroke-width="10" stroke-linecap="round"/>`).join('')}</g>`;
EM.fehead = (t, lt, a) => { const s0 = emS0('fehead'), p8 = emL1('p8'), p9 = emL1('p9'), in9 = t >= p9.t0 - 0.15, tJg = emAt('p8', '정글', 0.24), tSt = emAt('p8', '밟으면', 0.63), tMe = emAt('p8', '내가', 0.7), tHd = emAt('p9', '머릿속', 0.16), tSm = emAt('p9', '작은', 0.5), tLv = emAt('p9', '살고', 0.75);
  const vk = clamp(env(t) * 1.4, 0, 1), jk = emE(t, tJg - 0.15, tJg + 0.7) * (1 - emE(t, p9.t0 - 0.2, p9.t0 + 0.6)), zx = 800, zy = 1230, zs = 1.7, kImp = gfIn(t, s0 + 0.35);
  let g = emInterior({ wall: '#D5DCE8', wall2: '#BFC8D8', trim: '#F4F6FA', floor: '#7E8AA0', line: '#6A7690', base: '#4A5468' }) + emWin(1370, 200, 300, 330, t, 'dusk') + emFull('#0A1030', 0.62);
  // 밟는 발(배경) · 머리 위의 발
  { const u = clamp((t - (tSt - 0.15)) / 0.3, 0, 1), gone = emE(t, tMe - 0.3, tMe); if (u > 0 && gone < 1) { const y = lerp(120, 742, u * u), sq = u >= 1 ? 0.3 : 1;
      g += `<g opacity="${f1(1 - gone)}">` + emG(`translate(1400 ${f1(760 + 80 * (1 - sq))}) scale(1 ${sq})`, feCiv(0, 0, 1.8, 1, { face: 'sad' })) + feSole(1400, lerp(60, 668, u * u), 1.35) + (u >= 1 ? gfPuff(t, tSt + 0.15, 1260, 830, 1.5, '#C9CED8') + gfPuff(t, tSt + 0.15, 1560, 830, 1.5, '#C9CED8') : '') + `</g>`; } }
  g += feJungle(t, jk);
  const up = emE(t, tMe - 0.1, tMe + 0.3) * (in9 ? 1 - emE(t, p9.t0 - 0.15, p9.t0 + 0.3) : 1);
  // 어깨 위의 작은 그림자: 머리에 붙여(headFx) 고개와 같이 움직인다
  const imp = kImp <= 0.01 || in9 && t > tHd ? '' : feImp(352, 232, clamp(kImp, 0, 1.1) * 0.95 * (in9 ? 1 - emE(t, tHd - 0.3, tHd) : 1), t, { arm: 0.4 + 0.6 * vk, rot: -10 }) + [0, 1, 2].map(i => `<path d="M${300 - i * 11} ${176 + i * 2} q-14 20 0 40" fill="none" stroke="#C9B8FF" stroke-width="6" stroke-linecap="round" opacity="${f1(clamp(vk * 1.8 - i * 0.3, 0, 1) * (0.5 + 0.5 * Math.sin(t * 18 - i * 1.5)))}"/>`).join('');
  const ex = in9 ? (t > tLv + 0.5 ? 'z민망' : 'z멍') : (up > 0.4 ? 'z당황' : (t > tJg ? 'z의심' : 'z멍')), look = in9 ? (t > tHd ? [0.8, -0.5] : [0.2, 0]) : (up > 0.4 ? [0, -0.9] : [0.75, 0.1]);
  g += emZ({ t, seed: 6, x: zx, y: zy, s: zs, turn: in9 && t > tHd ? 0.25 : 0.12, look, tilt: up > 0.4 ? -3 : 4, ex: emEx(ex), sweat: up > 0.4, headFx: imp, pose: A2.pose({ hL: [150, 400], hR: [250, 400] }) });
  if (up > 0.01) { const sy = lerp(-200, 250, easeInOut(up)) + Math.sin(t * 34) * 4 * up; g += feSole(zx + 10, sy, 1.7, 0.92) + `<ellipse cx="${zx}" cy="330" rx="${f1(250 * up)}" ry="26" fill="#000" opacity="${f1(0.25 * up)}"/>`; }
  let over = feInner(t, in9 ? 0.40 + 0.03 * emE(t, tSm, p9.t1) : 0.40, { pop: in9 ? tLv : s0 + 0.5 });
  if (in9) { const kI = gfIn(t, tHd - 0.05), cx = 1400, cy = 470, R = 250;
    if (kI > 0.01) { g += [[1020, 520, 13], [1088, 500, 19]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${f1(r * clamp(kI, 0, 1))}" fill="#FFF8EA" ${emK(5)}/>`).join('');
      const room = `<rect x="-260" y="-260" width="520" height="520" fill="#241A3E"/><rect x="-260" y="96" width="520" height="170" fill="#16102A"/><path d="M-260 96 H260" stroke="#4A3A8A" stroke-width="5"/>` +
        `<rect x="-206" y="-150" width="128" height="96" rx="6" fill="#0E1D44" stroke="#8A6ADA" stroke-width="6"/>${feFerry(-170, -72, 0.07, 0, {})}${feFerry(-112, -78, 0.06, 0, { flip: true })}` +
        `<path d="M150 96 V-70" stroke="#141414" stroke-width="8"/><path d="M110 -70 H190 L172 -124 H128 Z" fill="#FFD84A" ${emK(5)}/><ellipse cx="150" cy="-30" rx="110" ry="90" fill="url(#roGold)" opacity=".35"/>` +
        `<rect x="-92" y="6" width="184" height="96" rx="26" fill="#6A4AB8" ${emK(6)}/><rect x="-116" y="-66" width="232" height="96" rx="30" fill="#7E5AD0" ${emK(6)}/><rect x="-132" y="-10" width="46" height="112" rx="18" fill="#6A4AB8" ${emK(6)}/><rect x="86" y="-10" width="46" height="112" rx="18" fill="#6A4AB8" ${emK(6)}/>` +
        feImp(0, 0, 1.35, t, { arm: t > tLv ? 0.5 + 0.5 * Math.sin(t * 7) : 0, flip: true }) + `<ellipse cx="0" cy="140" rx="150" ry="22" fill="#3A2A6A" ${emK(5)}/>`;
      g += `<g transform="translate(${cx} ${cy}) scale(${f1(clamp(kI, 0, 1.06))})"><circle r="${R + 6}" fill="#000" opacity=".3" transform="translate(10 12)"/><clipPath id="feRm"><circle r="${R}"/></clipPath><g clip-path="url(#feRm)">${room}</g><circle r="${R}" fill="none" stroke="#FFF8EA" stroke-width="14"/><circle r="${R + 7}" fill="none" stroke="#141414" stroke-width="6"/></g>` +
        roChip(cx, cy + R + 44, '머릿속 어딘가', gfIn(t, tHd + 0.25), { fs: 38, bg: '#241A3E', col: '#D9CCFF' }); } }
  g += emFull('url(#feDark)', 0.45);
  return { g, over, cam: in9 ? emShots(t, [[p9.t0 - 0.15, 960, 540, 1.0], [tSm - 0.3, 1160, 500, 1.22, 'move', 1.4]], 0.02) : emShots(t, [[s0 - 1, 900, 520, 1.12], [tJg - 0.2, 960, 540, 1.0, 'move', 0.8]], 0.02) }; };
