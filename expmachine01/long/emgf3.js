/* 경험 기계 편 — 장면 3: 해결책(마술 깨기) + 클라이맥스 + 엔딩. emgf.js · emgf2.js 다음에 읽는다.
   가이드: 메타 컷(흑백 폰 · 침대 밖 충전기 아이콘을 손으로 휙 / 빨간 X) → 해법 01 등 뒤 카메라(붐 마이크 · 스태프 → 3인칭 CCTV) → 해법 02 실패할 수 있는 선택(★4.8 · 결말 요약 팝업을 치우고 낯선 골목 식당)
   → 해법 03 기분 대신 이야기(왼쪽 시간이 모래처럼 증발 vs 오른쪽 젖고 태운 날이 폴라로이드로 쌓임) → 클라이맥스(남색 배경 단독 클로즈업, 핵심 문장 직전 1.5초 무음) → 엔딩(폰이 탁 꺼지고 검은 화면에 얼굴, 창문을 열어 아침 햇살).
   손가락으로 화면을 누르지 않는다: 팝업은 허공에 손을 휙 저어 치운다. */

// 흑백 폰 · 침대 밖 충전기 카드
const EM_ICON2 = {
  bwphone: `<g><rect x="-28" y="-48" width="56" height="96" rx="10" fill="#3A3A3A" stroke="#141414" stroke-width="5"/><rect x="-20" y="-38" width="40" height="70" rx="4" fill="#9A9A9A"/><rect x="-20" y="-38" width="20" height="70" fill="#5A5A5A"/></g>`,
  charger: `<g><rect x="-60" y="10" width="70" height="40" rx="8" fill="#8E6A8E" stroke="#141414" stroke-width="4"/><path d="M30 30 Q60 30 60 0 Q60 -30 90 -30" fill="none" stroke="#141414" stroke-width="5"/><rect x="80" y="-44" width="24" height="30" rx="4" fill="#F4F1EA" stroke="#141414" stroke-width="4"/><path d="M-80 50 H110" stroke="#5A4A3A" stroke-width="5"/></g>`,
  star48: `<g><path d="M0 -26 L8 -8 L28 -6 L13 7 L18 27 L0 16 L-18 27 L-13 7 L-28 -6 L-8 -8 Z" fill="#FFD84A" stroke="#141414" stroke-width="4"/></g>`
};
function emPopup(x, y, w, h, body, k = 1, rot = 0) { if (k <= 0) return '';
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(easeOutBack(clamp(k, 0, 1)))})" opacity="${f1(clamp(k * 1.5, 0, 1))}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="18" fill="#fff" stroke="#141414" stroke-width="5"/>` +
    `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="34" rx="18" fill="#E8EEF6"/><circle cx="${w / 2 - 22}" cy="${-h / 2 + 17}" r="8" fill="#FF6B6B"/>${body}</g>`; }
// 허공을 휙 젓는 손(팝업 치우기): 손 모양만, 화면을 누르지 않는다
const emSwipePose = k => A2.pose({ hL: P['서기'].hL, hR: [lerp(330, 90, k), lerp(240, 200, k)], reach: { R: 1.4 } });

/* =================== 해결책 =================== */
EM.emmeta = (t, lt, a) => { const s0 = emS0('emmeta'), s2 = emLine('s2'), s3 = emLine('s3');
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#1E2438"/><circle cx="960" cy="520" r="640" fill="#2E3A5C" opacity=".6" filter="url(#emBlur)"/><rect x="-400" y="900" width="2720" height="500" fill="#161C2C"/>`;
  const kC = s2 ? emE(t, s2.t0 + 0.3, s2.t0 + 0.8) : 0, tNo = s3 ? s3.t0 + 0.1 : 1e9, sw = A2.actK(t, tNo, 0.3, { antic: 0.15, anticAmt: 0.2, over: 0.1 }), gone = clamp((t - tNo - 0.15) / 0.4, 0, 1);
  // 흑백 폰 · 침대 밖 충전기(뻔한 방법들) → 휙 밀려 날아감 + 빨간 X
  [[640, 380, 'bwphone', '흑백 모드'], [1280, 380, 'charger', '침대 밖 충전']].forEach(([x, y, ic, lb], i) => {
    const X = x - 900 * gone * (i + 1) * 0.7, R = -40 * gone; if (kC <= 0) return;
    g += `<g transform="translate(${f1(X)} ${f1(y - 100 * gone)}) rotate(${f1(R)})" opacity="${f1(1 - gone)}"><g transform="scale(${f1(easeOutBack(kC))})"><rect x="-150" y="-130" width="300" height="260" rx="22" fill="#E6E6E6" stroke="#141414" stroke-width="6"/><g transform="translate(0 -20) scale(1.4)">${EM_ICON2[ic]}</g>` +
      `<text x="0" y="100" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="32" fill="#3A3A3A">${lb}</text></g></g>`;
    if (gone > 0.2 && gone < 1) g += `<path d="M${x - 90} ${y - 90} L${x + 90} ${y + 90} M${x + 90} ${y - 90} L${x - 90} ${y + 90}" stroke="#E5484D" stroke-width="22" stroke-linecap="round" opacity="${f1(1 - gone)}"/>`; });
  // 의지력 게이지: 사흘 만에 바닥
  if (s3) { const tW = emAt('s3', '의지력', 0.5) - 0.2, kW = emE(t, tW, tW + 0.4), drain = emE(t, tW + 0.5, emAt('s3', '못', 0.85) + 0.2);
    if (kW > 0) g += `<g transform="translate(960 300)" opacity="${f1(kW)}"><text x="0" y="-50" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="38" fill="#fff">의지력</text><rect x="-240" y="-24" width="480" height="48" rx="24" fill="#0B1020" stroke="#fff" stroke-width="4"/>` +
      `<rect x="-234" y="-18" width="${f1(468 * (1 - drain))}" height="36" rx="18" fill="${drain > 0.7 ? '#FF6B6B' : '#7CE07A'}"/>${[1, 2, 3].map(d => `<text x="${-160 + d * 80}" y="70" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="28" fill="${drain * 3 >= d - 0.2 ? '#FFD84A' : '#5A6480'}">${d}일</text>`).join('')}</g>`; }
  const z2 = s2 && t > s2.t0 && t < s2.t1 + 0.1;
  g += emOf(t, 960, 940, 0.86, emZ, { seed: 18, pose: t > tNo - 0.2 && t < tNo + 0.8 ? emSwipePose(clamp(sw, 0, 1)) : (z2 ? A2.pose({ hL: [130, 300], hR: [270, 300] }) : P['서기']), handR: 'open',
    ex: z2 ? emTalkEx('z삐짐', t) : emEx(t > tNo ? 'z히죽' : 'z의심'), look: [0, -0.1] });
  return { g, cam: [960, 560, 1.02] }; };
