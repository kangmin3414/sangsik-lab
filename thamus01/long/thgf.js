/* 플라톤 편(글자와 기억 · 타무스 왕의 경고) — 대본 thamus01/대본_v1.md, 화면 thamus01/화면연출_v1.md. 새 이름은 모두 th 접두사.
   게임 감각 층(zw/gf.js) + 몰입 층과 기본 연출(zw/gfx.js). 불교 편의 도우미(mlZ · mlTag · mlX · mlS · mlOp · mlAtP · mlPose · mlSil)를 그대로 쓴다(anim_th.html이 mlgf*.js를 먼저 읽는다).
   이 파일: 공통 도우미 · 저장이 · [머릿속] 표시 · 수리점 훅(1~7번) · 제목 카드. 옛이야기(8~21번)는 thgf2.js. */
window.GFR = { boil: false, vig: false, flash: false, study: false, sub: t => thSub(t), over: t => thOver(t) };
['thshop', 'thtitle', 'thegypt'].forEach(k => CAMS[k] = 'fixed');
GF.names = Object.assign({}, GF.names, { Z: ['제로', '#FF9A55'], J: ['저장이', '#3B9BE8'], K: ['타무스 왕', '#B8862B'], U: ['테우트', '#2FA58A'], B: ['팀장', '#6B7388'], O: ['엄마', '#B58BE0'] });

/* ---------- 공통 ---------- */
const thL = id => TL.lines.find(l => l.id === id);
// 줄 id의 낱말 key(여럿이면 앞에서부터 찾는다: 음성 인식이 '잊음'을 '이쯤'으로 적는 식이라)가 시작되는 절대 시각. 못 찾으면 줄 길이의 fb 비율 자리.
const thAt = (id, key, fb = 0.5, n = 0) => { const l = thL(id); if (!l) return 1e9; const ks = (Array.isArray(key) ? key : key ? [key] : []).map(k => k.replace(/\s/g, ''));
  for (const k of ks) { const m = (l.words || []).filter(x => x.w.replace(/\s/g, '').includes(k)); if (m[n]) return l.t0 + m[n].t + 0.05; } return l.t0 + fb * (l.t1 - l.t0); };
const thW = (id, n, fb = 0.5) => { const l = thL(id); if (!l) return 1e9; const w = (l.words || [])[n]; return w ? l.t0 + w.t + 0.05 : l.t0 + fb * (l.t1 - l.t0); };
const thT0 = id => { const l = thL(id); return l ? l.t0 : 1e9; }, thT1 = id => { const l = thL(id); return l ? l.t1 : 1e9; };
const thCur = t => { let c = null; for (const l of TL.lines) if (t >= l.t0 - 0.15) c = l; return c || TL.lines[0]; };
const thN = v => f1(v * 1000) / 1000;
const thS = (t, t0, d = 0.8) => easeInOut(gfK(t0, t0 + d, t));

const TH_DEFS = `<defs>
<linearGradient id="thSWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EEF5F6"/><stop offset="1" stop-color="#DCE9EC"/></linearGradient>
<linearGradient id="thDoor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE6FF"/><stop offset="1" stop-color="#FFF6DA"/></linearGradient>
<linearGradient id="thWood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EFDDB9"/><stop offset="1" stop-color="#DFC89E"/></linearGradient>
<linearGradient id="thPhOn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E6FB8"/><stop offset="1" stop-color="#1B2E66"/></linearGradient>
<clipPath id="thPhC"><rect x="-176" y="-366" width="352" height="732" rx="34"/></clipPath>
</defs>`;

/* ---------- 저장이(속 캐릭터): 하늘색 둥근 짐꾼 ----------
   몸 아래 가운데가 (x, y)(떠 있다). s = 1이면 키 약 150.
   o = { t, look: [x, y], ex: 'on'(기본) | 'proud' | 'shy' | 'shock' | 'sad', talk: 0~1(입 벌림), arm: 'down'(기본) | 'up' | 'thumb' | 'aim' | 'strap' | 'none', aim: [dx, dy](가리키는 쪽),
         load: 0~1(등짐: 쪽지 뭉치), icon: 배의 저장 표시 크기(기본 1), sx, sy, rot, still, noMark } */
