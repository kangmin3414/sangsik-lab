/* 원피스 편 v3 인물 도감 (2026-12-16 운영자: "케릭터들이 너무 성의 없게 디자인됐어 제대로 디자인해서 퀄리티 업").
   얼굴 없는 그림자(opShade) 대신 제로와 같은 뼈대의 스틱맨(shorts/engine.js char())으로 그린다: 얼굴 · 표정 · 손 · 옷이 있다.
   작품 인물의 머리 모양 · 머리색 · 옷 · 물건은 따라 그리지 않는다(AGENTS 1번). 역할은 우리 표시로 읽힌다:
     도전자(루피 역)   = 빨간 머리띠 + 노란 티 + 주먹            대장(후지토라 역) = 청록 제복 + 금 견장 + 장교 모자
     착한 왕(리쿠)     = 하늘색 예복 + 회색 콧수염                지배자(강자)      = 진홍 예복 + 얇은 콧수염
     거인(흰 수염 역)  = 흰 턱수염 + 붉은 망토(원작은 콧수염)     시종 · 시민 · 죄수 · 가족 = 옷 색과 표정
   opShade(x, y, s, 색)은 그대로 부르면 된다: 색으로 누구인지 고른다(OP_WHO). 손을 뻗어야 하면 opFig의 hL · hR(화면 좌표). */
