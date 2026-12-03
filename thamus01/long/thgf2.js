/* 플라톤 편 — 옛이야기(8~21번): 2,400년 전의 책 속, 옛 이집트의 뜰. 대본 thamus01/대본_v1.md, 화면 thamus01/화면연출_v1.md.
   기본 연출: 서로 보는 눈과 고개(gfxDirect) · 샷 목록(thShots: 화면 끝에 걸치는 인물은 그 샷 동안 숨긴다) · 높낮이(왕은 올려다보는 각도) · 이야기를 따라가는 빛(gfxMood) · 어깨 너머(15번).
   종교 상징(고리 달린 십자 · 눈 문양 · 뱀 장식)과 실제 상형문자는 그리지 않는다. 글자는 지어낸 획. 테우트는 사람 모습 + 어깨의 새. */
const TH_E = { GY: 890, KX: 450, KY: 770, ZX: 930, ZS: 0.95, UX: 1470, PX: 1244, LX: 1088 };
const TH_DEFS2 = `<defs>
<linearGradient id="thESky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CCBF2"/><stop offset=".62" stop-color="#CFEBFA"/><stop offset="1" stop-color="#FFF3CC"/></linearGradient>
<linearGradient id="thEGr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F1DDAC"/><stop offset="1" stop-color="#E2C487"/></linearGradient>
<linearGradient id="thEWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7E8C2"/><stop offset="1" stop-color="#EBD4A0"/></linearGradient>
<linearGradient id="thERiv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8AD8F2"/><stop offset="1" stop-color="#55B6DE"/></linearGradient>
<clipPath id="thTop"><rect x="-40" y="-2000" width="2000" height="2540"/></clipPath><clipPath id="thBot"><rect x="-40" y="540" width="2000" height="2000"/></clipPath>
</defs>`;

/* ---------- 인물 ---------- */
// 왕의 줄무늬 머릿수건(금 · 파랑), 테우트의 짧은 머리 + 머리띠 + 귀에 꽂은 갈대 펜, 신하 제로의 흰 머릿수건
const TH_KCLOTH = () => { const G = '#F2B63C', B = '#2F5FA8';
  let h = `<path d="M92 150 L56 300 L118 300 L108 206 Q96 180 96 150 Z" fill="${G}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M308 150 L344 300 L282 300 L292 206 Q304 180 304 150 Z" fill="${G}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  h += [226, 254, 282].map(y => `<path d="M${f1(74 - (y - 226) * 0.24)} ${y} H112" stroke="${B}" stroke-width="9"/><path d="M${f1(326 + (y - 226) * 0.24)} ${y} H288" stroke="${B}" stroke-width="9"/>`).join('');
  h += `<path d="M84 152 Q78 50 200 42 Q322 50 316 152 Q200 96 84 152 Z" fill="${G}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M128 80 Q200 48 272 80 M106 110 Q200 68 294 110" fill="none" stroke="${B}" stroke-width="9" stroke-linecap="round"/>`;
  return h + `<path d="M88 144 Q200 94 312 144" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M88 144 Q200 94 312 144" fill="none" stroke="#FBE9A8" stroke-width="9" stroke-linecap="round"/>`; };
const TH_UHAIR = `<path d="M86 150 Q82 60 200 54 Q318 60 314 150 Q300 116 262 110 Q230 96 200 108 Q170 96 138 110 Q100 116 86 150 Z" fill="#3B2A20" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M92 128 Q200 96 308 128" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M92 128 Q200 96 308 128" fill="none" stroke="#2FA58A" stroke-width="8" stroke-linecap="round"/><path d="M300 152 L344 72" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M300 152 L344 72" stroke="#D9B45A" stroke-width="6" stroke-linecap="round"/><path d="M340 80 L350 60" stroke="#3B2A20" stroke-width="7" stroke-linecap="round"/>`;
const TH_ZCLOTH = `<path d="M300 148 Q326 200 314 256 L286 244 Q298 196 288 158 Z" fill="#FBF7EA" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M84 152 Q78 54 200 46 Q322 54 316 152 Q200 104 84 152 Z" fill="#FBF7EA" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M92 138 Q200 92 308 138" fill="none" stroke="#59B7F5" stroke-width="10" stroke-linecap="round"/>`;
const thK = o => HALO(char(Object.assign({ goggles: 'none', vest: '#FBF7EA', patch: false, tee: true, vshade: 'rgba(120,90,40,0.2)', toga: '#2FA5A0', togaStripe: '#F2B63C', hairFront: TH_KCLOTH, dress: '#FBF7EA', browW: 15 }, mlHead('왕', o, 150))));
const thU = o => HALO(char(Object.assign({ goggles: 'none', vest: '#FBF7EA', patch: false, tee: true, vshade: 'rgba(120,90,40,0.2)', toga: '#F29A4A', hairFront: TH_UHAIR, dress: '#F2E3BF' }, mlHead('테우트', o, 150))));
// 14번 "잊음을 심을 것이오": 제로 머리 위에 싹이 돋는다(머릿속 칸의 싹과 같은 것. 칸의 싹만으로는 너무 작아 안 읽혔다). k: 0~1 크기, sw: 흔들림(도)
const thSproutHead = (k, sw = 0) => k <= 0.02 ? '' : `<g transform="translate(207 50) rotate(${f1(sw)}) scale(${thN(k)})"><path d="M0 2 Q-5 -30 8 -60" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M4 -42 Q-32 -62 -37 -31 Q-15 -22 4 -42 Z M8 -60 Q38 -86 47 -54 Q25 -41 8 -60 Z" fill="#7BC96A" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M0 2 Q-5 -30 8 -60" fill="none" stroke="#7BC96A" stroke-width="6" stroke-linecap="round"/></g>`;
const thZe = o => mlZ(Object.assign({ hairFront: TH_ZCLOTH + thSproutHead(o.sprout || 0, o.sproutSw || 0) }, o), true);
// 왕: 왼손(화면 왼쪽)에 지팡이. 오른손으로 가리키거나 손사래
E['th말하려'] = Object.assign({}, E['z기본'], { mouth: ell(200, 238, 15, 12), mouthFill: '#5A1E2A' });
const TH_STAFF = { armL: [[148, 285], [112, 330], [96, 372]], hL: [92, 380] };
P['th왕'] = mlPose(TH_STAFF);
P['th왕가리킴'] = mlPose(Object.assign({}, TH_STAFF, { armR: [[252, 285], [304, 300], [352, 300]], hR: [362, 300] }));
P['th왕아래'] = mlPose(Object.assign({}, TH_STAFF, { armR: [[252, 285], [300, 320], [344, 350]], hR: [352, 356] }));
P['th왕손사래'] = mlPose(Object.assign({}, TH_STAFF, { armR: [[252, 285], [300, 322], [306, 256]], hR: [308, 244] }));
P['th아래R'] = mlPose({ armR: [[252, 285], [300, 326], [334, 372]], hR: [340, 382] });                                 // 오른손으로 오른쪽 아래(두루마리 더미)를 가리킴
P['th손들기L'] = mlPose({ armL: [[148, 285], [104, 300], [100, 234]], hL: [100, 222] });                               // 말하려고 왼손(화면 왼쪽)을 든다: 오른쪽 어깨에는 새가 앉아 있어서 오른손을 들면 새를 쥔 것처럼 보였다
P['th손들기'] = mlPose({ armR: [[252, 285], [296, 300], [300, 234]], hR: [300, 222] });                                // 말하려고 오른손을 든다
// 테우트 어깨의 새(부리가 길고 굽은 흰 새). 발이 (x, y). face: -1 왼쪽을 본다(기본), 1 오른쪽
function thBird(x, y, s, t, o = {}) { const f = o.face || -1, nod = Math.sin(t * 1.7) * 2 + (o.nod || 0), n = v => f1(v);
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${thN(-s * f)} ${thN(s)})"><path d="M-8 -26 L-10 0 M8 -26 L10 0" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M24 -52 L52 -42 L28 -34 Z" fill="#2B2B33" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>` +
    `<ellipse cx="0" cy="-46" rx="31" ry="23" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M-6 -52 Q10 -40 24 -50" fill="none" stroke="#D5E2EE" stroke-width="5" stroke-linecap="round"/>` +
    `<g transform="translate(0 ${n(nod)})"><path d="M-18 -58 Q-34 -70 -30 -94" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M-18 -58 Q-34 -70 -30 -94" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cx="-31" cy="-98" r="13" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M-42 -100 Q-74 -102 -82 -66" fill="none" stroke="#2B2B33" stroke-width="8" stroke-linecap="round"/><circle cx="-34" cy="-101" r="3.2" fill="${INK}"/></g></g>`; }