function thJ(x, y, s, o = {}) {
  const t = o.t || 0, lk = o.look || [0, 0], ex = o.ex || 'on', bl = naturalBlink(t, 17), bob = o.still ? 0 : Math.sin(t * 2.7 + 1) * 4, C = '#5BB8F5', C2 = '#3B9BE8', n = v => f1(v);
  if (!o.noMark) gfxMark('저장이', x, y - 70 * s, 80 * s);
  const sw = o.still ? 0 : Math.sin(t * 5) * 4, A = o.arm || 'down';
  const arm = (sd, ang, len = 34, thumb) => { const r = (sd > 0 ? ang : 180 - ang) * Math.PI / 180, x0 = sd * 52, y0 = -60, x1 = x0 + Math.cos(r) * len, y1 = y0 + Math.sin(r) * len;
    return `<path d="M${x0} ${y0} L${n(x1)} ${n(y1)}" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><circle cx="${n(x1)}" cy="${n(y1)}" r="11" fill="#fff" stroke="${INK}" stroke-width="6"/>` +
      (thumb ? `<circle cx="${n(x1 + 5)}" cy="${n(y1 - 17)}" r="16" fill="#34C98E" stroke="${INK}" stroke-width="5"/><path d="M${n(x1 - 3)} ${n(y1 - 17)} l6 6 l10 -12" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>` : ''); };      // thumb: 손에 든 초록 확인 표시(✓). 처음에는 엄지를 세웠는데, 작게 보면 가운뎃손가락처럼 읽혔다(독립 검토 2026-11-29)
  let arms = '';
  if (A === 'up') arms = arm(-1, -58 + sw) + arm(1, -58 - sw);
  else if (A === 'thumb') arms = arm(-1, 62) + arm(1, -38, 38, true);
  else if (A === 'aim') { const a = o.aim || [-1, 0.4], ang = Math.atan2(a[1], Math.abs(a[0])) * 180 / Math.PI, sd = a[0] < 0 ? -1 : 1; arms = arm(-sd, 62) + arm(sd, ang, 46); }
  else if (A === 'strap') arms = arm(-1, 150, 24) + arm(1, 150, 24);
  else if (A !== 'none') arms = arm(-1, 62 + sw * 0.5) + arm(1, 62 - sw * 0.5);
  let h = `<g transform="translate(${n(x)} ${n(y + bob + (o.dy || 0))}) rotate(${n(o.rot || 0)}) scale(${thN(s * (o.sx || 1))} ${thN(s * (o.sy || 1))})">`;
  h += `<path d="M-64 -166 L-46 -84 L46 -84 L64 -166 Z" fill="#D9A866" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-36 -160 L-30 -124 M-12 -160 L-10 -124 M12 -160 L10 -124 M36 -160 L30 -124" stroke="#B9834A" stroke-width="4" stroke-linecap="round"/><rect x="-70" y="-176" width="140" height="18" rx="9" fill="#E9BE7E" stroke="${INK}" stroke-width="6"/>`;      // 등에 멘 바구니: 머리 위로 조금 올라온다
  // 등짐(몸 뒤): 쪽지 뭉치
  const ld = clamp(o.load || 0, 0, 1);
  if (ld > 0.02) { const nn = Math.max(1, Math.round(ld * 7)); for (let i = 0; i < nn; i++) h += `<g transform="translate(${n(-4 + (i % 2) * 9)} ${n(-186 - i * 13)}) rotate(${n(((i * 7) % 5 - 2) * 4)})"><rect x="-34" y="-9" width="68" height="18" rx="5" fill="${i % 3 === 1 ? '#E3F2FF' : '#CFE9FF'}" stroke="${INK}" stroke-width="5"/><path d="M-22 0 H16" stroke="#6FA8DC" stroke-width="3.5" stroke-linecap="round"/></g>`; }
  h += arms;
  h += `<circle cx="0" cy="-70" r="62" fill="${C}" stroke="${INK}" stroke-width="8"/><path d="M-57 -46 A62 62 0 0 0 57 -46 Q0 -18 -57 -46 Z" fill="${C2}" opacity=".6"/><ellipse cx="-28" cy="-112" rx="16" ry="8" fill="#fff" opacity=".5" transform="rotate(-24 -28 -112)"/>`;
  // 눈
  const ey = -86, dx = lk[0] * 5, dy = lk[1] * 4;
  if (ex === 'proud') h += `<path d="M-34 ${ey + 3} Q-22 ${ey - 10} -10 ${ey + 3} M10 ${ey + 3} Q22 ${ey - 10} 34 ${ey + 3}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  else { const r = ex === 'shock' ? 16 : 14, pr = ex === 'shock' ? 4.2 : 7.5, sc = f1((1 - 0.9 * bl) * 100) / 100;
    h += `<g transform="translate(0 ${ey}) scale(1 ${sc}) translate(0 ${-ey})"><circle cx="-22" cy="${ey}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="22" cy="${ey}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="${n(-22 + dx)}" cy="${n(ey + dy)}" r="${pr}" fill="${INK}"/><circle cx="${n(22 + dx)}" cy="${n(ey + dy)}" r="${pr}" fill="${INK}"/>` +
      (ex === 'shock' ? '' : `<circle cx="${n(-19 + dx)}" cy="${n(ey - 3 + dy)}" r="2.5" fill="#fff"/><circle cx="${n(25 + dx)}" cy="${n(ey - 3 + dy)}" r="2.5" fill="#fff"/>`) + `</g>`; }
  if (ex === 'shy' || ex === 'sad') h += `<path d="M-38 ${ey - 18} L-12 ${ey - 25} M38 ${ey - 18} L12 ${ey - 25}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  if (ex === 'shy') h += `<path d="M48 -122 q8 12 0 20 q-8 -8 0 -20 Z" fill="#DDF3FF" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  h += `<ellipse cx="-36" cy="-68" rx="8" ry="4.5" fill="#FF9BB0" opacity=".75"/><ellipse cx="36" cy="-68" rx="8" ry="4.5" fill="#FF9BB0" opacity=".75"/>`;
  // 입
  const tk = clamp(o.talk || 0, 0, 1);
  if (tk > 0.08 || ex === 'shock') h += `<ellipse cx="0" cy="-64" rx="${n(8 + 2 * tk)}" ry="${n(ex === 'shock' ? 10 : 3 + 9 * tk)}" fill="#1E2A4A" stroke="${INK}" stroke-width="4"/>`;
  else if (ex === 'shy' || ex === 'sad') h += `<path d="M-9 -62 q4.5 -5 9 0 q4.5 5 9 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  else h += `<path d="M-9 -67 Q0 -58 9 -67" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  // 배의 저장 표시(아래 화살표 + 받침)
  const ik = o.icon == null ? 1 : o.icon;
  h += `<g transform="translate(0 -36) scale(${thN(ik)})"><path d="M0 -12 V4 M-7 -3 L0 4 L7 -3" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-12 6 V11 H12 V6" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  return h + `</g>`;
}
// 쪽지(가운데가 원점, 48×60): 떼어지는 기억 = 귀띔. o.text면 글자, o.icon이면 아이콘, o.gold면 금빛
const thNote = (o = {}) => `<rect x="-24" y="-30" width="48" height="60" rx="8" fill="${o.gold ? '#FFE08A' : (o.bg || '#CFE9FF')}" stroke="${INK}" stroke-width="5"/>` +
  (o.text ? gfT(0, 9, o.text, 24, '#2B5C8F') : o.icon ? `<g transform="scale(.6)">${gfIcon(o.icon)}</g>` : `<path d="M-13 -14 H13 M-13 -2 H13 M-13 10 H5" stroke="${o.gold ? '#B8862B' : '#6FA8DC'}" stroke-width="4.5" stroke-linecap="round"/>`);
// 호를 그리며 날아가는 것: t0에 떠나 d초 뒤에 닿는다 → { x, y, k(0~1), rot } 또는 null
const thFly = (t, t0, d, from, to, arc = 120) => { if (t < t0 || t > t0 + d) return null; const k = (t - t0) / d, e = easeInOut(k); return { x: lerp(from[0], to[0], e), y: lerp(from[1], to[1], e) - Math.sin(Math.PI * k) * arc, k, rot: -200 * (1 - k) }; };

/* ---------- [머릿속] 표시(화면 좌표): 한 편을 꿰는 표시 ----------
   칸 다섯. 왼쪽부터 쪽지(떼어지는 것)가 차고, 맨 오른쪽 칸에는 처음부터 희미하게 새겨진 무늬가 있다(나중에 금빛으로 켜진다: 엄마 번호).
   o = { t0(나타나는 시각), n(쪽지가 찬 칸 수 0~5), gold(0~1 맨 오른쪽 칸의 금빛), sprout(0~1 가운데 칸의 싹), shake(흔들리는 시각), x, y, s,
         label('저장' | '귀띔'), count(숫자), cnt0(숫자가 나타나는 시각), lock(자물쇠가 걸리는 시각), noFaint } */
/* 이름표(끈 + 구멍 + 글자). mlTag는 글자가 30pt쯤이면 구멍이 글자 윗부분에 걸려서, 구멍 자리를 따로 둔 판을 쓴다. */
function thTag(text, o = {}) { const fs = o.fs || 34, w = gfTextW(text, fs) + fs * 1.5, h = fs * 1.7 + 14, sw = (o.sway || 0), L = o.len || 46;
  return `<g transform="rotate(${f1(sw)})"><path d="M0 0 V${L}" stroke="${INK}" stroke-width="5"/><g transform="translate(0 ${L + h / 2 - 4})">` +
    `<rect x="${f1(-w / 2)}" y="${f1(-h / 2 + 6)}" width="${f1(w)}" height="${f1(h)}" rx="14" fill="#1E2A4A" opacity=".2"/><rect x="${f1(-w / 2)}" y="${f1(-h / 2)}" width="${f1(w)}" height="${f1(h)}" rx="14" fill="${o.bg || '#FFF6D8'}" stroke="${INK}" stroke-width="6"/><circle cx="0" cy="${f1(-h / 2 + 11)}" r="5" fill="#fff" stroke="${INK}" stroke-width="4"/>` + gfT(0, fs * 0.42 + 8, text, fs, o.col || GFC.navy) + `</g></g>`; }
// 시대 칩 둘(화면 왼쪽 위): '2,400년 전'은 7번의 그 낱말에서, 책 이름은 '플라톤의'에서 뜬다. 7번 끝과 8번 첫머리가 같은 시각으로 불러 이어지게 한다
const thEraT = () => [thAt('h7', ['2400', '이천', '년'], 0.56) + 0.1, thAt('h7', '플라톤', 0.78)];
const thEraChips = t => { const [tA, tB] = thEraT(); return gfChipAt(t, tA, 238, 96, '2,400년 전', { size: 34, icon: 'clock' }) + gfChipAt(t, tB, 326, 180, '플라톤 『파이드로스』', { size: 34, icon: 'book' }); };
const TH_MIND = { X: 1672, Y: 134 };
const thMindSlot = (i, X = TH_MIND.X, Y = TH_MIND.Y, s = 1) => [X + (-132 + i * 66) * s, Y + 8 * s];
function thMind(t, o = {}) {
  const t0 = o.t0 || 0; if (t < t0) return '';
  const k = gfIn(t, t0, 3.2, 0.45) * (o.s || 1), X = o.x || TH_MIND.X, Y = o.y || TH_MIND.Y, j = o.shake != null ? gfShake(t, o.shake, 9, 0.4) : [0, 0], nn = o.n || 0;
  let h = `<g transform="translate(${f1(X + j[0])} ${f1(Y + j[1])}) scale(${thN(k)})">` + gfPanel(372, 118, { head: '머릿속', headBg: '#CFE9FF', headSize: 32 });
  for (let i = 0; i < 5; i++) { const sx = -132 + i * 66, full = i < Math.floor(nn + 1e-6), part = i === Math.floor(nn + 1e-6) ? nn - Math.floor(nn + 1e-6) : 0, g = i === 4 ? (o.gold || 0) : 0;
    h += `<g transform="translate(${sx} 8)"><rect x="-27" y="-33" width="54" height="66" rx="11" fill="${g > 0.02 ? gfMix('#F3EEDD', '#FFF1B8', g) : '#F3EEDD'}" stroke="${g > 0.5 ? '#C98A12' : '#B9B29C'}" stroke-width="4" stroke-dasharray="${full || g > 0.5 ? '0' : '7 6'}"/>`;
    if (i === 3 && o.gold2 > 0) h += [[-12, -16], [0, -16], [12, -16], [-15, 0], [-5, 0], [5, 0], [15, 0], [-15, 16], [-5, 16], [5, 16], [15, 16]].map(([px, py], k) => k < Math.floor(o.gold2 + 1e-6) ? `<circle cx="${px}" cy="${py}" r="4.2" fill="#E09A12"/>` : '').join('');      // 49번: 새로 외우는 번호가 한 점씩 새겨진다
    if (i === 4 && !o.noFaint) { const dots = [[-12, -16], [0, -16], [12, -16], [-15, 0], [-5, 0], [5, 0], [15, 0], [-15, 16], [-5, 16], [5, 16], [15, 16]];      // 열한 자리(3 · 4 · 4): 처음에는 장식처럼 희미하다
      h += dots.map(([px, py]) => `<circle cx="${px}" cy="${py}" r="${g > 0.02 ? 4.2 : 3.4}" fill="${g > 0.02 ? gfMix('#CDBE94', '#E09A12', g) : '#CDBE94'}" opacity="${f1((0.5 + 0.5 * g) * 100) / 100}"/>`).join(''); }
    if (full) h += `<g transform="scale(.94)">${thNote()}</g>`; else if (part > 0.02) h += `<g transform="scale(${thN(0.94 * part)})">${thNote()}</g>`;
    if (i === 2 && (o.sprout || 0) > 0.02) h += `<g transform="translate(0 30) scale(${thN(o.sprout)})"><path d="M0 0 Q-2 -22 6 -40" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M0 0 Q-2 -22 6 -40" fill="none" stroke="#7BC96A" stroke-width="4" stroke-linecap="round"/><path d="M4 -30 Q-18 -40 -20 -24 Q-8 -18 4 -30 Z M6 -40 Q24 -54 28 -36 Q16 -28 6 -40 Z" fill="#7BC96A" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>`;
    h += `</g>`; }
  if (o.cnt0 != null && t >= o.cnt0) { const kc = gfIn(t, o.cnt0, 3.4, 0.45), txt = (o.label || '저장') + ' ' + (o.count == null ? 2148 : o.count).toLocaleString('en-US'), CS = 36, w = gfTextW(txt, CS) + CS * 1.1 + 34, locked = o.lock != null && t >= o.lock && !(o.unlock != null && t >= o.unlock), kMem = o.mem != null ? thS(t, o.mem, 0.4) : 0;
    if (o.mem != null && t >= o.mem) h += `<g transform="translate(40 108) scale(${thN(gfIn(t, o.mem, 3.2, 0.45) * (o.memBeat != null ? gfBeat(t, o.memBeat, 0.22, 4, 9) : 1))})">` + gfChip('기억 ' + (o.memN || 1), { size: CS, bg: '#FFE98A', col: '#8A5A00' }) + `</g>`;      // 46번: 떼어지지 않는 것 하나
    h += `<g transform="translate(40 ${f1(108 + 78 * kMem)}) scale(${thN(kc * (o.cntBeat || 1))})">` + gfChip(txt, { size: CS, bg: locked ? '#E6EAF0' : '#EAF6FF', col: locked ? '#6B7388' : GFC.navy }) + `<g transform="translate(${f1(-w / 2 - 22)} 28) scale(.36)">${thJ(0, 0, 1, { t, noMark: true, still: true, ex: locked ? 'shy' : 'on' })}</g>` +
      (locked ? `<g transform="translate(${f1(w / 2 + 12)} -2) scale(${thN(1.25 * gfIn(t, o.lock, 3.6, 0.4))})"><path d="M-8 -6 V-13 Q-8 -24 0 -24 Q8 -24 8 -13 V-6" fill="none" stroke="${INK}" stroke-width="5"/><rect x="-13" y="-8" width="26" height="22" rx="6" fill="#9AA6B8" stroke="${INK}" stroke-width="5"/><circle cx="0" cy="3" r="3.2" fill="${INK}"/></g>` : '') + `</g>`; }
  return h + `</g>`;
}

