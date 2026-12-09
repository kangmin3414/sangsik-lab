/* 철학자 도감(2026-12-07) — 운영자 "철학자들도 각자의 개성에 맞춰서 스틱맨에 반영시키고".
   zw/zero2.js 뒤에 읽는다. 새 이름은 모두 zs 접두사. 설명과 규칙은 zw/SAGES.md.

   한 사람 = 한눈에 알아보는 표지 두세 개(실루엣 · 얼굴 · 소품) + 버릇 하나(자세 · 표정). 실제 얼굴을 닮게 그리지 않는다(만화 표지만).
   쓰는 법: gfActor(zsSagan, { x, y, s, t, ex, pose: ZS_POSE.wonder, … }, 움직임)  — zero2 인물과 똑같다.
   소품만 따로: ZS_PROP.lantern(t) 같은 문자열을 holdR에 넣는다(손 위치가 원점).
   지키는 것(HANDOFF): 살아 있는 사람은 그리지 않는다 · 종교 상징(후광 · 염주 · 십자가 등) 없음 · 담배 · 파이프 없음 · 장애를 웃음거리로 삼지 않는다. */

/* ---------- 머리 모양(머리 로컬: 얼굴 원 중심 200,170 반지름 110, 귀 90·310,190) ---------- */
Object.assign(Z2_HAIR, {
  // 세이건: 숱 많은 갈색 머리, 옆 가르마, 귀 위를 덮는 볼륨(70~80년대)
  zsSagan: c => ({
    behind: z2Hp('M92 168 Q84 214 106 236 L294 236 Q316 214 308 168 Z', z2Dark(c, 0.86)),
    front: z2Hp('M82 200 Q62 70 186 36 Q324 28 332 132 Q338 172 318 206 Q312 156 284 132 Q246 102 196 98 Q164 96 146 82 Q122 108 106 140 Q92 168 82 200 Z', c) +
      z2Ln('M146 82 Q150 60 166 44', 5, 0.35) + z2Ln('M184 64 Q236 60 286 96 M196 84 Q244 82 288 118', 4, 0.22) + z2Shine,
    back: z2Hp('M82 206 Q62 56 200 36 Q338 56 318 206 Q316 248 276 262 Q200 272 124 262 Q84 248 82 206 Z', c) + z2Ln('M140 120 Q132 190 146 250 M260 120 Q268 190 254 250', 4, 0.2) }),
  // 소크라테스: 벗겨진 큰 이마 + 흰 옆머리 뭉치
  zsBald: c => ({
    behind: '',
    front: z2Hp('M96 224 Q56 210 60 166 Q62 128 92 110 Q100 128 96 150 Q112 166 104 190 Q112 210 96 224 Z', c) + z2Hp('M304 224 Q344 210 340 166 Q338 128 308 110 Q300 128 304 150 Q288 166 296 190 Q288 210 304 224 Z', c) +
      `<ellipse cx="164" cy="92" rx="34" ry="16" fill="#fff" opacity=".35" transform="rotate(-18 164 92)"/>`,
    back: z2Hp('M82 176 Q76 146 96 124 Q200 170 304 124 Q324 146 318 176 Q320 236 276 256 Q200 270 124 256 Q80 236 82 176 Z', c) }),
  // 디오게네스: 빗지 않은 회색 머리
  zsWild: c => ({
    behind: z2Hp('M82 160 Q56 214 70 262 Q90 300 120 286 L280 286 Q310 300 330 262 Q344 214 318 160 Z', z2Dark(c, 0.85)),
    front: z2Hp('M74 196 L60 150 L84 140 L70 98 L104 100 L104 58 L140 74 L156 34 L184 62 L208 26 L226 62 L258 36 L262 76 L298 66 L292 102 L330 104 L314 142 L340 154 L326 196 Q314 158 292 142 Q262 132 238 124 Q206 140 180 124 Q150 138 124 132 Q96 150 74 196 Z', c) +
      z2Ln('M130 96 l18 22 M196 72 l6 28 M262 94 l-14 22', 4, 0.3),
    back: z2Hp('M72 200 L58 150 L82 120 L76 80 L120 66 L150 34 L200 46 L250 34 L280 66 L324 80 L318 120 L342 150 L328 200 Q334 268 290 292 Q200 306 110 292 Q66 268 72 200 Z', c) }),
  // 장자 · 공자: 위로 틀어 올린 상투 + 비녀
  zsKnot: (c, t, o) => ({
    behind: `<circle cx="200" cy="44" r="34" fill="${c}" ${z2SJ} stroke-width="6"/>` + (o.pinC === false ? '' : `<path d="M150 50 L252 34" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M150 50 L252 34" fill="none" stroke="${o.pinC || '#C9A26B'}" stroke-width="5" stroke-linecap="round"/>`),
    front: z2Hp('M86 182 Q76 60 200 54 Q324 60 314 182 Q304 120 262 102 Q230 92 200 94 Q170 92 138 102 Q96 120 86 182 Z', c) + z2Ln('M200 60 Q198 76 200 94 M164 64 Q150 80 138 104 M236 64 Q250 80 262 104', 4, 0.25) + z2Shine,
    back: z2Hp('M84 196 Q72 52 200 46 Q328 52 316 196 Q312 240 272 256 Q200 268 128 256 Q88 240 84 196 Z', c) + `<circle cx="200" cy="56" r="34" fill="${c}" ${z2SJ} stroke-width="6"/>` }),
  // 원효: 깎은 머리(아주 짧은 그림자만)
  zsShaved: c => ({
    behind: '',
    front: `<path d="M92 150 Q100 70 200 62 Q300 70 308 150 Q290 104 200 98 Q110 104 92 150 Z" fill="${c}" opacity=".2"/>` + `<ellipse cx="166" cy="94" rx="30" ry="13" fill="#fff" opacity=".3" transform="rotate(-16 166 94)"/>`,
    back: `<path d="M90 170 Q96 66 200 60 Q304 66 310 170 Q300 250 200 262 Q100 250 90 170 Z" fill="${c}" opacity=".2"/>` }),
  // 데카르트: 가운데 가르마, 어깨까지 오는 검은 물결 머리
  zsLong: c => ({
    behind: z2Hp('M70 160 Q52 250 70 318 Q94 336 124 320 L124 230 L276 230 L276 320 Q306 336 330 318 Q348 250 330 160 Z', z2Dark(c, 0.85)) + z2Ln('M84 250 q-10 20 2 40 M316 250 q10 20 -2 40', 4, 0.25),
    front: z2Hp('M70 180 Q60 50 200 44 Q340 50 330 180 Q334 250 318 318 Q296 330 280 314 Q292 250 286 196 Q276 134 236 100 L200 70 L164 100 Q124 134 114 196 Q108 250 120 314 Q104 330 82 318 Q66 250 70 180 Z', c) +
      z2Ln('M200 70 L200 50 M150 120 Q128 170 132 240 M250 120 Q272 170 268 240', 4, 0.22) + z2Ring,
    back: z2Hp('M68 180 Q56 44 200 40 Q344 44 332 180 Q350 260 330 324 Q200 346 70 324 Q50 260 68 180 Z', c) + z2Ln('M140 130 Q128 230 144 318 M200 120 Q196 230 204 330 M260 130 Q272 230 256 318', 4, 0.2) }),
  // 니체: 뒤로 넘긴 머리, 넓은 이마
  zsBack: c => ({
    behind: z2Hp('M90 168 Q78 244 116 270 L284 270 Q322 244 310 168 Z', z2Dark(c, 0.86)),
    front: z2Hp('M86 190 Q74 60 200 42 Q326 60 314 190 Q312 150 300 126 Q284 100 254 90 Q200 80 146 90 Q116 100 100 126 Q88 150 86 190 Z', c) +
      z2Ln('M150 92 Q170 66 210 56 M200 88 Q226 64 262 62 M246 94 Q272 80 296 90', 4, 0.3),
    back: z2Hp('M84 200 Q72 50 200 42 Q328 50 316 200 Q312 248 272 264 Q200 276 128 264 Q88 248 84 200 Z', c) + z2Ln('M150 70 Q160 160 150 250 M250 70 Q240 160 250 250', 4, 0.22) }),
  // 쇼펜하우어: 벗겨진 정수리 + 양옆으로 뻗친 흰 머리 뭉치
  zsTufts: c => ({
    behind: '',
    front: z2Hp('M98 200 Q60 196 40 170 Q58 168 52 150 Q34 136 44 118 Q70 128 74 112 Q72 96 96 100 Q106 132 104 160 Q108 186 98 200 Z', c) + z2Hp('M302 200 Q340 196 360 170 Q342 168 348 150 Q366 136 356 118 Q330 128 326 112 Q328 96 304 100 Q294 132 296 160 Q292 186 302 200 Z', c) +
      z2Ln('M62 140 l22 6 M338 140 l-22 6', 4, 0.3) + `<ellipse cx="170" cy="90" rx="30" ry="13" fill="#fff" opacity=".3" transform="rotate(-16 170 90)"/>`,
    back: z2Hp('M70 186 Q40 160 60 120 Q200 172 340 120 Q360 160 330 186 Q322 240 276 256 Q200 268 124 256 Q78 240 70 186 Z', c) }),
  // 카뮈 · 사르트르: 옆 가르마로 납작하게 붙인 머리
  zsSlick: (c, t, o) => ({
    behind: '',
    front: z2Hp('M88 184 Q76 56 200 48 Q324 56 312 184 Q310 150 296 128 Q270 104 220 102 Q200 82 168 80 Q132 84 110 110 Q94 136 88 184 Z', c) + z2Ln('M168 82 Q148 92 140 112 M210 92 Q250 96 290 122', 4, 0.3) + z2Shine +
      (o.temple ? `<path d="M93 172 Q94 142 114 122 L113 146 Q103 158 99 178 Z" fill="${o.temple}"/><path d="M307 172 Q306 142 286 122 L287 146 Q297 158 301 178 Z" fill="${o.temple}"/>` : ''),
    back: z2Hp('M86 196 Q72 50 200 44 Q328 50 314 196 Q310 232 276 246 Q200 258 124 246 Q90 232 86 196 Z', c) })
});

