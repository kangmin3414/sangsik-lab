/* 디오게네스 편(만약에, 디오게네스처럼 사흘 동안 솔직하게 산다면?) 장면 — 1막(대본 1~25번).
   새 얼굴(zw/zero2.js) + 철학자 도감(zw/sages.js · zw/sages_act.js) + 게임 감각 층(zw/gf.js). 새 이름은 모두 dg 접두사.
   한 편을 꿰는 표시 둘: 빈 말풍선 / 꽉 찬 말풍선(장면 안), 등불 채점판(오른쪽 위, 월 화 수).
   장면 함수는 (t, lt, a, line) → { g(카메라 안), cam[cx, cy, z], hud(false면 표시 숨김), over(화면 좌표 덧그림) } */
const DGC = { metal: '#C6CCD5', metal2: '#AEB6C1', metalD: '#8F98A5', sky: '#FBE7B8', sky2: '#FFF7E0', sand: '#E6C88F', sand2: '#D4AE6E', jar: '#C8743F', jar2: '#A85A2C',
  stone: '#E9DFCB', stone2: '#CDBF9F', fill: '#FFD45E', fillD: '#F2A93B', hollow: '#FFFFFF', lamp: '#E8892E' };
const dgFix = n => ({ expr: n, prev: n, k: 1, blink: 0 });
const dgW = (a, key, fb) => { const w = (a._words || []).find(x => x.w.includes(key)); return w ? w.t + 0.15 : fb * (a._dur || 3); };   // 줄 안에서 낱말이 시작되는 lt
const dgLine = id => TL.lines.find(l => l.id === id);
const dgAt = (id, key, fb = 0) => { const l = dgLine(id); if (!l) return 1e9; const w = (l.words || []).find(x => x.w.includes(key)); return l.t0 + (w ? w.t : fb * (l.t1 - l.t0)); };   // 화면 전체 시각
const dgEz = (x, a, b) => easeInOut(gfK(a, b, x));
const dgTalk = (base, t, on) => { E['_dg'] = z2Talk(base, on ? env(t) : 0); return dgFix(on && env(t) > 0.06 ? '_dg' : base); };
const dgSpeaking = (t, id) => { const l = dgLine(id); return !!l && t >= l.t0 && t <= l.t1 + 0.05; };
const dgCam = (k, A, B) => { k = easeInOut(clamp(k, 0, 1)); return [lerp(A[0], B[0], k), lerp(A[1], B[1], k), lerp(A[2], B[2], k)]; };
GF.names.Z = ['제로', '#B8894F']; GF.names.B = ['팀장', '#4A5670']; GF.names.S = ['서윤', '#D9788A']; GF.names.T = ['태호', '#4E7F63']; GF.names.D = ['디오게네스', '#8A7454'];
const DG = {};
const DG_TR = { d7: 'bands', d10: ['iris', 960, 540], t11: 'bands', t12: ['iris', 960, 540], a15: 'bands', a16: ['iris', 960, 520], a17: 'bands', a24: ['iris', 960, 540], a25: ['iris', 900, 520] };
function dgDefs() { return `<defs><linearGradient id="dgMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${DGC.metal}"/><stop offset="1" stop-color="${DGC.metal2}"/></linearGradient>
<linearGradient id="dgGreekSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F9D98E"/><stop offset=".7" stop-color="${DGC.sky2}"/></linearGradient>
<radialGradient id="dgShade" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#2A2030" stop-opacity=".45"/><stop offset="1" stop-color="#2A2030" stop-opacity="0"/></radialGradient>
<radialGradient id="dgLampGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE08A" stop-opacity=".8"/><stop offset="1" stop-color="#FFE08A" stop-opacity="0"/></radialGradient></defs>`; }

/* 새로 정한 표정: 웃는 입 그대로 눈만 멍한 얼굴(빈 웃음) */
E['dg멍웃음'] = zsX(zsEye.round(8, 9), zsBrow.flat, { mouth: 'M180 226 Q200 250 220 226 Z', mouthFill: MO });
E['dg밝음'] = zsX(zsEye.happy, zsBrow.up, zsMouth.grin);

/* ---------- 표시 1: 말풍선. kind 'hollow'(속없는 말: 테두리만, 글자도 테두리만) | 'full'(진짜 말: 색이 꽉 참) | 'half'(나오다 멈춘 빈 풍선). x, y = 꼬리 끝 ---------- */
function dgBubble(t, t0, x, y, text, kind = 'hollow', o = {}) {
  if (t < t0) return ''; const k = gfIn(t, t0, 3.2, 0.42) * (o.k == null ? 1 : o.k); if (k < 0.02) return '';
  const fs = o.size || 46, w = Math.max(fs * 2.4, gfTextW(text, fs, 900) + fs * 1.4), h = fs * 1.9, side = o.side || 1, bob = Math.sin((t - t0) * 2.6 + x) * 3;
  const fillK = kind === 'full' ? easeOut(gfK(t0, t0 + (o.fillD || 0.5), t)) : 0, col = o.col || DGC.fill;
  const cx = side * w * 0.3, cy = -h / 2 - 30, cid = 'dgb' + Math.abs(Math.round(x * 7 + y * 13 + text.length * 101));
  const rect = `<rect x="${f1(cx - w / 2)}" y="${f1(cy - h / 2)}" width="${f1(w)}" height="${f1(h)}" rx="${f1(h / 2)}"/>`;
  const tail = `M${f1(cx - side * w * 0.2)} ${f1(cy + h / 2 - 6)} L0 0 L${f1(cx - side * w * 0.02)} ${f1(cy + h / 2 - 6)} Z`;
  let g = `<g transform="translate(${f1(x)} ${f1(y + bob)}) scale(${f1(k * 1000) / 1000})">`;
  if (kind === 'full') {
    let spikes = '';
    if (o.spike) for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 + 0.3, ex = Math.cos(a), ey = Math.sin(a), sp = 30 * o.spike, bx = cx + ex * (w / 2 - 6), by = cy + ey * (h / 2 - 6);
      spikes += `<path d="M${f1(bx - ey * 14)} ${f1(by + ex * 14)} L${f1(cx + ex * (w / 2 + sp))} ${f1(cy + ey * (h / 2 + sp))} L${f1(bx + ey * 14)} ${f1(by - ex * 14)} Z" fill="${col}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`; }
    g += spikes + `<g fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"><path d="${tail}"/>${rect}</g>`;
    g += `<clipPath id="${cid}"><rect x="${f1(cx - w / 2 - 6)}" y="${f1(cy + h / 2 + 30 - (h + 40) * fillK)}" width="${f1(w + 12)}" height="${f1((h + 40) * fillK + 10)}"/></clipPath>`;
    g += `<g clip-path="url(#${cid})" fill="${col}"><path d="${tail}"/>${rect}</g><g fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round">${rect}</g><path d="${tail}" fill="${fillK > 0.5 ? col : '#fff'}" stroke="none" transform="translate(0 -4)"/>`;
    g += gfT(cx, cy + fs * 0.36, text, fs, GFC.navy, { wt: 900 });
  } else {
    g += `<g fill="#fff" fill-opacity=".28" stroke="${INK}" stroke-width="6" stroke-dasharray="16 11" stroke-linejoin="round" opacity=".85"><path d="${tail}"/>${rect}</g>`;
    g += `<text x="${f1(cx)}" y="${f1(cy + fs * 0.36)}" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="${fs}" fill="none" stroke="${INK}" stroke-width="2.6" opacity=".75">${text}</text>`;
  }
  return g + `</g>`;
}