/* ---------- 제로 시점: 수리 접수증(화면 좌표) ----------
   mode 'h1': 펜이 '010 -'까지 쓰고 멈춘다 / 'h2': 그 칸으로 다가간다 / 'h7': 빈칸 줄 하나만 남고 종이가 파피루스로 바뀐다(8번 첫 화면과 줄이 같은 자리: 660~1260, y 540).
   펜을 쥔 손만 보인다(기기 화면이 아니고, 누르는 손가락도 없다). */
const TH_FORM = { rows: [330, 450, 600, 760], bx0: 990, bx1: 1180, by: 624 };
function thFormPOV(t, mode) {
  const h1 = thL('h1'), h2 = thL('h2'), h7 = thL('h7'), F = TH_FORM, tStop = h1.t0 - 0.3, tW0 = 0.25;
  const tM = thAt('h7', ['2400', '이천', '년'], 0.56) - 0.25, kM = mode === 'h7' ? thS(t, tM, 1.5) : 0, kZ = mode === 'h7' ? easeInOut(gfK(h7.t0 - 0.1, h7.t1 + 0.9, t)) : 0;
  // 카메라(종이 좌표의 중심 · 확대)
  let cx = 960, cy = 560, z = 1 + 0.06 * gfK(0, h1.t1, t);
  if (mode === 'h2') { const k = gfK(thAt('h2', '연락받을', 0.4) - 0.15, h2.t1 + 0.5, t); cx = 1070 - 48 * k; cy = 606; z = 1.5 + 0.16 * k; }
  if (mode === 'h7') { cx = lerp(1040, 1085, kZ); cy = lerp(606, F.by, kZ); z = lerp(1.6, 600 / (F.bx1 - F.bx0), kZ); }
  const dr = [Math.sin(t * 0.45) * 4 / z, Math.sin(t * 0.36 + 1) * 3 / z];
  // 글씨(파란 잉크): '0' '1' '0' '-' 가 차례로
  const ch = [['0', 812], ['1', 850], ['0', 886], ['-', 936]], tw = i => tW0 + (tStop - 0.15 - tW0) * i / 4, ink = '#2B3F8C';
  let wr = ''; ch.forEach(([c, x], i) => { if (t >= tw(i) + 0.12) wr += `<text x="${x}" y="${F.by - 6}" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="56" fill="${ink}" transform="rotate(${[-4, 3, -2, 0][i]} ${x} ${F.by - 20})">${c}</text>`; });
  // 펜 끝
  let px = 812, py = F.by - 8; for (let i = 0; i < 4; i++) { const k = easeInOut(gfK(tw(i), tw(i) + 0.14, t)); px = lerp(px, ch[i][1] + 4, k); }
  const kS = easeInOut(gfK(tStop - 0.14, tStop, t)); px = lerp(px, F.bx0 + 6, kS);
  const stuck = t >= tStop, tr = stuck && mode !== 'h7' ? [Math.sin(t * 31) * 1.6, Math.sin(t * 27 + 1) * 1.3] : [Math.sin(t * 40) * (t < tStop ? 2.5 : 0), 0];
  const lift = mode === 'h7' ? easeInOut(gfK(h7.t0 - 0.05, h7.t0 + 0.7, t)) : 0, tipX = px + tr[0] + lift * 700, tipY = py + tr[1] - (t < tStop ? Math.abs(Math.sin(t * 18)) * 5 : 0) + lift * 560;
  const dot = stuck ? Math.min(9, 2 + 2.4 * (t - tStop)) : 0;
  const tTick = mode === 'h2' ? thAt('h2', '멈췄', 0.9) : 1e9;
  // 종이
  const kHL = mode === 'h2' ? thS(t, thAt('h2', '연락받을', 0.4) - 0.1, 0.4) : (mode === 'h7' ? 1 - kM : 0), fade = 1 - kM;
  const row = (y, label, val, big) => `<text x="470" y="${y + 14}" font-family="${FONT}" font-weight="800" font-size="${big ? 40 : 36}" fill="#5B6680">${label}</text><path d="M800 ${y + 26} H1450" stroke="#C9CFDB" stroke-width="4"/>` + (val ? `<text x="820" y="${y + 12}" font-family="${FONT}" font-weight="800" font-size="46" fill="${ink}" transform="rotate(-2 820 ${y})">${val}</text>` : '');
  let paper = `<rect x="352" y="48" width="1216" height="1150" rx="34" fill="#66758C" stroke="${INK}" stroke-width="12"/><rect x="820" y="18" width="280" height="86" rx="20" fill="#C9D2DE" stroke="${INK}" stroke-width="10"/><rect x="880" y="40" width="160" height="30" rx="10" fill="#8E9BB0" stroke="${INK}" stroke-width="6"/>`;
  paper += `<rect x="404" y="112" width="1112" height="1040" rx="10" fill="${gfMix('#FFFDF4', '#EAD6A4', kM)}" stroke="${INK}" stroke-width="7"/>`;
  if (kM > 0.01) { let fib = ''; for (let i = 0; i < 46; i++) fib += `<path d="M404 ${132 + i * 22.4} H1516" stroke="#CDB57C" stroke-width="${i % 3 ? 2 : 3.5}" opacity="${i % 2 ? 0.55 : 0.3}"/>`; for (let i = 0; i < 30; i++) fib += `<path d="M${424 + i * 37} 112 V1152" stroke="#D9C48E" stroke-width="2" opacity=".35"/>`; paper += mlOp(kM, fib); }
  let txt = `<text x="960" y="232" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="64" fill="${GFC.navy}">수리 접수증</text><path d="M470 262 H1450" stroke="${GFC.navy}" stroke-width="6" stroke-linecap="round"/>`;
  txt += row(F.rows[0], '이름', '제로') + row(F.rows[1], '증상', '화면이 자꾸 꺼짐') + `<text x="470" y="${F.rows[3] + 14}" font-family="${FONT}" font-weight="800" font-size="36" fill="#5B6680">찾는 시각</text><path d="M800 ${F.rows[3] + 26} H1450" stroke="#C9CFDB" stroke-width="4"/>`;
  // 빈칸 줄: 연락받을 다른 번호 [010 - ____ - ____]
  const hl = kHL > 0.01 ? `<rect x="446" y="${F.rows[2] - 52}" width="1028" height="112" rx="18" fill="#FFE98A" opacity="${f1(0.55 * kHL * (0.85 + 0.15 * Math.sin(t * 5)) * 100) / 100}"/>` : '';
  const lab = `<g transform="translate(470 ${F.rows[2] - 4}) scale(${thN(mode === 'h2' ? gfBeat(t, thAt('h2', '연락받을', 0.4), 0.08, 4, 8) : 1)})"><text x="0" y="0" font-family="${FONT}" font-weight="900" font-size="34" fill="${GFC.navy}">연락받을</text><text x="0" y="40" font-family="${FONT}" font-weight="900" font-size="34" fill="${GFC.navy}">다른 번호</text></g>`;
  const kOth = mode === 'h7' ? 1 - thS(t, h7.t0 + 0.25, 0.9) : 1;      // 7번: 빈칸 줄로 다가가는 동안 다른 칸의 글자는 먼저 스러진다(화면 끝에 글자가 반쯤 걸치지 않게)
  const blink = stuck && mode !== 'h7' ? 0.35 + 0.35 * Math.sin(t * 6) : 0;
  const seg1 = `<path d="M${F.bx0} ${F.by} H${F.bx1}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`, seg2 = `<path d="M${F.bx1 + 21} ${F.by - 24} h18" stroke="${ink}" stroke-width="6" stroke-linecap="round"/><path d="M1240 ${F.by} H1430" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  const cur = blink > 0.02 ? `<rect x="${F.bx0 - 6}" y="${F.by - 60}" width="${F.bx1 - F.bx0 + 12}" height="66" rx="10" fill="#6C8CFF" opacity="${f1(blink * 0.4 * 100) / 100}"/>` : '';
  const inkDot = dot > 0 && lift < 0.05 ? `<circle cx="${f1(F.bx0 + 6)}" cy="${F.by - 8}" r="${f1(dot)}" fill="${ink}"/>` : '';
  // 펜과 손(오른쪽 아래에서 들어온다)
  const pen = `<g transform="translate(${f1(tipX)} ${f1(tipY)}) rotate(140)"><path d="M0 0 L-9 -34 L9 -34 Z" fill="#DADFE8" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><rect x="-15" y="-330" width="30" height="298" rx="12" fill="#2F6FD0" stroke="${INK}" stroke-width="8"/><rect x="-15" y="-120" width="30" height="44" fill="#1E4E9C"/><path d="M-6 -310 V-150" stroke="#fff" stroke-width="5" opacity=".4" stroke-linecap="round"/></g>`;
  const hx = tipX + 150, hy = tipY + 178, hand = `<path d="M${f1(hx + 640)} ${f1(hy + 660)} L${f1(hx + 120)} ${f1(hy + 124)}" fill="none" stroke="${INK}" stroke-width="214" stroke-linecap="round"/><path d="M${f1(hx + 640)} ${f1(hy + 660)} L${f1(hx + 120)} ${f1(hy + 124)}" fill="none" stroke="#3D4F7A" stroke-width="190" stroke-linecap="round"/>` +
    `<path d="M${f1(hx + 150)} ${f1(hy + 40)} L${f1(hx + 36)} ${f1(hy + 150)}" stroke="${INK}" stroke-width="60" stroke-linecap="round"/><path d="M${f1(hx + 150)} ${f1(hy + 40)} L${f1(hx + 36)} ${f1(hy + 150)}" stroke="#fff" stroke-width="38" stroke-linecap="round"/>` +
    `<circle cx="${f1(hx + 78)}" cy="${f1(hy + 74)}" r="84" fill="#fff" stroke="${INK}" stroke-width="12"/><circle cx="${f1(hx)}" cy="${f1(hy)}" r="92" fill="#fff" stroke="${INK}" stroke-width="12"/><path d="M${f1(hx - 30)} ${f1(hy + 52)} Q${f1(hx + 16)} ${f1(hy + 70)} ${f1(hx + 58)} ${f1(hy + 36)}" fill="none" stroke="#C9D6E2" stroke-width="10" stroke-linecap="round"/>`;
  const thumb = `<rect x="${f1(hx - 122)}" y="${f1(hy - 66)}" width="112" height="56" rx="28" fill="#fff" stroke="${INK}" stroke-width="10" transform="rotate(24 ${f1(hx - 66)} ${f1(hy - 38)})"/>`;
  const world = `<rect x="-400" y="-300" width="2720" height="1700" fill="url(#thWood)"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M-400 ${-200 + i * 130} Q960 ${-240 + i * 130 + (i % 3) * 30} 2320 ${-190 + i * 130}" fill="none" stroke="#D2BA8C" stroke-width="5" opacity=".5"/>`).join('') +
    paper + mlOp(fade, mlOp(kOth, txt + lab) + hl + cur + wr + inkDot + seg2) + seg1 + (lift < 0.98 ? hand + pen + thumb : '') + (t >= tTick ? gfStarBurst(t, tTick, F.bx0 + 6, F.by - 10, { n: 5, r0: 14, r1: 70, size: 10 }) : '');
  let s = `<g transform="translate(960 540) scale(${thN(z)}) translate(${f1(-cx + dr[0])} ${f1(-cy + dr[1])})">${world}</g>`;
  // 빛: 형광등의 흰빛 → (7번) 한낮의 햇빛
  s += gfxGrade('cool', 0.28 * (1 - kM)) + gfxGrade('gold', 0.5 * kM) + gfxVignette(0.42);
  const hud = mode === 'h1' ? '' : mlOp(1 - kM, thMind(t, { t0: 0, cnt0: mode === 'h7' ? 0 : null, lock: 0 })) + (mode === 'h7' ? thEraChips(t) : '');
  return gfxScreen(gfDefs() + TH_DEFS + s + hud);
}