// 마술 깨기: 폰을 감싼 반짝이는 최면 기운이 '쨍' 깨진다
EM.emmagic = (t, lt, a) => { const s0 = emS0('emmagic'), u = t - s0, tB = emAt('s4', '깨', 0.85) - 0.1, br = clamp((t - tB) / 0.6, 0, 1);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#141828"/>`;
  if (br < 1) g += `<g opacity="${f1(1 - br)}">${Array.from({ length: 6 }, (_, i) => `<circle cx="960" cy="500" r="${f1(120 + i * 70 + Math.sin(t * 3 + i) * 10)}" fill="none" stroke="${['#FF7EB6', '#8E7CFF', '#3DDBB4'][i % 3]}" stroke-width="10" opacity=".5" stroke-dasharray="40 20" transform="rotate(${f1(t * 40 * (i % 2 ? 1 : -1))} 960 500)"/>`).join('')}</g>`;
  if (br > 0 && br < 1) g += Array.from({ length: 30 }, (_, i) => { const ang = stR(i, 1) * Math.PI * 2, d = 160 + br * 700; return `<path d="M${f1(960 + Math.cos(ang) * d)} ${f1(500 + Math.sin(ang) * d)} l16 -8 l-4 22 Z" fill="${['#FF7EB6', '#8E7CFF', '#3DDBB4'][i % 3]}" opacity="${f1(1 - br)}"/>`; }).join('');
  g += `<g transform="translate(960 500) rotate(-6)"><rect x="-110" y="-200" width="220" height="400" rx="28" fill="#1A1E28" stroke="#05080F" stroke-width="8"/><rect x="-92" y="-176" width="184" height="352" rx="12" fill="${br > 0.5 ? '#0A0C12' : '#5AA8F0'}"/></g>`;
  if (br > 0.4) g += `<text x="960" y="840" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="46" fill="#fff" opacity="${f1(br)}">그냥 기계일 뿐</text>`;
  return { g, cam: [960, 540, 1.0 + 0.05 * clamp(u / 6, 0, 1)] }; };
// 해법 01: 등 뒤에 떠 있는 카메라
function emCamera(x, y, s, t) { return `<g transform="translate(${f1(x)} ${f1(y + Math.sin(t * 1.5) * 10)}) scale(${s})"><rect x="-90" y="-60" width="180" height="120" rx="16" fill="#2E3444" stroke="#141414" stroke-width="6"/><circle cx="-30" cy="-90" r="40" fill="#3A4256" stroke="#141414" stroke-width="6"/><circle cx="50" cy="-90" r="40" fill="#3A4256" stroke="#141414" stroke-width="6"/>` +
  `<path d="M90 -30 L150 -60 L150 60 L90 30 Z" fill="#3A4256" stroke="#141414" stroke-width="6"/><circle cx="-60" cy="-30" r="10" fill="#FF3B3B" opacity="${f1(0.5 + 0.5 * Math.sin(t * 6))}"/></g>`; }
EM.emcam = (t, lt, a) => { const s0 = emS0('emcam'), u = t - s0, kC = emE(t, emAt('s5', '카메라', 0.55) - 0.4, emAt('s5', '카메라', 0.55) + 0.3);
  let g = emBedroom(t) + emBedZero(t, { phone: 1, ex: 'z멍' });
  if (kC > 0) g += `<g opacity="${f1(kC)}">${emCamera(1380, 300, 0.9, t)}<path d="M1240 320 L960 520" stroke="#FFD84A" stroke-width="5" stroke-dasharray="14 12" stroke-dashoffset="${f1(-t * 40)}"/></g>`;
  return { g, cam: [1000, 520, 1.2] }; };