/* ---------- 표시 2: 등불 채점판(월 화 수) ---------- */
let DG_EV = null;
function dgEvents() {
  if (DG_EV && DG_EV.dur === TL.duration) return DG_EV;
  DG_EV = { dur: TL.duration, board: dgAt('t13', '동그라미', 0.85) - 0.2, stamps: [[dgAt('a24', '동그라미', 0.9) + 0.25, 0, 'o']] };
  return DG_EV;
}
function dgSeal(t, t0, mark) { const u = t - t0, fall = gfK(-0.12, 0, u), sc = u < 0 ? lerp(2.6, 1, easeIn(fall)) : gfBeat(t, t0, 0.18, 5, 10), col = DGC.lamp;
  return `<g transform="scale(${f1(sc * 1000) / 1000})" opacity="${f1(Math.min(1, fall * 1.6) * 100) / 100}"><circle r="34" fill="#FFF3DF" stroke="${col}" stroke-width="5" stroke-dasharray="4 5" opacity=".9"/>` +
    (mark === 'o' ? `<circle r="20" fill="none" stroke="${col}" stroke-width="9"/><path d="M0 8 Q-7 0 0 -9 Q7 0 0 8 Z" fill="${col}"/>` : `<path d="M0 -21 L20 15 L-20 15 Z" fill="none" stroke="${col}" stroke-width="9" stroke-linejoin="round"/>`) + `</g>` + gfRing(t, t0, 0, 0, 20, 76, col, 8, 0.35); }
function dgBoard(t) { const ev = dgEvents(); if (t < ev.board) return ''; const k = gfIn(t, ev.board, 3, 0.45);
  let h = `<g transform="translate(1690 104) scale(${f1(k * 1000) / 1000})">` + gfPanel(350, 150, { r: 32, sw: 6, bg: '#FFFDF6' });
  ['월', '화', '수'].forEach((d, i) => { const cx = -100 + i * 100; h += gfT(cx, -34, d, 28, GFC.navy) + `<rect x="${cx - 33}" y="-15" width="66" height="66" rx="33" fill="#F6EFE4" stroke="${INK}" stroke-width="4" stroke-dasharray="8 7" opacity=".6"/>`;
    const st = ev.stamps.find(s => s[1] === i); if (st && t >= st[0] - 0.12) h += `<g transform="translate(${cx} 18)">${dgSeal(t, st[0], st[2])}</g>`; });
  return h + `</g>`; }
const dgHud = t => dgBoard(t);
const dgChip = (t, t0, text, o = {}) => gfChipAt(t, t0, o.x || 260, o.y || 86, text, Object.assign({ size: 30, icon: 'clock' }, o));
/* [오늘의 농담] 칩: 말장난 글자(hl)만 노란 동그라미 */
function dgJoke(t, t0, text, hl) { if (t < t0) return ''; const k = gfIn(t, t0, 3.2, 0.42), fs = 38, w = gfTextW(text, fs, 900) + 70, x = 360, y = 178;
  const pre = text.slice(0, text.indexOf(hl)), hx = -w / 2 + 35 + gfTextW(pre, fs, 900) + gfTextW(hl, fs, 900) / 2;
  return `<g transform="translate(${x} ${f1(y + Math.sin((t - t0) * 2.4) * 2.5)}) scale(${f1(k * 1000) / 1000})">${gfPanel(w, 74, { r: 37, sw: 6, bg: '#fff' })}` +
    `<g transform="translate(${f1(-w / 2 + 80)} -48)">${gfChip('오늘의 농담', { size: 22, bg: '#FFE27A' })}</g><circle cx="${f1(hx)}" cy="0" r="${fs * 0.62}" fill="${GFC.sun}" stroke="${INK}" stroke-width="4"/>` +
    gfT(-w / 2 + 35, fs * 0.36, text, fs, GFC.navy, { anchor: 'start' }) + `</g>`; }

/* ---------- 엘리베이터(거울 없음 — 무광 금속) ---------- */
function dgElevator(t, floor, o = {}) {
  let h = `<rect x="-400" y="-300" width="2720" height="1700" fill="#7D8694"/>`;
  h += `<path d="M-400 -300 L170 60 L170 960 L-400 1380 Z" fill="#9AA2AE" stroke="${INK}" stroke-width="8"/><path d="M2320 -300 L1750 60 L1750 960 L2320 1380 Z" fill="#9AA2AE" stroke="${INK}" stroke-width="8"/>`;
  h += `<rect x="170" y="60" width="1580" height="900" fill="url(#dgMetal)" stroke="${INK}" stroke-width="8"/>`;
  [565, 960, 1355].forEach(x => { h += `<line x1="${x}" y1="60" x2="${x}" y2="960" stroke="${DGC.metalD}" stroke-width="5"/>`; });
  h += `<rect x="190" y="610" width="1540" height="20" rx="10" fill="#E5E9EE" stroke="${INK}" stroke-width="6"/>`;      // 손잡이
  h += `<path d="M-400 -300 L170 60 L1750 60 L2320 -300 Z" fill="#E8ECF1" stroke="${INK}" stroke-width="8"/><rect x="560" y="-10" width="800" height="26" rx="13" fill="#FFF8DE" stroke="${INK}" stroke-width="5"/>`;   // 천장 · 등
  h += `<path d="M-400 1380 L170 960 L1750 960 L2320 1380 Z" fill="#6E7480" stroke="${INK}" stroke-width="8"/>`;
  // 층 표시(오른쪽 벽)
  const fl = Math.min(7, Math.max(1, Math.floor(floor))), ding = o.ding ? gfBeat(t, o.ding, 0.2, 4, 7) : 1;
  h += `<g transform="translate(1835 300) scale(${f1(ding * 1000) / 1000})"><rect x="-58" y="-52" width="116" height="104" rx="14" fill="#1E2430" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M-30 -18 L-16 -34 L-2 -18 Z" fill="#FF9B4A"/>` + gfT(18, 26, String(fl), 64, '#FF9B4A') + `</g>`;
  return h;
}
const dgGrey = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-58" y="-150" width="116" height="150" rx="44" fill="${o.col || '#B9C2CE'}" stroke="${INK}" stroke-width="7"/><circle cx="0" cy="-205" r="62" fill="#C9D0DA" stroke="${INK}" stroke-width="7"/></g>`;
const DG_EP = { grey: [300, 940, 0.9], seo: [640, 955, 0.95], boss: [980, 968, 1.0], zero: [1340, 968, 1.0], tae: [1640, 945, 0.92] };   // 엘리베이터 안 자리
const dgAbove = (p, dy = 0) => z2Above(p[0], p[1], p[2], 0, dy + 70);

