/* 움직임 · 배경 개선 시험 v1 (2026-12-09). 세 장소 × 10초: ① 아테네 시장 ② 회사 엘리베이터 앞 ③ 점심 거리. 소리 없음.
   인물은 원래 스틱맨(char) — 운영자 결정 "원래 제로 디자인으로 가자". 움직임 zw/motion2.js, 배경 zw/sets2.js. */
const MV_HALO = g => `<g filter="url(#halo)">${g}</g>`;
const mvC = base => (o = {}) => MV_HALO(char(Object.assign({ goggles: 'none', patch: false, tee: true }, base, o)));
const mvZeroOffice = mvC({ vest: '#F4F4F8', vshade: 'rgba(60,70,120,0.15)', collar: true, tie: '#5B6B8C' });   // 회사의 제로(셔츠 + 넥타이, 원효 편과 같음)
const mvBoss = mvC({ vest: '#3F4A63', vshade: 'rgba(0,0,0,0.25)', hair: '#2B2B2B', collar: true, tie: '#8A3A2A' });  // 팀장
const mvSeoyun = mvC(Object.assign({ vest: '#FFD3E1', vshade: 'rgba(160,60,90,0.14)' }, HAIR.bob(GH.choco)));       // 서윤
const mvTaeho = mvC({ vest: '#3A3F4B', vshade: 'rgba(0,0,0,0.25)' });                                                  // 태호(검은 점퍼)
const mvGreek = (v, d, x = {}) => mvC(Object.assign({ vest: v, vshade: 'rgba(0,0,0,0.16)', toga: d, dress: d }, x));
const mvOffice = (v, x = {}) => mvC(Object.assign({ vest: v, vshade: 'rgba(0,0,0,0.22)', collar: true }, x));
const mvChip = (txt) => { const w = 40 + txt.length * 25; return `<g><rect x="28" y="24" width="${w}" height="54" rx="27" fill="#fff" fill-opacity=".9" stroke="${INK}" stroke-width="4"/><text x="${28 + w / 2}" y="61" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="28" fill="${INK}">${esc(txt)}</text></g>`; };
const mvShadowAt = (x, y, s, air = 0) => `<ellipse cx="${f1(x)}" cy="${f1(y + 2)}" rx="${f1(74 * s * (1 - air * 0.3))}" ry="${f1(12 * s)}" fill="#2A1E10" opacity="${f1(0.2 * (1 - air * 0.4))}"/>`;
// 걷는 사람 한 명(그림자 포함). fn = 인물 함수, w = moWalk 옵션, y = 발, extra = char 옵션(함수 가능)
function mvWalker(fn, t, w, y, extra = {}) { const q = moWalk(t, w), ex = typeof extra === 'function' ? extra(q) : extra;
  return mvShadowAt(q.x, y, w.s) + fn(Object.assign({ t, seed: w.seed || 3, x: q.x, y, s: w.s, pose: q.pose, rot: q.rot, turn: q.turn }, ex)); }

