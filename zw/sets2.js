/* sets2 (st) — 세세한 배경 세트 v2 (2026-12-09 운영자: "뒷 배경에 대한 세세한 디자인도 다시 개선해 보자")
   원칙
   1) 층을 나눈다: 먼 층(하늘 · 산 · 먼 건물, 외곽선 없이 옅게) → 중간 층(건물 · 나무, 가는 외곽선) → 인물 층(굵은 외곽선) → 앞 층(화면 가장자리, 진하게).
      카메라가 움직이면 층마다 다르게 움직여 깊이가 생긴다(stLayer의 d: 0 = 고정, 1 = 인물과 같이, 1보다 크면 더 빨리).
   2) 세트는 '그 장소에서만 볼 수 있는 물건'으로 채운다(시장의 차양 · 항아리 · 비둘기, 엘리베이터의 층 표시 · 바닥 반사, 겨울 거리의 짚 감은 나무 · 김 나는 환풍구).
   3) 늘 조금씩 움직이는 것 셋 이상(구름 · 차양 · 물줄기 · 김 · 새 · 나뭇잎). 모두 시간 t만으로.
   4) 글자는 가게 이름 같은 보통 낱말만. 실제 상표 · 로고 · 종교 상징 · 국기는 넣지 않는다.
   필요: shorts/engine.js. 페이지 defs에 stDefs()를 넣는다. */

const stR = (a, b = 0) => { const x = Math.sin(a * 127.1 + b * 311.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
const stL = (w = 6, op = 1) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${op < 1 ? ` stroke-opacity="${op}"` : ''}`;
// 층: cam = { x, y, z } (화면 가운데에 올 세계 좌표와 확대). d = 깊이(0 고정 ~ 1 인물 층 ~ 1.4 앞)
const stLayer = (cam, d, g) => { const z = 1 + (cam.z - 1) * d; return `<g transform="translate(960 540) scale(${f1(z * 1000) / 1000}) translate(${f1(-960 - (cam.x - 960) * d)} ${f1(-540 - (cam.y - 540) * d)})">${g}</g>`; };

function stDefs() { return `
<linearGradient id="stSkyMed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7EC3EE"/><stop offset=".62" stop-color="#CFE9F5"/><stop offset="1" stop-color="#FCEFD6"/></linearGradient>
<linearGradient id="stSkyWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9CDE6"/><stop offset=".7" stop-color="#E3EEF4"/><stop offset="1" stop-color="#F4F2EC"/></linearGradient>
<radialGradient id="stSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF8DA" stop-opacity=".95"/><stop offset=".35" stop-color="#FFF1BE" stop-opacity=".55"/><stop offset="1" stop-color="#FFF1BE" stop-opacity="0"/></radialGradient>
<radialGradient id="stPool" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6DE" stop-opacity=".75"/><stop offset="1" stop-color="#FFF6DE" stop-opacity="0"/></radialGradient>
<radialGradient id="stWash" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#FFF7E6" stop-opacity=".85"/><stop offset=".6" stop-color="#FFF7E6" stop-opacity=".2"/><stop offset="1" stop-color="#FFF7E6" stop-opacity="0"/></radialGradient>
<linearGradient id="stSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9DA6B0"/><stop offset=".18" stop-color="#D6DCE2"/><stop offset=".45" stop-color="#B3BCC6"/><stop offset=".7" stop-color="#E2E7EC"/><stop offset="1" stop-color="#A2ABB5"/></linearGradient>
<linearGradient id="stCabin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF5DD"/><stop offset="1" stop-color="#F1DDB4"/></linearGradient>
<linearGradient id="stSpill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1CC" stop-opacity=".75"/><stop offset="1" stop-color="#FFF1CC" stop-opacity="0"/></linearGradient>
<linearGradient id="stFloorG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9CED4"/><stop offset="1" stop-color="#E4E7EA"/></linearGradient>
<linearGradient id="stReflFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>
<mask id="stReflMask" maskUnits="userSpaceOnUse" x="-2000" y="0" width="6000" height="2000"><rect x="-2000" y="890" width="6000" height="260" fill="url(#stReflFade)"/></mask>
<linearGradient id="stWarmShop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE7B8"/><stop offset="1" stop-color="#F6C98A"/></linearGradient>
<linearGradient id="stGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#CFE3EE"/><stop offset=".5" stop-color="#E9F2F6"/><stop offset="1" stop-color="#BFD6E3"/></linearGradient>
<linearGradient id="stAir" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3DA" stop-opacity="0"/><stop offset="1" stop-color="#FFE2B0" stop-opacity=".22"/></linearGradient>
<radialGradient id="stVig" cx=".5" cy=".5" r=".75"><stop offset=".62" stop-color="#1B1408" stop-opacity="0"/><stop offset="1" stop-color="#1B1408" stop-opacity=".26"/></radialGradient>`; }

/* ---------- 공통 조각 ---------- */
const stCloud = (x, y, s, op = 1, c = '#fff') => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})" opacity="${op}"><path d="M-120 20 Q-130 -20 -86 -28 Q-80 -70 -30 -66 Q0 -100 44 -70 Q96 -80 104 -34 Q146 -26 130 20 Z" fill="${c}"/><path d="M-112 18 Q0 34 124 18" fill="none" stroke="#C9DCEA" stroke-width="10" stroke-linecap="round" opacity=".55"/></g>`;
const stBird = (x, y, s, t, ph = 0) => { const w = Math.sin(t * 9 + ph) * 10; return `<path transform="translate(${f1(x)} ${f1(y)}) scale(${s})" d="M-22 ${f1(-w * 0.4)} Q-10 ${f1(-10 - w)} 0 0 Q10 ${f1(-10 - w)} 22 ${f1(-w * 0.4)}" fill="none" stroke="#3C4450" stroke-width="5" stroke-linecap="round"/>`; };
const stShadow = (x, y, rx, op = 0.18) => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(rx * 0.16)}" fill="#3A2A10" opacity="${op}"/>`;

/* ============ 1. 아테네 시장(아고라) — 2,300여 년 전, 맑은 낮 ============ */
const ST_TERRA = '#C8694A', ST_STONE = '#EFE6D3', ST_STONE2 = '#D9CCB2';
function stAmphora(x, y, s, c = '#C97A4E', band = '#3A2A20', rot = 0) {
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${rot}) scale(${s})"><path d="M-14 -118 L14 -118 L12 -100 Q46 -86 48 -46 Q48 -6 18 18 L8 40 L-8 40 L-18 18 Q-48 -6 -48 -46 Q-46 -86 -12 -100 Z" fill="${c}" ${stL(5)}/>` +
    `<path d="M-12 -104 Q-34 -104 -36 -84 M12 -104 Q34 -104 36 -84" fill="none" ${stL(5)}/><path d="M-44 -54 Q0 -42 44 -54" fill="none" stroke="${band}" stroke-width="7"/><path d="M-40 -30 Q0 -20 40 -30" fill="none" stroke="${band}" stroke-width="4"/>` +
    `<path d="M-26 -78 Q-34 -52 -26 -20" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".35"/></g>`;
}
function stBasket(x, y, s, fruit = '#4A3A5A', n = 9) { let f = ''; for (let i = 0; i < n; i++) f += `<circle cx="${f1(-30 + (i % 5) * 15 + (i > 4 ? 7 : 0))}" cy="${i > 4 ? -30 : -18}" r="9" fill="${fruit}" ${stL(3)}/>`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${f}<path d="M-46 -18 L46 -18 L36 14 L-36 14 Z" fill="#C9A56A" ${stL(5)}/><path d="M-40 -6 H40 M-38 4 H38" stroke="#8A6A3A" stroke-width="3"/></g>`; }
function stBread(x, y, s) { return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><ellipse cx="0" cy="-12" rx="34" ry="18" fill="#E0A55E" ${stL(5)}/><path d="M-18 -20 l8 10 M-2 -24 l8 10 M14 -22 l8 10" stroke="#9A6A30" stroke-width="4" stroke-linecap="round"/></g>`; }
// 시장 좌판: 기둥 둘 + 판 + 줄무늬 차양(끝자락이 바람에 물결)
function stStall(x, y, t, o = {}) { const w = o.w || 300, A = o.a || '#D9573F', B = o.b || '#FFF4E2', top = y - 300, ph = o.ph || 0;
  let aw = `<path d="M${-w / 2 - 20} ${top} L${w / 2 + 20} ${top} L${w / 2 + 34} ${top + 60}`; const n = 7;
  for (let i = n; i >= 0; i--) { const xx = -w / 2 - 34 + (w + 68) * i / n, yy = top + 60 + Math.sin(t * 3.1 + i * 0.9 + ph) * 4; aw += ` Q${f1(xx + (w + 68) / n / 2)} ${f1(yy + 22)} ${f1(xx)} ${f1(yy)}`; }
  aw += ' Z"';
  let stripes = ''; for (let i = 0; i < 6; i++) if (i % 2) stripes += `<path d="M${f1(-w / 2 - 20 + (w + 40) * i / 6)} ${top} L${f1(-w / 2 - 20 + (w + 40) * (i + 1) / 6)} ${top} L${f1(-w / 2 - 34 + (w + 68) * (i + 1) / 6)} ${top + 64} L${f1(-w / 2 - 34 + (w + 68) * i / 6)} ${top + 64} Z" fill="${A}"/>`;
  return `<g transform="translate(${f1(x)} 0)">` +
    `<rect x="${-w / 2 - 10}" y="${top}" width="14" height="${y - top}" fill="#8A6440" ${stL(5)}/><rect x="${w / 2 - 4}" y="${top}" width="14" height="${y - top}" fill="#8A6440" ${stL(5)}/>` +
    `<path d="M${-w / 2 - 34} ${top + 64} L${w / 2 + 34} ${top + 64}" stroke="#000" stroke-width="22" opacity=".08"/>` +
    `${aw} fill="${B}" ${stL(5)}/>${stripes}${aw} fill="none" ${stL(5)}/>` +
    `<rect x="${-w / 2 - 16}" y="${y - 120}" width="${w + 32}" height="22" rx="4" fill="#B98A58" ${stL(5)}/><rect x="${-w / 2 - 6}" y="${y - 98}" width="${w + 12}" height="98" fill="#9E7148" ${stL(5)}/>` +
    `<path d="M${-w / 2 - 6} ${y - 66} H${w / 2 + 6} M${-w / 2 - 6} ${y - 34} H${w / 2 + 6}" stroke="#6E4E30" stroke-width="4"/>` + (o.goods || '') + `</g>`; }