const opcK = (w = 6) => `stroke="#141414" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
// 머리 꾸밈(머리 중심 200,170 · 반지름 약 115)
const OPC_SPIKY = c => `<path d="M88 140 Q78 74 122 68 L130 38 L160 62 L178 28 L202 58 L228 26 L246 62 L274 36 L282 70 Q324 78 312 140 Q200 108 88 140 Z" fill="${c}" ${opcK(6)}/>`;
const OPC_BAND = c => `<path d="M310 136 q40 -18 62 -4 q-22 12 -56 16 Z" fill="${c}" ${opcK(5)}/><path d="M310 146 q34 8 48 32 q-30 -2 -50 -20 Z" fill="${c}" ${opcK(5)}/><path d="M85 134 Q200 104 315 134 L317 160 Q200 130 83 160 Z" fill="${c}" ${opcK(6)}/><path d="M112 138 Q200 116 288 138" fill="none" stroke="#fff" stroke-width="4" opacity=".35" stroke-linecap="round"/>`;
const OPC_CAP = (c, c2) => `<g transform="translate(0 -18)"><path d="M90 120 Q82 42 200 34 Q318 42 310 120 Q200 92 90 120 Z" fill="${c}" ${opcK(6)}/><path d="M84 116 Q200 86 316 116 L318 142 Q200 112 82 142 Z" fill="${c2}" ${opcK(6)}/><path d="M104 139 Q200 113 296 139 Q270 156 200 152 Q130 156 104 139 Z" fill="#12302C" ${opcK(6)}/><path d="M200 50 l7 14 l15 2 l-11 11 l3 15 l-14 -7 l-14 7 l3 -15 l-11 -11 l15 -2 Z" fill="#F2C14E" ${opcK(4)}/></g>`;   // v3.1: 챙을 올려 눈썹이 보이게(표정이 읽히도록)
const OPC_SIDE = c => `<path d="M84 150 Q80 198 98 228 Q104 196 104 160 Z M316 150 Q320 198 302 228 Q296 196 296 160 Z" fill="${c}" ${opcK(5)}/>`;
// 몸 위에 얹는 것(몸 좌표: 어깨 142~258,262 · 발 534)
const OPC_EPAU = `<g fill="#F2C14E" ${opcK(5)}><rect x="116" y="250" width="52" height="20" rx="8"/><rect x="232" y="250" width="52" height="20" rx="8"/></g><path d="M124 272 v11 M136 272 v14 M148 272 v11 M252 272 v11 M264 272 v14 M276 272 v11" stroke="#C99A2E" stroke-width="5" stroke-linecap="round"/><circle cx="236" cy="322" r="9" fill="#F2C14E" ${opcK(4)}/>`;
const OPC_STRIPES = `<path d="M148 296 H252 M146 332 H254 M144 368 H256 M142 400 H258" stroke="#5E6778" stroke-width="12" opacity=".85" fill="none"/>`;
const OPC_CAPE = c => `<path d="M138 258 Q44 380 54 548 L346 548 Q356 380 262 258 Q200 240 138 258 Z" fill="${c}" ${opcK(8)}/><path d="M92 430 Q98 500 92 540 M308 430 Q302 500 308 540" stroke="rgba(0,0,0,.22)" stroke-width="8" fill="none" stroke-linecap="round"/>`;
const OPC_KEY = `<g transform="translate(200 300)"><rect x="-8" y="-4" width="16" height="30" fill="#B8BEC8" ${opcK(4)}/><circle cx="-20" cy="-18" r="16" fill="none" stroke="#141414" stroke-width="12"/><circle cx="20" cy="-18" r="16" fill="none" stroke="#141414" stroke-width="12"/><circle cx="-20" cy="-18" r="16" fill="none" stroke="#B8BEC8" stroke-width="6"/><circle cx="20" cy="-18" r="16" fill="none" stroke="#B8BEC8" stroke-width="6"/></g>`;
const OP_CAST = {
  luf: { vest: '#FFC93C', tee: true, vshade: 'rgba(150,90,0,.22)', hairFront: OPC_SPIKY('#7A4A2A'), headFx: OPC_BAND('#E5484D'), handL: 'fist', handR: 'fist', ex: 'z빵긋' },
  fuj: { vest: '#3FA296', suit: '#F7F7F2', tie: '#F2C14E', vshade: 'rgba(0,60,50,.25)', hairBack: OPC_SIDE('#B4BCC6'), headFx: OPC_CAP('#2F7D75', '#1E5650'), over: OPC_EPAU, ex: 'z기본' },
  riku: { vest: '#8EC5F0', robe: '#F2C14E', vshade: 'rgba(0,50,110,.2)', hair: '#DADADA', stache: '#CFCFCF', ex: 'z기본' },
  ruler: { vest: '#C8323C', robe: '#F2C14E', vshade: 'rgba(90,0,0,.25)', pencil: '#3A2A1E', ex: 'z히죽' },
  wb: { vest: '#34466B', vshade: 'rgba(0,0,40,.3)', hair: '#FFFFFF', beard: '#FFFFFF', hairBehind: OPC_CAPE('#A23B46'), handL: 'fist', handR: 'fist', ex: 'z결심' },
  servant: { vest: '#FFFFFF', vshade: 'rgba(0,0,0,.1)', collar: true, tie: '#3A3A3A', hair: '#3A3A3A', ex: 'z기본' },
  mob: { vest: '#B98A5E', tee: true, vshade: 'rgba(60,30,0,.25)', hair: '#4A3426', handL: 'fist', handR: 'grip', ex: 'z버럭' },
  con: { vest: '#C9CFD9', tee: true, vshade: 'rgba(0,0,0,.12)', over: OPC_STRIPES, hair: '#6A6A6A', ex: 'z울먹' },
  con2: { vest: '#D9CDBE', tee: true, vshade: 'rgba(0,0,0,.12)', over: OPC_STRIPES, hair: '#5A4636', ex: 'z버럭' },
  cit: { vest: '#FFB070', tee: true, hair: '#4A3426', ex: 'z빵긋' },
  cit2: { vest: '#9A8AB8', tee: true, hair: '#3A3A4A', ex: 'z울먹' },
  mom: { vest: '#FF9AA8', dress: '#FF8496', vshade: 'rgba(120,0,30,.18)', longHair: '#6A4A2A', hair: '#6A4A2A', ex: 'z빵긋' },
  kid: { vest: '#B8E28A', tee: true, vshade: 'rgba(30,80,0,.2)', hair: '#6A4A2A', ex: 'z빵긋' },
  dad: { vest: '#F7A86A', tee: true, hair: '#3A2A1E', ex: 'z빵긋' },
  toy: { vest: '#E8C878', vshade: 'rgba(90,60,0,.22)', hairBehind: OPC_KEY, ex: 'z멍' },
  extra: { vest: '#D8DEE8', tee: true, vshade: 'rgba(0,0,0,.12)', ex: 'z기본' },
};
const OP_WHO = { '#FF9A5A': 'luf', '#4FB0A6': 'fuj', '#FAFAFA': 'wb', '#FFF2D0': 'riku', '#FFFFFF': 'ruler', '#F4F4F4': 'ruler', '#8A6A5A': 'mob', '#9AA6B8': 'con', '#B8A08A': 'con2',
  '#FFB070': 'cit', '#9A8AB8': 'cit2', '#FF9AA8': 'mom', '#B8E28A': 'kid', '#F7A86A': 'dad', '#E8C878': 'toy' };
const OP_ROBES = ['#C8323C', '#2F74C0', '#3A9A5C', '#8A4FB0', '#D07A2A', '#2F8F9A'];
// 인물 하나. kind = OP_CAST의 이름, (x, y) = 발 자리, s = 크기(1 = 키 약 500)
// o: t, ex(표정 이름), look, hL · hR(화면 좌표의 손 자리), rubber(팔이 늘어남), pose, rot, handL · handR · holdL · holdR, turn, tilt, c(옷 덮어쓰기), shadow
function opFig(kind, x, y, s, o = {}) {
  const c = OP_CAST[kind] || OP_CAST.extra, t = o.t != null ? o.t : (window.OP_T || 0), seed = o.seed || (Math.abs(Math.round(x * 7 + y * 3)) % 97 + 3);
  const q = Object.assign({ goggles: 'none', patch: false }, c, o.c || {}), exn = o.ex || q.ex || 'z기본', over = q.over; delete q.ex; delete q.over;
  let pose = o.pose;
  if (o.h) { o = Object.assign({}, o); o[o.h[0] < x ? 'hL' : 'hR'] = o.h; }
  if (!pose && (o.hL || o.hR || o.dy || o.fL || o.fR)) { const loc = h => [200 + (h[0] - x) / s, 560 + (h[1] - y) / s], p = {};
    if (o.hL) p.hL = loc(o.hL); if (o.hR) p.hR = loc(o.hR); if (o.dy) p.dy = o.dy; if (o.bend) p.bend = o.bend; if (o.fL) p.fL = o.fL; if (o.fR) p.fR = o.fR;
    if (o.rubber) { const rk = {}; for (const sd of ['L', 'R']) { const h = p['h' + sd]; if (!h) continue; const sh = A2.SH[sd], d = Math.hypot(h[0] - sh[0], h[1] - sh[1]), L = (A2.ARM[0] + A2.ARM[1]) * 0.98; if (d > L) rk[sd] = d / L; } p.reach = rk; }
    pose = A2.pose(p); }
  const a = Object.assign(q, { t, seed, x, y, s, ex: emEx(exn), look: o.look || [0, 0] });
  if (pose) a.pose = pose;
  for (const k of ['rot', 'handL', 'handR', 'holdL', 'holdR', 'turn', 'tilt', 'sx', 'sy', 'still', 'headDy', 'handRotL', 'handRotR', 'noBlink']) if (o[k] != null) a[k] = o[k];
  let g = (o.shadow === false || s < 0.3 ? '' : gfBlob(x, y, 92 * s, 0)) + char(a);
  if (over) g += `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(o.rot || 0)}) scale(${f1(s * 1000) / 1000}) translate(-200 -560)">${over}</g>`;
  return g; }