/* ---------- 소품 ---------- */
// 말린 두루마리(가운데가 원점, 가로로 누움)
const thRoll = (w = 100, col = '#F1E0B0') => `<rect x="${-w / 2}" y="-21" width="${w}" height="42" rx="21" fill="${col}" stroke="${INK}" stroke-width="6"/><ellipse cx="${-w / 2 + 13}" cy="0" rx="9" ry="17" fill="#E3CC8E" stroke="${INK}" stroke-width="4"/><path d="M${-w / 2 + 13} -7 q5 7 0 14" fill="none" stroke="${INK}" stroke-width="3"/><path d="M${-w / 2 + 34} -8 H${w / 2 - 16} M${-w / 2 + 34} 6 H${w / 2 - 28}" stroke="#C9B278" stroke-width="4" stroke-linecap="round"/><rect x="${w / 2 - 34}" y="-21" width="10" height="42" fill="#E0574F" opacity=".8"/>`;
// 지어낸 획의 글자 한 줄(왼쪽 가운데가 원점). 실제 문자가 아니다
const thGlyphs = (n = 6, col = '#5A3A1E', seed = 0, sw = 4) => { let h = ''; for (let i = 0; i < n; i++) { const x = i * 22 + 6, k = (i * 3 + seed) % 5;
  h += k === 0 ? `<path d="M${x} -8 V8" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/>` : k === 1 ? `<circle cx="${x + 2}" cy="0" r="6" fill="none" stroke="${col}" stroke-width="${sw}"/>` : k === 2 ? `<path d="M${x - 5} 6 L${x} -7 L${x + 6} 6" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>` : k === 3 ? `<path d="M${x - 5} -6 H${x + 6} M${x} -6 V8" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/>` : `<path d="M${x - 6} -4 Q${x} -10 ${x + 6} -4 Q${x} 2 ${x - 6} 6" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/><circle cx="${x + 7}" cy="7" r="2.4" fill="${col}"/>`; } return h; };
// 약병(바닥 가운데가 원점)과 이름표(가운데가 원점)
const thFlask = () => `<path d="M-10 -80 V-54 Q-36 -42 -36 -18 Q-36 0 0 0 Q36 0 36 -18 Q36 -42 10 -54 V-80 Z" fill="#DDF5EC" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-29 -22 Q0 -32 29 -22 Q29 -5 0 -5 Q-29 -5 -29 -22 Z" fill="#3DDBB4" opacity=".9"/><rect x="-15" y="-92" width="30" height="15" rx="5" fill="#C9965A" stroke="${INK}" stroke-width="5"/><ellipse cx="-15" cy="-32" rx="5" ry="9" fill="#fff" opacity=".7"/>`;
const thLabel = (text, o = {}) => { const fs = o.fs || 26, w = gfTextW(text, fs) + fs * 1.4 + 28, h = fs * 1.75; return `<rect x="${f1(-w / 2)}" y="${f1(-h / 2 + 6)}" width="${f1(w)}" height="${f1(h)}" rx="12" fill="#1E2A4A" opacity=".2"/><rect x="${f1(-w / 2)}" y="${f1(-h / 2)}" width="${f1(w)}" height="${f1(h)}" rx="12" fill="${o.bg || '#FFF6D8'}" stroke="${INK}" stroke-width="6"/><circle cx="${f1(w / 2 - 17)}" cy="0" r="5" fill="#fff" stroke="${INK}" stroke-width="4"/>` + gfT(-14, fs * 0.36, text, fs, o.col || GFC.navy); };
// 발명품(바닥 가운데가 원점)
const TH_INV = [['수', `<rect x="-24" y="-60" width="48" height="60" rx="8" fill="#D9B98A" stroke="${INK}" stroke-width="6"/><path d="M-12 -46 V-16 M-4 -46 V-16 M4 -46 V-16 M12 -46 V-16" stroke="#6B4A2A" stroke-width="4" stroke-linecap="round"/>`],
  ['셈', `<rect x="-30" y="-52" width="60" height="52" rx="6" fill="#F4E8C8" stroke="${INK}" stroke-width="6"/><path d="M-30 -34 H30 M-30 -17 H30" stroke="#8A6238" stroke-width="4"/><circle cx="-14" cy="-34" r="7" fill="#E0574F" stroke="${INK}" stroke-width="3"/><circle cx="4" cy="-34" r="7" fill="#E0574F" stroke="${INK}" stroke-width="3"/><circle cx="-6" cy="-17" r="7" fill="#3B9BE8" stroke="${INK}" stroke-width="3"/><circle cx="14" cy="-17" r="7" fill="#3B9BE8" stroke="${INK}" stroke-width="3"/>`],
  ['도형', `<path d="M-30 0 L0 -56 L30 0 Z" fill="#F2B63C" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cx="16" cy="-14" r="15" fill="none" stroke="${INK}" stroke-width="9"/><circle cx="16" cy="-14" r="15" fill="none" stroke="#E0574F" stroke-width="4"/>`],
  ['별', `<path d="M0 0 V-18" stroke="${INK}" stroke-width="7"/><circle cx="0" cy="-42" r="27" fill="#27335F" stroke="${INK}" stroke-width="6"/><circle cx="-10" cy="-50" r="3" fill="#FFE27A"/><circle cx="8" cy="-52" r="2.4" fill="#fff"/><circle cx="12" cy="-36" r="3" fill="#FFE27A"/><circle cx="-6" cy="-34" r="2.4" fill="#fff"/><circle cx="1" cy="-44" r="2" fill="#fff"/>`],
  ['주사위', `<rect x="-24" y="-48" width="48" height="48" rx="10" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cx="-11" cy="-35" r="4.5" fill="${INK}"/><circle cx="11" cy="-13" r="4.5" fill="${INK}"/><circle cx="0" cy="-24" r="4.5" fill="${INK}"/>`]];