/* ---------- 얼굴 덧그림(faceOn): 수염 · 코. 입(200,235 둘레)은 되도록 가리지 않는다(말할 때 보이게) ---------- */
const zsJ = `stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"`;
const ZS_FACE = {
  // 납작하고 넓은 코(소크라테스)
  snub: `<path d="M184 202 Q200 188 216 202 Q226 216 212 222 Q200 226 188 222 Q174 216 184 202 Z" fill="#F0C6A6" ${zsJ} stroke-width="5"/><circle cx="192" cy="216" r="3.5" fill="${INK}"/><circle cx="208" cy="216" r="3.5" fill="${INK}"/>`,
  // 북슬북슬한 큰 턱수염 + 콧수염(입은 사이로 보인다)
  bushy: c => `<path d="M108 196 Q104 258 136 300 Q148 330 176 334 Q192 352 212 340 Q236 352 250 326 Q280 316 290 270 Q300 236 292 196 Q284 238 262 250 Q246 266 232 264 Q216 282 200 278 Q184 282 168 264 Q154 266 138 250 Q116 238 108 196 Z" fill="${c}" ${zsJ} stroke-width="5"/>` +
    `<path d="M166 228 Q182 216 200 223 Q218 216 234 228 Q220 236 200 231 Q180 236 166 228 Z" fill="${c}" ${zsJ} stroke-width="5"/>` + z2Ln('M150 280 q8 10 18 6 M196 300 q8 10 18 4 M238 280 q8 10 16 4', 4, 0.3),
  // 아주 큰 바다코끼리 콧수염(니체): 입을 덮는다
  walrus: c => (t, back, o, ex) => { const n = (ex && ex.expr) || '', up = n.includes('흡족'), roar = n.includes('포효');   // 표정 따라 들썩인다
    const L = `<path d="M200 216 Q190 206 172 208 Q140 206 136 236 Q130 262 148 268 Q156 252 168 252 Q182 262 200 252 Z" fill="${c}" ${zsJ} stroke-width="5"/>` + z2Ln('M160 224 l6 20 M182 222 l2 22', 4, 0.3);
    const R = `<path d="M200 216 Q210 206 228 208 Q260 206 264 236 Q270 262 252 268 Q244 252 232 252 Q218 262 200 252 Z" fill="${c}" ${zsJ} stroke-width="5"/>` + z2Ln('M218 222 l-2 22 M240 224 l-6 20', 4, 0.3);
    const a = up ? 14 : 0, dy = roar ? -12 + Math.sin(t * 30) * 2 : 0;
    return `<g transform="translate(0 ${f1(dy)})"><g transform="rotate(${a} 200 222)">${L}</g><g transform="rotate(${-a} 200 222)">${R}</g></g>`; },
  // 가는 콧수염 + 아랫입술 밑 작은 수염(데카르트 · 추사)
  thin: c => `<path d="M168 226 Q184 216 198 222 Q184 224 170 234 Z M232 226 Q216 216 202 222 Q216 224 230 234 Z" fill="${c}" ${zsJ} stroke-width="3.5"/><path d="M192 256 Q200 280 208 256 Z" fill="${c}" ${zsJ} stroke-width="3.5"/>`,
  // 가슴까지 내려오는 긴 수염 + 처진 콧수염(공자)
  long: c => `<path d="M150 246 Q166 262 186 260 Q200 268 214 260 Q234 262 250 246 Q252 300 232 340 Q218 372 200 384 Q182 372 168 340 Q148 300 150 246 Z" fill="${c}" ${zsJ} stroke-width="5"/>` +
    `<path d="M168 230 Q186 220 200 226 Q214 220 232 230 Q244 250 236 268 Q228 244 200 236 Q172 244 164 268 Q156 250 168 230 Z" fill="${c}" ${zsJ} stroke-width="4.5"/>` + z2Ln('M186 290 q6 30 0 60 M214 290 q-6 30 0 60', 4, 0.25),
  // 가늘고 긴 한 가닥 수염 + 가는 처진 콧수염(장자)
  wisp: c => `<path d="M188 256 Q200 250 212 256 Q214 300 204 336 Q200 346 196 336 Q186 300 188 256 Z" fill="${c}" ${zsJ} stroke-width="4"/>` +
    `<path d="M172 226 Q186 220 198 224 Q182 230 168 260 Q164 240 172 226 Z M228 226 Q214 220 202 224 Q218 230 232 260 Q236 240 228 226 Z" fill="${c}" ${zsJ} stroke-width="3.5"/>`,
  // 덥수룩한 회색 수염, 끝이 들쭉날쭉(디오게네스)
  scruff: c => `<path d="M110 200 Q108 262 140 300 L150 322 L164 310 L176 336 L190 318 L204 342 L216 316 L232 334 L242 308 L258 316 Q290 270 290 200 Q282 240 258 252 Q236 262 222 252 Q210 262 200 256 Q190 262 178 252 Q164 262 142 252 Q118 240 110 200 Z" fill="${c}" ${zsJ} stroke-width="5"/>` +
    `<path d="M166 230 Q184 220 200 228 Q216 220 234 230 Q218 240 200 234 Q182 240 166 230 Z" fill="${c}" ${zsJ} stroke-width="4.5"/>`,
  // 볼을 따라 내려오는 흰 구레나룻(쇼펜하우어): 턱은 비운다
  chops: c => `<path d="M94 196 Q98 250 128 276 Q146 286 156 270 Q132 250 122 210 Z" fill="${c}" ${zsJ} stroke-width="4.5"/><path d="M306 196 Q302 250 272 276 Q254 286 244 270 Q268 250 278 210 Z" fill="${c}" ${zsJ} stroke-width="4.5"/>`,
  // 굵게 찡그린 미간 주름
  frown: z2Ln('M188 150 l4 12 M212 150 l-4 12', 4, 0.4)
};

