/* 세한도 편(만약에, 추사처럼 겨울을 난다면?) 장면 — 1막(대본 1~18번).
   새 얼굴(zw/zero2.js)로 만드는 첫 편. 무대는 그린 세트, 표시는 게임 감각 층(zw/gf.js). 새 이름은 모두 sh 접두사.
   한 편을 꿰는 표시 둘: 마음 온도계(왼쪽 위), 붉은 도장 채점판(오른쪽 위, 월~목).
   장면 함수는 (t, lt, a, line) → { g(카메라 안), cam[cx, cy, z], hud(false면 표시 숨김), over(화면 좌표 덧그림) } */
const SHC = { wall: '#6A7684', wall2: '#5B6672', floor: '#9498A1', box: '#C8AA7C', box2: '#A9B6C4', paper: '#F1E6CC', ink: '#2B2620', ochre: '#C9A46A', gyul: '#F28C28' };
const shFix = n => ({ expr: n, prev: n, k: 1, blink: 0 });
const shW = (a, key, fb) => { const w = (a._words || []).find(x => x.w.includes(key)); return w ? w.t + 0.15 : fb * (a._dur || 3); };   // 줄 안에서 낱말이 시작되는 lt
const shLine = id => TL.lines.find(l => l.id === id);
const shAt = (id, key, fb = 0) => { const l = shLine(id); if (!l) return 1e9; const w = (l.words || []).find(x => x.w.includes(key)); return l.t0 + (w ? w.t : fb * (l.t1 - l.t0)); };   // 화면 전체 시각
const shEz = (x, a, b) => easeInOut(gfK(a, b, x));
const shTalk = (base, t, on) => { E['_sh'] = z2Talk(base, on ? env(t) : 0); return shFix(on && env(t) > 0.06 ? '_sh' : base); };
GF.names.Z = ['제로', '#B8894F']; GF.names.B = ['팀장', '#4A5670']; GF.names.S = ['서윤', '#D9788A'];
const SH = {};
const SH_TR = { h3: 'bands', c6: ['iris', 1220, 480], t8: 'bands', t9: ['iris', 960, 540], a11: 'bands', a12: ['iris', 960, 540], a13: ['iris', 960, 540], a15: 'bands', a17: ['iris', 960, 560] };
function shDefs() { return `<defs><clipPath id="headClip"><ellipse cx="200" cy="170" rx="118" ry="112"/></clipPath>
<linearGradient id="shCold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#25304F"/><stop offset="1" stop-color="#4A5C86"/></linearGradient>
<radialGradient id="shLamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".85"/><stop offset="1" stop-color="#FFE7A8" stop-opacity="0"/></radialGradient>
<linearGradient id="shPaperG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F5ECD4"/><stop offset="1" stop-color="#E8DAB6"/></linearGradient>
<radialGradient id="shDark" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#0E1424" stop-opacity="0"/><stop offset="1" stop-color="#0E1424" stop-opacity=".5"/></radialGradient></defs>`; }

/* ---------- 표시: 마음 온도계 · 도장 채점판 ---------- */
let SH_EV = null;
function shEvents() {
  if (SH_EV && SH_EV.dur === TL.duration) return SH_EV;
  SH_EV = { dur: TL.duration,
    temp: [[0, 0.62], [shAt('h1', '지하', 0.45) + 0.25, 0.3], [shAt('h4', '조용', 0.6) + 0.2, 0.2], [shAt('a14', '낫네', 0.95) + 0.1, 0.34], [shAt('a18', '갔지', 0.6) + 0.3, 0.4]],
    board: shAt('t9', '하루에', 0.52) - 0.4, stamps: [[shAt('a16', '풀이', 0.9) + 0.45, 0, 'o']] };
  return SH_EV;
}
function shTemp(t) { const ev = shEvents().temp; let v = ev[0][1], tp = -9; for (let i = 1; i < ev.length; i++) if (t >= ev[i][0]) { v = lerp(ev[i - 1][1], ev[i][1], easeOut(gfK(ev[i][0], ev[i][0] + 0.5, t))); tp = ev[i][0]; } return [v, tp]; }
function shThermo(t) {
  const [v, tp] = shTemp(t), hh = 190, col = gfMix3('#6FA8FF', '#FFC25A', '#FF7A59', v), pulse = gfBeat(t, tp, 0.12, 4, 8), sk = gfShake(t, tp, 6, 0.25), S = `stroke="${INK}"`;
  const fh = (hh - 10) * clamp(v, 0.04, 1);
  let h = `<g transform="translate(${f1(96 + sk[0])} ${f1(92 + sk[1])}) scale(${f1(pulse * 1000) / 1000})">`;
  h += `<rect x="-48" y="-28" width="96" height="${hh + 100}" rx="32" fill="#1E2A4A" opacity=".2" transform="translate(0 8)"/><rect x="-48" y="-28" width="96" height="${hh + 100}" rx="32" fill="#FFFDF6" ${S} stroke-width="6"/>`;
  h += `<rect x="-14" y="0" width="28" height="${hh}" rx="14" fill="#E9EEF5" ${S} stroke-width="6"/><rect x="-7" y="${f1(hh - 4 - fh)}" width="14" height="${f1(fh + 14)}" rx="7" fill="${col}"/>`;
  for (let i = 1; i <= 4; i++) h += `<path d="M20 ${hh * i / 5} h${i === 2 ? 14 : 9}" fill="none" ${S} stroke-width="4" stroke-linecap="round" opacity=".45"/>`;
  h += `<circle cx="0" cy="${hh + 24}" r="26" fill="${col}" ${S} stroke-width="6"/><circle cx="-8" cy="${hh + 15}" r="6" fill="#fff" opacity=".7"/>`;
  if (v < 0.36) h += `<g transform="translate(-30 22) rotate(${f1(t * 20)})" opacity="${f1(gfK(0.36, 0.28, v) * 100) / 100}">${[0, 60, 120].map(d => `<path d="M-11 0 H11" stroke="#6FA8FF" stroke-width="4" stroke-linecap="round" transform="rotate(${d})"/>`).join('')}</g>`;
  return h + `</g>`;
}
function shSeal(t, t0, mark) { const u = t - t0, fall = gfK(-0.12, 0, u), sc = u < 0 ? lerp(2.6, 1, easeIn(fall)) : gfBeat(t, t0, 0.18, 5, 10), col = '#D93A2B';
  return `<g transform="rotate(-8) scale(${f1(sc * 1000) / 1000})" opacity="${f1(Math.min(1, fall * 1.6) * 100) / 100}"><rect x="-33" y="-33" width="66" height="66" rx="12" fill="#fff" fill-opacity=".94" stroke="${col}" stroke-width="7"/>` +
    (mark === 'o' ? `<circle r="17" fill="none" stroke="${col}" stroke-width="8"/>` : `<path d="M0 -19 L18 14 L-18 14 Z" fill="none" stroke="${col}" stroke-width="8" stroke-linejoin="round"/>`) + `</g>` + gfRing(t, t0, 0, 0, 20, 76, col, 8, 0.35); }
function shBoard(t) { const ev = shEvents(); if (t < ev.board) return ''; const k = gfIn(t, ev.board, 3, 0.45);
  let h = `<g transform="translate(1650 104) scale(${f1(k * 1000) / 1000})">` + gfPanel(440, 150, { r: 32, sw: 6, bg: '#FFFDF6' });
  ['월', '화', '수', '목'].forEach((d, i) => { const cx = -150 + i * 100; h += gfT(cx, -34, d, 28, GFC.navy) + `<rect x="${cx - 33}" y="-15" width="66" height="66" rx="12" fill="#F3EEE2" stroke="${INK}" stroke-width="4" stroke-dasharray="8 7" opacity=".6"/>`;
    const st = ev.stamps.find(s => s[1] === i); if (st && t >= st[0] - 0.12) h += `<g transform="translate(${cx} 18)">${shSeal(t, st[0], st[2])}</g>`; });
  return h + `</g>`; }
