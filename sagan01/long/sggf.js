/* 세이건 편(만약에, 세이건처럼 내 고민을 멀리서 본다면?) 장면 — 1막(대본 1~24번).
   새 얼굴(zw/zero2.js) + 게임 감각 층(zw/gf.js). 새 이름은 모두 sg 접두사(세한도 편 shgf.js는 읽지 않는다).
   한 편을 꿰는 표시 둘: 제로 머리 위의 고민 구름(장면 안), 파란 점 채점판(오른쪽 위, 월 화 수).
   장면 함수는 (t, lt, a, line) → { g(카메라 안), cam[cx, cy, z], hud(false면 표시 숨김), over(화면 좌표 덧그림) } */
const SGC = { wall: '#E6ECF3', wall2: '#D0D9E4', floor: '#B7BFCB', space: '#0B1020', space2: '#1A2244', dot: '#9FC9FF', streak: '#C98A4E', paper: '#FFFDF6', sepia: '#C9A46A' };
const sgFix = n => ({ expr: n, prev: n, k: 1, blink: 0 });
const sgW = (a, key, fb) => { const w = (a._words || []).find(x => x.w.includes(key)); return w ? w.t + 0.15 : fb * (a._dur || 3); };   // 줄 안에서 낱말이 시작되는 lt
const sgLine = id => TL.lines.find(l => l.id === id);
const sgAt = (id, key, fb = 0) => { const l = sgLine(id); if (!l) return 1e9; const w = (l.words || []).find(x => x.w.includes(key)); return l.t0 + (w ? w.t : fb * (l.t1 - l.t0)); };   // 화면 전체 시각
const sgEz = (x, a, b) => easeInOut(gfK(a, b, x));
const sgTalk = (base, t, on) => { E['_sg'] = z2Talk(base, on ? env(t) : 0); return sgFix(on && env(t) > 0.06 ? '_sg' : base); };
const sgSpeaking = (t, id) => { const l = sgLine(id); return !!l && t >= l.t0 && t <= l.t1 + 0.05; };
const camLerp = (k, A, B) => { k = easeInOut(clamp(k, 0, 1)); return [lerp(A[0], B[0], k), lerp(A[1], B[1], k), lerp(A[2], B[2], k)]; };
GF.names.Z = ['제로', '#B8894F']; GF.names.B = ['팀장', '#4A5670']; GF.names.S = ['서윤', '#D9788A']; GF.names.T = ['태호', '#4E7F63'];
const sgTaehoW = o => z2Taeho(Object.assign({ outfit: 'shirt', coat: '#DCE6D5', lanyard: '#4E7F63' }, o));        // 사무실의 태호: 셔츠 + 사원증
const sgSagan = z2Of({ k: 1.02, outfit: 'suit', coat: '#8A6440', inner: '#33323C', pants: '#4A3E36', shoe: '#2E2622', hairStyle: 'swept', hair: '#4A3426', browW: 11 });   // 지어낸 얼굴
const sgGrey = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-58" y="-150" width="116" height="150" rx="44" fill="${o.col || '#B9C2CE'}" stroke="${INK}" stroke-width="7"/><circle cx="0" cy="-205" r="62" fill="#C9D0DA" stroke="${INK}" stroke-width="7"/>` +
  (o.eyes ? `<ellipse cx="${-18 + o.eyes * 10}" cy="-208" rx="9" ry="12" fill="#fff" stroke="${INK}" stroke-width="4"/><ellipse cx="${18 + o.eyes * 10}" cy="-208" rx="9" ry="12" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="${-18 + o.eyes * 14}" cy="-206" r="4.5" fill="${INK}"/><circle cx="${18 + o.eyes * 14}" cy="-206" r="4.5" fill="${INK}"/>` : '') + `</g>`;
const SG = {};
const SG_TR = { h2: ['iris', 960, 560], h3: ['iris', 960, 520], h6: ['iris', 560, 420], c7: 'bands', c9: ['iris', 960, 540], c10: ['iris', 960, 540], t11: 'bands', t12: ['iris', 960, 540],
  a14: 'bands', a15: ['iris', 960, 540], a16: ['iris', 960, 540], a21: 'bands', a23: ['iris', 620, 460] };
function sgDefs() { return `<defs><radialGradient id="sgSpace" cx=".5" cy=".45" r=".8"><stop offset="0" stop-color="${SGC.space2}"/><stop offset="1" stop-color="${SGC.space}"/></radialGradient>
<linearGradient id="sgStreak" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${SGC.streak}" stop-opacity="0"/><stop offset=".5" stop-color="${SGC.streak}" stop-opacity=".55"/><stop offset="1" stop-color="${SGC.streak}" stop-opacity="0"/></linearGradient>
<radialGradient id="sgDotGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#CFE6FF" stop-opacity=".9"/><stop offset="1" stop-color="#CFE6FF" stop-opacity="0"/></radialGradient>
<radialGradient id="sgVig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#2A1E10" stop-opacity="0"/><stop offset="1" stop-color="#2A1E10" stop-opacity=".45"/></radialGradient>
<clipPath id="sgScopeClip"><circle cx="960" cy="520" r="330"/></clipPath></defs>`; }

/* ---------- 표시: 파란 점 채점판(월 화 수) ---------- */
let SG_EV = null;
function sgEvents() {
  if (SG_EV && SG_EV.dur === TL.duration) return SG_EV;
  SG_EV = { dur: TL.duration, board: sgAt('t12', '하루에', 0.45) - 0.3, stamps: [[sgAt('a24', '동그라미', 0.18) + 0.25, 0, 'o']] };
  return SG_EV;
}
function sgSeal(t, t0, mark) { const u = t - t0, fall = gfK(-0.12, 0, u), sc = u < 0 ? lerp(2.6, 1, easeIn(fall)) : gfBeat(t, t0, 0.18, 5, 10), col = '#3E7BE0';
  return `<g transform="scale(${f1(sc * 1000) / 1000})" opacity="${f1(Math.min(1, fall * 1.6) * 100) / 100}"><circle r="34" fill="#EAF3FF" stroke="${col}" stroke-width="5" stroke-dasharray="4 5" opacity=".9"/>` +
    (mark === 'o' ? `<circle r="20" fill="none" stroke="${col}" stroke-width="9"/><circle r="5" fill="${SGC.dot}" stroke="${col}" stroke-width="3"/>` : `<path d="M0 -21 L20 15 L-20 15 Z" fill="none" stroke="${col}" stroke-width="9" stroke-linejoin="round"/>`) + `</g>` + gfRing(t, t0, 0, 0, 20, 76, col, 8, 0.35); }
function sgBoard(t) { const ev = sgEvents(); if (t < ev.board) return ''; const k = gfIn(t, ev.board, 3, 0.45);
  let h = `<g transform="translate(1690 104) scale(${f1(k * 1000) / 1000})">` + gfPanel(350, 150, { r: 32, sw: 6, bg: '#FFFDF6' });
  ['월', '화', '수'].forEach((d, i) => { const cx = -100 + i * 100; h += gfT(cx, -34, d, 28, GFC.navy) + `<rect x="${cx - 33}" y="-15" width="66" height="66" rx="33" fill="#EEF2F8" stroke="${INK}" stroke-width="4" stroke-dasharray="8 7" opacity=".6"/>`;
    const st = ev.stamps.find(s => s[1] === i); if (st && t >= st[0] - 0.12) h += `<g transform="translate(${cx} 18)">${sgSeal(t, st[0], st[2])}</g>`; });
  return h + `</g>`; }
const sgHud = t => sgBoard(t);
const sgChip = (t, t0, text, o = {}) => gfChipAt(t, t0, o.x || 260, o.y || 86, text, Object.assign({ size: 30, icon: 'clock' }, o));