/* 회상 칸(구름 테두리): 주말 내내 침대에 앉아 폰만 넘기던 제로 */
function dgFlash(t, t0) { if (t < t0) return ''; const k = gfIn(t, t0, 3, 0.45) * gfOut(t, t0 + 1.55, 0.2); if (k < 0.02) return ''; const lt = t - t0;
  let h = `<g transform="translate(420 330) scale(${f1(k * 0.86 * 1000) / 1000})">`;
  const P = [[-210, -90, 70], [-90, -150, 90], [60, -150, 90], [200, -90, 76], [230, 40, 70], [120, 120, 80], [-40, 130, 84], [-190, 90, 74], [-250, 0, 60]];
  h += P.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2] + 7}" fill="${INK}"/>`).join('') + P.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="#DDE4F2"/>`).join('') + `<rect x="-250" y="-160" width="500" height="300" rx="40" fill="#DDE4F2"/>`;
  h += `<defs><clipPath id="dgFl"><rect x="-240" y="-150" width="480" height="280" rx="36"/></clipPath></defs><g clip-path="url(#dgFl)"><rect x="-260" y="-170" width="520" height="320" fill="#B9C4DC"/>`;
  h += `<rect x="-200" y="40" width="420" height="120" rx="18" fill="#F4F1EA" stroke="${INK}" stroke-width="6"/><rect x="-220" y="-20" width="60" height="180" rx="14" fill="#C9A47A" stroke="${INK}" stroke-width="6"/>`;   // 침대
  h += `<g transform="translate(30 10)">${zero2({ x: 0, y: 330, s: 0.78, t, seed: 3, ex: dgFix('c읽기'), look: [0, 0.8], headDy: 8, pose: '서기', holdR: `<rect x="-14" y="-30" width="28" height="44" rx="6" fill="#2B3654" stroke="${INK}" stroke-width="4"/>` })}</g>`;
  h += `<rect x="-200" y="92" width="440" height="80" rx="16" fill="#9FB3D9" stroke="${INK}" stroke-width="6"/>`;     // 이불은 허리 아래
  h += gfT(150, -112, '주말', 30, GFC.navy) + `</g>`;
  return h + `</g>`; }

DG.dgelev = (t, lt, a) => {
  const id = a._id, ph = a.ph || 0;
  const l6 = dgLine('h6'), floor = id === 'h6' ? 1 + 6 * gfK(l6.t0, l6.t1 - 0.6, t) : 1 + 0.4 * (ph / 5);
  let g = dgElevator(t, floor, { ding: id === 'h6' ? l6.t1 - 0.6 : 0 });
  const tLaugh = dgLine('h2').t0, laughing = id === 'h2', bossT = dgSpeaking(t, 'h1') || dgSpeaking(t, 'h3'), zT = dgSpeaking(t, 'h4');
  const walk = id === 'h6' ? Math.max(0, lt - 1.8) * 260 : 0;    // 7층에서 걸어 나감
  const jel = k => laughing ? gfJelly(t, tLaugh + 0.1 + k * 0.08, 0.1) : { sx: 1, sy: 1 };
  const P = DG_EP, lookBoss = id === 'h3' || id === 'h4' ? [0.8, 0] : [0, 0];
  g += dgGrey(P.grey[0] + walk, P.grey[1], P.grey[2] * 0.9);
  const sj = jel(1), bj = jel(0), zj = jel(2), tj = jel(3);
  g += gfActor(z2Taeho, { x: P.tae[0] + walk, y: P.tae[1], s: P.tae[2], t, seed: 9, ex: dgFix(laughing ? 'z빵긋' : 'c기본'), look: [-0.7, 0] }, { sx: tj.sx, sy: tj.sy });
  g += gfActor(z2Seoyun, { x: P.seo[0] + walk, y: P.seo[1], s: P.seo[2], t, seed: 11, ex: dgFix(laughing ? 'z빵긋' : 'c기본'), look: id === 'h4' ? [0.9, 0] : [0.6, 0] }, { sx: sj.sx, sy: sj.sy });
  const bBase = id === 'h1' && t > dgAt('h1', '래', 0.7) ? 'z빵긋' : 'c기본';
  g += gfActor(z2Boss, { x: P.boss[0] + walk, y: P.boss[1], s: P.boss[2], t, seed: 5, ex: bossT ? dgTalk(bBase, t, true) : dgFix(laughing ? 'z빵긋' : 'c기본'), look: lookBoss, turn: id === 'h3' || id === 'h4' ? 0.45 : 0 }, { sx: bj.sx, sy: bj.sy });
  const zBase = id === 'h2' ? 'dg멍웃음' : id === 'h4' ? 'dg밝음' : id === 'h5' || id === 'h6' ? 'dg멍웃음' : 'c기본';
  g += gfActor(zero2, { x: P.zero[0] + walk, y: P.zero[1], s: P.zero[2], t, seed: 3, ex: zT ? dgTalk(zBase, t, true) : dgFix(zBase), look: id === 'h1' || id === 'h3' ? [-0.7, 0] : [0, 0] }, { sx: zj.sx, sy: zj.sy });
  // 빈 말풍선
  if (t >= tLaugh) { const fadeOut = id === 'h6' ? 0 : 1;
    [['grey', 0.35, -1], ['seo', 0.15, -1], ['boss', 0.05, -1], ['tae', 0.25, 1]].forEach(([k, d, sd]) => { if (id === 'h2' || id === 'h3') { const ab = dgAbove(P[k], -30); g += dgBubble(t, tLaugh + d, ab[0] + walk, ab[1], '하하', 'hollow', { size: 40, side: sd, k: fadeOut }); } }); }
  const za = dgAbove(P.zero, -36); const zx = za[0] + walk;
  if (t >= tLaugh) g += dgBubble(t, tLaugh + 0.2, zx, za[1], '하하', 'hollow', { size: 58, side: 1 });
  if (id === 'h4' || id === 'h5' || id === 'h6') g += dgBubble(t, dgLine('h4').t0 + 0.1, zx - 60, za[1] - 150, '푹 쉬었어요!', 'hollow', { size: 44, side: -1 });
  if (id === 'h5' || id === 'h6') g += dgBubble(t, dgLine('h5').t0 + 1.0, zx + 40, za[1] - 290, '좋았어요', 'hollow', { size: 40, side: 1 });
  let over = '';
  if (id === 'h1') over += dgJoke(t, dgAt('h1', '래', 0.7) - 0.05, '월래 힘든 날', '월');
  else if (id === 'h2' || id === 'h3' || id === 'h4' || id === 'h5') over += dgJoke(t, -1, '월래 힘든 날', '월');
  if (id === 'h5') over += dgFlash(t, a._t0 + 0.05);
  if (id === 'h6') over += dgChip(t, a._t0 - 0.05, '월 09:00', { x: 330, y: 270 });
  // 7층: 문이 열리는 빛(카메라 쪽에서)
  if (id === 'h6') { const op = 0.55 * gfK(l6.t1 - 0.7, l6.t1 - 0.2, t); g += `<rect x="-400" y="-300" width="2720" height="1700" fill="#FFF4D8" opacity="${f1(op * 100) / 100}"/>`; }
  const cam = id === 'h1' ? dgCam(lt / 6, [970, 600, 1.15], [990, 590, 1.2]) : id === 'h2' ? dgCam(lt / 2, [990, 590, 1.2], [1120, 570, 1.3]) : id === 'h3' ? dgCam(lt / 2.4, [1120, 570, 1.3], [1160, 550, 1.4]) :
    id === 'h4' ? [1280, 520, 1.6] : id === 'h5' ? [1100, 560, 1.3] : dgCam(lt / 4, [1150, 570, 1.3], [980, 580, 1.12]);
  return { g, cam, over, hud: false };
};