// 기둥 늘어선 회랑(스토아)
function stStoa(x0, x1, y, t, H = 330) { const top = y - H; let g = '';
  g += `<rect x="${x0}" y="${top - 10}" width="${x1 - x0}" height="${H + 10}" fill="#7C6C58"/>`;   // 안쪽 그늘
  for (let x = x0 + 70; x < x1 - 60; x += 260) g += `<rect x="${x}" y="${top + 90}" width="70" height="${H - 90}" rx="4" fill="#5E513F"/><path d="M${x + 6} ${top + 100} V${y}" stroke="#4A3F31" stroke-width="5"/>`;   // 안쪽 문
  g += `<rect x="${x0 - 20}" y="${y - 8}" width="${x1 - x0 + 40}" height="16" fill="${ST_STONE2}" ${stL(4, 0.7)}/><rect x="${x0 - 40}" y="${y + 8}" width="${x1 - x0 + 80}" height="18" fill="#E2D6BE" ${stL(4, 0.7)}/>`;
  for (let x = x0 + 20; x < x1; x += 120) g += `<rect x="${x}" y="${top + 26}" width="42" height="${H - 34}" fill="${ST_STONE}" ${stL(4, 0.75)}/><rect x="${x + 28}" y="${top + 28}" width="12" height="${H - 38}" fill="${ST_STONE2}"/>` +
    `<path d="M${x + 11} ${top + 34} V${y - 10} M${x + 21} ${top + 34} V${y - 10}" stroke="#CDBFA4" stroke-width="2.5"/><rect x="${x - 8}" y="${top + 12}" width="58" height="16" rx="3" fill="${ST_STONE}" ${stL(4, 0.75)}/>`;
  g += `<rect x="${x0 - 30}" y="${top - 44}" width="${x1 - x0 + 60}" height="46" fill="${ST_STONE}" ${stL(4, 0.75)}/>`;
  for (let x = x0 - 20; x < x1 + 20; x += 60) g += `<rect x="${x}" y="${top - 38}" width="18" height="34" fill="#D2C3A6"/>`;
  g += `<path d="M${x0 - 60} ${top - 44} L${x0 - 10} ${top - 96} L${x1 + 10} ${top - 96} L${x1 + 60} ${top - 44} Z" fill="${ST_TERRA}" ${stL(4, 0.75)}/>`;
  for (let x = x0; x < x1; x += 34) g += `<path d="M${x} ${top - 92} L${x - 10} ${top - 48}" stroke="#A45238" stroke-width="3"/>`;
  return g; }