/* ---------- 고민 구름(제로 머리 위). s = 크기(0이면 없음) ---------- */
function sgCloud(x, y, s, t, o = {}) { if (s <= 0.02) return ''; y -= 70 * s; /* y = 구름 아래쪽(머리 위) */ const bob = Math.sin(t * 1.6 + x * 0.01) * 6, col = o.col || '#5E6678', op = o.op == null ? 1 : o.op;
  const P = [[-70, 10, 52], [-20, -26, 66], [44, -14, 58], [86, 18, 44], [0, 26, 60], [-96, 30, 36]];
  let h = `<g transform="translate(${f1(x)} ${f1(y + bob)}) scale(${f1(s * 1000) / 1000})" opacity="${op}">`;
  h += P.map(p => `<circle cx="${p[0]}" cy="${p[1] + 10}" r="${p[2]}" fill="#1E2A4A" opacity=".18"/>`).join('') + P.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2] + 7}" fill="${INK}"/>`).join('') + P.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${col}"/>`).join('');
  h += `<path d="M-60 0 q14 -16 28 0 t28 0 t28 0 t28 0" fill="none" stroke="#2E3546" stroke-width="7" stroke-linecap="round" opacity=".55"/><path d="M-30 -36 q12 -12 24 0 t24 0" fill="none" stroke="#2E3546" stroke-width="6" stroke-linecap="round" opacity=".4"/>`;
  for (let i = 0; i < 4; i++) { const u = ((t * 1.3 + i * 0.27) % 1); h += `<path d="M${-50 + i * 34} ${f1(66 + u * 50)} l-6 16" stroke="#7E93B8" stroke-width="6" stroke-linecap="round" opacity="${f1((1 - u) * 0.8)}"/>`; }
  return h + `</g>`; }

/* ---------- 우주 ---------- */
function sgStars(t, n = 90, seed = 1) { let h = ''; for (let i = 0; i < n; i++) { const x = hash(seed + i * 3.7) * 2400 - 240, y = hash(seed + i * 9.1) * 1400 - 160, r = 1.5 + hash(i * 5.3 + seed) * 3, tw = 0.45 + 0.45 * Math.sin(t * (1 + hash(i) * 2) + i);
  h += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="#fff" opacity="${f1(tw * 100) / 100}"/>`; } return h; }
const sgSpaceBg = (t, seed = 1) => `<rect x="-600" y="-600" width="3120" height="2280" fill="url(#sgSpace)"/>` + sgStars(t, 110, seed);
/* 보이저 1호(로고 · 깃발 없음). arm = 카메라 팔이 뒤로 돈 정도(0~1), lamp = 불빛(0~1) */
function sgVoyager(x, y, s, t, arm = 0, lamp = 1) {
  const S = `stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"`;
  let h = `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">`;
  h += `<path d="M30 40 L360 210" ${S} fill="none"/><path d="M30 40 L360 210" stroke="#C9CED6" stroke-width="3" fill="none"/>`;                          // 긴 막대
  h += `<path d="M-40 40 L-210 140" ${S} fill="none"/><rect x="-262" y="128" width="64" height="40" rx="10" fill="#7E8794" ${S} transform="rotate(30 -230 148)"/>`;   // 발전기 팔
  h += `<g transform="translate(70 70) rotate(${f1(-20 - 150 * arm)})"><path d="M0 0 L120 0" ${S} fill="none"/><rect x="104" y="-30" width="72" height="56" rx="10" fill="#D6DCE4" ${S}/><circle cx="176" cy="-2" r="16" fill="#2B3654" ${S}/>` +
    `<circle cx="176" cy="-2" r="7" fill="#9FD0FF" opacity="${f1((0.3 + 0.7 * lamp) * 100) / 100}"/></g>`;                                        // 카메라 팔
  h += `<polygon points="-56,-10 56,-10 70,40 56,90 -56,90 -70,40" fill="#B7A27A" ${S}/><path d="M-40 20 H40 M-40 50 H40" stroke="${INK}" stroke-width="4" opacity=".4"/>`;    // 몸통(금박)
  h += `<rect x="-8" y="-60" width="16" height="54" fill="#C9CED6" ${S}/><ellipse cx="0" cy="-92" rx="150" ry="44" fill="#F1F3F6" ${S}/><ellipse cx="0" cy="-100" rx="118" ry="28" fill="#DDE2EA"/><path d="M0 -92 L0 -150" ${S}/><circle cx="0" cy="-152" r="9" fill="#C9CED6" ${S}/>`;   // 접시 안테나
  h += `<circle cx="-46" cy="62" r="7" fill="${lamp > 0.5 ? '#7FE07A' : '#3A4150'}" stroke="${INK}" stroke-width="3"/>`;
  return h + `</g>`;
}
/* 창백한 푸른 점 사진(새로 그림). w×h 판 안에서 원점 = 판 가운데. ring = 점을 감싸는 원(0~1) */
function sgDotFrame(w, hh, t, ring = 0, o = {}) {
  let h = `<rect x="${-w / 2}" y="${-hh / 2}" width="${w}" height="${hh}" fill="#06070C"/>`;
  [[-0.2, 0.5, 0.07], [-0.02, 0.38, 0.045], [0.16, 0.32, 0.06], [0.3, 0.22, 0.035]].forEach(([dx, op, bw], i) => { h += `<rect x="${-w * 0.9}" y="${f1(-bw * hh / 2)}" width="${w * 1.8}" height="${f1(bw * hh)}" fill="url(#sgStreak)" opacity="${op}" transform="translate(${f1(dx * w)} 0) rotate(-62)"/>`; });
  const dx = o.dx == null ? w * 0.13 : o.dx, dy = o.dy == null ? hh * 0.12 : o.dy, dr = o.dr || 3.2;
  h += `<circle cx="${f1(dx)}" cy="${f1(dy)}" r="${dr * 5}" fill="url(#sgDotGlow)" opacity=".35"/><circle cx="${f1(dx)}" cy="${f1(dy)}" r="${dr}" fill="${SGC.dot}"/>`;
  if (ring > 0) { const R = lerp(160, 34, easeOut(clamp(ring, 0, 1))); h += `<circle cx="${f1(dx)}" cy="${f1(dy)}" r="${f1(R)}" fill="none" stroke="#FFE27A" stroke-width="6" stroke-dasharray="14 10" opacity="${f1(Math.min(1, ring * 2) * 100) / 100}"/>`; }
  return h;
}
const SG_PLANETS = [['금성', '#F3D58A', 5], ['지구', SGC.dot, 4], ['목성', '#E9B27A', 9], ['토성', '#E8D49A', 7, 1], ['천왕성', '#9EE3E0', 6], ['해왕성', '#6E8FF0', 6]];
function sgPortrait(t, t0, w = 1260) {   // 태양계 가족사진: 여섯 칸
  const cw = w / 3 - 24, ch = cw * 0.62; let h = '';
  SG_PLANETS.forEach((p, i) => { const k = gfIn(t, t0 + i * 0.16, 3.2, 0.42); if (k <= 0) return; const cx = (i % 3 - 1) * (cw + 24), cy = (Math.floor(i / 3) - 0.5) * (ch + 24);
    h += `<g transform="translate(${f1(cx)} ${f1(cy)}) scale(${f1(k * 1000) / 1000})"><rect x="${f1(-cw / 2 - 6)}" y="${f1(-ch / 2 - 6)}" width="${f1(cw + 12)}" height="${f1(ch + 12)}" rx="8" fill="#FFFDF6" stroke="${INK}" stroke-width="6"/><rect x="${f1(-cw / 2)}" y="${f1(-ch / 2)}" width="${f1(cw)}" height="${f1(ch)}" fill="#06070C"/>` +
      (p[3] ? `<ellipse cx="0" cy="0" rx="${p[2] * 2.6}" ry="${p[2] * 0.8}" fill="none" stroke="${p[1]}" stroke-width="2.5" transform="rotate(-18)"/>` : '') + `<circle r="${p[2]}" fill="${p[1]}"/>` + gfT(0, ch / 2 - 14, p[0], 24, '#C9D3E0', { wt: 700 }) + `</g>`; });
  return h;
}