/* ---------- 고대 그리스 언덕(항아리) ---------- */
function dgGreece(t, o = {}) {
  let h = `<rect x="-600" y="-600" width="3120" height="2280" fill="url(#dgGreekSky)"/>` + gfSun(1640, 170, 78, t) + gfClouds(t, 150, 3, 4, 10, 0.9);
  h += gfHill(700, 30, 520, '#E9D3A2', 0.3) + gfHill(760, 22, 380, '#DFC48C', 1.7);
  // 돌기둥 회랑(신상 · 제단 없음)
  h += `<g transform="translate(${o.colX || 0} 0)"><rect x="40" y="300" width="640" height="46" fill="${DGC.stone}" stroke="${INK}" stroke-width="7"/><path d="M20 300 L360 220 L700 300 Z" fill="${DGC.stone}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  for (let i = 0; i < 6; i++) { const x = 80 + i * 112; h += `<rect x="${x}" y="346" width="52" height="420" fill="${DGC.stone}" stroke="${INK}" stroke-width="6"/><path d="M${x + 17} 356 V756 M${x + 35} 356 V756" stroke="${DGC.stone2}" stroke-width="4"/>`; }
  h += `<rect x="40" y="760" width="640" height="34" fill="${DGC.stone2}" stroke="${INK}" stroke-width="6"/></g>`;
  h += `<rect x="-600" y="800" width="3120" height="900" fill="${DGC.sand}"/><path d="M-600 800 H2520" stroke="${INK}" stroke-width="7"/>`;
  for (let i = 0; i < 14; i++) h += `<ellipse cx="${f1(hash(i * 3.1) * 2200 - 140)}" cy="${f1(850 + hash(i * 7.7) * 200)}" rx="${f1(10 + hash(i) * 14)}" ry="5" fill="${DGC.sand2}" opacity=".6"/>`;
  h += gfTree(1760, 820, 1.0, t, '#9DB36A');
  return h;
}
/* 옆으로 눕힌 커다란 항아리(입구가 오른쪽). x, y = 바닥 가운데 */
function dgJar(x, y, s = 1) { return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="10" cy="8" rx="230" ry="22" fill="#000" opacity=".12"/>` +
  `<path d="M-230 -110 Q-240 -230 -60 -240 Q120 -246 170 -180 L190 -170 L190 -60 L170 -50 Q120 16 -60 10 Q-240 10 -230 -110 Z" fill="${DGC.jar}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>` +
  `<ellipse cx="190" cy="-115" rx="26" ry="62" fill="#5A2E14" stroke="${INK}" stroke-width="8"/><path d="M-170 -170 Q-60 -214 80 -196" fill="none" stroke="#E79A62" stroke-width="10" stroke-linecap="round" opacity=".7"/>` +
  `<path d="M-200 -120 Q-40 -150 120 -126 M-196 -78 Q-40 -104 130 -84" fill="none" stroke="${DGC.jar2}" stroke-width="7" opacity=".7"/></g>`; }
/* 누운 디오게네스: 머리가 오른쪽(rot 90). ex = 표정 */
const dgLying = (x, y, s, t, ex, o = {}) => zsDiogenes(Object.assign({ x, y, s, t, seed: 4, ex, rot: -90, holdR: null, pose: '서기', look: [0, -0.6] }, o));
const dgAlexander = o => z2Person(Object.assign({}, ZS_CUTE, { outfit: 'coat', coat: '#B8322E', inner: '#E2B33C', pants: '#7A2420', shoe: '#5A3A22', scarfOn: false, bag: false, hairStyle: 'short', hair: '#C99A52', k: 1,
  headOn: (t, back) => `<path d="M88 150 Q90 30 200 22 Q310 30 312 150 L290 150 Q286 70 200 66 Q114 70 110 150 Z" fill="#E2B33C" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M180 24 Q200 -60 236 -46 Q256 -10 220 26 Z" fill="#D2373B" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`,
  bodyOn: (t, back) => `<path d="M150 270 Q200 300 250 270 L262 380 Q200 400 138 380 Z" fill="#E2B33C" stroke="${INK}" stroke-width="6" opacity=".95"/>` }, o));
const DG_OPEN = zsPose({ armL: '148,285 100,280 60,262', hL: [52, 258], armR: '252,285 300,280 340,262', hR: [348, 258] });   // 두 팔을 벌려 '말해 보라'
const dgSoldier = (x, y, s) => dgGrey(x, y, s, { col: '#A9B0BB' }) + `<path d="M${x + 70 * s} ${y - 10 * s} L${x + 70 * s} ${y - 420 * s}" stroke="${INK}" stroke-width="${8 * s}"/><path d="M${x + 58 * s} ${y - 410 * s} L${x + 70 * s} ${y - 450 * s} L${x + 82 * s} ${y - 410 * s} Z" fill="#C9CED6" stroke="${INK}" stroke-width="${5 * s}"/>`;

