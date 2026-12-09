/* motion2 (mo) — 원래 스틱맨용 움직임 층 v2 (2026-12-09 운영자: "모든 케릭터에 대한 움직임 … 다시 개선해 보자")
   shorts/anim2.js(A2: 발이 붙는 걷기 · IK · 예비 동작 · 스프링 지연) 위에 얹는다. 모두 시간 t만으로 계산한다(병렬 렌더 가능).
   1) 걸음걸이 표 MO_GAIT: 사람마다 보폭 · 발 높이 · 오르내림 · 기울기 · 팔 흔들기가 다르다(통통 제로, 발 끄는 디오게네스, 점잖은 공자 …).
   2) 가만히 있을 때의 삶 moIdle: 무게 옮기기(발은 그 자리) · 눈이 먼저 가고 고개가 따라가는 두리번 · 사람마다 버릇(머리 긁기 · 수염 쓰다듬기 · 시계 보기 …).
   3) 말할 때 moTalk: 목소리 크기에서 박자 손짓 · 끄덕임 · 입 모양.
   4) 들고 있는 물건의 흔들림 moSwing: 몸이 멈추면 한 박자 늦게 흔들리다 멈춘다(등불 · 가방 · 컵).
   필요: shorts/engine.js, shorts/anim2.js. */

const MO_GAIT = {
  zero:      { step: 66, lift: 30, bob: 9, lean: 5, arm: 1.0 },              // 통통 튀는 걸음
  office:    { step: 64, lift: 22, bob: 6, lean: 4, arm: 0.75 },
  brisk:     { step: 72, lift: 24, bob: 5, lean: 7, arm: 0.95 },             // 바쁜 팀장
  lazy:      { step: 50, lift: 8, bob: 4, lean: -3, arm: 0.3, slouch: 8 },   // 디오게네스: 발을 끌고 몸을 뒤로 젖힘
  dignified: { step: 54, lift: 14, bob: 2, lean: 1, arm: 0, clasp: true },   // 공자: 두 손 모으고 천천히
  stomp:     { step: 74, lift: 34, bob: 11, lean: 9, arm: 1.15 },            // 니체: 쿵쿵
  old:       { step: 44, lift: 10, bob: 3, lean: 7, arm: 0.35, slouch: 6 },
  light:     { step: 60, lift: 26, bob: 7, lean: 3, arm: 0.7 }               // 가벼운 걸음(서윤)
};
const MO_ST = () => P['서기'];

// 걸음: A2.walk 위에 걸음걸이 표를 입힌다. o = { x0, x1, t0, t1, s, gait, hL, hR(손을 고정할 때), armK }
// 반환 { x, pose, rot, turn, moving, dir, b, spd }
function moWalk(t, o) {
  const g = Object.assign({}, MO_GAIT[o.gait || 'office'], o);
  const q = A2.walk(t, { x0: o.x0, x1: o.x1, t0: o.t0, t1: o.t1, s: o.s, step: g.step, lift: g.lift, bob: g.bob, lean: g.lean });
  const st = MO_ST(), k = o.armK == null ? g.arm : o.armK, dy0 = q.pose.dy;
  let hL = [lerp(st.hL[0], q.pose.hL[0], k), lerp(st.hL[1], q.pose.hL[1], k)], hR = [lerp(st.hR[0], q.pose.hR[0], k), lerp(st.hR[1], q.pose.hR[1], k)];
  if (g.clasp) { hL = [192, 352]; hR = [208, 352]; }
  if (o.hL) hL = o.hL; if (o.hR) hR = o.hR;
  const ramp = clamp(Math.min(t - o.t0, o.t1 - t) / 0.4, 0, 1), sl = (g.slouch || 0) * (0.5 + 0.5 * ramp);
  const ft = f => [f[0], f[1] + dy0, f[2]];   // A2.pose가 dy를 한 번 더 빼지 않게 발 목표를 되돌린다
  const pose = A2.pose({ hL, hR, fL: ft(q.pose.fL), fR: ft(q.pose.fR), dy: dy0 + sl, bend: q.pose.bend, reach: o.reach });
  const spd = q.moving ? clamp(Math.abs(q.rot) / Math.max(0.1, Math.abs(g.lean || 5)), 0, 1) : 0;
  return Object.assign({}, q, { pose, spd, rot: q.rot + (g.lean < 0 ? g.lean * ramp * q.dir : 0) });
}