// 영화 장면에 붐 마이크와 스태프가 끼어든다 → 몰입이 깨짐 → 그 영화 화면이 캡슐로
EM.emset = (t, lt, a) => { const s0 = emS0('emset'), s6 = emLine('s6'), s7 = emLine('s7'), tM = s6 ? emAt('s6', '마이크', 0.7) - 0.4 : 1e9, tS = s6 ? emAt('s6', '스태프', 0.4) - 0.3 : 1e9, kM = emE(t, tM, tM + 0.5), kS = clamp((t - tS) / 2.2, 0, 1), crack = s6 ? emE(t, emAt('s6', '깨지', 0.9) - 0.2, emAt('s6', '깨지', 0.9) + 0.3) : 0, kCap = s7 ? emE(t, s7.t0, s7.t0 + 0.8) : 0;
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#0B0B10"/>`;
  let film = `<rect x="-640" y="-360" width="1280" height="720" fill="#F59A6A"/><rect x="-640" y="60" width="1280" height="300" fill="#7A4A3A"/><circle cx="300" cy="-100" r="110" fill="#FFE08A"/>` +
    `<g transform="translate(-120 60) scale(0.9)">${char({ goggles: 'none', patch: false, tee: true, vest: '#3A3F4E', hair: '#2B2B30', x: 0, y: 0, s: 0.8, t, ex: emEx('결심'), pose: A2.pose({ hL: [120, 260], hR: [280, 200], reach: { L: 1.2, R: 1.2 } }) })}</g>`;
  if (kM > 0) film += `<g transform="translate(60 ${f1(-360 - 40 + 200 * kM)})"><rect x="-6" y="-400" width="12" height="400" fill="#555"/><rect x="-70" y="-10" width="140" height="56" rx="28" fill="#6E6E6E" stroke="#141414" stroke-width="5"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${-60 + i * 22} 0 v40" stroke="#888" stroke-width="5"/>`).join('')}</g>`;
  if (kS > 0 && kS < 1) film += char({ goggles: 'none', patch: false, tee: true, vest: '#2B2B30', x: lerp(-760, 760, kS), y: 380, s: 0.55, t, pose: walkPose(t * 9, 0.8), ex: emEx('기본'), headFx: `<rect x="120" y="60" width="160" height="40" rx="10" fill="#2B2B30"/>` });
  g += `<g transform="translate(960 470) scale(${f1(1 - 0.35 * kCap)})"><defs><clipPath id="emFilm"><rect x="-640" y="-360" width="1280" height="720"/></clipPath></defs><g clip-path="url(#emFilm)">${film}</g><rect x="-640" y="-360" width="1280" height="720" fill="none" stroke="#2B2B30" stroke-width="16"/>` +
    (crack > 0 ? `<g stroke="#fff" stroke-width="6" fill="none" opacity="${f1(crack * (1 - kCap))}">${Array.from({ length: 7 }, (_, i) => { const an = i * 0.9 + 0.2; return `<path d="M100 -60 L${f1(100 + Math.cos(an) * 300)} ${f1(-60 + Math.sin(an) * 240)}"/>`; }).join('')}</g>` : '') + `</g>`;
  if (kCap > 0) g += `<g opacity="${f1(kCap)}" transform="translate(960 900) scale(0.5)">${emCapsule(t, 0, 0, 1)}</g>`;
  return { g, cam: [960, 540, 1.0] }; };
// 3인칭 CCTV: 컴컴한 방, 구부정한 제로, 얼굴의 푸른빛 → 화들짝, 폰을 내려놓음
EM.emcctv = (t, lt, a) => { const s0 = emS0('emcctv'), u = t - s0, out = emE(u, 0.3, 2.6), s10 = emLine('s10'), tJ = s10 ? emAt('s10', '마주', 0.3) + 0.2 : 1e9, tDown = s10 ? emAt('s10', '내려놓', 0.85) - 0.5 : 1e9, jolt = A2.actK(t, tJ, 0.2, { antic: 0.05, anticAmt: 0.1, over: 0.4, settle: 0.4 }), down = clamp((t - tDown) / 0.5, 0, 1);
  let g = emBedroom(t);
  const pose = down > 0 ? A2.pose({ hL: [178, lerp(318, 400, down)], hR: [222, lerp(318, 400, down)], dy: 40 }) : A2.pose({ hL: [178, 318], hR: [222, 318], dy: 52 + 6 * Math.sin(t * 2) });
  g += emZ({ t, seed: 9, x: 880, y: 860 - (t > tJ ? 12 * clamp(jolt, 0, 1.4) : 0), s: 0.9, night: true, pose, rot: t > tJ ? -2 : -10, tilt: t > tJ ? 0 : 10, headDy: t > tJ ? 0 : 12, look: t > tJ ? [0.7, -0.6] : [0.05, 0.75], turn: t > tJ ? 0.3 : 0,
    ex: emEx(t > tDown ? 'z민망' : (t > tJ ? '놀람' : 'z멍')), holdR: down < 1 ? { svg: `<rect x="-26" y="-58" width="52" height="92" rx="10" fill="#1A1E28" stroke="#05080F" stroke-width="5"/>`, rot: 0 } : null });
  g += `<path d="M420 760 Q700 700 1000 720 Q1250 730 1400 780 L1400 920 L420 920 Z" fill="#5A4A86" stroke="#2A2238" stroke-width="6"/>`;
  if (down >= 1) g += `<rect x="960" y="726" width="92" height="40" rx="8" fill="#1A1E28" transform="rotate(-6 1000 746)"/>`;
  else g += `<ellipse cx="880" cy="560" rx="220" ry="200" fill="url(#emPhone)" opacity=".95"/>`;
  // CCTV 테두리 · REC · 시각(줌아웃되면서 보임)
  const k = out;
  const over = k > 0.2 ? `<g opacity="${f1(k)}"><rect x="40" y="40" width="1840" height="1000" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="60 1780 60 0" opacity=".7"/>` +
    `<path d="M40 120 V40 H120 M1800 40 H1880 V120 M40 960 V1040 H120 M1880 960 V1040 H1800" stroke="#fff" stroke-width="8" fill="none"/><circle cx="110" cy="110" r="14" fill="#FF3B3B" opacity="${f1(0.4 + 0.6 * (Math.sin(t * 5) > 0 ? 1 : 0))}"/>` +
    `<text x="140" y="122" font-family="${FONT}" font-weight="900" font-size="38" fill="#fff">REC</text><text x="1840" y="122" text-anchor="end" font-family="${FONT}" font-weight="800" font-size="34" fill="#fff">02:13</text>` +
    `<rect x="0" y="0" width="1920" height="1080" fill="#9AB0C8" opacity=".08"/></g>` : '';
  return { g, cam: [lerp(880, 960, k), lerp(560, 520, k), lerp(2.0, 0.95, k)], over }; };
// 해법 02: 실패할 수 있는 선택 / 스스로 만드는 경험 기계(별점 블록으로 캡슐을 쌓는다)
EM.emfail = (t, lt, a) => { const s0 = emS0('emfail'), s12 = emLine('s12'), kB = s12 ? emE(t, s12.t0 + 0.2, s12.t1) : 0;
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#FDF2DC"/><rect x="-400" y="900" width="2720" height="500" fill="#E8D2A8"/>`;
  if (!s12 || t < s12.t0) { const k = emE(t, s0 + 0.2, s0 + 0.8); g += emCard(960, 470, 760, 300, '실패할 수도 있는 선택', 'sun', { k, iconS: 1.2, fs: 52, bg: '#FFF1C8' }); return { g, cam: [960, 540, 1.0] }; }
  const n = Math.floor(14 * kB);
  for (let i = 0; i < 14; i++) { const ang = Math.PI * (0.05 + 0.9 * i / 13), x = 960 - Math.cos(ang) * 360, y = 900 - Math.sin(ang) * 380; if (i < n) g += `<g transform="translate(${f1(x)} ${f1(y)}) scale(1.4)">${EM_ICON2.star48}</g>`; }
  g += emOf(t, 960, 900, 0.82, emZ, { seed: 19, ex: emEx('z기본'), look: [Math.sin(t * 2) * 0.7, -0.3], pose: A2.pose({ hL: [130, lerp(320, 200, Math.abs(Math.sin(t * 3)))], hR: [270, lerp(200, 320, Math.abs(Math.sin(t * 3)))], reach: { L: 1.2, R: 1.2 } }) });
  return { g, cam: [960, 600, 1.05] }; };