/* ---------- 머리 덧그림(headOn) ---------- */
const ZS_HEAD = {
  // 공자: 상투를 덮는 검은 관
  cap: (t, back) => `<path d="M168 52 L172 6 Q200 -4 228 6 L232 52 Q200 62 168 52 Z" fill="#26262C" ${zsJ} stroke-width="6"/><path d="M154 54 Q200 70 246 54" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M154 54 Q200 70 246 54" fill="none" stroke="#B08A3C" stroke-width="4" stroke-linecap="round"/>`,
  // 장자: 머리 둘레를 맴도는 나비 한 마리
  butterfly: (t, back) => { const a = t * 0.9, x = 200 + Math.cos(a) * 190, y = 20 + Math.sin(a * 1.7) * 40, fl = Math.abs(Math.sin(t * 14)), w = f1(0.25 + 0.75 * fl);
    return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(Math.cos(a) * -20)})"><g transform="scale(${w} 1)"><path d="M0 0 Q-30 -36 -44 -12 Q-44 8 0 0 Z M0 0 Q30 -36 44 -12 Q44 8 0 0 Z" fill="#7FB3E8" ${zsJ} stroke-width="4"/><path d="M0 2 Q-24 12 -26 28 Q-8 26 0 2 Z M0 2 Q24 12 26 28 Q8 26 0 2 Z" fill="#F2C14E" ${zsJ} stroke-width="4"/></g><path d="M0 -12 V16" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g>`; }
};

