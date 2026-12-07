/* 제로의 세계 — 새 얼굴(2026-12-06). 제로 = 긴 코트와 목도리(운영자 "코트로 가자", char4 시안 2번), 다른 인물도 같은 뼈대로(운영자 "다른 인물들도 해줘").
   shorts/engine.js · zw/face2.js 뒤에 읽는다. 엔진 본체는 건드리지 않는다. 새 이름은 모두 z2 접두사(그리는 함수만 zero2 · zero2w).

   인물 함수는 모두 char(o)와 같은 자리에 쓴다: gfActor(zero2, {x, y, s, pose, ex, t, …}, 움직임)
     zero2(코트) · zero2w(사무실: 니트 조끼 + 사원증) · z2Boss(팀장) · z2Seoyun(서윤) · z2Taeho(태호) · z2Mom(엄마)
     z2Doc(박사) · z2Grandpa(할아버지) · z2Grandma(할머니) · z2Extra(0~3)(동료 · 지나가는 사람)
   뼈대(어깨 · 엉덩이 · 목, 자세 표 P, walkPose, 표정 표 E)는 그대로 쓴다. 달라지는 것:
     - 살색 머리 + 귀 + 머리카락, 머리는 0.74배(목 기준), 목이 보인다
     - 옷 색이 있는 굵은 팔다리(막대 위에 색 선 하나 더), 다리는 엉덩이 아래로 1.15배(발이 땅에 닿게 몸 전체를 그만큼 올린다)
     - 얼굴은 작게: E의 눈 · 눈썹 · 입 모양을 제자리에서 줄여 그린다 → 예전 표정 이름이 모두 그대로 동작한다
       (눈과 같이 움직이는 층 fxEye — 눈 속 별 · 하트 · 하이라이트 — 는 그리지 않는다. 눈물 · 땀 · 볼은 그대로)
   char()와 같은 옵션: x y s sx sy rot lw pose ex expr t seed tilt look turn turnK headSq headDy still noBlink shiver sweat browW
                       holdL holdR handL handR handRotL handRotR armFront
   움직임 옵션: back(뒷모습) · pocket(두 손을 주머니에) · cross(팔짱) · behind(뒷짐) · scarf(0~1, 목도리에 턱 묻기) · sway(목도리 꼬리 각도 더하기, 도)
   생김새 옵션(인물 표 Z2_CAST에 들어 있고, 부를 때 덮어쓸 수 있다):
     outfit 'coat' | 'suit' | 'shirt' | 'vest' | 'knit' | 'cardi' | 'puffer' | 'lab' · coat(겉옷 색) · inner(안쪽 옷 색) · sleeveC · pants · shoe
     hairStyle 'swept' | 'side' | 'bob' | 'perm' | 'short' | 'thin' | 'bun' | 'pony' | 'wave' · hair(색) · temple(옆머리 새치 색) · skin · pin(핀 · 머리끈 색)
     hat 'gat'(갓) · beard(턱수염 색) · robe(도포 여밈) · sash(허리끈 색) · hemY(긴 옷 자락 높이) · sleeveW(소매 굵기)
     scarfOn · scarfC · bag · tie(색) · bow(색) · lanyard(줄 색) · apron(색) · pen · collar 'round'(둥근 깃) · ribbon(색) · skirt(색) · skirtLen · slim(여자 몸: 좁은 어깨 · 들어간 허리 · 긴 다리) · crop(윗옷이 허리에서 끝남) · figure: false(허리선 없이)
     build { tx, ty, K }(몸 비율: 어깨 폭 · 몸통 길이 · 다리 길이. slim이면 Z2.SLIM)
     덧그림 훅(2026-12-07): 표정의 eye1(cx, t, sg) — 눈마다 · faceOn(얼굴 · 머리 로컬, 얼굴과 같이 돎) · headOn(머리 로컬, 모자 뒤) · bodyOn(몸 로컬, 머리 앞에 그리기 전) — 문자열 또는 (t, back, o) 함수. 철학자 도감 zw/sages.js가 쓴다
     glasses 'round' | 'square' · stache(색) · lash(속눈썹 선 + 눈빛) · shine(눈빛만) · pretty(홍채 · 눈빛 · 꼬리 올라간 속눈썹) · iris(색) · lip(입술 색) · faceRx · faceRy · eyeK · eyeDy · browK · browDy · browC · mouthK · mouthDy · cheek(true 또는 진하기) · earring(색) · wrinkle 'brow' | 'smile' | 'old' · hs(머리 크기) · wide(어깨 넓이 더하기) · k(키 배율, 인물 표에서만)
   조용한 연기용 표정(c로 시작): c기본 · c꾹 · c읽기 · c뭉클 · c멋쩍.  말할 때 입: z2Talk('c기본', 소리 크기 0~1) */
const Z2 = { skin: '#F7DCC3', hair: '#3A2A22', coat: '#C9A26B', scarf: '#2F7F86', pants: '#3A3F4B', strap: '#6B4A36', boot: '#4A362B', shirt: '#F6F4EE',
  HS: 0.74, HEADUP: 9, LEG: 1.15, EYE: 0.6, BROW: 0.74, BROWDY: 12, MOUTH: 0.74,
  SLIM: { tx: 0.84, ty: 0.8, K: 1.5 } };   // 젊은 여자 인물의 몸: 어깨 폭 · 몸통 길이 배율(어깨선 기준), 다리 길이 배율