/* ---------- ① 아테네 시장 ---------- */
const MV_DW = { x0: 300, x1: 1380, t0: 0.4, t1: 5.2, s: 0.64, gait: 'lazy', seed: 11 };
const MV_SIT = A2.pose({ hL: [124, 414], hR: [276, 414], fL: [112, 548, -24], fR: [288, 548, 24], dy: 118, bend: { lL: 1, lR: -1, aL: 1, aR: -1 } });
function mvAgora(t) {
  const cam = { x: lerp(780, 1360, easeInOut(clamp((t - 0.2) / 7.2, 0, 1))), y: 540 + 10 * Math.sin(t * 0.4), z: 1 + 0.07 * easeInOut(clamp((t - 6.5) / 3.5, 0, 1)) };
  const GY = 960, s = MV_DW.s, X = tt => moWalkX(tt, MV_DW);
  // 디오게네스: 발 끄는 걸음(등불이 늦게 흔들림) → 멈춤 → 기지개 · 하품 → 털썩 앉기 → 졸기
  let dg = '', x, o = {};
  const lanternAt = (rot) => ({ svg: ZC_PROP.lantern(t), rot });
  if (t < MV_DW.t1 + 0.05) { const q = moWalk(t, MV_DW); x = q.x; o = { pose: q.pose, rot: q.rot, turn: q.turn, look: [0.5, 0.1], holdR: lanternAt(moSwing(X, t, { k: 0.3, bob: 2.5 })), ex: moEx('z멍') }; }
  else { x = X(MV_DW.t1); const id = moIdle(t, { seed: 11, s, fidgets: ['stretch'], t0: 5.55, every: [99, 99] });
    const kS = A2.actK(t, 7.9, 0.5, { antic: 0.2, anticAmt: 0.14, over: 0.06, settle: 0.3 }), k = clamp(kS, -0.2, 1.06);
    const pose = t < 7.6 ? id.pose : A2.blend(id.pose, MV_SIT, k);
    const sitK = clamp(k, 0, 1), sq = t > 8.35 && t < 8.7 ? A2.squash(t, 8.38, 0.08, 0.3) : [1, 1];
    o = { pose, rot: lerp(id.rot, -5, sitK), look: t > 8.5 ? [0.2, 0.25] : id.look, turn: lerp(id.turn, 0.15, sitK), tilt: lerp(id.tilt, -4, sitK), headDy: id.headDy + (t > 8.6 ? 2 * Math.sin(t * 1.6) : 0),
      armFront: id.armFront, sx: sq[0], sy: sq[1], holdR: sitK > 0.6 ? null : lanternAt(moSwing(X, t, { k: 0.3 }) * (1 - sitK)),
      ex: moEx(t > 8.45 ? 'z졸음' : (id.ex || 'z멍')) }; }
  dg += mvShadowAt(x, GY, s * (t > 8 ? 1.3 : 1)) + zcDiogenes(Object.assign({ t, seed: 11, x, y: GY, s }, o));
  if (t >= 7.6 + 0.35) dg += `<g transform="translate(${f1(x + 112 * s)} ${f1(GY - 100 * s)}) scale(${s})">${ZC_PROP.lantern(t)}</g>`;   // 앉으면 등불은 땅에
  // 개 · 항아리 · 비둘기
  const main = stPithos(1720, GY + 6, 0.86, { bowl: true }) + stDog(1990, GY + 10, 0.72, t) + dg +
    [[860, 0], [940, 1.7], [1010, 3.1]].map(([px, ph]) => stPigeon(px + Math.sin(t * 0.5 + ph) * 8, GY + 40, 0.75, t, ph)).join('');
  // 뒤쪽: 빵 장수(좌판 뒤) · 소크라테스가 빵 장수에게 묻는 중 · 지나가는 사람들
  const sv = moFakeVoice([[0.6, 2.6], [4.8, 6.9]], 2), bv = moFakeVoice([[3.0, 4.4], [7.3, 9.2]], 5);
  const bk = mvGreek('#E8D9B8', '#B5946A', { hair: '#5A4130' });
  const bkIdle = moIdle(t, { seed: 21, s: 0.52 }), bkT = moTalk(t, bv);
  const back = mvShadowAt(650, 860, 0.5) + bk({ t, seed: 21, x: 650, y: 860, s: 0.52, pose: moTalkPose(bkIdle.pose, bkT), look: [-0.8, 0], turn: -0.4, ex: moMouth('bk', '기본', bkT.k) });
  const soI = moIdle(t, { seed: 23, s: 0.54, fidgets: ['beard'], t0: 2.7, every: [4.5, 5] }), soT = moTalk(t, sv);
  const soPose = soT.hand > 0.03 ? moTalkPose(soI.pose, soT) : soI.pose;
  let mid = mvShadowAt(470 + soI.dx, 905, 0.54) + zcSocrates({ t, seed: 23, x: 470 + soI.dx, y: 905, s: 0.54, pose: soPose, rot: soI.rot, look: [0.8, -0.1], turn: 0.45, tilt: soI.tilt, armFront: soI.armFront, ex: soT.k > 0.05 ? moMouth('so', 'z의심', soT.k) : moEx('z의심') });
  const basket = { svg: stBasket(0, 46, 0.62, '#6E8A3A'), rot: 0 }, amph = { svg: stAmphora(74, -40, 0.5, '#C97A4E', '#3A2A20', -64), rot: 0 };
  mid += mvWalker(mvGreek('#F2E6D0', '#7E9CC0', HAIR.long(GH.chestnut)), t, { x0: -260, x1: 2400, t0: -2.5, t1: 14, s: 0.5, gait: 'light', seed: 31 }, 912, { holdR: basket, ex: moEx('z빵긋') });
  mid += mvWalker(mvGreek('#D7C7A6', '#8E6E4A', { beard: '#6B4A2E', hair: '#6B4A2E' }), t, { x0: 2600, x1: 0, t0: 0.5, t1: 15, s: 0.53, gait: 'office', seed: 33, hR: [258, 232] }, 925, { holdR: amph, ex: moEx('기본') });
  mid += mvWalker(mvGreek('#EFE8D8', '#A9A196', { beard: '#E8E8E8', hair: '#E8E8E8' }), t, { x0: 1250, x1: 2000, t0: 0, t1: 12, s: 0.5, gait: 'old', seed: 35 }, 900, { ex: moEx('지침') });
  let g = stAgora(cam, t, { back, mid, main });
  g += mvChip('① 아테네 시장 — 발 끄는 걸음 · 늦게 흔들리는 등불 · 기지개 · 털썩 앉기');
  return g; }