// 예전 '얼굴 없는 그림자' 자리: 색으로 누구인지 고른다(왕 여럿은 자리마다 예복 색이 다르다)
function opShade(x, y, s, col = '#F4F4F4', op = 1, o = {}) { const kind = o.kind || OP_WHO[col] || 'extra', oo = Object.assign({}, o);
  if (kind === 'ruler' && s < 0.3 && !o.c) oo.c = { vest: OP_ROBES[Math.abs(Math.round(x / 37)) % OP_ROBES.length] };
  const g = opFig(kind, x, y, s * 1.04, oo); return op < 0.995 ? `<g opacity="${f1(op)}">${g}</g>` : g; }
// 작은 병사(먼 군중): 몸통 색으로 편을 가른다. 얼굴 + 모자 + 칼
function opMini(x, y, s, col, t, seed, o = {}) { const f = o.fight == null ? 1 : o.fight, sw = Math.sin(t * 7 + seed) * 18 * f, bob = -Math.abs(Math.sin(t * 7 + seed)) * 4, dir = seed % 2 ? 1 : -1;
  const hx = (14 + sw * 0.4) * dir, hy = -34 - sw * 0.5;
  return `<g transform="translate(${f1(x)} ${f1(y + bob)}) scale(${f1(s * 1000) / 1000})"><ellipse cx="0" cy="2" rx="16" ry="4" fill="#000" opacity=".12"/>` +
    `<path d="M-5 -16 L${f1(-8 - sw * 0.12)} 0 M5 -16 L${f1(8 + sw * 0.12)} 0" ${opcK(5)} fill="none"/>` +
    (f > 0.3 ? `<path d="M${f1(hx)} ${f1(hy)} L${f1(hx + 16 * dir)} ${f1(hy - 26)}" stroke="#141414" stroke-width="6" stroke-linecap="round"/><path d="M${f1(hx)} ${f1(hy)} L${f1(hx + 16 * dir)} ${f1(hy - 26)}" stroke="#DDE3EC" stroke-width="3" stroke-linecap="round"/>` : '') +
    `<path d="M0 -34 L${f1(-13 * dir - sw * 0.2 * dir)} ${f1(-22 + sw * 0.3)} M0 -34 L${f1(hx)} ${f1(hy)}" ${opcK(5)} fill="none"/>` +
    `<rect x="-10" y="-42" width="20" height="28" rx="7" fill="${col}" ${opcK(4)}/><path d="M-10 -24 H10" stroke="#141414" stroke-width="2.5" opacity=".5"/>` +
    `<circle cx="0" cy="-56" r="14" fill="#FFF8EC" ${opcK(4)}/><circle cx="${f1(-4 + 2 * dir)}" cy="-56" r="2" fill="#141414"/><circle cx="${f1(5 + 2 * dir)}" cy="-56" r="2" fill="#141414"/><path d="M${f1(-8 + 2 * dir)} -61 l6 2 M${f1(9 + 2 * dir)} -61 l-6 2" stroke="#141414" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M-14 -60 Q0 -78 14 -60 Z" fill="${col}" ${opcK(3)}/><path d="M${f1(-16 * dir)} -60 H${f1(18 * dir)}" stroke="#141414" stroke-width="3" stroke-linecap="round"/></g>`; }