DG.dgjar = (t, lt, a) => {
  let g = dgGreece(t);
  g += dgJar(820, 850, 1.15) + dgLying(1420, 822, 0.95, t, zsEx('diogenes', '심드렁'));
  const tName = dgW(a, '디오게네스', 0.85);
  let over = dgChip(t, a._t0 + 0.2, '2,300여 년 전 · 그리스', { icon: 'scroll' });
  if (lt >= tName) g += gfChipAt(t, a._t0 - 0.15 + tName, 1260, 580, '디오게네스', { size: 36, bg: '#FFE27A' });
  return { g, over, cam: dgCam(lt / 6, [960, 560, 1.0], [1160, 680, 1.3]) };
};
DG.dgalex = (t, lt, a) => {
  const id = a._id, l8 = dgLine('d8'), l9 = dgLine('d9'), u = t - l8.t0;
  let g = dgGreece(t);
  const walkIn = clamp(u / 2.6, 0, 1), ax = lerp(-200, 1660, easeOut(walkIn)), aside = id === 'd9' ? dgEz(t, l9.t1 - 0.3, l9.t1 + 0.4) : 0, axx = ax + 260 * aside;
  const shade = walkIn * (1 - aside);
  g += dgJar(820, 850, 1.15);
  g += `<ellipse cx="${f1(axx - 230)}" cy="830" rx="${f1(330 * shade)}" ry="${f1(80 * shade)}" fill="url(#dgShade)"/>`;
  const wave = id === 'd9' ? Math.sin((t - l9.t0) * 7) * 18 * dgEz(t, l9.t0 - 0.1, l9.t0 + 0.3) : 0;
  g += dgLying(1420, 822, 0.95, t, zsEx('diogenes', '심드렁'), { look: id === 'd9' ? [0.6, -0.2] : [0, -0.6] });
  g += dgSoldier(axx + 200, 860, 0.82) + dgSoldier(axx + 340, 860, 0.78);
  g += gfActor(dgAlexander, { x: axx, y: 860, s: 1.0, t, seed: 7, ex: dgFix(id === 'd9' && aside > 0.2 ? '놀람' : 'c기본'), look: [-0.8, 0.3], pose: walkIn < 1 ? gfWalk(ax).pose : (id === 'd8' ? DG_OPEN : '서기') }, walkIn < 1 ? gfWalk(ax) : {});
  if (id === 'd9') g += dgBubble(t, dgAt('d9', '햇빛', 0) - 0.05, 1110, 650, '비켜 주시오', 'full', { size: 46, side: -1, fillD: 0.5 });
  if (shade > 0.05) g += `<rect x="-600" y="-600" width="3120" height="2280" fill="#3A2C3E" opacity="${f1(0.18 * shade * 100) / 100}"/>`;
  if (id === 'd9' && aside > 0.3) g += gfStarBurst(t, l9.t1 + 0.1, 1300, 700, { n: 9 }) + gfRays(t, 1640, 170, 520, '#FFF3C4', 14, 0.3 * aside);
  if (id === 'd8') g += gfEmote(t, dgAt('d8', '원하는', 0.4), z2Above(axx, 860, 1.0)[0] + 60, z2Above(axx, 860, 1.0)[1] + 60, 'q', { hold: 1.6 });
  const cam = id === 'd8' ? dgCam(u / 5, [1160, 680, 1.3], [1300, 620, 1.05]) : dgCam((t - l9.t0) / 3, [1320, 660, 1.3], [1340, 620, 1.12]);
  return { g, cam };
};
DG.dgdog = (t, lt, a) => {
  let g = dgGreece(t, { colX: 300 });
  const tDog = dgW(a, '개', 0.25), tMad = dgW(a, '미쳐', 0.6);
  [[360, 900, 0.85], [560, 920, 0.9], [1420, 910, 0.86]].forEach(([x, y, s], i) => { g += dgGrey(x, y, s) + gfEmote(t, a._t0 + 0.2 + i * 0.25, x + 10, y - 330 * s, 'dots', { hold: 3.4, s: 0.8 }); });
  const yawn = lt > tMad + 0.6;
  g += gfActor(zsDiogenes, { x: 960, y: 920, s: 1.0, t, seed: 4, ex: zsEx('diogenes', yawn ? '하품' : '심드렁'), pose: yawn ? '만세' : ZS_POSE.hold, holdR: yawn ? null : ZS_PROP.lantern(t) }, yawn ? { sy: 1 + 0.04 * Math.sin(Math.min((lt - tMad - 0.6) * 3, 1) * Math.PI) } : {});
  g += gfActor(o => z2Person(Object.assign({}, ZS_CUTE, { outfit: 'coat', robe: true, coat: '#BFD6EA', sash: '#6E8FB0', hemY: 510, sleeveW: 22, pants: '#BFD6EA', shoe: '#6B5A44', scarfOn: false, bag: false, hairStyle: 'short', hair: '#8A8A90', beard: '#8A8A90' }, o)),
    { x: 1640, y: 920, s: 0.95, t, seed: 8, ex: dgFix('c꾹'), look: [-0.8, 0], tilt: Math.sin(t * 5) * 6 * dgEz(lt, tMad, tMad + 0.3) });
  g += gfChipAt(t, a._t0 - 0.15 + tDog, 760, 470, '개', { size: 40, bg: '#FFE27A' }) + gfChipAt(t, a._t0 - 0.15 + tMad, 1500, 470, '미쳐 버린 소크라테스', { size: 32, bg: '#E7F0FA' });
  g += gfChipAt(t, a._t0 + 0.3, 1640, 960, '플라톤', { size: 26, bg: '#fff' });
  return { g, cam: dgCam(lt / 5, [1000, 600, 1.05], [1060, 580, 1.12]) };
};

