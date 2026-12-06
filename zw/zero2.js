/* 제로의 세계 — 새 제로(긴 코트와 목도리). 운영자 2026-12-06: "코트로 가자"(char4 시안 2번).
   shorts/engine.js · zw/face2.js 뒤에 읽는다. 엔진 본체는 건드리지 않는다. 새 이름은 모두 z2 접두사(그리는 함수만 zero2).

   zero2(o)는 char(o)와 같은 자리에 쓴다: gfActor(zero2, {x, y, s, pose, ex, t, …}, 움직임)
   뼈대(어깨 · 엉덩이 · 목, 자세 표 P, walkPose, 표정 표 E)는 그대로 쓴다. 달라지는 것:
     - 살색 머리 + 귀 + 머리카락, 머리는 0.74배(목 기준), 목이 보인다
     - 코트 · 목도리 · 가방, 옷 색이 있는 굵은 팔다리(막대 위에 색 선 하나 더)
     - 다리는 엉덩이 아래로 1.15배(발이 땅에 닿게 몸 전체를 그만큼 올린다)
     - 얼굴은 작게: E의 눈 · 눈썹 · 입 모양을 제자리에서 줄여 그린다 → 예전 표정 이름이 모두 그대로 동작한다
       (눈과 같이 움직이는 층 fxEye — 눈 속 별 · 하트 · 하이라이트 — 는 그리지 않는다. 눈물 · 땀 · 볼은 그대로)
   char()와 같은 옵션: x y s sx sy rot lw pose ex expr t seed tilt look turn turnK headSq headDy still noBlink shiver sweat browW
                       holdL holdR handL handR handRotL handRotR armFront
   새 옵션: back(뒷모습) · pocket(두 손을 코트 주머니에) · scarf(0~1, 목도리에 턱 묻기) · sway(목도리 꼬리 각도 더하기, 도)
            coat · scarfC · pants · skin · hair(색) · noBag
   조용한 연기용 표정(c로 시작): c기본 · c꾹 · c읽기 · c뭉클 · c멋쩍.  말할 때 입: z2Talk('c기본', 소리 크기 0~1) */
const Z2 = { skin: '#F7DCC3', hair: '#3A2A22', coat: '#C9A26B', scarf: '#2F7F86', pants: '#3A3F4B', strap: '#6B4A36', boot: '#4A362B',
  HS: 0.74, HEADUP: 9, LEG: 1.15, EYE: 0.6, BROW: 0.74, BROWDY: 12, MOUTH: 0.74 };