// 올리브 나무(은빛 초록, 뒤틀린 줄기) · 사이프러스(길쭉)
const stOlive = (x, y, s, t, c = '#9DB08A') => { const w = Math.sin(t * 1.1 + x * 0.013) * 2; return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M-10 0 Q-18 -60 4 -96 Q-14 -120 -2 -150 M4 -96 Q30 -110 34 -134" fill="none" stroke="#6E5A44" stroke-width="16" stroke-linecap="round"/>` +
  `<g transform="rotate(${f1(w)} 0 -140)">${[[-40, -170, 52], [20, -190, 58], [60, -150, 44], [-70, -140, 40], [0, -140, 46]].map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"/>`).join('')}${[[-30, -184], [28, -206], [64, -160]].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="16" fill="#fff" opacity=".16"/>`).join('')}</g></g>`; };
const stCypress = (x, y, s, c = '#4F7A52') => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M0 -260 Q34 -150 26 -20 Q0 0 -26 -20 Q-34 -150 0 -260 Z" fill="${c}"/><path d="M-6 -220 Q-16 -140 -12 -40" stroke="#fff" stroke-width="6" opacity=".12" fill="none"/></g>`;
// 흰 벽 · 붉은 기와 집(먼 마을)
const stHouse = (x, y, w, h, roof = ST_TERRA, door = '#3E6E9E', op = 1) => `<g opacity="${op}"><rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="#F4EEE2" stroke="#9A8C78" stroke-width="3"/>` +
  `<path d="M${x - 8} ${y - h} L${x + w / 2} ${y - h - h * 0.32} L${x + w + 8} ${y - h} Z" fill="${roof}" stroke="#8A4A34" stroke-width="3"/><rect x="${x + w * 0.18}" y="${y - h * 0.72}" width="${w * 0.18}" height="${h * 0.2}" fill="#5A4E40"/>` +
  `<rect x="${x + w * 0.58}" y="${y - h * 0.48}" width="${w * 0.22}" height="${h * 0.48}" fill="${door}"/></g>`;
// 디오게네스의 항아리(누운 큰 술독, 입구가 화면 쪽)
function stPithos(x, y, s = 1, o = {}) { return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">` + stShadow(0, 8, 230, 0.22) +
  `<path d="M-200 -30 Q-210 -150 -60 -180 Q90 -200 190 -150 Q230 -110 220 -60 Q210 -10 150 4 Q0 20 -140 8 Q-196 0 -200 -30 Z" fill="#C4673F" ${stL(7)}/>` +
  `<path d="M-120 -170 Q-100 -90 -110 6 M40 -192 Q60 -100 44 14" fill="none" stroke="#3A2418" stroke-width="7"/><path d="M-150 -160 Q-60 -186 30 -186" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".22"/>` +
  `<path d="M-60 -120 Q-30 -130 0 -120 M90 -150 Q120 -150 140 -136" fill="none" stroke="#8E4428" stroke-width="5" stroke-linecap="round"/>` +
  `<ellipse cx="-196" cy="-86" rx="46" ry="92" fill="#B45A36" ${stL(7)}/><ellipse cx="-192" cy="-86" rx="30" ry="72" fill="#2A1A12"/><path d="M-210 -40 Q-180 -20 -150 -8 L-160 16 Q-196 0 -214 -24 Z" fill="#A89A7C" ${stL(4)}/>` +
  (o.bowl ? `<path d="M-250 2 Q-230 26 -206 2 Z" fill="#8A6440" ${stL(4)}/>` : '') + `</g>`; }
// 개(디오게네스 곁, 엎드려 꼬리)
function stDog(x, y, s, t, o = {}) { const wag = Math.sin(t * 8) * 18, ear = Math.sin(t * 1.7) * 3, blink = (t % 3.7) < 0.12;
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${o.flip ? -s : s} ${s})">` + stShadow(0, 4, 90, 0.2) +
    `<g transform="rotate(${f1(wag)} 70 -28)"><path d="M70 -28 Q104 -44 118 -66" fill="none" ${stL(14)}/><path d="M70 -28 Q104 -44 118 -66" fill="none" stroke="#D9B07A" stroke-width="7" stroke-linecap="round"/></g>` +
    `<path d="M-70 -8 Q-80 -54 -30 -58 L60 -58 Q90 -54 84 -10 Q80 4 60 4 L-60 4 Q-70 2 -70 -8 Z" fill="#D9B07A" ${stL(6)}/><path d="M-20 -54 Q20 -66 60 -54" fill="none" stroke="#B88A54" stroke-width="10" stroke-linecap="round"/>` +
    `<ellipse cx="-84" cy="-46" rx="40" ry="34" fill="#D9B07A" ${stL(6)}/><path d="M-110 -34 Q-140 -30 -136 -14 Q-112 -6 -100 -20" fill="#E8C898" ${stL(5)}/><circle cx="-134" cy="-22" r="6" fill="${INK}"/>` +
    `<path d="M-74 -78 Q-60 -${f1(98 + ear)} -52 -70 Z" fill="#B88A54" ${stL(5)}/>` + (blink ? `<path d="M-96 -52 q6 4 12 0" fill="none" ${stL(4)}/>` : `<circle cx="-90" cy="-52" r="5.5" fill="${INK}"/>`) + `</g>`; }
// 비둘기(땅을 쪼며 고개를 까딱)
function stPigeon(x, y, s, t, ph = 0) { const peck = Math.max(0, Math.sin(t * 5 + ph)) ** 4 * 14, hop = Math.max(0, Math.sin(t * 1.3 + ph * 2)) ** 30 * 10;
  return `<g transform="translate(${f1(x)} ${f1(y - hop)}) scale(${s})"><path d="M-30 -20 Q-10 -46 22 -30 Q34 -16 18 -4 L-20 -4 Q-36 -8 -30 -20 Z" fill="#9AA3B4" ${stL(4)}/><path d="M-30 -18 L-48 -10 L-30 -8" fill="#7C8596" ${stL(3)}/>` +
    `<g transform="translate(0 ${f1(peck)})"><circle cx="22" cy="-36" r="11" fill="#7C8596" ${stL(4)}/><path d="M32 -36 L40 -33 L32 -31" fill="#E0A84E"/><circle cx="25" cy="-38" r="2.4" fill="${INK}"/></g>` +
    `<path d="M-6 -4 V6 M6 -4 V6" stroke="#D9735A" stroke-width="3"/></g>`; }