/* ---------- 오늘의 주제 ---------- */
DG.dgtitle = (t, lt, a) => {
  let g = dgGreece(t);
  const pk = gfIn(lt, 0.05, 2.8, 0.5); g += `<g transform="translate(960 470) scale(${f1(pk * 1000) / 1000}) rotate(-2)">${gfPanel(1420, 560, { r: 46, sw: 9, bg: '#FFFDF6' })}</g>`;
  g += gfBounceText(lt, 0.3, 960, 330, '만약에,', { size: 76, fill: DGC.lamp, stroke: '#fff', sw: 14, wave: 3 }) +
    gfBounceText(lt, dgW(a, '디오게네스', 0.2) - 0.1, 960, 470, '디오게네스처럼 사흘 동안', { size: 90, fill: GFC.navy, stroke: '#fff', sw: 16, wave: 3 }) +
    gfBounceText(lt, dgW(a, '솔직', 0.6) - 0.1, 960, 610, '솔직하게 산다면?', { size: 98, fill: GFC.navy, stroke: '#fff', sw: 16, wave: 3 });
  const dk = gfIn(lt, 1.0, 3, 0.4);
  g += `<g transform="translate(1560 930) scale(${f1(dk * 1000) / 1000})">${zsDiogenes({ x: 0, y: 0, s: 0.62, t, seed: 4, ex: zsEx('diogenes', '메롱'), pose: ZS_POSE.hold, holdR: ZS_PROP.lantern(t) })}</g>`;
  g += `<g transform="translate(360 930) scale(${f1(dk * 1000) / 1000})">${zero2({ x: 0, y: 0, s: 0.62, t, seed: 3, ex: dgFix('dg멍웃음') })}</g>` + dgBubble(t, a._t0 + 1.2, 360 + 20, 930 - 330, '하하', 'hollow', { size: 34 });
  return { g, cam: dgCam(lt / 4, [960, 520, 1.0], [960, 520, 1.05]), hud: false };
};
function dgCal(x, y, k, label, on) { return `<g transform="translate(${x} ${y}) scale(${f1(k * 1000) / 1000})"><rect x="-90" y="-100" width="180" height="200" rx="22" fill="#fff" stroke="${INK}" stroke-width="7"/><rect x="-90" y="-100" width="180" height="54" rx="22" fill="${on ? DGC.lamp : '#E46B5D'}" stroke="${INK}" stroke-width="7"/>` +
  gfT(0, -60, label, 34, '#fff') + `<g transform="translate(0 30)">${dgBubbleIcon()}</g></g>`; }