// 별점 4.8 · 리뷰 · 결말 요약 팝업 + '보장된 만족' 장바구니
EM.emreview = (t, lt, a) => { const s0 = emS0('emreview'), s13 = emLine('s13'), s14 = emLine('s14');
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#EEF2F7"/><rect x="-400" y="900" width="2720" height="500" fill="#D6DCE4"/>`;
  const k1 = s13 ? emE(t, emAt('s13', '별점', 0.3) - 0.2, emAt('s13', '별점', 0.3) + 0.3) : 0, k2 = s13 ? emE(t, emAt('s13', '리뷰', 0.45), emAt('s13', '리뷰', 0.45) + 0.4) : 0, k3 = s13 ? emE(t, emAt('s13', '요약', 0.85) - 0.3, emAt('s13', '요약', 0.85) + 0.2) : 0;
  g += emPopup(560, 300, 380, 200, `<g transform="translate(-110 20) scale(1.3)">${EM_ICON2.star48}</g><text x="40" y="44" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="74" fill="#1E2A4A">4.8</text>`, k1, -4);
  g += emPopup(1360, 280, 420, 220, [0, 1, 2].map(i => `<rect x="-170" y="${-40 + i * 50}" width="340" height="30" rx="8" fill="#EEF2F7"/><g transform="translate(-140 ${-25 + i * 50}) scale(0.5)">${EM_ICON2.star48}</g>`).join('') + `<text x="160" y="100" text-anchor="end" font-family="${FONT}" font-weight="800" font-size="24" fill="#6B7280">리뷰 128개</text>`, k2, 3);
  g += emPopup(960, 620, 440, 180, `<text x="0" y="0" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="40" fill="#C0392B">결말 요약</text><text x="0" y="52" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="26" fill="#6B7280">3분이면 다 봄</text>`, k3, -2);
  if (s14 && t > s14.t0) { const kB = emE(t, s14.t0 + 0.2, s14.t0 + 0.8);
    g += `<g transform="translate(1500 780) scale(${f1(easeOutBack(kB))})"><path d="M-130 -60 L130 -60 L100 80 L-100 80 Z" fill="#fff" stroke="#141414" stroke-width="6"/>${[0, 1, 2].map(i => `<rect x="${-100 + i * 70}" y="-120" width="60" height="60" rx="6" fill="#FFE08A" stroke="#141414" stroke-width="4"/>`).join('')}<text x="0" y="40" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="30" fill="#1E2A4A">보장된 만족</text></g>`; }
  g += emOf(t, 400, 920, 0.8, emZ, { seed: 20, ex: emEx('z멍'), look: [0.7, -0.4], turn: 0.3 });
  return { g, cam: [960, 540, 1.0] }; };
// 팝업을 허공에 휙 치우고, 낯선 골목 식당 문을 연다(당황 + 눈 반짝)
function emAlleyBg(t) { let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#F3D9B0"/><rect x="-400" y="-300" width="2720" height="300" fill="#BFE0F0"/>`;
  g += `<rect x="-200" y="0" width="620" height="900" fill="#C99A72"/><rect x="1500" y="0" width="720" height="900" fill="#B98A62"/>`;
  for (let i = 0; i < 5; i++) g += `<path d="M420 ${100 + i * 50} Q960 ${160 + i * 50 + Math.sin(t + i) * 6} 1500 ${100 + i * 50}" fill="none" stroke="#5A4A3A" stroke-width="3"/>` + Array.from({ length: 4 }, (_, k) => `<circle cx="${560 + k * 260}" cy="${140 + i * 50 + Math.sin(t * 1.3 + k) * 4}" r="12" fill="#FFB547" opacity=".85"/>`).join('');
  g += `<rect x="760" y="300" width="420" height="600" fill="#8A5A3A"/><rect x="740" y="250" width="460" height="80" rx="10" fill="#F4E6C8" stroke="#5A3A2A" stroke-width="6"/><text x="970" y="306" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="44" fill="#5A3A2A">처음 보는 집</text>`;
  g += `<rect x="-400" y="900" width="2720" height="500" fill="#9A8A78"/>`; return g; }
