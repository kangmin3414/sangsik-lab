/* 경험 기계 편 — 장면 3: 해결책(마술 깨기) + 클라이맥스 + 엔딩. emgf.js · emgf2.js 다음에 읽는다. (2026-12-10: 장면은 emv2b.js로 옮기고 여기엔 도우미와 폰 꺼짐 장면만 남김)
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
// 마술 깨기: 폰을 감싼 반짝이는 최면 기운이 '쨍' 깨진다
// 해법 01: 등 뒤에 떠 있는 카메라
function emCamera(x, y, s, t) { return `<g transform="translate(${f1(x)} ${f1(y + Math.sin(t * 1.5) * 10)}) scale(${s})"><rect x="-90" y="-60" width="180" height="120" rx="16" fill="#2E3444" stroke="#141414" stroke-width="6"/><circle cx="-30" cy="-90" r="40" fill="#3A4256" stroke="#141414" stroke-width="6"/><circle cx="50" cy="-90" r="40" fill="#3A4256" stroke="#141414" stroke-width="6"/>` +
  `<path d="M90 -30 L150 -60 L150 60 L90 30 Z" fill="#3A4256" stroke="#141414" stroke-width="6"/><circle cx="-60" cy="-30" r="10" fill="#FF3B3B" opacity="${f1(0.5 + 0.5 * Math.sin(t * 6))}"/></g>`; }
// 영화 장면에 붐 마이크와 스태프가 끼어든다 → 몰입이 깨짐 → 그 영화 화면이 캡슐로
// 3인칭 CCTV: 컴컴한 방, 구부정한 제로, 얼굴의 푸른빛 → 화들짝, 폰을 내려놓음
// 해법 02: 실패할 수 있는 선택 / 스스로 만드는 경험 기계(별점 블록으로 캡슐을 쌓는다)
// 별점 4.8 · 리뷰 · 결말 요약 팝업 + '보장된 만족' 장바구니
// 팝업을 허공에 휙 치우고, 낯선 골목 식당 문을 연다(당황 + 눈 반짝)
function emAlleyBg(t) { let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#F3D9B0"/><rect x="-400" y="-300" width="2720" height="300" fill="#BFE0F0"/>`;
  g += `<rect x="-200" y="0" width="620" height="900" fill="#C99A72"/><rect x="1500" y="0" width="720" height="900" fill="#B98A62"/>`;
  for (let i = 0; i < 5; i++) g += `<path d="M420 ${100 + i * 50} Q960 ${160 + i * 50 + Math.sin(t + i) * 6} 1500 ${100 + i * 50}" fill="none" stroke="#5A4A3A" stroke-width="3"/>` + Array.from({ length: 4 }, (_, k) => `<circle cx="${560 + k * 260}" cy="${140 + i * 50 + Math.sin(t * 1.3 + k) * 4}" r="12" fill="#FFB547" opacity=".85"/>`).join('');
  g += `<rect x="760" y="300" width="420" height="600" fill="#8A5A3A"/><rect x="740" y="250" width="460" height="80" rx="10" fill="#F4E6C8" stroke="#5A3A2A" stroke-width="6"/><text x="970" y="306" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="44" fill="#5A3A2A">처음 보는 집</text>`;
  g += `<rect x="-400" y="900" width="2720" height="500" fill="#9A8A78"/>`; return g; }
// "어, 여기 별로네?" → 그런데 묘하게 생생해진다(색이 살아남)
// 해법 03: '기분' → '이야기' / 기계는 한 줄도 못 남김 / 질문 카드
// 화면 분할: 왼쪽(쇼츠 3시간 → 시간이 모래처럼 증발) vs 오른쪽(젖은 날 · 태운 날 → 폴라로이드로 쌓임)
function emPolaroid(x, y, rot, scene, k) { if (k <= 0) return ''; return `<g transform="translate(${f1(x)} ${f1(y - 60 * (1 - k))}) rotate(${rot}) scale(${f1(easeOutBack(clamp(k, 0, 1)) * 0.9)})"><rect x="-130" y="-150" width="260" height="300" fill="#fff" stroke="#141414" stroke-width="5"/><g transform="translate(0 -30)"><defs><clipPath id="emPol${(x | 0)}"><rect x="-110" y="-100" width="220" height="200"/></clipPath></defs><g clip-path="url(#emPol${(x | 0)})">${scene}</g></g></g>`; }
// 폴라로이드를 들고 캡슐에서 걸어 나와 햇빛 드는 문으로

/* =================== 클라이맥스 =================== */
// 모든 소품이 사라지고 깊은 남색 배경, 제로 단독 클로즈업. 핵심 문장 전 1.5초 무음(build_em.py에서)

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