const dgBubbleIcon = () => `<path d="M-46 -30 h92 a20 20 0 0 1 20 20 v34 a20 20 0 0 1 -20 20 h-50 l-26 22 v-22 h-16 a20 20 0 0 1 -20 -20 v-34 a20 20 0 0 1 20 -20 Z" fill="${DGC.fill}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
DG.dgstudy = (t, lt, a) => {
  let g = `<rect x="-600" y="-600" width="3120" height="2280" fill="#F4EEE2"/><rect x="-600" y="-600" width="3120" height="2280" fill="url(#gfDots)" opacity=".6"/>`;
  const tS = dgW(a, '사흘', 0.6);
  ['월', '화', '수'].forEach((d, i) => { const k = gfIn(lt, tS - 0.1 + i * 0.18, 3.2, 0.4); if (k > 0) g += dgCal(640 + i * 320, 560, k, d, true); });
  g += gfChipAt(t, a._t0 + 0.1, 960, 250, '2018 · 미국 · 두 연구자', { size: 40, bg: '#fff', icon: 'flask' });
  if (lt > tS + 0.8) g += gfChipAt(t, a._t0 - 0.15 + tS + 0.8, 960, 800, '모든 대화에서 솔직하게', { size: 40, bg: DGC.fill });
  return { g, cam: dgCam(lt / 5, [960, 540, 1.0], [960, 540, 1.04]), hud: false };
};
const DG_CARDS = [['솔직하게', DGC.fill], ['친절하게', '#F5B5C3'], ['말조심', '#BFD8F0']];
DG.dgchoice = (t, lt, a) => {
  const id = a._id, l13 = dgLine('t13'), u = t - (l13.t0 - 0.15);
  let g = `<rect x="-600" y="-600" width="3120" height="2280" fill="#F4EEE2"/><rect x="-600" y="-600" width="3120" height="2280" fill="url(#gfDots)" opacity=".6"/>`;
  const wC = dgAt('t13', '솔직', 0.15) - (l13.t0 - 0.15), wPick = dgAt('t13', '고르게', 0.45) - (l13.t0 - 0.15), wFive = dgAt('t13', '다섯', 0.6) - (l13.t0 - 0.15);
  DG_CARDS.forEach(([lb, col], i) => { const k = gfIn(u, wC + i * 0.35, 3, 0.42); if (k <= 0) return; const x = 520 + i * 440;
    g += `<g transform="translate(${x} 330) scale(${f1(k * 1000) / 1000})">${gfPanel(340, 150, { r: 30, sw: 7, bg: col })}${gfT(0, 16, lb, 50, GFC.navy)}</g>`; });
  // 다섯 사람: 둘 → 친절, 둘 → 말조심, 하나 → 솔직
  const dest = [1, 2, 1, 2, 0], order = [0, 1, 2, 3, 4];
  order.forEach(i => { const x0 = 560 + i * 200, d = dest[i], x1 = 520 + d * 440 + (i % 2 ? 50 : -50) * (d ? 1 : 0), go = gfK(wPick + i * 0.28, wPick + i * 0.28 + 0.5, u), hop = Math.sin(go * Math.PI) * 120;
    const x = lerp(x0, x1, easeInOut(go)), y = lerp(900, 640, easeInOut(go)) - hop;
    g += dgGrey(x, y, 0.62, { col: d === 0 && go >= 1 ? '#FFD45E' : '#B9C2CE' }); });
  if (u > wFive) g += gfChipAt(t, l13.t0 - 0.15 + wFive, 520, 200, '다섯에 한 명꼴', { size: 34, bg: '#fff' });
  if (id === 't14') { const l14 = dgLine('t14'), k = gfIn(t, l14.t0 - 0.35, 3, 0.45);
    g += `<rect x="-600" y="-600" width="3120" height="2280" fill="#F4EEE2" opacity="${f1(0.55 * k * 100) / 100}"/>`;
    g += gfActor(zero2, { x: lerp(2200, 1500, easeOut(k)), y: 1010, s: 1.25, t, seed: 3, ex: dgTalk('놀람', t, dgSpeaking(t, 't14')), look: [-0.6, 0], pose: '허우적' });
    g += gfEmote(t, l14.t0 + 0.3, 1500 + 40, 1010 - 505 * 1.25 + 40, 'sweat', { hold: 2.6 }); }
  return { g, cam: id === 't14' ? [1260, 620, 1.15] : dgCam(u / 6, [960, 540, 1.0], [960, 560, 1.03]) };
};
DG.dgday = (t, lt, a) => ({ g: gfStage(t, lt, { day: a.day + '일 차', title: ['', '가장 아름다운 것은, 말의 자유'][a.day] || '', n: a.day, total: 3, bg: '#F2B86A', bg2: '#F6C985', size: 74 }), cam: [960, 540, 1], hud: false });
DG.dgfree = (t, lt, a) => {
  let g = dgGreece(t);
  g += dgJar(700, 900, 1.0);
  const tQ = 0.3, tA = dgW(a, '자유', 0.75) - 0.5;
  g += dgGrey(1420, 910, 0.9) + gfEmote(t, a._t0 + tQ, 1430, 910 - 300, 'q', { hold: 1.8 });
  g += gfActor(zsDiogenes, { x: 1000, y: 910, s: 1.05, t, seed: 4, ex: zsEx('diogenes', lt > tA ? '메롱' : '심드렁'), pose: ZS_POSE.hold, holdR: ZS_PROP.lantern(t), look: [0.7, 0] });
  const ab = z2Above(1000, 910, 1.05 * 0.97);
  g += dgBubble(t, a._t0 - 0.15 + tA - 0.05, ab[0] + 30, ab[1] - 10, '말의 자유', 'full', { size: 54, side: 1, fillD: 0.7 });
  if (lt > tA + 0.6) g += gfStarBurst(t, a._t0 - 0.15 + tA + 0.6, ab[0] + 200, ab[1] - 90, { n: 8 });
  return { g, cam: dgCam(lt / 5, [1050, 600, 1.1], [1080, 560, 1.22]) };
};

/* ---------- 1일 차: 회사 앞 골목(국밥 · 칼국수) ---------- */
function dgAlley(t) {
  let h = `<rect x="-600" y="-600" width="3120" height="2280" fill="#DCE8F2"/>` + gfClouds(t, 120, 3, 9, 8, 0.8);
  const shop = (x, w, name, col, awn) => `<g transform="translate(${x} 0)"><rect x="0" y="230" width="${w}" height="640" fill="${col}" stroke="${INK}" stroke-width="8"/>` +
    `<rect x="40" y="270" width="${w - 80}" height="110" rx="16" fill="#FFFDF6" stroke="${INK}" stroke-width="7"/>` + gfT(w / 2, 348, name, 66, GFC.navy) +
    `<path d="M0 400 H${w} L${w - 20} 470 H20 Z" fill="${awn}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
    `<rect x="${w / 2 - 110}" y="560" width="220" height="310" rx="10" fill="#8FB5D6" stroke="${INK}" stroke-width="7"/><rect x="60" y="520" width="140" height="140" rx="10" fill="#CFE3F2" stroke="${INK}" stroke-width="6"/><rect x="${w - 200}" y="520" width="140" height="140" rx="10" fill="#CFE3F2" stroke="${INK}" stroke-width="6"/></g>`;
  h += shop(-120, 760, '국밥', '#E9D7BE', '#C9584A') + shop(1280, 760, '칼국수', '#E5E2D2', '#5D9C6B');
  h += `<rect x="640" y="160" width="640" height="710" fill="#C3CEDB" stroke="${INK}" stroke-width="8"/>`;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) h += `<rect x="${690 + c * 190}" y="${200 + r * 150}" width="130" height="100" rx="8" fill="#E8F0F8" stroke="${INK}" stroke-width="5"/>`;
  h += `<rect x="-600" y="870" width="3120" height="800" fill="#B8BDC6"/><path d="M-600 870 H2520" stroke="${INK}" stroke-width="7"/>`;
  return h;
}
const DG_LP = { tae: [420, 960, 0.95], seo: [660, 965, 0.95], boss: [900, 975, 1.0], zero: [1180, 975, 1.0] };
DG.dglunch = (t, lt, a) => {
  const id = a._id, P = DG_LP;
  let g = dgAlley(t);
  const l17 = dgLine('a17'), l23 = dgLine('a23'), walkIn = (1 - gfK(l17.t0 - 0.2, l17.t0 + 1.2, t)) * -300, walkOut = id === 'a23' ? Math.max(0, t - dgAt('a23', '가요', 0.7)) * 280 : 0;
  const X = p => p[0] + walkIn + walkOut;
  const lookAtZ = id === 'a21' || id === 'a22' || id === 'a23', nod = id === 'a19' ? Math.abs(Math.sin((t - dgLine('a19').t0) * 7)) * 8 : 0;
  const sHop = id === 'a22' ? gfHop(t, dgLine('a22').t0 + 0.05, 30, 0.32) : { dy: 0 };
  g += gfActor(z2Taeho, { x: X(P.tae), y: P.tae[1], s: P.tae[2], t, seed: 9, ex: dgFix('c기본'), look: lookAtZ ? [0.9, 0] : [-0.6, 0], headDy: nod });
  g += gfActor(z2Seoyun, { x: X(P.seo), y: P.seo[1], s: P.seo[2], t, seed: 11, ex: dgSpeaking(t, 'a22') ? dgTalk('z빵긋', t, true) : dgFix(id === 'a22' ? 'z빵긋' : 'c기본'), look: lookAtZ ? [0.9, 0] : [-0.6, 0], headDy: nod }, { dy: sHop.dy });
  const bT = dgSpeaking(t, 'a18') || dgSpeaking(t, 'a23');
  g += gfActor(z2Boss, { x: X(P.boss), y: P.boss[1], s: P.boss[2], t, seed: 5, ex: bT ? dgTalk(id === 'a23' ? 'z빵긋' : 'c기본', t, true) : dgFix(id === 'a21' ? '놀람' : 'c기본'), look: lookAtZ ? [0.9, 0] : [-0.7, 0], turn: lookAtZ ? 0.4 : -0.3, headDy: nod,
    pose: id === 'a18' ? zsPose({ armL: '148,285 96,300 52,290', hL: [44, 288], armR: '252,285 278,345 284,398', hR: [286, 406] }) : id === 'a23' ? ZS_SHRUG : '서기' });
  const zT = dgSpeaking(t, 'a20'), zOpen = id === 'a19' && t > dgLine('a19').t0 + 0.45;
  g += gfActor(zero2, { x: X(P.zero), y: P.zero[1], s: P.zero[2], t, seed: 3, ex: zT ? dgTalk('c멋쩍', t, true) : dgFix(zOpen ? '놀람' : id === 'a22' || id === 'a23' ? 'z빵긋' : 'c기본'), look: id === 'a20' ? [0.8, 0] : [-0.6, 0], turn: id === 'a20' ? 0.35 : 0,
    pose: id === 'a20' ? zsPose({ armL: '148,285 122,345 116,398', hL: [114, 406], armR: '252,285 300,300 344,290', hR: [352, 288] }) : '서기' });
  const za = z2Above(X(P.zero), P.zero[1], P.zero[2], 0, -36);
  if (id === 'a19') g += dgBubble(t, dgLine('a19').t0 + 0.5, za[0] - 10, za[1] + 40, '네', 'hollow', { size: 50, k: 0.75, side: -1 });
  if (id === 'a20' || id === 'a21' || id === 'a22') g += dgBubble(t, dgAt('a20', '칼국수', 0.7) - 0.1, za[0] + 20, za[1] - 10, '칼국수 어때요?', 'full', { size: 42, side: 1, fillD: 0.6 });
  if (id === 'a21') ['tae', 'seo', 'boss'].forEach((k, i) => { const ab = z2Above(X(P[k]), P[k][1], P[k][2], 0, -20); g += gfEmote(t, dgLine('a21').t0 + i * 0.12, ab[0], ab[1], 'dots', { hold: 0.9, s: 0.8 }); });
  if (id === 'a22') { const ab = z2Above(X(P.seo), P.seo[1], P.seo[2]); g += gfEmote(t, dgLine('a22').t0 + 0.1, ab[0], ab[1] + 20, 'spark', { hold: 1.4 }); }
  let over = id === 'a17' ? dgChip(t, a._t0 - 0.1, '월 12:30') : '';
  if (id === 'a18' || id === 'a19') g += gfChipAt(t, dgAt('a18', '국밥', 0.6) - 0.05, 330, 520, '국밥 · 3주째', { size: 30, bg: '#E9E5DD' });
  const cam = id === 'a17' ? [960, 560, 1.0] : id === 'a18' ? [760, 560, 1.15] : id === 'a19' ? dgCam((t - dgLine('a19').t0) / 1.4, [900, 560, 1.12], [1120, 520, 1.3]) :
    id === 'a20' ? [1180, 500, 1.4] : id === 'a21' ? [900, 560, 1.1] : id === 'a22' ? [760, 540, 1.3] : dgCam(lt / 3, [900, 560, 1.1], [1100, 560, 1.0]);
  return { g, cam, over };
};

