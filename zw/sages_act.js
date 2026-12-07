/* 철학자 도감 — 표정과 연기(2026-12-07). 운영자 "케릭터 디자인을 다들 귀엽고 표정연기를 다들 각자의 개성있게".
   zw/sages.js 뒤에 읽는다. 새 이름은 모두 zs 접두사, 표정 이름은 'zs<사람>_<이름>'(E 표에 더한다).
   좌표는 face2와 같은 원래 얼굴 기준(눈 165·235,190 / 입 200,232). zero2가 줄여 그린다.
   눈마다 덧그림은 eye1(cx, t, sg) — zero2의 눈 훅. 얼굴 위 덧그림은 fx(t). */

/* ---------- 눈 · 눈썹 · 입 조각 ---------- */
const zsEye = {
  round: (rx = 13, ry = 16, cy = 190, dx = 0) => zEyes(rx, ry, cy, dx),
  happy: { eyeL: 'M149 197 Q165 177 181 197', eyeR: 'M219 197 Q235 177 251 197', eyeFill: 'none', eyeSW: 10 },          // ∩ 웃는 눈
  calm: { eyeL: 'M150 189 Q165 199 180 189', eyeR: 'M220 189 Q235 199 250 189', eyeFill: 'none', eyeSW: 9 },             // ∪ 감은 눈(평온 · 잠)
  half: { eyeL: 'M150 189 H180 Q180 204 165 204 Q150 204 150 189 Z', eyeR: 'M220 189 H250 Q250 204 235 204 Q220 204 220 189 Z', eyeFill: EY, eyeSW: 0,
    eye1: cx => `<path d="M${cx - 19} 188 H${cx + 19}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><circle cx="${cx + 4}" cy="196" r="3.4" fill="#fff"/>` },   // 반쯤 내린 눈꺼풀
  glare: { eyeL: ell(165, 193, 7, 8), eyeR: ell(235, 193, 7, 8), eyeFill: INK, eyeSW: 0, whites: true },                  // 흰자 + 작은 눈동자
  wide: { eyeL: ell(165, 190, 9, 10), eyeR: ell(235, 190, 9, 10), eyeFill: INK, eyeSW: 0, whites: true },
  line: { eyeL: 'M151 192 H179', eyeR: 'M221 192 H249', eyeFill: 'none', eyeSW: 9 },
  narrow: { eyeL: ell(165, 192, 13, 6), eyeR: ell(235, 192, 13, 6), eyeFill: EY, eyeSW: 0 }
};
const zsStarEye = (r = 7) => (cx, t) => zStar(cx + 5, 182, r * (0.8 + 0.2 * Math.abs(Math.sin(t * 5 + cx))), '#fff') + `<circle cx="${cx - 5}" cy="198" r="3" fill="#fff"/>`;   // 눈 속 별(경이)
const zsShine = (cx) => `<circle cx="${cx + 5}" cy="182" r="5.5" fill="#fff"/><circle cx="${cx - 4}" cy="197" r="2.6" fill="#fff"/>`;
const zsBrow = {
  soft: zSoftBrow(), up: zUpBrow, worry: zWorryBrow, angry: zAngryBrow,
  flat: { bL: [144, 144, 164, 142, 184, 144], bR: [216, 144, 236, 142, 256, 144] },
  oneUp: { bL: [144, 148, 164, 144, 184, 148], bR: [216, 132, 236, 118, 256, 128] },                                  // 오른쪽 눈썹만 번쩍
  oneDown: { bL: [144, 132, 164, 120, 184, 130], bR: [216, 154, 236, 150, 256, 146] },                                // 왼쪽 올리고 오른쪽 찡그림(의심)
  droop: { bL: [144, 142, 164, 146, 184, 156], bR: [216, 156, 236, 146, 256, 142] }                                    // 바깥이 처진 눈썹(심드렁 · 염세)
};
const zsMouth = {
  smile: { mouth: 'M188 230 Q200 241 212 230', mouthFill: 'none' },
  soft: { mouth: 'M191 232 Q200 237 209 232', mouthFill: 'none' },
  grin: { mouth: 'M180 226 Q200 254 220 226 Z', mouthFill: MO },
  teeth: { mouth: 'M178 225 Q200 252 222 225 Z', mouthFill: '#fff' },
  o: { mouth: ell(200, 238, 7, 9), mouthFill: MO },
  bigO: { mouth: ell(200, 240, 12, 15), mouthFill: MO },
  smirk: { mouth: 'M186 236 Q202 238 215 226', mouthFill: 'none' },
  flat: { mouth: 'M190 234 L210 234', mouthFill: 'none' },
  pout: { mouth: 'M189 240 Q200 229 211 240', mouthFill: 'none' },
  cat: { mouth: 'M182 230 Q191 241 200 232 Q209 241 218 230', mouthFill: 'none' },
  wavy: { mouth: 'M185 236 Q192 229 200 236 Q208 243 215 236', mouthFill: 'none' },
  yawn: { mouth: ell(200, 242, 15, 21), mouthFill: MO },
  laugh: { mouth: 'M174 222 Q200 270 226 222 Z', mouthFill: MO },
  puff: { mouth: 'M193 236 Q200 230 207 236 Q200 242 193 236 Z', mouthFill: MO }
};
const zsFx = {
  blush: (op = 0.5) => zBlush(op),
  lines: zBlushLines,
  sweat: t => { const d = (t * 40) % 30; return `<path d="M300 ${f1(104 + d * 0.4)} Q288 ${f1(128 + d * 0.4)} 300 ${f1(138 + d * 0.4)} Q312 ${f1(128 + d * 0.4)} 300 ${f1(104 + d * 0.4)} Z" fill="#9ED8FF" stroke="${INK}" stroke-width="5"/>`; },
  sparks: t => [[74, 96, 0], [328, 84, 1.3], [340, 196, 2.4]].map(([x, y, p]) => zStar(x, y, 15 * (0.6 + 0.4 * Math.abs(Math.sin(t * 4 + p))), '#FFE34D', 3)).join(''),
  gloom: [128, 150, 172, 194, 216, 238, 260].map((x, i) => `<line x1="${x}" y1="70" x2="${x}" y2="${116 + (i % 3) * 10}" stroke="${GLOOM}" stroke-width="5" opacity=".55" stroke-linecap="round"/>`).join(''),
  tongue: `<path d="M192 236 Q190 260 202 260 Q214 260 212 236 Z" fill="${TONGUE}" stroke="${INK}" stroke-width="5"/>`,
  tear: (t, side = -1) => zTear(t, [0, 0], side, 0, 0.9),
  glint: t => { const k = 0.75 + 0.25 * Math.abs(Math.sin(t * 3)); return `<g opacity="${f1(k * 100) / 100}">` + [162, 238].map(x => `<circle cx="${x}" cy="190" r="24" fill="#fff" opacity=".92"/><path d="M${x - 14} ${200} L${x + 4} ${176} M${x - 2} ${206} L${x + 14} ${184}" stroke="#BFE6FF" stroke-width="6" stroke-linecap="round"/>`).join('') + `</g>`; }
};
const zsX = (...ps) => Object.assign({}, ...ps);