const shHud = t => shThermo(t) + shBoard(t);
const shChip = (t, t0, text, o = {}) => gfChipAt(t, t0, o.x || 290, o.y || 86, text, Object.assign({ size: 30, icon: 'clock' }, o));

/* ---------- 소품 ---------- */
const shGyul = (s = 1) => `<g transform="scale(${s})"><ellipse cx="0" cy="24" rx="26" ry="7" fill="#1E2A4A" opacity=".22"/><circle r="26" fill="${SHC.gyul}" stroke="${INK}" stroke-width="6"/><path d="M-13 -9 Q-5 -18 6 -17" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/><circle cx="1" cy="-22" r="4" fill="#5E8F4A" stroke="${INK}" stroke-width="3"/><path d="M3 -24 Q16 -36 26 -26 Q14 -20 3 -24 Z" fill="#6FAE5A" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>`;
function shBox(x, y, s = 1, col = SHC.box) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-90" y="-120" width="180" height="120" rx="8" fill="${col}" stroke="${INK}" stroke-width="7"/><rect x="-98" y="-134" width="196" height="30" rx="6" fill="${z2Dark(col, 0.9)}" stroke="${INK}" stroke-width="7"/><rect x="-36" y="-78" width="72" height="34" rx="5" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M-22 -61 h44" stroke="${INK}" stroke-width="4" stroke-linecap="round" opacity=".4"/></g>`; }
function shShelf(x, y, w, hh, seed) { let h = `<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#55606C" stroke="${INK}" stroke-width="7"/>`; const rows = 4, rh = hh / rows;
  for (let r = 0; r < rows; r++) { const by = y + (r + 1) * rh; let bx = x + 16;
    for (let i = 0; i < 5 && bx < x + w - 60; i++) { const bw = 58 + hash(seed * 7 + r * 3 + i) * 34, bh = rh * (0.52 + hash(seed + r * 5 + i * 2) * 0.3), col = [SHC.box, SHC.box2, '#D7C7A2', '#8FA0B2'][Math.floor(hash(seed * 3 + r + i * 1.7) * 4)];
      if (hash(seed + r * 9 + i * 4.1) > 0.16) h += `<rect x="${f1(bx)}" y="${f1(by - 12 - bh)}" width="${f1(bw)}" height="${f1(bh)}" rx="5" fill="${col}" stroke="${INK}" stroke-width="5"/><rect x="${f1(bx + bw * 0.22)}" y="${f1(by - 12 - bh * 0.62)}" width="${f1(bw * 0.56)}" height="14" rx="3" fill="#fff" opacity=".85"/>`;
      bx += bw + 10; }
    h += `<rect x="${x - 8}" y="${f1(by - 12)}" width="${w + 16}" height="14" rx="4" fill="#3F4853" stroke="${INK}" stroke-width="5"/>`; }
  return h; }
/* 손에 든 종이(팀장의 공지) */
const SH_SHEET = `<g transform="rotate(-8)"><rect x="-34" y="-58" width="68" height="88" rx="5" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M-20 -38 h40 M-20 -22 h40 M-20 -6 h26" stroke="${INK}" stroke-width="4" stroke-linecap="round" opacity=".4"/></g>`;