/* ---------- 세트: 사무실(통로를 사이에 두고 마주 앉은 두 책상) ---------- */
function sgMonSide(x, y, face) { return `<g transform="translate(${x} ${y})"><rect x="-26" y="-8" width="52" height="12" rx="5" fill="#55606C" stroke="${INK}" stroke-width="5"/><rect x="-6" y="-62" width="12" height="56" fill="#55606C" stroke="${INK}" stroke-width="5"/>` +
  `<rect x="${face > 0 ? -2 : -14}" y="-176" width="16" height="122" rx="6" fill="#2B3654" stroke="${INK}" stroke-width="6"/></g>`; }
function sgOfficeBack(t, o = {}) {
  let h = gfRoom({ wall: SGC.wall, wall2: SGC.wall2, floor: SGC.floor, dots: false });
  h += gfWindow(760, 190, 400, 300, t, { sky: 'gfDay' }) + gfClock(1480, 260, 52, 9, o.clock == null ? 10 : o.clock);
  h += `<rect x="190" y="230" width="340" height="230" rx="14" fill="#fff" stroke="${INK}" stroke-width="7"/><path d="M220 290 h180 M220 330 h250 M220 370 h140" stroke="#5B7BD6" stroke-width="7" stroke-linecap="round" opacity=".5"/><path d="M420 400 l30 -40 l30 20 l30 -50" fill="none" stroke="#E0574F" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>`;
  h += gfPlant(1780, 900, 1.15, t) + gfPlant(110, 900, 0.95, t + 2);
  return h;
}
const SG_ZX = 600, SG_TX = 1320;   // 제로 · 태호 자리
function sgDesks(t, o = {}) {      // 책상과 옆모습 모니터(사람 다음에 그려 다리를 가린다)
  const zx = o.zx == null ? SG_ZX : o.zx, tx = o.tx == null ? SG_TX : o.tx;
  let h = gfDesk(zx + 40, 900, 1.45, { mon: false }) + gfDesk(tx - 40, 900, 1.45, { mon: false });
  h += sgMonSide(zx + 190, 683, 1) + sgMonSide(tx - 190, 683, -1);
  h += `<g transform="translate(${zx - 90} 668)"><rect x="-50" y="-10" width="100" height="12" rx="3" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="-44" y="-22" width="88" height="12" rx="3" fill="#F4F0E6" stroke="${INK}" stroke-width="5"/></g>`;
  h += `<g transform="translate(${tx + 80} 668)"><rect x="-24" y="-40" width="48" height="40" rx="6" fill="#E9EEF5" stroke="${INK}" stroke-width="5"/><path d="M24 -30 q18 0 18 14 q0 14 -18 14" fill="none" stroke="${INK}" stroke-width="5"/></g>`;
  return h;
}
function sgCrack(k, x = 960) { if (k <= 0) return ''; const pts = [[x, 900], [x - 16, 940], [x + 14, 980], [x - 10, 1030], [x + 18, 1090], [x - 6, 1160]]; const m = Math.max(1, Math.round(k * (pts.length - 1)));
  let d = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i <= m; i++) d += ` L${pts[i][0]} ${pts[i][1]}`; return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="3" opacity=".35" transform="translate(4 0)"/>`; }
const sgZeroW = (o, m = {}) => gfActor(zero2w, Object.assign({ s: 1.0, seed: 3 }, o), m);
const sgTaeho = (o, m = {}) => gfActor(sgTaehoW, Object.assign({ s: 1.0, seed: 9 }, o), m);
const sgNep = (t, t0, x, y, mine) => t < t0 ? '' : `<g transform="translate(${x} ${y + Math.sin((t - t0) * 2.4) * 2}) scale(${f1(gfIn(t, t0, 3.4, 0.4) * 1000) / 1000})"><rect x="-58" y="-34" width="116" height="62" rx="24" fill="${mine ? '#FFE27A' : '#fff'}" stroke="${INK}" stroke-width="5"/><path d="M${mine ? 20 : -20} 26 l${mine ? 8 : -8} 18 l${mine ? -22 : 22} -18" fill="${mine ? '#FFE27A' : '#fff'}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>${gfT(0, 10, '넵.', 32, GFC.navy)}</g>`;

/* ---------- 훅 1번: 제로 시점, 모니터의 메신저 ---------- */
function sgMsg(x, y, text, mine, k, w0 = 0) { const fs = 50, w = Math.max(w0, gfTextW(text, fs, 700) + 64); return `<g transform="translate(${mine ? 1240 - w : x} ${y}) scale(${f1(k * 1000) / 1000})"><rect width="${f1(w)}" height="88" rx="32" fill="${mine ? '#FFE27A' : '#fff'}" stroke="${INK}" stroke-width="5"/>${gfT(w / 2, 62, text, fs, GFC.navy, { wt: 700 })}</g>`; }
SG.sgchat = (t, lt, a) => {
  let g = gfFull('#3A4256') + `<rect x="-600" y="860" width="3120" height="900" fill="#C9A26E"/><rect x="-600" y="860" width="3120" height="18" fill="#B08A58" stroke="${INK}" stroke-width="6"/>`;
  g += `<g transform="translate(960 470)"><rect x="-720" y="-420" width="1440" height="820" rx="34" fill="#1E2430" stroke="${INK}" stroke-width="10"/><svg x="-680" y="-384" width="1360" height="748" viewBox="0 0 1360 748"><rect width="1360" height="748" fill="#F4F6FA"/>` +
    `<rect width="1360" height="96" fill="#fff"/><path d="M0 96 H1360" stroke="#D5DAE3" stroke-width="3"/><circle cx="70" cy="48" r="28" fill="#4E7F63"/>${gfT(70, 60, '태', 30, '#fff')}` + gfT(120, 62, '태호', 36, GFC.navy, { anchor: 'start' }) +
    sgMsg(60, 140, '수정본 올렸습니다.', false, gfIn(lt, 0.35, 3.4, 0.4)) + (lt > 0.95 ? sgMsg(0, 250, '넵.', true, gfIn(lt, 0.95, 3.4, 0.4)) : '') +
    (lt > 1.75 ? sgMsg(60, 360, '확인 부탁드립니다.', false, gfIn(lt, 1.75, 3.4, 0.4)) : '') + (lt > 2.4 ? sgMsg(0, 470, '넵.', true, gfIn(lt, 2.4, 3.4, 0.4)) : '') +
    `<rect y="660" width="1360" height="88" fill="#fff"/><rect x="30" y="676" width="1160" height="56" rx="28" fill="#EEF1F6"/></svg><rect x="-60" y="400" width="120" height="70" fill="#55606C" stroke="${INK}" stroke-width="7"/></g>`;
  g += `<rect x="260" y="930" width="1400" height="90" rx="16" fill="#E6E9EF" stroke="${INK}" stroke-width="7"/>` + [0, 1, 2].map(r => `<path d="M${300 + r * 10} ${952 + r * 22} H${1620 - r * 10}" stroke="#B9C0CA" stroke-width="12" stroke-dasharray="44 12" stroke-linecap="round"/>`).join('');
  return { g, cam: camLerp(lt / 3.4, [960, 520, 1.04], [960, 500, 1.12]), hud: false };
};