// 샘(돌 물그릇 + 물줄기)
function stFountain(x, y, s, t) { const off = f1((t * 120) % 40);
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">` + stShadow(0, 6, 120) + `<rect x="-26" y="-210" width="52" height="150" fill="${ST_STONE}" ${stL(6)}/><circle cx="0" cy="-170" r="16" fill="${ST_STONE2}" ${stL(5)}/>` +
    `<path d="M0 -162 Q40 -150 58 -70" fill="none" stroke="#8FD0F0" stroke-width="12" stroke-linecap="round" stroke-dasharray="18 22" stroke-dashoffset="${-off}"/>` +
    `<path d="M-110 -70 L110 -70 L96 0 L-96 0 Z" fill="${ST_STONE}" ${stL(6)}/><ellipse cx="0" cy="-70" rx="110" ry="16" fill="#9FD3EC" ${stL(5)}/>` +
    `<ellipse cx="58" cy="-70" rx="${f1(12 + (t * 30) % 22)}" ry="${f1(3 + ((t * 30) % 22) * 0.18)}" fill="none" stroke="#fff" stroke-width="3" opacity="${f1(1 - ((t * 30) % 22) / 22)}"/>` +
    `<path d="M-90 -40 H90" stroke="${ST_STONE2}" stroke-width="5"/></g>`; }
// 포석 바닥(뒤는 좁고 앞은 넓게)
function stPaving(x0, x1, y0, y1) { let g = `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0 + 400}" fill="#E4D2AE"/>`; let y = y0, r = 0;
  while (y < y1 + 300) { const h = 22 + (y - y0) * 0.11; let x = x0 - stR(r, 1) * 120; while (x < x1) { const w = 90 + stR(r, x) * 90 + (y - y0) * 0.25, c = ['#E9D8B5', '#DFCBA4', '#E6D2AC', '#D8C39A'][Math.floor(stR(x, r) * 4)];
      g += `<rect x="${f1(x + 3)}" y="${f1(y + 3)}" width="${f1(w - 6)}" height="${f1(h - 5)}" rx="6" fill="${c}"/>`; x += w; } y += h; r++; }
  return g; }
// 덩굴 시렁(화면 위 앞 층 잎)
function stVine(x0, x1, y, t) { let g = `<rect x="${x0}" y="${y - 40}" width="${x1 - x0}" height="40" fill="#7A6048" ${stL(6)}/>`;
  for (let x = x0 + 60; x < x1; x += 420) g += `<rect x="${x - 14}" y="${y - 60}" width="28" height="70" fill="#6A5240" ${stL(5)}/>`;
  for (let i = 0; i < 40; i++) { const x = x0 + (x1 - x0) * i / 39 + stR(i, 3) * 30, hang = 10 + stR(i, 4) * 70, sw = Math.sin(t * 1.4 + i) * 5;
    g += `<path d="M${f1(x)} ${y} Q${f1(x + 8)} ${f1(y + hang * 0.5)} ${f1(x + sw * 0.4)} ${f1(y + hang)}" fill="none" stroke="#4E6A34" stroke-width="5"/>`;
    g += `<g transform="translate(${f1(x + sw * 0.4)} ${f1(y + hang)}) rotate(${f1(stR(i, 5) * 120 - 60 + sw)})"><path d="M0 0 Q26 -16 46 6 Q26 28 0 0 Z" fill="${stR(i, 6) > 0.5 ? '#6F9A4E' : '#5E8A44'}" stroke="#2E3A22" stroke-width="4"/></g>`;
    if (i % 7 === 3) g += `<g transform="translate(${f1(x + 14)} ${f1(y + hang * 0.6)})">${[0, 1, 2, 3, 4, 5].map(k => `<circle cx="${(k % 2) * 12 - 6 + (k > 3 ? 6 : 0)}" cy="${Math.floor(k / 2) * 11}" r="8" fill="#6B4A7E" stroke="#2E2238" stroke-width="3"/>`).join('')}</g>`; }
  return g; }