EM.emalley = (t, lt, a) => { const s0 = emS0('emalley'), u = t - s0, tSw = s0 + 0.6, sw = A2.actK(t, tSw, 0.3, { antic: 0.15, anticAmt: 0.2 }), gone = clamp((t - tSw - 0.1) / 0.5, 0, 1), tDoor = emAt('s15', '열어', 0.4) - 0.2, door = emE(t, tDoor, tDoor + 0.7);
  const W = { x0: 300, x1: 820, t0: emAt('s15', '골목', 0.7) - 0.6, t1: emAt('s15', '골목', 0.7) + 1.4, s: 0.82, gait: 'zero' }, q = t > W.t0 ? moWalk(t, W) : null;
  let g = emAlleyBg(t) + `<rect x="${f1(780)}" y="320" width="${f1(380 * (1 - 0.8 * door))}" height="580" fill="#5A3A2A" stroke="#3A2418" stroke-width="6"/>` + (door > 0 ? `<rect x="${f1(780 + 380 * (1 - 0.8 * door))}" y="320" width="${f1(304 * door)}" height="580" fill="#FFE3A8" opacity=".9"/>` : '');
  [[560, 300, '★ 4.8'], [1360, 280, '결말 요약'], [960, 620, '리뷰 128']].forEach(([x, y, s], i) => { if (gone >= 1) return; g += emPopup(x - 1400 * gone * (1 + i * 0.3), y - 200 * gone, 300, 140, `<text x="0" y="20" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="40" fill="#1E2A4A">${s}</text>`, 1, -30 * gone); });
  const x = q ? q.x : 300, pose = q && q.moving ? q.pose : (t < tSw + 0.8 ? emSwipePose(clamp(sw, 0, 1)) : P['서기']);
  g += emOf(t, x, 920, 0.82, emZ, { seed: 21, pose, rot: q ? q.rot : 0, turn: q ? q.turn : 0.2, handR: t < tSw + 0.8 ? 'open' : undefined, ex: emEx(door > 0.5 ? 'z반짝' : (q && q.moving ? 'z당황' : 'z히죽')), look: [0.7, -0.2] });
  return { g, cam: [lerp(800, 960, emE(u, 1, 4)), 560, 1.05] }; };
// "어, 여기 별로네?" → 그런데 묘하게 생생해진다(색이 살아남)
EM.emeat = (t, lt, a) => { const s0 = emS0('emeat'), s17 = emLine('s17'), kV = s17 ? emE(t, emAt('s17', '깨우', 0.55) - 0.3, emAt('s17', '깨우', 0.55) + 0.8) : 0;
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#E8C9A0"/><rect x="-400" y="760" width="2720" height="700" fill="#B98A62"/>` + `<rect x="1400" y="200" width="300" height="200" fill="#FFF1D6" stroke="#8A6A4A" stroke-width="8"/><text x="1550" y="320" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="40" fill="#5A3A2A">오늘의 국</text>`;
  const meh = !s17 || t < s17.t0 + 0.6;
  g += emZ({ t, seed: 22, x: 960, y: 868, s: 0.9, pose: A2.pose({ hL: [130, 420], hR: [270, 420], dy: 14 }), ex: emEx(meh ? 'z민망' : (kV > 0.5 ? 'z반짝' : 'z의심')), look: [0, 0.4], tilt: meh ? 6 : 0 });
  g += `<rect x="500" y="770" width="920" height="36" rx="10" fill="#8A5A3A" stroke="#4A2E1E" stroke-width="5"/><rect x="540" y="806" width="840" height="300" fill="#6E4630"/><g transform="translate(960 748) scale(0.8)"><ellipse cx="0" cy="20" rx="120" ry="30" fill="#fff" stroke="#141414" stroke-width="5"/><path d="M-110 20 Q0 90 110 20" fill="#fff" stroke="#141414" stroke-width="5"/><ellipse cx="0" cy="20" rx="100" ry="20" fill="#C98A4A"/>` +
    `${[0, 1].map(i => { const k = (t * 0.5 + i * 0.5) % 1; return `<path d="M${-20 + i * 40} ${f1(-10 - k * 80)} q14 -20 0 -40" fill="none" stroke="#fff" stroke-width="6" opacity="${f1(1 - k)}"/>`; }).join('')}</g>`;
  g += `<rect x="-400" y="-300" width="2720" height="1680" fill="#8A8A8A" opacity="${f1(0.28 * (1 - kV))}"/>`;
  if (kV > 0) g += Array.from({ length: 10 }, (_, i) => gfTwinkle(t, 760 + i * 44, 420 + stR(i, 2) * 200, 14 * kV, i, '#FFE14A')).join('');
  return { g, cam: [960, 600, 1.2] }; };