// 걷는 동안의 x만(물건 흔들림 · 카메라 따라가기에 쓴다)
const moWalkX = (t, o) => moWalk(t, o).x;

/* ---------- 들고 있는 물건의 흔들림 ----------
   X(tt) = 손이 움직이는 x(시간 함수). 반환 = 회전 각도(도). 손이 오른쪽으로 가면 물건은 뒤(왼쪽)로 처졌다가, 멈추면 앞으로 넘어갔다 돌아온다. */
function moSwing(X, t, o = {}) { const f = o.f || 1.05, z = o.z || 0.16, k = o.k || 0.32, mx = o.max || 32;
  const lag = X(t) - A2.follow(X, t, f, z, o.win || 2.4, 40); return clamp(-lag * k, -mx, mx) + (o.bob ? Math.sin(t * 7.3) * o.bob : 0); }

/* ---------- 가만히 있을 때의 삶 ----------
   o = { seed, s, base(자세 이름|객체), fidgets: ['scratch', …], t0(버릇 시작 시각), every: [최소, 최대] 간격, still(무게 옮기기 끔), lookBias:[x,y] }
   반환 { dx(화면 px로 더할 x), pose, rot, look, turn, tilt, headDy, armFront, ex(표정 이름 · 버릇 동안만), crossArms } */