/* ---------- 무대 ---------- */
function thEgyptSet(t) {
  const { GY } = TH_E;
  const sky = `<rect x="-900" y="-700" width="4400" height="2100" fill="url(#thESky)"/>` + gfxGlow(1660, -60, 720, '#FFF6D0', 0.8, { blend: false }) + `<circle cx="1660" cy="-60" r="96" fill="#FFFBE6"/>` + [[180, 130, 1.0], [1020, 60, 0.7], [2380, 150, 1.1]].map(([x, y, s]) => `<g opacity=".8">${gfCloud(x + Math.sin(t * 0.05) * 30, y, s, 0.9)}</g>`).join('');
  const hill = (y, amp, wl, col, off) => { let d = `M-900 1500 L-900 ${y}`; for (let x = -900; x <= 3500; x += 70) d += ` L${x} ${f1(y - amp * (0.5 + 0.5 * Math.sin((x + off) / wl * 6.283)) - amp * 0.3 * Math.sin((x + off * 1.7) / (wl * 0.41)))}`; return `<path d="${d} L3500 1500 Z" fill="${col}"/>`; };
  const dunes = hill(440, 120, 1700, '#F5E2B2', 300) + hill(456, 70, 1100, '#EDCF94', 900);
  // 강과 돛배
  const boat = (x, s) => `<g transform="translate(${f1(x)} 478) scale(${s})"><path d="M-70 0 Q0 26 70 0 L56 18 Q0 34 -56 18 Z" fill="#B9834A" stroke="#6B4A2A" stroke-width="6"/><path d="M0 0 V-124" stroke="#6B4A2A" stroke-width="6"/><path d="M5 -120 Q76 -72 9 -18 Z" fill="#FFF8E6" stroke="#6B4A2A" stroke-width="5" stroke-linejoin="round"/></g>`;
  const river = `<rect x="-900" y="440" width="4400" height="120" fill="url(#thERiv)"/>` + Array.from({ length: 14 }, (_, i) => `<path d="M${-800 + i * 310 + Math.sin(t * 0.7 + i) * 20} ${456 + (i % 3) * 14} h${70 + (i % 4) * 22}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/>`).join('') + boat(((t * 10 + 500) % 3000) - 400, 0.62) + boat(2300 - ((t * 7) % 3000), 0.5);
  // 뜰의 담과 그 뒤의 야자수
  const palm = (x, top, ph) => { const sw = Math.sin(t * 0.9 + ph) * 2.5; let fr = ''; [-70, -44, -18, 10, 38, 66].forEach((a, i) => { fr += `<g transform="rotate(${f1(a + sw * (i % 2 ? 1 : -1))})"><path d="M0 0 Q${a < 0 ? -60 : 60} -70 ${a < 0 ? -30 : 30} -170 Q${a < 0 ? -4 : 4} -80 0 0 Z" fill="${i % 2 ? '#5DAE62' : '#479A55'}" stroke="#2E6B3C" stroke-width="6" stroke-linejoin="round"/></g>`; });
    return `<path d="M${x - 15} 520 Q${x - 6} ${(520 + top) / 2} ${x - 10} ${top} L${x + 10} ${top} Q${x + 14} ${(520 + top) / 2} ${x + 15} 520 Z" fill="#B58A56" stroke="#7A5630" stroke-width="6"/>` + [0.25, 0.5, 0.75].map(k => `<path d="M${x - 12} ${f1(lerp(520, top, k))} h24" stroke="#7A5630" stroke-width="4" opacity=".6"/>`).join('') + `<g transform="translate(${x} ${top + 4})">${fr}<circle r="15" fill="#8A6238" stroke="#5E3B1E" stroke-width="5"/></g>`; };
  let wall = palm(130, 300, 0) + palm(760, 250, 1.4) + palm(1250, 310, 2.2) + palm(1840, 262, 0.7) + palm(2420, 300, 3.1) + palm(-420, 280, 2.6);
  wall += `<rect x="-900" y="500" width="4400" height="${GY - 500}" fill="url(#thEWall)"/><rect x="-900" y="484" width="4400" height="26" rx="6" fill="#FBF0D2" stroke="#B9965A" stroke-width="6"/>`;
  // 담의 색 띠(세모 · 동그라미, 뜻 없는 무늬)
  wall += `<rect x="-900" y="528" width="4400" height="54" fill="#F0DDAE"/><path d="M-900 528 H3500 M-900 582 H3500" stroke="#C9A96A" stroke-width="4"/>` + Array.from({ length: 49 }, (_, i) => { const x = -880 + i * 90; return i % 2 ? `<circle cx="${x}" cy="555" r="13" fill="#E0574F" opacity=".75"/>` : `<path d="M${x - 16} 570 L${x} 540 L${x + 16} 570 Z" fill="#2FA5A0" opacity=".8"/>`; }).join('');
  wall += Array.from({ length: 12 }, (_, i) => `<path d="M${-800 + i * 380} 640 v${90 + (i % 3) * 40}" stroke="#DCC38C" stroke-width="5" opacity=".7"/>`).join('');
  // 기둥(화면 양 끝): 꽃봉오리 꼴 기둥머리 + 색 띠
  const col = x => `<rect x="${x - 60}" y="120" width="120" height="${GY - 120}" fill="#F6E7C0" stroke="#8A6238" stroke-width="7"/>` + [-30, 0, 30].map(d => `<path d="M${x + d} 150 V${GY - 40}" stroke="#DCC79A" stroke-width="5"/>`).join('') + `<rect x="${x - 62}" y="330" width="124" height="24" fill="#2FA5A0" stroke="#8A6238" stroke-width="5"/><rect x="${x - 62}" y="366" width="124" height="16" fill="#E0574F" stroke="#8A6238" stroke-width="5"/>` +
    `<path d="M${x - 60} 124 Q${x - 96} 40 ${x - 120} -10 L${x + 120} -10 Q${x + 96} 40 ${x + 60} 124 Z" fill="#F2B63C" stroke="#8A6238" stroke-width="7" stroke-linejoin="round"/><rect x="${x - 78}" y="${GY - 44}" width="156" height="44" rx="8" fill="#F6E7C0" stroke="#8A6238" stroke-width="7"/>`;
  const cols = col(-150) + col(2110) + `<rect x="-900" y="-90" width="4400" height="84" fill="#F1DDB0" stroke="#8A6238" stroke-width="7"/>`;
  const ground = `<rect x="-900" y="${GY}" width="4400" height="700" fill="url(#thEGr)"/><path d="M-900 ${GY} H3500" stroke="#B9965A" stroke-width="7"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${-760 + i * 360} ${GY + 6} L${-900 + i * 400} ${GY + 300}" stroke="#D2B273" stroke-width="5" opacity=".7"/>`).join('') + `<path d="M-900 ${GY + 90} H3500" stroke="#D2B273" stroke-width="5" opacity=".6"/>`;
  // 단(왕이 선다): 세 단 계단
  const y0 = TH_E.KY, dais = `<path d="M130 ${GY} L130 ${y0} L700 ${y0} L700 ${y0 + 40} L750 ${y0 + 40} L750 ${y0 + 80} L800 ${y0 + 80} L800 ${GY} Z" fill="#E6CF9C" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M130 ${y0 + 40} H700 M130 ${y0 + 80} H750" stroke="#C9AE74" stroke-width="5"/><rect x="210" y="${y0 - 10}" width="430" height="20" rx="8" fill="#2FA5A0" stroke="${INK}" stroke-width="6"/><path d="M230 ${y0} H620" stroke="#F2B63C" stroke-width="5" stroke-dasharray="14 12"/>`;
  // 깔개와 발명품(오른쪽)
  const mat = `<path d="M1560 ${GY + 40} L1592 ${GY - 4} L1908 ${GY - 4} L1940 ${GY + 40} Z" fill="#2FA5A0" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M1582 ${GY + 26} H1920" stroke="#F2B63C" stroke-width="6" stroke-dasharray="16 12"/>`;
  const fg = `<g transform="translate(-430 -310) rotate(${f1(118 + Math.sin(t * 0.8) * 2)})">` + [-34, -8, 18, 44].map((a, i) => `<g transform="rotate(${a})"><path d="M0 0 Q-70 -200 0 -470 Q70 -200 0 0 Z" fill="${i % 2 ? '#3F8F52' : '#357E48'}" stroke="#24552F" stroke-width="10" stroke-linejoin="round"/></g>`).join('') + `</g>`;
  return { sky, dunes, river, wall, cols, ground, dais, mat, fg };
}

/* 샷 목록 → 카메라 키와 샷 정보. list = [[t0, cam, o], …]  cam = { x, y, z, p } 또는 { subj: ['K'], type: 'mcu', lead, zk, p, ignore }(gfxShots가 쓰는 틀 잡기 _gfxFrame)
   o = { push(샷 안에서 다가가는 배율, 기본 1.045), ots: { who, side }(어깨 너머: 초점이 앞사람에서 말하는 사람으로 넘어간다), hide: [더 숨길 인물], keep: [걸쳐도 숨기지 않을 인물], id }
   머리가 화면 좌우 끝에 걸치는 인물은 그 샷 동안 숨긴다(샷의 처음 틀과 끝 틀을 다 본다). 샷마다 줄 시작 0.15초쯤 전에 컷하고 끝까지 천천히 다가간다. */
function thShots(list, cast, tEnd, extra = {}) {
  const keys = [], shots = [], R = c => c.r || 136, all = Object.assign({}, cast, extra);
  const part = (c, x, z) => { const hw = 960 / z, m = 16 / z, l = c.x - R(c), r = c.x + R(c); return !(l >= x - hw + m && r <= x + hw - m) && !(r <= x - hw - m || l >= x + hw + m); };
  list.forEach(([t0, cm, o = {}], i) => { const t1 = list[i + 1] ? list[i + 1][0] : tEnd; let c = cm;
    if (cm.subj) { const fr = _gfxFrame(cast, cm.subj, cm.type || 'mcu', { lead: cm.lead || 0, zk: cm.zk || 1, ignore: cm.ignore }) || { x: 960, y: 540, z: 1 }; c = { x: fr.x, y: fr.y + (cm.dy || 0), z: fr.z, p: cm.p || 0 }; }
    const c0 = Object.assign({ r: 0, f: 1, p: 0 }, c), push = o.push || 1.045, c1 = { z: c0.z * push, y: c0.y - (push > 1.001 ? 3 : 0) };
    const hide = Object.keys(all).filter(v => !(o.keep || []).includes(v) && (part(all[v], c0.x, c0.z) || part(all[v], c0.x, c1.z))).concat(o.hide || []).concat(o.ots ? [o.ots.who] : []);
    if (o.ots) { keys.push([t0, Object.assign({}, c0, { f: GFX_OTS_FD }), { ease: 'cut' }]); keys.push([t0 + 0.2, { f: 1 }, { d: 0.5, ease: 'io' }]); } else keys.push([t0, c0, { ease: 'cut' }]);
    if (t1 - t0 > 0.3) keys.push([t0 + 0.02, c1, { d: t1 - t0, ease: 'lin' }]);
    shots.push({ t0, t1, hide: [...new Set(hide)], ots: o.ots || null, id: o.id || '' }); });
  keys.sort((a, b) => a[0] - b[0]); return { keys, shots };
}
// 파피루스 한 장(접수증 종이 좌표: 7번 끝 화면과 같은 그림). 8번 첫머리에 같은 자리 · 같은 크기로 이어 받는다
function thPapySheet() { let fib = ''; for (let i = 0; i < 46; i++) fib += `<path d="M404 ${132 + i * 22.4} H1516" stroke="#CDB57C" stroke-width="${i % 3 ? 2 : 3.5}" opacity="${i % 2 ? 0.55 : 0.3}"/>`; for (let i = 0; i < 30; i++) fib += `<path d="M${424 + i * 37} 112 V1152" stroke="#D9C48E" stroke-width="2" opacity=".35"/>`;
  return `<rect x="-400" y="-400" width="2720" height="2000" fill="#EAD6A4"/>` + fib; }