/* ---------- ② 회사 엘리베이터 앞(월요일 아침) ---------- */
const MV_ZW = { x0: -160, x1: 300, t0: 0.6, t1: 3.3, s: 0.74, gait: 'zero', seed: 41 };
function mvLobby(t) {
  const cam = { x: 860 + 30 * Math.sin(t * 0.3), y: 610, z: 1.12 + 0.06 * easeInOut(clamp(t / 10, 0, 1)) };
  const GY = 900, ding = 6.9, open = easeInOut(clamp((t - 7.1) / 0.8, 0, 1)), floor = clamp(5 - Math.floor(Math.max(0, t - 2) / 1.2), 1, 5);
  const atDoor = t > 7.0, doorLook = (x) => [clamp((520 - x) / 300, -1, 1), -0.2];
  const people = [];
  // 팀장: 시계 보기 버릇, 문이 열리면 먼저 두 걸음
  { const s = 0.76, enter = t > 8.2; let x = 600, pose, rot = 0, turn = 0, look, tilt = 0, headDy = 0, armFront = null, ex = moEx('기본');
    if (enter) { const q = moWalk(t, { x0: 600, x1: 470, t0: 8.2, t1: 9.5, s, gait: 'brisk' }); x = q.x; pose = q.pose; rot = q.rot; turn = q.turn; look = [-0.6, -0.2]; }
    else { const id = moIdle(t, { seed: 43, s, fidgets: ['watch'], t0: 1.0, every: [2.6, 3.2], lookBias: [0, -0.5] }); x = 600 + id.dx; pose = id.pose; rot = id.rot; look = atDoor ? doorLook(x) : id.look; turn = atDoor ? -0.3 : id.turn; tilt = id.tilt; headDy = id.headDy; }
    people.push({ y: GY, s, d: mvBoss({ t, seed: 43, x, y: GY, s, pose, rot, turn, look, tilt, headDy, armFront, ex }) , x }); }
  // 서윤: 커피 한 모금 · 머리 넘기기
  { const s = 0.72, cup = { svg: `<g><path d="M-16 -36 L16 -36 L13 8 L-13 8 Z" fill="#fff" ${stL(4)}/><rect x="-17" y="-22" width="34" height="14" fill="#B98A58"/><rect x="-18" y="-42" width="36" height="8" rx="3" fill="#E8E2D6" ${stL(3.5)}/>` +
      [0, 1].map(i => { const k = (t * 0.6 + i * 0.5) % 1; return `<path d="M${-4 + i * 8} ${f1(-48 - k * 40)} q${f1(6 * Math.sin(k * 6 + i))} -10 0 -20" fill="none" stroke="#fff" stroke-width="4" opacity="${f1((1 - k) * 0.7)}"/>`; }).join('') + `</g>`, rot: 0 };
    const id = moIdle(t, { seed: 45, s, fidgets: ['sip', 'hair'], t0: 1.8, every: [1.6, 2.4], hR: [262, 360] }); const x = 820 + id.dx;
    people.push({ y: GY + 4, s, x, d: mvSeoyun({ t, seed: 45, x, y: GY + 4, s, pose: id.pose, rot: id.rot, look: atDoor ? doorLook(x) : id.look, turn: atDoor ? -0.4 : id.turn, tilt: id.tilt, headDy: id.headDy, armFront: id.armFront, holdR: cup, ex: moEx(id.ex || (atDoor ? 'z빵긋' : '기본')) }) }); }
  // 태호: 주머니에 손 + 머리 긁기
  { const s = 0.78, id = moIdle(t, { seed: 47, s, pocket: true, fidgets: ['scratch'], t0: 3.2, every: [3.5, 4] }); const x = 1120 + id.dx;
    people.push({ y: GY + 8, s, x, d: mvTaeho({ t, seed: 47, x, y: GY + 8, s, pose: id.pose, rot: id.rot, look: atDoor ? doorLook(x) : id.look, turn: atDoor ? -0.45 : id.turn, tilt: id.tilt, headDy: id.headDy, armFront: id.armFront, ex: moEx(id.ex || 'z멍') }) }); }
  // 제로: 통통 걸어 들어와 멈춤(지나쳤다 안착) → 층 표시를 올려다봄 → 발꿈치 들썩
  { const s = MV_ZW.s; let x, o;
    if (t < MV_ZW.t1 + 0.02) { const q = moWalk(t, MV_ZW); x = q.x; o = { pose: q.pose, rot: q.rot, turn: q.turn, look: [0.6, 0], ex: moEx('z빵긋') }; }
    else { const id = moIdle(t, { seed: 41, s, fidgets: ['rock'], t0: 4.6, every: [2.5, 3], lookBias: [0.5, -0.9] }), st = A2.actK(t, MV_ZW.t1, 0.12, { antic: 0, anticAmt: 0, over: 0.5, settle: 0.45 });
      x = MV_ZW.x1 + id.dx + (st - 1) * 10; o = { pose: id.pose, rot: id.rot + (st - 1) * 6, look: atDoor ? [1, -0.2] : [0.55, -0.9], turn: atDoor ? 0.4 : 0.25, tilt: id.tilt, headDy: id.headDy, ex: moEx(atDoor ? 'z반짝' : 'z기본') }; }
    people.push({ y: GY + 6, s, x, d: mvZeroOffice(Object.assign({ t, seed: 41, x, y: GY + 6, s }, o)) }); }
  people.sort((a, b) => a.y - b.y);
  const main = people.map(p => mvShadowAt(p.x, p.y, p.s) + p.d).join('') + (t > ding && t < ding + 0.6 ? `<circle cx="520" cy="${GY - 520 - 70}" r="${f1(30 + (t - ding) * 160)}" fill="none" stroke="#FFB547" stroke-width="${f1(8 * (1 - (t - ding) / 0.6))}"/>` : '');
  let g = stLobby(cam, t, { main, refl: people.map(p => p.d).join(''), open1: open, floor1: floor, arrow1: t < ding, call: t < ding, open2: 0, floor2: 7 });
  g += mvChip('② 엘리베이터 앞 — 사람마다 다른 기다림 · 바닥 반사 · 층 표시 · 문 열림');
  return g; }