// 시장 세트 전체. layers(cam, t, people) — people = { mid: '', main: '', front: '' } 인물 층 문자열(각각 깊이 0.85 · 1 · 1.15)
function stAgora(cam, t, P = {}) {
  let g = `<rect x="-200" y="-200" width="2320" height="1480" fill="url(#stSkyMed)"/>`;
  g += stLayer(cam, 0.03, `<circle cx="1500" cy="150" r="300" fill="url(#stSun)"/><circle cx="1500" cy="150" r="54" fill="#FFF7D2"/>` +
    stCloud(260 + (t * 9) % 2600 - 300, 150, 1.0, 0.95) + stCloud(1200 + (t * 6) % 2600 - 1300, 90, 0.7, 0.9) + stCloud(2000 + (t * 7) % 2600 - 1300, 210, 0.85, 0.85));
  // 먼 언덕 + 언덕 위 마을 + 바위 언덕의 회랑
  let far = `<path d="M-600 620 Q-200 520 300 560 Q700 470 1100 540 Q1500 490 1900 550 Q2400 500 3000 560 L3000 900 L-600 900 Z" fill="#B7C9C2"/>`;
  far += `<path d="M380 560 Q420 430 560 420 L860 420 Q960 430 1000 560 Z" fill="#CFC5B3"/><rect x="560" y="392" width="300" height="20" fill="#E8E1D2"/><rect x="570" y="372" width="280" height="14" fill="#E8E1D2"/>`;
  for (let i = 0; i < 9; i++) far += `<rect x="${580 + i * 32}" y="388" width="12" height="20" fill="#DCD3C2"/>`;
  far += `<path d="M-600 680 Q0 600 600 650 Q1200 590 1800 650 Q2400 610 3000 660 L3000 900 L-600 900 Z" fill="#A9BFA6"/>`;
  for (let i = 0; i < 30; i++) { const x = -400 + i * 120 + stR(i) * 60, y = 650 + stR(i, 2) * 30; far += stHouse(x, y, 34 + stR(i, 3) * 20, 24 + stR(i, 4) * 12, '#C98A70', '#8A9AA8', 0.75); }
  g += stLayer(cam, 0.12, far);
  // 중간: 마을 집들 + 사이프러스 · 올리브
  let mid = '';
  for (let i = 0; i < 16; i++) { const x = -300 + i * 210 + stR(i, 8) * 40, h = 110 + stR(i, 9) * 60; mid += stHouse(x, 720, 120 + stR(i, 10) * 40, h, ST_TERRA, ['#3E6E9E', '#6E8E5E', '#8A5A3E'][i % 3]); }
  for (let i = 0; i < 10; i++) { const x = -200 + i * 330 + stR(i, 11) * 80; mid += i % 2 ? stCypress(x, 730, 0.9 + stR(i, 12) * 0.3) : stOlive(x, 735, 0.8, t); }
  g += stLayer(cam, 0.32, mid);
  // 회랑(스토아)
  g += stLayer(cam, 0.62, stStoa(-700, 1060, 770, t, 250) + stStoa(2500, 3600, 770, t, 250));
  // 땅 + 그늘 + 좌판 + 샘 + 나무 + 인물(뒤쪽)
  let ground = stPaving(-1200, 4200, 760, 1100);
  ground += `<g opacity=".16">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<ellipse cx="${f1(2350 + Math.cos(i * 1.7) * 160 + Math.sin(t * 0.8 + i) * 6)}" cy="${f1(860 + Math.sin(i * 2.3) * 40)}" rx="${40 + i * 6}" ry="12" fill="#3A2A10"/>`).join('')}</g>`;
  g += stLayer(cam, 1, ground);
  let stalls = stStall(180, 860, t, { a: '#D9573F', goods: stAmphora(-80, -122, 0.62) + stAmphora(-20, -122, 0.5, '#B86A44') + stBasket(60, -124, 0.9) + stBasket(120, -124, 0.8, '#6E8A3A') }) +
    stStall(620, 860, t, { a: '#3E78B8', ph: 1.3, goods: stBread(-90, -122, 0.9) + stBread(-20, -122, 0.9) + stBread(50, -122, 0.9) + stBasket(110, -124, 0.8, '#C8A04A') }) +
    stFountain(1180, 870, 0.95, t) + stStall(2900, 860, t, { a: '#7A9A4E', ph: 2.1, goods: stBasket(-80, -124, 0.9, '#7A2E4E') + stAmphora(10, -122, 0.55, '#D08A5A') + stBasket(90, -124, 0.9, '#E0A040') });
  g += stLayer(cam, 0.85, (P.back || '') + stalls + (P.mid || ''));
  // 플라타너스(오른쪽) — 인물 층 뒤
  g += stLayer(cam, 0.95, `<g>${stShadow(2350, 930, 120, 0.2)}<path d="M2320 930 Q2300 760 2330 640 Q2280 560 2240 520 M2330 640 Q2380 560 2440 530" fill="none" stroke="#8A7A62" stroke-width="54" stroke-linecap="round"/>` +
    `<path d="M2310 900 Q2300 800 2318 700" stroke="#C9BBA0" stroke-width="12" fill="none" stroke-dasharray="20 30" opacity=".7"/>` +
    `<g transform="rotate(${f1(Math.sin(t * 0.9) * 1.2)} 2340 520)">${[[2200, 470, 120], [2340, 400, 150], [2480, 470, 120], [2280, 330, 100], [2420, 320, 110], [2560, 380, 90], [2120, 380, 90]].map(([cx, cy, r], i) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${i % 2 ? '#7FAE5E' : '#6E9E50'}" stroke="#3E5A2E" stroke-width="6"/>`).join('')}` +
    `${[[2180, 420], [2320, 340], [2460, 400]].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="34" fill="#fff" opacity=".14"/>`).join('')}</g></g>`);
  g += stLayer(cam, 1, (P.main || ''));
  // 새(먼 하늘) — 화면 고정에 가깝게
  g += stLayer(cam, 0.2, [0, 1, 2].map(i => stBird(((t * 70 + i * 90) % 2600) - 300, 250 + i * 26 + Math.sin(t * 1.3 + i) * 10, 0.9 - i * 0.15, t, i)).join(''));
  // 앞 층: 큰 항아리 · 화분 · 덩굴 시렁
  g += stLayer(cam, 1.25, (P.front || '') + stAmphora(-60, 1180, 1.6, '#B4603E') + `<g transform="translate(2700 1190)"><path d="M-90 0 L90 0 L70 -120 L-70 -120 Z" fill="#B86A44" ${stL(8)}/>${[-50, -20, 10, 40].map((x, i) => `<path d="M${x} -120 Q${x - 30 + i * 10} -220 ${x - 10 + i * 6} -${260 - i * 14}" fill="none" stroke="#5E8A44" stroke-width="14" stroke-linecap="round"/>`).join('')}</g>`);
  g += stLayer(cam, 1.5, stVine(-600, 3000, 44, t));
  g += `<rect x="0" y="0" width="1920" height="1080" fill="url(#stAir)"/><rect x="0" y="0" width="1920" height="1080" fill="url(#stVig)"/>`;
  return g; }

/* ============ 2. 회사 엘리베이터 앞(월요일 아침) ============ */
function stElevator(x, y, t, o = {}) { const W = 300, H = 470, top = y - H, open = clamp(o.open || 0, 0, 1), fl = o.floor == null ? 1 : o.floor;
  let g = `<rect x="${x - W / 2 - 26}" y="${top - 26}" width="${W + 52}" height="${H + 26}" fill="#AEB6BF" ${stL(6)}/>`;
  // 안쪽(문이 열리면 보임): 따뜻한 빛 · 거울 · 손잡이
  g += `<rect x="${x - W / 2}" y="${top}" width="${W}" height="${H}" fill="url(#stCabin)"/><rect x="${x - W / 2 + 40}" y="${top + 50}" width="${W - 80}" height="${H - 150}" fill="#E8EEF2" stroke="#C8B48A" stroke-width="6"/>` +
    `<path d="M${x - W / 2 + 10} ${top + H - 170} H${x + W / 2 - 10}" stroke="#B8A27A" stroke-width="10" stroke-linecap="round"/><rect x="${x - W / 2}" y="${y - 30}" width="${W}" height="30" fill="#C9B89A"/>`;
  const dw = (W / 2) * (1 - open * 0.96);
  const door = (xx, w, side) => `<rect x="${f1(xx)}" y="${top}" width="${f1(w)}" height="${H}" fill="url(#stSteel)" ${stL(4)}/>` + `<path d="M${f1(xx + w * 0.3)} ${top + 10} V${y - 10} M${f1(xx + w * 0.62)} ${top + 10} V${y - 10}" stroke="#fff" stroke-width="2" opacity=".35"/>` +
    `<path d="M${f1(xx + w * 0.1)} ${top + H * 0.2} L${f1(xx + w * 0.5)} ${top + H * 0.05}" stroke="#fff" stroke-width="18" opacity=".18"/>`;
  g += door(x - W / 2, dw, -1) + door(x + W / 2 - dw, dw, 1);
  // 층 표시(위) — 숫자 · 화살표
  g += `<rect x="${x - 70}" y="${top - 100}" width="140" height="58" rx="10" fill="#1F2430" ${stL(5)}/><text x="${x + 18}" y="${top - 56}" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="40" fill="#FF9A3C">${fl}</text>` +
    `<path d="M${x - 44} ${top - 60} L${x - 32} ${top - 82} L${x - 20} ${top - 60} Z" fill="${o.arrow ? '#FF9A3C' : '#4A3A30'}" transform="rotate(${o.down ? 180 : 0} ${x - 32} ${top - 71})"/>`;
  if (open > 0) g += `<path d="M${x - W / 2} ${y} L${x + W / 2} ${y} L${x + W / 2 + 90 * open} ${y + 200} L${x - W / 2 - 90 * open} ${y + 200} Z" fill="url(#stSpill)" opacity="${f1(open)}"/>`;
  return g; }
function stLobby(cam, t, P = {}) {
  let g = `<rect x="-200" y="-200" width="2320" height="1480" fill="#E9E4DC"/>`;
  let wall = `<rect x="-600" y="0" width="3200" height="720" fill="#E7E1D8"/>`;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 15; c++) { const x = -600 + c * 230, y = 90 + r * 160; wall += `<rect x="${x + 2}" y="${y + 2}" width="226" height="156" fill="${['#ECE6DD', '#E4DDD2', '#EAE3D9'][Math.floor(stR(c, r) * 3)]}"/>` +
    `<path d="M${x + 20 + stR(c, r + 7) * 120} ${y + 10} q${f1(20 + stR(c, r) * 30)} 60 ${f1(-10 + stR(r, c) * 40)} 140" fill="none" stroke="#CFC6B8" stroke-width="2.5"/>`; }
  wall += `<rect x="1660" y="90" width="460" height="630" fill="#B98A5E"/>`; for (let i = 0; i < 20; i++) wall += `<rect x="${1668 + i * 23}" y="90" width="14" height="630" fill="${i % 2 ? '#A97A50' : '#C49468'}"/>`;
  wall += `<rect x="-600" y="0" width="3200" height="90" fill="#F6F3EE"/><path d="M-600 90 H2600" stroke="#CFC6B8" stroke-width="6"/>`;
  for (let i = 0; i < 12; i++) { const x = -360 + i * 260; wall += `<ellipse cx="${x}" cy="80" rx="26" ry="7" fill="#FFF9E8" stroke="#BDB3A3" stroke-width="3"/><path d="M${x - 24} 88 L${x - 120} 400 L${x + 120} 400 L${x + 24} 88 Z" fill="url(#stWash)" opacity=".55"/>`; }
  // 벽 안내 화면(시계 · 날씨 그림만)
  wall += `<rect x="1180" y="230" width="190" height="110" rx="10" fill="#22303F" ${stL(5)}/><text x="1275" y="296" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="38" fill="#CFE8FF">08:59</text>` +
    `<circle cx="1220" cy="320" r="9" fill="#FFD84A"/><path d="M1240 322 h60" stroke="#5E7A96" stroke-width="5" stroke-linecap="round"/>`;
  // 엘리베이터 둘 + 사이 호출 버튼
  const o1 = P.open1 || 0, o2 = P.open2 || 0;
  wall += stElevator(520, 720, t, { open: o1, floor: P.floor1 == null ? 1 : P.floor1, arrow: P.arrow1, down: true }) + stElevator(1000, 720, t, { open: o2, floor: P.floor2 == null ? 7 : P.floor2 });
  wall += `<rect x="738" y="430" width="44" height="110" rx="8" fill="url(#stSteel)" ${stL(4)}/><circle cx="760" cy="466" r="12" fill="${P.call ? '#FFD36B' : '#E5E9EE'}" ${stL(3.5)}/><circle cx="760" cy="506" r="12" fill="#E5E9EE" ${stL(3.5)}/>` +
    (P.call ? `<circle cx="760" cy="466" r="${f1(20 + Math.sin(t * 6) * 2)}" fill="#FFD36B" opacity=".35"/>` : '') + `<path d="M754 470 l6 -8 l6 8" fill="none" ${stL(3)}/><path d="M754 502 l6 8 l6 -8" fill="none" ${stL(3)}/>`;
  // 바닥 걸레받이
  wall += `<rect x="-600" y="708" width="3200" height="16" fill="#8E857A"/>`;
  g += stLayer(cam, 0.9, wall);
  // 바닥: 광택 타일(원근 줄) + 조명 웅덩이
  let fl = `<rect x="-800" y="720" width="3600" height="700" fill="url(#stFloorG)"/>`;
  for (let i = -14; i <= 14; i++) fl += `<path d="M${960 + i * 120} 720 L${960 + i * 420} 1400" stroke="#B9BFC6" stroke-width="3"/>`;
  for (let k = 0; k < 7; k++) { const y = 720 + 14 * (Math.pow(1.55, k) - 1) * 4.2; fl += `<path d="M-800 ${f1(y)} H2800" stroke="#B9BFC6" stroke-width="3"/>`; }
  for (let i = 0; i < 12; i++) fl += `<ellipse cx="${-360 + i * 260}" cy="770" rx="110" ry="22" fill="url(#stPool)" opacity=".7"/>`;
  g += stLayer(cam, 1, fl);
  // 바닥 반사(인물을 뒤집어 옅게)
  if (P.refl) g += stLayer(cam, 1, `<g mask="url(#stReflMask)"><g transform="translate(0 1800) scale(1 -1)" opacity=".9">${P.refl}</g></g>`);
  // 소품: 산세베리아 화분(왼쪽) · 의자(오른쪽)
  let props = `<g transform="translate(160 900)">${stShadow(0, 4, 80)}<path d="M-56 0 L56 0 L46 -110 L-46 -110 Z" fill="#E8E4DC" ${stL(6)}/>` +
    [[-30, -330, -18], [-8, -380, -4], [16, -350, 10], [36, -300, 22], [-44, -270, -28]].map(([x, h, r]) => `<path d="M${x} -110 Q${x + r} ${(h - 110) / 2} ${x + r * 1.6} ${h + Math.sin(t * 1.2 + x) * 3} Q${x + r * 0.6 + 14} ${(h - 110) / 2} ${x + 18} -110 Z" fill="#4E7A46" ${stL(5)}/><path d="M${x + 6} -130 Q${x + r + 6} ${(h - 110) / 2} ${x + r * 1.6 + 4} ${h + 30}" fill="none" stroke="#C9D98A" stroke-width="3" opacity=".7"/>`).join('') + `</g>`;
  props += `<g transform="translate(1520 900)">${stShadow(0, 4, 150)}<rect x="-150" y="-110" width="300" height="26" rx="8" fill="#C49468" ${stL(6)}/><rect x="-150" y="-84" width="300" height="10" fill="#8E7A62"/><path d="M-130 -84 V0 M130 -84 V0" ${stL(10)}/><path d="M-130 -84 V0 M130 -84 V0" stroke="#AEB6BF" stroke-width="4"/></g>`;
  g += stLayer(cam, 1, props + (P.main || ''));
  // 앞 층: 대리석 기둥 모서리(오른쪽) + 잎(왼쪽 아래)
  g += stLayer(cam, 1.3, `<rect x="1990" y="-200" width="260" height="1500" fill="#D8D0C4" ${stL(8)}/><path d="M2030 -200 q40 400 -10 800 q-30 300 20 700" stroke="#BDB2A2" stroke-width="5" fill="none"/>` +
    [[-120, 1150, -40], [-60, 1180, -10], [0, 1160, 20]].map(([x, y, r]) => `<path d="M${x} ${y} Q${x + 40} ${y - 160} ${x + 120 + r} ${y - 260} Q${x + 70} ${y - 120} ${x + 60} ${y}" fill="#3E6A3A" ${stL(7)}/>`).join(''));
  g += `<rect x="0" y="0" width="1920" height="1080" fill="url(#stVig)" opacity=".6"/>`;
  return g; }

/* ============ 3. 점심 거리(겨울, 회사 많은 동네) ============ */
function stShop(x, y, t, o) { const w = o.w || 330, h = 260, top = y - h; const A = o.a || '#3E6E9E', B = o.b || '#fff';
  let g = `<rect x="${x}" y="${top - 220}" width="${w}" height="${h + 220}" fill="${o.wall || '#EDE6DA'}" ${stL(5, 0.8)}/>`;
  // 2층 창문
  g += `<rect x="${x + 30}" y="${top - 190}" width="${w - 60}" height="110" fill="url(#stGlass)" ${stL(4, 0.7)}/><path d="M${x + w / 2} ${top - 190} V${top - 80}" stroke="${INK}" stroke-width="4" opacity=".6"/>` + (o.sign2 ? `<rect x="${x + 40}" y="${top - 70}" width="${w - 80}" height="40" rx="6" fill="#fff" ${stL(4, 0.8)}/><text x="${x + w / 2}" y="${top - 40}" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="26" fill="#3A4656">${esc(o.sign2)}</text>` : '');
  // 간판
  g += `<rect x="${x + 10}" y="${top + 4}" width="${w - 20}" height="66" rx="8" fill="${o.signBg || '#FFFDF6'}" ${stL(5)}/><text x="${x + w / 2}" y="${top + 52}" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="40" fill="${o.signC || '#2B2B30'}">${esc(o.sign)}</text>`;
  // 차양(줄무늬, 끝자락 흔들림)
  let aw = ''; for (let i = 0; i < 8; i++) { const xx = x + 6 + (w - 12) * i / 8, ww = (w - 12) / 8, sw = Math.sin(t * 2.6 + i * 0.8 + x) * 2.5;
    aw += `<path d="M${f1(xx)} ${top + 74} L${f1(xx + ww)} ${top + 74} L${f1(xx + ww + 6)} ${top + 120 + sw} Q${f1(xx + ww / 2 + 3)} ${top + 138 + sw} ${f1(xx + 6)} ${top + 120 + sw} Z" fill="${i % 2 ? A : B}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`; }
  g += aw;
  // 가게 유리 + 따뜻한 안쪽(식탁 · 등)
  g += `<rect x="${x + 20}" y="${top + 136}" width="${w - 40}" height="${h - 136}" fill="url(#stWarmShop)" ${stL(5)}/>`;
  for (let i = 0; i < 3; i++) { const cx = x + 60 + i * (w - 120) / 2; g += `<path d="M${cx} ${top + 136} V${top + 160}" stroke="#6E5A44" stroke-width="3"/><circle cx="${cx}" cy="${top + 168}" r="10" fill="#FFF3C4" stroke="#8A6A3A" stroke-width="3"/><rect x="${cx - 30}" y="${y - 50}" width="60" height="10" fill="#B98A58"/><path d="M${cx - 24} ${y - 40} V${y} M${cx + 24} ${y - 40} V${y}" stroke="#8A6A3A" stroke-width="4"/>`; }
  g += `<path d="M${x + 30} ${top + 150} L${x + 90} ${top + 150} L${x + 50} ${y - 6}" fill="#fff" opacity=".28"/><rect x="${x + w - 110}" y="${top + 136}" width="70" height="${h - 136}" fill="#C8DCE6" ${stL(5)}/><path d="M${x + w - 52} ${top + 190} v30" ${stL(5)}/>`;
  if (o.steam) for (let i = 0; i < 3; i++) { const k = ((t * 0.5 + i / 3) % 1), sx = x + w - 30 + Math.sin(k * 6 + i) * 10; g += `<circle cx="${f1(sx)}" cy="${f1(top - 230 - k * 140)}" r="${f1(16 + k * 30)}" fill="#fff" opacity="${f1((1 - k) * 0.55)}"/>`; }
  if (o.steam) g += `<rect x="${x + w - 50}" y="${top - 250}" width="40" height="34" rx="4" fill="#AEB6BF" ${stL(4)}/>`;
  if (o.board) g += `<g transform="translate(${x + 40} ${y})"><path d="M0 0 L22 -96 L44 0" fill="none" ${stL(6)}/><rect x="2" y="-90" width="40" height="64" rx="4" fill="#2E3A36" ${stL(4)}/><path d="M10 -76 h24 M10 -62 h18 M10 -48 h22" stroke="#fff" stroke-width="3" opacity=".7"/></g>`;
  return g; }