/* ---------- 본 장면 ---------- */
function thegyptScene(T, lt, a) {
  const { GY, KX, KY, ZX, ZS, UX, PX, LX } = TH_E, c = thCur(T), id = c.id[0] === 'e' ? c.id : 'e8', n = parseInt(id.slice(1)) || 8, L = k => thL('e' + k);
  const e8 = L(8), e9 = L(9), e10 = L(10), e11 = L(11), e12 = L(12), e13 = L(13), e14 = L(14), e15 = L(15), e16 = L(16), e17 = L(17), e18 = L(18), e19 = L(19), e20 = L(20), e21 = L(21);
  /* --- 사건 시각 --- */
  const tFz = thAt('e21', '대답', 0.33) + 0.45, t = Math.min(T, tFz);      // t: 인물의 시간(21번에서 그림으로 굳는다), T: 실제 시간
  const tOpen = thAt('e8', ['옛', '이집트'], 0.28) - 0.3, tNmU = thAt('e8', ['우트', '발명의'], 0.5) + 0.25, tItem = thAt('e8', ['새', '발명품'], 0.64), tNmK = thAt('e8', '왕을', 0.83) + 0.1;
  const tAll9 = thAt('e9', '전부', 0.2), tTurn = thAt('e9', '어째선지', 0.56) - 0.05, tZn = thAt('e9', '제로', 0.8) + 0.1;
  const tGl = thAt('e10', '글자', 0.14), tEg = thAt('e10', '이집트', 0.23), tGi = thAt('e10', '기억도', 0.5), tFl = thAt('e10', '기억과', 0.78), tYak = thAt('e10', ['약이', '지혜의'], 0.92) + 0.1;
  const tAn = thAt('e11', ['안', '외워'], 0.5);
  const tSv = [thW('e12', 0, 0.02), thW('e12', 1, 0.36), thW('e12', 2, 0.7)];
  const tTe = thAt('e13', ['우트', '태우'], 0.09), tGd = thAt('e13', '그대는', 0.26), tAb = thAt('e13', '아버지', 0.44), tJa = thAt('e13', '자식', 0.57);
  const tIj = thAt('e14', ['잊음', '이쯤', '이즘', '마음에'], 0.25), tGul = thAt('e14', '글자를', 0.5), tMit = thAt('e14', '믿고', 0.6);
  const tZe = e15.t0 + 0.12, tSet = thAt('e16', '셋째', 0.29), tDul = thAt('e16', '둘째', 0.57);
  const tAni = thAt('e19', '아니', 0.5), tGwi = thAt('e19', ['귀띔', '귀뜸', '귀'], 0.75), tSlap = tGwi + 0.32;
  const tKnow = thAt('e20', '아는', 0.55), tSeem = thAt('e20', '보일', 0.84), tCl = thAt('e21', ['나오지', '않습니다'], 0.8) + 0.25;
  /* --- 샷 목록(한 번만 짠다) --- */
  const CAST = { K: { x: KX, y: KY - 390, r: 150, to: 'U', status: 0.8, seed: 5 }, Z: { x: ZX, y: GY - 390 * ZS, r: 124, to: 'K', seed: 2 }, U: { x: UX, y: GY - 390, r: 150, to: 'K', seed: 7 } };
  if (!window._thPlanE) { const FULL = { x: 1248, y: 628, z: 1.46 }, INS = { x: 1350, y: 650, z: 1.9 }, KC = { subj: ['K'], type: 'cu', lead: 90, p: 0.4 };
    window._thPlanE = thShots([
      [e8.t0 - 0.15, { x: 1000, y: 470, z: 0.93 }, { push: 1.075, id: 'wide' }],
      [e9.t0 - 0.15, { x: 700, y: 500, z: 1.6 }, { id: 'kz' }],
      [e10.t0 - 0.15, { subj: ['K', 'U'], type: 'two' }, { push: 1.03, id: 'two' }],
      [tGl - 0.12, { x: 1310, y: 600, z: 1.5 }, { id: 'ped' }],
      [tEg - 0.12, { subj: ['U'], type: 'mcu', lead: -130 }, { id: 'u' }],
      [tGi - 0.1, { subj: ['K'], type: 'react', lead: 90, p: 0.3 }, { id: 'kreact' }],
      [tFl - 0.3, INS, { id: 'flask' }],
      [e11.t0 - 0.15, { subj: ['Z'], type: 'cu', lead: 60 }, { id: 'z' }],
      [e12.t0 - 0.15, FULL, { push: 1.02, id: 'pile' }],
      [e13.t0 - 0.15, { subj: ['K', 'U'], type: 'two' }, { push: 1.03, id: 'two2' }],
      [tGd - 0.14, KC, { id: 'kc0' }],
      [tJa - 0.14, { subj: ['U'], type: 'react', lead: -90 }, { id: 'ureact' }],
      [tJa + 1.3, KC, { id: 'kc' }],
      [e14.t0 - 0.15, { subj: ['K', 'Z'], type: 'two' }, { push: 1.03, id: 'kz2' }],
      [tIj - 0.12, { subj: ['Z'], type: 'mcu', lead: -110 }, { id: 'zm' }],
      [tGul - 0.12, { subj: ['K', 'Z'], type: 'two', zk: 1.08 }, { push: 1.04, id: 'kz3' }],
      [e15.t0 - 0.15, { subj: ['K'], type: 'ots', lead: 250, ignore: ['Z'], p: 0.45 }, { ots: { who: 'Z', side: 'R' }, id: 'kots' }],
      [e16.t0 - 0.15, FULL, { push: 1.03, id: 'pile2' }],
      [e17.t0 - 0.15, KC, { id: 'kc2' }],
      [e18.t0 - 0.15, { x: 1253, y: 603, z: 1.62 }, { push: 1.02, id: 'blank' }],
      [e19.t0 - 0.15, KC, { id: 'k2' }],
      [tAni - 0.3, INS, { id: 'flask2' }],
      [e20.t0 - 0.15, { x: 1000, y: 520, z: 1.12 }, { push: 1.05, id: 'wide2' }],
      [tKnow - 0.12, { subj: ['Z'], type: 'mcu', lead: 80 }, { push: 1.03, id: 'zwise' }],
      [e21.t0 - 0.15, { subj: ['U'], type: 'cu', lead: -90 }, { push: 1.03, id: 'ucu' }]], CAST, thL('o22') ? thL('o22').t0 - 0.15 : TL.duration, { J: { x: ZX - 172, y: GY - 400, r: 58 } }); }
  const PL = window._thPlanE; let sh = PL.shots[0]; for (const q of PL.shots) if (t >= q.t0) sh = q;
  const vis = k => !sh.hide.includes(k);
  // 글자가 든 소품(꼬리표·팻말)이 화면 가장자리에 걸치면 그 샷 내내 감춘다. 샷 처음과 끝의 카메라로 한 번만 따진다
  const whole = (key, x0, x1, y0, y1, sub) => { const W = sh._w || (sh._w = {}); if (W[key] == null) { let ok = true;
      for (const tt of [sh.t0 + 0.02, sh.t1 - 0.02]) { const c = gfxCam(PL.keys, tt), ax = c.x - 960 / c.z, bx = c.x + 960 / c.z, ay = c.y - 540 / c.z, by = c.y + 540 / c.z;
        const out = x1 < ax || x0 > bx || y1 < ay || y0 > by, inn = x0 >= ax + 12 && x1 <= bx - 12 && y0 >= ay + 10 && y1 <= by - (sub ? 150 : 10) / c.z; if (!out && !inn) ok = false; }
      W[key] = ok; } return W[key]; };
  const kTo = t >= e15.t0 - 0.3 && t < e19.t0 - 0.3 ? 'Z' : 'U';
  const D = gfxDirect(t, CAST, { to: { K: kTo, Z: 'K', U: 'K' }, focus: [[tGl - 0.05, tEg - 0.2, PX - 20, GY - 230], [tFl - 0.05, e10.t1 + 0.5, PX + 44, GY - 230], [e12.t0 - 0.1, e12.t1 + 0.6, LX, GY - 60, ['Z', 'U']], [tSet - 0.05, e16.t1 + 0.1, LX, GY - 90, ['Z']], [tAni - 0.2, e19.t1 + 0.6, PX + 44, GY - 230], [tIj + 0.25, tGul - 0.3, ZX + 300, GY - 800, ['Z']]] });
  const hits = [[tSv[0] + 0.46, 5, 0.18], [tSv[1] + 0.46, 5, 0.18], [tSv[2] + 0.32, 6, 0.2], [tZe, 7, 0.22], [tAni, 9, 0.25], [tSlap, 12, 0.3]];
  let cam = gfxShake(gfxDrift(gfxCam(PL.keys, t), t, 3, 4), t, hits);
  const mood = gfxMood(t, [[tYak, 0.5, 1.2], [e11.t0, 0.25, 1.5], [tIj, -0.2, 2.0], [e15.t0, -0.3, 1.5], [e18.t0, -0.42, 1.0], [tSlap, 0.55, 1.4], [e20.t0 + 0.3, 0.15, 2.5]]);
  /* --- 머릿속 칸(신하 제로): 9번에 다섯 장이 차고, 12번에 두루마리로 날아간다 --- */
  const fly = [tSv[0], tSv[0] + 0.14, tSv[1], tSv[1] + 0.14, tSv[2]], FD = 0.32, gone = fly.filter(x => t >= x).length;
  const nIn = t < tAll9 ? 0 : Math.min(5, (t - tAll9) / 0.22), nMind = t < e12.t0 - 0.3 ? nIn : 5 - gone, heavy = nMind >= 4.5 ? 1 : 0;
  /* --- 왕 --- */
  const kta = gfxTalkAct(t, 'K', 5), tagNod = n === 8 ? actNod(t, tItem + 0.1, 1, 9, 0.34) + actNod(t, tItem + 0.66, 1, 9, 0.34) : 0, tagTilt = n === 8 ? 5 * (thS(t, tItem + 0.34, 0.15) - thS(t, tItem + 0.6, 0.15)) + 5 * (thS(t, tItem + 0.9, 0.15) - thS(t, tItem + 1.3, 0.15)) : 0;
  const kBase = n === 10 ? (t > tGi - 0.3 ? 'ml왕의심' : 'ml왕') : n === 14 || n === 17 || n === 18 ? 'ml왕의심' : n === 19 ? (t > tSlap ? 'ml왕깨달' : 'ml왕의심') : 'ml왕';
  const kPose = actPose([[0, 'th왕'], [tTe - 0.1, 'th왕가리킴', { f: 3, z: 0.6 }], [tAb + 1.0, 'th왕', { f: 2.4, z: 0.8 }], [tIj - 0.4, 'th왕아래', { f: 2.8, z: 0.7 }], [tGul - 0.2, 'th왕', { f: 2.4, z: 0.8 }], [tZe - 0.06, 'th왕아래', { f: 3.4, z: 0.55 }], [e15.t1 + 0.4, 'th왕', { f: 2.4, z: 0.8 }], [tAni - 0.12, 'th왕손사래', { f: 3.2, z: 0.55 }], [tGwi - 0.1, 'th왕가리킴', { f: 3.2, z: 0.55 }], [e19.t1 + 0.5, 'th왕', { f: 2.4, z: 0.8 }]], t);
  const kA = gfxAct(D.K), king = thK(Object.assign({ x: KX, y: KY, s: 1, t, pose: kPose }, kA, { headDy: kA.headDy + tagNod, tilt: kA.tilt + tagTilt, ex: gfxEx(gfxFace('thkf', kBase, t, 'K', { brow: 6 }), D.K), sy: kta.sy, light: 1 }));
  const sx0 = KX - 108, staff = `<path d="M${sx0} ${KY + 2} V${KY - 486}" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M${sx0} ${KY + 2} V${KY - 486}" stroke="#C9965A" stroke-width="9" stroke-linecap="round"/><path d="M${sx0} ${KY - 480} Q${sx0 - 26} ${KY - 520} ${sx0} ${KY - 556} Q${sx0 + 26} ${KY - 520} ${sx0} ${KY - 480} Z" fill="#F2B63C" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><rect x="${sx0 - 13}" y="${KY - 484}" width="26" height="12" rx="5" fill="#2FA5A0" stroke="${INK}" stroke-width="4"/>`;
  /* --- 테우트 --- */
  const uta = gfxTalkAct(t, 'U', 7), hugU = t >= tAb + 0.1 && t < e14.t0 - 0.1;
  const uBase = n <= 9 ? 'z뿌듯' : n === 10 ? (t > tGl ? 'z반짝' : 'z뿌듯') : n <= 12 ? 'z뿌듯' : n === 13 ? (t > tAb ? 'z민망' : 'z기본') : n === 14 ? 'z당황' : n <= 17 ? 'z기본' : n === 18 ? 'z민망' : n === 19 ? (t > tAni ? 'z충격' : 'z당황') : n === 20 ? 'z삐짐' : (t >= tFz - 0.45 ? 'th말하려' : 'z기본');
  const uPose = actPose([[0, '서기'], [e10.t0 - 0.1, 'ml가리킴L', { f: 3, z: 0.6 }], [tEg - 0.1, 'ml으쓱', { f: 3, z: 0.55 }], [tGi + 0.4, '서기', { f: 2.6, z: 0.7 }], [tFl - 0.15, 'ml가리킴L', { f: 3.2, z: 0.55 }], [e10.t1 + 0.5, '서기', { f: 2.4, z: 0.8 }], [tAb + 0.05, '안기', { f: 3, z: 0.6 }], [e14.t0 - 0.1, '서기', { f: 2.4, z: 0.8 }], [e21.t0 + 0.25, 'th손들기L', { f: 3, z: 0.55 }]], t);
  const sky18 = n === 18 && t > e18.t0 + 0.5, uA = sky18 ? { look: [0.7, -0.9], turn: 0.55, headDy: -6, tilt: 4, sy: 1, rot: 0 } : gfxAct(D.U);
  const theuth = thU(Object.assign({ x: UX, y: GY, s: 1, t, pose: uPose }, uA, { ex: sky18 ? fEx(uBase) : gfxEx(gfxFace('thuf', uBase, t, 'U', { brow: 5 }), D.U), sy: uta.sy, light: -1 }));
  const bird = thBird(UX + 88, GY - 274, 0.74, t, { face: 1, nod: actNod(t, tGl + 0.1, 2, 6, 0.3) + (sky18 ? -5 : 0) });
  const hugHands = (x, y, sc) => [-44, 44].map(dx => `<circle cx="${f1(x + dx * sc)}" cy="${f1(y + (dx > 0 ? -5 : 5) * sc)}" r="${f1(22 * sc)}" fill="#fff" stroke="${INK}" stroke-width="${f1(7 * sc)}"/>`).join('');      // 끌어안은 두루마리 위로 보이는 두 손(없으면 가슴에 붙은 것처럼 보인다)
  const uScroll = hugU ? `<g transform="translate(${UX} ${GY - 236}) rotate(-12)">${thRoll(110)}</g>` + hugHands(UX, GY - 240, 1) : '';
  /* --- 제로(왕의 말을 외워 두는 신하) --- */
  const zta = gfxTalkAct(t, 'Z', 2), hugZ = t >= tMit && t < e15.t0 - 0.2, wise = n === 20, toCam = (n === 9 && t >= tTurn && t < tTurn + 1.5) || n === 18;
  const zBase = n === 8 ? 'z기본' : n === 9 ? (t < tTurn ? 'z멍' : 'z당황') : n === 10 ? (t > tGl + 0.2 ? 'z반짝' : 'z기본') : n === 11 ? 'z반짝' : n <= 13 ? 'z뿌듯' : n === 14 ? (t > tIj ? 'z당황' : 'z기본') : n === 15 ? 'z당황' : n === 16 ? 'z뿌듯' : n === 17 ? 'z빵긋' : n === 18 ? (t < e18.t0 + 0.9 ? 'z빵긋' : 'z민망') : n === 19 ? 'z민망' : 'z히죽';
  const zPose = actPose([[0, '서기'], [tAn - 0.1, '만세', { f: 3.2, z: 0.5 }], [e11.t1 + 0.15, '서기', { f: 2.6, z: 0.7 }], [tMit - 0.1, '안기', { f: 3, z: 0.6 }], [e15.t0 - 0.15, '서기', { f: 3, z: 0.6 }], [tSet - 0.2, 'th아래R', { f: 3.2, z: 0.55 }], [e18.t0 + 1.1, '서기', { f: 1.6, z: 0.9 }], [e20.t0 - 0.25, '턱괴기', { f: 2.6, z: 0.7 }]], t);
  const zj = gfM(actHit(t, tZe + 0.05, 0.08, 5, 7), gfHop(t, tSv[2] + 0.4, 26, 0.3), gfHop(t, tAn, 18, 0.26));
  const zA = toCam ? { look: [0, 0.05], turn: 0, headDy: 0, tilt: n === 18 ? 0 : 3, sy: 1, rot: 0 } : (n === 9 && t < tTurn ? { look: [-0.9, -0.2], turn: -0.8, turnK: 40, turnSq: 0.13, headDy: 0, tilt: 0, sy: 1, rot: 0 } : gfxAct(D.Z));
  const kSp = window._thSpK = n >= 14 ? gfIn(t, tIj + 0.3, 3.2, 0.45) : 0, swSp = Math.sin(t * 2.1) * 3 + (n === 18 ? Math.sin((t - e18.t0) * 9) * 9 * thS(t, e18.t0 + 0.2, 0.3) * (1 - thS(t, e18.t0 + 1.7, 0.5)) - 10 * thS(t, e18.t0 + 0.2, 0.4) * (1 - thS(t, e18.t0 + 1.7, 0.5)) : 0);      // 18번: 바람에 싹이 눕는다
  const zy = GY + (zj.dy || 0), zero = thZe(Object.assign({ x: ZX, y: zy, s: ZS, t, pose: zPose }, zA, { tilt: (zA.tilt || 0) + 5 * heavy, headDy: (zA.headDy || 0) + 5 * heavy + (zta.headDy || 0) * (toCam ? 1 : 0), ex: toCam ? gfxFace('thzf2', zBase, t, 'Z') : gfxEx(gfxFace('thzf2', zBase, t, 'Z'), D.Z), sx: zj.sx, sy: zj.sy * zta.sy, light: 1, sprout: kSp, sproutSw: swSp }));
  const zScroll = hugZ ? `<g transform="translate(${ZX} ${GY - 232 * ZS}) rotate(8)">${thRoll(104)}</g>` + hugHands(ZX, GY - 236 * ZS, ZS) : '';
  const strap = wise ? (k => k < 0.02 ? '' : [[-76, -262, 62, -200], [76, -262, -62, -200]].map(([a, b, c, d]) => `<path d="M${f1(ZX + a * ZS)} ${f1(zy + b * ZS)} L${f1(ZX + c * ZS)} ${f1(zy + d * ZS)}" stroke="${INK}" stroke-width="13" stroke-linecap="round" opacity="${thN(Math.min(1, k))}"/><path d="M${f1(ZX + a * ZS)} ${f1(zy + b * ZS)} L${f1(ZX + c * ZS)} ${f1(zy + d * ZS)}" stroke="#9A6B3A" stroke-width="6" stroke-linecap="round" opacity="${thN(Math.min(1, k))}"/>`).join(''))(gfIn(t, e20.t0 + 0.02, 3.2, 0.45)) : '';      // 두루마리를 매단 엇갈린 끈(끈이 없으면 두루마리가 떠 보인다)
  const zDeck = wise ? strap + [[-80, -262, -70], [80, -262, 70], [-66, -196, -84], [66, -196, 84]].map(([dx, dy, r], i) => `<g transform="translate(${f1(ZX + dx * ZS)} ${f1(zy + dy * ZS)}) rotate(${r}) scale(${thN(0.62 * gfIn(t, e20.t0 + 0.05 + i * 0.08, 3.2, 0.45))})">${thRoll(96)}</g>`).join('') + `<path d="M${ZX + 96} ${f1(zy - 440 * ZS)} L${ZX + 136} ${f1(zy - 520 * ZS)}" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M${ZX + 96} ${f1(zy - 440 * ZS)} L${ZX + 136} ${f1(zy - 520 * ZS)}" stroke="#D9B45A" stroke-width="6" stroke-linecap="round"/>` : '';
  /* --- 저장이: 12번에 톡 --- */
  const jv = gfxVoice(t, 'J'), tJ = e12.t0 - 0.2, JX = ZX - 172, JY = GY - 330, jOn = t >= tJ && vis('Z') && vis('J') && n <= 20;
  const sav = jOn ? thJ(JX, JY + (1 - Math.min(1, gfIn(t, tJ, 3.2, 0.42))) * 40, 0.8 * Math.min(1.08, gfIn(t, tJ, 3.2, 0.42)), { t, look: n === 12 ? [0.8, 0.5] : n === 18 ? [0.8, 0.7] : [0.75, -0.1], talk: jv ? jv.e : 0, ex: n === 12 ? 'proud' : n === 18 ? 'shy' : n >= 14 && n <= 19 ? 'shy' : 'on', arm: n === 12 ? 'up' : n === 18 && t > e18.t0 + 0.9 ? 'aim' : 'down', aim: [1, 0.5], icon: n === 12 ? gfBeat(t, tSv[0], 0.4, 4, 9) * gfBeat(t, tSv[1], 0.4, 4, 9) * gfBeat(t, tSv[2], 0.4, 4, 9) : 1 }) : '';
  /* --- 소품: 받침돌 + 덮개 + 펼친 두루마리 + 약병과 이름표 --- */
  const top = GY - 172, kCl = thS(t, tGl + 0.02, 0.5);
  let ped = `<rect x="${PX - 56}" y="${GY - 150}" width="112" height="150" fill="#E6D2A2" stroke="${INK}" stroke-width="8"/><path d="M${PX - 40} ${GY - 100} H${PX + 40} M${PX - 40} ${GY - 56} H${PX + 40}" stroke="#CDB57C" stroke-width="5" opacity=".7"/><rect x="${PX - 72}" y="${top}" width="144" height="28" rx="8" fill="#F1E2B8" stroke="${INK}" stroke-width="8"/>`;
  const sheet = `<g transform="translate(${PX - 26} ${top - 4})"><rect x="-44" y="-70" width="88" height="62" fill="#F7EBC6" stroke="${INK}" stroke-width="5"/><g transform="translate(-36 -54) scale(.62)">${thGlyphs(6, '#5A3A1E', 0, 5)}</g><g transform="translate(-36 -38) scale(.62)">${thGlyphs(6, '#5A3A1E', 2, 5)}</g><g transform="translate(-36 -22) scale(.62)">${thGlyphs(5, '#5A3A1E', 4, 5)}</g><rect x="-52" y="-80" width="104" height="16" rx="8" fill="#E3CC8E" stroke="${INK}" stroke-width="5"/><rect x="-52" y="-14" width="104" height="16" rx="8" fill="#E3CC8E" stroke="${INK}" stroke-width="5"/></g>`;
  if (t >= tGl) ped += sheet + gfTwinkle(t, PX - 70, top - 86, 13, 1, '#FFD84A') + gfTwinkle(t, PX + 22, top - 96, 10, 3, '#fff');
  if (kCl < 0.999) ped += mlOp(1 - gfK(0.5, 1, kCl), `<g transform="translate(${f1(PX + kCl * 190)} ${f1(top - kCl * 250 + kCl * kCl * 90)}) rotate(${f1(kCl * 70)})"><path d="M-78 4 Q-74 -96 0 -104 Q74 -96 78 4 Z" fill="#2FA5A0" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-70 -14 Q0 -30 70 -14" fill="none" stroke="#F2B63C" stroke-width="6" stroke-dasharray="12 10"/></g>`);
  const fx0 = PX + 44, kFl = gfIn(t, tFl, 3.2, 0.42), newTag = t >= tSlap, sl = gfxSlap(t, tSlap, { fly: 0.22, s0: 2.4, r0: -16 });
  if (t >= tFl) { ped += `<g transform="translate(${fx0} ${top}) scale(${thN(kFl)})">${thFlask()}</g>`;
    if (t >= tYak) { const kT = gfIn(t, tYak, 3, 0.42), sway = 4 * Math.exp(-(t - tYak) * 1.6) * Math.sin((t - tYak) * 8), fall = t - tSlap;
      const TX = PX - 26, holeX = (txt, fs) => TX + (gfTextW(txt, fs) + fs * 1.4 + 28) / 2 - 17, hx = t >= tSlap ? holeX('귀띔의 약', 30) : holeX('기억과 지혜의 약', 26);
      const str = `<ellipse cx="${fx0}" cy="${top - 71}" rx="11" ry="4" fill="none" stroke="#7A5630" stroke-width="3.5"/><path d="M${fx0 + 10} ${top - 70} Q${f1(Math.max(PX + 84, hx - 6))} ${top - 52} ${f1(Math.max(PX + 88, hx))} ${top - 4} Q${f1(Math.max(PX + 90, hx + 4))} ${top + 26} ${f1(hx)} ${top + 46}" fill="none" stroke="#7A5630" stroke-width="3.5" stroke-linecap="round"/>`;
      const tagOk = whole('tag', TX - 150, TX + 150, top + 20, top + 84);
      if (!tagOk) ped += str;
      else if (!newTag) ped += str + `<g transform="translate(${TX} ${top + 52}) rotate(${f1(sway)}) scale(${thN(kT)})">${thLabel('기억과 지혜의 약', { fs: 26 })}</g>` + (t >= tAni ? mlX(t, tAni, TX, top + 52, 0.62) : '');
      else ped += (fall < 0.62 ? mlOp(1 - gfK(0.3, 0.6, fall), `<g transform="translate(${f1(TX - 40 * fall)} ${f1(top + 52 + 60 * fall + 260 * fall * fall)}) rotate(${f1(-50 * fall)})">${thLabel('기억과 지혜의 약', { fs: 26 })}</g>`) : '') + str + (sl.op > 0 ? `<g opacity="${sl.op}" transform="translate(${TX} ${top + 52}) rotate(${f1(-3 + sl.rot)}) scale(${thN(sl.s)})">${thLabel('귀띔의 약', { fs: 30, bg: '#FFE98A' })}</g>` : ''); } }
  /* --- 두루마리 더미(12번): 쪽지가 날아와 두루마리가 된다 --- */
  const rollAt = [[LX - 28, GY - 23, tSv[0] + 0.46], [LX + 28, GY - 23, tSv[1] + 0.46], [LX, GY - 62, tSv[2] + 0.32]];
  let pile = '', fxw = ''; rollAt.forEach(([x, y, t0], i) => { if (t < t0 || (i === 2 && hugZ)) return; pile += `<g transform="translate(${x} ${y}) scale(${thN(gfIn(t, t0, 3.2, 0.45))})">${thRoll(100)}</g>`; fxw += gfPuff(t, t0, x, y, 0.9, '#FFF6D8') + gfStarBurst(t, t0, x, y, { n: 4, r0: 16, r1: 90, size: 11 }); });
  let notes = ''; fly.forEach((t0, i) => { const f = thFly(t, t0, FD, [ZX + (i % 2 ? 26 : -18), GY - 590 * ZS], [LX, GY - 50], 90); if (f) notes += `<g transform="translate(${f1(f.x)} ${f1(f.y)}) rotate(${f1(f.rot)}) scale(${thN(lerp(1.15, 0.6, f.k))})">${thNote()}</g>`; });
  /* --- 16번: 셋째 두루마리를 펼친 그림(더미 위) --- */
  let callout = ''; if (n === 16 || (n === 17 && t < e17.t0 + 0.1)) { const k = gfIn(t, tSet, 3.2, 0.45) * (1 - thS(t, e17.t0 - 0.14, 0.12)), cx = LX + 110, cy = GY - 380, CS = 0.92, kd = t >= tDul ? gfIn(t, tDul, 3.4, 0.42) : 0;
    if (k > 0.01) callout = `<path d="M${LX + 6} ${GY - 86} L${cx - 40} ${f1(cy + 82)}" stroke="${INK}" stroke-width="5" stroke-dasharray="10 9"/><g transform="translate(${cx} ${cy}) scale(${thN(k * CS)})">` + gfPanel(250, 190, { bg: '#F7EBC6', r: 18 }) + (kd > 0.01 ? `<rect x="-112" y="-40" width="224" height="38" rx="10" fill="#FFE98A" opacity="${thN(Math.min(1, kd) * 0.95)}"/>` : '') +
      [0, 1, 2, 3].map(i => `<g transform="translate(-100 ${-58 + i * 38})">${thGlyphs(9, i === 1 && kd > 0.5 ? '#2B1A0A' : '#8A6A44', i * 2, 4.5)}</g>`).join('') + (kd > 0.01 ? `<g transform="translate(-136 -22) scale(${thN(kd * 0.8)})">${gfIcon('pin')}</g>` : '') + `<g transform="translate(-74 -112) scale(${thN(gfBeat(t, tSet + 0.1, 0.16, 4, 9))})">${gfChip('셋째', { size: 28, bg: '#FFF6D8' })}</g></g>` + gfStarBurst(t, tDul, cx - 92, cy - 18, { n: 5, r0: 14, r1: 80, size: 10 }); }
  /* --- 발명품과 꼬리표(8번) --- */
  // 팻말 다섯 개는 한 묶음: 하나라도 화면 가장자리나 자막 자리에 걸치는 샷에서는 모두 감춘다
  const invOk = n <= 10 && TH_INV.map(([name], i) => whole('inv' + i, 1626 + i * 62 - gfTextW(name, 30) / 2 - 30, 1626 + i * 62 + gfTextW(name, 30) / 2 + 30, GY - 114 - (i % 2) * 64 - 32, GY - 114 - (i % 2) * 64 + 32, true)).every(Boolean);
  let inv = ''; TH_INV.forEach(([name, svg], i) => { const x = 1626 + i * 62, tt0 = tItem + i * 0.28, k = t >= tt0 ? gfIn(t, tt0, 3.4, 0.45) : 0, ty = GY - 114 - (i % 2) * 64;
    inv += `<g transform="translate(${x} ${GY - 6})">${svg}</g>` + (k > 0.01 && invOk ? `<path d="M${x} ${GY - 66} V${ty + 24}" stroke="${INK}" stroke-width="4"/><g transform="translate(${x} ${ty}) scale(${thN(k)})">${gfChip(name, { size: 30, bg: '#FFF6D8' })}</g>` : '') + gfStarBurst(t, tt0, x, ty, { n: 4, r0: 12, r1: 60, size: 9 }); });
  /* --- 18번: 바람과 굴러가는 마른 풀 --- */
  let wind = ''; if (n === 18) { const u = t - e18.t0, bx = lerp(1900, 760, gfK(0.1, 2.3, u)), by = GY + 14 - Math.abs(Math.sin(u * 5)) * 22;
    wind = `<g transform="translate(${f1(bx)} ${f1(by)}) rotate(${f1(-u * 260)})"><circle r="26" fill="none" stroke="#8E6A30" stroke-width="6"/><path d="M-22 -8 Q0 -30 20 -10 Q4 6 -14 18 M-8 -22 Q10 0 -4 24 M-24 6 Q0 -4 24 8" fill="none" stroke="#8E6A30" stroke-width="4.5" stroke-linecap="round"/></g>` + [0, 1, 2].map(i => { const k = gfK(0.2 + i * 0.3, 1.1 + i * 0.3, u); return k > 0 && k < 1 ? `<path d="M${f1(lerp(1900, 500, k))} ${GY - 430 + i * 120} h${130 + i * 30}" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="${thN(Math.sin(Math.PI * k) * 0.7)}"/>` : ''; }).join(''); }
  /* --- 이름표 · 감정 기호 --- */
  const tagOff = 1 - thS(t, e9.t0 - 0.35, 0.3);
  let tags = (t >= tNmU && tagOff > 0.01 ? `<g transform="translate(${UX + 6} ${GY - 716}) scale(${thN(gfIn(t, tNmU, 3, 0.42) * tagOff)})">${thTag('발명의 신 테우트', { fs: 30, len: 30, sway: 5 * Math.exp(-(t - tNmU) * 1.6) * Math.sin((t - tNmU) * 8) })}</g>` : '') + (t >= tNmK && tagOff > 0.01 ? `<g transform="translate(${KX + 10} ${KY - 716}) scale(${thN(gfIn(t, tNmK, 3, 0.42) * tagOff)})">${thTag('타무스 왕', { fs: 30, len: 30, sway: 5 * Math.exp(-(t - tNmK) * 1.6) * Math.sin((t - tNmK) * 8) })}</g>` : '');
  if (n === 9 && t >= tZn) tags += `<g transform="translate(${ZX + 8} ${GY - 706 * ZS}) scale(${thN(gfIn(t, tZn, 3, 0.42))})">${thTag('제로', { fs: 30, len: 30, sway: 5 * Math.exp(-(t - tZn) * 1.6) * Math.sin((t - tZn) * 8) })}</g>` + gfStarBurst(t, tZn, ZX + 8, GY - 640 * ZS, { n: 6, r0: 20, r1: 100 });
  if (n === 14 && vis('Z')) tags += mlOp(1 - thS(t, tGul - 0.42, 0.25), gfChipAt(t, tIj + 0.55, ZX + 152, GY - 596, '잊음', { size: 32, bg: '#E6F6DF' }));      // 싹이 무엇인지 한 번 이름 붙인다(왕의 낱말 그대로)
  let em = (vis('Z') ? gfEmote(t, tTurn + 0.1, ZX + 150, GY - 540, 'q', { hold: 1.2, s: 0.9 }) + gfEmote(t, tAn, ZX + 156, GY - 512, 'idea', { hold: 1.0, s: 0.85 }) + gfEmote(t, tZe + 0.05, ZX + 150, GY - 540, 'bang', { hold: 0.9, s: 0.85 }) + gfEmote(t, e18.t0 + 0.9, ZX + 150, GY - 540, 'sweat', { hold: 1.1, s: 0.85 }) : '') +
    (vis('U') ? gfEmote(t, e18.t0 + 0.7, UX + 150, GY - 560, 'note', { hold: 1.2, s: 0.8 }) + gfEmote(t, tAni + 0.15, UX - 150, GY - 560, 'shock', { hold: 0.8, s: 0.9 }) : '') + (vis('K') ? gfEmote(t, tGi + 0.2, KX + 170, KY - 560, 'dots', { hold: 1.2, s: 0.85 }) : '');
  // 21번: 굳은 뒤의 빈 말풍선(테우트의 대답 자리)
  if (n === 21 && T >= tFz - 0.15) { const k = gfIn(T, tFz - 0.15, 3, 0.45); em += `<g transform="translate(${UX - 290} ${GY - 470}) scale(${thN(k)})"><path d="M96 34 L170 78 L112 6 Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><rect x="-130" y="-70" width="260" height="140" rx="60" fill="#fff" stroke="${INK}" stroke-width="7"/><path d="M100 30 L118 12" stroke="#fff" stroke-width="10"/><rect x="-86" y="-12" width="172" height="24" rx="12" fill="none" stroke="#B9C2D3" stroke-width="5" stroke-dasharray="12 10"/></g>`; }
  /* --- 층 쌓기 --- */
  if (!vis('K')) gfxUnmark('왕'); if (!vis('U')) gfxUnmark('테우트'); if (!vis('Z')) gfxUnmark('제로');
  const set = thEgyptSet(t), sun = gfxProj(cam, 1660, 40, 0.12), OTSC = { Z: { cloth: '#3D4F7A', hair: '#FBF7EA', band: '#59B7F5', noEar: true, over: (R, hy) => { const q = v => f1(v), flap = `M${q(-R * 0.985)} ${q(hy - R * 0.17)} Q${q(-R * 1.08)} ${q(hy + R * 0.55)} ${q(-R * 0.92)} ${q(hy + R * 1.18)} Q0 ${q(hy + R * 1.34)} ${q(R * 0.92)} ${q(hy + R * 1.18)} Q${q(R * 1.08)} ${q(hy + R * 0.55)} ${q(R * 0.985)} ${q(hy - R * 0.17)} Q0 ${q(hy + R * 0.01)} ${q(-R * 0.985)} ${q(hy - R * 0.17)} Z`, band = `M${q(-R * 0.97)} ${q(hy - R * 0.2)} Q0 ${q(hy - R * 0.02)} ${q(R * 0.97)} ${q(hy - R * 0.2)}`;
      // 뒤에서 본 머릿수건: 띠 아래로 목덜미까지 내려오는 천 + 띠 + 밑단 줄무늬 + (14번 뒤로는) 머리 위의 싹
      return `<path d="${flap}" fill="#FBF7EA" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/><path d="M${q(-R * 0.86)} ${q(hy + R * 1.0)} Q0 ${q(hy + R * 1.16)} ${q(R * 0.86)} ${q(hy + R * 1.0)}" fill="none" stroke="#59B7F5" stroke-width="${q(R * 0.07)}" stroke-linecap="round" opacity=".85"/><path d="${band}" fill="none" stroke="${INK}" stroke-width="${q(R * 0.2)}" stroke-linecap="round"/><path d="${band}" fill="none" stroke="#59B7F5" stroke-width="${q(R * 0.12)}" stroke-linecap="round"/>` +
        `<g transform="translate(${q(R * 0.06)} ${q(hy - R + 6)}) scale(${thN(R / 118)}) translate(-207 -50)">${thSproutHead(window._thSpK || 0, 0)}</g><path d="${flap}" fill="#1B2440" opacity=".06"/>`; } } };
  const kG = vis('K') ? staff + shadow(KX, KY + 2, 120, 0.26) + king : '', zG = vis('Z') ? shadow(ZX, GY + 2, 104, 0.26) + zero + zScroll + zDeck : '', uG = vis('U') ? shadow(UX, GY + 2, 116, 0.26) + theuth + uScroll + bird : '';
  const lit = set.dais + set.mat + inv + kG + ped + pile + zG + uG;
  /* --- 화면 표시(화면 좌표) --- */
  let hud = (n <= 9 ? mlOp(1 - thS(t, e10.t0 - 0.5, 0.3), gfChipAt(t, tOpen + 0.7, 222, 96, '옛 이집트', { size: 34, icon: 'sun' })) : '');
  if (t >= tAll9 - 0.3 && n <= 19) hud += thMind(t, { x: 1700, y: 106, t0: tAll9 - 0.3, n: nMind, sprout: n >= 14 ? thS(t, tIj + 0.3, 0.6) : 0, shake: n === 18 ? e18.t0 + 0.35 : (gone ? fly[gone - 1] : null), noFaint: true });
  if (n === 20) { const k = gfIn(t, e20.t0 + 0.1, 3.2, 0.45), v1 = easeInOut(gfK(tKnow - 0.1, tKnow + 0.9, t)), j = gfShake(t, tSeem, 8, 0.35);
    hud += `<g transform="translate(${f1(1620 + j[0])} ${f1(190 + j[1])}) scale(${thN(k)})">` + gfPanel(470, 200, {}) + gfT(-205, -34, '겉보기', 32, GFC.navy, { anchor: 'start' }) + `<g transform="translate(-70 -44)">${gfBar(260, v1, { col: '#FFC25A' })}</g>` + gfT(-205, 52, '머릿속', 32, GFC.navy, { anchor: 'start' }) + `<g transform="translate(-70 42)">${gfBar(260, 0, {})}</g></g>`; }
  // 8번 첫머리: 7번의 빈칸 줄을 이어 받은 파피루스. 줄 위에 이야기꾼과 듣는 이의 먹그림이 그려지고, 줄을 따라 위아래로 갈라져 열린다
  if (T < tOpen + 1.05) { const g = 660 * easeInOut(gfK(tOpen, tOpen + 0.95, T)), kd = gfK(e8.t0 - 0.1, e8.t0 + 0.95, T), ink = '#5A3A1E', dsh = (len, k) => `pathLength="1" stroke-dasharray="1" stroke-dashoffset="${thN(1 - clamp(k, 0, 1))}"`;
    const sk = `<g fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">` +
      `<path d="M1012 624 Q1008 596 1014 574 M1014 580 Q992 566 996 548 Q1000 532 1016 536 Q1024 522 1040 530 Q1054 536 1046 554 Q1052 570 1032 574 Q1022 580 1014 574" ${dsh(1, kd * 2.2)}/>` +
      `<path d="M1088 624 V598 M1088 606 L1078 618 M1088 604 L1104 592 M1088 598 m-9 -9 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0" ${dsh(1, kd * 2.2 - 0.6)}/>` +
      `<path d="M1140 624 Q1136 612 1144 606 M1144 606 L1158 612 L1166 624 M1144 606 m-8 -8 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0" ${dsh(1, kd * 2.2 - 1.1)}/></g>`;
    const paper = `<g transform="translate(960 540) scale(${thN(600 / 190)}) translate(-1085 -624)">${thPapySheet()}${sk}<path d="M990 624 H1180" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></g>` + gfxGrade('gold', 0.5) + gfxVignette(0.42);
    const edge = (y, up) => `<rect x="-40" y="${f1(y - (up ? 30 : 0))}" width="2000" height="30" fill="#C9A866" stroke="${INK}" stroke-width="6"/><rect x="-40" y="${f1(y - (up ? 22 : -8))}" width="2000" height="8" fill="#FBF0CC" opacity=".7"/>`;
    const era = thEraChips(T);
    hud += g < 1 ? paper + era : `<g transform="translate(0 ${f1(-g)})"><g clip-path="url(#thTop)">${paper}</g>${edge(540, true)}${era}</g><g transform="translate(0 ${f1(g)})"><g clip-path="url(#thBot)">${paper}</g>${edge(540, false)}</g>`; }
  // 21번: 그림으로 굳고(바랜 색 + 종이결 + 테두리), 책이 덮인다
  if (n === 21 && T >= tFz - 0.05) { const kF = thS(T, tFz - 0.05, 0.5), kC = easeInOut(gfK(tCl, tCl + 0.6, T));
    hud += gfxGrade('old', 0.9 * kF) + mlOp(0.55 * kF, Array.from({ length: 16 }, (_, i) => `<path d="M-40 ${40 + i * 68} H1960" stroke="#B9965A" stroke-width="3" opacity=".5"/>`).join('')) + mlOp(kF, `<rect x="36" y="32" width="1848" height="1016" rx="26" fill="none" stroke="#6B4A2A" stroke-width="16"/><rect x="60" y="56" width="1800" height="968" rx="14" fill="none" stroke="#6B4A2A" stroke-width="5"/>`);
    if (kC > 0) { const x = lerp(1980, -40, kC); hud += `<rect x="${f1(x)}" y="-40" width="2040" height="1160" fill="#6B3F22"/><rect x="${f1(x)}" y="-40" width="46" height="1160" fill="#4A2A14"/><rect x="${f1(x + 120)}" y="80" width="1700" height="920" rx="24" fill="none" stroke="#C9A04A" stroke-width="10"/><rect x="${f1(x + 160)}" y="120" width="1620" height="840" rx="14" fill="none" stroke="#C9A04A" stroke-width="4"/>` + gfT(x + 1000, 470, '플라톤', 60, '#C9A04A') + gfT(x + 1000, 620, '파이드로스', 136, '#C9A04A'); } }
  return gfxCompose({ cam, defs: gfDefs() + TH_DEFS + TH_DEFS2 + gfxDefs({ shadow: '#5A3E22', lights: [{ id: 'thLe', amb: '#D6CAB8', key: { x: sun[0], y: sun[1], z: 900 * cam.z, col: '#FFF0C0', k: 0.72 * mood.light }, rim: { dx: 7, dy: -4, col: '#FFF2B8', k: 0.75 }, bump: 5, relief: 8 }] }),
    far: [[0.12, set.sky + set.dunes], [0.3, set.river], [0.62, set.wall], [0.86, set.cols], [1, set.ground]],
    lit: [[lit, 1]], light: 'thLe', ots: sh.ots ? gfxOTS(sh.ots.side, Object.assign({ t, cam, dark: 0.06 }, OTSC[sh.ots.who])) : '',
    glow: notes + fxw + sav + callout + wind + tags + em, fg: set.fg, fgDepth: 1.3, fgFd: 1.9, grade: gfxGrade('warm', 0.32), mood: mood.over, vig: gfxVignette(0.36, '#3A2410'), hud });
}