const z2Dark = (c, k = 0.8) => '#' + [1, 3, 5].map(i => Math.round(parseInt(c.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const z2Pts = q => q.map(v => f1(v[0]) + ',' + f1(v[1])).join(' ');
const z2Tube = (q, col, win, wout) => `<polyline points="${z2Pts(q)}" fill="none" stroke="${INK}" stroke-width="${wout}" stroke-linecap="round" stroke-linejoin="round"/><polyline points="${z2Pts(q)}" fill="none" stroke="${col}" stroke-width="${win}" stroke-linecap="round" stroke-linejoin="round"/>`;
const z2Line = (q, col, w) => `<polyline points="${z2Pts(q)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const z2Leg = (q, col, w1, w2) => { const a = [q[0], q[1]], b = [q[1], q[2]]; return z2Line(a, INK, w1 + 8) + z2Line(b, INK, w2 + 8) + z2Line(a, col, w1) + z2Line(b, col, w2); };   // 위는 굵고 아래는 가는 다리
const z2Mix = (a, b, k) => a.map((v, i) => f1(v + (b[i] - v) * k));
/* 머리 위(기호 자리)와 손 위치: gfAbove · gfHand 대신. 키 배율이 있는 인물은 s에 Z2_CAST.이름.k를 곱해서 넘긴다 */
const z2Above = (x, y, s, dx = 0, dy = 0) => [x + dx * s, y - (505 - dy) * s];
const z2Hand = (x, y, s, h) => [x + (h[0] - 200) * s, y + (h[1] - 560 - (534 - 412) * (Z2.LEG - 1)) * s];

/* 조용한 연기용 표정. 좌표는 예전 얼굴 기준으로 적는다(z2Person이 줄여 그린다) */
Object.assign(E, {
  'c기본': Object.assign(zEyes(12.5, 12.5), zSoftBrow(150), { mouth: 'M189 232 Q200 238 211 232', mouthFill: 'none' }),
  'c꾹': { eyeL: 'M150 192 Q165 206 180 192', eyeR: 'M220 192 Q235 206 250 192', eyeFill: 'none', eyeSW: 9, bL: [144, 156, 164, 146, 184, 144], bR: [216, 144, 236, 146, 256, 156], mouth: 'M190 236 L210 236', mouthFill: 'none' },
  'c읽기': Object.assign({ eyeL: 'M150 192 Q165 206 180 192', eyeR: 'M220 192 Q235 206 250 192', eyeFill: 'none', eyeSW: 9 }, zSoftBrow(152), { mouth: 'M189 231 Q200 240 211 231', mouthFill: 'none' }),
  'c뭉클': Object.assign({ eyeL: 'M150 199 Q165 181 180 199', eyeR: 'M220 199 Q235 181 250 199', eyeFill: 'none', eyeSW: 9 }, zSoftBrow(146), { mouth: 'M188 230 Q200 241 212 230', mouthFill: 'none', fxUnder: zBlush(0.5) }),
  'c멋쩍': Object.assign(zEyes(12.5, 12.5, 190, 10), { bL: [146, 152, 164, 147, 182, 151], bR: [218, 142, 238, 134, 256, 140], mouth: 'M194 235 L210 231', mouthFill: 'none', fxUnder: zBlush(0.38) })
});
const z2Talk = (base, k) => Object.assign({}, E[base] || E['c기본'], { mouth: ell(200, 238, 9 + 3 * k, 2 + 12 * k), mouthFill: MO });

/* ---------- 머리 모양. 머리 로컬 좌표(얼굴 원 중심 200,170 반지름 110, 귀 90·310,190). (색, t, o) → { behind, front, back } ---------- */
const z2SJ = `stroke="${INK}" stroke-linejoin="round"`;
const z2Hp = (d, c, w = 6) => `<path d="${d}" fill="${c}" ${z2SJ} stroke-width="${w}"/>`;
const z2Ln = (d, w = 4, op = 0.3) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" opacity="${op}"/>`;
const Z2_FRINGE = 'M84 174 Q72 52 200 44 Q328 52 316 174 Q312 132 286 112 Q268 136 248 120 Q234 144 216 124 Q200 146 184 124 Q166 144 152 120 Q132 136 114 112 Q88 132 84 174 Z';   // 가볍게 내린 앞머리
const z2Wisp = c => z2Hp('M92 164 Q82 208 93 250 Q98 216 99 180 Z', c, 5) + z2Hp('M308 164 Q318 208 307 250 Q302 216 301 180 Z', c, 5);                                                              // 귀 앞 잔머리
const z2Ring = `<path d="M120 96 Q200 58 280 96" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".28"/>`;                                                           // 머리 윤기
const z2Shine = `<path d="M130 86 Q166 64 206 64" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".22"/>`;
const Z2_HAIR = {
  // 제로: 옆으로 넘긴 머리 + 삐침 한 가닥
  swept: c => { const flick = z2Hp('M214 48 Q230 22 254 30 Q238 38 238 56 Z', c); return {
    behind: z2Hp('M92 176 Q82 252 122 270 L278 270 Q318 252 308 176 Z', c),
    front: flick + z2Hp('M84 190 Q70 50 200 42 Q330 50 316 190 Q314 160 300 146 Q270 118 236 128 Q200 96 150 132 Q112 138 100 168 Q92 178 84 190 Z', c) + z2Shine,
    back: z2Hp('M84 200 Q72 50 200 42 Q328 50 316 200 Q312 250 270 266 Q200 280 130 266 Q88 250 84 200 Z', c) + flick }; },
  // 팀장: 가르마 탄 짧고 단정한 머리, 이마가 넓다. o.temple = 옆머리 새치
  side: (c, t, o) => ({
    behind: '',
    front: z2Hp('M88 180 Q74 54 200 46 Q326 54 312 180 Q308 140 290 122 Q250 98 198 106 Q168 90 136 110 Q104 130 88 180 Z', c) + z2Ln('M182 104 Q174 78 186 54', 4, 0.3) + z2Shine +
      (o.temple ? `<path d="M93 172 Q94 142 114 122 L113 146 Q103 158 99 178 Z" fill="${o.temple}"/><path d="M307 172 Q306 142 286 122 L287 146 Q297 158 301 178 Z" fill="${o.temple}"/>` : ''),
    back: z2Hp('M86 196 Q72 50 200 44 Q328 50 314 196 Q310 232 276 246 Q200 258 124 246 Q90 232 86 196 Z', c) +
      (o.temple ? `<path d="M96 208 Q100 230 126 240 L130 226 Q110 220 104 204 Z" fill="${o.temple}"/><path d="M304 208 Q300 230 274 240 L270 226 Q290 220 296 204 Z" fill="${o.temple}"/>` : '') }),
  // 서윤: 옆 가르마 중단발. 한쪽은 얼굴선을 따라 내려오고 끝이 안으로 말린다, 다른 쪽은 귀 뒤로 넘겨 핀으로 고정
  bob: (c, t, o) => ({
    behind: z2Hp('M66 170 Q54 40 200 34 Q346 40 334 170 Q346 240 322 280 Q296 304 262 290 Q280 270 272 236 L128 236 Q120 270 138 290 Q104 304 78 280 Q54 240 66 170 Z', z2Dark(c, 0.88)),
    front: z2Hp('M66 172 Q54 40 200 34 Q346 40 334 172 Q322 160 306 150 Q290 110 238 88 Q176 100 134 146 Q114 172 110 214 Q104 256 118 288 Q88 274 74 232 Q64 200 66 172 Z', c) +
      z2Ln('M232 82 Q168 92 124 140 Q102 170 98 220', 4, 0.2) + z2Ring +
      (o.pin === false ? '' : `<g transform="translate(290 132) rotate(52)"><rect x="-17" y="-6" width="34" height="12" rx="6" fill="${o.pin || '#F2C14E'}" ${z2SJ} stroke-width="4"/></g>`),
    back: z2Hp('M66 176 Q54 40 200 34 Q346 40 334 176 Q346 244 322 282 Q294 304 262 294 Q200 304 138 294 Q106 304 78 282 Q54 244 66 176 Z', c) + z2Ln('M150 120 Q144 200 154 282 M250 120 Q256 200 246 282', 4, 0.2) + z2Ring }),
  // 엄마: 짧은 파마머리
  perm: c => ({
    behind: z2Hp('M80 178 Q54 214 84 244 Q94 264 120 256 L280 256 Q306 264 316 244 Q346 214 320 178 Z', c),
    front: z2Hp('M80 192 Q58 158 82 132 Q66 94 104 78 Q110 44 152 48 Q178 22 214 40 Q252 24 270 54 Q308 52 310 94 Q340 114 320 148 Q338 174 320 194 Q312 156 284 142 Q254 154 226 138 Q198 156 170 140 Q142 154 118 144 Q96 158 80 192 Z', c) +
      z2Ln('M128 88 q14 -13 28 0 M194 68 q14 -13 28 0 M252 94 q12 -11 24 2', 4, 0.28),
    back: z2Hp('M80 192 Q58 158 82 132 Q66 94 104 78 Q110 44 152 48 Q178 22 214 40 Q252 24 270 54 Q308 52 310 94 Q340 114 320 148 Q338 174 320 194 Q338 228 312 248 Q296 272 262 264 Q232 282 200 268 Q168 282 138 264 Q104 272 88 248 Q62 228 80 192 Z', c) +
      z2Ln('M128 100 q14 -13 28 0 M194 80 q14 -13 28 0 M252 106 q12 -11 24 2 M150 180 q14 -13 28 0 M214 196 q14 -13 28 0', 4, 0.28) }),
  // 태호: 짧게 깎은 머리, 앞머리가 살짝 선다
  short: c => ({
    behind: '',
    front: z2Hp('M90 172 Q80 56 200 50 Q320 56 310 172 Q304 132 278 118 L264 100 L250 116 L234 96 L218 114 L200 96 L184 116 Q142 108 120 124 Q98 138 90 172 Z', c) + z2Shine,
    back: z2Hp('M88 192 Q76 52 200 46 Q324 52 312 192 Q308 228 276 242 Q200 252 124 242 Q92 228 88 192 Z', c) }),
  // 박사 · 할아버지: 벗겨진 정수리 + 흰 옆머리 + 머리카락 두 가닥
  thin: c => ({
    behind: '',
    front: z2Hp('M92 216 Q60 198 68 156 Q74 126 98 114 Q96 150 106 186 Q104 206 92 216 Z', c) + z2Hp('M308 216 Q340 198 332 156 Q326 126 302 114 Q304 150 294 186 Q296 206 308 216 Z', c) +
      `<path d="M176 64 q10 -16 24 -3 M206 60 q10 -16 24 -3" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
    back: z2Hp('M84 178 Q78 150 94 128 Q200 176 306 128 Q322 150 316 178 Q316 234 276 252 Q200 264 124 252 Q84 234 84 178 Z', c) }),
  // 할머니: 가운데 가르마 + 쪽 찐 머리
  bun: c => ({
    behind: `<circle cx="200" cy="50" r="38" fill="${c}" ${z2SJ} stroke-width="6"/>`,
    front: z2Hp('M86 178 Q78 56 200 50 Q322 56 314 178 Q302 112 214 98 L200 122 L186 98 Q98 112 86 178 Z', c) + z2Shine,
    back: z2Hp('M84 196 Q72 50 200 44 Q328 50 316 196 Q312 240 272 256 Q200 268 128 256 Q88 240 84 196 Z', c) + `<circle cx="200" cy="112" r="42" fill="${c}" ${z2SJ} stroke-width="6"/>` +
      `<path d="M158 84 L246 138" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M158 84 L246 138" fill="none" stroke="#C9A26B" stroke-width="4" stroke-linecap="round"/>` }),
  // 동료: 높이 묶은 머리(한 박자 늦게 흔들린다) + 옆으로 넘긴 앞머리 + 귀 앞 잔머리 + 머리끈
  pony: (c, t, o) => { const a = f1(Math.sin(t * 3.2 + (o.seed || 1)) * 7), tie = o.pin || '#F28FA0'; return {
    behind: `<g transform="rotate(${a} 300 90)">${z2Hp('M284 74 Q366 50 392 132 Q408 222 368 290 Q352 318 326 306 Q352 288 350 262 Q356 220 334 168 Q316 126 282 108 Z', z2Dark(c, 0.88))}${z2Ln('M346 122 Q374 184 358 250', 4, 0.2)}</g>`,
    front: z2Wisp(c) + z2Hp('M84 176 Q72 52 200 44 Q328 52 316 176 Q314 162 306 150 Q290 110 238 88 Q178 100 138 142 Q120 160 112 186 Q100 172 92 178 Q86 178 84 176 Z', c) + z2Ln('M232 82 Q172 92 130 134', 4, 0.2) + z2Ring +
      `<ellipse cx="298" cy="88" rx="16" ry="21" fill="${tie}" ${z2SJ} stroke-width="5"/>`,
    back: z2Hp('M84 196 Q70 46 200 40 Q330 46 316 196 Q312 236 276 250 Q200 262 124 250 Q88 236 84 196 Z', c) + z2Ring +
      `<g transform="rotate(${a} 200 96)">${z2Hp('M180 92 Q200 74 220 92 Q244 196 212 292 Q200 304 188 292 Q156 196 180 92 Z', c)}</g><ellipse cx="200" cy="94" rx="24" ry="14" fill="${tie}" ${z2SJ} stroke-width="5"/>` }; },
  // 동료: 어깨를 덮는 굵은 웨이브 + 옆 가르마
  wave: c => ({
    behind: z2Hp('M68 170 Q54 40 200 34 Q346 40 332 170 Q350 212 334 250 Q354 288 330 324 Q300 344 274 322 Q292 292 276 240 L124 240 Q108 292 126 322 Q100 344 70 324 Q46 288 66 250 Q50 212 68 170 Z', z2Dark(c, 0.88)) + z2Ln('M90 236 Q80 268 96 300 M310 236 Q320 268 304 300', 4, 0.2),
    front: z2Hp('M68 172 Q54 40 200 34 Q346 40 332 172 Q322 158 306 140 Q288 108 238 88 Q178 100 136 144 Q114 170 108 214 Q104 250 118 282 Q92 268 78 236 Q66 206 68 172 Z', c) + z2Ln('M232 82 Q168 92 124 140 Q102 170 98 222', 4, 0.2) + z2Ring,
    back: z2Hp('M66 176 Q52 40 200 34 Q348 40 334 176 Q352 220 334 256 Q354 294 328 326 Q200 350 72 326 Q46 294 66 256 Q48 220 66 176 Z', c) + z2Ln('M132 150 Q120 210 138 262 Q126 292 140 322 M268 150 Q280 210 262 262 Q274 292 260 322 M200 130 Q192 220 204 330', 4, 0.2) + z2Ring })
};

/* 갓(머리 로컬 좌표). hat: 'gat' — 머리와 같이 기울고 움직인다 */
const Z2_GAT_STRAP = `<path d="M100 104 Q84 210 168 270 M300 104 Q316 210 232 270" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" opacity=".75"/>`;
const Z2_GAT = `<ellipse cx="200" cy="86" rx="198" ry="36" fill="#2A2A30" fill-opacity=".8" stroke="${INK}" stroke-width="7"/>` +
  `<path d="M146 86 L158 -30 Q200 -42 242 -30 L254 86 Q200 102 146 86 Z" fill="#2A2A30" ${z2SJ} stroke-width="7"/><path d="M149 66 Q200 82 251 66" fill="none" stroke="#5E5E6A" stroke-width="6" stroke-linecap="round"/>` +
  `<path d="M170 -8 Q168 30 164 54" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".18"/>`;

function z2Person(o) {
  const t = o.t || 0, seed = o.seed || 1;
  const ex = o.ex || { expr: o.expr || 'c기본', prev: o.expr || 'c기본', k: 1, blink: 0 };
  const e = E[ex.k > 0.5 ? ex.expr : ex.prev] || E['c기본'];
  const ea = E[ex.prev] || e, eb = E[ex.expr] || e;
  const bL = lp(ea.bL, eb.bL, ex.k), bR = lp(ea.bR, eb.bR, ex.k);
  let p = o.pose || '서기';
  if (typeof p === 'string') p = P[p];
  const s = o.s || 1, sx = o.sx || 1, sy = o.sy || 1, rot = o.rot || 0, lw = o.lw || 1;
  const kind = o.outfit || 'coat', W = o.wide || 0, long = kind === 'coat' || kind === 'lab', back = !!o.back;
  const skin = o.skin || Z2.skin, hair = o.hair || Z2.hair, coat = o.coat || Z2.coat, cd = z2Dark(coat, kind === 'lab' ? 0.9 : 0.8), scC = o.scarfC || Z2.scarf, pants = o.pants || Z2.pants;
  const inner = o.inner || Z2.shirt, slv = o.sleeveC || (kind === 'vest' ? inner : coat), shoe = o.shoe || Z2.boot, HS = o.hs || Z2.HS;
  const scarfOn = o.scarfOn != null ? o.scarfOn : kind === 'coat', bag = o.bag != null ? o.bag : (kind === 'coat' && !o.noBag);
  const breath = o.still ? 0 : Math.sin(t * 2.3 + seed) * 2.6;
  const tilt = (o.tilt || 0) + (o.still ? 0 : Math.sin(t * 1.1 + seed * 2) * 1.2);
  const blink = Math.max(ex.blink, o.noBlink ? 0 : naturalBlink(t, seed));
  const look = o.look || [0, 0];
  const sh = o.shiver ? Math.sin(t * 95) * 3 : 0;
  const S = `stroke="${INK}"`, SJ = `${S} stroke-linejoin="round"`;
  // 다리: 엉덩이 아래를 길게, 그만큼 몸 전체를 올린다
  // 몸 비율(build): 어깨선(y 262)을 기준으로 몸통을 좁히고 줄인 만큼 다리를 늘인다. 기본은 1 · 1 · 1.15
  const B = o.build || (o.slim ? Z2.SLIM : null), btx = B ? B.tx : 1, bty = B ? B.ty : 1, K = B ? B.K : Z2.LEG;
  const TX = x => 200 + (x - 200) * btx, TY = y => 262 + (y - 262) * bty, hipY = TY(412), ly = y => hipY + (y - 412) * K, GY = ly(534) - 534;
  const legL = p.legL.map(q => [TX(q[0]), ly(q[1])]), legR = p.legR.map(q => [TX(q[0]), ly(q[1])]);
  const fL = [TX(p.fL[0]), ly(p.fL[1]), p.fL[2]], fR = [TX(p.fR[0]), ly(p.fR[1]), p.fR[2]];
  const tg = B ? `<g transform="translate(200 262) scale(${btx} ${bty}) translate(-200 -262)">` : '', tge = B ? '</g>' : '';   // 몸통에 그리는 것들을 같은 비율로
  // 팔: 주머니 · 팔짱 · 뒷짐이면 팔 끝이 정해진 자리로 가고 손은 그리지 않는다
  let armL = p.armL, armR = p.armR, hL = p.hL, hR = p.hR, hands = true;
  if (o.pocket) { armL = [[146, 288], [126, 346], [146, 392]]; armR = [[254, 288], [274, 346], [254, 392]]; hands = false; }
  else if (o.cross) { armL = [[148, 286], [124, 338], [222, 336]]; armR = [[252, 286], [276, 338], [180, 350]]; hands = false; }
  else if (o.behind) { armL = [[148, 286], [128, 342], [178, 400]]; armR = [[252, 286], [272, 342], [222, 400]]; hands = false; }
  if (B) { const tp = q => [TX(q[0]), TY(q[1])]; armL = armL.map(tp); armR = armR.map(tp); hL = tp(hL); hR = tp(hR); }
  // 걸을 때 옷자락과 목도리 꼬리가 다리를 따라 조금 흔들린다
  const hem = clamp((p.legL[2][0] - p.legR[2][0] + 56) * 0.08, -9, 9), hx = long ? hem : hem * 0.4;

  let h = `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(rot)}) scale(${s * sx} ${s * sy}) translate(-200 -560)">`;
  h += `<g transform="translate(0 ${f1(p.dy - GY)})">`;
  const lgw = o.slim ? 13 : 18;
  h += B ? z2Leg(legL, pants, 15 * lw, 12 * lw) + z2Leg(legR, pants, 15 * lw, 12 * lw) : z2Tube(legL, pants, lgw * lw, (lgw + 8) * lw) + z2Tube(legR, pants, lgw * lw, (lgw + 8) * lw);
  const boot = f => `<ellipse cx="${f1(f[0])}" cy="${f1(f[1])}" rx="${o.slim ? 22 : 30}" ry="${o.slim ? 11 : 15}" fill="${shoe}" ${S} stroke-width="6" transform="rotate(${f1(f[2])} ${f1(f[0])} ${f1(f[1])})"/>`;
  h += boot(fL) + boot(fR);
  if (o.skirt) { const kw = B ? 0.84 : 1, hi = !!B && !!o.crop, top = hi ? TY(372) : hipY - 10, wt = hi ? 33 : 48 * kw, wb = (hi ? 82 : 74) * kw, sl = o.skirtLen || (ly(470) + (B ? -8 : 9)), sv = hem * 0.9, my = top + (sl - top) * 0.28;
    // 치마: 허리(또는 윗옷 자락 아래)에서 무릎 언저리까지. 여자 몸이면 옆선이 둥글게 퍼진다. 옷자락처럼 걸음을 따라 흔들린다
    h += `<path d="M${f1(200 - wt)} ${f1(top)} L${f1(200 + wt)} ${f1(top)} ` + (B ? `Q${f1(200 + wb * 0.94)} ${f1(my)} ${f1(200 + wb + sv)} ${f1(sl)}` : `L${f1(200 + wb + sv)} ${f1(sl)}`) + ` Q${f1(200 + sv)} ${f1(sl + 14)} ${f1(200 - wb + sv)} ${f1(sl)} ` + (B ? `Q${f1(200 - wb * 0.94)} ${f1(my)} ${f1(200 - wt)} ${f1(top)}` : '') + ` Z" fill="${o.skirt}" ${SJ} stroke-width="7"/>` +
      z2Ln(`M${f1(200 - wt * 0.45)} ${f1(top + 26)} L${f1(200 - wb * 0.46 + sv)} ${f1(sl + 2)} M200 ${f1(top + 26)} L${f1(200 + sv)} ${f1(sl + 8)} M${f1(200 + wt * 0.45)} ${f1(top + 26)} L${f1(200 + wb * 0.46 + sv)} ${f1(sl + 2)}`, 4, 0.26); }
  h += `<g transform="translate(${sh} ${f1(-breath)})">`;
  // 목
  h += B ? `<rect x="189" y="240" width="22" height="38" rx="6" fill="${skin}" ${S} stroke-width="6"/>` : `<rect x="186" y="246" width="28" height="30" rx="6" fill="${skin}" ${S} stroke-width="6"/>`;
  const sw = o.sleeveW || (kind === 'puffer' ? 23 : o.slim ? 13 : 18), so = sw + 8;
  const sleeves = z2Tube(armL, slv, sw * lw, so * lw) + z2Tube(armR, slv, sw * lw, so * lw);
  const hid = (o.behind && !back) || (o.cross && back);   // 팔이 몸에 가려지는 경우: 몸보다 먼저 그린다
  if (hid) h += sleeves;
  // 몸통
  const hemY = o.hemY || (kind === 'coat' ? 456 : 450);
  const shl = (xl, xr) => `M${xl} 280 Q${xl} 261 ${xl + 20} 257 Q200 246 ${xr - 20} 257 Q${xr} 261 ${xr} 280`;   // 둥근 어깨
  let bp = long ? `${shl(134 - W, 266 + W)} L${f1(282 + W + hx)} ${hemY} Q${f1(200 + hx)} ${hemY + 18} ${f1(118 - W + hx)} ${hemY} Z`
    : kind === 'suit' ? `${shl(132 - W, 268 + W)} L${f1(276 + W + hx)} 430 Q${f1(200 + hx)} 444 ${f1(124 - W + hx)} 430 Z`
    : kind === 'puffer' ? `${shl(130 - W, 270 + W)} Q${288 + W} 344 ${f1(276 + W + hx)} 428 Q${f1(200 + hx)} 442 ${f1(124 - W + hx)} 428 Q${112 - W} 344 ${130 - W} 280 Z`
    : `${shl(138 - W, 262 + W)} L${f1(270 + W + hx)} 424 Q${f1(200 + hx)} 436 ${f1(130 - W + hx)} 424 Z`;
  // 여자 몸(build가 있을 때): 어깨에서 허리로 들어갔다가 자락에서 다시 퍼진다. crop이면 윗옷이 허리에서 끝난다(치마가 허리에서 시작)
  const fem = !!B && kind !== 'puffer' && o.figure !== false;
  let hy = long ? hemY : kind === 'suit' ? 430 : 424;
  if (fem) { const xl = (long ? 134 : kind === 'suit' ? 132 : 138) - W, xr = 400 - xl, wl = xl + 17, wr = xr - 17, up = `C${xr + 4} 314 ${xr - 19} 344 ${wr} 372`, dn = `C${xl + 19} 344 ${xl - 4} 314 ${xl} 280 Z`;
    if (o.crop && !long) { hy = 384; bp = `${shl(xl, xr)} ${up} L${wr + 1} ${hy} Q200 ${hy + 10} ${wl - 1} ${hy} L${wl} 372 ${dn}`; }
    else { const hw = xr - 200 + (long ? 14 : -3), m = f1((372 + hy) / 2);
      bp = `${shl(xl, xr)} ${up} Q${wr + 2} ${m} ${f1(200 + hw + hx)} ${hy} Q${f1(200 + hx)} ${hy + 14} ${f1(200 - hw + hx)} ${hy} Q${wl - 2} ${m} ${wl} 372 ${dn}`; } }
  h += tg + `<path d="${bp}" fill="${coat}" ${SJ} stroke-width="${B ? 9 : 8}"/>`;
  const vneck = d => `<path d="M176 256 Q200 250 224 256 L200 ${d} Z" fill="${inner}" ${SJ} stroke-width="5"/>`;
  const wings = `<path d="M176 256 L191 277 L200 263 Z" fill="${inner}" ${SJ} stroke-width="5"/><path d="M224 256 L209 277 L200 263 Z" fill="${inner}" ${SJ} stroke-width="5"/>`;
  const tie = tc => !tc ? '' : `<path d="M196 274 L204 274 L209 316 L200 328 L191 316 Z" fill="${tc}" ${SJ} stroke-width="4"/><path d="M193 263 L207 263 L204 276 L196 276 Z" fill="${tc}" ${SJ} stroke-width="4"/>`;
  const bow = bc => !bc ? '' : `<path d="M200 270 L183 261 L183 281 Z" fill="${bc}" ${SJ} stroke-width="4"/><path d="M200 270 L217 261 L217 281 Z" fill="${bc}" ${SJ} stroke-width="4"/><circle cx="200" cy="270" r="5.5" fill="${bc}" ${S} stroke-width="3"/>`;
  const lapels = d => `<path d="M174 256 L200 ${d} L188 ${d + 12} L158 278 Z" fill="${cd}" ${SJ} stroke-width="5"/><path d="M226 256 L200 ${d} L212 ${d + 12} L242 278 Z" fill="${cd}" ${SJ} stroke-width="5"/>`;
  const pcol = o.collar !== 'round' ? '' : `<path d="M177 254 Q169 282 197 280 L200 265 Q188 262 177 254 Z" fill="${inner}" ${SJ} stroke-width="5"/><path d="M223 254 Q231 282 203 280 L200 265 Q212 262 223 254 Z" fill="${inner}" ${SJ} stroke-width="5"/>`;
  const rib = rc => !rc ? '' : `<path d="M197 284 L189 305 L199 300 Z" fill="${rc}" ${SJ} stroke-width="3.5"/><path d="M203 284 L211 305 L201 300 Z" fill="${rc}" ${SJ} stroke-width="3.5"/><path d="M200 281 L185 272 L186 291 Z" fill="${rc}" ${SJ} stroke-width="4"/><path d="M200 281 L215 272 L214 291 Z" fill="${rc}" ${SJ} stroke-width="4"/><circle cx="200" cy="281" r="5" fill="${rc}" ${S} stroke-width="3"/>`;
  const btn = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${cd}" ${S} stroke-width="3"/>`;
  if (!back) {
    if (long && o.robe) {
      h += `<path d="M226 256 L194 316 L184 308 L212 256 Z" fill="#fff" ${SJ} stroke-width="5"/><path d="M174 256 L216 334 L204 342 L160 278 Z" fill="${cd}" ${SJ} stroke-width="5"/><path d="M178 258 L214 328" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` +
        `<path d="M206 338 L${f1(204 + hem)} ${hemY + 10}" fill="none" ${S} stroke-width="4" stroke-linecap="round" opacity=".4"/>`;
      if (o.sash) h += `<path d="M${146 - W} 356 Q200 370 ${254 + W} 356" fill="none" ${S} stroke-width="14" stroke-linecap="round"/><path d="M${146 - W} 356 Q200 370 ${254 + W} 356" fill="none" stroke="${o.sash}" stroke-width="8" stroke-linecap="round"/><path d="M216 364 L212 424 M226 362 L228 418" fill="none" ${S} stroke-width="9" stroke-linecap="round"/><path d="M216 364 L212 424 M226 362 L228 418" fill="none" stroke="${o.sash}" stroke-width="4" stroke-linecap="round"/>`;
    } else if (long) {
      if (!scarfOn || kind === 'lab') h += vneck(322) + (kind === 'lab' || o.tie || o.bow ? wings : '') + tie(o.tie) + bow(o.bow);
      h += lapels(322);
      h += `<path d="M200 326 L${f1(200 + hem)} ${hemY + 10}" fill="none" ${S} stroke-width="4" stroke-linecap="round" opacity=".5"/>` + btn(213, 362) + btn(213, 404);
      if (kind === 'lab') h += `<path d="M226 344 h30 v30 q-15 8 -30 0 Z" fill="${coat}" ${SJ} stroke-width="4"/>` + (o.pen === false ? '' : `<path d="M236 330 v22" fill="none" ${S} stroke-width="7" stroke-linecap="round"/><path d="M236 330 v20" fill="none" stroke="#3B7BD6" stroke-width="3" stroke-linecap="round"/>`);
    } else if (kind === 'suit') {
      h += vneck(330) + wings + tie(o.tie === false ? null : (o.tie || '#8A3A2A')) + lapels(330);
      h += `<path d="M200 342 L${f1(200 + hx)} 438" fill="none" ${S} stroke-width="4" stroke-linecap="round" opacity=".5"/>` + btn(208, 366) + btn(208, 398) + z2Ln('M230 318 h24', 4, 0.4);
    } else if (kind === 'shirt') {
      h += wings + z2Ln(`M200 280 L${f1(200 + hx)} 428`, 4, 0.35) + [308, 346, 384].map(y => `<circle cx="200" cy="${y}" r="3.5" fill="${INK}" opacity=".45"/>`).join('') + tie(o.tie);
    } else if (kind === 'vest') {
      h += vneck(312) + wings + tie(o.tie) + `<path d="M176 256 L200 312 L224 256" fill="none" stroke="${cd}" stroke-width="5" stroke-linejoin="round" transform="translate(0 7)" opacity=".7"/>` + z2Ln(`M${134 - W} 410 Q200 422 ${266 + W} 410`, 4, 0.3);
    } else if (kind === 'knit') {
      h += `<path d="M174 254 Q200 262 226 254 L224 268 Q200 290 176 268 Z" fill="${cd}" ${SJ} stroke-width="5"/>` + (fem ? '' : z2Ln(`M${134 - W} 410 Q200 422 ${266 + W} 410`, 4, 0.3)) + pcol + rib(o.ribbon);
    } else if (kind === 'cardi') {
      h += `<path d="M178 256 Q200 282 222 256 L${fem ? 217 : 220} ${hy + 6} Q200 ${hy + 12} ${fem ? 183 : 180} ${hy + 6} Z" fill="${inner}" ${SJ} stroke-width="5"/>` + [322, 358, 394].filter(y => y < hy - 14).map(y => btn(fem ? 226 : 228, y, 4.5)).join('') +
        (fem ? '' : z2Ln(`M${134 - W} 412 Q152 418 176 420 M224 420 Q248 418 ${266 + W} 412`, 4, 0.3)) + pcol + rib(o.ribbon);
    } else if (kind === 'puffer') {
      h += [302, 344, 386].map(y => z2Ln(`M${124 - W} ${y} Q200 ${y + 12} ${276 + W} ${y}`, 4, 0.35)).join('') + `<path d="M200 270 L${f1(200 + hx)} 434" fill="none" ${S} stroke-width="5" stroke-linecap="round" opacity=".6"/>` +
        `<path d="M166 250 Q200 266 234 250 L238 276 Q200 294 162 276 Z" fill="${coat}" ${SJ} stroke-width="6"/>`;
    }
    if (o.lanyard) h += `<path d="M178 262 L200 348 L222 262" fill="none" ${SJ} stroke-width="9"/><path d="M178 262 L200 348 L222 262" fill="none" stroke="${o.lanyard}" stroke-width="4" stroke-linejoin="round"/>` +
      `<rect x="182" y="344" width="36" height="46" rx="6" fill="#fff" ${S} stroke-width="5"/><circle cx="200" cy="360" r="7" fill="${skin}" ${S} stroke-width="3"/><path d="M190 378 h20" fill="none" ${S} stroke-width="3" stroke-linecap="round" opacity=".5"/>`;
    if (o.apron) h += `<path d="M174 300 L186 264 M226 300 L214 264" fill="none" ${S} stroke-width="5" stroke-linecap="round"/><path d="M168 298 L232 298 L${f1(246 + hx)} 452 Q${f1(200 + hx)} 464 ${f1(154 + hx)} 452 Z" fill="${o.apron}" ${SJ} stroke-width="6"/><path d="M182 376 h36 v28 q-18 8 -36 0 Z" fill="none" ${SJ} stroke-width="4" opacity=".55"/>`;
    if (bag) h += `<path d="M252 264 L140 428" fill="none" ${S} stroke-width="13" stroke-linecap="round"/><path d="M252 264 L140 428" fill="none" stroke="${Z2.strap}" stroke-width="7" stroke-linecap="round"/><rect x="104" y="414" width="50" height="42" rx="10" fill="${Z2.strap}" ${S} stroke-width="6"/><path d="M112 428 h34" fill="none" ${S} stroke-width="3" stroke-linecap="round" opacity=".45"/>`;
  } else {
    if (long) h += `<path d="M200 270 L${f1(200 + hem)} ${hemY + 10}" fill="none" ${S} stroke-width="4" stroke-linecap="round" opacity=".45"/><path d="M176 372 h48" fill="none" ${S} stroke-width="5" stroke-linecap="round" opacity=".35"/>`;
    else if (kind === 'suit') h += z2Ln(`M200 268 L${f1(200 + hx)} 438`, 4, 0.45) + z2Ln('M168 258 Q200 272 232 258', 4, 0.4);
    else if (kind === 'puffer') h += [302, 344, 386].map(y => z2Ln(`M${124 - W} ${y} Q200 ${y + 12} ${276 + W} ${y}`, 4, 0.35)).join('') + `<path d="M164 252 Q200 240 236 252 L238 274 Q200 286 162 274 Z" fill="${coat}" ${SJ} stroke-width="6"/>`;
    else if (kind === 'shirt') h += z2Ln('M152 290 Q200 302 248 290', 4, 0.3);
    else h += z2Ln(`M${134 - W} 410 Q200 422 ${266 + W} 410`, 4, 0.3);
    if (o.apron) h += `<path d="M150 366 Q200 378 250 366" fill="none" ${S} stroke-width="9" stroke-linecap="round"/><path d="M150 366 Q200 378 250 366" fill="none" stroke="${o.apron}" stroke-width="4" stroke-linecap="round"/><path d="M200 374 L182 400 M200 374 L218 400" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
    if (bag) h += `<path d="M148 264 L260 428" fill="none" ${S} stroke-width="13" stroke-linecap="round"/><path d="M148 264 L260 428" fill="none" stroke="${Z2.strap}" stroke-width="7" stroke-linecap="round"/><rect x="246" y="414" width="50" height="42" rx="10" fill="${Z2.strap}" ${S} stroke-width="6"/>`;
  }
  h += tge;
  // 팔(소매)
  const skinDot = (x, y) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="15" fill="${skin}" ${S} stroke-width="6"/>`;
  if (!hid) {
    if (o.cross) h += z2Tube(armR, slv, sw * lw, so * lw) + z2Tube(armL, slv, sw * lw, so * lw) + skinDot(TX(226), TY(334));
    else h += sleeves;
    if (o.behind && back) h += skinDot(TX(188), TY(402)) + skinDot(TX(212), TY(402));
  }
  if (o.pocket && !back && (long || kind === 'puffer')) h += tg + `<path d="M130 384 L166 376 L170 404 L134 412 Z" fill="${cd}" ${SJ} stroke-width="5"/><path d="M270 384 L234 376 L230 404 L266 412 Z" fill="${cd}" ${SJ} stroke-width="5"/>` + tge;

  if (o.bodyOn) h += tg + (typeof o.bodyOn === 'function' ? o.bodyOn(t, back, o) : o.bodyOn) + tge;   // 몸에 덧그림(깃 · 터틀넥 · 기운 자국 등)
  // 머리: 목(200,280)을 축으로 기울고, 작게
  const hsq = o.headSq ? ` translate(200 280) scale(${f1(o.headSq[0] * 1000) / 1000} ${f1(o.headSq[1] * 1000) / 1000}) translate(-200 -280)` : '';
  const H = (Z2_HAIR[o.hairStyle] || Z2_HAIR.swept)(hair, t, o);
  h += `<g transform="rotate(${f1(tilt)} 200 280) translate(0 ${f1((o.headDy || 0) - Z2.HEADUP - (B ? 5 : 0))})${hsq} translate(200 280) scale(${HS}) translate(-200 -280)">`;
  if (!back) h += H.behind;
  const frx = o.faceRx || 110, fry = o.faceRy || 110;   // 얼굴형: 조금 갸름하게 할 수 있다
  h += `<circle cx="${200 - frx}" cy="190" r="17" fill="${skin}" ${S} stroke-width="6"/><circle cx="${200 + frx}" cy="190" r="17" fill="${skin}" ${S} stroke-width="6"/>`;
  h += `<ellipse cx="200" cy="170" rx="${frx}" ry="${fry}" fill="${skin}" ${S} stroke-width="8"/>`;
  if (back) h += H.back;
  else {
    if (o.earring) h += `<circle cx="${198 - frx}" cy="215" r="6.5" fill="${o.earring}" ${S} stroke-width="4"/><circle cx="${202 + frx}" cy="215" r="6.5" fill="${o.earring}" ${S} stroke-width="4"/>`;
    h += H.front;
    const turn = o.turn || 0;
    h += `<g transform="translate(${f1(turn * (o.turnK || 20))} 0)">`;
    if (o.wrinkle === 'brow' || o.wrinkle === 'old') h += z2Ln('M172 138 Q200 131 228 138', 4, 0.32) + (o.wrinkle === 'old' ? z2Ln('M178 120 Q200 114 222 120', 4, 0.28) : '');
    if (o.wrinkle === 'smile' || o.wrinkle === 'old') h += z2Ln('M161 222 Q155 232 160 242 M239 222 Q245 232 240 242', 4, o.wrinkle === 'old' ? 0.3 : 0.2);
    if (o.cheek) { const ck = o.cheek === true ? 0.38 : o.cheek; h += `<ellipse cx="142" cy="220" rx="16" ry="9" fill="#FF8FA8" opacity="${ck}"/><ellipse cx="258" cy="220" rx="16" ry="9" fill="#FF8FA8" opacity="${ck}"/>`; }
    if (e.fxUnder) h += typeof e.fxUnder === 'function' ? e.fxUnder(t, look) : e.fxUnder;
    if (e.blush) h += `<ellipse cx="146" cy="216" rx="16" ry="8" fill="#FF9BB0" opacity=".7"/><ellipse cx="254" cy="216" rx="16" ry="8" fill="#FF9BB0" opacity=".7"/>`;
    const by = 1 - 0.92 * blink, k = o.eyeK || Z2.EYE;
    h += `<g transform="translate(${f1(look[0] * 6)} ${f1(look[1] * 4.5 + (o.eyeDy || 0))}) translate(0 190) scale(1 ${f1(by * 100) / 100}) translate(0 -190)">`;
    const pl = e.whites ? ` transform="translate(${f1(look[0] * 8)} ${f1(look[1] * 6)})"` : '';
    const DK = '#231A22';
    for (const [cx, d] of [[165, e.eyeL], [235, e.eyeR]]) {
      const round = e.eyeFill !== 'none' && !e.whites && / A/.test(d), sg = cx < 200 ? -1 : 1;   // sg: 바깥쪽 방향
      h += `<g transform="translate(${cx} 190) scale(${k}) translate(${-cx} -190)">`;
      if (e.whites) h += `<circle cx="${cx}" cy="188" r="25" fill="#fff" ${S} stroke-width="7"/>`;
      if (round && o.pretty) {   // 예쁜 눈: 세로로 긴 눈동자 + 홍채 + 눈빛 둘 + 꼬리가 올라간 속눈썹 선
        h += `<ellipse cx="${cx}" cy="190" rx="13" ry="15.5" fill="${DK}"/><ellipse cx="${cx}" cy="196.5" rx="9" ry="8.2" fill="${o.iris || '#8A5A3C'}"/><circle cx="${cx}" cy="193" r="4.6" fill="${DK}"/>` +
          `<circle cx="${cx - 4.5}" cy="183.5" r="4.8" fill="#fff"/><circle cx="${cx + 5.5}" cy="199" r="2.4" fill="#fff" opacity=".85"/>` +
          `<path d="M${cx - sg * 14} 188 Q${cx - sg * 2} 164 ${cx + sg * 17} 183 Q${cx + sg * 22} 180 ${cx + sg * 25} 174" fill="none" stroke="${DK}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>`;
      } else {
        h += `<path${pl} d="${d}" fill="${e.eyeFill}" ${S} stroke-width="${e.eyeSW}" stroke-linecap="round"/>`;
        if (round && o.lash) h += `<path d="M${cx - 17} 189 Q${cx} 165 ${cx + 17} 189" fill="none" ${S} stroke-width="6" stroke-linecap="round"/>`;
        if (round && (o.lash || o.shine)) h += `<circle cx="${cx - 4}" cy="184" r="4.6" fill="#fff"/><circle cx="${cx + 5}" cy="196" r="2.2" fill="#fff" opacity=".8"/>`;
        if (o.pretty && e.eyeFill === 'none') h += `<path d="M${cx + sg * 15} 195 l${sg * 7} -5" fill="none" ${S} stroke-width="5" stroke-linecap="round"/>`;   // 감은 눈에도 속눈썹 꼬리
      }
      if (e.eye1) h += e.eye1(cx, t, sg);   // 눈 하나마다 덧그림(눈빛 · 별 · 소용돌이), 그 눈 중심 cx · 190 기준 원래 크기 좌표
      h += `</g>`;
    }
    if (o.lash && !o.pretty && !e.whites) { const q = 17 * k + 1; h += `<path d="M${f1(165 - q)} 189 l-6 -5 M${f1(235 + q)} 189 l6 -5" fill="none" ${S} stroke-width="4" stroke-linecap="round"/>`; }
    h += `</g>`;
    const bq = b => `M${f1(b[0])} ${f1(b[1])} Q${f1(b[2])} ${f1(b[3])} ${f1(b[4])} ${f1(b[5])}`;
    const browC = o.browC || (o.pretty ? z2Dark(hair, 0.62) : INK);
    for (const [cx, b] of [[164, bL], [236, bR]]) h += `<g transform="translate(${cx} ${150 + Z2.BROWDY + (o.browDy || 0)}) scale(${o.browK || Z2.BROW}) translate(${-cx} -150)"><path d="${bq(b)}" fill="none" stroke="${browC}" stroke-width="${o.browW || 9}" stroke-linecap="round"/></g>`;
    if (o.glasses) { const g = o.glasses === 'square' ? x => `<rect x="${x - 27}" y="168" width="54" height="44" rx="10" fill="#fff" fill-opacity=".26" ${S} stroke-width="6"/>` : x => `<circle cx="${x}" cy="190" r="27" fill="#fff" fill-opacity=".26" ${S} stroke-width="6"/>`;
      h += g(162) + g(238) + `<path d="M189 188 Q200 181 211 188 M135 186 L106 181 M265 186 L294 181" fill="none" ${S} stroke-width="5" stroke-linecap="round"/><path d="M146 178 q7 -8 16 -9 M222 178 q7 -8 16 -9" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`; }
    if (o.stache) h += `<path d="M174 221 Q188 209 200 218 Q212 209 226 221 Q214 231 200 224 Q186 231 174 221 Z" fill="${o.stache}" ${SJ} stroke-width="5"/>`;
    const mk = (ex.k < 1 ? 0.7 + 0.3 * ex.k : 1) * (o.mouthK || Z2.MOUTH), mdy = (o.stache ? 6 : 0) + (o.mouthDy || 0);
    h += `<g transform="translate(200 ${235 + mdy}) scale(${f1(mk * 100) / 100}) translate(-200 -235)">${o.lip && e.mouthFill === 'none' ? `<ellipse cx="200" cy="238" rx="10" ry="5" fill="${o.lip}" opacity=".9"/>` : ''}<path d="${e.mouth}" fill="${e.mouthFill}" ${S} stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    if (o.beard) h += `<path d="M168 248 Q200 264 232 248 Q230 300 200 324 Q170 300 168 248 Z" fill="${o.beard}" ${SJ} stroke-width="5"/>`;
    if (o.faceOn) h += typeof o.faceOn === 'function' ? o.faceOn(t, false, o, ex) : o.faceOn;   // 얼굴에 덧그림(수염 · 코 등, 얼굴과 같이 돈다)
    if (e.fx) h += typeof e.fx === 'function' ? e.fx(t, look) : e.fx;
    if (e.sweat || o.sweat) { const sd = (t * 40) % 30; h += `<path d="M306 ${112 + sd * 0.4} Q292 ${138 + sd * 0.4} 306 ${148 + sd * 0.4} Q320 ${138 + sd * 0.4} 306 ${112 + sd * 0.4} Z" fill="#9ED8FF" ${S} stroke-width="5"/>`; }
    h += `</g>`;
  }
  if (o.hat === 'gat') h += (back ? '' : Z2_GAT_STRAP) + Z2_GAT;
  if (o.headOn) h += typeof o.headOn === 'function' ? o.headOn(t, back, o) : o.headOn;   // 머리에 덧그림(모자 · 머리 장식 · 나비 등)
  h += `</g>`; // 머리

  // 목도리(머리보다 앞). scarf 0 → 1: 턱을 묻는다
  if (scarfOn) {
    const sk = clamp(o.scarf || 0, 0, 1), sway = (o.sway || 0) + (o.still ? 0 : Math.sin(t * 1.6 + seed) * 2) - hem * 0.9;
    const A = [150, 262, 200, 290, 250, 262, 258, 284, 248, 298, 200, 318, 152, 298, 142, 284, 150, 262];
    const B = [140, 250, 200, 224, 260, 250, 270, 288, 250, 302, 200, 324, 150, 302, 130, 288, 140, 250];
    const m = z2Mix(A, B, sk);
    const band = `<path d="M${m[0]} ${m[1]} Q${m[2]} ${m[3]} ${m[4]} ${m[5]} Q${m[6]} ${m[7]} ${m[8]} ${m[9]} Q${m[10]} ${m[11]} ${m[12]} ${m[13]} Q${m[14]} ${m[15]} ${m[16]} ${m[17]} Z" fill="${scC}" ${SJ} stroke-width="6"/>`;
    if (back) h += band + `<g transform="rotate(${f1(-sway)} 206 296)"><path d="M214 292 L236 350 Q224 360 208 354 L196 298 Z" fill="${scC}" ${SJ} stroke-width="6"/><path d="M210 352 l-3 12 M220 354 l-1 12 M230 352 l2 12" fill="none" ${S} stroke-width="4" stroke-linecap="round"/></g>`;
    else h += `<g transform="rotate(${f1(sway)} 178 298)"><path d="M166 296 L158 372 Q172 382 188 374 L192 300 Z" fill="${scC}" ${SJ} stroke-width="6"/><path d="M162 372 l-2 13 M172 376 l0 13 M183 374 l2 13" fill="none" ${S} stroke-width="4" stroke-linecap="round"/></g>` + band + `<path d="M${f1(156 - 6 * sk)} ${f1(288 - 2 * sk)} Q200 ${f1(306 + 2 * sk)} ${f1(244 + 6 * sk)} ${f1(288 - 2 * sk)}" fill="none" ${S} stroke-width="3" stroke-linecap="round" opacity=".35"/>`;
  }

  // 손과 쥔 물건(머리보다 앞)
  const fa = arm => { const q0 = arm[arm.length - 2], q1 = arm[arm.length - 1]; return Math.atan2(q1[1] - q0[1], q1[0] - q0[0]) * 180 / Math.PI; };
  const hold = (q, ang, pr) => !pr ? '' : typeof pr === 'string' ? `<g transform="translate(${f1(q[0])} ${f1(q[1])})">${pr}</g>` : `<g transform="translate(${f1(q[0])} ${f1(q[1])}) rotate(${f1(pr.follow ? ang : (pr.rot || 0))})">${pr.svg}</g>`;
  if (hands) {
    h += hold(hL, fa(armL), o.holdL) + hold(hR, fa(armR), o.holdR);
    if (o.armFront) for (const kk of ['L', 'R']) if (o.armFront.includes(kk)) h += z2Tube((kk === 'L' ? armL : armR).slice(-2), slv, sw * lw, so * lw);
    const hand = q => `<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="${o.slim ? 13 : 16}" fill="${skin}" ${S} stroke-width="6"/>`;
    const shape = (kind2, q, ang, side) => handShape(kind2, q, ang, side).replace(/fill="#fff"/g, `fill="${skin}"`);
    const hrL = o.handRotL != null ? o.handRotL : fa(armL), hrR = o.handRotR != null ? o.handRotR : fa(armR);
    h += (o.handL ? shape(o.handL, hL, hrL, -1) : hand(hL)) + (o.handR ? shape(o.handR, hR, hrR, 1) : hand(hR));
  }
  h += `</g></g></g>`;
  return h;
}

/* ---------- 인물 표. k = 키 배율(s에 곱한다) ---------- */
/* 젊은 여자 인물의 얼굴 · 몸 공통값(운영자 2026-12-06: "여자들은 좀 더 귀엽고 매력적으로").
   원칙(zw/girls.js와 같다): 몸매 강조나 노출 없이 눈 · 머리 · 색 · 소품으로. 조금 갸름한 얼굴, 큰 눈(홍채 · 눈빛 · 꼬리 올라간 속눈썹), 머리색을 닮은 가는 눈썹, 작은 입 + 입술 색, 볼.
   몸은 Z2.SLIM 비율(운영자: "여자들 몸 비율이 다 아줌마 같음" → 좁은 어깨, 짧은 몸통, 긴 다리, 가는 팔다리, 작은 손발).
   몸 선(운영자: "여자들의 몸매가 여자처럼 매력적이게" → 이전 원칙 '몸매 강조 없이'를 운영자가 바꿈): 허리가 들어가고 자락 · 치마가 퍼지는 실루엣, 아래로 가늘어지는 다리.
   가슴 · 엉덩이를 따로 그리거나 강조하지 않고 노출도 없다(광고 친화 기준 유지). 엄마 · 할머니는 기본 비율 그대로 */
const Z2_GIRL = { wide: -6, slim: true, faceRx: 104, faceRy: 108, pretty: true, lash: true, eyeK: 1.0, eyeDy: 7, browK: 0.7, browW: 5.5, browDy: -6, mouthK: 0.62, mouthDy: 5, lip: '#F0808C', cheek: 0.42 };
const Z2_CAST = {
  zero: {},
  zeroW: { outfit: 'vest', inner: '#F6F4EE', lanyard: Z2.scarf },                                                                                    // 사무실의 제로: 코트 색 조끼 + 목도리 색 사원증 줄
  boss: { k: 1.05, wide: 5, outfit: 'suit', coat: '#4A5670', inner: '#F4F4F8', tie: '#8A3A2A', pants: '#3B4459', shoe: '#2B2B2B', hairStyle: 'side', hair: '#2B2B2B', temple: '#9A9AA2', wrinkle: 'brow', browW: 11 },
  seoyun: Object.assign({ k: 0.95, hs: 0.76, outfit: 'cardi', coat: '#E79AA6', inner: '#FFF6E8', collar: 'round', ribbon: '#3F4A6B', skirt: '#3F4A6B', crop: true, pants: '#5A5068', shoe: '#5A3A2E', hairStyle: 'bob', hair: '#7A4E3A', earring: '#F6F1E6' }, Z2_GIRL),
  taeho: { k: 1.03, wide: 4, outfit: 'puffer', coat: '#4E7F63', pants: '#4A6488', shoe: '#F1F1F1', hairStyle: 'short', hair: '#2E2A33', browW: 11 },
  mom: { k: 0.92, wide: -3, hs: 0.78, outfit: 'cardi', coat: '#9DBE9A', inner: '#FFF6E8', collar: 'round', pants: '#6B5B53', shoe: '#7A5A4A', hairStyle: 'perm', hair: '#5A4038', pretty: true, lash: true, eyeK: 0.82, eyeDy: 4, browK: 0.64, browW: 6.5, browDy: -4, mouthK: 0.68, mouthDy: 2, lip: '#E58A8A', cheek: 0.45, wrinkle: 'smile', earring: '#F6F1E6' },
  doc: { k: 0.9, outfit: 'lab', coat: '#F7F7F2', inner: '#8A6A4A', bow: '#B5483A', pants: '#5B5B66', shoe: '#3A3A3A', hairStyle: 'thin', hair: '#EDEAE4', glasses: 'round', stache: '#EDEAE4', wrinkle: 'old', browW: 11 },
  grandpa: { k: 0.9, outfit: 'cardi', coat: '#7A8A9C', inner: '#EFE6D2', pants: '#5B5B66', shoe: '#4A362B', hairStyle: 'thin', hair: '#EDEAE4', stache: '#EDEAE4', wrinkle: 'old', browW: 11 },
  grandma: { k: 0.86, wide: -3, hs: 0.8, outfit: 'cardi', coat: '#B58BA6', inner: '#F6EFE2', collar: 'round', pants: '#6B5B6B', shoe: '#5A4A4A', hairStyle: 'bun', hair: '#D8D4CE', shine: true, eyeK: 0.68, eyeDy: 3, browK: 0.66, browW: 7, cheek: 0.5, wrinkle: 'old' }
};
const Z2_EXTRA = [
  { k: 1.0, outfit: 'shirt', coat: '#CFE0F2', pants: '#3A3F4B', shoe: '#2B2B2B', hairStyle: 'short', hair: '#3A2A22', lanyard: '#3B7BD6' },                       // 동료(남)
  Object.assign({ k: 0.95, hs: 0.76, outfit: 'knit', coat: '#F0BE55', inner: '#FFF6E8', collar: 'round', pants: '#5F7FA8', shoe: '#F1F1F1', hairStyle: 'pony', hair: '#3A2A2E', iris: '#6E7FA0' }, Z2_GIRL),                              // 동료(여, 묶은 머리)
  { k: 1.02, outfit: 'knit', coat: '#8A8F9C', pants: '#3B4459', shoe: '#4A362B', hairStyle: 'side', hair: '#4A3A35', glasses: 'square' },                         // 동료(남, 안경)
  Object.assign({ k: 0.97, hs: 0.74, outfit: 'suit', coat: '#E3D2B2', inner: '#FFF6E8', tie: false, skirt: '#4F5F78', skirtLen: 512, pants: '#4A4458', shoe: '#2B2B2B', hairStyle: 'wave', hair: '#5A3528', earring: '#F2C14E', iris: '#7A8A4E' }, Z2_GIRL)   // 동료(여, 웨이브 + 재킷)
];
/* 옛사람(세한도 편): 갓과 도포. 초상이 전하는 인물이지만 얼굴은 지어낸 것이다 */
const Z2_OLD = {
  chusa: { k: 0.98, outfit: 'coat', robe: true, coat: '#EFE9DA', sash: '#3F4A6B', hemY: 516, sleeveW: 25, pants: '#EFE9DA', shoe: '#2B2B2B', scarfOn: false, bag: false, hairStyle: 'side', hair: '#3A3A3E', temple: '#9A9AA2', stache: '#55555C', beard: '#55555C', wrinkle: 'brow', browW: 10, hat: 'gat' },
  sangjeok: { k: 0.96, outfit: 'coat', robe: true, coat: '#C9D3DC', sash: '#6B4A36', hemY: 516, sleeveW: 24, pants: '#EFE9DA', shoe: '#2B2B2B', scarfOn: false, bag: false, hairStyle: 'side', hair: '#2B2B2B', stache: '#2B2B2B', hat: 'gat' }
};
const z2Of = spec => o => z2Person(Object.assign({}, spec, o, { s: (o.s || 1) * (spec.k || 1) }));
const zero2 = z2Person, zero2w = z2Of(Z2_CAST.zeroW);
const z2Boss = z2Of(Z2_CAST.boss), z2Seoyun = z2Of(Z2_CAST.seoyun), z2Taeho = z2Of(Z2_CAST.taeho), z2Mom = z2Of(Z2_CAST.mom);
const z2Doc = z2Of(Z2_CAST.doc), z2Grandpa = z2Of(Z2_CAST.grandpa), z2Grandma = z2Of(Z2_CAST.grandma);
const z2Extra = i => z2Of(Z2_EXTRA[((i % Z2_EXTRA.length) + Z2_EXTRA.length) % Z2_EXTRA.length]);
const z2Chusa = z2Of(Z2_OLD.chusa), z2Sangjeok = z2Of(Z2_OLD.sangjeok);