// 겨울 가로수(잎 없음, 짚을 두른 줄기)
function stWinterTree(x, y, s, t) { const sw = Math.sin(t * 1.0 + x * 0.01) * 1.2;
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${stShadow(0, 2, 70)}<rect x="-60" y="-8" width="120" height="14" fill="#7A7E84" ${stL(4)}/>` +
    `<path d="M0 0 V-300" stroke="#6E5A48" stroke-width="30" stroke-linecap="round"/><rect x="-20" y="-170" width="40" height="110" rx="6" fill="#D8BE82" ${stL(4)}/><path d="M-20 -150 h40 M-20 -120 h40 M-20 -90 h40" stroke="#A88A4A" stroke-width="3"/>` +
    `<g transform="rotate(${f1(sw)} 0 -300)" fill="none" stroke="#6E5A48" stroke-linecap="round"><path d="M0 -300 Q-60 -380 -120 -420 M0 -300 Q70 -390 130 -430 M0 -300 Q10 -400 -10 -480 M-60 -370 Q-90 -380 -110 -360 M70 -380 Q110 -370 120 -350" stroke-width="12"/><path d="M-120 -420 l-30 -20 M130 -430 l30 -24 M-10 -480 l-14 -30" stroke-width="7"/></g></g>`; }
const stLamp = (x, y, s) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><rect x="-10" y="-420" width="20" height="420" fill="#4A5260" ${stL(4)}/><path d="M0 -420 Q40 -450 80 -440" fill="none" ${stL(10)}/><path d="M0 -420 Q40 -450 80 -440" fill="none" stroke="#4A5260" stroke-width="5"/><path d="M60 -444 h44 l-8 20 h-28 Z" fill="#E8E2D2" ${stL(4)}/></g>`;
function stStreet(cam, t, P = {}) {
  let g = `<rect x="-200" y="-200" width="2320" height="1480" fill="url(#stSkyWin)"/>`;
  g += stLayer(cam, 0.02, `<circle cx="420" cy="160" r="240" fill="url(#stSun)"/>` + stCloud(300 + (t * 8) % 2600 - 300, 140, 0.9, 0.8) + stCloud(1400 + (t * 5) % 2600 - 1300, 100, 0.7, 0.7));
  // 먼 산 능선 + 높은 건물 실루엣
  let far = `<path d="M-800 520 Q-300 380 200 460 Q600 360 1100 450 Q1600 380 2200 470 Q2800 420 3600 480 L3600 800 L-800 800 Z" fill="#B8C7CC"/>`;
  for (let i = 0; i < 26; i++) { const x = -700 + i * 160 + stR(i, 2) * 40, h = 160 + stR(i, 3) * 220, w = 90 + stR(i, 4) * 60; far += `<rect x="${f1(x)}" y="${f1(620 - h)}" width="${f1(w)}" height="${f1(h + 40)}" fill="${stR(i, 5) > 0.5 ? '#AEBFCD' : '#BACAD6'}"/>`;
    for (let r = 0; r < h / 26 - 1; r++) far += `<path d="M${f1(x + 10)} ${f1(620 - h + 16 + r * 26)} h${f1(w - 20)}" stroke="#D4E0E8" stroke-width="5" opacity=".6"/>`; }
  g += stLayer(cam, 0.1, far);
  // 중간 건물(사무실) — 창문 줄, 위층 간판
  let mid = '';
  for (let i = 0; i < 12; i++) { const x = -500 + i * 340, h = 300 + stR(i, 6) * 140, w = 320, c = ['#E3D9C8', '#C9D2DA', '#D7C2AE', '#DDE2E6'][i % 4]; mid += `<rect x="${x}" y="${f1(700 - h)}" width="${w}" height="${f1(h)}" fill="${c}" stroke="#8C949E" stroke-width="3"/>`;
    for (let r = 0; r < Math.floor(h / 64) - 1; r++) for (let k = 0; k < 4; k++) mid += `<rect x="${x + 22 + k * 76}" y="${f1(700 - h + 24 + r * 64)}" width="56" height="38" fill="${stR(i * 7 + r, k) > 0.8 ? '#F6E2B0' : '#B9CCD8'}" stroke="#7E8894" stroke-width="2"/>`; }
  g += stLayer(cam, 0.3, mid);
  // 가게 줄(1층) — 국밥 · 칼국수 · 김밥 · 카페
  const shops = [['국밥', '#C0392B', '#fff', { sign2: '치과' }], ['칼국수', '#2E7D5B', '#fff', { steam: true, board: true, sign2: '학원' }], ['김밥', '#E0A040', '#fff', { board: true }], ['카페', '#6B4A3A', '#F3E6D6', { sign2: '부동산' }], ['분식', '#3E6E9E', '#fff', {}], ['국수', '#8A3A5A', '#fff', { steam: true }], ['백반', '#4E7A46', '#fff', { board: true }]];
  let row = ''; shops.forEach(([nm, a, b, ex], i) => { row += stShop(-200 + i * 360, 820, t, Object.assign({ sign: nm, a, b, w: 330 }, ex)); });
  g += stLayer(cam, 0.62, row);
  // 인도: 보도블록 · 점자 블록 · 연석 · 차도
  let side = `<rect x="-1000" y="800" width="5000" height="400" fill="#C9C3BB"/>`;
  for (let r = 0; r < 6; r++) { const y = 800 + r * (18 + r * 6), hh = 18 + r * 6; for (let x = -1000 + (r % 2) * 40; x < 4000; x += 80) side += `<rect x="${x + 2}" y="${y + 2}" width="76" height="${hh - 3}" fill="${stR(x, r) > 0.82 ? '#B9A898' : '#D3CDC5'}"/>`; }
  side += `<rect x="-1000" y="884" width="5000" height="26" fill="#E8C84A"/>`; for (let x = -1000; x < 4000; x += 30) side += `<circle cx="${x + 15}" cy="897" r="4" fill="#C9A834"/>`;
  side += `<rect x="-1000" y="1010" width="5000" height="22" fill="#9C9690" stroke="${INK}" stroke-width="4"/><rect x="-1000" y="1032" width="5000" height="300" fill="#5E6268"/>`;
  for (let x = -1000; x < 4000; x += 220) side += `<rect x="${x}" y="1080" width="120" height="12" fill="#E8E4DA"/>`;
  g += stLayer(cam, 1, side);
  // 가로수 · 가로등 · 자전거 거치대 · 사람(뒤쪽 줄)
  let street = '';
  for (let i = 0; i < 6; i++) street += stWinterTree(200 + i * 640, 870, 0.9, t) + stLamp(520 + i * 640, 870, 0.9);
  street += `<g transform="translate(1500 872)"><path d="M-60 0 Q-60 -60 0 -60 Q60 -60 60 0 M-20 0 Q-20 -40 20 -40 Q60 -40 60 0" fill="none" stroke="#7A828E" stroke-width="8"/></g>`;
  g += stLayer(cam, 0.92, (P.back || '') + street + (P.mid || ''));
  g += stLayer(cam, 1, P.main || '');
  // 앞 층: 빨리 지나가는 가로등 기둥 · 앞사람
  g += stLayer(cam, 1.45, (P.front || '') + [0, 1].map(i => { const x = 900 + i * 1700; return `<rect x="${x}" y="-200" width="74" height="1500" fill="#5E4A3A" ${stL(7)}/><path d="M${x + 18} -200 V1300 M${x + 46} -200 V1300" stroke="#4A382A" stroke-width="5" opacity=".6"/>` +
    `<rect x="${x - 8}" y="520" width="90" height="300" rx="10" fill="#D8BE82" ${stL(6)}/>${[0, 1, 2, 3, 4].map(k => `<path d="M${x - 8} ${560 + k * 56} h90" stroke="#A88A4A" stroke-width="5"/>`).join('')}`; }).join(''));
  g += `<rect x="0" y="0" width="1920" height="1080" fill="url(#stVig)" opacity=".5"/>`;
  return g; }