/* ---------- 세트 ---------- */
/* 회의실(훅): 금요일 오후, 창밖은 겨울 해 질 녘 */
function shMeetRoom(t) {
  let snow = ''; for (let i = 0; i < 14; i++) snow += `<circle cx="${f1((hash(i * 3.1) * 400 + t * 9) % 400)}" cy="${f1((hash(i * 7.7) * 330 + t * (24 + hash(i) * 20)) % 330)}" r="${f1(3 + hash(i * 5) * 2)}" fill="#fff" opacity=".85"/>`;
  let h = gfRoom({ wall: '#F6ECD6', wall2: '#EAD9B4', floor: '#D8BE96' }) + gfWindow(1320, 220, 400, 330, t, { sky: 'gfDusk', inner: snow });
  h += `<rect x="250" y="230" width="600" height="340" rx="16" fill="#fff" stroke="${INK}" stroke-width="8"/><rect x="290" y="590" width="520" height="16" rx="8" fill="#C9CED6" stroke="${INK}" stroke-width="5"/>` +
    `<path d="M300 300 h220 M300 344 h320 M300 388 h180 M300 470 q60 -50 120 0 t120 0" fill="none" stroke="#5B7BD6" stroke-width="7" stroke-linecap="round" opacity=".55"/><path d="M640 300 l40 40 l70 -80" fill="none" stroke="#E0574F" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/>`;
  h += gfClock(1090, 300, 50, 16, 0);
  h += gfPlant(1560, 900, 1.25, t) + gfPlant(190, 900, 1.0, t + 2);
  return h;
}
/* 지하 문서고: 창문 없는 방, 선반과 서류 상자, 책상 하나. o.desk = 책상 x(없으면 그리지 않음) */
function shArchiveBack(t) {
  const fl = Math.sin(t * 31) > 0.93 || Math.sin(t * 7.3) > 0.985 ? 0.55 : 1;   // 형광등이 가끔 깜빡인다
  let h = gfFull(SHC.wall) + `<rect x="-600" y="780" width="3120" height="120" fill="${SHC.wall2}"/><rect x="-600" y="900" width="3120" height="800" fill="${SHC.floor}"/><rect x="-600" y="900" width="3120" height="22" fill="#B7BBC3" stroke="${INK}" stroke-width="6"/>`;
  for (let i = 0; i < 8; i++) h += `<rect x="${-400 + i * 420}" y="${970 + (i % 2) * 70}" width="210" height="12" rx="6" fill="#fff" opacity=".12"/>`;
  h += `<rect x="-600" y="84" width="3120" height="34" fill="#4C5661" stroke="${INK}" stroke-width="6"/><rect x="-600" y="148" width="3120" height="18" fill="#8A97A5" stroke="${INK}" stroke-width="5"/>`;
  for (let i = 0; i < 6; i++) h += `<rect x="${-240 + i * 460}" y="112" width="20" height="62" rx="5" fill="#4C5661" stroke="${INK}" stroke-width="5"/>`;
  h += `<ellipse cx="960" cy="330" rx="620" ry="250" fill="#DFF1FF" opacity="${f1(0.16 * fl * 100) / 100}"/><rect x="760" y="196" width="400" height="26" rx="13" fill="#F4FBFF" stroke="${INK}" stroke-width="6" opacity="${fl}"/><rect x="800" y="172" width="12" height="26" fill="#4C5661"/><rect x="1108" y="172" width="12" height="26" fill="#4C5661"/>`;
  h += shShelf(70, 290, 430, 610, 1) + shShelf(1430, 290, 430, 610, 2);
  h += `<rect x="1190" y="262" width="170" height="86" rx="12" fill="#2C3550" stroke="${INK}" stroke-width="7"/><path d="M1232 262 v86 M1275 262 v86 M1318 262 v86" stroke="${INK}" stroke-width="5" opacity=".6"/>`;
  return h;
}
function shDesk(x, o = {}) {
  let h = gfDesk(x, 900, 1.6, { mon: false });
  h += `<g transform="translate(${x + 214} 660)"><rect x="-34" y="-12" width="68" height="14" rx="6" fill="#55606C" stroke="${INK}" stroke-width="5"/><path d="M0 -12 L-8 -86 L-52 -120" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M-84 -112 L-36 -140 L-26 -104 L-70 -84 Z" fill="#E0574F" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><ellipse cx="-70" cy="-40" rx="120" ry="70" fill="url(#shLamp)" opacity=".7"/></g>`;
  if (o.files !== false) h += `<g transform="translate(${x + 150} 660) scale(.8)"><rect x="-56" y="-22" width="112" height="22" rx="4" fill="#D7C7A2" stroke="${INK}" stroke-width="5"/><rect x="-50" y="-42" width="104" height="22" rx="4" fill="${SHC.box2}" stroke="${INK}" stroke-width="5"/></g>`;
  if (o.gyul) h += `<g transform="translate(${x - 186} 634)">${shGyul(o.gyul)}</g>`;
  return h;
}
const shColdTint = (op = 0.14) => `<rect x="-600" y="-600" width="3120" height="2280" fill="#23407A" opacity="${op}"/>`;
/* 먹 그림 장면의 종이 바탕 */
function shPaper() { return gfFull('#EFE3C6') + `<rect x="-600" y="-600" width="3120" height="2280" fill="url(#shPaperG)"/>` + [0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${f1(hash(i * 3.3) * 1800)} ${f1(hash(i * 5.1) * 900)} q${f1(60 + hash(i) * 120)} ${f1(hash(i * 2) * 14 - 7)} ${f1(160 + hash(i * 7) * 200)} 0" fill="none" stroke="#B9A77A" stroke-width="3" opacity=".25"/>`).join(''); }
const shWave = (y, t, ph = 0, op = 0.5) => { let d = `M-200 ${y}`; for (let x = -200; x < 2200; x += 120) d += ` q30 ${f1(-14 - 4 * Math.sin(t * 1.4 + x * 0.01 + ph))} 60 0 t60 0`; return `<path d="${d}" fill="none" stroke="${SHC.ink}" stroke-width="5" stroke-linecap="round" opacity="${op}" transform="translate(${f1(Math.sin(t * 0.8 + ph) * 16)} 0)"/>`; };
function shHut(x, y, s = 1) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-150" y="-150" width="300" height="150" fill="#E8DCC0" stroke="${SHC.ink}" stroke-width="7"/><rect x="-30" y="-110" width="62" height="110" fill="#B79B6C" stroke="${SHC.ink}" stroke-width="6"/><rect x="62" y="-112" width="56" height="50" fill="#F6EFD9" stroke="${SHC.ink}" stroke-width="5"/><path d="M90 -112 v50 M62 -87 h56" stroke="${SHC.ink}" stroke-width="4"/>` +
  `<path d="M-196 -140 Q-120 -250 0 -262 Q120 -250 196 -140 Q100 -166 0 -166 Q-100 -166 -196 -140 Z" fill="${SHC.ochre}" stroke="${SHC.ink}" stroke-width="8" stroke-linejoin="round"/><path d="M-120 -176 Q-60 -224 0 -230 M30 -228 Q90 -214 140 -172" fill="none" stroke="${SHC.ink}" stroke-width="4" stroke-linecap="round" opacity=".4"/></g>`; }
/* 가시 울타리 한 토막(k = 0~1 그려진 만큼) */
function shThorn(x0, y0, x1, y1, k, seed = 1) { if (k <= 0) return ''; const n = 9, pts = []; for (let i = 0; i <= n; i++) { const u = i / n; pts.push([lerp(x0, x1, u), lerp(y0, y1, u) + (i % 2 ? -18 : 14) * (0.7 + 0.6 * hash(seed + i))]); }
  const m = Math.max(1, Math.round(k * n)); let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`, th = '';
  for (let i = 1; i <= m; i++) { d += ` L${f1(pts[i][0])} ${f1(pts[i][1])}`; const p = pts[i]; th += `<path d="M${f1(p[0])} ${f1(p[1])} l${f1(10 - 20 * hash(seed * 2 + i))} ${i % 2 ? -22 : 20} M${f1(p[0] - 14)} ${f1(p[1] + 4)} l-8 ${i % 2 ? 16 : -16}" fill="none" stroke="${SHC.ink}" stroke-width="5" stroke-linecap="round"/>`; }
  return `<path d="${d}" fill="none" stroke="${SHC.ink}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>` + th; }
const shFoot = (x, y, rot, op) => op <= 0.02 ? '' : `<g transform="translate(${x} ${y}) rotate(${rot})" opacity="${f1(op * 100) / 100}"><ellipse cx="-12" cy="0" rx="11" ry="18" fill="${SHC.ink}" opacity=".5"/><ellipse cx="14" cy="-30" rx="11" ry="18" fill="${SHC.ink}" opacity=".5"/></g>`;
const shBrush = `<g><path d="M0 0 L8 -150" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M0 0 L8 -150" fill="none" stroke="#B9855A" stroke-width="7" stroke-linecap="round"/><path d="M-8 2 Q0 40 2 54 Q8 38 10 2 Z" fill="${SHC.ink}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>`;

/* ---------- 훅: 회의실(1~2번) ---------- */
SH.shmeet = (t, lt, a) => {
  const h2 = a._id === 'h2', l1 = shLine('h1'), tk = t - (l1.t0 - 0.15);                    // tk: 1번 줄 기준 시각
  const wJi = shAt('h1', '지하', 0.45), hit = t >= wJi + 0.2;                                // "지하" 뒤: 제로가 굳는다
  let g = shMeetRoom(t);
  // 팀장: 공지 종이를 든 채, 미안한 얼굴. 끝에서 고개를 조금 숙인다
  const bTalk = !h2 && t >= l1.t0 && t <= l1.t1;
  const bEx = bTalk ? shTalk('c꾹', t, true) : shFix(h2 ? 'c꾹' : 'c기본');
  const nod = actNod(t, shAt('h1', '맡아', 0.85), 1, 10, 0.45);
  g += gfActor(z2Boss, { x: 700, y: 920, s: 1.02, t, seed: 7, ex: bEx, look: [0.7, h2 ? 0.5 : 0.1], turn: 0.4, headDy: nod, holdR: SH_SHEET, pose: Object.assign({}, P['서기'], { armR: [[252, 285], [272, 340], [246, 372]], hR: [244, 370] }) }, {});
  // 제로(사무실 차림): 듣다가 → 놀람 → 눈이 바닥으로
  const zEx = !hit ? shFix('c기본') : h2 ? exprAt([[0, '놀람'], [shLine('h2').t0 - 0.3, 'c꾹']], t) : exprAt([[0, 'c기본'], [wJi + 0.2, '놀람']], t);
  const j = gfJelly(t, wJi + 0.2, 0.1), down = h2 ? shEz(lt, 0.1, 0.9) : 0;
  g += gfActor(zero2w, { x: 1230, y: 920, s: 1.0, t, seed: 3, ex: zEx, look: [-0.7 * (1 - down), 0.7 * down], turn: -0.4 * (1 - down), tilt: 4 * down, headDy: 6 * down }, { sx: j.sx, sy: j.sy });
  g += gfEmote(t, wJi + 0.25, 1230, 920 - 560, 'shock', { hold: 0.9 });
  let over = shChip(t, l1.t0 - 1.0, '금 16:00');
  if (h2) { const k = gfIn(lt, 0.35, 3, 0.45);                                               // 속으로: 생각 풍선(승강기 단추 B1 · B2 · ?)
    g += `<g transform="translate(1440 330) scale(${f1(k * 1000) / 1000})"><circle cx="-150" cy="130" r="13" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="-118" cy="96" r="20" fill="#fff" stroke="${INK}" stroke-width="5"/>${gfPanel(330, 170, { r: 60, sw: 6, bg: '#fff' })}` +
      ['B1', 'B2', '?'].map((s, i) => `<g transform="translate(${-100 + i * 100} 0) scale(${f1(gfIn(lt, 0.9 + i * 0.5, 3.4, 0.4) * 1000) / 1000})"><circle r="38" fill="${i === 2 ? GFC.sun : '#E9EEF5'}" stroke="${INK}" stroke-width="6"/>${gfT(0, 13, s, 34, GFC.navy)}</g>`).join('') + `</g>`; }
  const cam = h2 ? camLerp(lt / 1.0, [960, 560, 1.0], [1290, 520, 1.5]) : camLerp(tk / 6, [960, 560, 1.0], [960, 560, 1.06]);
  return { g, cam, over };
};
const camLerp = (k, A, B) => { k = easeInOut(clamp(k, 0, 1)); return [lerp(A[0], B[0], k), lerp(A[1], B[1], k), lerp(A[2], B[2], k)]; };

/* ---------- 훅: 지하로(3~5번) ---------- */
function shPhone(t, inner) {   // 제로 시점: 두 손과 폰(화면은 480×860, 원점은 화면 왼쪽 위)
  const sway = Math.sin(t * 0.9) * 4;
  return `<g transform="translate(${f1(960 + sway)} ${f1(560 + Math.cos(t * 0.7) * 3)}) rotate(-2)"><rect x="-270" y="-470" width="540" height="960" rx="60" fill="#1E2430" stroke="${INK}" stroke-width="9"/><svg x="-240" y="-430" width="480" height="860" viewBox="0 0 480 860"><rect width="480" height="860" fill="#F4F6FA"/>${inner}</svg><rect x="-60" y="-456" width="120" height="16" rx="8" fill="#0E1118"/></g>` +
    // 두 손(코트 소매)
    `<g transform="translate(${f1(960 + sway)} 0)"><path d="M-470 1140 L-300 830" stroke="${INK}" stroke-width="150" stroke-linecap="round"/><path d="M-470 1140 L-300 830" stroke="${Z2.coat}" stroke-width="134" stroke-linecap="round"/><circle cx="-282" cy="800" r="64" fill="${Z2.skin}" stroke="${INK}" stroke-width="8"/>` +
    `<path d="M470 1140 L300 830" stroke="${INK}" stroke-width="150" stroke-linecap="round"/><path d="M470 1140 L300 830" stroke="${Z2.coat}" stroke-width="134" stroke-linecap="round"/><circle cx="282" cy="800" r="64" fill="${Z2.skin}" stroke="${INK}" stroke-width="8"/></g>`;
}
const shBubble = (x, y, text, mine, k = 1) => { const fs = 30, w = gfTextW(text, fs, 700) + 44; return `<g transform="translate(${mine ? 456 - w : x} ${y}) scale(${f1(k * 1000) / 1000})"><rect width="${f1(w)}" height="58" rx="22" fill="${mine ? '#FFE27A' : '#fff'}" stroke="${INK}" stroke-width="4"/>${gfT(w / 2, 40, text, fs, GFC.navy, { wt: 700 })}</g>`; };
SH.shdown = (t, lt, a) => {
  const id = a._id, l3 = shLine('h3'), u = t - (l3.t0 - 0.15);                               // u: 3번 줄 기준
  const wMon = shAt('h3', '월요일', 0.2) - (l3.t0 - 0.15), open = shEz(u, wMon - 0.1, wMon + 0.7);
  if (id === 'h4') {                                                                         // 제로 시점: 조용한 단톡방
    let inner = `<rect width="480" height="96" fill="#fff"/><path d="M0 96 H480" stroke="#D5DAE3" stroke-width="3"/>` + gfT(240, 62, '점심팟 6', 34, GFC.navy) +
      `<rect x="180" y="124" width="120" height="40" rx="20" fill="#DDE3EC"/>` + gfT(240, 153, '금요일', 24, '#5B6577', { wt: 700 }) +
      shBubble(24, 190, '오늘 점심 뭐 먹지?', false) + shBubble(24, 262, '국밥 어때', false) + shBubble(0, 334, '좋아요!', true) + shBubble(24, 406, '12시에 로비에서 봐요', false) +
      `<rect x="180" y="500" width="120" height="40" rx="20" fill="#DDE3EC"/>` + gfT(240, 529, '월요일', 24, '#5B6577', { wt: 700 });
    const q = shW(a, '조용', 0.6);
    inner += `<g opacity="${f1((0.35 + 0.3 * Math.sin(t * 3)) * 100) / 100}">${gfT(240, 640, '…', 60, '#9AA3B2')}</g>` + `<rect y="780" width="480" height="80" fill="#fff"/><rect x="20" y="796" width="360" height="48" rx="24" fill="#EEF1F6"/>`;
    return { g: shArchiveBack(t) + shColdTint(0.5) + `<rect x="-600" y="-600" width="3120" height="2280" fill="#0E1424" opacity=".45"/>` + shPhone(t, inner) + gfEmote(t, a._t0 + q - 0.15 + 0.2, 1330, 300, 'dots', { hold: 1.4, s: 1.3 }), cam: camLerp(lt / 3, [960, 560, 1.0], [960, 600, 1.08]) };
  }
  let g = shArchiveBack(t) + shBox(640, 900, 0.9, SHC.box2);
  if (id === 'h5') {                                                                         // 멀리서: 혼자 앉은 제로
    g += gfActor(zero2, { x: 960, y: 900, s: 1.0, t, seed: 3, ex: shFix('c꾹'), look: [0, 0.6], tilt: 3, headDy: 5 }, {}) + shDesk(960) + shColdTint(0.2) + gfEmote(t, a._t0 + 0.4, 960, 900 - 600, 'gloom', { hold: 2.2 });
    return { g: g + `<rect x="-600" y="-600" width="3120" height="2280" fill="url(#shDark)"/>`, cam: camLerp(lt / 4.5, [960, 600, 1.25], [960, 540, 0.92]) };
  }
  // 3번: 승강기 표시(1 → B1) → 문이 열리면 문서고. 제로가 상자를 안고 들어와 책상 앞에 선다
  const wk = shEz(u, wMon + 0.5, wMon + 2.6), x = lerp(360, 760, wk), walking = wk > 0 && wk < 1, w = gfWalk((x - 360), 0.7, 0.05);
  const carry = Object.assign({}, walking ? w.pose : P['서기'], { armL: [[148, 285], [150, 346], [182, 362]], hL: [184, 364], armR: [[252, 285], [250, 346], [218, 362]], hR: [216, 364] });
  const set = wk >= 1 ? shEz(u, wMon + 2.6, wMon + 3.1) : 0;
  g += shDesk(1180);
  g += gfActor(zero2, { x, y: 900, s: 1.0, t, seed: 3, ex: shFix(wk >= 1 ? 'c꾹' : 'c기본'), look: [0.5, 0.1], pose: carry, armFront: 'LR' }, walking ? { sy: w.sy, dy: w.dy } : {});
  const hb = z2Hand(x, 900, 1.0, [200, 352]); g += `<g transform="translate(${f1(hb[0])} ${f1(hb[1] + (walking ? w.dy : 0) + 30 * set)})">${shBox(0, 40, 0.62, SHC.box)}</g>`;
  g += shColdTint(0.16);
  // 승강기 문(카메라 안, 맨 위): 양쪽으로 열린다
  if (open < 1) g += `<rect x="${f1(-600 - 1560 * open)}" y="-600" width="1560" height="2280" fill="#8E99A6" stroke="${INK}" stroke-width="8"/><rect x="${f1(960 + 1560 * open)}" y="-600" width="1560" height="2280" fill="#8E99A6" stroke="${INK}" stroke-width="8"/>`;
  let over = '';
  if (open < 1) { const dn = shEz(u, 0.5, 1.5), kk = gfIn(u, 0.0, 3, 0.45) * (1 - gfK(0.5, 1, open));                 // 층 표시: 1 → B1
    over += `<g transform="translate(960 300) scale(${f1(kk * 1000) / 1000})">${gfPanel(360, 220, { r: 30, sw: 8, bg: '#1E2430' })}<g transform="translate(-70 0)"><path d="M0 -40 V30 M-26 6 L0 36 L26 6" fill="none" stroke="#FFB03A" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 ${f1(((u * 60) % 30) - 15)})" opacity=".9"/></g>${gfT(70, 36, dn < 0.5 ? '1' : 'B1', 110, '#FFB03A')}</g>`; }
  over += shChip(t, l3.t0 + wMon + 0.6, '월 09:00');
  return { g, cam: camLerp((u - wMon) / 5, [900, 580, 1.08], [960, 560, 1.0]), over };
};

/* ---------- 추사: 가시 울타리 안의 8년(6~7번) ---------- */
SH.shexile = (t, lt, a) => {
  const l6 = shLine('c6'), u = t - (l6.t0 - 0.15), w = k => shAt('c6', k, 0) - (l6.t0 - 0.15);
  let g = shPaper();
  if (a._id === 'c6') {
    const wName = shAt('c6', '추사', 0.33) - (l6.t0 - 0.15), w55 = shAt('c6', '쉰', 0.72) - (l6.t0 - 0.15), sail = shEz(u, w55, w55 + 3.2);
    const p1 = 1 - shEz(u, w55 - 0.5, w55 + 0.1);                                            // 앞 장면(인물 소개)이 물러난다
    if (p1 > 0.01) {
      let sn = ''; for (let i = 0; i < 40; i++) sn += `<circle cx="${f1((hash(i * 3.7) * 2100 + t * 10) % 2100 - 90)}" cy="${f1((hash(i * 9.1) * 1000 + t * (30 + hash(i) * 36)) % 1000)}" r="${f1(4 + hash(i * 5) * 4)}" fill="${SHC.ink}" opacity=".16"/>`;
      g += `<g opacity="${f1(p1 * 100) / 100}"><path d="M-200 760 Q200 600 520 700 Q760 560 1040 690 Q1360 580 1640 700 Q1900 640 2200 740 L2200 800 L-200 800 Z" fill="#D9CDAA" stroke="${SHC.ink}" stroke-width="5" opacity=".55"/>${sn}` + gfChipAt(u, 0.25, 960, 250, '180여 년 전', { size: 50, bg: '#FFFDF6' }).replace('<g ', `<g opacity="${f1((1 - shEz(u, wName - 0.6, wName - 0.2)) * 100) / 100}" `) + `<ellipse cx="960" cy="906" rx="330" ry="26" fill="${SHC.ink}" opacity=".12"/>` +
        (u > wName - 0.1 ? gfActor(z2Chusa, { x: 960, y: 890, s: 1.2 * gfIn(u, wName - 0.1, 3, 0.5), t, seed: 5, ex: shFix('c기본'), behind: true }, {}) : '') +
        gfChipAt(u, wName + 0.5, 960, 190, '추사 김정희', { size: 54, bg: '#FFFDF6' }) + gfChipAt(u, wName + 0.9, 960, 270, '1786 ~ 1856', { size: 30, bg: '#E8DCC0' }) +
        gfChipAt(u, shAt('c6', '높은', 0.5) - (l6.t0 - 0.15) + 0.1, 520, 470, '높은 벼슬', { size: 40, bg: '#FFE27A', rot: -4 }) + gfChipAt(u, shAt('c6', '이름', 0.55) - (l6.t0 - 0.15) + 0.1, 1400, 470, '이름난 글씨', { size: 40, bg: '#FFE27A', rot: 4 }) + `</g>`;
      g += gfChipAt(u, shAt('c6', '8년', 0.18) - (l6.t0 - 0.15), 960, 400, '겨울을 8년 넘게', { size: 58, bg: '#DCE8F5' }).replace('<g ', `<g opacity="${f1((1 - shEz(u, wName - 0.6, wName - 0.2)) * 100) / 100}" `);
    }
    if (p1 < 0.99) {                                                                         // 바다와 섬: 배가 섬 끝에 닿는다
      g += `<g opacity="${f1((1 - p1) * 100) / 100}">` + `<path d="M1180 640 Q1330 420 1500 470 Q1640 380 1780 640 Z" fill="#B9B08E" stroke="${SHC.ink}" stroke-width="8" stroke-linejoin="round"/><path d="M1400 520 q40 -30 70 0 M1560 500 q30 -24 60 0" fill="none" stroke="${SHC.ink}" stroke-width="4" opacity=".4"/>` +
        shWave(660, t, 0, 0.55) + shWave(720, t, 1.3, 0.4) + shWave(790, t, 2.1, 0.3) + shWave(870, t, 0.6, 0.22);
      const bx = lerp(300, 1150, sail), by = 640 + Math.sin(t * 2.2) * 8;
      g += `<g transform="translate(${f1(bx)} ${f1(by)}) rotate(${f1(Math.sin(t * 2.2 + 1) * 3)})"><path d="M-90 0 Q0 46 90 0 L70 34 Q0 56 -70 34 Z" fill="#8A6A45" stroke="${SHC.ink}" stroke-width="7" stroke-linejoin="round"/><path d="M0 0 V-150" stroke="${SHC.ink}" stroke-width="7"/><path d="M6 -146 Q80 -110 70 -20 L6 -20 Z" fill="#F6EFD9" stroke="${SHC.ink}" stroke-width="6" stroke-linejoin="round"/><g transform="translate(-36 6) scale(.3)">${z2Chusa({ x: 0, y: 0, s: 1, t, still: true, back: true, noBlink: true })}</g></g>`;
      g += gfChipAt(u, w55 + 0.2, 560, 250, '쉰다섯 · 1840년', { size: 40, bg: '#FFFDF6' }) + gfChipAt(u, shAt('c6', '제주', 0.82) - (l6.t0 - 0.15) + 0.1, 1470, 300, '제주 대정', { size: 44, bg: '#FFE27A', rot: 3 }) + `</g>`;
    }
    return { g, cam: camLerp(u / 14, [960, 560, 1.0], [960, 540, 1.06]), hud: false };
  }
  // 7번: 초가 둘레에 가시 울타리가 쳐지고, 길 위의 발자국이 지워진다
  const wT = shW(a, '가시', 0.2), wF = shW(a, '발길', 0.7);
  g += `<path d="M-200 820 Q500 760 960 800 Q1500 840 2200 780 L2200 1300 L-200 1300 Z" fill="#E2D4AE" stroke="${SHC.ink}" stroke-width="6" opacity=".9"/>`;
  g += `<path d="M300 1080 Q560 960 760 880" fill="none" stroke="#CDBD93" stroke-width="70" stroke-linecap="round"/>`;
  for (let i = 0; i < 7; i++) g += shFoot(360 + i * 62, 1040 - i * 26, 62, clamp(1 - gfK(wF + i * 0.16, wF + 0.5 + i * 0.16, lt), 0, 1));
  g += shHut(1060, 800, 1.25);
  g += gfActor(z2Chusa, { x: 820, y: 850, s: 0.62, t, seed: 5, back: true, behind: true, look: [0, 0] }, {});
  const segs = [[640, 900, 880, 940], [880, 940, 1240, 940], [1240, 940, 1470, 880], [1470, 880, 1500, 700], [640, 900, 610, 720]];
  segs.forEach((s, i) => { g += shThorn(s[0], s[1], s[2], s[3], gfK(wT + i * 0.3, wT + 0.45 + i * 0.3, lt), i + 1); });
  g += gfChipAt(lt, wT + 0.5, 1420, 300, '가시 울타리 안 · 8년 3개월', { size: 38, bg: '#FFFDF6', rot: 2 });
  return { g, cam: camLerp(lt / 5, [1000, 600, 1.1], [960, 580, 1.0]), hud: false };
};

/* ---------- 제목 카드(8번) ---------- */
SH.shtitle = (t, lt, a) => {
  let g = `<rect x="-600" y="-600" width="3120" height="2280" fill="url(#shCold)"/>`;
  for (let i = 0; i < 46; i++) g += `<circle cx="${f1((hash(i * 3.7) * 2200 + t * 14) % 2200 - 140)}" cy="${f1((hash(i * 9.1) * 1200 + t * (40 + hash(i) * 46)) % 1200 - 60)}" r="${f1(4 + hash(i * 5) * 5)}" fill="#fff" opacity="${f1(0.5 + hash(i * 2) * 0.4)}"/>`;
  const pk = gfIn(lt, 0.05, 2.8, 0.5); g += `<g transform="translate(960 500) scale(${f1(pk * 1000) / 1000}) rotate(-2)">${gfPanel(1320, 430, { r: 46, sw: 9, bg: '#FFFDF6' })}</g>`;
  g += gfBounceText(lt, 0.3, 960, 450, '만약에,', { size: 86, fill: '#4A6FB5', stroke: '#fff', sw: 14, wave: 3 }) + gfBounceText(lt, shW(a, '추사', 0.25) - 0.1, 960, 590, '추사처럼 겨울을 난다면?', { size: 104, fill: GFC.navy, stroke: '#fff', sw: 16, wave: 3 });
  g += `<g transform="translate(1560 300) rotate(12) scale(${f1(gfIn(lt, 1.2, 3, 0.4) * 1000) / 1000})">${shSeal(lt, 1.2, 'o')}</g>`;
  return { g, cam: camLerp(lt / 4, [960, 540, 1.0], [960, 540, 1.05]), hud: false };
};

/* ---------- 갓을 쓴다(9~10번) ---------- */
SH.shhat = (t, lt, a) => {
  const l9 = shLine('t9'), u = t - (l9.t0 - 0.15), wHat = shAt('t9', '갓', 0.06) - (l9.t0 - 0.15) + 0.35, ten = a._id === 't10';
  let g = shArchiveBack(t) + shDesk(1270) + shBox(560, 900, 0.9, SHC.box2);
  const on = u >= wHat, j = gfJelly(u, wHat, 0.14), hp = gfHop(u, wHat + 0.05, 26, 0.3);
  const cold = ten ? shEz(lt, shW(a, '추워', 0.35) - 0.2, shW(a, '추워', 0.35) + 0.4) : 0;
  const talk = ten && t >= a._t0 && t <= a._t0 + a._dur;
  const ex = ten ? shTalk(cold > 0.5 ? 'c멋쩍' : 'c기본', t, talk) : exprAt([[0, 'c기본'], [l9.t0 - 0.15 + wHat + 0.1, 'z빵긋'], [l9.t0 - 0.15 + wHat + 1.6, 'c기본']], t);
  g += gfActor(zero2, { x: 900, y: 900, s: 1.08, t, seed: 3, ex, hat: on ? 'gat' : null, scarf: 0.35 * cold, shiver: ten && cold > 0.3 && lt < shW(a, '못', 0.8), pocket: ten && cold > 0.6, look: [0, ten ? 0.2 : 0], headSq: on && !ten ? [j.sx, j.sy] : null }, on && !ten ? hp : {});
  const top = z2Above(900, 900, 1.08);
  g += gfPuff(u, wHat, top[0], top[1] + 60, 1.6) + gfStarBurst(u, wHat, top[0], top[1] + 40, { n: 8 });
  if (ten) { const b0 = shW(a, '추워', 0.35) + 0.2; for (let i = 0; i < 3; i++) { const bu = gfK(b0 + i * 0.5, b0 + 1.3 + i * 0.5, lt); if (bu > 0 && bu < 1) g += `<ellipse cx="${f1(980 + bu * 70)}" cy="${f1(530 - bu * 40)}" rx="${f1(18 + bu * 26)}" ry="${f1(12 + bu * 16)}" fill="#fff" opacity="${f1(0.55 * (1 - bu))}"/>`; } }
  g += shColdTint(0.16);
  const cam = ten ? camLerp(lt / 1.2, [960, 560, 1.0], [930, 500, 1.5]) : camLerp(u / 9, [960, 560, 1.02], [960, 560, 1.1]);
  return { g, cam };
};

/* ---------- 장 카드(11번) ---------- */
SH.shday = (t, lt, a) => ({ g: gfStage(t, lt, { day: a.day + '일 차', title: ['', '밀려난 마음은, 글로 쓴다'][a.day] || '', n: a.day, total: 4, bg: '#7FB2E5', bg2: '#93C0EC', size: 92 }), cam: [960, 540, 1], hud: false });

/* ---------- 추사의 붓(12번) ---------- */
SH.shbrush = (t, lt, a) => {
  let g = shPaper();
  const wL = shW(a, '편지', 0.33), wS = shW(a, '쓰고', 0.48) + 0.5, wG = shW(a, '글씨', 0.56), wB = shW(a, '책과', 0.75);
  // 오른쪽: 종이 위에 붓 자국이 한 줄씩 늘어난다(읽히는 글자는 그리지 않는다)
  g += `<g transform="translate(1310 560) rotate(2)"><rect x="-290" y="-270" width="580" height="540" rx="6" fill="#FBF6E6" stroke="${SHC.ink}" stroke-width="6"/>`;
  for (let c = 0; c < 6; c++) for (let r = 0; r < 6; r++) { const k = gfK(0.5 + (c * 6 + r) * 0.17, 0.66 + (c * 6 + r) * 0.17, lt); if (k <= 0) continue; const x = 220 - c * 88, y = -210 + r * 76, sd = c * 7 + r * 3 + 1, R = n => hash(sd * n) * 2 - 1;
    const d = `M${f1(x - 16 + R(1.3) * 8)} ${f1(y - 20 + R(2.1) * 6)} q${f1(26 + R(3.7) * 14)} ${f1(6 + R(4.3) * 12)} ${f1(4 + R(5.9) * 16)} ${f1(22 + R(6.1) * 8)} t${f1(-18 + R(7.7) * 16)} ${f1(14 + R(8.3) * 8)} q${f1(22 + R(9.1) * 14)} ${f1(-4 + R(10.7) * 10)} ${f1(26 + R(11.3) * 10)} ${f1(12 + R(12.9) * 8)}`;
    g += `<path d="${d}" fill="none" stroke="${SHC.ink}" stroke-width="${f1(8 + hash(sd * 5) * 4)}" stroke-linecap="round" stroke-linejoin="round" opacity=".86" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${f1((1 - k) * 100) / 100}"/>`; }
  const n = Math.min(35, Math.max(0, Math.floor((lt - 0.5) / 0.17))), bc = Math.floor(n / 6), br = n % 6;
  g += `<g transform="translate(${220 - bc * 88 + 14 + Math.sin(t * 9) * 5} ${-210 + br * 76 - 6 + Math.cos(t * 11) * 4}) rotate(18)">${shBrush}</g></g>`;
  // 왼쪽: 추사가 붓을 들고 있다
  g += `<ellipse cx="560" cy="906" rx="300" ry="24" fill="${SHC.ink}" opacity=".12"/>` + gfActor(z2Chusa, { x: 560, y: 890, s: 1.15, t, seed: 5, ex: shFix(lt > wB ? 'c뭉클' : 'c읽기'), look: [0.5, 0.3], turn: 0.4, holdR: { svg: `<g transform="scale(.7) translate(0 20)">${shBrush}</g>`, rot: 20 }, pose: Object.assign({}, P['서기'], { armR: [[252, 285], [286, 330], [300, 290]], hR: [302, 284] }) }, {});
  g += gfChipAt(lt, wL, 300, 250, '편지', { size: 46, bg: '#FFFDF6', icon: 'letter', rot: -4 }) + gfChipAt(lt, wS, 560, 180, '시', { size: 46, bg: '#FFFDF6', icon: 'scroll' }) + gfChipAt(lt, wG, 830, 250, '글씨', { size: 46, bg: '#FFFDF6', rot: 4 });
  g += gfChipAt(lt, wB + 0.2, 560, 1000, '책과 붓으로, 마음을 다스리다', { size: 38, bg: '#FFE27A' });
  return { g, cam: camLerp(lt / 9, [960, 560, 1.0], [980, 550, 1.07]), hud: false };
};

/* ---------- 문서고 책상: 글로 쓴다(13~14번) ---------- */
SH.shdesk = (t, lt, a) => {
  const l14 = shLine('a14');
  if (a._id === 'a13' || t < l14.t0 - 0.15) {
    const g = shArchiveBack(t) + gfActor(zero2, { x: 960, y: 900, s: 1.0, t, seed: 3, hat: 'gat', ex: shFix('c기본'), look: [0, 0.4] }, {}) + shDesk(960) + shColdTint(0.16);
    return { g, cam: camLerp(lt / 2.5, [960, 560, 1.0], [960, 600, 1.16]), over: shChip(t, a._t0 - 0.1, '월 10:00') };
  }
  const u = t - (l14.t0 - 0.15), w = k => shAt('a14', k, 0) - (l14.t0 - 0.15) + 0.15;
  const wUk = w('억울'), wNae = w('내가'), wCut = w('쓰니까') - 0.5, wNat = w('낫네');
  if (u < wCut) {                                                                            // 제로 시점: 두 손과 빈 종이. 글자는 저절로 적힌다
    const typed = (s, t0, d) => s.slice(0, Math.max(0, Math.min(s.length, Math.ceil((u - t0) / d * s.length))));
    const s1 = typed('억울하다.', wUk - 0.1, 0.9), s2 = typed('내가 뭘 잘못했지', wNae - 0.1, 1.5), strike = shEz(u, wNae - 0.5, wNae - 0.1);
    let g = gfFull('#C99560') + `<path d="M-200 220 H2200 M-200 620 H2200 M-200 980 H2200" stroke="#B88350" stroke-width="10" opacity=".5"/>` +
      `<g transform="translate(960 520) rotate(-2)"><rect x="-470" y="-330" width="940" height="660" rx="8" fill="#1E2A4A" opacity=".18" transform="translate(10 14)"/><rect x="-470" y="-330" width="940" height="660" rx="8" fill="#FFFDF6" stroke="${INK}" stroke-width="7"/>` +
      [0, 1, 2, 3].map(i => `<path d="M-400 ${-150 + i * 130} H400" stroke="#C9D3E0" stroke-width="4"/>`).join('') +
      `<text x="-380" y="-176" font-family="${FONT}" font-weight="700" font-size="92" fill="#2A3350">${s1}</text>` +
      (strike > 0 ? `<path d="M-392 -206 H${f1(-392 + 470 * strike)}" stroke="#E0574F" stroke-width="12" stroke-linecap="round"/>` : '') +
      `<text x="-380" y="-46" font-family="${FONT}" font-weight="700" font-size="92" fill="#2A3350">${s2}</text></g>`;
    const px = u < wUk - 0.1 ? 0 : u < wNae - 0.1 ? Math.min(430, (u - wUk + 0.1) / 0.9 * 430) : Math.min(760, (u - wNae + 0.1) / 1.5 * 760), py = u < wNae - 0.1 ? 330 : 460;
    const tx = 600 + px, ty = py;   // 펜 끝
    g += `<path d="M${f1(tx + 330)} 1240 L${f1(tx + 150)} ${f1(ty + 190)}" stroke="${INK}" stroke-width="150" stroke-linecap="round"/><path d="M${f1(tx + 330)} 1240 L${f1(tx + 150)} ${f1(ty + 190)}" stroke="${Z2.coat}" stroke-width="134" stroke-linecap="round"/>`;
    g += `<path d="M${f1(tx)} ${f1(ty)} L${f1(tx + 190)} ${f1(ty + 250)}" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="M${f1(tx + 14)} ${f1(ty + 18)} L${f1(tx + 190)} ${f1(ty + 250)}" stroke="#3B7BD6" stroke-width="16" stroke-linecap="round"/>`;
    g += `<circle cx="${f1(tx + 120)}" cy="${f1(ty + 150)}" r="70" fill="${Z2.skin}" stroke="${INK}" stroke-width="9"/>`;
    g += `<path d="M-60 1180 L210 900" stroke="${INK}" stroke-width="170" stroke-linecap="round"/><path d="M-60 1180 L210 900" stroke="${Z2.coat}" stroke-width="154" stroke-linecap="round"/><circle cx="250" cy="860" r="74" fill="${Z2.skin}" stroke="${INK}" stroke-width="9"/>`;
    return { g: g + gfChipAt(u, 0.2, 1500, 300, '빈 종이 한 장', { size: 34, bg: '#FFFDF6', rot: 3 }).replace('<g ', `<g opacity="${f1((1 - shEz(u, wUk - 0.6, wUk - 0.2)) * 100) / 100}" `), cam: camLerp(u / 8, [960, 540, 1.0], [960, 520, 1.06]) };
  }
  // 얼굴: 어깨가 내려가고(날숨), 조금 가벼워진다
  const v = u - wCut, ex = exprAt([[0, 'c꾹'], [l14.t0 - 0.15 + wNat - 0.3, 'c뭉클']], t), sigh = Math.sin(clamp(v / 1.4, 0, 1) * Math.PI);
  const talk = t <= l14.t1 + 0.1; if (talk && env(t) > 0.06) { E['_sh'] = z2Talk(u > wNat - 0.3 ? 'c뭉클' : 'c꾹', env(t)); }
  const g = shArchiveBack(t) + gfActor(zero2, { x: 960, y: 900, s: 1.0, t, seed: 3, hat: 'gat', ex: talk && env(t) > 0.06 ? shFix('_sh') : ex, look: [0, 0.3 * (1 - gfK(0.6, 1.2, v))], headDy: 5 * sigh }, { sy: 1 - 0.03 * sigh, sx: 1 + 0.015 * sigh }) + shDesk(960) +
    `<g transform="translate(900 652) rotate(-4)"><rect x="-60" y="-8" width="120" height="14" rx="3" fill="#FFFDF6" stroke="${INK}" stroke-width="5"/></g>` + shColdTint(0.14) + gfEmote(t, l14.t0 - 0.15 + wNat + 0.2, 1100, 330, 'note', { hold: 1.2 });
  return { g, cam: camLerp(v / 1.0, [960, 560, 1.35], [960, 540, 1.55]) };
};

/* ---------- 연구 카드: 일자리를 잃은 63명의 글쓰기(15~16번) ---------- */
const shGuy = (x, y, col, face, k = 1) => `<g transform="translate(${x} ${y}) scale(${f1(k * 1000) / 1000})"><rect x="-26" y="14" width="52" height="56" rx="20" fill="${col}" stroke="${INK}" stroke-width="5"/><circle r="27" fill="#F4E3CF" stroke="${INK}" stroke-width="5"/><circle cx="-9" cy="-3" r="3.5" fill="${INK}"/><circle cx="9" cy="-3" r="3.5" fill="${INK}"/><path d="${face > 0.5 ? 'M-9 8 Q0 17 9 8' : 'M-8 11 H8'}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>`;
SH.shres1 = (t, lt, a) => {
  const l15 = shLine('a15'), l16 = shLine('a16'), u = t - (l15.t0 - 0.15), w15 = k => shAt('a15', k, 0) - (l15.t0 - 0.15) + 0.15, w16 = k => shAt('a16', k, 0) - (l15.t0 - 0.15) + 0.15;
  const wWrite = shAt('a15', '글로', 0.62) - (l15.t0 - 0.15) + 0.15, wFast = shAt('a15', '빨리', 0.8) - (l15.t0 - 0.15) + 0.15, on16 = t >= l16.t0 - 0.15;
  const wHard = on16 ? shAt('a16', '열심히', 0.12) - (l15.t0 - 0.15) + 0.15 : 1e9, wAtt = on16 ? shAt('a16', '태도', 0.66) - (l15.t0 - 0.15) + 0.15 : 1e9;
  let g = gfFull('#E6EEF7') + `<rect x="-600" y="-600" width="3120" height="2280" fill="url(#gfDots)"/>`;
  g += `<g transform="translate(960 540) scale(${f1(gfIn(u, 0.05, 2.8, 0.5) * 1000) / 1000})">${gfPanel(1560, 700, { r: 44, sw: 8, bg: '#FFFDF6' })}</g>`;
  g += gfChipAt(u, 0.4, 420, 180, '1994 · 미국', { size: 36, bg: GFC.sun, icon: 'flask', rot: -3 }) + gfChipAt(u, shAt('a15', '63', 0.38) - (l15.t0 - 0.15) + 0.15, 760, 176, '일자리를 잃은 63명', { size: 36, bg: '#fff', rot: 2 });
  const rows = [[390, '마음을 글로 쓴 사람들', '#FFB38A'], [660, '쓰지 않은 사람들', '#C9D1DB']];
  rows.forEach(([y, lab, col], r) => {
    g += gfChipAt(u, (r ? wWrite + 0.5 : wWrite), 420, y - 96, lab, { size: 30, bg: r ? '#EEF1F6' : '#FFE0CC' });
    for (let i = 0; i < 8; i++) { const x = 330 + i * 140, k = gfIn(u, 1.0 + i * 0.05 + r * 0.2, 3.4, 0.4), jobT = wFast + (r ? 1.4 + i * 1.6 : i * 0.3), got = u >= jobT;
      g += shGuy(x, y, r === 0 && u >= wWrite ? col : '#C9D1DB', r === 0 && u >= wAtt ? 1 : 0, k);
      if (r === 0 && u >= wWrite) g += `<g transform="translate(${x + 30} ${y - 40}) scale(${f1(gfIn(u, wWrite + i * 0.04, 3.4, 0.4) * 1000) / 1000}) rotate(8)"><rect x="-14" y="-18" width="28" height="36" rx="4" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M-7 -8 h14 M-7 0 h14 M-7 8 h8" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".5"/></g>`;
      if (got) g += `<g transform="translate(${x} ${y + 104}) scale(${f1(gfIn(u, jobT, 3.4, 0.4) * 1000) / 1000})"><rect x="-44" y="-20" width="88" height="40" rx="20" fill="${GFC.grass}" stroke="${INK}" stroke-width="5"/>${gfT(0, 10, '새 일', 24, GFC.navy)}</g>` + gfRing(u, jobT, x, y + 104, 14, 60, GFC.grass2, 7, 0.3);
    }
  });
  if (on16) {                                                                                // 찾아다닌 발걸음은 같았다 → 달라진 것은 태도
    g += gfChipAt(u, wHard, 1540, 290, '찾아다닌 만큼은 같음', { size: 30, bg: '#fff', rot: 3 });
    [390, 660].forEach((y, r) => { for (let i = 0; i < 5; i++) { const k = gfIn(u, wHard + 0.1 + i * 0.08, 3.4, 0.4); g += `<g transform="translate(${1440 + i * 40} ${y + (i % 2 ? 8 : -8)}) scale(${f1(k * 1000) / 1000}) rotate(80)"><ellipse rx="9" ry="15" fill="#8E99A6"/></g>`; } });
    g += gfChipAt(u, wAtt, 960, 840, '달라진 것: 지난 일을 대하는 태도', { size: 36, bg: '#FFE27A' });
  }
  return { g, cam: camLerp(u / 20, [960, 540, 1.0], [960, 540, 1.04]) };
};

/* ---------- 책상 모서리의 귤(17~18번) ---------- */
SH.shgyul = (t, lt, a) => {
  const l17 = shLine('a17'), u = t - (l17.t0 - 0.15), l18 = shLine('a18'), on18 = t >= l18.t0 - 0.15, v = t - (l18.t0 - 0.15);
  const lookX = u < 0.9 ? 0 : u < 1.5 ? -0.9 : u < 2.1 ? 0.9 : -0.5, up = on18 ? shEz(v, 0.0, 0.5) : 0;
  const pose = up > 0 ? mixPose('서기', Object.assign({}, P['서기'], { armL: [[148, 285], [104, 322], [118, 264]], hL: [120, 256] }), up) : '서기';
  const talk = on18 && t >= l18.t0 && t <= l18.t1 + 0.1;
  let g = shArchiveBack(t);
  g += gfActor(zero2, { x: 960, y: 900, s: 1.0, t, seed: 3, hat: 'gat', ex: talk ? shTalk('z의심', t, true) : shFix(on18 ? 'z의심' : 'c기본'), look: on18 ? [-0.8, -0.1] : [lookX, 0.2 * (u < 0.9 ? 1 : 0)], turn: on18 ? -0.5 : lookX * 0.6, pose }, {});
  g += shDesk(960, { gyul: up > 0.6 ? 0 : 1 }) + shColdTint(0.12);
  if (up > 0.6) { const hp = z2Hand(960, 900, 1.0, [120, 256]); g += `<g transform="translate(${f1(hp[0])} ${f1(hp[1] - 30)})">${shGyul(1)}</g>`; }
  const gx = 960 - 186, gy = 634;
  g += `<circle cx="${gx}" cy="${gy}" r="${f1(70 + 6 * Math.sin(t * 3))}" fill="url(#shLamp)" opacity="${f1((up > 0.6 ? 0 : 0.6) * gfK(0.1, 0.6, u))}"/>`;
  if (on18) g += gfEmote(t, l18.t0 + 0.2, 1090, 330, 'q', { hold: 1.6 });
  const cam = u < 1.0 ? camLerp(u / 0.9, [gx, gy - 10, 2.6], [gx, gy - 10, 2.3]) : on18 ? camLerp(v / 0.8, [930, 560, 1.3], [920, 520, 1.5]) : camLerp((u - 1.0) / 0.7, [gx, gy - 10, 2.3], [930, 560, 1.3]);
  return { g, cam };
};