// 무릎 꿇고 이마를 땅에 댄 대장(옆모습, 오른쪽이 머리). (x, y) = 무릎 아래 땅
const opKneel = (x, y, s, col = '#3FA296') => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s * 1000) / 1000})"><ellipse cx="40" cy="4" rx="250" ry="16" fill="#000" opacity=".12"/>` +
  `<ellipse cx="-168" cy="-14" rx="44" ry="18" fill="#FFFFFF" ${opcK(7)}/><path d="M-150 -26 Q-60 -44 30 -22" fill="none" stroke="#141414" stroke-width="34" stroke-linecap="round"/><path d="M-150 -26 Q-60 -44 30 -22" fill="none" stroke="#2B3A44" stroke-width="22" stroke-linecap="round"/>` +
  `<path d="M-160 -34 Q-176 -196 -30 -214 Q112 -218 172 -116 Q190 -74 152 -44 Q60 -14 -160 -34 Z" fill="${col}" ${opcK(8)}/><path d="M-60 -206 Q-40 -120 -70 -34" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="6"/><path d="M-160 -34 Q-60 -22 60 -30" fill="none" stroke="rgba(0,0,0,.2)" stroke-width="10"/>` +
  `<g transform="translate(120 -166) rotate(38)"><rect x="-28" y="-10" width="56" height="20" rx="8" fill="#F2C14E" ${opcK(5)}/><path d="M-18 10 v10 M-6 10 v12 M6 10 v12 M18 10 v10" stroke="#C99A2E" stroke-width="5" stroke-linecap="round"/></g>` +
  `<path d="M150 -70 Q230 -20 318 -14" fill="none" stroke="#141414" stroke-width="12" stroke-linecap="round"/>` +
  `<g transform="translate(222 -64) rotate(96) scale(.56) translate(-200 -170)">${OPC_SIDE('#B4BCC6')}<ellipse cx="200" cy="170" rx="118" ry="112" fill="#fff" ${opcK(10)}/>${OPC_CAP('#2F7D75', '#1E5650')}<path d="M146 196 q18 14 36 0 M218 196 q18 14 36 0" fill="none" ${opcK(8)}/></g>` +
  `<ellipse cx="330" cy="-12" rx="28" ry="13" fill="#FFFFFF" ${opcK(7)}/><ellipse cx="296" cy="-8" rx="24" ry="12" fill="#FFFFFF" ${opcK(7)}/></g>`;