/* ---------- 24번: 연구 카드(상상 vs 해 봄, 2주 뒤) ---------- */
const dgFace = (x, y, s, happy) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="62" fill="#C9D0DA" stroke="${INK}" stroke-width="7"/>` +
  (happy ? `<path d="M-30 -6 q12 -14 24 0 M8 -6 q12 -14 24 0" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M-22 20 Q0 40 22 20" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`
    : `<circle cx="-20" cy="-8" r="7" fill="${INK}"/><circle cx="20" cy="-8" r="7" fill="${INK}"/><path d="M-20 30 Q0 16 20 30" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M-36 -34 l22 8 M36 -34 l-22 8" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`) + `</g>`;
DG.dgres1 = (t, lt, a) => {
  let g = `<rect x="-600" y="-600" width="3120" height="2280" fill="#F4EEE2"/><rect x="-600" y="-600" width="3120" height="2280" fill="url(#gfDots)" opacity=".6"/>`;
  const wImg = dgW(a, '상상', 0.25), wJoy = dgW(a, '즐거웠', 0.4), w2 = dgW(a, '2주', 0.65), wC = dgW(a, '동그라미', 0.9);
  const k1 = gfIn(lt, wImg - 0.2, 3, 0.42), k2 = gfIn(lt, wJoy - 0.1, 3, 0.42), k3 = gfIn(lt, w2 - 0.1, 3, 0.42);
  if (k1 > 0) g += `<g transform="translate(600 420) scale(${f1(k1 * 1000) / 1000})">${gfPanel(520, 360, { r: 34, sw: 8, bg: '#fff' })}${dgFace(0, -20, 1.1, false)}${gfT(0, 120, '상상한 사람', 40, GFC.navy)}</g>`;
  if (k2 > 0) g += `<g transform="translate(1320 420) scale(${f1(k2 * 1000) / 1000})">${gfPanel(520, 360, { r: 34, sw: 8, bg: '#FFF6D8' })}${dgFace(0, -20, 1.1, true)}${gfT(0, 120, '해 본 사람', 40, GFC.navy)}</g>` + gfStarBurst(t, a._t0 - 0.15 + wJoy + 0.1, 1320, 400, { n: 7 });
  if (k3 > 0) g += `<g transform="translate(960 800) scale(${f1(k3 * 1000) / 1000})">${gfPanel(700, 170, { r: 30, sw: 7, bg: '#fff' })}<g transform="translate(-240 0)">${gfChip('2주 뒤', { size: 32, bg: '#FFE27A' })}</g>` +
    `<g transform="translate(40 4) scale(1.6)"><path d="${gfHeartD}" fill="#F28C9C" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g><g transform="translate(200 4) scale(1.6)"><path d="${gfHeartD}" fill="#F28C9C" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>${gfT(120, 12, '=', 50, GFC.navy)}</g>`;
  return { g, cam: dgCam(lt / 8, [960, 560, 1.0], [960, 560, 1.03]) };
};
/* ---------- 25번: 칼국수를 먹는 제로 ---------- */
DG.dgnoodle = (t, lt, a) => {
  let g = gfRoom({ wall: '#F4E4CC', wall2: '#E2C9A2', floor: '#C7A982', dots: false }) + `<rect x="180" y="200" width="300" height="150" rx="10" fill="#FFF6E2" stroke="${INK}" stroke-width="6"/>` + gfT(330, 292, '칼국수', 52, GFC.navy);
  const slurp = Math.abs(Math.sin(t * 6));
  g += gfActor(zero2, { x: 960, y: 930, s: 1.05, t, seed: 3, ex: dgTalk(lt > dgW(a, '내일', 0.5) ? '걱정' : 'z빵긋', t, false), look: [0, 0.5], headDy: 10 + slurp * 4 });
  g += `<rect x="560" y="760" width="800" height="34" rx="12" fill="#B98C5E" stroke="${INK}" stroke-width="8"/><rect x="600" y="794" width="720" height="160" fill="#A57A4E" stroke="${INK}" stroke-width="8"/>`;
  g += `<g transform="translate(960 760)"><ellipse cx="0" cy="-30" rx="90" ry="20" fill="#F2E6C8" stroke="${INK}" stroke-width="5"/><path d="M-90 -30 Q-80 28 0 32 Q80 28 90 -30" fill="#fff" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M-14 -40 Q-20 -${f1(120 + slurp * 30)} -4 -${f1(200 + slurp * 20)} M8 -40 Q2 -${f1(120 + slurp * 30)} 16 -${f1(200 + slurp * 20)}" fill="none" stroke="#F4E2AE" stroke-width="9" stroke-linecap="round"/></g>`;
  const ab = z2Above(960, 930, 1.05);
  g += gfChipAt(t, a._t0 - 0.15 + dgW(a, '내일', 0.5), ab[0] + 250, ab[1] + 20, '화 · 태호 발표 자료', { size: 30, bg: '#E7F0FA', icon: 'calendar' });
  return { g, cam: dgCam(lt / 4, [960, 560, 1.15], [960, 520, 1.3]) };
};