// 해법 03: '기분' → '이야기' / 기계는 한 줄도 못 남김 / 질문 카드
EM.emstory = (t, lt, a) => { const s0 = emS0('emstory'), s19 = emLine('s19'), s20 = emLine('s20'), s21 = emLine('s21');
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#FFF6E6"/><rect x="-400" y="900" width="2720" height="500" fill="#EAD9B8"/>`;
  if (s19 && t > s19.t0 - 0.15 && (!s20 || t < s20.t0 - 0.15)) {   // 기계가 내놓는 빈 종이
    const k = emE(t, s19.t0, s19.t0 + 1.2);
    g += `<g transform="translate(760 640) scale(0.55)">${emCapsule(t, 0, 0, 1)}</g><g transform="translate(1260 ${f1(700 - 260 * k)})"><rect x="-160" y="-200" width="320" height="400" fill="#fff" stroke="#141414" stroke-width="5"/><text x="0" y="0" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="34" fill="#C9C2B2">(빈 페이지)</text></g>`;
    return { g, cam: [960, 560, 1.0] }; }
  if (s20 && t > s20.t0 - 0.15) {   // 공책 위 질문
    const k = s21 ? emE(t, s21.t0, s21.t0 + 0.8) : 0;
    g += `<g transform="translate(960 500) rotate(-2)"><rect x="-460" y="-300" width="920" height="600" rx="16" fill="#fff" stroke="#141414" stroke-width="6"/>${Array.from({ length: 8 }, (_, i) => `<path d="M-420 ${-220 + i * 66} H420" stroke="#CFE0F0" stroke-width="3"/>`).join('')}<path d="M-380 -300 V300" stroke="#F2A0A0" stroke-width="4"/>` +
      `<g opacity="${f1(k)}"><text x="0" y="-60" text-anchor="middle" font-family="${emSerif}" font-weight="700" font-size="50" fill="#1E2A4A">한 달 뒤에 들려줄</text><text x="0" y="20" text-anchor="middle" font-family="${emSerif}" font-weight="700" font-size="50" fill="#1E2A4A">이야기가 남을까?</text></g></g>`;
    g += emOf(t, 1560, 940, 0.8, emZ, { seed: 23, ex: emEx('z의심'), look: [-0.8, -0.3], turn: -0.4, pose: A2.pose({ hL: P['서기'].hL, hR: [250, 300] }), armFront: 'R' });
    return { g, cam: [1060, 540, 1.0] }; }
  return { g: g + emPairCards(t, s0, emLine('s18'), a, { title: '기분', icon: 'sun' }, { title: '이야기', icon: 'heart', key: '이야기' }), cam: [960, 540, 1.0] }; };