/* ---------- 훅 2 · 6번: 사무실 ---------- */
SG.sgoffice = (t, lt, a) => {
  const six = a._id === 'h6';
  let g = sgOfficeBack(t, { clock: 10 });
  if (!six) {                                                                                 // 2번: 마주 앉아 모니터만 본다. 「넵.」이 번갈아 뜨고, 통로에 금이 간다
    const wOne = sgW(a, '글자만', 0.75), crack = gfK(wOne - 0.2, wOne + 0.5, lt);
    g += sgCrack(crack) + sgZeroW({ x: SG_ZX, y: 900, t, ex: sgFix('c꾹'), look: [0.7, 0.25], turn: 0.4 }) + sgTaeho({ x: SG_TX, y: 900, t, ex: sgFix('c기본'), look: [-0.7, 0.25], turn: -0.4 });
    g += sgDesks(t);
    const ab = z2Above(SG_TX, 900, 1.03), az = z2Above(SG_ZX, 900, 1.0);
    g += sgNep(lt, sgW(a, '메신', 0.3), ab[0] - 40, ab[1] + 20, false) + sgNep(lt, sgW(a, '메신', 0.3) + 0.7, az[0] + 40, az[1] + 20, true);
    return { g, cam: camLerp(lt / 6, [960, 560, 1.0], [960, 580, 1.05]), over: sgChip(t, a._t0 - 0.1, '월 09:10') };
  }
  // 6번: 고민 구름이 천장까지 커지고, 제로 책상만 어둡다
  const wW = sgW(a, '통째로', 0.7), grow = 1 + 1.15 * sgEz(lt, 0.2, wW + 0.3), az = z2Above(SG_ZX, 900, 1.0);
  g += sgZeroW({ x: SG_ZX, y: 900, t, ex: sgFix('c꾹'), look: [0.3, 0.5], turn: 0.3, headDy: 5 }) + sgTaeho({ x: SG_TX, y: 900, t, ex: sgFix('c기본'), look: [-0.7, 0.25], turn: -0.4 }) + sgDesks(t) + sgCrack(1);
  g += `<ellipse cx="${SG_ZX}" cy="760" rx="${f1(260 * grow / 2.15 + 120)}" ry="260" fill="#1E2A4A" opacity="${f1(0.22 * sgEz(lt, 0.2, wW + 0.3))}"/>`;
  g += sgCloud(az[0] + 20, az[1] - 30, grow, t);
  g += gfChipAt(lt, sgW(a, '보고서', 0.05), 1300, 300, '보고서 한 줄', { size: 34, bg: '#FFFDF6', rot: 3 });
  return { g, cam: camLerp(lt / 4, [800, 560, 1.12], [880, 520, 1.0]) };
};

/* ---------- 훅 3~5번: 지난주 회의(회상) ---------- */
const SG_REPORT = `<g transform="rotate(-6)"><rect x="-40" y="-60" width="80" height="96" rx="5" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M-26 -40 h52 M-26 -24 h52 M-26 4 h40" stroke="${INK}" stroke-width="4" stroke-linecap="round" opacity=".4"/><path d="M-26 -10 h52" stroke="#E0574F" stroke-width="5" stroke-dasharray="6 5" stroke-linecap="round"/></g>`;
function sgMeetRoom(t) {
  let h = gfRoom({ wall: '#F3EAD8', wall2: '#E6D7B8', floor: '#D2BD98', dots: false });
  h += `<rect x="230" y="210" width="560" height="320" rx="16" fill="#fff" stroke="${INK}" stroke-width="8"/><path d="M270 280 h220 M270 324 h320 M270 368 h180" fill="none" stroke="#5B7BD6" stroke-width="7" stroke-linecap="round" opacity=".5"/>` + gfClock(1000, 280, 46, 16, 0) + gfPlant(1820, 900, 1.1, t);
  return h;
}
const sgTable = () => `<rect x="160" y="768" width="1700" height="36" rx="14" fill="#B98C5E" stroke="${INK}" stroke-width="8"/><rect x="200" y="804" width="1620" height="140" fill="#A57A4E" stroke="${INK}" stroke-width="8"/><path d="M200 846 H1820" stroke="${INK}" stroke-width="4" opacity=".25"/>`;
SG.sgmeet = (t, lt, a) => {
  const id = a._id, l3 = sgLine('h3'), u = t - (l3.t0 - 0.15);
  let g = sgMeetRoom(t);
  const bT = sgSpeaking(t, 'h3'), tT = sgSpeaking(t, 'h4');
  g += gfActor(z2Boss, { x: 480, y: 900, s: 1.0, t, seed: 7, ex: bT ? sgTalk('c기본', t, true) : sgFix('c기본'), look: id === 'h4' ? [0.6, 0] : [0.2, 0.55], turn: 0.3, holdR: SG_REPORT, pose: Object.assign({}, P['서기'], { armR: [[252, 285], [276, 338], [250, 366]], hR: [248, 364] }) });
  const tEx = tT ? sgTalk('걱정', t, true) : sgFix(id === 'h5' ? 'c꾹' : 'c기본');
  g += sgTaeho({ x: 900, y: 900, t, ex: tEx, look: [-0.8, 0.1], turn: -0.35 });
  const hit = id === 'h5', zEx = hit ? exprAt([[0, '놀람'], [a._t0 + 0.9, 'c꾹']], t) : id === 'h4' ? exprAt([[0, 'c기본'], [sgAt('h4', '제로', 0.3) + 0.15, '놀람']], t) : sgFix('c기본');
  const j = gfJelly(t, sgAt('h4', '제로', 0.3) + 0.15, 0.1);
  g += sgZeroW({ x: 1320, y: 900, t, ex: zEx, look: id === 'h3' ? [-0.7, 0.2] : [-0.7, 0], turn: -0.35 }, { sx: j.sx, sy: j.sy });
  g += gfActor(z2Seoyun, { x: 1690, y: 900, s: 0.92, t, seed: 11, ex: sgFix('c읽기'), look: [-0.2, 0.8], turn: -0.2 });   // 탁자 끝: 제 노트북만 본다
  g += sgTable() + `<g transform="translate(1660 760)"><rect x="-70" y="-8" width="140" height="10" rx="4" fill="#9AA6B8" stroke="${INK}" stroke-width="5"/><rect x="-60" y="-80" width="120" height="74" rx="8" fill="#2B3654" stroke="${INK}" stroke-width="6" transform="skewX(-10)"/></g>`;
  if (id === 'h4') g += gfEmote(t, a._t0 + 0.3, 900, 900 - 590, 'sweat', { hold: 2.0 });
  if (hit) { const az = z2Above(1320, 900, 1.0); g += sgCloud(az[0] + 10, az[1] - 30, 0.4 + 0.9 * sgEz(lt, 0.6, sgW(a, '놓친', 0.8) + 0.4), t); }
  let over = sgChip(t, l3.t0 - 0.2, '지난주 목요일', { icon: 'calendar' });
  if (id === 'h3') over += `<g transform="translate(1500 330) scale(${f1(gfIn(lt, sgW(a, '항목', 0.2), 3, 0.45) * 2.2 * 1000) / 1000})">${SG_REPORT}</g>`;
  g += `<rect x="-600" y="-600" width="3120" height="2280" fill="${SGC.sepia}" opacity=".16"/><rect x="-600" y="-600" width="3120" height="2280" fill="url(#sgVig)"/>`;   // 회상: 색이 바랜다
  const cam = id === 'h3' ? camLerp(lt / 2.5, [960, 560, 1.0], [700, 560, 1.15]) : id === 'h4' ? camLerp(lt / 0.8, [760, 560, 1.12], [900, 540, 1.4]) : camLerp(lt / 1.2, [1150, 540, 1.3], [1320, 470, 1.75]);
  return { g, cam, over, hud: false };
};