// 뒷모습의 큰 장교(아카이누 역) + 등에 멘 깃발 '정의'. 얼굴은 보이지 않는다(뒤통수 · 모자 · 견장 · 주먹)
function opBackShade(x, y, s, t, o = {}) { const wv = i => Math.sin(t * 3 + i) * 8, gl = o.glitch || 0, cr = o.crack || 0, coat = o.col && o.col !== '#E8ECF2' ? o.col : '#4A5263', br = Math.sin(t * 2.1) * 3;
  let g = `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s * 1000) / 1000})">`;
  g += `<path d="M-168 -330 Q-236 -200 -222 -70" fill="none" stroke="#141414" stroke-width="64" stroke-linecap="round"/><path d="M-168 -330 Q-236 -200 -222 -70" fill="none" stroke="${coat}" stroke-width="48" stroke-linecap="round"/><path d="M168 -330 Q236 -200 222 -70" fill="none" stroke="#141414" stroke-width="64" stroke-linecap="round"/><path d="M168 -330 Q236 -200 222 -70" fill="none" stroke="${coat}" stroke-width="48" stroke-linecap="round"/>` +
    `<circle cx="-222" cy="-52" r="34" fill="#FFFFFF" ${opcK(8)}/><circle cx="222" cy="-52" r="34" fill="#FFFFFF" ${opcK(8)}/><path d="M-240 -62 q18 -10 36 0 M204 -62 q18 -10 36 0" fill="none" stroke="#141414" stroke-width="5" stroke-linecap="round"/>`;
  g += `<path d="M-150 ${f1(-360 + br)} Q-204 -180 -176 0 H176 Q204 -180 150 ${f1(-360 + br)} Q0 ${f1(-398 + br)} -150 ${f1(-360 + br)} Z" fill="${coat}" ${opcK(8)}/><path d="M0 -380 V0" stroke="rgba(0,0,0,.28)" stroke-width="6"/><path d="M-184 -150 H184" stroke="#141414" stroke-width="26"/><path d="M-182 -150 H182" stroke="#2B303B" stroke-width="16"/><rect x="-26" y="-166" width="52" height="32" rx="6" fill="#F2C14E" ${opcK(5)}/>` +
    `<path d="M-120 -90 Q-60 -70 -8 -90 M8 -90 Q60 -70 120 -90" fill="none" stroke="rgba(0,0,0,.22)" stroke-width="6" stroke-linecap="round"/>` +
    `<g fill="#F2C14E" ${opcK(6)}><rect x="-196" y="${f1(-372 + br)}" width="92" height="30" rx="10"/><rect x="104" y="${f1(-372 + br)}" width="92" height="30" rx="10"/></g><path d="M-184 -340 v16 M-164 -340 v20 M-144 -340 v20 M-124 -340 v16 M124 -340 v16 M144 -340 v20 M164 -340 v20 M184 -340 v16" stroke="#C99A2E" stroke-width="7" stroke-linecap="round"/>`;
  // 뒤통수: 목 + 머리 + 장교 모자(뒤에서 본 모양) + 귀
  g += `<g transform="translate(0 ${f1(br)})"><ellipse cx="-138" cy="-486" rx="18" ry="26" fill="#FFFFFF" ${opcK(7)}/><ellipse cx="138" cy="-486" rx="18" ry="26" fill="#FFFFFF" ${opcK(7)}/><circle cx="0" cy="-500" r="140" fill="#FFFFFF" ${opcK(8)}/>` +
    `<path d="M-136 -500 Q-126 -392 -60 -372 Q0 -360 60 -372 Q126 -392 136 -500 Q0 -452 -136 -500 Z" fill="#6A7284" ${opcK(6)}/>` +
    `<path d="M-146 -520 Q-156 -640 0 -652 Q156 -640 146 -520 Q0 -486 -146 -520 Z" fill="#3B4A68" ${opcK(8)}/><path d="M-96 -610 Q-40 -636 20 -632" fill="none" stroke="#fff" stroke-width="8" opacity=".25" stroke-linecap="round"/><path d="M-148 -524 Q0 -488 148 -524 L150 -494 Q0 -456 -150 -494 Z" fill="#B4232B" ${opcK(7)}/></g>`;
  g += `<path d="M-120 -330 L110 -110 M120 -330 L-110 -110" stroke="#141414" stroke-width="24" stroke-linecap="round"/><path d="M-120 -330 L110 -110 M120 -330 L-110 -110" stroke="#8A6A3A" stroke-width="14" stroke-linecap="round"/><path d="M40 -120 V-1100" stroke="#141414" stroke-width="28" stroke-linecap="round"/><path d="M40 -120 V-1100" stroke="#6A4A2A" stroke-width="18" stroke-linecap="round"/><rect x="16" y="-242" width="48" height="30" rx="6" fill="#8A6A3A" ${opcK(5)}/><circle cx="40" cy="-1104" r="18" fill="#F2C14E" ${opcK(6)}/>`;
  g += `<path d="M50 -1080 Q${f1(150 + wv(0))} -1060 ${f1(250 + wv(1))} -1080 V-700 Q${f1(150 + wv(2))} -680 50 -700 Z" fill="#FFFFFF" ${opcK(8)}/><path d="M50 -1080 Q${f1(150 + wv(0))} -1060 ${f1(250 + wv(1))} -1080" fill="none" stroke="#B4232B" stroke-width="14"/>`;
  g += opT(150 + (gl > 0 ? Math.sin(t * 61) * 10 * gl : 0), -930, '정', 110, OP_INK, { serif: 1, w: 900 }) + opT(150 + (gl > 0 ? Math.sin(t * 47) * 10 * gl : 0), -770, '의', 110, OP_INK, { serif: 1, w: 900 });
  if (cr > 0.01) g += `<path d="M90 -1080 L130 -960 L100 -880 L170 -800 L130 -740 L190 -700" fill="none" stroke="${OP_RED}" stroke-width="${f1(10 * Math.min(1, cr * 2))}" stroke-dasharray="${f1(600 * cr)} 600" stroke-linecap="round"/>`;
  return g + `</g>`; }