// 화면 분할: 왼쪽(쇼츠 3시간 → 시간이 모래처럼 증발) vs 오른쪽(젖은 날 · 태운 날 → 폴라로이드로 쌓임)
function emPolaroid(x, y, rot, scene, k) { if (k <= 0) return ''; return `<g transform="translate(${f1(x)} ${f1(y - 60 * (1 - k))}) rotate(${rot}) scale(${f1(easeOutBack(clamp(k, 0, 1)) * 0.9)})"><rect x="-130" y="-150" width="260" height="300" fill="#fff" stroke="#141414" stroke-width="5"/><g transform="translate(0 -30)"><defs><clipPath id="emPol${(x | 0)}"><rect x="-110" y="-100" width="220" height="200"/></clipPath></defs><g clip-path="url(#emPol${(x | 0)})">${scene}</g></g></g>`; }
EM.emsplit = (t, lt, a) => { const s0 = emS0('emsplit'), s23 = emLine('s23'), u = t - s0;
  let g = `<rect x="-400" y="-300" width="1360" height="1680" fill="#1A1E30"/><rect x="960" y="-300" width="1360" height="1680" fill="#FFF3DC"/><path d="M960 -300 V1380" stroke="#141414" stroke-width="10"/>`;
  // 왼쪽: 침대 + 폰 빛, 모래시계 모래가 알갱이로 증발
  g += `<rect x="120" y="700" width="700" height="200" rx="24" fill="#3A3150"/>` + emZ({ t, seed: 9, x: 470, y: 820, s: 0.62, night: true, pose: A2.pose({ hL: [178, 318], hR: [222, 318], dy: 40 }), ex: emEx('z멍'), look: [0, 0.8] }) + `<ellipse cx="470" cy="590" rx="150" ry="130" fill="url(#emPhone)"/>`;
  g += `<g transform="translate(470 290)"><path d="M-70 -110 H70 L10 0 L70 110 H-70 L-10 0 Z" fill="#E8F0FF" fill-opacity=".25" stroke="#BFD0F0" stroke-width="6"/><path d="M${f1(-50 + 40 * clamp(u / 8, 0, 1))} -90 H${f1(50 - 40 * clamp(u / 8, 0, 1))} L0 -10 Z" fill="#E8C878"/></g>`;
  g += Array.from({ length: 30 }, (_, i) => { const k = ((u * 0.5 + stR(i, 1)) % 1); return `<circle cx="${f1(470 + (stR(i, 2) - 0.5) * 300 + k * 120)}" cy="${f1(260 - k * 300)}" r="${f1(5 * (1 - k))}" fill="#E8C878" opacity="${f1(1 - k)}"/>`; }).join('');
  g += `<text x="480" y="120" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="44" fill="#9AB0E0" opacity="${f1(1 - clamp((u - 4) / 3, 0, 1))}">3시간</text>`;
  // 오른쪽: 비 맞아 쫄딱 · 태운 프라이팬 → 폴라로이드
  if (s23) { const kR = emE(t, emAt('s23', '젖은', 0.3) - 0.4, emAt('s23', '젖은', 0.3) + 0.3), kP = emE(t, emAt('s23', '태워', 0.55) - 0.4, emAt('s23', '태워', 0.55) + 0.3), kS = emE(t, emAt('s23', '진짜', 0.9) - 0.4, emAt('s23', '진짜', 0.9) + 0.4);
    const rain = `<rect x="-110" y="-100" width="220" height="200" fill="#8FA8C8"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${-100 + i * 14} ${f1(-100 + ((t * 300 + i * 40) % 200))} l-6 18" stroke="#fff" stroke-width="3"/>`).join('')}` + char({ goggles: 'none', patch: false, tee: true, vest: EM_TEE, x: 0, y: 140, s: 0.36, t, sweat: true, ex: emEx('z당황'), pose: walkPose(t * 8, 0.8) });
    const pan = `<rect x="-110" y="-100" width="220" height="200" fill="#F4E0C0"/><ellipse cx="0" cy="40" rx="80" ry="24" fill="#2B2B30"/><path d="M80 40 H150" stroke="#2B2B30" stroke-width="14"/><ellipse cx="0" cy="36" rx="54" ry="14" fill="#141414"/>${[0, 1, 2].map(i => `<circle cx="${-30 + i * 30}" cy="${f1(-10 - ((t * 40 + i * 30) % 80))}" r="${18}" fill="#8A8A8A" opacity=".6"/>`).join('')}`;
    g += emPolaroid(1260, 420, -6, rain, kR) + emPolaroid(1580, 460, 7, pan, kP);
    if (kS > 0) g += `<g opacity="${f1(kS)}"><rect x="1240" y="740" width="420" height="80" rx="16" fill="#FFD84A" stroke="#141414" stroke-width="5"/><text x="1450" y="794" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="40" fill="#3A2A00">진짜 이야기</text></g>`; }
  return { g, cam: [960, 540, 1.0] }; };
// 폴라로이드를 들고 캡슐에서 걸어 나와 햇빛 드는 문으로
EM.emwalkout = (t, lt, a) => { const s0 = emS0('emwalkout'), W = { x0: 620, x1: 1380, t0: emAt('s24', '이야기가', 0.5) - 0.3, t1: emAt('s24', '이야기가', 0.5) + 3.4, s: 0.82, gait: 'zero' }, q = moWalk(t, W);
  let g = emRoom(t, { spot: 0.4 }) + emCapsule(t, 560, 760, 0.7, { lid: 1 }) + `<rect x="1400" y="360" width="260" height="540" fill="#FFE9C2"/><rect x="1400" y="360" width="260" height="540" fill="url(#emWarm)" opacity=".8"/><path d="M1400 900 L1300 1080 L1800 1080 L1660 900 Z" fill="#FFE2B0" opacity=".35"/>`;
  const pol = { svg: `<g transform="rotate(-10)"><rect x="-26" y="-30" width="52" height="60" fill="#fff" stroke="#141414" stroke-width="4"/><rect x="-20" y="-24" width="40" height="34" fill="#8FA8C8"/><rect x="-18" y="-36" width="52" height="60" fill="#fff" stroke="#141414" stroke-width="4" transform="rotate(14)"/></g>`, rot: 0 };
  g += emOf(t, q.x, 920, 0.82, emZ, { seed: 24, pose: q.pose, rot: q.rot, turn: q.turn, ex: emEx('z빵긋'), holdR: pol });
  return { g, cam: [lerp(800, 1180, emE(t, W.t0, W.t1)), 560, 1.05] }; };

/* =================== 클라이맥스 =================== */
// 모든 소품이 사라지고 깊은 남색 배경, 제로 단독 클로즈업. 핵심 문장 전 1.5초 무음(build_em.py에서)
EM.emclimax = (t, lt, a) => { const s0 = emS0('emclimax'), u = t - s0, c2 = emLine('c2'), c5 = emLine('c5'), shine = c2 ? emE(t, c2.t0 - 0.2, c2.t0 + 1.2) : 0, dawn = c5 ? emE(t, c5.t0, c5.t1 + 0.5) : 0;
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#0B1534"/><circle cx="960" cy="500" r="${f1(520 + 40 * Math.sin(t * 0.8))}" fill="#1E2E66" opacity=".8" filter="url(#emBlur)"/>`;
  g += `<rect x="-400" y="-300" width="2720" height="1680" fill="#F6B37A" opacity="${f1(0.28 * dawn)}"/>`;
  if (shine > 0) g += `<circle cx="960" cy="470" r="${f1(260 + 60 * shine)}" fill="url(#emWarm)" opacity="${f1(0.55 * shine)}"/>`;
  g += emDust(t, 30, 300, 1620, 100, 1000, '#CFE0FF', 12);
  g += emZ({ t, seed: 25, x: 960, y: 1090, s: 1.32, ex: emEx(shine > 0.5 ? '결심' : 'z기본'), look: [0, 0], still: false });
  return { g, cam: [960, 540, 1.0 + 0.06 * clamp(u / 30, 0, 1)] }; };