const moH = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
const MO_FIDGET = {
  // 머리 긁기(오른손, 머리 옆 · 위). 손이 머리 앞에 보이게 armFront
  scratch: { dur: 1.7, side: 'R', hand: (u, t) => [292 + Math.sin(t * 40) * 3, 108 + Math.sin(t * 22) * 7], reach: { R: 1.55 }, armFront: 'R', tilt: -7, look: [0.4, -0.4], ex: '지침' },
  // 수염 쓰다듬기(턱에서 아래로 두 번)
  beard: { dur: 2.4, side: 'R', hand: u => [230 - 8 * u, 292 + 46 * Math.abs(Math.sin(u * Math.PI * 2))], reach: { R: 1.3 }, armFront: 'R', tilt: 4, look: [-0.5, -0.6] },
  // 손목시계 보기(왼팔을 가슴 앞으로, 고개 숙임 → 다시 듦)
  watch: { dur: 1.5, side: 'L', hand: u => [222, 326], tilt: 3, look: [0.4, 0.9], headDy: 5 },
  // 발 구르기(팔짱 끼고 오른발 앞꿈치를 톡톡)
  tap: { dur: 2.2, cross: true, foot: (u, t) => Math.max(0, Math.sin(t * 13)) * 7, look: [0.6, 0] },
  // 발꿈치 들썩(두 손 앞에 모으고)
  rock: { dur: 1.4, both: u => [[192, 352], [208, 352]], heel: (u, t) => Math.max(0, Math.sin(u * Math.PI * 3)) * 7 },
  // 기지개 + 하품(두 팔을 위로)
  stretch: { dur: 2.2, both: u => [[78 - 6 * Math.sin(u * Math.PI), 104 - 10 * Math.sin(u * Math.PI)], [322 + 6 * Math.sin(u * Math.PI), 104 - 10 * Math.sin(u * Math.PI)]], reach: { L: 1.6, R: 1.6 }, tilt: -3, headDy: -4, ex: 'z하품', look: [0, -0.4] },
  // 안경 올리기
  glasses: { dur: 0.9, side: 'R', hand: u => [210, 196], reach: { R: 1.5 }, armFront: 'R', look: [0, 0.2] },
  // 머리 넘기기(귀 뒤로)
  hair: { dur: 1.0, side: 'R', hand: u => [300, 176 - 20 * u], reach: { R: 1.5 }, armFront: 'R', tilt: 5 },
  // 컵 한 모금(오른손을 입으로)
  sip: { dur: 1.6, side: 'R', hand: u => [222, 252], reach: { R: 1.45 }, armFront: 'R', tilt: -4, look: [0, -0.2], ex: '_moSip' },
  // 주머니에 손 넣고 몸을 좌우로
  pocket: { dur: 2.4, both: u => [[116, 400], [284, 400]], sway: 6 }
};
E['_moSip'] = Object.assign({}, E['기본'], { mouth: 'M190 240 Q200 236 210 240', mouthFill: 'none' });
function moIdle(t, o = {}) {
  const sd = o.seed || 1, st = typeof o.base === 'string' ? P[o.base] : (o.base || MO_ST());
  // 무게 옮기기: 몸만 옆으로 몇 px, 발은 땅에 그대로(로컬 발 좌표를 반대로 민다)
  const sh = o.still ? 0 : 5 * Math.sin(t * 0.47 + sd * 1.7) + 2.4 * Math.sin(t * 1.13 + sd * 3.1);
  let dy = o.still ? 0 : 2 + 1.6 * Math.sin(t * 0.9 + sd);
  // 두리번: 1.5~3초마다 시선 목표가 바뀌고(0.1초에 휙), 고개는 0.12초 늦게 따라간다
  const lookAt = tt => { const seg = 1.5 + 1.6 * moH(sd, 7); const k = Math.floor((tt + sd * 3.3) / seg), u = ((tt + sd * 3.3) / seg) - k;
    const tgt = j => [(moH(sd, j) - 0.5) * 1.4 + (o.lookBias ? o.lookBias[0] : 0), (moH(sd + 9, j) - 0.6) * 0.6 + (o.lookBias ? o.lookBias[1] : 0)];
    const a = tgt(k - 1), b = tgt(k), m = clamp(u * seg / 0.1, 0, 1); return [lerp(a[0], b[0], m), lerp(a[1], b[1], m)]; };
  let look = lookAt(t), lag = lookAt(t - 0.12), turn = lag[0] * 0.32, tilt = lag[0] * -2, headDy = 0, ex = null, armFront = null, cross = false, reach = null;
  const bL = o.pocket ? [116, 400] : (o.hL || st.hL), bR = o.pocket ? [284, 400] : (o.hR || st.hR);   // 버릇이 없을 때 손 자리(주머니 · 컵 든 손 …)
  let hL = bL, hR = bR, fL = st.fL.slice(), fR = st.fR.slice();
  // 버릇: t0부터 every 간격으로 하나씩
  const F = o.fidgets || [];
  if (F.length) { const ev = o.every || [4, 7], t0 = o.t0 == null ? 1.2 : o.t0; let at = t0, i = 0;
    while (at < t + 0.01 && i < 40) { const name = F[i % F.length], fd = MO_FIDGET[name], d = fd.dur, a = at, b = at + d;
      if (t >= a - 0.2 && t <= b + 0.35) {
        const u = clamp((t - a) / d, 0, 1), env = Math.min(A2.actK(t, a, 0.32, { antic: 0.12, anticAmt: 0.08, over: 0.06, settle: 0.2 }), 1 - A2.actK(t, b - 0.05, 0.3, { antic: 0.05, anticAmt: 0.0, over: 0.0, settle: 0.1 }));
        const e = clamp(env, -0.1, 1.08);
        if (fd.hand) { const h = fd.hand(u, t); if (fd.side === 'R') hR = [lerp(bR[0], h[0], e), lerp(bR[1], h[1], e)]; else hL = [lerp(bL[0], h[0], e), lerp(bL[1], h[1], e)]; }
        if (fd.both) { const [l, r] = fd.both(u, t); hL = [lerp(bL[0], l[0], e), lerp(bL[1], l[1], e)]; hR = [lerp(bR[0], r[0], e), lerp(bR[1], r[1], e)]; }
        if (fd.foot) { fR[1] -= fd.foot(u, t) * clamp(e, 0, 1); fR[2] = -10 * clamp(e, 0, 1); }
        if (fd.heel) dy -= fd.heel(u, t) * clamp(e, 0, 1);
        if (fd.look) { look = [lerp(look[0], fd.look[0], clamp(e, 0, 1)), lerp(look[1], fd.look[1], clamp(e, 0, 1))]; }
        if (fd.tilt) tilt += fd.tilt * e; if (fd.headDy) headDy += fd.headDy * e;
        if (fd.cross && e > 0.5) cross = true; if (fd.armFront && e > 0.35) armFront = fd.armFront; if (fd.reach && e > 0.02) reach = fd.reach;
        if (fd.ex && e > 0.5) ex = fd.ex;
      }
      at = b + ev[0] + (ev[1] - ev[0]) * moH(sd, i + 31); i++; }
  }
  const pose = A2.pose({ hL, hR, fL: [fL[0] - sh, fL[1], fL[2] || 0], fR: [fR[0] - sh, fR[1], fR[2] || 0], dy, reach });
  return { dx: sh * (o.s || 1), pose, rot: sh * 0.22, look, turn, tilt, headDy, armFront, ex, crossArms: cross };
}