// 거인(흰 수염 역): 흰 턱수염 + 붉은 망토. 포효할 때 두 주먹을 들고 입을 벌린다 + 흰 동심원
function opBigShade(x, y, s, t, tRoar) { const roar = t > tRoar - 0.15 && t < tRoar + 2.4, k = roar ? emE(t, tRoar - 0.15, tRoar + 0.2) : 0, sh = roar ? Math.sin(t * 40) * 4 : 0;
  let g = `<g data-qa="set">${opFig('wb', x + sh, y, s * 1.04, { t, ex: roar ? 'z버럭' : 'z결심', hL: [x - 150 * s - 60 * s * k, y - 300 * s - 110 * s * k], hR: [x + 150 * s + 60 * s * k, y - 300 * s - 110 * s * k], look: [-0.5, 0], shadow: false })}</g>`;
  if (t > tRoar && t < tRoar + 2.2) for (let i = 0; i < 3; i++) { const u = (t - tRoar - i * 0.25) / 1.2; if (u > 0 && u < 1) g += `<circle cx="${x}" cy="${f1(y - 400 * s)}" r="${f1(140 * s + u * 420)}" fill="none" stroke="#FFFFFF" stroke-width="${f1(14 * (1 - u))}" opacity="${f1(1 - u)}"/>`; }
  return g; }