/* ---------- 제로 시점: 접수대 위의 폰(4번, 말 없음) ----------
   금 간 화면이 한 번 깜빡 → 알림 '엄마 · 밥은?' → 꺼진다. 그 뒤 '찾는 시각 15:10' 쪽지에 동그라미. */
function thPhonePOV(t) {
  const l = thL('h4'), u = t - l.t0, tOn = 0.3, tCard = 0.48, tGl = 1.45, tOff = 1.7, tSlip = 1.95, tCirc = 2.2;
  const on = u >= tOn && u < tOff, fl = u < tOn + 0.16 ? (Math.floor(u * 40) % 2 ? 1 : 0.35) : u > tGl ? (Math.floor(u * 34) % 3 ? 0.9 : 0.25) : 1, z = 1 + 0.05 * gfK(0, l.t1 - l.t0, u), kOff = thS(t, l.t0 + tOff, 0.5);
  let ph = `<rect x="-190" y="-380" width="380" height="760" rx="48" fill="#1B2030" stroke="${INK}" stroke-width="12"/><rect x="-176" y="-366" width="352" height="732" rx="34" fill="#0C0F1A"/>`;
  if (on) { const gx = u > tGl ? Math.sin(u * 90) * 14 : 0;
    let sc = `<rect x="-176" y="-366" width="352" height="732" fill="url(#thPhOn)"/>` + gfT(0, -196, '12:10', 92, '#fff', { wt: 800 });
    if (u >= tCard) { const k = gfIn(t, l.t0 + tCard, 3.6, 0.45); sc += `<g transform="translate(${f1(gx)} ${f1(-40 + (1 - Math.min(1, k)) * 30)}) scale(${thN(Math.min(1.05, k))})"><rect x="-158" y="-62" width="316" height="124" rx="26" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="-110" cy="0" r="30" fill="#3DDBB4" stroke="${INK}" stroke-width="5"/><path d="M-124 -8 h28 v16 h-14 l-8 8 v-8 h-6 Z" fill="#fff"/>` + gfT(-66, -8, '엄마', 34, GFC.navy, { anchor: 'start' }) + gfT(-66, 36, '밥은?', 38, '#3A4466', { anchor: 'start', wt: 800 }) + `</g>`; }
    if (u > tGl) sc += [0, 1, 2, 3].map(i => `<rect x="-176" y="${f1(-366 + ((u * 900 + i * 190) % 732))}" width="352" height="${10 + i * 6}" fill="#fff" opacity=".35"/>`).join('');
    ph += `<g clip-path="url(#thPhC)" opacity="${fl}">${sc}</g>`; }
  else if (u >= tOff && u < tOff + 0.25) ph += `<g clip-path="url(#thPhC)"><rect x="-176" y="${f1(-4 * (1 - gfK(tOff, tOff + 0.25, u)))}" width="352" height="${f1(8 * (1 - gfK(tOff, tOff + 0.25, u)))}" fill="#fff" opacity=".8"/></g>`;
  // 금(오른쪽 위에서 퍼진다) + 유리에 비친 형광등
  ph += `<g clip-path="url(#thPhC)"><path d="M150 -366 L96 -250 L176 -170 M96 -250 L10 -214 L-40 -110 M10 -214 L44 -120 L130 -60 M96 -250 L60 -330" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round" opacity=".75"/><path d="M-176 -100 L-40 -366 L60 -366 L-176 110 Z" fill="#fff" opacity="${on ? 0.06 : 0.1}"/></g>`;
  let s = `<rect x="-400" y="-300" width="2720" height="1700" fill="url(#thWood)"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M-400 ${-200 + i * 130} Q960 ${-240 + i * 130 + (i % 3) * 30} 2320 ${-190 + i * 130}" fill="none" stroke="#D2BA8C" stroke-width="5" opacity=".5"/>`).join('');
  // 철사 바구니 귀퉁이(왼쪽 위) — 맡긴 폰이 들어갈 자리
  s += `<g transform="translate(250 190) rotate(-8)"><rect x="-230" y="-150" width="460" height="300" rx="30" fill="#E6EDF2" stroke="${INK}" stroke-width="10"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M${-170 + i * 68} -150 V150" stroke="#9FB0C0" stroke-width="7"/>`).join('') + `<rect x="-230" y="-150" width="460" height="300" rx="30" fill="none" stroke="${INK}" stroke-width="10"/></g>`;
  s += `<g transform="translate(976 540) rotate(-6)"><rect x="-192" y="-382" width="384" height="764" rx="50" fill="#4A3310" opacity=".26"/></g><g transform="translate(960 520) rotate(-6)">${ph}</g>` + (on ? gfxGlow(960, 500, 620, '#BFD9FF', 0.22 * fl) : '');
  // 접수증 조각: 찾는 시각 15:10 + 동그라미
  if (u >= tSlip) { const k = easeOut(gfK(tSlip, tSlip + 0.3, u)), kc = gfK(tCirc, tCirc + 0.35, u);
    s += `<g transform="translate(${f1(1500 + (1 - k) * 520)} 760) rotate(5)"><rect x="-230" y="-120" width="460" height="240" rx="12" fill="#1E2A4A" opacity=".18" transform="translate(8 10)"/><rect x="-230" y="-120" width="460" height="240" rx="12" fill="#FFFDF4" stroke="${INK}" stroke-width="7"/>` + gfT(-190, -50, '찾는 시각', 40, '#5B6680', { anchor: 'start', wt: 800 }) + gfT(0, 64, '15:10', 104, '#2B3F8C', { wt: 800 }) +
      (kc > 0 ? `<ellipse cx="0" cy="30" rx="176" ry="72" fill="none" stroke="#E5484D" stroke-width="10" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${thN(1 - kc)}" transform="rotate(-4)"/>` : '') + `</g>`; }
  const sh = gfShake(t, l.t0 + tOff, 8, 0.25);
  s = `<g transform="translate(${f1(960 + sh[0])} ${f1(540 + sh[1])}) scale(${thN(z)}) translate(-960 -540)">${s}</g>` + gfxGrade('cool', 0.28) + mlOp(kOff, `<rect x="-40" y="-40" width="2000" height="1160" fill="#1B2440" opacity=".2"/>`) + gfxVignette(0.5);
  return gfxScreen(gfDefs() + TH_DEFS + s + thMind(t, { t0: 0, cnt0: 0, lock: 0, shake: l.t0 + tOff }));
}