const z2Dark = (c, k = 0.8) => '#' + [1, 3, 5].map(i => Math.round(parseInt(c.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const z2Pts = q => q.map(v => f1(v[0]) + ',' + f1(v[1])).join(' ');
const z2Tube = (q, col, win, wout) => `<polyline points="${z2Pts(q)}" fill="none" stroke="${INK}" stroke-width="${wout}" stroke-linecap="round" stroke-linejoin="round"/><polyline points="${z2Pts(q)}" fill="none" stroke="${col}" stroke-width="${win}" stroke-linecap="round" stroke-linejoin="round"/>`;
const z2Mix = (a, b, k) => a.map((v, i) => f1(v + (b[i] - v) * k));
/* 머리 위(기호 자리)와 손 위치: gfAbove · gfHand 대신 */
const z2Above = (x, y, s, dx = 0, dy = 0) => [x + dx * s, y - (505 - dy) * s];
const z2Hand = (x, y, s, h) => [x + (h[0] - 200) * s, y + (h[1] - 560 - (534 - 412) * (Z2.LEG - 1)) * s];

/* 조용한 연기용 표정. 좌표는 예전 얼굴 기준으로 적는다(zero2가 줄여 그린다) */
Object.assign(E, {
  'c기본': Object.assign(zEyes(12.5, 12.5), zSoftBrow(150), { mouth: 'M189 232 Q200 238 211 232', mouthFill: 'none' }),
  'c꾹': { eyeL: 'M150 192 Q165 206 180 192', eyeR: 'M220 192 Q235 206 250 192', eyeFill: 'none', eyeSW: 9, bL: [144, 156, 164, 146, 184, 144], bR: [216, 144, 236, 146, 256, 156], mouth: 'M190 236 L210 236', mouthFill: 'none' },
  'c읽기': Object.assign({ eyeL: 'M150 192 Q165 206 180 192', eyeR: 'M220 192 Q235 206 250 192', eyeFill: 'none', eyeSW: 9 }, zSoftBrow(152), { mouth: 'M189 231 Q200 240 211 231', mouthFill: 'none' }),
  'c뭉클': Object.assign({ eyeL: 'M150 199 Q165 181 180 199', eyeR: 'M220 199 Q235 181 250 199', eyeFill: 'none', eyeSW: 9 }, zSoftBrow(146), { mouth: 'M188 230 Q200 241 212 230', mouthFill: 'none', fxUnder: zBlush(0.5) }),
  'c멋쩍': Object.assign(zEyes(12.5, 12.5, 190, 10), { bL: [146, 152, 164, 147, 182, 151], bR: [218, 142, 238, 134, 256, 140], mouth: 'M194 235 L210 231', mouthFill: 'none', fxUnder: zBlush(0.38) })
});
const z2Talk = (base, k) => Object.assign({}, E[base] || E['c기본'], { mouth: ell(200, 238, 9 + 3 * k, 2 + 12 * k), mouthFill: MO });

function zero2(o) {
  const t = o.t || 0, seed = o.seed || 1;
  const ex = o.ex || { expr: o.expr || 'c기본', prev: o.expr || 'c기본', k: 1, blink: 0 };
  const e = E[ex.k > 0.5 ? ex.expr : ex.prev] || E['c기본'];
  const ea = E[ex.prev] || e, eb = E[ex.expr] || e;
  const bL = lp(ea.bL, eb.bL, ex.k), bR = lp(ea.bR, eb.bR, ex.k);
  let p = o.pose || '서기';
  if (typeof p === 'string') p = P[p];
  const s = o.s || 1, sx = o.sx || 1, sy = o.sy || 1, rot = o.rot || 0, lw = o.lw || 1;
  const skin = o.skin || Z2.skin, hair = o.hair || Z2.hair, coat = o.coat || Z2.coat, cd = z2Dark(coat), scC = o.scarfC || Z2.scarf, pants = o.pants || Z2.pants;
  const back = !!o.back;
  const breath = o.still ? 0 : Math.sin(t * 2.3 + seed) * 2.6;
  const tilt = (o.tilt || 0) + (o.still ? 0 : Math.sin(t * 1.1 + seed * 2) * 1.2);
  const blink = Math.max(ex.blink, o.noBlink ? 0 : naturalBlink(t, seed));
  const look = o.look || [0, 0];
  const sh = o.shiver ? Math.sin(t * 95) * 3 : 0;
  const S = `stroke="${INK}"`, SJ = `${S} stroke-linejoin="round"`;
  // 다리: 엉덩이 아래를 길게, 그만큼 몸 전체를 올린다
  const K = Z2.LEG, ly = y => 412 + (y - 412) * K, GY = (534 - 412) * (K - 1);
  const legL = p.legL.map(q => [q[0], ly(q[1])]), legR = p.legR.map(q => [q[0], ly(q[1])]);
  const fL = [p.fL[0], ly(p.fL[1]), p.fL[2]], fR = [p.fR[0], ly(p.fR[1]), p.fR[2]];
  // 팔: 주머니에 넣으면 팔 끝이 주머니로
  let armL = p.armL, armR = p.armR, hL = p.hL, hR = p.hR;
  if (o.pocket) { armL = [[146, 288], [126, 346], [146, 392]]; armR = [[254, 288], [274, 346], [254, 392]]; }
  // 걸을 때 코트 자락과 목도리 꼬리가 다리를 따라 조금 흔들린다
  const hem = clamp((p.legL[2][0] - p.legR[2][0] + 56) * 0.08, -9, 9);

  let h = `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(rot)}) scale(${s * sx} ${s * sy}) translate(-200 -560)">`;
  h += `<g transform="translate(0 ${f1(p.dy - GY)})">`;
  h += z2Tube(legL, pants, 18 * lw, 26 * lw) + z2Tube(legR, pants, 18 * lw, 26 * lw);
  const boot = f => `<ellipse cx="${f1(f[0])}" cy="${f1(f[1])}" rx="30" ry="15" fill="${Z2.boot}" ${S} stroke-width="6" transform="rotate(${f1(f[2])} ${f1(f[0])} ${f1(f[1])})"/>`;
  h += boot(fL) + boot(fR);
  h += `<g transform="translate(${sh} ${f1(-breath)})">`;
  // 목, 코트
  h += `<rect x="186" y="246" width="28" height="30" rx="6" fill="${skin}" ${S} stroke-width="6"/>`;
  h += `<path d="M134 262 Q200 246 266 262 L${f1(282 + hem)} 456 Q${f1(200 + hem)} 474 ${f1(118 + hem)} 456 Z" fill="${coat}" ${SJ} stroke-width="8"/>`;
  if (!back) {
    h += `<path d="M174 256 L200 322 L188 334 L158 278 Z" fill="${cd}" ${SJ} stroke-width="5"/><path d="M226 256 L200 322 L212 334 L242 278 Z" fill="${cd}" ${SJ} stroke-width="5"/>`;
    h += `<path d="M200 326 L${f1(200 + hem)} 466" fill="none" ${S} stroke-width="4" stroke-linecap="round" opacity=".5"/><circle cx="213" cy="362" r="5" fill="${cd}" ${S} stroke-width="3"/><circle cx="213" cy="404" r="5" fill="${cd}" ${S} stroke-width="3"/>`;
    if (!o.noBag) h += `<path d="M252 264 L140 428" fill="none" ${S} stroke-width="13" stroke-linecap="round"/><path d="M252 264 L140 428" fill="none" stroke="${Z2.strap}" stroke-width="7" stroke-linecap="round"/><rect x="104" y="414" width="50" height="42" rx="10" fill="${Z2.strap}" ${S} stroke-width="6"/><path d="M112 428 h34" fill="none" ${S} stroke-width="3" stroke-linecap="round" opacity=".45"/>`;
  } else {
    h += `<path d="M200 270 L${f1(200 + hem)} 466" fill="none" ${S} stroke-width="4" stroke-linecap="round" opacity=".45"/><path d="M176 372 h48" fill="none" ${S} stroke-width="5" stroke-linecap="round" opacity=".35"/>`;
    if (!o.noBag) h += `<path d="M148 264 L260 428" fill="none" ${S} stroke-width="13" stroke-linecap="round"/><path d="M148 264 L260 428" fill="none" stroke="${Z2.strap}" stroke-width="7" stroke-linecap="round"/><rect x="246" y="414" width="50" height="42" rx="10" fill="${Z2.strap}" ${S} stroke-width="6"/>`;
  }
  // 팔(코트 소매)
  h += z2Tube(armL, coat, 18 * lw, 26 * lw) + z2Tube(armR, coat, 18 * lw, 26 * lw);
  if (o.pocket && !back) h += `<path d="M130 384 L166 376 L170 404 L134 412 Z" fill="${cd}" ${SJ} stroke-width="5"/><path d="M270 384 L234 376 L230 404 L266 412 Z" fill="${cd}" ${SJ} stroke-width="5"/>`;

  // 머리: 목(200,280)을 축으로 기울고, 작게
  const hsq = o.headSq ? ` translate(200 280) scale(${f1(o.headSq[0] * 1000) / 1000} ${f1(o.headSq[1] * 1000) / 1000}) translate(-200 -280)` : '';
  h += `<g transform="rotate(${f1(tilt)} 200 280) translate(0 ${f1((o.headDy || 0) - Z2.HEADUP)})${hsq} translate(200 280) scale(${Z2.HS}) translate(-200 -280)">`;
  if (!back) h += `<path d="M92 176 Q82 252 122 270 L278 270 Q318 252 308 176 Z" fill="${hair}" ${SJ} stroke-width="6"/>`;
  h += `<circle cx="90" cy="190" r="17" fill="${skin}" ${S} stroke-width="6"/><circle cx="310" cy="190" r="17" fill="${skin}" ${S} stroke-width="6"/>`;
  h += `<ellipse cx="200" cy="170" rx="110" ry="110" fill="${skin}" ${S} stroke-width="8"/>`;
  const flick = `<path d="M214 48 Q230 22 254 30 Q238 38 238 56 Z" fill="${hair}" ${SJ} stroke-width="6"/>`;
  if (back) {
    h += `<path d="M84 200 Q72 50 200 42 Q328 50 316 200 Q312 250 270 266 Q200 280 130 266 Q88 250 84 200 Z" fill="${hair}" ${SJ} stroke-width="6"/>` + flick;
  } else {
    h += flick + `<path d="M84 190 Q70 50 200 42 Q330 50 316 190 Q314 160 300 146 Q270 118 236 128 Q200 96 150 132 Q112 138 100 168 Q92 178 84 190 Z" fill="${hair}" ${SJ} stroke-width="6"/><path d="M130 86 Q166 64 206 64" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".22"/>`;
    const turn = o.turn || 0;
    h += `<g transform="translate(${f1(turn * (o.turnK || 20))} 0)">`;
    if (e.fxUnder) h += typeof e.fxUnder === 'function' ? e.fxUnder(t, look) : e.fxUnder;
    if (e.blush) h += `<ellipse cx="146" cy="216" rx="16" ry="8" fill="#FF9BB0" opacity=".7"/><ellipse cx="254" cy="216" rx="16" ry="8" fill="#FF9BB0" opacity=".7"/>`;
    const by = 1 - 0.92 * blink, k = Z2.EYE;
    h += `<g transform="translate(${f1(look[0] * 6)} ${f1(look[1] * 4.5)}) translate(0 190) scale(1 ${f1(by * 100) / 100}) translate(0 -190)">`;
    const pl = e.whites ? ` transform="translate(${f1(look[0] * 8)} ${f1(look[1] * 6)})"` : '';
    for (const [cx, d] of [[165, e.eyeL], [235, e.eyeR]]) {
      h += `<g transform="translate(${cx} 190) scale(${k}) translate(${-cx} -190)">`;
      if (e.whites) h += `<circle cx="${cx}" cy="188" r="25" fill="#fff" ${S} stroke-width="7"/>`;
      h += `<path${pl} d="${d}" fill="${e.eyeFill}" ${S} stroke-width="${e.eyeSW}" stroke-linecap="round"/></g>`;
    }
    h += `</g>`;
    const bq = b => `M${f1(b[0])} ${f1(b[1])} Q${f1(b[2])} ${f1(b[3])} ${f1(b[4])} ${f1(b[5])}`;
    for (const [cx, b] of [[164, bL], [236, bR]]) h += `<g transform="translate(${cx} ${150 + Z2.BROWDY}) scale(${Z2.BROW}) translate(${-cx} -150)"><path d="${bq(b)}" fill="none" ${S} stroke-width="${o.browW || 9}" stroke-linecap="round"/></g>`;
    const mk = (ex.k < 1 ? 0.7 + 0.3 * ex.k : 1) * Z2.MOUTH;
    h += `<g transform="translate(200 235) scale(${f1(mk * 100) / 100}) translate(-200 -235)"><path d="${e.mouth}" fill="${e.mouthFill}" ${S} stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    if (e.fx) h += typeof e.fx === 'function' ? e.fx(t, look) : e.fx;
    if (e.sweat || o.sweat) { const sd = (t * 40) % 30; h += `<path d="M306 ${112 + sd * 0.4} Q292 ${138 + sd * 0.4} 306 ${148 + sd * 0.4} Q320 ${138 + sd * 0.4} 306 ${112 + sd * 0.4} Z" fill="#9ED8FF" ${S} stroke-width="5"/>`; }
    h += `</g>`;
  }
  h += `</g>`; // 머리

  // 목도리(머리보다 앞). scarf 0 → 1: 턱을 묻는다
  const sk = clamp(o.scarf || 0, 0, 1), sw = (o.sway || 0) + (o.still ? 0 : Math.sin(t * 1.6 + seed) * 2) - hem * 0.9;
  const A = [150, 262, 200, 290, 250, 262, 258, 284, 248, 298, 200, 318, 152, 298, 142, 284, 150, 262];
  const B = [140, 250, 200, 224, 260, 250, 270, 288, 250, 302, 200, 324, 150, 302, 130, 288, 140, 250];
  const m = z2Mix(A, B, sk);
  const band = `<path d="M${m[0]} ${m[1]} Q${m[2]} ${m[3]} ${m[4]} ${m[5]} Q${m[6]} ${m[7]} ${m[8]} ${m[9]} Q${m[10]} ${m[11]} ${m[12]} ${m[13]} Q${m[14]} ${m[15]} ${m[16]} ${m[17]} Z" fill="${scC}" ${SJ} stroke-width="6"/>`;
  if (back) h += band + `<g transform="rotate(${f1(-sw)} 206 296)"><path d="M214 292 L236 350 Q224 360 208 354 L196 298 Z" fill="${scC}" ${SJ} stroke-width="6"/><path d="M210 352 l-3 12 M220 354 l-1 12 M230 352 l2 12" fill="none" ${S} stroke-width="4" stroke-linecap="round"/></g>`;
  else h += `<g transform="rotate(${f1(sw)} 178 298)"><path d="M166 296 L158 372 Q172 382 188 374 L192 300 Z" fill="${scC}" ${SJ} stroke-width="6"/><path d="M162 372 l-2 13 M172 376 l0 13 M183 374 l2 13" fill="none" ${S} stroke-width="4" stroke-linecap="round"/></g>` + band + `<path d="M${f1(156 - 6 * sk)} ${f1(288 - 2 * sk)} Q200 ${f1(306 + 2 * sk)} ${f1(244 + 6 * sk)} ${f1(288 - 2 * sk)}" fill="none" ${S} stroke-width="3" stroke-linecap="round" opacity=".35"/>`;

  // 손과 쥔 물건(머리보다 앞)
  const fa = arm => { const q0 = arm[arm.length - 2], q1 = arm[arm.length - 1]; return Math.atan2(q1[1] - q0[1], q1[0] - q0[0]) * 180 / Math.PI; };
  const hold = (q, ang, pr) => !pr ? '' : typeof pr === 'string' ? `<g transform="translate(${f1(q[0])} ${f1(q[1])})">${pr}</g>` : `<g transform="translate(${f1(q[0])} ${f1(q[1])}) rotate(${f1(pr.follow ? ang : (pr.rot || 0))})">${pr.svg}</g>`;
  if (!o.pocket) {
    h += hold(hL, fa(armL), o.holdL) + hold(hR, fa(armR), o.holdR);
    if (o.armFront) for (const kk of ['L', 'R']) if (o.armFront.includes(kk)) h += z2Tube((kk === 'L' ? armL : armR).slice(-2), coat, 18 * lw, 26 * lw);
    const hand = q => `<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="16" fill="${skin}" ${S} stroke-width="6"/>`;
    const shape = (kind, q, ang, side) => handShape(kind, q, ang, side).replace(/fill="#fff"/g, `fill="${skin}"`);
    const hrL = o.handRotL != null ? o.handRotL : fa(armL), hrR = o.handRotR != null ? o.handRotR : fa(armR);
    h += (o.handL ? shape(o.handL, hL, hrL, -1) : hand(hL)) + (o.handR ? shape(o.handR, hR, hrR, 1) : hand(hR));
  }
  h += `</g></g></g>`;
  return h;
}