/* ---------- 세이건 7번: 보이저 1호가 카메라를 뒤로 돌린다 → 가족사진 ---------- */
SG.sgvoy = (t, lt, a) => {
  const w60 = sgW(a, '60', 0.18), wTurn = sgW(a, '돌려', 0.6), wFam = sgW(a, '가족', 0.8);
  const fly = sgEz(lt, 0, 2.2), arm = sgEz(lt, wTurn - 0.5, wTurn + 0.4), port = lt > wFam - 0.3;
  let g = sgSpaceBg(t, 3);
  g += `<circle cx="-120" cy="560" r="60" fill="#FFF3B8" opacity=".85"/><circle cx="-120" cy="560" r="180" fill="url(#gfGlow)" opacity=".8"/>`;    // 멀리 해
  g += sgVoyager(lerp(1500, 1060, fly), 520 + Math.sin(t * 0.7) * 6, 1.25 * (port ? 1 - 0.25 * sgEz(lt, wFam - 0.3, wFam + 0.4) : 1), t, arm, 1);
  if (port) g += `<g transform="translate(860 560)"><g transform="scale(${f1(gfIn(lt, wFam - 0.3, 3, 0.45) * 1000) / 1000})">${gfPanel(1360, 600, { r: 30, sw: 8, bg: '#2A3150', head: '태양계 가족사진', headBg: GFC.sun })}</g>${sgPortrait(lt, wFam, 1260)}</g>`;
  let over = gfChipAt(lt, 0.25, 300, 90, '1990. 2. 14', { size: 34, icon: 'calendar' }) + gfChipAt(lt, w60, 720, 90, '지구에서 60억 km', { size: 34, bg: '#DCE8F5' });
  return { g, cam: camLerp(lt / 8, [960, 540, 1.0], [960, 540, 1.04]), over, hud: false };
};

/* ---------- 세이건 8번: 창백한 푸른 점 ---------- */
SG.sgdot = (t, lt, a) => {
  const wDot = sgW(a, '점', 0.55), wEarth = sgW(a, '지구', 0.85);
  let g = gfFull('#06070C') + `<g transform="translate(960 540)">${sgDotFrame(2200, 1300, t, gfK(wDot - 0.1, wDot + 0.6, lt), { dx: 140, dy: 70, dr: 3.4 })}</g>`;
  g += gfChipAt(lt, wEarth, 1100 + 140, 540 + 70 - 90, '지구', { size: 36, bg: '#DCE8F5' });
  const cam = camLerp(lt / 4.2, [960, 540, 1.0], [960 + 140, 540 + 70, 1.9]);
  return { g, cam, hud: false };
};

/* ---------- 세이건 9번: 찍자고 한 사람 ---------- */
SG.sgsagan = (t, lt, a) => {
  const wName = sgW(a, '세이건', 0.3), wNo = sgW(a, '고장', 0.55), wTen = sgW(a, '10년', 0.8) - 0.2;
  let g = gfRoom({ wall: '#E3E9F6', wall2: '#CBD6EA', floor: '#AEB8CC', dots: false }) + `<rect x="260" y="200" width="420" height="300" rx="16" fill="#0B1020" stroke="${INK}" stroke-width="8"/>` + sgStars(t, 0) +
    `<g transform="translate(470 350) scale(.42)">${sgVoyager(0, 0, 1, t, 0, 1)}</g>`;
  const yr = lt < wTen ? '1980' : '1990', flip = gfBeat(lt, wTen, 0.25, 4, 8);
  g += `<g transform="translate(1680 300) scale(${f1(flip * 1000) / 1000})"><rect x="-120" y="-110" width="240" height="210" rx="16" fill="#fff" stroke="${INK}" stroke-width="7"/><rect x="-120" y="-110" width="240" height="60" rx="16" fill="#E0574F" stroke="${INK}" stroke-width="7"/>${gfT(0, 60, yr, 74, GFC.navy)}</g>`;
  const up = sgEz(lt, wName - 0.2, wName + 0.4);
  g += gfActor(sgSagan, { x: 700, y: 900, s: 1.0, t, seed: 21, ex: sgFix(lt > wNo + 0.4 ? 'c꾹' : 'c기본'), look: [0.6, 0], turn: 0.35, pose: mixPose('서기', Object.assign({}, P['서기'], { armR: [[252, 285], [300, 240], [318, 170]], hR: [320, 160] }), up) });
  g += sgGrey(1160, 900, 0.95) + sgGrey(1380, 900, 0.9, { col: '#A9B4C2' });
  if (lt > wNo) g += `<g transform="translate(1230 430) scale(${f1(gfIn(lt, wNo, 3.2, 0.45) * 1000) / 1000})">${gfPanel(300, 110, { r: 50, sw: 6, bg: '#fff' })}${gfT(0, 14, '고장 나면?', 38, GFC.navy)}</g>`;
  g += gfChipAt(lt, wName + 0.1, 700, 180, '칼 세이건 · 천문학자', { size: 38, bg: '#FFFDF6' });
  return { g, cam: camLerp(lt / 8, [960, 560, 1.0], [960, 560, 1.05]), hud: false };
};

/* ---------- 세이건 10번: 카메라가 꺼지고, 책 한 줄 ---------- */
SG.sgbook = (t, lt, a) => {
  const wOff = sgW(a, '꺼졌고', 0.25), wBook = sgW(a, '책에', 0.45) - 0.1, wQ = sgW(a, '다시', 0.55);
  let g = sgSpaceBg(t, 7);
  if (lt < wBook + 0.3) {
    const arm = 1 - 0.6 * sgEz(lt, 0.2, wOff), lamp = 1 - sgEz(lt, wOff - 0.1, wOff + 0.3), fade = 1 - sgEz(lt, wBook - 0.2, wBook + 0.3);
    g += `<g opacity="${f1(fade * 100) / 100}">${sgVoyager(980, 560, 1.7, t, arm, lamp)}</g>` + gfChipAt(lt, 0.3, 960, 180, '34분 뒤', { size: 44, icon: 'clock', bg: '#FFFDF6' });
    return { g, cam: camLerp(lt / 3, [1120, 520, 1.3], [1120, 520, 1.45]), hud: false };
  }
  const bk = gfIn(lt, wBook, 3, 0.45);
  g += `<g transform="translate(560 560) rotate(-6) scale(${f1(bk * 1000) / 1000})"><rect x="-170" y="-230" width="340" height="460" rx="12" fill="#2A3B6E" stroke="${INK}" stroke-width="9"/><rect x="-170" y="-230" width="34" height="460" fill="#22305A" stroke="${INK}" stroke-width="6"/>` +
    `<circle cx="20" cy="-20" r="7" fill="${SGC.dot}"/><circle cx="20" cy="-20" r="40" fill="url(#sgDotGlow)" opacity=".35"/>${gfT(20, 150, '1994', 34, '#C9D3E0', { wt: 700 })}</g>`;
  if (lt > wQ - 0.2) { const k = gfIn(lt, wQ - 0.2, 3, 0.45);
    g += `<g transform="translate(1250 540) scale(${f1(k * 1000) / 1000})">${gfPanel(860, 380, { r: 34, sw: 8, bg: '#FFFDF6', head: '세이건, 1994', headBg: '#DCE8F5' })}` +
      gfT(0, -50, '다시 저 점을 보세요.', 54, GFC.navy) + gfT(0, 40, '저기가 여기, 우리 집, 우리입니다.', 46, GFC.navy) + gfT(0, 130, '(뜻을 옮김)', 26, '#7A8496', { wt: 700 }) + `</g>`; }
  return { g, cam: camLerp((lt - wBook) / 6, [960, 540, 1.0], [980, 540, 1.04]), hud: false };
};