/* ---------- 몸 덧그림(bodyOn, 몸 로컬: 어깨 y 262~285, 엉덩이 412) ---------- */
const ZS_BODY = {
  // 세이건: 터틀넥 목 + 코듀로이 결
  turtle: c => (t, back) => (back ? '' : `<path d="M150 296 V420 M164 296 V424 M236 296 V424 M250 296 V420" fill="none" stroke="${INK}" stroke-width="3" opacity=".16"/>`) +
    `<path d="M168 246 Q200 236 232 246 L236 282 Q200 294 164 282 Z" fill="${c}" ${zsJ} stroke-width="6"/>` + z2Ln('M172 262 Q200 270 228 262', 3, 0.3),
  // 소크라테스: 한쪽 어깨에서 허리로 걸친 겉천
  drape: c => (t, back) => `<path d="M134 274 Q166 254 204 270 Q236 330 272 404 Q262 430 236 432 Q214 380 186 336 Q160 300 134 274 Z" fill="${c}" ${zsJ} stroke-width="6"/>` + z2Ln('M164 284 Q206 340 240 420 M190 282 Q226 336 256 412', 4, 0.22),
  // 디오게네스: 기운 자국 두 개 + 너덜너덜한 자락
  patch: c => (t, back) => back ? '' : `<rect x="150" y="320" width="34" height="30" rx="4" fill="${c}" ${zsJ} stroke-width="4" transform="rotate(-6 167 335)"/><path d="M152 326 l6 -3 M152 340 l6 -3 M178 318 l5 4 M180 338 l5 4" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>` +
    `<rect x="224" y="384" width="30" height="26" rx="4" fill="${c}" ${zsJ} stroke-width="4" transform="rotate(8 239 397)"/>`,
  // 데카르트: 어깨를 덮는 넓은 흰 깃
  rabat: (t, back) => back ? '' : `<path d="M150 262 Q200 254 250 262 L262 300 Q230 318 200 300 Q170 318 138 300 Z" fill="#FAF8F2" ${zsJ} stroke-width="6"/>` + z2Ln('M200 268 L200 300', 3, 0.35),
  // 니체 · 쇼펜하우어: 세운 흰 깃 + 검은 목수건
  cravat: c => (t, back) => back ? '' : `<path d="M172 250 L184 280 L200 266 L216 280 L228 250 Q200 258 172 250 Z" fill="#FAF8F2" ${zsJ} stroke-width="5"/><path d="M186 282 Q200 274 214 282 L210 300 Q200 296 190 300 Z" fill="${c}" ${zsJ} stroke-width="5"/>`,
  // 카뮈: 트렌치코트 허리띠 + 세운 깃
  trench: c => (t, back) => `<path d="M126 372 Q200 386 274 372 L274 392 Q200 404 126 392 Z" fill="${c}" ${zsJ} stroke-width="5"/>` + (back ? '' : `<rect x="186" y="374" width="28" height="22" rx="4" fill="none" stroke="${INK}" stroke-width="5"/>`) +
    `<path d="M150 250 L176 300 L190 262 Z M250 250 L224 300 L210 262 Z" fill="${z2Dark(c, 0.88)}" ${zsJ} stroke-width="5"/>`
};