/* ---------- 사람마다 표정 셋: [이름, 표정, 한 줄 뜻] ---------- */
const ZS_FACES = {
  socrates: [
    ['호기심', zsX(zsEye.round(13, 16), zsBrow.up, zsMouth.soft), '눈을 반짝이며 고개를 갸웃'],
    ['질문', zsX(zsEye.round(12, 15), zsBrow.oneUp, zsMouth.o), '한쪽 눈썹을 올리고 ‘그게 무슨 뜻이죠?’'],
    ['히죽', zsX(zsEye.half, zsBrow.soft, zsMouth.cat, { fxUnder: zsFx.blush(0.4) }), '상대가 스스로 알아챘을 때 짓궂게']],
  diogenes: [
    ['심드렁', zsX(zsEye.half, zsBrow.droop, zsMouth.smirk), '반쯤 감은 눈, 비죽 웃음'],
    ['하품', zsX(zsEye.calm, zsBrow.droop, zsMouth.yawn, { fx: t => zsFx.tear(t, 1) }), '대왕 앞에서도 하품'],
    ['메롱', zsX({ eyeL: 'M150 194 Q165 182 180 194', eyeR: ell(235, 190, 12, 15), eyeFill: EY, eyeSW: 0, eye1: (cx) => cx < 200 ? `<path d="M150 194 Q165 182 180 194" stroke="${INK}" stroke-width="9" fill="none" stroke-linecap="round"/>` : zsShine(cx) },
      zsBrow.up, zsMouth.smile, { fx: zsFx.tongue, fxUnder: zsFx.blush(0.45) }), '한쪽 눈 찡긋 + 혀']],
  confucius: [
    ['온화', zsX(zsEye.happy, zsBrow.soft, zsMouth.smile, { fxUnder: zsFx.blush(0.4) }), '눈웃음과 부드러운 미소'],
    ['인사', zsX(zsEye.calm, zsBrow.soft, zsMouth.soft), '눈을 감고 공손히'],
    ['엄격', zsX(zsEye.round(9, 11), zsBrow.flat, zsMouth.flat), '예의 없을 땐 단호하게']],
  zhuangzi: [
    ['몽롱', zsX(zsEye.half, zsBrow.soft, zsMouth.smile, { fxUnder: zsFx.blush(0.35) }), '졸린 눈으로 느긋하게'],
    ['꿈', zsX(zsEye.calm, zsBrow.up, zsMouth.soft, { fxUnder: zsFx.blush(0.5) }), '나비 꿈을 꾸는 중'],
    ['퍼뜩', zsX(zsEye.round(14, 18), zsBrow.up, zsMouth.o), '‘내가 나비인가, 나비가 나인가?’']],
  wonhyo: [
    ['씩', zsX(zsEye.round(12, 14), zsBrow.up, zsMouth.teeth), '이가 보이게 씩'],
    ['번쩍', zsX(zsEye.wide, zsBrow.up, zsMouth.bigO, { fx: zsFx.sparks }), '깨달음이 번쩍'],
    ['껄껄', zsX(zsEye.happy, zsBrow.up, zsMouth.laugh, { fxUnder: zsFx.blush(0.55) }), '배를 잡고 껄껄']],
  chusa: [
    ['꼿꼿', zsX(zsEye.narrow, zsBrow.flat, zsMouth.flat), '흔들리지 않는 눈'],
    ['집중', zsX(zsEye.line, zsBrow.angry, zsMouth.pout), '붓끝에 온 마음'],
    ['뭉클', zsX(zsEye.round(12, 15), { eye1: cx => `<path d="M${cx - 12} 204 Q${cx} 210 ${cx + 12} 204" stroke="#8FD3FF" stroke-width="5" fill="none" stroke-linecap="round"/>` }, zsBrow.worry, zsMouth.wavy), '말없이 눈가가 젖는다']],
  descartes: [
    ['의심', zsX({ eyeL: ell(165, 192, 13, 6), eyeR: ell(235, 190, 12, 15), eyeFill: EY, eyeSW: 0 }, zsBrow.oneDown, zsMouth.flat), '한쪽 눈을 가늘게 ‘정말?’'],
    ['골똘', zsX(zsEye.round(11, 14, 184, 4), zsBrow.worry, zsMouth.puff), '눈을 위로 굴리며 생각'],
    ['확신', zsX(zsEye.round(13, 16), { eye1: zsStarEye(6) }, zsBrow.up, zsMouth.grin, { fx: zsFx.sparks }), '‘그래, 이건 확실해!’']],
  nietzsche: [
    ['부리부리', zsX(zsEye.glare, zsBrow.angry, zsMouth.flat), '매서운 눈'],
    ['포효', zsX(zsEye.wide, zsBrow.angry, zsMouth.bigO, { fx: t => zVein(300, 96, 0.8) }), '콧수염이 들썩'],
    ['흡족', zsX(zsEye.happy, zsBrow.soft, zsMouth.smile, { fxUnder: zsFx.blush(0.4) }), '콧수염 끝이 올라간다']],
  schopenhauer: [
    ['뾰로통', zsX(zsEye.half, zsBrow.droop, zsMouth.pout), '세상이 마음에 안 든다'],
    ['한숨', zsX(zsEye.calm, zsBrow.worry, zsMouth.puff, { fx: zsFx.gloom }), '푸우 한숨'],
    ['츤데레', zsX(zsEye.round(11, 13, 190, 10), zsBrow.worry, zsMouth.wavy, { fx: zsFx.lines }), '푸들 앞에서만 몰래 웃음']],
  camus: [
    ['여유', zsX(zsEye.half, zsBrow.soft, zsMouth.smirk), '비스듬한 반웃음'],
    ['으쓱', zsX(zsEye.round(11, 13), zsBrow.oneUp, zsMouth.flat), '‘그래서 어쩌라고?’'],
    ['활짝', zsX(zsEye.happy, zsBrow.up, zsMouth.grin, { fxUnder: zsFx.blush(0.45) }), '햇살 아래 시원하게']],
  sartre: [
    ['열변', zsX(zsEye.round(12, 15), zsBrow.up, zsMouth.grin), '쉬지 않고 말한다'],
    ['반짝안경', zsX(zsEye.round(12, 15), zsBrow.oneUp, zsMouth.smirk, { fx: zsFx.glint }), '안경알이 번쩍'],
    ['어리둥절', zsX(zsEye.wide, zsBrow.worry, zsMouth.wavy, { fx: zsFx.sweat }), '‘어… 그건 아닌데?’']],
  sagan: [
    ['미소', zsX(zsEye.round(12, 15), zsBrow.soft, zsMouth.smile, { fxUnder: zsFx.blush(0.4) }), '다정한 선생님 미소'],
    ['경이', zsX(zsEye.round(14, 18, 188), { eye1: zsStarEye(8) }, zsBrow.up, zsMouth.grin, { fx: zsFx.sparks }), '별을 보며 눈이 반짝'],
    ['진지', zsX(zsEye.round(11, 13), zsBrow.worry, zsMouth.soft), '조용히, 진심으로']]
};
for (const id in ZS_FACES) ZS_FACES[id].forEach(([n, e]) => { E['zs' + id + '_' + n] = e; });
const zsEx = (id, n) => ({ expr: 'zs' + id + '_' + n, prev: 'zs' + id + '_' + n, k: 1, blink: 0 });