/* ---------- 제목 카드(11번) ---------- */
SG.sgtitle = (t, lt, a) => {
  let g = sgSpaceBg(t, 11);
  const pk = gfIn(lt, 0.05, 2.8, 0.5); g += `<g transform="translate(960 500) scale(${f1(pk * 1000) / 1000}) rotate(-2)">${gfPanel(1380, 560, { r: 46, sw: 9, bg: '#FFFDF6' })}</g>`;
  g += gfBounceText(lt, 0.3, 960, 360, '만약에,', { size: 80, fill: '#4A6FB5', stroke: '#fff', sw: 14, wave: 3 }) +
    gfBounceText(lt, sgW(a, '세이건', 0.25) - 0.1, 960, 500, '세이건처럼 내 고민을', { size: 98, fill: GFC.navy, stroke: '#fff', sw: 16, wave: 3 }) +
    gfBounceText(lt, sgW(a, '멀리서', 0.6) - 0.1, 960, 640, '멀리서 본다면?', { size: 98, fill: GFC.navy, stroke: '#fff', sw: 16, wave: 3 });
  const dk = gfIn(lt, 1.2, 3, 0.4);
  g += `<g transform="translate(1540 640) scale(${f1(dk * 1000) / 1000})"><circle r="40" fill="url(#sgDotGlow)" opacity=".6"/><circle r="11" fill="${SGC.dot}" stroke="${INK}" stroke-width="4"/></g>`;
  return { g, cam: camLerp(lt / 4, [960, 520, 1.0], [960, 520, 1.05]), hud: false };
};

/* ---------- 오늘의 주제 12번: 생각 셋 → 채점판 ---------- */
SG.sgboard = (t, lt, a) => {
  const wThree = sgW(a, '셋', 0.35), wCircle = sgW(a, '동그라미', 0.82);
  let g = sgOfficeBack(t, { clock: 10 }) + sgZeroW({ x: 960, y: 900, t, ex: sgFix('c기본'), look: [0, -0.2] }) + gfDesk(960, 900, 1.45, { mon: false });
  const az = z2Above(960, 900, 1.0); g += sgCloud(az[0] + 140, az[1] - 20, 0.75, t);
  [-1, 0, 1].forEach((d, i) => { const k = gfIn(lt, wThree + i * 0.18, 3.2, 0.42); if (k <= 0) return;
    g += `<g transform="translate(${960 + d * 300} 250) rotate(${d * 4}) scale(${f1(k * 1000) / 1000})">${gfPanel(220, 150, { r: 22, sw: 6, bg: '#FFFDF6' })}${gfT(-56, 18, String(i + 1), 64, '#4A6FB5')}<circle cx="40" cy="0" r="9" fill="${SGC.dot}" stroke="${INK}" stroke-width="4"/></g>`; });
  const ev = sgEvents(); let over = '';
  if (lt > wCircle) over += gfRing(t, a._t0 - 0.15 + wCircle, 1690, 122, 20, 160, '#3E7BE0', 9, 0.5);
  return { g, cam: camLerp(lt / 8, [960, 520, 1.0], [960, 520, 1.04]), over };
};

/* ---------- 13번: 태호 자리랑 제 자리 사이가, 벌써 우주 ---------- */
SG.sgspace = (t, lt, a) => {
  const wSeat = sgW(a, '자리', 0.45) - 0.2, wSpace = sgW(a, '벌써', 0.75), spread = 420 * sgEz(lt, wSpace - 0.3, wSpace + 0.9), talk = sgSpeaking(t, 't13');
  const zx = SG_ZX - spread * 0.55, tx = SG_TX + spread * 0.55;
  let g = sgOfficeBack(t, { clock: 10 });
  g += sgZeroW({ x: zx, y: 900, t, ex: talk ? sgTalk(lt > wSpace ? 'c멋쩍' : 'c기본', t, true) : sgFix('c멋쩍'), look: lt < wSeat ? [0.1, 0] : [0.6, 0.1], turn: lt < wSeat ? 0 : 0.35 });
  g += sgTaeho({ x: tx, y: 900, t, ex: sgFix('c기본'), look: [-0.7, 0.25], turn: -0.4 });
  g += sgDesks(t, { zx, tx });
  if (spread > 2) { const x0 = 960 - spread * 0.55 + 0, w = spread * 1.1; g += `<svg x="${f1(x0)}" y="-200" width="${f1(w)}" height="1500" viewBox="${f1(x0)} -200 ${f1(w)} 1500" preserveAspectRatio="none"><rect x="-600" y="-600" width="3120" height="2280" fill="url(#sgSpace)"/>${sgStars(t, 140, 5)}<circle cx="960" cy="420" r="9" fill="${SGC.dot}"/></svg>` +
    `<path d="M${f1(x0)} -200 V1300 M${f1(x0 + w)} -200 V1300" stroke="${INK}" stroke-width="10"/>`; }
  const az = z2Above(zx, 900, 1.0); g += sgCloud(az[0] + 10, az[1] - 20, 0.75, t);
  let over = ''; if (lt > wSpace + 0.6) over += `<g transform="translate(960 150)">${gfChipAt(lt, wSpace + 0.6, 0, 0, '제로 ↔ 태호 : 우주', { size: 40, bg: '#DCE8F5' })}</g>`;
  const cam = lt < wSeat ? camLerp(lt / 1.2, [640, 520, 1.6], [620, 500, 1.7]) : camLerp((lt - wSeat) / 1.0, [620, 500, 1.7], [960, 560, 0.94]);
  return { g, cam, over };
};

/* ---------- 1일 차 카드(14번) ---------- */
SG.sgday = (t, lt, a) => ({ g: gfStage(t, lt, { day: a.day + '일 차', title: ['', '점 한 귀퉁이를 두고, 우리는 싸운다'][a.day] || '', n: a.day, total: 3, bg: '#8EA6E6', bg2: '#A2B6EC', size: 78 }), cam: [960, 540, 1], hud: false });

/* ---------- 15번: 점 한 귀퉁이를 두고 ---------- */
function sgSilo(x, y, kind, s, push) {     // 아주 작은 실루엣(투구 · 왕관), 깃발 없음
  const head = kind === 'helm' ? `<path d="M-16 -64 Q0 -90 16 -64 L16 -54 L-16 -54 Z" fill="#3A3F4B" stroke="${INK}" stroke-width="4"/><path d="M0 -90 v-12" stroke="#C94A3A" stroke-width="6" stroke-linecap="round"/>` :
    `<path d="M-16 -58 L-16 -76 L-8 -66 L0 -80 L8 -66 L16 -76 L16 -58 Z" fill="#F2C14E" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s}) rotate(${f1(push)})"><rect x="-14" y="-40" width="28" height="40" rx="10" fill="#2E3546" stroke="${INK}" stroke-width="4"/><circle cx="0" cy="-50" r="13" fill="#2E3546" stroke="${INK}" stroke-width="4"/>${head}</g>`;
}
SG.sgcorner = (t, lt, a) => {
  const wCorner = sgW(a, '귀퉁이', 0.25), wGen = sgW(a, '장군', 0.7), zoom = sgEz(lt, 0.2, wCorner + 0.6);
  let g = gfFull('#06070C') + `<g transform="translate(960 540)">${sgDotFrame(2200, 1300, t, 0, { dx: 0, dy: 0, dr: 3.4 })}</g>`;
  // 점이 커지며 둥근 땅이 된다
  const R = lerp(3.4, 300, zoom);
  g += `<circle cx="960" cy="${f1(540 + R * 0.95)}" r="${f1(R)}" fill="#6FA3E8" stroke="${INK}" stroke-width="${f1(Math.min(9, R / 20))}"/>`;
  if (zoom > 0.6) { g += `<path d="M${f1(960 - R * 0.55)} ${f1(540 + R * 0.95 - R * 0.6)} q${f1(R * 0.3)} ${f1(-R * 0.12)} ${f1(R * 0.5)} ${f1(R * 0.05)} q${f1(R * 0.2)} ${f1(R * 0.12)} ${f1(R * 0.5)} ${f1(-R * 0.06)}" fill="#7FC98A" stroke="${INK}" stroke-width="7" opacity="${f1(gfK(0.6, 1, zoom))}"/>`;
    const sk = Math.sin(t * 9) * 8, k = gfIn(lt, wGen - 0.2, 3, 0.45);
    if (k > 0) g += `<g transform="translate(960 ${f1(540 + R * 0.95 - R + 6)}) scale(${f1(k * 1000) / 1000})">${sgSilo(-34, 0, 'helm', 1.7, 6 + sk)}${sgSilo(34, 0, 'crown', 1.7, -6 - sk)}<path d="M-4 -40 l8 -10 M4 -30 l10 -4" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`;
    if (lt > wGen + 1.0) g += `<g transform="translate(${f1(960 + 160)} ${f1(540 + R * 0.95 - R + 10)}) rotate(6) scale(${f1(gfIn(lt, wGen + 1.0, 3, 0.45) * 1000) / 1000})"><rect x="-80" y="-30" width="160" height="56" rx="6" fill="#fff" stroke="${INK}" stroke-width="5"/>${gfT(0, 10, '회의록 한 줄', 24, GFC.navy)}</g>`; }
  return { g, cam: camLerp((lt - 0.4) / (wCorner + 1.2), [960, 540, 1.0], [980, 500, 1.7]), hud: false };
};