/* ---------- 소품(손 위치가 원점, holdL · holdR에 문자열로) ---------- */
const ZS_PROP = {
  // 디오게네스: 대낮에 켜고 다니는 등불
  lantern: t => { const fl = 0.85 + 0.15 * Math.sin(t * 11); return `<path d="M0 -6 V22" stroke="${INK}" stroke-width="5"/><circle cx="0" cy="68" r="${f1(54 * fl)}" fill="#FFD66B" opacity=".25"/><path d="M-22 24 H22 L18 34 H-18 Z" fill="#6B5A44" ${zsJ} stroke-width="5"/>` +
    `<rect x="-18" y="34" width="36" height="58" rx="6" fill="#FFF2C2" ${zsJ} stroke-width="5"/><path d="M0 76 Q-9 64 0 48 Q9 64 0 76 Z" fill="#F29A3A" transform="scale(1 ${f1(fl)})" transform-origin="0 76"/><path d="M-22 92 H22 L18 100 H-18 Z" fill="#6B5A44" ${zsJ} stroke-width="5"/>`; },
  // 니체: 산책 지팡이(땅까지)
  stick: `<path d="M-6 -18 Q4 -30 14 -20" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M-6 -18 Q4 -30 14 -20" fill="none" stroke="#7A5236" stroke-width="6" stroke-linecap="round"/><path d="M0 -18 L8 150" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M0 -18 L8 150" stroke="#7A5236" stroke-width="6" stroke-linecap="round"/>`,
  // 데카르트: 깃펜
  quill: `<path d="M0 0 Q30 -60 74 -96 Q60 -40 0 0 Z" fill="#FAF8F2" ${zsJ} stroke-width="4"/><path d="M0 0 L60 -82" stroke="${INK}" stroke-width="3" opacity=".5"/><path d="M0 0 L-8 12" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
  // 공자: 대나무 죽간(말아 쥔)
  slips: `<g transform="rotate(-20)"><rect x="-16" y="-50" width="32" height="100" rx="14" fill="#D9C38A" ${zsJ} stroke-width="5"/><path d="M-16 -20 H16 M-16 20 H16" stroke="#8A6A3A" stroke-width="5"/></g>`,
  // 원효: 표주박
  gourd: `<path d="M0 -4 V10" stroke="${INK}" stroke-width="5"/><circle cx="0" cy="26" r="16" fill="#D9B45A" ${zsJ} stroke-width="5"/><circle cx="0" cy="62" r="26" fill="#D9B45A" ${zsJ} stroke-width="5"/><path d="M-10 52 Q-4 46 4 46" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/>`,
  // 추사: 붓
  brush: `<g transform="rotate(16)"><rect x="-6" y="-70" width="12" height="80" rx="5" fill="#8A6440" ${zsJ} stroke-width="4"/><path d="M-8 10 Q0 44 0 50 Q0 44 8 10 Z" fill="#2A2A30" ${zsJ} stroke-width="4"/></g>`,
  // 사르트르: 카페 수첩
  notebook: `<g transform="translate(-34 -6) rotate(-8)"><rect x="-30" y="-40" width="60" height="76" rx="5" fill="#E8E2D2" ${zsJ} stroke-width="5"/><path d="M-16 -18 H16 M-16 -4 H16 M-16 10 H8" stroke="${INK}" stroke-width="3" opacity=".4"/></g>`
};

/* ---------- 버릇 자세(엔진의 자세 표와 같은 꼴) ---------- */
const zsPose = r => ({ armL: pts(r.armL), armR: pts(r.armR), legL: pts(r.legL || '180,412 176,470 172,522'), legR: pts(r.legR || '220,412 224,470 228,522'), hL: r.hL, hR: r.hR, fL: r.fL || [160, 534, 0], fR: r.fR || [240, 534, 0], dy: 0 });
const ZS_POSE = {
  ask: zsPose({ armL: '148,285 122,345 116,398', hL: [114, 406], armR: '252,285 292,260 304,206', hR: [306, 196] }),          // 손바닥을 들고 묻는다(소크라테스). 손가락 하나만 세운 손은 그리지 않는다(작게 보면 오해됨, HANDOFF)
  wonder: zsPose({ armL: '148,285 122,345 116,398', hL: [114, 406], armR: '252,285 304,268 344,236', hR: [352, 228] }),        // 손바닥을 펴 하늘을 가리킨다(세이건)
  hold: zsPose({ armL: '148,285 122,345 116,398', hL: [114, 406], armR: '252,285 286,330 306,370', hR: [310, 378] }),          // 소품을 앞으로 든다
  clasp: zsPose({ armL: '148,285 140,340 188,352', hL: [192, 352], armR: '252,285 260,340 212,352', hR: [208, 352] }),          // 두 손을 모아 인사(공자)
  write: zsPose({ armL: '148,285 132,340 170,364', hL: [176, 366], armR: '252,285 270,338 230,356', hR: [224, 356] })           // 가슴 앞에서 수첩 · 깃펜
};

/* ---------- 인물 표 ---------- */
const ZS_CAST = {
  sagan: { name: '칼 세이건', k: 1.02, outfit: 'suit', tie: false, coat: '#7A5236', inner: '#2F3038', pants: '#4A3E36', shoe: '#2E2622', hairStyle: 'zsSagan', hair: '#4A3426', browW: 15, browK: 0.86, browDy: -2, bodyOn: ZS_BODY.turtle('#2F3038'), scarfOn: false, bag: false,
    sign: '숱 많은 갈색 머리 · 짙은 눈썹 · 갈색 코듀로이 재킷 + 터틀넥', habit: '손바닥을 펴 하늘을 가리키며 웃는다', pose: 'wonder', expr: 'c기본' },
  socrates: { name: '소크라테스', k: 0.95, wide: 10, outfit: 'coat', robe: true, coat: '#DCCFB4', sash: '#9C8668', hemY: 500, sleeveW: 22, pants: '#DCCFB4', shoe: '#F0C6A6', scarfOn: false, bag: false, hairStyle: 'zsBald', hair: '#EDEAE4', browW: 12, wrinkle: 'old', mouthDy: 16,
    faceOn: ZS_FACE.snub + ZS_FACE.bushy('#EDEAE4'), bodyOn: ZS_BODY.drape('#B9AE98'), sign: '벗겨진 이마 · 넓적한 코 · 북슬 흰 수염 · 맨발', habit: '손바닥을 들고 "그게 무슨 뜻이죠?"', pose: 'ask', expr: 'c기본' },
  diogenes: { name: '디오게네스', k: 0.97, outfit: 'coat', robe: true, coat: '#A08A6A', sash: '#6B5A44', hemY: 470, sleeveW: 18, pants: '#A08A6A', shoe: '#F0C6A6', scarfOn: false, bag: false, hairStyle: 'zsWild', hair: '#9A9AA2', browW: 12,
    faceOn: ZS_FACE.scruff('#9A9AA2'), bodyOn: ZS_BODY.patch('#7E6A50'), holdR: ZS_PROP.lantern, sign: '빗지 않은 회색 머리 · 덥수룩한 수염 · 기운 옷 · 맨발', habit: '대낮에 등불을 들고 다닌다', pose: 'hold', expr: 'c멋쩍' },
  confucius: { name: '공자', k: 1.08, outfit: 'coat', robe: true, coat: '#2E3F66', sash: '#B5483A', hemY: 516, sleeveW: 28, pants: '#2E3F66', shoe: '#2B2B2B', scarfOn: false, bag: false, hairStyle: 'zsKnot', hair: '#3A3A3E', pinC: false, temple: '#9A9AA2', wrinkle: 'smile',
    faceOn: ZS_FACE.long('#5A5A62'), headOn: ZS_HEAD.cap, sign: '키가 크다 · 검은 관 · 가슴까지 오는 긴 수염 · 넓은 소매', habit: '두 손을 모으고 고개를 숙여 인사한다', pose: 'clasp', expr: 'c기본' },
  zhuangzi: { name: '장자', k: 1.0, outfit: 'coat', robe: true, coat: '#D3E6D8', sash: '#6E8F7A', hemY: 516, sleeveW: 26, pants: '#D3E6D8', shoe: '#4A3E36', scarfOn: false, bag: false, hairStyle: 'zsKnot', hair: '#2B2B30', pinC: '#6E8F7A',
    faceOn: ZS_FACE.wisp('#2B2B30'), headOn: ZS_HEAD.butterfly, sign: '상투 · 가는 한 가닥 수염 · 연둣빛 옷 · 머리 둘레의 나비', habit: '반쯤 감은 눈으로 느긋하게 웃는다', expr: 'c읽기' },
  wonhyo: { name: '원효', k: 1.0, outfit: 'coat', robe: true, coat: '#8E8A83', sash: '#6B4A36', hemY: 516, sleeveW: 24, pants: '#8E8A83', shoe: '#4A3E36', scarfOn: false, bag: false, hairStyle: 'zsShaved', hair: '#5A4F48',
    holdR: ZS_PROP.gourd, sign: '깎은 머리 · 잿빛 옷 · 표주박', habit: '표주박을 들어 보이며 씩 웃는다', pose: 'hold', expr: 'c기본' },
  chusa: Object.assign({}, Z2_OLD.chusa, { name: '추사 김정희', faceOn: ZS_FACE.thin('#3A3A3E'), holdR: ZS_PROP.brush, sign: '갓 · 흰 도포 · 가는 수염 · 붓', habit: '붓을 들고 한참 들여다본다', pose: 'hold', expr: 'c읽기' }),
  descartes: { name: '데카르트', k: 0.95, outfit: 'suit', tie: false, coat: '#2A2A33', inner: '#2A2A33', pants: '#2A2A33', shoe: '#1E1E24', scarfOn: false, bag: false, hairStyle: 'zsLong', hair: '#2B2420', faceRy: 116,
    faceOn: ZS_FACE.thin('#2B2420'), bodyOn: ZS_BODY.rabat, holdR: ZS_PROP.quill, sign: '어깨까지 오는 검은 물결 머리 · 가는 콧수염 · 넓은 흰 깃 · 깃펜', habit: '눈을 가늘게 뜨고 "정말 그런가?"', pose: 'write', expr: 'c읽기' },
  nietzsche: { name: '니체', k: 1.0, outfit: 'coat', coat: '#3B3E4A', pants: '#2E3038', shoe: '#1E1E24', scarfOn: false, bag: false, hairStyle: 'zsBack', hair: '#4A3426', browW: 14, browDy: 4,
    faceOn: (t, b, o, ex) => ZS_FACE.walrus('#4A3426')(t, b, o, ex) + (((ex && ex.expr) || '').includes('흡족') ? '' : ZS_FACE.frown), bodyOn: ZS_BODY.cravat('#2A2A30'), holdR: ZS_PROP.stick, sign: '뒤로 넘긴 머리 · 굵은 눈썹 · 입을 덮는 큰 콧수염 · 긴 검은 코트', habit: '지팡이를 짚고 산길을 걷는다', expr: 'c꾹' },
  schopenhauer: { name: '쇼펜하우어', k: 0.98, outfit: 'coat', coat: '#3E4636', pants: '#2E3038', shoe: '#1E1E24', scarfOn: false, bag: false, hairStyle: 'zsTufts', hair: '#F2F0EA', browW: 12, wrinkle: 'old',
    faceOn: ZS_FACE.chops('#F2F0EA') + ZS_FACE.frown, bodyOn: ZS_BODY.cravat('#2A2A30'), cross: true, sign: '벗겨진 정수리 · 양옆으로 뻗친 흰 머리 · 흰 구레나룻 · 찌푸린 미간', habit: '팔짱을 끼고 투덜댄다(곁에 푸들)', expr: 'c꾹' },
  camus: { name: '카뮈', k: 1.0, outfit: 'coat', coat: '#C7B48C', pants: '#4A4A52', shoe: '#2E2622', scarfOn: false, bag: false, hairStyle: 'zsSlick', hair: '#2B2420',
    bodyOn: ZS_BODY.trench('#C7B48C'), pocket: true, sign: '납작하게 붙인 검은 머리 · 깃을 세운 트렌치코트', habit: '주머니에 손을 넣고 비스듬히 웃는다', expr: 'c멋쩍' },
  sartre: { name: '사르트르', k: 0.88, outfit: 'coat', coat: '#4A4A52', pants: '#3A3A42', shoe: '#1E1E24', scarfOn: false, bag: false, hairStyle: 'zsSlick', hair: '#6A625A', glasses: 'round',
    holdL: ZS_PROP.notebook, sign: '작은 키 · 동그란 두꺼운 안경 · 회색 외투 · 카페 수첩', habit: '수첩을 들고 쉬지 않고 말한다', pose: 'write', expr: 'c기본' }
};
/* 귀여운 몸 비율(운영자 2026-12-07 "다들 귀엽고"): 큰 머리 · 짧은 몸 · 큰 눈 + 눈빛 · 옅은 볼. 사람마다 덮어쓸 수 있다 */
const ZS_CUTE = { hs: 0.88, build: { tx: 0.92, ty: 0.86, K: 1.0 }, eyeK: 0.8, mouthK: 0.92, browK: 0.86, shine: true, cheek: 0.26 };
const zsOf = id => { const c = ZS_CAST[id]; return o => { const q = Object.assign({}, ZS_CUTE, c, { pose: c.pose ? ZS_POSE[c.pose] : undefined }, o, { s: (o.s || 1) * (c.k || 1) });
  for (const k of ['holdL', 'holdR']) if (typeof q[k] === 'function') q[k] = q[k](q.t || 0);   // 움직이는 소품(등불 불꽃)
  return z2Person(q); }; };
const zsSagan = zsOf('sagan'), zsSocrates = zsOf('socrates'), zsDiogenes = zsOf('diogenes'), zsConfucius = zsOf('confucius'), zsZhuangzi = zsOf('zhuangzi'), zsWonhyo = zsOf('wonhyo');
const zsChusa = zsOf('chusa'), zsDescartes = zsOf('descartes'), zsNietzsche = zsOf('nietzsche'), zsSchopenhauer = zsOf('schopenhauer'), zsCamus = zsOf('camus'), zsSartre = zsOf('sartre');

/* 쇼펜하우어의 푸들(곁에 두는 작은 친구). x, y = 발 밑 가운데 */
function zsPoodle(x, y, s = 1, t = 0) { const b = Math.abs(Math.sin(t * 6)) * 4, wag = f1(Math.sin(t * 9) * 14), C = '#F4F1EA', J = zsJ;
  const puff = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C}" ${J} stroke-width="5"/>`;
  return `<g transform="translate(${f1(x)} ${f1(y - b)}) scale(${s})">` +
    `<g transform="rotate(${wag} -64 -92)"><path d="M-64 -92 L-88 -128" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>${puff(-92, -134, 14)}</g>` +
    `<path d="M-46 -60 V-8 M-24 -60 V-8 M28 -60 V-8 M50 -60 V-8" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M-46 -60 V-8 M-24 -60 V-8 M28 -60 V-8 M50 -60 V-8" stroke="${C}" stroke-width="5" stroke-linecap="round"/>` +
    puff(-46, -6, 11) + puff(-24, -6, 11) + puff(28, -6, 11) + puff(50, -6, 11) +
    `<rect x="-70" y="-110" width="140" height="60" rx="30" fill="${C}" ${J} stroke-width="6"/>` + puff(-56, -96, 26) +
    `<path d="M50 -100 L60 -124" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><path d="M50 -100 L60 -124" stroke="${C}" stroke-width="10" stroke-linecap="round"/>` +
    `<ellipse cx="70" cy="-142" rx="30" ry="24" fill="${C}" ${J} stroke-width="6"/>` + puff(68, -172, 17) + `<ellipse cx="96" cy="-136" rx="16" ry="11" fill="${C}" ${J} stroke-width="5"/><circle cx="110" cy="-138" r="5" fill="${INK}"/>` +
    `<ellipse cx="54" cy="-126" rx="12" ry="20" fill="#E4DED2" ${J} stroke-width="5"/><circle cx="76" cy="-148" r="4.5" fill="${INK}"/></g>`; }