/* ---------- [훅] 낮 12:10, 수리점 ---------- */
const TH_S = { GY: 900, ZX: 1230, CX0: 300, CX1: 1092, CT: 632 };
P['th쓰기'] = mlPose({ armL: [[148, 285], [98, 314], [52, 302]], hL: [42, 298] });                                   // 왼손(화면 왼쪽)을 접수대 위의 접수증으로
P['th머쓱'] = mlPose({ armR: [[252, 285], [300, 330], [298, 262]], hR: [296, 250] });                                  // 오른손으로 뒷머리를
function thShopSet(t, o = {}) {
  const { GY, CX0, CX1, CT } = TH_S;
  let wall = `<rect x="-300" y="-300" width="2520" height="1700" fill="url(#thSWall)"/><rect x="-300" y="${GY - 90}" width="2520" height="90" fill="#C6D6DC"/><rect x="-300" y="${GY}" width="2520" height="600" fill="#AEBECB"/><rect x="-300" y="${GY - 6}" width="2520" height="16" fill="#F2F7F8" stroke="${INK}" stroke-width="5"/>`;
  wall += Array.from({ length: 9 }, (_, i) => `<path d="M${-200 + i * 300} ${GY + 12} L${-320 + i * 330} ${GY + 400}" stroke="#9DAEBC" stroke-width="4" opacity=".6"/>`).join('');
  // 진열 선반(상표 없는 케이스 · 상자)
  const cols = ['#FF9A55', '#3DDBB4', '#8E7CFF', '#FFD84A', '#FF7EB6', '#59B7F5', '#F4F1EA'];
  let shelf = `<rect x="70" y="130" width="640" height="420" rx="14" fill="#F7FAFB" stroke="${INK}" stroke-width="8"/>`;
  for (let r = 0; r < 3; r++) { const by = 246 + r * 130; shelf += `<rect x="70" y="${by}" width="640" height="16" fill="#C9D6DC" stroke="${INK}" stroke-width="5"/>`;
    for (let i = 0; i < 8; i++) { const cx = 122 + i * 76, c = cols[(i * 3 + r * 2) % cols.length]; shelf += (i + r) % 4 === 3 ? `<rect x="${cx - 28}" y="${by - 58}" width="56" height="58" rx="6" fill="${c}" stroke="${INK}" stroke-width="5"/>` : `<rect x="${cx - 22}" y="${by - 84}" width="44" height="84" rx="10" fill="${c}" stroke="${INK}" stroke-width="5"/><circle cx="${cx - 8}" cy="${by - 68}" r="6" fill="#1E2A4A" opacity=".5"/>`; } }
  wall += shelf;
  // 대기 번호(숫자만), 벽시계 12:10, 그림판(폰 + 연장 그림, 글자 없음)
  wall += `<rect x="770" y="140" width="170" height="104" rx="14" fill="#232A42" stroke="${INK}" stroke-width="8"/>` + gfT(855, 218, o.num || '12', 72, '#FFB45A', { wt: 800 });
  wall += `<circle cx="1080" cy="200" r="60" fill="#fff" stroke="${INK}" stroke-width="8"/>` + [0, 3, 6, 9].map(i => `<line x1="1080" y1="150" x2="1080" y2="162" stroke="${INK}" stroke-width="5" transform="rotate(${i * 30} 1080 200)"/>`).join('') + `<line x1="1080" y1="200" x2="1080" y2="170" stroke="${INK}" stroke-width="8" stroke-linecap="round" transform="rotate(${o.hour == null ? 5 : o.hour} 1080 200)"/><line x1="1080" y1="200" x2="1080" y2="156" stroke="#E5484D" stroke-width="6" stroke-linecap="round" transform="rotate(60 1080 200)"/><circle cx="1080" cy="200" r="6" fill="${INK}"/>`;
  wall += `<path d="M1330 -300 V96" stroke="${INK}" stroke-width="6"/><path d="M1262 150 Q1262 92 1330 92 Q1398 92 1398 150 Z" fill="#FFE9A8" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><ellipse cx="1330" cy="152" rx="40" ry="10" fill="#FFF8DC" stroke="${INK}" stroke-width="5"/>`;
  // 유리문(오른쪽): 빛을 내는 것
  wall += `<rect x="1640" y="150" width="270" height="${GY - 150}" rx="10" fill="#E8EEF2" stroke="${INK}" stroke-width="9"/><rect x="1664" y="176" width="222" height="${GY - 200}" fill="url(#thDoor)"/><path d="M1664 ${GY - 330} L1886 ${GY - 520} M1664 ${GY - 230} L1886 ${GY - 420}" stroke="#fff" stroke-width="16" opacity=".4"/><rect x="1672" y="520" width="16" height="110" rx="8" fill="#9AA6B8" stroke="${INK}" stroke-width="5"/>`;
  // 직원(접수대 뒤): 회색 둥근 머리 + 앞치마
  const clerk = mlSil(380, CT + 124, 0.94, '#8FA3BA', { head: '#F2F5F9', face: `<circle cx="-30" cy="-298" r="8" fill="${INK}"/><circle cx="30" cy="-298" r="8" fill="${INK}"/><path d="M-14 -262 Q0 -254 14 -262" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M-44 -150 L-30 -20 L30 -20 L44 -150 Z" fill="#3B9BE8" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` });
  // 접수대 + 그 위의 바구니 · 폰 · 접수증
  const counter = `<rect x="${CX0 - 30}" y="${CT + 40}" width="${CX1 - CX0 + 60}" height="${GY - CT - 40}" rx="8" fill="#6FA3B5" stroke="${INK}" stroke-width="9"/><path d="M${CX0} ${CT + 96} H${CX1}" stroke="#5E90A2" stroke-width="6" opacity=".7"/><rect x="${CX0 + 60}" y="${CT + 130}" width="${CX1 - CX0 - 120}" height="96" rx="10" fill="#83B5C6" opacity=".6"/>` +
    `<path d="M${CX0 - 62} ${CT + 44} L${CX0 - 30} ${CT} L${CX1 + 30} ${CT} L${CX1 + 62} ${CT + 44} Z" fill="#EAD7B0" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="M${CX0 - 20} ${CT + 15} H${CX1 + 22} M${CX0 - 38} ${CT + 30} H${CX1 + 40}" stroke="#D2BA8C" stroke-width="3" opacity=".7"/><path d="M${CX0} ${CT + 9} H${CX0 + 420}" stroke="#fff" stroke-width="4" opacity=".55" stroke-linecap="round"/>`;
  const basket = `<g transform="translate(600 ${CT + 20})"><path d="M-74 0 L-62 -40 L62 -40 L74 0 Z" fill="#E6EDF2" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` + [-40, -14, 12, 38].map(x => `<path d="M${x} -38 L${x * 1.16} -2" stroke="#9FB0C0" stroke-width="4"/>`).join('') + `</g>`;
  const phone = `<g transform="translate(866 ${CT + 21}) rotate(-4)"><path d="M-56 15 L-56 20 Q0 25 58 20 L58 15 Z" fill="#0F1320" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-56 15 L-42 -15 L44 -15 L58 15 Z" fill="#1B2030" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-45 10 L-35 -10 L38 -10 L48 10 Z" fill="#2B3554"/><path d="M-38 6 L-31 -8 L-12 -8 L-22 6 Z" fill="#fff" opacity=".1"/><path d="M40 -10 L24 -1 L30 10 M24 -1 L8 -5 L2 5 M8 -5 L12 -10" stroke="#fff" stroke-width="2.2" opacity=".8" fill="none" stroke-linejoin="round"/></g>`;      // 접수대에 비스듬히 놓인 폰(윗면 + 옆면 + 금): 납작한 막대로 그리면 폰으로 안 읽힌다
  const clip = `<g transform="translate(1010 ${CT + 20}) rotate(-3)"><path d="M-74 16 L-58 -16 L66 -16 L82 16 Z" fill="#66758C" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-60 11 L-48 -11 L58 -11 L70 11 Z" fill="#FFFDF4"/><path d="M-34 -3 H44 M-38 4 H48" stroke="#B9C2D3" stroke-width="2.5"/></g>`;
  const plant = gfPlant(1560, GY, 1.0, t);
  return { wall, clerk, counter, basket, phone, clip, plant };
}
// 5번 뒷부분의 회상(화면 좌표): 기억할 것이 생길 때마다 저장이가 쪽지로 떼어 폰에 넣는다. 머릿속 칸이 하나씩 꺼지고 숫자가 오른다.
function thFlash(t) {
  const tM = thAt('h5', '기억할', 0.36) - 0.15, tA = [tM + 0.25, thAt('h5', ['바다다', '받아다', '얼른'], 0.62) - 0.25, thAt('h5', ['넣어', '폰에'], 0.72) - 0.2], items = [{ text: 'B3' }, { icon: 'calendar' }, { icon: 'chart' }];
  const ZX = 760, ZY = 930, JX = 1060, JY = 470, head = [ZX, ZY - 600], phoneP = [ZX, ZY - 196];
  let s = `<rect x="-40" y="-40" width="2000" height="1160" fill="#FFF3D6"/><rect x="-40" y="-40" width="2000" height="1160" fill="url(#gfDots)" opacity=".45"/><rect x="-40" y="${ZY}" width="2000" height="300" fill="#F3DFB4"/><path d="M-40 ${ZY} H1960" stroke="#D9BF8A" stroke-width="6"/>`;
  let notes = '', fx = '', saved = 0, grab = -1;
  items.forEach((it, i) => { const t0 = tA[i], tG = t0 + 0.36, tT = tG + 0.2, d = 0.3, tD = tT + d;
    if (t >= tD) { saved++; fx += gfRing(t, tD, phoneP[0], phoneP[1], 26, 120, '#3B9BE8', 9, 0.35) + gfStarBurst(t, tD, phoneP[0], phoneP[1], { n: 5, r0: 20, r1: 110, size: 12 }); return; }
    if (t < t0) return; grab = i;
    if (t < tG) { const k = gfIn(t, t0, 3.4, 0.45); notes += `<g transform="translate(${head[0]} ${f1(head[1] + Math.sin(t * 5) * 4)}) scale(${thN(1.5 * k)})">${thNote(it)}</g>`; }
    else if (t < tT) { const k = easeInOut(gfK(tG, tT, t)); notes += `<g transform="translate(${f1(lerp(head[0], JX - 70, k))} ${f1(lerp(head[1], JY - 70, k))}) scale(${thN(lerp(1.5, 1.1, k))})">${thNote(it)}</g>`; }
    else { const f = thFly(t, tT, d, [JX - 70, JY - 70], phoneP, 90); if (f) notes += `<g transform="translate(${f1(f.x)} ${f1(f.y)}) rotate(${f1(f.rot)}) scale(${thN(lerp(1.1, 0.5, f.k))})">${thNote(it)}</g>`; } });
  const cur = grab >= 0 ? tA[grab] : 1e9, reach = grab >= 0 && t >= cur + 0.3 && t < cur + 0.9;
  const zero = mlZ({ x: ZX, y: ZY, s: 1.05, t, pose: P['ml폰'], ex: fEx(saved >= 3 ? 'z뿌듯' : 'z기본'), look: grab >= 0 && t < cur + 0.4 ? [0, -0.9] : [0.5, -0.2], turn: 0.2, sy: gfBeat(t, cur + 0.86, 0.03, 4, 8), light: 1 }, true);
  const ph = `<g transform="translate(${phoneP[0]} ${phoneP[1]}) rotate(-4) scale(.86)"><rect x="-39" y="-66" width="78" height="132" rx="14" fill="#232A42" stroke="${INK}" stroke-width="7"/><circle cx="-19" cy="-45" r="7" fill="#3A4466" stroke="${INK}" stroke-width="3"/></g>`;
  const jy = JY + (reach ? -14 : 0), jv = thJ(JX, jy, 1.45, { t, look: reach ? [-0.9, 0.3] : [-0.6, -0.3], arm: reach ? 'aim' : 'up', aim: [-1, 0.2], ex: saved >= 3 ? 'proud' : 'on', icon: gfBeat(t, cur + 0.86, 0.3, 4, 9) });
  const grip = [-38, 38].map(dx => `<circle cx="${ZX + dx}" cy="${ZY - 152}" r="23" fill="#fff" stroke="${INK}" stroke-width="7"/>`).join('');      // 폰 아래쪽을 쥔 두 손
  s += `<g transform="translate(960 470) scale(1.5) translate(-900 -520)">` + shadow(ZX, ZY + 2, 110, 0.2) + zero + ph + grip + fx + jv + notes + `</g>`;
  // 회상 테두리(둥근 흰 틀) + 표시: 칸은 셋 찼다가 하나씩 꺼지고 숫자는 2,145 → 2,148
  const kIn = thS(t, tM, 0.3), frame = `<rect x="34" y="30" width="1852" height="880" rx="46" fill="none" stroke="#fff" stroke-width="22"/><rect x="34" y="30" width="1852" height="880" rx="46" fill="none" stroke="${INK}" stroke-width="6"/>`;
  const hud = thMind(t, { t0: tM, n: 3 - saved, cnt0: tM, count: 2145 + saved, cntBeat: saved > 0 ? gfBeat(t, tA[saved - 1] + 0.86, 0.14, 4, 9) : 1, noFaint: false });
  return gfxScreen(gfDefs() + TH_DEFS + mlOp(kIn, s + gfxGrade('old', 0.35) + frame) + hud);
}
function thshopScene(t, lt, a) {
  const c = thCur(t), id = c.id, { GY, ZX, CT } = TH_S, h1 = thL('h1'), h2 = thL('h2'), h3 = thL('h3'), h5 = thL('h5'), h6 = thL('h6');
  const tFace = thAt('h1', '하나도', 0.55) - 0.12, tNone = thAt('h1', '없네', 0.86), tForm2 = thAt('h2', '연락받을', 0.4) - 0.15, tMem = thAt('h5', '기억할', 0.36) - 0.15, tBack = thAt('h5', '꼭', 0.84) - 0.12;
  if (id === 'h1' && t < tFace) return thFormPOV(t, 'h1');
  if (id === 'h2' && t >= tForm2) return thFormPOV(t, 'h2');
  if (id === 'h4') return thPhonePOV(t);
  if (id === 'h7') return thFormPOV(t, 'h7');
  if (id === 'h5' && t >= tMem && t < tBack) return thFlash(t);
  /* --- 사건 시각 --- */
  const JX = ZX + 205, JY = GY - 395, tJ = h3.t0 - 0.14, tCnt = thAt('h3', ['천', '개', '넘게'], 0.22), tAll = thAt('h3', '전부', 0.68), tIn = thAt('h3', ['안', '저'], 0.88) - 0.1;
  const tNm = thAt('h5', '저장이', 0.18) + 0.1, tSave = h6.t0 + 0.05, tForget = thAt('h6', '잊어도', 0.5);
  /* --- 카메라 --- */
  let cam = gfxCam([[0, { x: ZX - 40, y: GY - 420, z: 2.05, r: 0, f: 1, p: 0 }], [tFace + 0.02, { z: 2.16, y: GY - 424 }, { d: h2.t0 - tFace, ease: 'lin' }],
    [h2.t0 - 0.15, { x: 950, y: 548, z: 1.0 }, { ease: 'cut' }], [h2.t0 - 0.13, { z: 1.07, x: 985 }, { d: tForm2 - h2.t0 + 0.3, ease: 'lin' }],
    [h3.t0 - 0.15, { x: ZX + 70, y: 546, z: 2.2 }, { ease: 'cut' }], [h3.t0 - 0.13, { z: 2.3 }, { d: tAll - h3.t0, ease: 'lin' }], [tAll - 0.12, { x: 780, y: 584, z: 3.2 }, { d: 0.6, ease: 'io' }], [tAll + 0.5, { z: 3.32 }, { d: h3.t1 - tAll, ease: 'lin' }],
    [h5.t0 - 0.15, { x: ZX + 60, y: 552, z: 1.66 }, { ease: 'cut' }], [h5.t0 - 0.13, { z: 1.74 }, { d: tMem - h5.t0 + 0.2, ease: 'lin' }], [tBack, { x: ZX + 60, y: 552, z: 1.74 }, { ease: 'cut' }],
    [h6.t0 - 0.15, { x: JX - 40, y: 498, z: 2.85 }, { ease: 'cut' }], [h6.t0 - 0.13, { z: 2.95 }, { d: tForget - h6.t0, ease: 'lin' }], [tForget - 0.12, { x: ZX + 70, y: 546, z: 2.2 }, { d: 0.5, ease: 'io' }]], t);
  cam = gfxShake(gfxDrift(cam, t, 3, 2), t, [[tNone, 6, 0.25], [tSave, 6, 0.2]]);
  /* --- 제로 --- */
  const ta = gfxTalkAct(t, 'Z', 2), writing = t < h3.t0 - 0.4;
  const base = id === 'h1' ? 'z당황' : id === 'h2' ? 'z멍' : id === 'h3' ? (t > tIn ? 'z민망' : t > tJ + 0.2 ? 'z기본' : 'z멍') : id === 'h5' ? 'z기본' : (t > tForget + 0.25 ? 'z뿌듯' : 'z기본');
  const look = id === 'h1' ? (t < tNone ? [0.25, -0.85] : [-0.55, 0.7]) : id === 'h2' ? [-0.6, 0.7] : id === 'h3' ? (t < tJ + 0.1 ? [-0.5, 0.6] : t < tAll ? [0.85, -0.25] : [-0.8, 0.5]) : id === 'h5' ? [0.8, -0.3] : [0.75, -0.3];
  const turn = id === 'h1' || id === 'h2' ? -0.35 : id === 'h3' && t >= tAll + 0.1 ? -0.6 : id === 'h3' && t < tJ + 0.1 ? -0.35 : 0.5;
  const pose = actPose([[0, 'th쓰기'], [h3.t0 - 0.4, '서기', { f: 2.6, z: 0.7 }], [tIn + 0.1, 'th머쓱', { f: 2.8, z: 0.6 }], [thT1('h3') + 0.3, '서기', { f: 2.4, z: 0.8 }]], t), jz = actHit(t, tJ + 0.05, 0.05, 5, 8);
  const zero = mlZ({ x: ZX, y: GY, s: 1, t, pose, ex: gfxFace('thzf', base, t, 'Z'), look, turn, headDy: ta.headDy, tilt: ta.tilt + (id === 'h1' && t >= tNone ? 4 : 0), sx: jz.sx, sy: jz.sy * ta.sy, light: -1 }, true);
  const hd = gfHand(ZX, GY, 1, [42, 298]), pen = writing ? `<path d="M${f1(hd[0] - 6)} ${f1(hd[1] + 6)} L${f1(hd[0] + 22)} ${f1(hd[1] - 46)}" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M${f1(hd[0] - 6)} ${f1(hd[1] + 6)} L${f1(hd[0] + 22)} ${f1(hd[1] - 46)}" stroke="#2F6FD0" stroke-width="7" stroke-linecap="round"/>` : '';
  const sweat = id === 'h1' ? gfEmote(t, tNone + 0.05, ZX + 150, GY - 520, 'sweat', { hold: 1.0, s: 0.9 }) : '';
  /* --- 저장이: 3번에서 귀 옆에 톡 → "전부…"에서 폰 위로 날아가 가리킨다 → 5~6번은 다시 귀 옆 --- */
  const jv = gfxVoice(t, 'J'), kin = gfIn(t, tJ, 3.2, 0.42), kGo = id === 'h3' ? easeInOut(gfK(tAll - 0.05, tAll + 0.5, t)) : 0, hop = Math.sin(Math.PI * kGo) * 70;
  const jx = lerp(JX, 845, kGo), jy = lerp(JY, CT - 40, kGo) - hop, jIn = t >= tJ;
  const jEx = id === 'h3' ? (t > tIn ? 'shy' : t > tAll ? 'on' : 'proud') : id === 'h6' ? (t > tForget ? 'proud' : 'on') : 'on';
  const jArm = id === 'h3' ? (kGo > 0.6 ? 'aim' : t > tCnt - 0.1 ? 'strap' : 'up') : id === 'h6' ? 'thumb' : 'down';
  const jLook = id === 'h3' ? (kGo > 0.3 ? [-0.5, 0.9] : [-0.8, 0.2]) : [-0.7, 0.25];
  const sav = jIn ? thJ(jx, jy + (1 - Math.min(1, kin)) * 50, 0.92 * Math.min(1.08, kin), Object.assign({ t, look: jLook, talk: jv ? jv.e : 0, ex: jEx, arm: jArm, aim: [-0.35, 1], icon: id === 'h6' ? gfBeat(t, tSave, 0.45, 4, 8) : 1 }, id === 'h6' ? { sy: gfBeat(t, tSave, 0.06, 4, 8) } : {})) : '';
  const nameTag = id === 'h5' && t > tNm ? `<g transform="translate(${f1(JX)} ${f1(JY - 236)}) scale(${thN(gfIn(t, tNm, 3, 0.42))})">${thTag('저장이', { fs: 32, len: 34, sway: 5 * Math.exp(-(t - tNm) * 1.6) * Math.sin((t - tNm) * 8), bg: '#EAF6FF' })}</g>` + gfStarBurst(t, tNm, JX, JY - 200, { n: 6, r0: 24, r1: 110 }) : '';
  // 6번 "잊어도": 제로 머리 위에 남아 있던 쪽지 자국이 스르르 사라진다
  const ghost = id === 'h6' && t > tForget - 0.05 ? mlOp(0.85 * thS(t, tForget - 0.05, 0.25) * (1 - thS(t, tForget + 0.45, 0.7)), `<g transform="translate(${ZX - 40} 350) scale(1.1)"><rect x="-24" y="-30" width="48" height="60" rx="8" fill="#CFE9FF" fill-opacity=".5" stroke="#6FA8DC" stroke-width="5" stroke-dasharray="9 7"/><path d="M-13 -14 H13 M-13 -2 H13 M-13 10 H5" stroke="#6FA8DC" stroke-width="4.5" stroke-linecap="round" opacity=".7"/></g>`) : '';
  const fx = (jIn ? gfPuff(t, tJ, JX, JY - 60, 1.1) : '') + (id === 'h6' ? gfRing(t, tSave, JX, JY - 40, 20, 120, '#3B9BE8', 9, 0.4) + gfStarBurst(t, tSave, JX, JY - 60, { n: 6, r0: 30, r1: 150, size: 14 }) : '');
  /* --- 층 쌓기 --- */
  const set = thShopSet(t), kp = gfxProj(cam, 900, 40), door = gfxProj(cam, 1775, 470, 0.94);
  const lit = set.clerk + set.counter + set.basket + set.phone + set.clip + set.plant + shadow(ZX, GY + 2, 110, 0.22) + zero + pen;
  const hud = (id === 'h2' ? gfChipAt(t, h2.t0 + 0.1, 262, 96, '낮 12:10 · 수리점', { size: 34, icon: 'clock' }) : '') + (t >= tFace + 0.25 ? thMind(t, { t0: tFace + 0.25, shake: tNone, cnt0: id === 'h3' || id === 'h5' || id === 'h6' ? (id === 'h3' ? tCnt : 0) : null, cntBeat: id === 'h3' ? lerp(1.3, 1, easeInOut(gfK(tCnt + 0.5, tCnt + 1.2, t))) : 1, lock: id === 'h3' ? tIn : 0 }) : '');
  return gfxCompose({ cam, defs: gfDefs() + TH_DEFS + gfxDefs({ shadow: '#33405E', lights: [{ id: 'thLs', amb: '#C9D3E2', key: { x: kp[0], y: kp[1], z: 760 * cam.z, col: '#F4FAFF', k: 0.58 }, rim: { dx: 6, dy: -3, col: '#FFFFFF', k: 0.5 }, bump: 5, relief: 7 }] }),
    far: [[0.94, set.wall, { fd: 0.42 }]], lit: [[lit, 1]], light: 'thLs', glow: sav + ghost + nameTag + fx + sweat, grade: gfxGrade('cool', 0.3) + `<g>${gfxGlow(door[0], door[1], 420 * cam.z, '#FFF6DA', 0.3)}</g>`, vig: gfxVignette(0.38), hud });
}