/* ---------- 16~20번: 월요일 점심, 식당 ---------- */
function sgDiner(t) {
  let h = gfRoom({ wall: '#F4E4CC', wall2: '#E2C9A2', floor: '#C7A982', dots: false }) + gfWindow(700, 170, 520, 320, t, { sky: 'gfDay' });
  h += `<rect x="180" y="200" width="300" height="150" rx="10" fill="#FFF6E2" stroke="${INK}" stroke-width="6"/><path d="M210 245 h200 M210 280 h160 M210 315 h180" stroke="${INK}" stroke-width="6" stroke-linecap="round" opacity=".35"/>` + gfPlant(1800, 900, 1.0, t);
  return h;
}
const sgBowl = (x, y) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="-30" rx="70" ry="16" fill="#E8D6B4" stroke="${INK}" stroke-width="5"/><path d="M-70 -30 Q-62 22 0 26 Q62 22 70 -30" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M-30 -48 q8 -18 0 -34 M10 -50 q8 -18 0 -34" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="${f1(0.55)}"/></g>`;
SG.sglunch = (t, lt, a) => {
  const id = a._id, ph = a.ph || 0;
  let g = sgDiner(t);
  const sT = sgSpeaking(t, 'a17') || sgSpeaking(t, 'a19'), zT = sgSpeaking(t, 'a18');
  const sBase = id === 'a19' ? 'z빵긋' : id === 'a17' ? '걱정' : 'c기본', zBase = id === 'a20' ? 'c멋쩍' : id === 'a18' ? 'c기본' : 'c기본';
  const sj = gfJelly(t, sgAt('a19', '현자', 0.6), 0.12), hop = gfHop(t, sgAt('a19', '와', 0.05), 20, 0.3);
  g += gfActor(zero2w, { x: 620, y: 900, s: 1.0, t, seed: 3, ex: zT ? sgTalk(zBase, t, true) : sgFix(zBase), look: id === 'a20' ? [0.2, 0.5] : [0.7, 0.15], turn: 0.4, headDy: id === 'a20' ? 6 : 0 });
  g += gfActor(z2Seoyun, { x: 1300, y: 900, s: 0.95, t, seed: 11, ex: sT ? sgTalk(sBase, t, true) : sgFix(sBase), look: id === 'a17' ? [-0.5, 0.45] : [-0.7, 0.1], turn: -0.4 }, id === 'a19' ? { sx: sj.sx, sy: sj.sy, dy: hop.dy } : {});
  g += `<rect x="300" y="750" width="1320" height="34" rx="12" fill="#B98C5E" stroke="${INK}" stroke-width="8"/><rect x="340" y="784" width="1240" height="160" fill="#A57A4E" stroke="${INK}" stroke-width="8"/>` + sgBowl(760, 750) + sgBowl(1160, 750);
  g += `<g transform="translate(1390 744)"><rect x="-44" y="-12" width="88" height="14" rx="5" fill="#2B3654" stroke="${INK}" stroke-width="5"/></g>`;     // 엎어 놓은 폰(화면 안 보임)
  const az = z2Above(620, 900, 1.0), as = z2Above(1300, 900, 0.95);
  let over = id === 'a16' ? sgChip(t, a._t0 - 0.1, '월 12:30') : '';
  if (id === 'a17') g += gfEmote(t, a._t0 + 0.3, as[0], as[1] + 30, 'dots', { hold: 2.4 });
  if (id === 'a18') g += gfEmote(t, sgAt('a18', '다음', 0.55), az[0], az[1] + 30, 'idea', { hold: 2.6 });
  if (id === 'a19') g += gfEmote(t, sgAt('a19', '현자', 0.6), as[0], as[1] + 30, 'spark', { hold: 1.2 }) + gfStarBurst(t, sgAt('a19', '현자', 0.6) + 0.1, as[0], as[1] + 60, { n: 7 });
  if (id === 'a20') g += sgCloud(az[0] + 10, az[1] - 10, 0.35 + 0.35 * sgEz(lt, 0.2, 1.0), t);
  const cam = id === 'a16' ? camLerp(lt / 2, [960, 560, 1.0], [960, 560, 1.04]) : id === 'a17' ? camLerp(lt / 4, [1180, 520, 1.35], [1240, 500, 1.45]) : id === 'a18' ? camLerp(lt / 4, [760, 520, 1.35], [700, 500, 1.45]) :
    id === 'a19' ? [1240, 500, 1.4] : camLerp(lt / 1.4, [700, 500, 1.45], [640, 440, 1.75]);
  return { g, cam, over };
};

/* ---------- 21~22번: 연구 카드(남의 일엔 더 지혜롭다 → 제3자처럼 보면 같아진다) ---------- */
const SG_WISE = ['내가 모를 수도', '상대의 입장', '타협할 길'];
function sgCard(x, y, label, k, o = {}) { return `<g transform="translate(${x} ${y}) scale(${f1(k * 1000) / 1000})">${gfPanel(440, 230, { r: 28, sw: 7, bg: o.bg || '#fff' })}` +
  `<g transform="translate(-130 -10)"><path d="M0 26 C-50 -6 -40 -52 -12 -50 C0 -50 0 -38 0 -34 C0 -38 0 -50 12 -50 C40 -52 50 -6 0 26 Z" fill="#F28C9C" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M2 -40 l-8 14 l10 8 l-8 16" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g>` +
  gfT(60, 18, label, 52, GFC.navy) + (o.tag ? `<g transform="translate(60 -72)">${gfChip(o.tag, { size: 26, bg: '#FFE27A' })}</g>` : '') + `</g>`; }