/* ---------- 말할 때 ----------
   env(tt) = 목소리 크기 0~1. 반환 { k(입 벌림), hand(박자 손 0~1), nod(고개 px), side } — 박자 손은 말의 강세에서 들렸다가 천천히 내려온다. */
function moTalk(t, env, o = {}) { const k = clamp(env(t), 0, 1);
  const sm = A2.follow(env, t, 2.2, 0.45, 0.9, 18), beat = clamp(A2.follow(tt => Math.max(0, env(tt) - 0.55) * 2.2, t, 1.4, 0.5, 1.2, 20), 0, 1);
  return { k, hand: beat, nod: -5 * sm, side: Math.floor((t + (o.seed || 0)) / 2.3) % 2 ? 'L' : 'R' }; }
// 박자 손을 자세에 섞는다: 손바닥을 펴서 가슴 앞으로
function moTalkPose(base, tk, s = 1) { const st = base || MO_ST(), h = tk.hand;
  const hR = tk.side === 'R' ? [lerp(st.hR[0], 278, h), lerp(st.hR[1], 318, h)] : st.hR, hL = tk.side === 'L' ? [lerp(st.hL[0], 122, h), lerp(st.hL[1], 318, h)] : st.hL;
  return A2.pose({ hL, hR, fL: st.fL, fR: st.fR, dy: st.dy || 0 }); }
// 말하는 입: 기본 표정에 입 모양만 바꾼 표정을 E에 등록하고 ex로 돌려준다(이름이 겹치지 않게 key)
function moMouth(key, base, k) { const name = '_mo' + key; E[name] = Object.assign({}, E[base] || E['기본'], { mouth: ell(200, 238, 10 + 4 * k, 3 + 14 * k), mouthFill: '#5A1E2A' }); return { expr: name, prev: name, k: 1, blink: 0 }; }
const moEx = n => ({ expr: n, prev: n, k: 1, blink: 0 });
// 가짜 목소리(소리 없는 시험용): 구간 [a, b] 동안 음절처럼 오르내린다
const moFakeVoice = (spans, seed = 1) => tt => { for (const [a, b] of spans) if (tt >= a && tt <= b) { const u = tt - a; return clamp((0.55 + 0.45 * Math.sin(u * 15 + seed)) * (0.65 + 0.35 * Math.sin(u * 3.3 + seed * 2)) * clamp(u / 0.08, 0, 1) * clamp((b - tt) / 0.1, 0, 1), 0, 1); } return 0; };