/* ---------- 제목 카드: 접수증 종이 위의 도장 ---------- */
function thtitleScene(t, lt, a) {
  const l = thL('k0'), t0 = l.t0 + 0.3, sh = gfShake(t, t0, 12, 0.3);
  let s = gfDefs() + TH_DEFS + `<rect x="-60" y="-60" width="2040" height="1200" fill="#FFFDF4"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M160 ${140 + i * 110} H1760" stroke="#DCE2EE" stroke-width="5"/>`).join('') + `<path d="M330 -60 V1200" stroke="#F6C9C9" stroke-width="5"/>`;
  s += `<g transform="translate(${f1(960 + sh[0])} ${f1(500 + sh[1])})">` + gfStamp(t, t0, '제로의 세계', { size: 170, col: '#3B9BE8', rot: -4 }) + `</g>` + gfStarBurst(t, t0, 960, 500, { n: 9, r0: 220, r1: 660, size: 30 });
  s += thJ(1570, 900, 1.5, Object.assign({ t, look: [-0.7, -0.5], ex: t > t0 + 0.15 ? 'proud' : 'on', arm: t < t0 ? 'up' : 'thumb' }, gfHop(t, t0 + 0.2, 30, 0.34)));
  return gfxScreen(s);
}

/* ---------- 자막 · 전환 덮개(화면 좌표) ---------- */
function thSub(t) { return window.TH_NOSUB ? '' : gfxSubtitle(t); }
// 줄 경계의 전환: flash(환하게 번졌다가) · dip(어둡게 잠겼다가). 줄 시작 0.15초 전에 가장 진하다. 7 → 8번은 덮개 없이 모양으로 잇는다(빈칸 줄 ↔ 두루마리 줄).
const TH_TR = { k0: 'flash', h7: 'flash', r25: 'flash', o30: 'flash', f45: 'flash', f46: 'flash', f47: 'flash', f50: 'flash' };
function thOver(t) { let h = '';
  for (const id in TH_TR) { const l = thL(id); if (!l) continue; const u = t - (l.t0 - 0.15), m = TH_TR[id]; if (u < -0.45 || u > 0.5) continue; const k = u < 0 ? gfK(-0.4, 0, u) : 1 - gfK(0, 0.45, u);
    if (k > 0.004) h += `<rect x="-10" y="-10" width="1940" height="1100" fill="${m === 'dip' ? '#0B1030' : '#FFF8E6'}" opacity="${thN(easeInOut(k))}"/>`; }
  return h; }