SG.sgres1 = (t, lt, a) => {
  const l21 = sgLine('a21'), u = t - (l21.t0 - 0.15), on22 = a._id === 'a22';
  const w21 = k => sgAt('a21', k, 0) - (l21.t0 - 0.15) + 0.15, w22 = k => sgAt('a22', k, 0) - (l21.t0 - 0.15) + 0.15;
  const wFriend = w21('친구'), wWise = w21('지혜'), wKnow = w21('모를'), wSide = w21('입장'), wComp = w21('타협');
  const wThird = on22 ? w22('제3자') : 1e9, wName = on22 ? w22('이름') : 1e9, wGone = on22 ? w22('사라') : 1e9;
  let g = gfFull('#E6EEF7') + `<rect x="-600" y="-600" width="3120" height="2280" fill="url(#gfDots)"/>`;
  g += `<g transform="translate(960 560) scale(${f1(gfIn(u, 0.05, 2.8, 0.5) * 1000) / 1000})">${gfPanel(1600, 740, { r: 44, sw: 8, bg: '#FFFDF6' })}</g>`;
  g += gfChipAt(u, 0.4, 430, 220, '2014 · 캐나다 · 미국', { size: 34, bg: GFC.sun, icon: 'flask', rot: -3 }) + gfChipAt(u, 1.0, 860, 216, '세 실험 · 693명', { size: 34, bg: '#fff', rot: 2 });
  const nameTag = u > wName ? '제3자처럼' : null;
  g += sgCard(560, 440, u > wName ? '제로의 일' : '내 일', gfIn(u, 1.3, 3.2, 0.42), { tag: nameTag }) + sgCard(1360, 440, '친구 일', gfIn(u, wFriend - 0.3, 3.2, 0.42), { bg: '#F2F8FF' });
  const times = [wKnow, wSide, wComp];
  SG_WISE.forEach((s, i) => {                                                                 // 지혜 칩: 친구 일 쪽에 셋, 내 일 쪽엔 하나 → 제3자처럼 보면 셋 다
    g += gfChipAt(u, Math.max(wWise, times[i]), 1360, 630 + i * 78, s, { size: 36, bg: '#DFF5E3' });
    const mine = i === 0 ? Math.max(wWise, times[0]) + 0.3 : wGone + (i - 1) * 0.25;
    g += gfChipAt(u, mine, 560, 630 + i * 78, s, { size: 36, bg: i === 0 ? '#EEF1F6' : '#DFF5E3' });
  });
  if (u > wGone) g += gfRing(u, wGone + 0.6, 560, 708, 40, 260, GFC.grass2, 10, 0.5);
  return { g, cam: camLerp(u / 20, [960, 560, 1.0], [960, 560, 1.04]) };
};

/* ---------- 23번: 회의록 망원경 ---------- */
SG.sgscope = (t, lt, a) => {
  const wZ = sgW(a, '제로는', 0.05), wT = sgW(a, '태호는', 0.36), wB = sgW(a, '팀장님', 0.66), wQ = sgW(a, '급했', 0.88), talk = sgSpeaking(t, 'a23');
  const scope = lt > wT - 0.3 && lt < wQ - 0.25;
  if (!scope) {                                                                               // 자리에서: 회의록을 말아 든다 / 끝에서 구름이 작아진다
    const after = lt >= wQ - 0.25, roll = sgEz(lt, 0.2, wZ + 0.6);
    let g = sgOfficeBack(t, { clock: 10 });
    const pose = Object.assign({}, P['서기'], { armR: [[252, 285], [lerp(280, 300, roll), lerp(360, 250, roll)], [lerp(250, 262, roll), lerp(380, 196, roll)]], hR: [lerp(248, 262, roll), lerp(380, 192, roll)] });
    const ex = talk ? sgTalk(after ? 'c뭉클' : 'c꾹', t, true) : sgFix(after ? 'c뭉클' : 'c꾹');
    const tube = `<g transform="rotate(${f1(lerp(70, 8, roll))})"><rect x="-80" y="-22" width="160" height="44" rx="20" fill="#FFFDF6" stroke="${INK}" stroke-width="6"/><ellipse cx="80" cy="0" rx="10" ry="22" fill="#E9EEF5" stroke="${INK}" stroke-width="5"/><path d="M-60 -10 h90 M-60 6 h60" stroke="${INK}" stroke-width="4" opacity=".3"/></g>`;
    g += sgZeroW({ x: SG_ZX, y: 900, t, ex, look: [0.8, 0.05], turn: 0.4, holdR: after ? null : tube, pose: after ? '서기' : pose }) + sgTaeho({ x: SG_TX, y: 900, t, ex: sgFix('c기본'), look: [-0.7, 0.25], turn: -0.4 }) + sgDesks(t) + sgCrack(1 - 0.6 * sgEz(lt, wQ, wQ + 1.0));
    const az = z2Above(SG_ZX, 900, 1.0), cs = after ? lerp(0.75, 0.5, sgEz(lt, wQ, wQ + 0.8)) : 0.75;
    g += sgCloud(az[0] + 10, az[1] - 20, cs, t) + (after ? gfPuff(lt, wQ + 0.1, az[0] + 10, az[1] - 20, 1.2) : '');
    const cam = after ? camLerp((lt - wQ) / 1.2, [760, 520, 1.5], [700, 480, 1.6]) : camLerp(lt / 1.5, [700, 520, 1.45], [720, 500, 1.6]);
    return { g, cam };
  }
  // 망원경 시점: 둥근 구멍 속에 아주 작고 먼 태호 → 팀장 앞에서 땀 흘리던 모습이 겹친다
  const back = lt > wB - 0.15, k = sgEz(lt, wB - 0.15, wB + 0.4);
  let inner = sgOfficeBack(t, { clock: 10 }) + sgTaeho({ x: SG_TX, y: 900, t, ex: sgFix('c기본'), look: [-0.7, 0.25], turn: -0.4 }) + sgDesks(t);
  if (back) inner += `<g opacity="${f1(k * 100) / 100}"><rect x="-600" y="-600" width="3120" height="2280" fill="${SGC.sepia}" opacity=".5"/>` + sgMeetRoom(t) +
    gfActor(z2Boss, { x: 1000, y: 900, s: 1.0, t, seed: 7, ex: sgFix('c기본'), look: [0.6, 0], turn: 0.3, holdR: SG_REPORT }) + sgTaeho({ x: 1360, y: 900, t, ex: sgFix('걱정'), look: [-0.8, 0.1], turn: -0.35 }) + sgTable() +
    gfEmote(t, a._t0 - 0.15 + wB + 0.2, 1360, 900 - 590, 'sweat', { hold: 3 }) + `</g>`;
  const g = gfFull('#0E1118') + `<g clip-path="url(#sgScopeClip)"><g transform="translate(960 520) scale(.3) translate(${back ? -1180 : -1320} -640)">${inner}</g></g>` +
    `<circle cx="960" cy="520" r="330" fill="none" stroke="${INK}" stroke-width="26"/><circle cx="960" cy="520" r="346" fill="none" stroke="#FFFDF6" stroke-width="14"/>`;
  return { g, cam: camLerp((lt - wT) / 2, [960, 540, 1.0], [960, 530, 1.08]) };
};

/* ---------- 24번: 동그라미 → 그래도 다들 기억할 것 같다 ---------- */
SG.sgstamp = (t, lt, a) => {
  const wC = sgW(a, '동그라미', 0.18), wStill = sgW(a, '그래도', 0.4), eyes = sgEz(lt, wStill, wStill + 0.6);
  let g = sgOfficeBack(t, { clock: 10 });
  [[330, 1.0], [560, 1.08], [1360, 1.08], [1590, 1.0]].forEach(([x, s], i) => { g += `<g opacity="${f1(eyes * 100) / 100}">${sgGrey(x, 900, s, { eyes: x < 960 ? 1 : -1 })}</g>`; });
  g += sgZeroW({ x: 960, y: 900, t, ex: sgFix(lt > wStill + 0.4 ? '걱정' : 'c기본'), look: lt > wStill + 0.4 ? [Math.sin(t * 3) * 0.7, 0.1] : [0.3, -0.3] }) + gfDesk(960, 900, 1.45, { mon: false });
  const az = z2Above(960, 900, 1.0); g += sgCloud(az[0] + 10, az[1] - 20, 0.5 + 0.12 * eyes, t);
  if (lt > wStill + 0.5) g += gfEmote(t, a._t0 - 0.15 + wStill + 0.5, 1090, 330, 'sweat', { hold: 2.5 });
  return { g, cam: camLerp(lt / 5, [960, 520, 1.15], [960, 540, 1.0]) };
};