/* ---------- 연기: 표정 셋을 차례로 보여 주는 버릇 움직임. (u 0~1 박자 안 진행, t 시각) → 인물 옵션 + 움직임 + 머리 위 기호 ---------- */
const zsWave = (t, f, a) => Math.sin(t * f) * a;
const zsPop = (u, a = 0.08) => 1 + a * Math.sin(Math.min(u * 4, 1) * Math.PI) * Math.exp(-u * 2);   // 톡 튀었다 돌아오는 탄력
const ZS_SHRUG = zsPose({ armL: '148,285 110,320 96,288', hL: [92, 280], armR: '252,285 290,320 304,288', hR: [308, 280] });
const ZS_CHIN = zsPose({ armL: '148,285 122,345 116,398', hL: [114, 406], armR: '252,290 288,332 230,300', hR: [224, 296] });
const ZS_FIST = zsPose({ armL: '148,285 122,345 116,398', hL: [114, 406], armR: '252,285 292,244 300,176', hR: [300, 166] });
const ZS_BELLY = zsPose({ armL: '148,285 132,336 176,372', hL: [182, 374], armR: '252,285 268,336 224,372', hR: [218, 374] });
const ZS_ACT = {
  socrates: [u => ({ o: { pose: '서기', handR: null, behind: true, tilt: zsWave(u * 3, 5, 7), look: [0.3, -0.2] } }),
             u => ({ o: { pose: ZS_POSE.ask, handR: 'point', headDy: zsWave(u, 18, 3) }, emote: 'q' }),
             u => ({ o: {}, m: { sy: zsPop(u, 0.05), sx: 2 - zsPop(u, 0.05) }, emote: 'spark' })],
  diogenes: [u => ({ o: { tilt: zsWave(u * 3, 2.5, 5), look: [0.4, 0.3] } }),
             u => ({ o: { pose: '만세', holdR: null, headDy: -6 * Math.sin(Math.min(u * 2, 1) * Math.PI / 2), tilt: -6 }, m: { sy: 1 + 0.05 * Math.sin(Math.min(u * 2, 1) * Math.PI) }, emote: 'zzz' }),
             u => ({ o: { tilt: 8 }, m: { dy: -Math.abs(Math.sin(u * 9)) * 14 } })],
  confucius: [u => ({ o: { headDy: zsWave(u * 3, 3, 3) } }),
              u => ({ o: { headDy: 22 * Math.sin(Math.min(u * 1.6, 1) * Math.PI), look: [0, 1] }, m: { sy: 1 - 0.035 * Math.sin(Math.min(u * 1.6, 1) * Math.PI) } }),
              u => ({ o: { still: true }, m: { sy: zsPop(u, 0.03) }, emote: 'dots' })],
  zhuangzi: [u => ({ o: { tilt: zsWave(u * 3, 2.2, 8) }, m: { dx: zsWave(u * 3, 2.2, 10) } }),
             u => ({ o: { tilt: 10 }, m: { dy: -16 - zsWave(u * 3, 3, 6), air: 0.5 }, emote: 'zzz' }),
             u => ({ o: {}, m: { dy: -Math.max(0, Math.sin(u * Math.PI * 1.4)) * 30, sy: zsPop(u, 0.06) }, emote: 'shock' })],
  wonhyo: [u => ({ o: { headDy: zsWave(u * 3, 6, 2) } }),
           u => ({ o: {}, m: { sy: zsPop(u, 0.1), sx: 2 - zsPop(u, 0.06) }, emote: 'idea' }),
           u => ({ o: { pose: ZS_BELLY, tilt: zsWave(u, 20, 4) }, m: { dy: -Math.abs(Math.sin(u * 16)) * 9 } })],
  chusa: [u => ({ o: { still: true } }),
          u => ({ o: { headDy: 6 * Math.min(u * 2, 1), look: [0.4, 0.8], still: true } }),
          u => ({ o: { headDy: 4 * Math.sin(u * Math.PI), look: [0, 0.2] }, emote: 'dots' })],
  descartes: [u => ({ o: { look: [Math.sin(u * 7) > 0 ? 0.8 : -0.8, 0], tilt: -5 } }),
              u => ({ o: { pose: ZS_CHIN, look: [0.5, -0.9], tilt: 6 }, emote: 'q' }),
              u => ({ o: {}, m: { sy: zsPop(u, 0.08), dy: -Math.max(0, Math.sin(u * Math.PI * 2)) * 10 }, emote: 'idea' })],
  nietzsche: [u => ({ o: { still: true, look: [0, 0] }, m: { dx: zsWave(u, 40, 1.2) } }),
              u => ({ o: { pose: ZS_FIST, holdR: null }, m: { sy: zsPop(u, 0.09), dx: zsWave(u, 60, 3) }, emote: 'vein' }),
              u => ({ o: { tilt: zsWave(u * 3, 4, 4) }, emote: 'note' })],
  schopenhauer: [u => ({ o: { tilt: -4, look: [-0.4, 0] }, m: { dy: -Math.abs(Math.sin(u * 10)) * 3 } }),
                 u => ({ o: { headDy: 8 * Math.min(u * 2, 1) }, m: { sy: 1 - 0.04 * Math.min(u * 2, 1) }, emote: 'gloom' }),
                 u => ({ o: { look: [0.9, 0.5], tilt: 6 }, emote: 'heart' })],
  camus: [u => ({ o: { tilt: -6 + zsWave(u * 3, 2, 2) } }),
          u => ({ o: { pose: ZS_SHRUG, pocket: false, headDy: 8 * Math.sin(Math.min(u * 2.2, 1) * Math.PI) }, m: { sy: 1 - 0.03 * Math.sin(Math.min(u * 2.2, 1) * Math.PI) } }),
          u => ({ o: { pocket: false, pose: '만세' }, m: { dy: -Math.max(0, Math.sin(u * Math.PI * 1.3)) * 26, sy: zsPop(u, 0.06) }, emote: 'spark' })],
  sartre: [(u, t) => ({ o: { tilt: zsWave(t, 7, 4), headDy: zsWave(t, 11, 2) }, talk: true }),
           u => ({ o: { tilt: -3 } }),
           u => ({ o: { look: [-0.3, 0], tilt: 7 }, m: { dx: zsWave(u, 30, 2) }, emote: 'sweat' })],
  sagan: [u => ({ o: { headDy: zsWave(u * 3, 3, 2) } }),
          u => ({ o: { pose: ZS_POSE.wonder, look: [0.3, -1], headDy: -4 }, emote: 'spark' }),
          u => ({ o: { headDy: 5 * Math.sin(u * Math.PI), look: [0, 0.2] } })]
};
/* 사람 id, 박자 번호(0~2), 박자 안 진행 u, 시각 t → { o, m, emote } (o에 표정까지 들어 있다) */
function zsActing(id, beat, u, t) {
  const r = ZS_ACT[id][beat](u, t), fn = ZS_FACES[id][beat][0]; let ex = zsEx(id, fn);
  if (r.talk) { const base = E['zs' + id + '_' + fn]; E['_zsTalk'] = Object.assign({}, base, { mouth: ell(200, 238, 10, 3 + 11 * Math.abs(Math.sin(t * 13))), mouthFill: MO }); ex = { expr: '_zsTalk', prev: '_zsTalk', k: 1, blink: 0 }; }
  return { o: Object.assign({ ex }, r.o), m: r.m || {}, emote: r.emote };
}