/* =================== 엔딩 =================== */
// 제로 시점: 폰 화면이 '탁' 꺼지고, 검은 화면에 얼굴이 희미하게 비친다
EM.emoff = (t, lt, a) => { const s0 = emS0('emoff'), tOff = emAt('x1', '꺼보', 0.8) - 0.05, off = t > tOff, breathe = Math.sin(t * 1.2) * 4;
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="${off ? '#0A0C12' : '#0A0F1C'}"/>`;
  if (!off) g += `<ellipse cx="960" cy="520" rx="700" ry="520" fill="url(#emPhone)" opacity=".5"/>`;
  let scr = off ? `<rect x="-200" y="-370" width="400" height="740" fill="#050608"/><g opacity=".16" transform="translate(0 -40) scale(0.9)"><circle cx="0" cy="0" r="120" fill="#fff"/><path d="M-44 -10 q14 -10 28 0 M16 -10 q14 -10 28 0" stroke="#000" stroke-width="8" fill="none"/><path d="M-30 50 Q0 64 30 50" stroke="#000" stroke-width="8" fill="none"/></g>` +
    `<path d="M-200 -370 L-40 -370 L-200 -120 Z" fill="#fff" opacity=".06"/>` : `<g transform="translate(0 ${f1(-((t * 300) % 690))})">${[0, 1, 2].map(k => `<g transform="translate(0 ${k * 690})">${emFeedCard(k + 3, t)}</g>`).join('')}</g>`;
  g += `<g transform="translate(960 ${f1(520 + breathe)}) rotate(-3)"><rect x="-240" y="-420" width="480" height="840" rx="56" fill="#11141C" stroke="#05080F" stroke-width="8"/><defs><clipPath id="emScr2"><rect x="-200" y="-370" width="400" height="740" rx="24"/></clipPath></defs><g clip-path="url(#emScr2)">${scr}</g></g>`;
  if (t > tOff && t < tOff + 0.12) g += `<rect x="-400" y="-300" width="2720" height="1680" fill="#fff" opacity=".25"/>`;
  g += `<path d="M380 1180 Q560 980 690 860" fill="none" stroke="#141414" stroke-width="96" stroke-linecap="round"/><path d="M380 1180 Q560 980 690 860" fill="none" stroke="${EM_TEE}" stroke-width="80" stroke-linecap="round"/>` +
    `<path d="M1540 1180 Q1360 980 1230 860" fill="none" stroke="#141414" stroke-width="96" stroke-linecap="round"/><path d="M1540 1180 Q1360 980 1230 860" fill="none" stroke="${EM_TEE}" stroke-width="80" stroke-linecap="round"/>` +
    `<circle cx="708" cy="${f1(820 + breathe)}" r="64" fill="#fff" stroke="#141414" stroke-width="10"/><circle cx="1212" cy="${f1(820 + breathe)}" r="64" fill="#fff" stroke="#141414" stroke-width="10"/>`;
  return { g, cam: [960, 540, 1.0 + 0.04 * clamp((t - s0) / 8, 0, 1)] }; };
// 창문을 열어 아침 햇살과 바람(뒷모습) → 마지막 질문만 남기고 5초 여운
EM.emwindow = (t, lt, a) => { const s0 = emS0('emwindow'), u = t - s0, open = emE(u, 1.2, 2.6), x7 = emLine('x7'), fadeQ = x7 ? emE(t, x7.t0 - 0.5, x7.t0 + 0.8) : 0;
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#3A3448"/><rect x="-400" y="860" width="2720" height="600" fill="#2E2838"/>`;
  g += `<rect x="560" y="140" width="800" height="600" fill="#FFE9C2"/><rect x="560" y="140" width="800" height="600" fill="#BFE6FF" opacity="${f1(0.6 * open)}"/><circle cx="1180" cy="300" r="90" fill="#FFF4D0" opacity="${f1(open)}"/>`;
  g += `<path d="M560 140 L${f1(960 - 360 * open)} 160 L${f1(960 - 360 * open)} 720 L560 740 Z" fill="#6A7A9A" stroke="#2A2238" stroke-width="8"/><path d="M1360 140 L${f1(960 + 360 * open)} 160 L${f1(960 + 360 * open)} 720 L1360 740 Z" fill="#6A7A9A" stroke="#2A2238" stroke-width="8"/>`;
  const fl = Math.sin(t * 2.2) * 20 * open;
  g += `<path d="M480 100 Q${f1(520 + fl)} 420 ${f1(500 + fl * 1.5)} 820 L420 820 Q440 420 400 100 Z" fill="#E8D8C8" opacity=".9"/><path d="M1440 100 Q${f1(1400 - fl)} 420 ${f1(1420 - fl * 1.5)} 820 L1500 820 Q1480 420 1520 100 Z" fill="#E8D8C8" opacity=".9"/>`;
  g += `<path d="M560 740 L360 1080 L1560 1080 L1360 740 Z" fill="#FFE2B0" opacity="${f1(0.4 * open)}"/><circle cx="960" cy="440" r="${f1(600 * open)}" fill="url(#emWarm)" opacity="${f1(0.6 * open)}"/>`;
  g += Array.from({ length: 14 }, (_, i) => { const k = ((u * 0.3 + stR(i, 1)) % 1); return `<circle cx="${f1(560 + stR(i, 2) * 800 + k * 200)}" cy="${f1(200 + stR(i, 3) * 500)}" r="${f1(3 + stR(i, 4) * 3)}" fill="#fff" opacity="${f1(open * (1 - k))}"/>`; }).join('');
  const reach = emE(u, 0.4, 1.2), sill = emE(u, 2.4, 3.2);
  const bp = A2.pose({ hL: [lerp(lerp(150, 96, reach), 40, sill), lerp(lerp(330, 286, reach), 322, sill)], hR: [lerp(lerp(250, 304, reach), 360, sill), lerp(lerp(330, 286, reach), 322, sill)], reach: { L: 1.4, R: 1.4 } });
  g += emZ({ t, seed: 26, x: 960, y: 1000, s: 1.05, still: true, pose: bp, ex: emEx('기본') });
  // 뒷모습: 얼굴 없는 뒤통수로 덮는다(char는 앞모습만 그림)
  g += `<g transform="translate(960 1000) scale(1.05) translate(-200 -560) translate(0 ${f1(bp.dy || 0)})"><ellipse cx="200" cy="170" rx="118" ry="112" fill="#fff"/><g clip-path="url(#headClip)"><ellipse cx="200" cy="262" rx="150" ry="58" fill="#D5E2EE"/></g><ellipse cx="200" cy="170" rx="118" ry="112" fill="none" stroke="#141414" stroke-width="8"/></g>`;
  g += `<rect x="-400" y="-300" width="2720" height="1680" fill="#0B1020" opacity="${f1(0.75 * fadeQ)}"/>`;
  return { g, cam: [960, 520, 1.0 + 0.08 * clamp(u / 12, 0, 1)] }; };