// 풀밭(빈 초록 땅 대신): 먼 언덕 · 덤불 · 꽃 · 오솔길. 땅 높이 fy
function opField(t, fy = 880, o = {}) { const sway = i => Math.sin(t * 1.6 + i) * 3;
  let g = `<path d="M-800 ${fy - 60} Q-300 ${fy - 190} 200 ${fy - 70} T1100 ${fy - 90} T2000 ${fy - 60} T2720 ${fy - 80} V${fy + 10} H-800 Z" fill="#B9E6A0"/><path d="M-800 ${fy - 20} Q0 ${fy - 110} 700 ${fy - 30} T2000 ${fy - 40} T2720 ${fy - 20} V${fy + 10} H-800 Z" fill="#A9DE8C"/>`;
  g += `<rect x="-800" y="${fy}" width="3520" height="900" fill="#9BDB7E"/><path d="M-800 ${fy} H2720" stroke="#5A9A4A" stroke-width="6"/>`;
  if (o.path !== false) g += `<path d="M${o.px || 960} ${fy} q-40 60 -110 200 h260 q-60 -140 -90 -200 Z" fill="#EAD9B0" opacity=".85"/>`;
  g += [[-120, 0.9], [260, 0.7], [1500, 0.8], [1880, 1.0], [2260, 0.7]].map(([x, s], i) => `<g transform="translate(${x} ${fy - 4}) scale(${s})"><path d="M-70 0 Q-80 -50 -30 -52 Q-20 -86 20 -70 Q64 -84 66 -40 Q96 -20 70 0 Z" fill="#6FBF62" ${opcK(5)}/><circle cx="-24" cy="-34" r="5" fill="#FF8FA3"/><circle cx="30" cy="-46" r="5" fill="#FFE27A"/></g>`).join('');
  g += [80, 520, 760, 1240, 1700, 2100].map((x, i) => `<g transform="translate(${x} ${fy + 34 + (i % 3) * 22}) rotate(${f1(sway(i))})"><path d="M0 0 V-22" stroke="#4E9A47" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="-26" r="7" fill="${['#FF8FA3', '#FFFFFF', '#FFE27A'][i % 3]}" ${opcK(2.5)}/></g>`).join('') +
    [-200, 380, 1080, 1420, 1960].map((x, i) => `<path d="M${x} ${fy + 60 + (i % 2) * 40} l-8 -16 M${x + 6} ${fy + 60 + (i % 2) * 40} l0 -20 M${x + 12} ${fy + 60 + (i % 2) * 40} l8 -16" stroke="#6FBF62" stroke-width="4" stroke-linecap="round"/>`).join('');
  return g; }