/* ---------- ③ 점심 거리(겨울) ---------- */
function mvStreet(t) {
  const G = [
    { fn: mvBoss, w: { x0: 640, x1: 1840, t0: 0.3, t1: 9.8, s: 0.74, gait: 'brisk', seed: 51 }, y: 952, key: 'b', base: '기본', talk: [[6.0, 7.9]] },
    { fn: mvZeroOffice, w: { x0: 410, x1: 1610, t0: 0.4, t1: 9.8, s: 0.73, gait: 'zero', seed: 53 }, y: 966, key: 'z', base: 'z빵긋', talk: [[3.6, 5.6]] },
    { fn: mvSeoyun, w: { x0: 180, x1: 1380, t0: 0.35, t1: 9.8, s: 0.7, gait: 'light', seed: 55 }, y: 944, key: 's', base: 'z빵긋', talk: [[1.2, 3.2]] },
    { fn: mvTaeho, w: { x0: -60, x1: 1140, t0: 0.5, t1: 9.8, s: 0.76, gait: 'office', seed: 57 }, y: 980, key: 't', base: '기본', talk: [[8.2, 9.5]] } ];
  const xs = G.map(p => moWalkX(t, p.w)), cx = xs.reduce((a, b) => a + b, 0) / xs.length, CX = tt => G.map(p => moWalkX(tt, p.w)).reduce((a, b) => a + b, 0) / G.length;
  const cam = { x: A2.follow(CX, t, 0.5, 0.9, 1.6, 20) + 60, y: 560, z: 1.0 };
  const speaker = G.find(p => p.talk.some(([a, b]) => t >= a && t <= b));
  const people = G.map((p, i) => { const q = moWalk(t, p.w), v = moFakeVoice(p.talk, i + 1), tk = moTalk(t, v), x = q.x;
    let pose = q.pose; if (tk.hand > 0.03) { const side = 'R', h = tk.hand; pose = A2.pose({ hL: q.pose.hL, hR: [lerp(q.pose.hR[0], 280, h), lerp(q.pose.hR[1], 312, h)], fL: [q.pose.fL[0], q.pose.fL[1] + q.pose.dy, q.pose.fL[2]], fR: [q.pose.fR[0], q.pose.fR[1] + q.pose.dy, q.pose.fR[2]], dy: q.pose.dy }); }
    let look = [0.7, 0], turn = q.turn; if (speaker && speaker !== p) { const sx = moWalkX(t, speaker.w), d = Math.sign(sx - x) || 1; look = [0.9 * d, -0.05]; turn = 0.5 * d; }
    const ex = tk.k > 0.04 ? moMouth(p.key, p.base, tk.k) : moEx(p.base);
    return { y: p.y, s: p.w.s, x, d: p.fn({ t, seed: p.w.seed, x, y: p.y, s: p.w.s, pose, rot: q.rot, turn, look, headDy: tk.nod, ex }) }; }).sort((a, b) => a.y - b.y);
  const main = people.map(p => mvShadowAt(p.x, p.y, p.s) + p.d).join('');
  // 뒤쪽 줄: 반대로 걷는 사람들 · 앞 층: 화면 앞을 지나가는 사람
  const back = [[mvOffice('#4A4E5A', { hair: '#2E2A33' }), { x0: 2600, x1: 200, t0: -1, t1: 12, s: 0.55, gait: 'brisk', seed: 61 }, 880],
    [mvC(Object.assign({ vest: '#B65A4A', vshade: 'rgba(0,0,0,0.2)' }, HAIR.long(GH.black))), { x0: 3000, x1: 600, t0: 0.5, t1: 13, s: 0.53, gait: 'light', seed: 63 }, 872],
    [mvOffice('#2F3E5C', { hair: '#6E6A78' }), { x0: 400, x1: 2800, t0: 1, t1: 16, s: 0.52, gait: 'old', seed: 65 }, 866],
    [mvOffice('#7A5A44', { hair: '#4A3A30' }), { x0: 3300, x1: 900, t0: 2.5, t1: 12, s: 0.55, gait: 'office', seed: 67 }, 884]].map(([fn, w, y]) => mvWalker(fn, t, w, y, { ex: moEx('기본') })).join('');
  const front = mvWalker(mvOffice('#5A4E6A', { hair: '#2B2B2B' }), t, { x0: 3600, x1: 300, t0: 3.2, t1: 8.6, s: 1.08, gait: 'brisk', seed: 69 }, 1330, { ex: moEx('기본') });
  let g = stStreet(cam, t, { back, main, front });
  g += mvChip('③ 점심 거리 — 함께 걷기 · 말하는 사람 쪽으로 고개 · 박자 손짓 · 층마다 다른 속도');
  return g; }

function mvFrame(t) {
  if (t < 10) return mvAgora(t);
  if (t < 20) return mvLobby(t - 10);
  return mvStreet(t - 20);
}
