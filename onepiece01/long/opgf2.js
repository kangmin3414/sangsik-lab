/* 원피스 편 2~3장: 장 카드 · 그리스 토론장 · 법전 · 세계 구조 · 정의의 깃발 · 푸코의 진실 공장 · 꼭두각시 왕국 · 장난감 · 지워진 역사
   남의 캐릭터 · 옷 · 상징 도구는 그리지 않는다(이름은 칩 글자로만). 손가락 하나 세운 손 없음. 물건은 손이 옮긴다. */

/* ---------- 규칙 판: 장마다 바뀌는 규칙(같은 판, 같은 자리) ---------- */
function opRuleList() { if (window._opRL && window._opRL.tl === TL) return window._opRL.v;
  const v = [[-1e9, OP_RULE0, '#2A1A0A', '현재 규칙 · 전장'], [emL1('q4x').t0 + 0.8, OP_RULE1, '#A0181E', '현재 규칙 · 갱신됨'],
    [opA('a5', ['강자의', '강자'], 0.62), '정의 = 강자의 이익', '#A0181E', '규칙 · 트라시마코스'],
    [opA('b4', ['생산'], 0.86), '진실 = 권력이 만든 것', '#5A2A8A', '규칙 · 푸코'],
    [opA('e19', ['망치'], 0.78), '힘 = 새장을 부수는 망치', '#1E6A3A', '규칙 · 루피'],
    [opA('e25', ['깨부숴', '깨부'], 0.7), '진실 독점 · 해제됨', '#1E5AA0', '규칙 · 후지토라'],
    [emL1('f8x').t0 + 0.7, '정의 = ?', '#141414', '규칙 · 당신의 차례']];
  window._opRL = { tl: TL, v }; return v; }
function opRuleNow(t, o = {}) { const L = opRuleList(); let i = 0; while (i + 1 < L.length && t >= L[i + 1][0]) i++;
  const [tU, text, col, head] = L[i], auto = {};
  if (i >= 2 && t - tU < 1.8) { auto.flash = Math.max(0, 1 - (t - tU) / 0.3) * 0.9; auto.upd = gfIn(t, tU) * gfOut(t, tU + 1.6, 0.2); auto.tb = tU; }
  if (i + 1 < L.length && i + 1 >= 2 && t > L[i + 1][0] - 0.45) auto.glitch = emE(t, L[i + 1][0] - 0.45, L[i + 1][0]);
  return opRule(t, Object.assign({ text, col, head, w: Math.max(620, gfTextW(text, 40) + 150) }, auto, o)); }

/* ---------- 공통 소품 ---------- */
// 규칙 판(진짜 HUD)을 짚는다: 고리 + 화살표 + 칩. 화면 가운데에 판을 따로 복사하지 않는다
function opPoint(t, t0, text, o = {}) { if (t < t0 - 0.05) return ''; const k = gfIn(t, t0), out = o.until ? gfOut(t, o.until, 0.25) : 1; if (k * out < 0.01) return '';
  const L = opRuleList(); let i = 0; while (i + 1 < L.length && t >= L[i + 1][0]) i++; o = Object.assign({ w: Math.max(620, gfTextW(L[i][1], 40) + 150) }, o);
  return `<g opacity="${f1(Math.min(1, out))}"><rect x="34" y="22" width="${f1((o.w || 660) + 28)}" height="144" rx="22" fill="none" stroke="#FFB020" stroke-width="${f1(10 * k)}" stroke-dasharray="26 12"/>` +
    `<path d="M${f1(o.ax || 900)} ${f1(o.ay || 260)} Q${f1((o.ax || 900) - 120)} 150 ${f1((o.w || 660) + 80)} 110" fill="none" stroke="#FFB020" stroke-width="12" stroke-linecap="round" stroke-dasharray="${f1(700 * k)} 700"/>` +
    `<path d="M${f1((o.w || 660) + 80)} 110 l30 -20 M${f1((o.w || 660) + 80)} 110 l34 14" stroke="#FFB020" stroke-width="12" stroke-linecap="round" opacity="${f1(k > 0.9 ? 1 : 0)}"/></g>` + gfChipAt(t, t0 + 0.1, o.ax || 900, (o.ay || 260) + 40, text, { size: 38, bg: '#FFE08A' }); }
const opDefs2 = () => `<clipPath id="opHalfL"><rect x="-800" y="-800" width="1760" height="2680"/></clipPath><linearGradient id="opNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E2E78"/><stop offset=".7" stop-color="#4D6BC7"/><stop offset="1" stop-color="#8A9AE0"/></linearGradient>
<linearGradient id="opDung" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5AA8C8"/><stop offset="1" stop-color="#9ED8E8"/></linearGradient><linearGradient id="opOffice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4F8FF"/><stop offset="1" stop-color="#E4ECF8"/></linearGradient>
<linearGradient id="opDesert" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD9A0"/><stop offset="1" stop-color="#FFF1D8"/></linearGradient>`;
// 하늘 + 구름 + 해(밝은 바깥)
const opSkyBg = (t, o = {}) => `<rect x="-800" y="-800" width="3520" height="2680" fill="url(#${o.sky || 'opSky'})"/>` + gfClouds(t, o.cy || 120, 4, 6, 9, 1) + (o.sun === false ? '' : gfSun(o.sx || 1560, o.sy || 170, 60, t));
// 왕관 쓴 얼굴 없는 그림자
const opCrown = (x, y, s, col = OP_GOLD) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s * 1000) / 1000})"><path d="M-70 0 L-80 -70 L-40 -36 L0 -90 L40 -36 L80 -70 L70 0 Z" fill="${col}" ${opK(6)}/>${[-50, 0, 50].map(d => `<circle cx="${d}" cy="-14" r="9" fill="${OP_RED}"/>`).join('')}</g>`;
const opKing = (x, y, s, col = '#F4F4F4', o = {}) => opShade(x, y, s, col, o.op == null ? 1 : o.op) + (o.crown === false ? '' : opCrown(x, y - 510 * s, s * 0.9));
// 책(표지 + 제목). open = 0~1(펼침)
function opBook(x, y, s, title, o = {}) { const op = o.open || 0, col = o.col || '#3E6FB0';
  if (op < 0.5) { const sx = 1 - op * 2; return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s * Math.max(0.05, sx) * 1000) / 1000} ${f1(s * 1000) / 1000}) rotate(${o.rot || 0})"><rect x="-150" y="-200" width="300" height="400" rx="14" fill="${col}" ${opK(8)}/><rect x="-150" y="-200" width="40" height="400" fill="#000" opacity=".18"/><rect x="-100" y="-130" width="220" height="150" rx="10" fill="#FFF8E8" ${opK(5)}/>${opT(10, -50, title, 46, OP_INK, { serif: 1, w: 900 })}${o.sub ? opT(10, 0, o.sub, 32, '#7A5A30', { w: 800 }) : ''}${opScaleIcon(0.9, OP_GOLD).replace('<g ', '<g transform="translate(10 110) scale(.9)" ')}</g>`; }
  const w = 300 * (op - 0.5) * 2; return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s * 1000) / 1000})"><path d="M0 -200 Q${f1(-w * 0.5)} -220 ${f1(-w)} -200 V200 Q${f1(-w * 0.5)} 180 0 200 Z" fill="#FFFDF6" ${opK(7)}/><path d="M0 -200 Q${f1(w * 0.5)} -220 ${f1(w)} -200 V200 Q${f1(w * 0.5)} 180 0 200 Z" fill="#FFFDF6" ${opK(7)}/>${o.inner || ''}</g>`; }
// 신문(머리기사)
function opNews(x, y, s, head, o = {}) { return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${o.rot || 0}) scale(${f1(s * 1000) / 1000})"><rect x="-230" y="-160" width="460" height="320" rx="8" fill="#FBF8F0" ${opK(7)}/>${opT(0, -112, o.paper || '세계 신문', 28, '#555', { serif: 1, w: 900, ls: 4 })}<path d="M-210 -96 H210" stroke="#141414" stroke-width="4"/>` +
  opT(0, -30, head, o.fs || 52, o.hc || OP_INK, { serif: 1, w: 900 }) + `<rect x="-200" y="10" width="170" height="120" fill="${o.pic || '#D8DEE8'}" ${opK(4)}/>${o.picIn || ''}` + [30, 56, 82, 108].map(yy => `<path d="M10 ${yy} H200" stroke="#B9B2A4" stroke-width="7" stroke-linecap="round"/>`).join('') + `</g>`; }
// 구름 위 하얀 궁전(우리 디자인)
function opPalace(x, y, s, t) { return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s * 1000) / 1000})">` + [[-260, 40, 130], [-120, 60, 150], [40, 50, 160], [200, 46, 140], [320, 60, 110]].map(([cx, cy, r]) => `<ellipse cx="${cx}" cy="${f1(cy + Math.sin(t * 0.8 + cx) * 4)}" rx="${r}" ry="${r * 0.45}" fill="#FFFFFF" ${opK(5, '#A9C4E0')}/>`).join('') +
  `<rect x="-220" y="-180" width="440" height="200" fill="#FFFDF8" ${opK(6, '#8A9AB8')}/>` + [-170, -90, -10, 70, 150].map(xx => `<rect x="${xx}" y="-160" width="40" height="170" rx="6" fill="#F0F4FA" ${opK(4, '#8A9AB8')}/>`).join('') +
  `<path d="M-250 -180 L0 -300 L250 -180 Z" fill="#FFFFFF" ${opK(6, '#8A9AB8')}/><circle cx="0" cy="-226" r="26" fill="${OP_GOLD}" ${opK(4)}/><path d="M-120 -300 V-360 M120 -300 V-360" stroke="#8A9AB8" stroke-width="6"/><path d="M-120 -360 l50 14 l-50 14 Z M120 -360 l50 14 l-50 14 Z" fill="${OP_GOLD}" ${opK(3)}/></g>`; }
// 새장(얇은 줄로 된 둥근 지붕). k = 나타남, br = 부서짐(0~1)
function opCage(cx, cy, r, k, t, br = 0) { if (k <= 0.01) return ''; let g = '';
  for (let i = 0; i <= 12; i++) { const a = -Math.PI + i * Math.PI / 12, x = cx + Math.cos(a) * r, bend = br > 0 && i >= 4 && i <= 8 ? br * (i - 6) * 40 : 0;
    g += `<path d="M${f1(x)} ${cy} Q${f1(cx + (x - cx) * 0.9 + bend)} ${f1(cy - r * 0.9)} ${cx} ${f1(cy - r)}" fill="none" stroke="#E9F2FF" stroke-width="5" opacity="${f1(k * (br > 0.6 && i >= 4 && i <= 8 ? 1 - (br - 0.6) / 0.4 : 1))}"/>`; }
  for (let j = 1; j <= 3; j++) g += `<ellipse cx="${cx}" cy="${f1(cy - r * j * 0.22)}" rx="${f1(r * Math.sqrt(1 - (j * 0.22) ** 2))}" ry="${f1(r * 0.08)}" fill="none" stroke="#E9F2FF" stroke-width="4" opacity="${f1(k * 0.8 * (1 - br))}"/>`;
  return `<g opacity="${f1(Math.min(1, k))}">${g}</g>`; }
// 그리스 인물(우리 그림): 소크라테스(대머리 + 흰 수염), 트라시마코스(뾰족 머리 + 짧은 수염), 제자들
const OP_SOC = `<path d="M118 200 Q120 318 200 346 Q280 318 282 200 Q246 244 200 240 Q154 244 118 200 Z" fill="#F2F2F2" stroke="#141414" stroke-width="6" stroke-linejoin="round"/><path d="M100 160 Q86 126 106 100 M300 160 Q314 126 294 100" stroke="#C8C8C8" stroke-width="16" stroke-linecap="round" fill="none"/><ellipse cx="160" cy="80" rx="26" ry="10" fill="#fff" opacity=".7"/>`;
const OP_THR = `<path d="M94 156 L104 74 L140 112 L156 40 L190 96 L216 34 L242 96 L270 46 L286 112 L306 156 Q300 92 200 88 Q100 92 94 156 Z" fill="#3A2A1A" stroke="#141414" stroke-width="5" stroke-linejoin="round"/><path d="M164 268 Q200 312 236 268 Q200 284 164 268 Z" fill="#3A2A1A" stroke="#141414" stroke-width="4" stroke-linejoin="round"/>`;
const OP_HAIR = c => `<path d="M100 150 Q104 70 200 64 Q296 70 300 150 Q270 104 200 104 Q130 104 100 150 Z" fill="${c}" stroke="#141414" stroke-width="5" stroke-linejoin="round"/>`;
const opGreek = (o) => char(Object.assign({ goggles: 'none', patch: false, toga: true, vest: '#F4F1EA', vshade: 'rgba(0,0,0,0.12)' }, o));
// 줄무늬 탁자 + 두루마리
const opStoneTable = (x, y, s, rot = 0, flip = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(s * 1000) / 1000})"><rect x="-200" y="-110" width="400" height="34" rx="10" fill="#EDE6D8" ${opK(6, '#8A7A62')}/><rect x="-40" y="-80" width="80" height="80" fill="#E2D8C6" ${opK(6, '#8A7A62')}/><rect x="-90" y="-6" width="180" height="16" rx="6" fill="#D8CDB8" ${opK(5, '#8A7A62')}/></g>`;
const opScroll = (x, y, s, rot = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(s * 1000) / 1000})"><rect x="-50" y="-16" width="100" height="32" rx="6" fill="#FFF3D6" ${opK(4, '#8A6A3A')}/><circle cx="-50" cy="0" r="18" fill="#E8D2A6" ${opK(4, '#8A6A3A')}/><circle cx="50" cy="0" r="18" fill="#E8D2A6" ${opK(4, '#8A6A3A')}/></g>`;
// 말풍선(화면 좌표)
function opBubble(t, t0, x, y, text, o = {}) { if (t < t0) return ''; const fs = o.size || 40, w = gfTextW(text, fs) + 70, h = fs + 50, k = gfIn(t, t0) * (o.out ? gfOut(t, o.out, 0.2) : 1); if (k < 0.01) return '';
  const tx = o.tail == null ? -w * 0.2 : o.tail; return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * 1000) / 1000})"><path d="M${f1(-w / 2)} ${f1(-h / 2)} H${f1(w / 2)} V${f1(h / 2)} H${f1(tx + 26)} L${f1(tx - 10)} ${f1(h / 2 + 40)} L${f1(tx)} ${f1(h / 2)} H${f1(-w / 2)} Z" fill="${o.bg || '#FFFFFF'}" ${opK(6)} rx="20"/>${opT(0, fs * 0.36, text, fs, o.col || OP_INK, { w: 900, serif: o.serif ? 1 : 0 })}</g>`; }
// 손으로 옮기는 물건용: 손(흰 동그라미) + 소매
const opHandAt = (x, y, col = OP_VIO, ang = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)})"><path d="M0 0 L0 260" stroke="${OP_INK}" stroke-width="34" stroke-linecap="round"/><path d="M0 0 L0 260" stroke="${col}" stroke-width="22" stroke-linecap="round"/><circle r="22" fill="#FFFFFF" ${opK(5)}/></g>`;
// 그림자 인물의 팔(어깨 → 손): 굵은 테 + 옷 색 + 흰 손
const opArm = (x0, y0, x1, y1, col = '#FFFFFF', w = 1) => `<path d="M${f1(x0)} ${f1(y0)} Q${f1((x0 + x1) / 2 + 30)} ${f1((y0 + y1) / 2 + 40)} ${f1(x1)} ${f1(y1)}" fill="none" stroke="${OP_INK}" stroke-width="${f1(30 * w)}" stroke-linecap="round"/><path d="M${f1(x0)} ${f1(y0)} Q${f1((x0 + x1) / 2 + 30)} ${f1((y0 + y1) / 2 + 40)} ${f1(x1)} ${f1(y1)}" fill="none" stroke="${col}" stroke-width="${f1(18 * w)}" stroke-linecap="round"/><circle cx="${f1(x1)}" cy="${f1(y1)}" r="${f1(16 * w)}" fill="#FFFFFF" ${opK(5)}/>`;
// 컷 바꾸기: shots = [[시작, 내용함수]], 마지막으로 시작한 것만 그린다
const opCut = (t, shots) => { let k = 0; for (let i = 0; i < shots.length; i++) if (t >= shots[i][0]) k = i; return k; };

/* ---------- 장 카드 ---------- */
const OP_CH = { c1: ['제 1 장', '강자의 이익', '#FFE7B8', '#C8781E', 'scale'], c2: ['제 2 장', '진실을 만드는 권력', '#E7DDFF', '#6B3FA0', 'book'], c3: ['제 3 장', '왜 반박이 안 될까', '#D9F0FF', '#2F74C0', 'q'],
  c4: ['제 4 장', '루피도 결국 주먹으로 이겼잖아?', '#FFE2D8', '#D0463A', 'fist'], c5: ['마지막 장', '승자가 쓴 규칙 위에서', '#DFF5E2', '#2E8A4E', 'star'] };
EM.opch = (t, lt, a) => { const s0 = a._t0 - 0.15, u = t - s0, [tag, title, bg, ac, ic] = OP_CH[a._id] || OP_CH.c1;
  let g = `<rect x="-800" y="-800" width="3520" height="2680" fill="${bg}"/>` + gfRays(t, 960, 470, 1500, '#FFFFFF', 18, 0.42, 6);
  g += [[300, 220], [1640, 260], [380, 860], [1560, 880], [180, 560], [1760, 600]].map(([x, y], i) => `<g transform="translate(${x} ${f1(y + Math.sin(t * 2 + i) * 8)}) rotate(${f1(t * 20 + i * 40)})" opacity=".55">${gfStar4(18 + (i % 3) * 6, '#FFFFFF')}</g>`).join('');
  const k1 = gfIn(t, s0 + 0.05), k2 = gfIn(t, s0 + 0.32), k3 = gfIn(t, s0 + 0.6);
  const icon = ic === 'scale' ? opScaleIcon(2.2, ac) : ic === 'book' ? gfIcon('book', 2.2) : ic === 'q' ? `<circle r="56" fill="#fff" ${opK(7)}/>${opT(0, 30, '?', 90, ac, { w: 900 })}` :
    ic === 'fist' ? `<rect x="-60" y="-50" width="120" height="96" rx="34" fill="#FFFFFF" ${opK(8)}/>${[-30, 0, 30].map(d => `<path d="M${d} -48 V-8" stroke="#141414" stroke-width="5"/>`).join('')}<path d="M-60 0 Q-80 20 -50 40" fill="none" ${opK(7)}/>` : gfStar5(60);
  g += `<g transform="translate(960 290) scale(${f1(k1 * 1000) / 1000}) rotate(${f1(Math.sin(u * 3) * 4)})">${icon}</g>`;
  g += `<g transform="translate(960 470) scale(${f1(k2 * 1000) / 1000})"><rect x="-190" y="-58" width="380" height="116" rx="58" fill="${ac}" ${opK(7)}/>${opT(0, 22, tag, 60, '#FFFFFF', { serif: 1, w: 900, ls: 4 })}</g>`;
  g += `<g transform="translate(960 650) scale(${f1(k3 * 1000) / 1000})">${opT(0, 30, title, 88, OP_INK, { serif: 1, w: 900 })}</g><path d="M${f1(960 - 420 * k3)} 720 H${f1(960 + 420 * k3)}" stroke="${ac}" stroke-width="8" stroke-linecap="round"/>`;
  return { g, over: opRuleNow(t), cam: [960, 540, 1 + 0.025 * u] }; };

/* ---------- a1~a5: 원조는 따로 있다 → 아테네 토론장 → 트라시마코스 난입 ---------- */
// 만화 칸(작게 넣는 줄 인형사)
const opComic = (x, y, s, t, o = {}) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${o.rot || -2}) scale(${f1(s * 1000) / 1000})"><rect x="-300" y="-230" width="600" height="460" rx="8" fill="#FFFFFF" ${opK(10)}/>` + [0, 1, 2, 3, 4, 5].map(i => `<path d="M${-280 + i * 110} -210 L${-230 + i * 110} 210" stroke="#ECE6F7" stroke-width="10"/>`).join('') +
  opPup(-60, 220, 0.56, t, { laugh: o.laugh == null ? 0.5 : o.laugh, hR: [120, -300], hL: [-120, -220] }) + opT(-200, -170, '만화', 30, '#8A90A8', { w: 800, ls: 6 }) + `</g>`;
EM.opgreek = (t, lt, a) => { const s0 = emS0('opgreek'), A1 = emL1('a1'), A2l = emL1('a2'), A3 = emL1('a3'), A4 = emL1('a4'), A5 = emL1('a5');
  const tNot = opA('a1', ['아닙니다'], 0.82), tThk = opA('a1', ['사상가'], 0.6);
  const tBC = opA('a2', ['기원전'], 0.04), tPla = opA('a2', ['플라톤'], 0.18), tBook = opA('a2', ['국가'], 0.3), tOpen = opA('a2', ['펼치면'], 0.4), tLike = opA('a2', ['도플라밍고처럼', '정상결전'], 0.55), tCut = opA('a2', ['끼어드는'], 0.8);
  const tSoc = opA('a4', ['소크라테스'], 0.02), tQ = opA('a4', ['정의란'], 0.22), tBeast = opA('a4', ['야수'], 0.6), tFlip = opA('a4', ['엎어'], 0.9);
  const tStr = opA('a5', ['강자의', '강자'], 0.62);
  const sh = opCut(t, [[0], [A2l.t0 - 0.1], [tLike - 0.1], [A3.t0 - 0.12], [A4.t0 - 0.12], [tBeast - 0.1], [A5.t0 - 0.12]]);
  let g = '', ui = '', cam = [960, 540, 1];
  if (sh === 0) {   // 만화 칸: 줄 인형사 → '원조 아님' 도장
    g += opMarbleBg(t) + opComic(960, 470, 1.15, t, { laugh: 0.6 });
    if (t > tThk) ui += gfChipAt(t, tThk, 1420, 260, '사상가?', { size: 40, bg: '#E7DAFF' });
    if (t > tNot) ui += `<g transform="translate(960 470)">${gfStamp(t, tNot, '원조 아님', { size: 76 })}</g>`;
    cam = [960, 500, lerp(1.0, 1.06, emE(t, s0, A1.t1))];
  } else if (sh === 1) {   // 시간 거슬러 오르기 → 『국가』 1권이 펼쳐진다
    g += `<rect x="-800" y="-800" width="3520" height="2680" fill="#FFF2D8"/>` + gfRays(t, 960, 500, 1500, '#FFE2A8', 20, 0.6, -20);
    const yr = emE(t, A2l.t0, tBC + 0.4), op = emE(t, tOpen - 0.1, tOpen + 0.35);
    g += `<g transform="translate(960 220)"><rect x="-330" y="-62" width="660" height="124" rx="22" fill="#FFFFFF" ${opK(7)}/>${opT(0, 24, yr < 0.5 ? '2026년' : '기원전 4세기', 62, yr < 0.5 ? OP_INK : '#3E6FB0', { serif: 1, w: 900 })}<g transform="scale(1 ${f1(Math.abs(Math.cos(yr * Math.PI)) * 1000) / 1000})"></g></g>`;
    if (yr > 0.05 && yr < 0.95) g += `<g transform="translate(960 220) rotate(${f1(t * 900)})" opacity=".7"><path d="M-360 0 A360 360 0 0 1 360 0" fill="none" stroke="#E0B060" stroke-width="10" stroke-dasharray="30 30"/></g>`;
    g += opPhilCard(330, 600, gfIn(t, tPla - 0.1) * 0.85, t, 'plato');
    const inner = `<g opacity="${f1(op)}">${opT(-150, -130, '국가 · 1권', 30, '#7A5A30', { serif: 1, w: 900 })}<g transform="translate(150 20) scale(.55)">${opGreek({ t, seed: 41, x: -120, y: 180, s: 0.5, ex: emEx('z기본'), headFx: OP_SOC, look: [0.4, 0] })}${opGreek({ t, seed: 42, x: 140, y: 180, s: 0.5, ex: emEx('z버럭'), headFx: OP_THR, toga: '#F6E2D8', togaStripe: OP_RED, look: [-0.4, 0] })}</g>` +
      [-110, -70, -30, 10, 50, 90].map(yy => `<path d="M-250 ${yy} H-50" stroke="#C9BFA8" stroke-width="7" stroke-linecap="round"/>`).join('') + `</g>`;
    if (t > tBook - 0.2) g += `<g transform="translate(0 ${f1(-30 * (1 - gfIn(t, tBook - 0.2)))})">${opBook(1080, 640, gfIn(t, tBook - 0.2) * 1.15, '국가', { open: op, sub: '1권 · 플라톤', col: '#3E6FB0', inner })}</g>`;
    if (op > 0.6) g += gfStarBurst(t, tOpen + 0.2, 1080, 640, { n: 10, d: 0.5 });
    cam = [960, 540, lerp(1.0, 1.08, emE(t, A2l.t0, tLike))];
  } else {   // 아테네 토론장(그린 세트 + 깊이)
    const tq = sh === 2 ? [960, 680, 1.0] : sh === 3 ? [1360, 734, 1.75] : sh === 4 ? [900, 780, 1.25] : sh === 5 ? [1060, 770, 1.18] : [1260, 745, 1.55];
    const C = { x: tq[0], y: tq[1], z: tq[2] };
    const enter = emE(t, tBeast - 0.1, tBeast + 0.45), flip = emE(t, tFlip - 0.05, tFlip + 0.3), inT = sh >= 3 ? (sh === 3 ? 1 : sh >= 5 ? 1 : 0) : 0;
    const tx = sh === 3 ? 1360 : sh >= 5 ? lerp(2100, 1360, enter) : 2300, talk = sh === 6 && emL1('a5').t0 < t ? clamp(env(t) * 2.2, 0, 1) : 0;
    let main = '';
    // 제자 셋 + 소크라테스(왼쪽), 트라시마코스(오른쪽에서 뛰어듦)
    const shock = t > tFlip;
    main += opGreek({ t, seed: 43, x: 560, y: 990, s: 0.62, ex: emEx(shock ? 'z충격' : 'z기본'), headFx: OP_HAIR('#6A4A2A'), toga: '#D8ECFF', look: [shock ? 0.8 : 0.4, 0] });
    main += opGreek({ t, seed: 44, x: 720, y: 1000, s: 0.66, ex: emEx(shock ? 'z충격' : t > tQ ? 'z의심' : 'z기본'), headFx: OP_HAIR('#2A2A2A'), toga: '#FFE8C8', look: [0.5, 0] });
    main += opGreek({ t, seed: 41, x: 880, y: 1000, s: 0.7, ex: emEx(shock ? 'z당황' : 'z기본'), headFx: OP_SOC, look: [shock ? 0.9 : 0.3, -0.05], pose: t > tQ && t < tBeast ? A2.pose({ hR: [300, 280], hL: [150, 380] }) : undefined });
    main += opGreek({ t, seed: 45, x: 1440, y: 1000, s: 0.6, ex: emEx(shock ? 'z충격' : 'z기본'), headFx: OP_HAIR('#8A5A2A'), toga: '#E2F4D8', look: [-0.5, 0], rot: shock ? -8 : 0 });
    if (sh >= 3) { const run = sh === 5 && enter < 1, pose = sh === 6 ? A2.pose({ hR: [330, 220], hL: [80, 300] }) : run ? A2.pose({ hR: [300, 300], hL: [100, 260], fL: [130, 560, 0], fR: [290, 540, 0] }) : A2.pose({ hR: [310, 320], hL: [90, 320] });
      if (run) main += emSpeed(t, tx + 200, 760, 520, 300, 9, '#FFFFFF');
      main += gfActor(opGreek, { t, seed: 42, x: tx, y: 1000, s: 0.74, ex: talk > 0.05 ? moMouth('z', 'z버럭', talk) : emEx('z버럭'), headFx: OP_THR, toga: '#F6E2D8', togaStripe: OP_RED, look: [-0.6, 0], pose, rot: run ? -8 : 0 }, {}); }
    // 탁자(엎어짐) + 두루마리
    const rot = -180 * flip, ty = -90 * Math.sin(flip * Math.PI);
    if (sh !== 6) main += `<g transform="translate(${f1(1010 + 60 * flip)} ${f1(1090 - 69 + ty)}) rotate(${f1(rot)}) translate(0 69)">${opStoneTable(0, 0, 1.25, 0)}</g>`;
    [[900, 940, -8], [1010, 936, 12], [1120, 940, -4]].forEach(([x, y, r], i) => { const fl = flip, vx = (i - 1) * 260 - 80, vy = -520; const u = clamp((t - tFlip) / 0.9, 0, 1);
      main += t > tFlip ? opScroll(x + vx * u, y + vy * u + 1100 * u * u, 1, r + 400 * u) : opScroll(x, y, 1, r); });
    if (sh === 2 && t > tCut) main += `<circle cx="2050" cy="820" r="${f1(120 + 60 * Math.sin(t * 9))}" fill="url(#opSmoke)"/>` + gfEmote(t, tCut, 1440, 660, 'bang', { hold: 1.2 });
    g += stAgora(C, t, { main });
    if (shock) g += [560, 720, 1440].map((x, i) => gfEmote(t, tFlip + i * 0.08, x, 600, 'shock', { hold: 1.4 })).join('');
    if (sh === 5 && t > tFlip) g += gfStarBurst(t, tFlip + 0.05, 1110, 900, { n: 12, d: 0.6 });
    cam = [960, 540, 1];
    // 화면 위 글자: 소크라테스의 질문, 난입 배너, 이름표
    if (sh === 2) { ui += gfChipAt(t, tLike, 960, 210, '기원전 4세기 · 아테네', { size: 38, bg: '#FFFFFF' }); }
    if (sh === 3) { const k = gfIn(t, A3.t0 - 0.05); ui += `<g transform="translate(1180 230) rotate(-6) scale(${f1(k * 1000) / 1000})"><rect x="-300" y="-70" width="600" height="140" rx="18" fill="${OP_RED}" ${opK(8)}/>${opT(0, 34, '난입!', 96, '#FFFFFF', { w: 900, ls: 8 })}</g>` +
      gfChipAt(t, A3.t0 + 0.4, 1180, 400, '소피스트 · 트라시마코스', { size: 40, bg: '#FFE2D6' }); }
    if (sh === 4) { ui += opBubble(t, tQ - 0.1, 820, 250, '정의란 무엇인가?', { size: 48, serif: 1, tail: -60 }) + gfChipAt(t, tSoc + 0.1, 500, 400, '소크라테스와 제자들', { size: 34, bg: '#FFFFFF' }); }
    if (sh === 5) { ui += opBubble(t, emL1('a4').t0, 820, 250, '정의란 무엇인가?', { size: 48, serif: 1, tail: -60, out: tFlip - 0.1 }); if (t > tFlip) ui += `<g transform="translate(1110 330)">${gfStamp(t, tFlip + 0.05, '판 엎기!', { size: 70 })}</g>`; }
    if (sh === 6) { ui += opPoint(t, tStr, '규칙 갱신!'); ui += gfChipAt(t, A5.t0 + 0.2, 1500, 300, '트라시마코스', { size: 36, bg: '#FFE2D6' }); }
  }
  return { g, over: ui + opRuleNow(t), cam }; };

/* ---------- a6~a9: 차가운 논리 · 법전을 쓰는 왕 · '정의로운 시민' 훈장 · '반역자' 숙청 ---------- */
function opThrone(t, o = {}) { let g = `<rect x="-800" y="-800" width="3520" height="2680" fill="#FFF0DA"/>`;
  g += `<g data-qa="set">` + [160, 560, 1360, 1760].map(x => `<rect x="${x - 50}" y="80" width="100" height="800" fill="#FFFFFF" ${opK(6, '#C9A35A')}/><rect x="${x - 70}" y="60" width="140" height="36" rx="8" fill="${OP_GOLD}" ${opK(5, '#8A6A2A')}/>`).join('') +
    [360, 1560].map(x => `<path d="M${x - 90} 120 Q${x} 300 ${x + 90} 120 V560 Q${x} 620 ${x - 90} 560 Z" fill="#E5484D" opacity=".85" ${opK(5, '#8A2A2A')}/>`).join('') + `</g>`;
  g += `<rect x="-800" y="880" width="3520" height="900" fill="#E8D2B0"/><path d="M-800 880 H2720" ${opK(6, '#8A6A3A')}/><path d="M860 880 L760 1080 H1160 L1060 880 Z" fill="#C8303A"/>`;
  // 높은 단 + 왕좌
  g += `<g data-qa="set"><rect x="720" y="640" width="480" height="240" fill="#F4E2C4" ${opK(6, '#8A6A3A')}/>${[0, 1, 2].map(i => `<rect x="${700 - i * 30}" y="${800 + i * 30}" width="${520 + i * 60}" height="30" fill="#EAD4AE" ${opK(4, '#8A6A3A')}/>`).join('')}<path d="M840 640 V360 Q960 300 1080 360 V640 Z" fill="#C8303A" ${opK(7)}/><path d="M870 600 V400 Q960 356 1050 400 V600 Z" fill="#E5484D"/>${opCrown(960, 360, 0.8)}</g>`;
  return g; }
EM.oplaw = (t, lt, a) => { const s0 = emS0('oplaw'), A6 = emL1('a6'), A7 = emL1('a7'), A8 = emL1('a8'), A9 = emL1('a9');
  const tCold = opA('a6', ['차갑'], 0.7), tEra = opA('a7', ['어느'], 0.05), tEra2 = opA('a7', ['나라'], 0.18), tWeak = opA('a7', ['약자'], 0.5), tStr = opA('a7', ['권력', '지배자'], 0.75);
  const tRule = opA('a8', ['규칙'], 0.3), tLaw = opA('a8', ['법전'], 0.42), tObey = opA('a8', ['순응'], 0.62), tMed = opA('a8', ['정의로운'], 0.8);
  const tRebel = opA('a9', ['대들면'], 0.25), tTr = opA('a9', ['반역자'], 0.45), tEvil = opA('a9', ['악'], 0.62), tPurge = opA('a9', ['숙청'], 0.82);
  const sh = opCut(t, [[0], [A7.t0 - 0.12], [tRule - 0.1], [tObey - 0.1], [A9.t0 - 0.12]]);
  let g = '', ui = '', cam = [960, 540, 1];
  if (sh === 0) {   // 얼음처럼 차가운 카드
    g += `<rect x="-800" y="-800" width="3520" height="2680" fill="url(#opIce)"/>` + [[260, 200], [1700, 300], [420, 820], [1520, 860], [960, 140]].map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${f1(t * 10 + i * 30)})" opacity=".8">${gfStar4(26, '#FFFFFF', 4)}</g>`).join('');
    const fr = emE(t, tCold - 0.5, tCold + 0.6);
    g += `<rect x="-800" y="880" width="3520" height="900" fill="#EAF6FF"/><path d="M-800 880 H2720" ${opK(6, '#8FB8D6')}/>`;
    g += `<g transform="translate(900 880)"><path d="M-300 0 L-330 -420 L-120 -500 L260 -470 L320 -60 L300 0 Z" fill="#BFE6FF" opacity=".9" ${opK(8, '#5A9AC8')}/><g transform="translate(-10 -250) scale(3.2)" opacity=".85">${opScaleIcon(1, '#3A78B0')}</g><path d="M-250 -380 L-120 -440 M200 -420 L260 -300" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round" opacity=".8"/>` +
      `<rect x="-330" y="-500" width="650" height="500" fill="#FFFFFF" opacity="${f1(0.25 * fr)}"/></g>`;
    ui += `<g opacity="${f1(fr)}">${[[60, 50], [300, 40], [560, 60], [120, 140], [480, 150]].map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${i * 20})">${gfStar4(14, '#FFFFFF', 3)}</g>`).join('')}<rect x="48" y="36" width="660" height="116" rx="14" fill="#DDF2FF" opacity=".35"/></g>`;
    g += gfActor(emZ, { t, seed: 5, x: 1360, y: 880, s: 0.62, ex: emEx(t > tCold ? 'z소름' : 'z의심'), look: [-0.6, -0.2], pose: t > tCold ? A2.pose({ hL: [150, 330], hR: [250, 330] }) : A2.pose({ hL: [20, 290] }) }, {});
    if (t > tCold) g += `<circle cx="${f1(1300 + (t - tCold) * 30)}" cy="${f1(620 - (t - tCold) * 40)}" r="${f1(16 + (t - tCold) * 20)}" fill="#FFFFFF" opacity="${f1(Math.max(0, 0.8 - (t - tCold) * 0.6))}"/>`;
    // 온도계(0 아래로)
    const tm = emE(t, tCold - 0.3, tCold + 0.8);
    g += `<g transform="translate(330 560)" data-qa="set"><rect x="-30" y="-260" width="60" height="300" rx="30" fill="#FFFFFF" ${opK(6)}/><circle cx="0" cy="60" r="50" fill="#5AB4F0" ${opK(6)}/><rect x="-14" y="${f1(-200 + 180 * tm)}" width="28" height="${f1(260 - 180 * tm)}" rx="14" fill="#5AB4F0"/></g>`;
    if (t > tCold) ui += gfChipAt(t, tCold + 0.1, 1360, 330, '반박 난이도 ▲', { size: 40, bg: '#D9F0FF' });
    cam = [960, 540, lerp(1.0, 1.06, emE(t, s0, A6.t1))];
  } else if (sh <= 3) {   // 왕좌의 방: 왕이 큰 깃펜으로 법전을 쓴다
    g += opThrone(t);
    const wr = Math.sin(t * 6) * 18;
    g += opKing(960, 640, 0.55, '#FFFFFF');
    // 법전(왕 앞 받침대)
    g += `<g data-qa="set"><rect x="1080" y="560" width="40" height="80" fill="#B07A44" ${opK(5)}/></g>` + opBook(1180, 520, 0.5, '법전', { open: 1, col: '#8A2A2A', inner: [0, 1, 2, 3].map(i => `<path d="M${30} ${-140 + i * 70} H${f1(30 + 220 * clamp((t - tRule + 0.4 - i * 0.3) / 0.6, 0, 1))}" stroke="#3A2A1A" stroke-width="12" stroke-linecap="round"/>`).join('') });
    if (sh !== 3) g += opArm(1000, 500, 1180 + wr, 470 + Math.abs(wr) * 0.3) + `<g transform="translate(${f1(1190 + wr)} ${f1(470 + Math.abs(wr) * 0.3)}) rotate(-30)"><path d="M0 0 Q-20 -120 30 -220 Q50 -120 0 0 Z" fill="#FFFFFF" ${opK(5)}/></g>`;
    // 아래 사람들(약자)
    for (let i = 0; i < 9; i++) { const x = 160 + i * 200 + (i > 3 ? 220 : 0), y = 1010 + (i % 2) * 24; if (x > 760 && x < 1160) continue; g += opMini(x, y, 1.25, ['#9AA6B8', '#B8A08A', '#8AAAB8'][i % 3], t, i * 1.9, { fight: 0.05 }); }
    if (sh === 1) { const era = t < tEra2 ? 0 : t < tWeak ? 1 : 2;
      if (t > tEra) ui += gfChipAt(t, tEra, 1560, 260, ['고대', '중세', '현대'][era], { size: 42, bg: '#FFFFFF' }) + gfChipAt(t, tEra + 0.15, 1560, 350, ['어느 시대', '어느 나라', '어디든'][era], { size: 30, bg: '#FFF4D6' });
      if (t > tWeak) ui += gfChipAt(t, tWeak, 380, 820, '약자 ✗', { size: 40, bg: '#E2E6EE' });
      if (t > tStr) ui += gfChipAt(t, tStr, 960, 200, '강자(지배자) ○', { size: 44, bg: '#FFE08A' });
      cam = [960, 540, lerp(1.0, 1.05, emE(t, A7.t0, A7.t1))]; }
    if (sh === 2) { ui += gfChipAt(t, tLaw, 1180, 230, '강자에게 유리한 규칙', { size: 40, bg: '#FFE2D6' }); cam = [1140, 470, 1.9]; }
    if (sh === 3) { // 순응한 시민에게 훈장(왕의 손이 걸어 준다)
      const mv = emE(t, tMed - 0.5, tMed + 0.1), hx = lerp(1060, 1280, mv), hy = lerp(560, 790, mv);
      g += gfActor(emZ, { t, seed: 9, x: 1320, y: 1000, s: 0.6, vest: '#9FD3A0', ex: emEx(t > tMed ? 'z뿌듯' : 'z기본'), look: [-0.6, -0.4], pose: A2.pose({ hL: [150, 360], hR: [250, 360], dy: 30 }) }, {});
      g += opArm(1000, 500, hx, hy) +
        `<g transform="translate(${f1(hx)} ${f1(hy + 40)})"><path d="M-14 -40 L0 0 L14 -40" fill="none" stroke="${OP_RED}" stroke-width="8"/><circle r="28" fill="${OP_GOLD}" ${opK(5)}/>${gfStar5(14)}</g>`;
      if (t > tMed) ui += gfChipAt(t, tMed + 0.05, 1320, 400, '정의로운 시민', { size: 46, bg: '#FFE08A' }) + gfConfetti(t, tMed + 0.1, { x: 1320, y: 640, n: 26 });
      cam = [1180, 640, 1.35]; }
  } else {   // 대들면 '반역자' · '악' → 숙청(바닥 문이 열리고 떨어진다, 다치는 모습 없음)
    g += opThrone(t) + opKing(960, 640, 0.55, '#FFFFFF');
    const drop = emE(t, tPurge, tPurge + 0.5), door = emE(t, tPurge - 0.15, tPurge + 0.1);
    g += `<rect x="1180" y="980" width="300" height="40" fill="#3A2A1A" opacity="${f1(door)}"/>`;
    g += `<g opacity="${f1(1 - drop)}">` + gfActor(emZ, { t, seed: 11, x: 1330, y: 1000 + 400 * drop * drop, s: 0.6, vest: '#F2A65A', ex: emEx(t > tPurge ? 'z충격' : t > tTr ? 'z당황' : 'z버럭'), look: [-0.6, -0.3], pose: A2.pose({ hL: [50, 110], hR: [350, 110] }) }, {}) + `</g>`;
    g += `<path d="M1180 1000 L${f1(1180 + 150 * (1 - door))} ${f1(1000 + 120 * door)} M1480 1000 L${f1(1480 - 150 * (1 - door))} ${f1(1000 + 120 * door)}" stroke="#8A6A3A" stroke-width="16" stroke-linecap="round"/>`;
    if (t > tPurge + 0.3) g += gfPuff(t, tPurge + 0.3, 1330, 990, 1.4);
    if (t > tRebel) g += gfEmote(t, tRebel, 1330, 600, 'vein', { hold: 1.0 });
    if (t > tTr) ui += `<g transform="translate(1330 380)">${gfStamp(t, tTr, '반역자', { size: 64 })}</g>`;
    if (t > tEvil) ui += `<g transform="translate(1600 520)">${gfStamp(t, tEvil, '악', { size: 80, rot: 8 })}</g>`;
    if (t > tPurge) ui += gfChipAt(t, tPurge + 0.1, 960, 200, '숙청', { size: 46, bg: '#E2E6EE' });
    cam = [lerp(1150, 1100, emE(t, A9.t0, A9.t1)), 620, lerp(1.25, 1.35, emE(t, A9.t0, A9.t1))];
  }
  return { g, over: ui + opRuleNow(t), cam }; };

/* ---------- a10~a11: 원피스 세계 = 같은 구조(피라미드 → 800년 전 → 20명의 왕 → 구름 위 → 현상금) ---------- */
function opPyramid(x, y, s, k, t, o = {}) { if (k <= 0.01) return ''; return `<g transform="translate(${x} ${y}) scale(${f1(s * k * 1000) / 1000})"><path d="M0 -300 L300 200 H-300 Z" fill="#FFF4E0" ${opK(8)}/><path d="M-110 -116 H110 M-210 50 H210" stroke="#141414" stroke-width="6"/>` +
  `<path d="M0 -300 L110 -116 H-110 Z" fill="${OP_GOLD}" ${opK(6)}/>${opCrown(0, -150, 0.45)}` + opT(0, -10, o.mid || '규칙을 쓴다', 34, '#8A5A20', { w: 900 }) + opT(0, 150, o.low || '따르거나, 악당이 되거나', 32, '#555', { w: 800 }) + `</g>`; }
EM.opworld = (t, lt, a) => { const s0 = emS0('opworld'), A10 = emL1('a10'), A11 = emL1('a11');
  const tStr = opA('a10', ['구조'], 0.7), t800 = opA('a11', ['800', '팔백'], 0.03), t20 = opA('a11', ['20', '스무', '이십'], 0.14), tTop = opA('a11', ['정점'], 0.36), tSlave = opA('a11', ['노예제'], 0.5), tGod = opA('a11', ['신의'], 0.62), tRes = opA('a11', ['저항'], 0.72), tBad = opA('a11', ['악당'], 0.92);
  const sh = opCut(t, [[0], [A11.t0 - 0.12], [tTop - 0.15], [tRes - 0.1]]);
  let g = '', ui = '', cam = [960, 540, 1];
  if (sh === 0) { g += opSkyBg(t) + `<rect x="-800" y="760" width="3520" height="1000" fill="url(#opSea)"/>` + [[300, 800, 1], [1500, 820, 0.8], [900, 900, 0.6]].map(([x, y, s]) => `<path d="M${x - 140 * s} ${y} Q${x} ${y - 100 * s} ${x + 140 * s} ${y} Z" fill="#9BDB7E" ${opK(5)}/>`).join('');
    g += `<path d="M520 800 Q560 640 960 630 Q1360 640 1400 800 Z" fill="#E8D49A" ${opK(6, '#A08A50')}/><path d="M560 790 Q960 740 1360 790" fill="none" stroke="#9BDB7E" stroke-width="18"/>` + opPyramid(960, 440, 1, gfIn(t, s0 + 0.1), t, { mid: '강자 = 규칙', low: '약자' });
    if (t > tStr) ui += `<g transform="translate(1400 300)">${gfStamp(t, tStr, '원피스 세계관', { size: 56, col: '#2F74C0' })}</g>`;
    cam = [960, 520, lerp(1.0, 1.06, emE(t, s0, A10.t1))]; }
  else if (sh === 1) {   // 800년 전 전쟁 → 왕관 스무 개
    g += `<rect x="-800" y="-800" width="3520" height="2680" fill="#F6E0BA"/>` + gfRays(t, 960, 480, 1500, '#FFF2D6', 16, 0.6, 6);
    const w = gfIn(t, t800 - 0.1) * gfOut(t, t20 + 0.2, 0.25);
    if (w > 0.01) g += `<g opacity="${f1(w)}" filter="url(#opGray)">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => opMini(300 + i * 190, 900 + (i % 2) * 30, 1.6, i % 2 ? '#8A6A4A' : '#6A5A4A', t, i, { fight: 1 })).join('')}</g>`;
    const n = Math.min(20, Math.floor(clamp((t - t20 + 0.1) / 1.1, 0, 1) * 20));
    for (let i = 0; i < n; i++) { const col = i % 10, row = Math.floor(i / 10), x = 420 + col * 120, y = 420 + row * 170, k = gfIn(t, t20 - 0.1 + i * 0.055);
      g += `<g transform="translate(${x} ${y}) scale(${f1(k * 1000) / 1000})">${opShade(0, 60, 0.22, '#FFFFFF')}${opCrown(0, -55, 0.45)}</g>`; }
    if (t > t800) ui += gfChipAt(t, t800, 960, 190, '800년 전 · 전쟁', { size: 44, bg: '#FFFFFF' });
    if (t > t20 + 0.4) ui += gfChipAt(t, t20 + 0.4, 960, 800, `승자 · 왕 ${n}명`, { size: 44, bg: '#FFE08A' });
    cam = [960, 540, lerp(1.0, 1.05, emE(t, A11.t0, tTop))]; }
  else if (sh === 2) {   // 구름 위 궁전: 노예제 · 인간 사냥 = '신의 권리'
    g += opSkyBg(t, { sx: 1700, sy: 140 }) + `<rect x="-800" y="880" width="3520" height="900" fill="#BFD8EE"/>` + gfClouds(t, 860, 6, 4, 6, 0.9);
    const up = emE(t, tTop - 0.2, tTop + 0.5);
    g += opPalace(960, lerp(900, 560, up), 1.05, t) + [-150, -50, 50, 150].map(d => `<g>${opShade(960 + d, lerp(900, 560, up) - 300 * 1.05 + 10, 0.16, '#FFFFFF')}${opCrown(960 + d, lerp(900, 560, up) - 300 * 1.05 - 72, 0.3)}</g>`).join('');
    if (t > tTop) ui += gfChipAt(t, tTop + 0.05, 960, 150, '천룡인 · 세계정부', { size: 44, bg: '#FFFFFF' });
    if (t > tSlave) { const k = gfIn(t, tSlave); ui += `<g transform="translate(400 620) scale(${f1(k * 1000) / 1000})"><rect x="-230" y="-120" width="460" height="240" rx="20" fill="#FFFFFF" ${opK(7)}/>` + [-90, -30, 30, 90].map((x, i) => `<ellipse cx="${x}" cy="-30" rx="30" ry="18" fill="none" stroke="#8A8A9A" stroke-width="10" transform="rotate(${i % 2 ? 60 : 0} ${x} -30)"/>`).join('') + opT(0, 70, '노예제 · 인간 사냥', 40, OP_INK, { w: 900 }) + `</g>`; }
    if (t > tGod) ui += `<g transform="translate(400 470)">${gfStamp(t, tGod, '신의 권리', { size: 58, col: '#C8901E' })}</g>`;
    cam = [960, 540, lerp(1.0, 1.06, emE(t, tTop, tRes))]; }
  else {   // 저항하는 사람들 → 수배지가 붙는다
    g += opSkyBg(t) + `<g data-qa="set">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => stHouse(-100 + i * 260, 880, 200, 150 + (i % 3) * 40, ['#E5847A', '#7AA8E5', '#E5C07A'][i % 3], '#5A6A8A')).join('')}</g><rect x="-800" y="880" width="3520" height="900" fill="#E8D8B8"/><path d="M-800 880 H2720" ${opK(6, '#8A7A5A')}/>`;
    g += [300, 640, 980, 1320, 1660].map((x, i) => { const tp = tBad - 0.6 + i * 0.12, pk = gfIn(t, tp);
      return gfActor(emZ, { t, seed: 50 + i, x, y: 1000, s: 0.5, vest: ['#F2A65A', '#58BFA6', '#9FD3A0', '#E5A8C8', '#8FC2F0'][i], ex: emEx(t > tp ? 'z당황' : 'z버럭'), look: [0, -0.4], pose: A2.pose({ hL: [50, 110], hR: [350, 110] }) }, {}) +
        (t > tp ? `<g transform="translate(${x} ${f1(720 - 30 * (1 - pk))}) scale(${f1(0.42 * pk * 1000) / 1000})">${opPoster(t, 0, 0, 1)}</g>` : ''); }).join('');
    if (t > tRes) ui += gfChipAt(t, tRes, 960, 190, '저항하는 자', { size: 44, bg: '#FFFFFF' });
    if (t > tBad) ui += gfChipAt(t, tBad, 960, 290, '= 현상금 걸린 악당', { size: 44, bg: '#FFD7D7' });
    cam = [960, 600, lerp(1.0, 1.08, emE(t, tRes, A11.t1))]; }
  return { g, over: ui + opRuleNow(t), cam }; };

/* ---------- a12~a15: 다시 보기 · 등에 '정의' 깃발 · 도망치는 병사 · 모순을 비웃다 · 규칙 찍는 꼭대기 ---------- */
function opBackShade(x, y, s, t, o = {}) {   // 뒷모습의 큰 그림자 + 등에 꽂은 깃발 '정의'(세로). 장대는 등에 끈으로 묶여 있다
  const wv = i => Math.sin(t * 3 + i) * 8, gl = o.glitch || 0, cr = o.crack || 0;
  let g = `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s * 1000) / 1000})">`;
  g += `<path d="M-150 -360 Q-200 -180 -170 0 H170 Q200 -180 150 -360 Q0 -400 -150 -360 Z" fill="${o.col || '#E8ECF2'}" ${opK(8)}/><circle cx="0" cy="-500" r="140" fill="${o.col || '#E8ECF2'}" ${opK(8)}/>`;
  g += `<path d="M-120 -330 L110 -110 M120 -330 L-110 -110" stroke="#8A6A3A" stroke-width="16" stroke-linecap="round"/><path d="M40 -120 V-1100" stroke="#6A4A2A" stroke-width="20" stroke-linecap="round"/><rect x="18" y="-240" width="44" height="26" rx="6" fill="#8A6A3A"/>`;
  g += `<path d="M50 -1080 Q${f1(150 + wv(0))} -1060 ${f1(250 + wv(1))} -1080 V-700 Q${f1(150 + wv(2))} -680 50 -700 Z" fill="#FFFFFF" ${opK(8)}/>`;
  g += opT(150 + (gl > 0 ? Math.sin(t * 61) * 10 * gl : 0), -930, '정', 110, OP_INK, { serif: 1, w: 900 }) + opT(150 + (gl > 0 ? Math.sin(t * 47) * 10 * gl : 0), -770, '의', 110, OP_INK, { serif: 1, w: 900 });
  if (cr > 0.01) g += `<path d="M90 -1080 L130 -960 L100 -880 L170 -800 L130 -740 L190 -700" fill="none" stroke="${OP_RED}" stroke-width="${f1(10 * Math.min(1, cr * 2))}" stroke-dasharray="${f1(600 * cr)} 600" stroke-linecap="round"/>`;
  return g + `</g>`; }
function opPress(x, y, s, t, tHit, n = 0) {   // 규칙 찍는 큰 도장 기계
  const per = 0.9, ph = ((t - tHit) / per) % 1, down = t < tHit ? 0 : ph < 0.2 ? ph / 0.2 : ph < 0.35 ? 1 : 1 - (ph - 0.35) / 0.65;
  let g = `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s * 1000) / 1000})"><rect x="-260" y="-420" width="520" height="80" rx="14" fill="#8A9AB8" ${opK(7)}/><rect x="-220" y="-340" width="40" height="340" fill="#B8C4D8" ${opK(5)}/><rect x="180" y="-340" width="40" height="340" fill="#B8C4D8" ${opK(5)}/>`;
  g += `<g transform="translate(0 ${f1(-260 + 200 * down)})"><rect x="-30" y="-80" width="60" height="100" fill="#6A7A98" ${opK(5)}/><rect x="-150" y="0" width="300" height="70" rx="12" fill="${OP_RED}" ${opK(7)}/>${opT(0, 50, '규칙', 46, '#FFFFFF', { w: 900 })}</g>`;
  g += `<rect x="-280" y="0" width="560" height="40" rx="10" fill="#D8DEE8" ${opK(6)}/></g>`;
  return g; }
EM.opakainu = (t, lt, a) => { const s0 = emS0('opakainu'), A12 = emL1('a12'), A13 = emL1('a13'), A14 = emL1('a14'), A15 = emL1('a15');
  const tBack = opA('a13', ['등'], 0.03), tJus = opA('a13', ['정의'], 0.15), tAdm = opA('a13', ['아카이누'], 0.36), tRun = opA('a13', ['도망치는', '겁먹고'], 0.6), tMag = opA('a13', ['마그마'], 0.82);
  const tCon = opA('a14', ['모순'], 0.55), tLaugh = opA('a14', ['비웃은'], 0.75), tTop = opA('a15', ['꼭대기'], 0.4), tPrint = opA('a15', ['찍혀'], 0.62), tSaw = opA('a15', ['보고'], 0.8);
  const sh = opCut(t, [[0], [A13.t0 - 0.12], [tRun - 0.12], [A14.t0 - 0.12], [A15.t0 - 0.12]]);
  let g = '', ui = '', cam = [960, 540, 1];
  if (sh === 0) {   // 되감기: 전장 + 줄무늬
    g += opWarBg(t, { off: -(t - s0) * 40 }) + opMagma(t, 1, 5, s0 - 3);
    const rw = (t - s0) * 3; g += [0, 1, 2, 3, 4, 5].map(i => `<rect x="-800" y="${f1(((i * 200 + rw * 300) % 1300) - 100)}" width="3520" height="10" fill="#FFFFFF" opacity=".35"/>`).join('');
    ui += `<g transform="translate(1660 120)"><rect x="-200" y="-46" width="400" height="92" rx="16" fill="#141414" opacity=".8"/>${opT(-60, 18, '◀◀', 50, '#FFFFFF', { w: 900 })}${opT(70, 16, 'REPLAY', 40, '#FFFFFF', { w: 900, ls: 4 })}</g>` + gfChipAt(t, A12.t0 + 0.3, 960, 820, '정상결전 · 다시 보기', { size: 40, bg: '#FFFFFF' });
    cam = [960, 540, lerp(1.08, 1.0, emE(t, s0, A12.t1))]; }
  else if (sh <= 2) {   // 거대한 뒷모습 + '정의' 깃발 → 도망치는 작은 병사 → 마그마 파도(흔적: 모자만 남는다)
    g += opWarBg(t) + opBackShade(820, 1000, 0.72, t, {});
    const run = emE(t, tRun - 0.2, tMag + 0.2), mw = emE(t, tMag - 0.05, tMag + 0.7), sx = lerp(1300, 1720, run);
    if (sh === 2) {
      if (mw < 0.55) g += `<g opacity="${f1(1 - clamp((mw - 0.35) / 0.2, 0, 1))}">` + gfActor(emZ, { t, seed: 61, x: sx, y: 980 + Math.abs(Math.sin(t * 14)) * -10, s: 0.42, vest: '#9FC4E8', ex: emEx('z충격'), look: [-0.8, 0], pose: A2.pose({ hL: [90, 260], hR: [320, 320], fL: [120, 560, 0], fR: [290, 540, 0] }) }, {}) + `</g>`;
      if (t > tRun) g += gfEmote(t, tRun, sx, 720, 'sweat', { hold: 1.6 }) + emSpeed(t, sx - 200, 800, 260, 200, 6, '#FFFFFF');
      if (mw > 0.01) { const fx = 900 + 1100 * mw, n = 6; let d = `M860 1100 V900`; for (let i = 0; i < n; i++) { const x0 = 860 + (fx - 860) * i / n, x1 = 860 + (fx - 860) * (i + 1) / n; d += ` Q${f1((x0 + x1) / 2)} ${f1(850 + Math.sin(t * 8 + i) * 14)} ${f1(x1)} ${f1(900 + (i % 2) * 8)}`; } d += ` Q${f1(fx + 70)} 960 ${f1(fx + 20)} 1100 Z`;
        g += `<g opacity="${f1(1 - clamp((mw - 0.75) / 0.25, 0, 1))}"><ellipse cx="${f1(fx - 120)}" cy="960" rx="360" ry="170" fill="url(#opMag)"/><path d="${d}" fill="#FF8A3C" ${opK(6, '#B8401A')}/><path d="M880 940 H${f1(fx - 40)}" stroke="#FFD07A" stroke-width="14" stroke-linecap="round" stroke-dasharray="60 40" opacity=".8"/></g>`; }
      if (mw > 0.6) g += `<g transform="translate(${f1(1720)} 1000)"><ellipse cx="0" cy="-10" rx="44" ry="14" fill="#9FC4E8" ${opK(5)}/><path d="M-30 -14 Q0 -54 30 -14" fill="#FFFFFF" ${opK(5)}/></g><circle cx="1720" cy="${f1(940 - (t - tMag) * 40)}" r="${f1(50 + (t - tMag) * 30)}" fill="url(#opSmoke)"/>`;
      if (t > tMag + 0.5) ui += gfChipAt(t, tMag + 0.5, 1560, 420, '자기 편 병사를 처형', { size: 40, bg: '#FFE2D6' });
      cam = [1150, 680, 1.15]; }
    else { if (t > tJus) g += gfRing(t, tJus, 1007, 450, 60, 300, '#FFFFFF', 12, 0.5);
      if (t > tAdm) ui += gfChipAt(t, tAdm, 1420, 360, '해군 대장 · 아카이누', { size: 42, bg: '#FFFFFF' });
      if (t > tJus) ui += gfChipAt(t, tJus + 0.1, 1420, 260, "등에 '정의'", { size: 38, bg: '#FFF4D6' });
      cam = [lerp(980, 1000, emE(t, A13.t0, tRun)), lerp(520, 480, emE(t, A13.t0, tRun)), lerp(1.0, 1.15, emE(t, A13.t0, tRun))]; } }
  else if (sh === 3) {   // 금 가는 '정의' 깃발 ↔ 비웃는 줄 인형사
    g += opWarBg(t) + `<g clip-path="url(#opHalfL)">${opBackShade(520, 1060, 0.62, t, { crack: emE(t, tCon - 0.2, tCon + 0.4), glitch: t > tCon ? 0.6 : 0 })}</g>`;
    g += `<rect x="960" y="-800" width="1800" height="2680" fill="#F3E8FF"/><path d="M960 -100 V1200" stroke="#141414" stroke-width="10"/>` + opPup(1420, 1000, 0.95, t, { laugh: t > tLaugh - 0.3 ? 1 : 0.4, hR: [130, -320], hL: [-140, -260], grin: 1 });
    if (t > tLaugh) g += gfEmote(t, tLaugh, 1560, 480, 'note', { hold: 2 }) + gfEmote(t, tLaugh + 0.3, 1280, 500, 'note', { hold: 1.8 });
    if (t > tCon) ui += gfChipAt(t, tCon, 520, 200, '모순', { size: 54, bg: '#FFD7D7' });
    cam = [960, 540, 1]; }
  else {   // 구름 위 꼭대기: 규칙이 찍혀 나오고, 아이가 지켜본다
    g += opSkyBg(t, { sx: 260, sy: 160 }) + gfClouds(t, 900, 6, 4, 6, 1) + `<rect x="-800" y="960" width="3520" height="800" fill="#FFFFFF"/>`;
    g += opPalace(1500, 900, 0.9, t);
    g += opPress(820, 860, 1.1, t, tPrint - 0.4);
    const per = 0.9; for (let i = 0; i < 5; i++) { const u = ((t - tPrint + 0.4) / per - i * 0.999); if (u < 0 || t < tPrint - 0.4) continue; const p = Math.min(1, u / 1.2);
      g += `<g data-qa="set" transform="translate(${f1(820 - 260 * p - i * 6)} ${f1(900 + 40 * p - i * 14 * p)}) rotate(${f1(-10 * p + i * 4)})"><rect x="-70" y="-46" width="140" height="92" rx="8" fill="#FFFFFF" ${opK(5)}/>${opT(0, 14, '규칙', 34, OP_RED, { w: 900 })}</g>`; }
    // 작은 아이(보라, 조종 막대 없음)가 궁전 난간에서 본다
    g += opPup(1260, 960, 0.36, t, { bar: false, grin: 0.5, hR: [120, -260], hL: [-120, -260] });
    if (t > tSaw) g += gfEmote(t, tSaw, 1260, 740, 'spark', { hold: 1.6 });
    if (t > A15.t0) ui += gfChipAt(t, A15.t0 + 0.2, 1260, 230, '천룡인 출신', { size: 42, bg: '#FFFFFF' });
    if (t > tTop) ui += gfChipAt(t, tTop, 820, 230, '권력의 꼭대기', { size: 40, bg: '#FFE08A' });
    cam = [lerp(980, 1040, emE(t, A15.t0, A15.t1)), 640, lerp(1.0, 1.12, emE(t, A15.t0, A15.t1))]; }
  return { g, over: ui + opRuleNow(t), cam }; };

/* ---------- 공통: 알록달록한 마을(우리 디자인) ---------- */
function opTown(t, o = {}) { const night = o.night || 0, fy = o.fy || 880;
  let g = night > 0.5 ? `<rect x="-800" y="-800" width="3520" height="2680" fill="url(#opNight)"/>` + Array.from({ length: 40 }, (_, i) => `<circle cx="${f1(-300 + stR(i, 3) * 2500)}" cy="${f1(-200 + stR(i, 4) * 600)}" r="${f1(2 + stR(i, 5) * 2)}" fill="#FFFFFF" opacity="${f1(0.4 + 0.5 * Math.abs(Math.sin(t + i)))}"/>`).join('') + `<circle cx="1560" cy="170" r="70" fill="#FFF6C8"/><circle cx="1560" cy="170" r="130" fill="#FFF6C8" opacity=".18"/>` : opSkyBg(t, { sx: o.sx || 1640 });
  const cols = ['#FF9AA8', '#FFD36A', '#8FD3F0', '#B8E28A', '#F7A86A', '#C8A8F0'];
  g += `<g data-qa="set">`;
  for (let i = 0; i < 11; i++) { const x = -300 + i * 240, h = 250 + (i * 37 % 3) * 60, w = 210, c = cols[i % 6];
    g += `<rect x="${x}" y="${fy - 40 - h}" width="${w}" height="${h}" fill="${c}" ${opK(5)}/><path d="M${x - 12} ${fy - 40 - h} L${x + w / 2} ${fy - 40 - h - 80} L${x + w + 12} ${fy - 40 - h} Z" fill="#E5484D" ${opK(5)}/>` +
      [0, 1].map(r => [0, 1].map(cc => `<rect x="${x + 30 + cc * 100}" y="${fy - h + 10 + r * 100}" width="50" height="60" rx="6" fill="${night > 0.5 ? '#FFE08A' : '#E9F6FF'}" ${opK(4)}/><rect x="${x + 26 + cc * 100}" y="${fy - h + 68 + r * 100}" width="58" height="14" rx="4" fill="#7ACB6A" ${opK(3)}/>`).join('')).join(''); }
  g += `</g>` + [[-200, 300], [500, 260], [1300, 290], [2000, 270]].map(([x, y]) => `<path d="M${x} ${y} Q${x + 200} ${y + 60} ${x + 400} ${y}" fill="none" stroke="#6A4A2A" stroke-width="4"/>` + [0, 1, 2, 3, 4].map(i => `<path d="M${x + 40 + i * 80} ${f1(y + 18 + Math.sin(i / 4 * Math.PI) * 40)} l16 34 l16 -34 Z" fill="${cols[(i + 2) % 6]}" ${opK(3)}/>`).join('')).join('');
  g += `<rect x="-800" y="${fy - 40}" width="3520" height="1000" fill="${night > 0.5 ? '#C9B8E8' : '#F4E2C4'}"/><path d="M-800 ${fy - 40} H2720" ${opK(6, '#8A6A3A')}/>` + Array.from({ length: 16 }, (_, i) => `<path d="M${-700 + i * 220} ${fy - 40} L${-760 + i * 220 - 120} 1400" stroke="${night > 0.5 ? '#B0A0D8' : '#E2CCA8'}" stroke-width="4"/>`).join('');
  return g; }
// 태엽 장난감(사람이 장난감이 된 모습): 몸은 같은 막대 인물, 등에 태엽 + 발판
const opWind = (x, y, s, t) => `<g transform="translate(${f1(x - 120 * s)} ${f1(y - 330 * s)}) scale(${f1(s * 1000) / 1000})"><rect x="-16" y="-8" width="32" height="16" fill="#C9A35A" ${opK(4)}/><g transform="rotate(${f1(t * 200)})"><path d="M-40 -10 Q-60 0 -40 10 Z M40 -10 Q60 0 40 10 Z" fill="#E8C878" ${opK(4)}/><circle r="10" fill="#C9A35A" ${opK(3)}/></g></g>`;

/* ---------- b1~b5: 다음 단계 · 머릿속 조작 · 푸코의 해부 · 진실 공장 ---------- */
function opFactory(t, o = {}) { let g = `<rect x="-800" y="-800" width="3520" height="2680" fill="#EAF3FF"/>` + [0, 1, 2, 3].map(i => `<rect x="${-200 + i * 600}" y="120" width="360" height="260" rx="12" fill="#CDE8FF" ${opK(6, '#8AA4C8')}/><path d="M${-20 + i * 600} 120 V380 M${-200 + i * 600} 250 H${160 + i * 600}" stroke="#8AA4C8" stroke-width="6"/>`).join('');
  g += `<rect x="-800" y="880" width="3520" height="900" fill="#D9E2EE"/><path d="M-800 880 H2720" ${opK(6, '#7A8AA8')}/>`;
  // 큰 기계 '권력'(왼쪽) + 굴뚝 연기
  g += `<g data-qa="set"><rect x="-60" y="380" width="520" height="500" rx="30" fill="#6B3FA0" ${opK(8)}/><rect x="40" y="180" width="80" height="220" fill="#8A6AC0" ${opK(6)}/>${opT(200, 560, '권력', 96, '#FFFFFF', { serif: 1, w: 900 })}` +
    [0, 1, 2].map(i => { const ph = (t * 0.5 + i / 3) % 1; return `<circle cx="${f1(80 + Math.sin(ph * 6 + i) * 30)}" cy="${f1(170 - ph * 300)}" r="${f1(30 + ph * 60)}" fill="url(#opSmoke)" opacity="${f1(1 - ph)}"/>`; }).join('') +
    [[140, 700], [300, 700]].map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${f1(t * (i ? -90 : 90))})"><circle r="56" fill="${OP_GOLD}" ${opK(6)}/>${[0, 1, 2, 3, 4, 5].map(k => `<rect x="-12" y="-74" width="24" height="24" fill="${OP_GOLD}" ${opK(4)} transform="rotate(${k * 60})"/>`).join('')}<circle r="18" fill="#FFFFFF" ${opK(4)}/></g>`).join('') + `</g>`;
  // 컨베이어
  g += `<rect x="460" y="760" width="2400" height="40" rx="20" fill="#5A6A88" ${opK(6)}/>` + Array.from({ length: 30 }, (_, i) => `<circle cx="${f1(480 + ((i * 80 + t * 120) % 2400))}" cy="780" r="12" fill="#C9D2E2"/>`).join('') + [700, 1300, 1900].map(x => `<rect x="${x - 10}" y="800" width="20" height="80" fill="#5A6A88" ${opK(4)}/>`).join('');
  return g; }
EM.opfoucault = (t, lt, a) => { const s0 = emS0('opfoucault'), B1 = emL1('b1'), B2 = emL1('b2'), B3 = emL1('b3'), B4 = emL1('b4'), B5 = emL1('b5');
  const tScary = opA('b1', ['무서운'], 0.4), tLaw = opA('b2', ['법만'], 0.15), tOver = opA('b2', ['넘어'], 0.32), tMem = opA('b2', ['기억'], 0.5), tTru = opA('b2', ['진실'], 0.6), tFake = opA('b2', ['조작'], 0.78), tHow = opA('b2', ['어떻게'], 0.9);
  const tFou = opA('b3', ['푸코'], 0.4), tCut = opA('b3', ['해부'], 0.85), tOut = opA('b4', ['바깥'], 0.15), tPure = opA('b4', ['순수'], 0.3), tMake = opA('b4', ['생산'], 0.86);
  const tCom = opA('b5', ['상식'], 0.12), tBook = opA('b5', ['교과서'], 0.25), tHero = opA('b5', ['영웅'], 0.42), tTr = opA('b5', ['역적'], 0.5), tFil = opA('b5', ['필터링'], 0.72), tDis = opA('b5', ['유통'], 0.82);
  const sh = opCut(t, [[0], [B2.t0 - 0.12], [tMem - 0.15], [B3.t0 - 0.12], [B4.t0 - 0.12], [B5.t0 - 0.12]]);
  let g = '', ui = '', cam = [960, 540, 1];
  if (sh === 0) {   // 다음 단계 문: 문틈의 보랏빛, 제로가 침을 삼킨다
    g += `<rect x="-800" y="-800" width="3520" height="2680" fill="#FFF4DE"/>` + [0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${-200 + i * 340}" y="-100" width="170" height="980" fill="#FCE8C4"/>`).join('') + `<rect x="-800" y="880" width="3520" height="900" fill="#E3B98A"/><path d="M-800 880 H2720" ${opK(6)}/>`;
    const op = emE(t, s0 + 0.3, tScary + 0.2);
    g += `<g data-qa="set"><rect x="760" y="300" width="400" height="580" rx="10" fill="#8A5A3A" ${opK(8)}/><rect x="780" y="320" width="360" height="560" fill="#C9A8F0"/><circle cx="960" cy="600" r="${f1(120 + 300 * op)}" fill="#E7DAFF" opacity=".8"/>` +
      `<g transform="translate(780 320) scale(${f1(1 - 0.75 * op)} 1)"><rect width="360" height="560" fill="#B07A44" ${opK(7)}/><circle cx="310" cy="300" r="16" fill="${OP_GOLD}" ${opK(4)}/></g><rect x="820" y="220" width="280" height="70" rx="14" fill="${OP_RED}" ${opK(6)}/>${opT(960, 270, 'STAGE 2', 44, '#FFFFFF', { w: 900, ls: 4 })}</g>`;
    g += gfActor(emZ, { t, seed: 5, x: 1360, y: 880, s: 0.7, ex: emEx(t > tScary ? 'z당황' : 'z기본'), look: [-0.7, -0.1], pose: A2.pose({ hL: [150, 330], hR: [250, 330] }) }, {});
    if (t > tScary) g += gfEmote(t, tScary, 1440, 440, 'sweat', { hold: 1.6 });
    cam = [lerp(1060, 1100, emE(t, s0, B1.t1)), 560, lerp(1.0, 1.12, emE(t, s0, B1.t1))];
  } else if (sh === 1) {   // 세 계단: 법 → 기억 → 진실
    g += `<rect x="-800" y="-800" width="3520" height="2680" fill="#F3EDFF"/>` + gfRays(t, 1500, 200, 1400, '#FFFFFF', 14, 0.5, 4) + `<rect x="-800" y="880" width="3520" height="900" fill="#DDD2F2"/><path d="M-800 880 H2720" ${opK(6, '#8A7AB0')}/>`;
    const st = [['법', '#FFE08A', tLaw], ['기억', '#FFD7E2', tMem - 0.2], ['진실', '#D9F0FF', tMem]];
    st.forEach(([lb, c, tt], i) => { const k = gfIn(t, B2.t0 + 0.05 + i * 0.25); g += `<g transform="translate(${500 + i * 460} ${880}) scale(1 ${f1(k * 1000) / 1000})"><rect x="-200" y="${-160 - i * 170}" width="400" height="${160 + i * 170}" fill="${c}" ${opK(7)}/>${opT(0, -100 - i * 170, lb, 64, OP_INK, { w: 900 })}${opT(0, -36 - i * 170, 'Lv.' + (i + 1), 32, '#8A7AB0', { w: 800 })}</g>`; });
    const c1 = emE(t, tLaw - 0.3, tLaw + 0.15), c2 = emE(t, tOver - 0.1, tOver + 0.35), c3 = emE(t, tMem - 0.6, tMem - 0.15);
    const kx = c3 > 0 ? lerp(960, 1420, c3) : c2 > 0 ? lerp(500, 960, c2) : lerp(160, 500, c1), base = c3 > 0 ? lerp(550, 380, c3) : c2 > 0 ? lerp(720, 550, c2) : lerp(880, 720, c1), hop = Math.sin(Math.PI * (c3 > 0 && c3 < 1 ? c3 : c2 > 0 && c2 < 1 ? c2 : c1 < 1 ? c1 : 0)) * 90;
    g += opKing(kx, base - hop, 0.36, '#FFFFFF');
    if (t > tOver) ui += gfChipAt(t, tOver, 1420, 260, '수준을 넘어', { size: 40, bg: '#FFFFFF' });
    cam = [960, 560, 1.0];
  } else if (sh === 2) {   // 머릿속 그림이 실에 매달려 바뀐다
    g += opTown(t) + gfActor(emZ, { t, seed: 70, x: 720, y: 880, s: 0.75, vest: '#8FD3F0', ex: emEx(t > tFake ? 'z멍' : 'z빵긋'), look: [0.5, -0.4] }, {});
    const sw = emE(t, tFake - 0.25, tFake + 0.15);
    let inner = sw < 0.5 ? `<rect x="-200" y="-120" width="400" height="240" fill="#BFE6FF"/>${gfSun(120, -60, 30, t)}<path d="M-200 60 Q0 20 200 60 V120 H-200 Z" fill="#9BDB7E"/>${opShade(-40, 90, 0.3, '#FFB070')}${opT(80, 40, '영웅', 30, OP_INK, { w: 900 })}`
      : `<rect x="-200" y="-120" width="400" height="240" fill="#E7DAFF"/>${opShade(-40, 90, 0.3, '#9A8AB8')}${opT(80, 40, '역적', 30, OP_RED, { w: 900 })}<path d="M-200 60 Q0 20 200 60 V120 H-200 Z" fill="#C9B8E8"/>`;
    g += emThink(t, s0, 1180, 380, 460, 290, `<g transform="scale(${f1(Math.max(0.05, Math.abs(Math.cos(sw * Math.PI))) * 1000) / 1000} 1)">${inner}</g>`);
    const pull = emE(t, tFake - 0.7, tFake - 0.25);
    g += [1080, 1180, 1280].map((x, i) => `<path d="M${x + 60} -200 Q${x + 40 + Math.sin(t * 2 + i) * 10} 100 ${x} ${f1(lerp(-100, 250, pull))}" fill="none" stroke="#E9F2FF" stroke-width="4"/>`).join('');
    if (t > tMem) ui += gfChipAt(t, tMem, 1040, 680, '기억', { size: 40, bg: '#FFD7E2' });
    if (t > tTru) ui += gfChipAt(t, tTru, 1320, 680, '진실', { size: 40, bg: '#D9F0FF' });
    if (t > tFake) ui += `<g transform="translate(1180 380)" data-qa="cover">${gfStamp(t, tFake, '조작', { size: 66 })}</g>`;
    if (t > tHow) g += gfEmote(t, tHow, 720, 420, 'q', { hold: 1.4 });
    cam = [1000, 520, lerp(1.0, 1.06, emE(t, tMem, B2.t1))];
  } else if (sh === 3) {   // 푸코의 연구실: '권력' 덩어리를 돋보기로 열어 본다
    g += `<rect x="-800" y="-800" width="3520" height="2680" fill="#FFF6E6"/>` + emShelf(-100, 300, 900, 3) + emShelf(-100, 520, 900, 5) + emShelf(1200, 300, 900, 7) + `<rect x="-800" y="880" width="3520" height="900" fill="#D9B48A"/><path d="M-800 880 H2720" ${opK(6)}/>`;
    g += emTable(1180, 880, 700, 200);
    const op = emE(t, tCut - 0.1, tCut + 0.4);
    g += `<g transform="translate(1180 600)"><g transform="translate(${f1(-90 * op)} 0) rotate(${f1(-12 * op)})"><path d="M-160 -100 H0 V80 H-160 Z" fill="#6B3FA0" ${opK(7)}/></g><g transform="translate(${f1(90 * op)} 0) rotate(${f1(12 * op)})"><path d="M0 -100 H160 V80 H0 Z" fill="#6B3FA0" ${opK(7)}/></g>` +
      (op < 0.3 ? opT(0, 10, '권력', 64, '#FFFFFF', { serif: 1, w: 900 }) : `<g opacity="${f1(op)}">${[[-40, -20], [40, 30]].map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${f1(t * (i ? -80 : 80))})"><circle r="40" fill="${OP_GOLD}" ${opK(5)}/><circle r="12" fill="#FFF" ${opK(3)}/></g>`).join('')}</g>`) + `</g>`;
    g += `<g transform="translate(${f1(lerp(1500, 1300, emE(t, B3.t0, tCut)))} ${f1(lerp(420, 520, emE(t, B3.t0, tCut)))}) rotate(-30)"><circle r="90" fill="#DDF2FF" opacity=".55" ${opK(10)}/><rect x="-16" y="90" width="32" height="160" rx="12" fill="#8A5A3A" ${opK(6)}/></g>`;
    ui += opPhilCard(400, 450, gfIn(t, tFou - 0.2), t, 'foucault') + (t > tFou ? `<circle cx="412" cy="236" r="14" fill="${OP_RED}" ${opK(4)}/>` : '');
    if (t > tCut) ui += gfChipAt(t, tCut + 0.1, 1180, 260, '권력의 본질 = 해부', { size: 40, bg: '#E7DAFF' });
    cam = [960, 540, lerp(1.0, 1.05, emE(t, B3.t0, B3.t1))];
  } else {   // 진실 공장
    g += opFactory(t);
    const prod = (x0, txt, c, t0, i) => { if (t < t0) return ''; const x = Math.min(x0 + (t - t0) * 190, 3000), k = gfIn(t, t0) * clamp((1800 - x) / 80, 0, 1);      // v2: 오른쪽 끝(공장 출구)에서 작아지며 사라진다(목소리가 길어져 상자가 화면 끝에 닿음)
      if (k <= 0.01) return '';
      return `<g transform="translate(${f1(x)} 730) scale(${f1(k * 1000) / 1000})"><rect x="-80" y="-60" width="160" height="110" rx="12" fill="${c}" ${opK(6)}/>${opT(0, 14, txt, 40, OP_INK, { w: 900 })}</g>`; };
    if (sh === 4) { for (let i = 0; i < 8; i++) g += prod(520, '진실', '#FFFFFF', B4.t0 + i * 1.0 - 0.5, i);
      if (t > tOut) { g += `<g transform="translate(1600 330)">${gfTwinkle(t, 0, 0, 50, 1, '#FFE08A')}${opT(0, -90, '바깥의 순수한 진실', 34, '#8A7AB0', { w: 800 })}</g>`; ui += t > tPure + 0.3 ? `<g transform="translate(1600 360)" data-qa="cover">${gfStamp(t, tPure + 0.3, '없음', { size: 56 })}</g>` : ''; }
      if (t > tMake) ui += opPoint(t, tMake, '진실을 생산한다', { ax: 980, ay: 300 });
      cam = [lerp(960, 1000, emE(t, B4.t0, B4.t1)), 540, lerp(1.0, 1.05, emE(t, B4.t0, B4.t1))]; }
    else { const off = (t - B5.t0) * 20, slot = (x, txt, c, t0) => t < t0 ? '' : `<g transform="translate(${f1(x + off)} 730) scale(${f1(gfIn(t, t0) * 1000) / 1000})"><rect x="-90" y="-60" width="180" height="110" rx="12" fill="${c}" ${opK(6)}/>${opT(0, 14, txt, 40, OP_INK, { w: 900 })}</g>`;
      g += slot(640, '상식', '#FFF4D6', tCom) + slot(880, '교과서', '#D9F0FF', tBook) + slot(1120, '영웅', '#FFE08A', tHero) + slot(1340, '역적', '#FFD7D7', tTr);
      // 걸러내는 깔때기(필터)
      const fk = gfIn(t, tFil - 0.2); if (fk > 0.01) g += `<g transform="translate(1250 500) scale(${f1(fk * 1000) / 1000})"><path d="M-160 -120 H160 L40 40 V120 H-40 V40 Z" fill="#FFFFFF" opacity=".9" ${opK(7)}/>${opT(0, -50, '필터', 40, '#6B3FA0', { w: 900 })}</g>`;
      // 실어 나르는 트럭(유통)
      const tr = emE(t, tDis, tDis + 2.5), tx = lerp(2000, 2800, tr);
      g += `<g transform="translate(${f1(tx)} 880)" data-qa="set"><rect x="-200" y="-220" width="260" height="170" rx="10" fill="#FFFFFF" ${opK(7)}/>${opT(-70, -120, '유통', 44, '#6B3FA0', { w: 900 })}<path d="M60 -170 H140 L190 -110 V-50 H60 Z" fill="#8FD3F0" ${opK(7)}/><circle cx="-130" cy="-40" r="40" fill="#3A3A4A" ${opK(6)}/><circle cx="120" cy="-40" r="40" fill="#3A3A4A" ${opK(6)}/></g>`;
      const pan = emE(t, B5.t0, tFil); cam = [lerp(900, 1300, pan), 560, 1.15]; }
  }
  return { g, over: ui + opRuleNow(t), cam }; };

/* ---------- b6~b10: 꼭두각시 왕국 — 왕관을 빼앗는 수법 · 밤의 조종 · 자작극 · 하룻밤 머리기사 ---------- */
EM.opdress = (t, lt, a) => { const s0 = emS0('opdress'), B6 = emL1('b6'), B7 = emL1('b7'), B8 = emL1('b8'), B9 = emL1('b9'), B10 = emL1('b10');
  const tAuth = opA('b6', ['작가'], 0.1), tFou = opA('b6', ['푸코'], 0.3), tDr = opA('b6', ['드레스로자'], 0.45), tGoose = opA('b6', ['소름'], 0.65);
  const tRiku = opA('b7', ['리쿠'], 0.2), tTake = opA('b7', ['빼앗은'], 0.55), tTrick = opA('b7', ['수법'], 0.75), tForce = opA('b8', ['힘으로'], 0.3), tNot = opA('b8', ['아닙니다'], 0.8);
  const tStr = opA('b9', ['실실', '조종'], 0.12), tCut = opA('b9', ['베게'], 0.4), tHero = opA('b9', ['짜고'], 0.62), tSub = opA('b9', ['제압'], 0.9);
  const tNight = opA('b10', ['하룻밤'], 0.1), tTy = opA('b10', ['폭군'], 0.35), tHer = opA('b10', ['구국', '영웅'], 0.75);
  const sh = opCut(t, [[0], [B7.t0 - 0.12], [B8.t0 - 0.12], [B9.t0 - 0.12], [tHero - 0.12], [B10.t0 - 0.12]]);
  let g = '', ui = '', cam = [960, 540, 1];
  if (sh === 0) { g += opTown(t);
    g += gfActor(emZ, { t, seed: 5, x: 1500, y: 880, s: 0.8, ex: emEx('z반짝'), look: [-0.5, -0.2], pose: A2.pose({ hL: [150, 330], hR: [250, 330] }) }, {}) + `<g transform="translate(1500 ${f1(880 - 230 * 0.8)}) rotate(-4)"><rect x="-74" y="-54" width="148" height="104" rx="8" fill="#FF8A5B" ${opK(6)}/>${opT(0, 12, '만화', 34, '#FFFFFF', { w: 900 })}</g>`;
    if (t > tGoose) g += gfEmote(t, tGoose, 1580, 400, 'spark', { hold: 1.6 }) + gfChipAt(t, tGoose + 0.1, 1500, 300, '소름 돋는 디테일', { size: 34, bg: '#FFF6C8' });
    ui += opStageCard(t, gfIn(t, tDr - 0.1) * gfOut(t, tGoose + 0.6, 0.25), '드레스로자 편', 'STAGE');
    if (t > tAuth) ui += gfChipAt(t, tAuth, 520, 240, '작가 · 오다 에이치로', { size: 36, bg: '#FFFFFF' });
    if (t > tFou) ui += gfChipAt(t, tFou, 520, 330, '푸코의 철학 → 이야기로', { size: 34, bg: '#E7DAFF' });
    cam = [lerp(960, 1100, emE(t, s0, B6.t1)), 540, lerp(1.0, 1.08, emE(t, s0, B6.t1))]; }
  else if (sh <= 2) {   // 왕좌의 방: 착한 왕의 왕관을 줄 인형사의 손이 가져간다
    g += opThrone(t);
    const tk = emE(t, tTake - 0.45, tTake + 0.25), cx = lerp(960, 760, tk), cy = lerp(640 - 510 * 0.55, 400, tk);
    g += opKing(960, 640, 0.55, '#FFF2D0', { crown: false }) + opCrown(cx, cy, 0.5);
    g += opPup(560, 880, 0.78, t, { laugh: t > tTake ? 0.8 : 0.2, hL: [-130, -260], hR: [lerp(120, 260, tk), lerp(-300, -620, tk) * 0.98], bar: false });
    if (sh === 1) { if (t > tRiku) ui += gfChipAt(t, tRiku, 960, 220, '착한 왕 · 리쿠', { size: 40, bg: '#FFF4D6' }); if (t > tTrick) g += gfEmote(t, tTrick, 960, 330, 'q', { hold: 1.2 }); cam = [800, 560, lerp(1.0, 1.08, emE(t, B7.t0, B7.t1))]; }
    else { const k = gfIn(t, tForce - 0.1); ui += `<g transform="translate(1440 520) scale(${f1(k * 1000) / 1000})"><rect x="-230" y="-150" width="460" height="300" rx="22" fill="#FFFFFF" ${opK(8)}/>` + [0, 1, 2, 3, 4].map(i => opMini(-160 + i * 80, 90, 1.4, '#9AA6B8', t, i)).join('') + opT(0, -80, '힘으로 침공', 44, OP_INK, { w: 900 }) + `</g>`;
      if (t > tNot) ui += `<g transform="translate(1440 520)">${gfStamp(t, tNot - 0.1, '아님', { size: 72 })}</g>`; cam = [960, 540, 1.0]; } }
  else if (sh === 3) {   // 밤의 광장: 왕의 몸에 실 · 칼은 허공을 가르고 사람들은 달아난다
    g += opTown(t, { night: 1 });
    const sw = Math.sin((t - tCut) * 7) * (t > tCut ? 1 : 0);
    g += [-30, 0, 30].map((d, i) => `<path d="M${960 + d * 3} -300 Q${960 + d + Math.sin(t * 2 + i) * 14} 200 ${960 + d} ${520 + Math.abs(d)}" fill="none" stroke="#F4FAFF" stroke-width="4"/>`).join('');
    g += opKing(960, 880, 0.6, '#FFF2D0') + opArm(1015, 700, 1130 + 30 * sw, 650 - 40 * sw, '#FFF2D0') + `<g transform="translate(${f1(1130 + 30 * sw)} ${f1(650 - 40 * sw)}) rotate(${f1(40 + 40 * sw)})"><rect x="-8" y="-220" width="16" height="200" rx="6" fill="#D8DEE8" ${opK(5)}/><rect x="-40" y="-24" width="80" height="16" rx="6" fill="${OP_GOLD}" ${opK(4)}/></g>`;
    g += [[1300, 0], [1500, 1], [620, 2], [440, 3]].map(([x0, i]) => { const run = clamp((t - tCut - i * 0.1) / 2.5, 0, 1), x = x0 + (x0 > 960 ? 1 : -1) * 380 * run; if (t < tCut) return gfActor(emZ, { t, seed: 80 + i, x, y: 880, s: 0.5, vest: ['#FF9AA8', '#8FD3F0', '#B8E28A', '#FFD36A'][i], ex: emEx('z기본'), look: [x0 > 960 ? -0.6 : 0.6, 0] }, {}); return gfActor(emZ, { t, seed: 80 + i, x, y: 880, s: 0.5, vest: ['#FF9AA8', '#8FD3F0', '#B8E28A', '#FFD36A'][i], ex: emEx('z충격'), look: [x0 > 960 ? -0.8 : 0.8, 0], pose: A2.pose({ hL: [80, 200], hR: [320, 200] }) }, {}) + gfEmote(t, tCut + i * 0.1, x, 560, 'shock', { hold: 1.2 }); }).join('');
    if (t > tStr) ui += gfChipAt(t, tStr, 520, 240, '실실 열매 · 몸을 조종', { size: 38, bg: '#E7DAFF' });
    ui += gfChipAt(t, tStr + 0.6, 960, 330, '리쿠 왕', { size: 32, bg: '#FFF4D6' });
    cam = [960, 560, lerp(1.0, 1.08, emE(t, B9.t0, tHero))]; }
  else if (sh === 4) {   // 자작극: 줄 인형사가 '영웅'처럼 내려와 왕을 붙잡는다
    g += opTown(t, { night: 1 });
    const dn = emE(t, tHero - 0.1, tHero + 0.6);
    g += opKing(1100, 880, 0.6, '#FFF2D0', { op: 1 }) + `<path d="M1040 700 L1160 760 M1040 760 L1160 700" stroke="#C9A35A" stroke-width="14" stroke-linecap="round" opacity="${f1(emE(t, tSub - 0.2, tSub + 0.2))}"/>`;
    g += opPup(760, lerp(300, 880, dn), 0.8, t, { laugh: 0.2, grin: 1, hR: [130, -420], hL: [-130, -300], str: 300 });
    if (dn > 0.95) g += gfStarBurst(t, tHero + 0.6, 760, 860, { n: 10, d: 0.5 });
    ui += gfChipAt(t, tHero + 0.3, 760, 220, '짜고 친 영웅', { size: 42, bg: '#FFE08A' });
    if (t > tSub) ui += `<g transform="translate(1300 400)">${gfStamp(t, tSub, '자작극', { size: 64, col: '#6B3FA0' })}</g>`;
    cam = [930, 600, 1.12]; }
  else {   // 하룻밤 뒤 아침: 두 머리기사
    g += opTown(t);
    const tc = clamp((t - B10.t0) / 1.2, 0, 1); if (tc < 1) g += `<rect x="-800" y="-800" width="3520" height="2680" fill="#1E2E78" opacity="${f1(0.6 * (1 - tc))}"/>`;
    for (let i = 0; i < 8; i++) g += opMini(300 + i * 190, 900, 1.6, ['#FF9AA8', '#8FD3F0', '#B8E28A', '#FFD36A'][i % 4], t, i, { fight: 0.3 });
    ui += opNews(560, 470, gfIn(t, tTy - 0.2) * 0.95, '미친 폭군', { rot: -4, hc: '#A0181E', pic: '#FFF2D0', picIn: `<g transform="translate(-115 128)">${opShade(0, 0, 0.26, '#FFF2D0')}</g>` });
    ui += opNews(1360, 470, gfIn(t, tHer - 0.2) * 0.95, '구국 영웅', { rot: 4, hc: '#C8781E', pic: '#E7DAFF', picIn: `<g transform="translate(-115 128) scale(.3)">${opPup(0, 0, 1, t, { bar: false })}</g>` });
    if (t > tHer) ui += gfConfetti(t, tHer + 0.1, { x: 1360, y: 400, n: 30 });
    if (t > tNight) ui += gfChipAt(t, tNight, 960, 200, '단 하룻밤', { size: 44, bg: '#FFFFFF' });
    cam = [960, 540, lerp(1.0, 1.04, emE(t, B10.t0, B10.t1))]; }
  return { g, over: ui + opRuleNow(t), cam }; };

/* ---------- b11~b13: 끝이 아니다 · 장난감이 된 시민 · 가족사진에서 지워진 사람 ---------- */
EM.optoys = (t, lt, a) => { const s0 = emS0('optoys'), B11 = emL1('b11'), B12 = emL1('b12'), B13 = emL1('b13');
  const tNo = opA('b11', ['아닙니다'], 0.6), tRebel = opA('b12', ['반항'], 0.2), tSug = opA('b12', ['슈거'], 0.45), tToy = opA('b12', ['장난감'], 0.7);
  const tFam = opA('b13', ['가족'], 0.3), tMem = opA('b13', ['기억'], 0.6), tDel = opA('b13', ['삭제'], 0.85);
  const sh = opCut(t, [[0], [B12.t0 - 0.12], [B13.t0 - 0.12]]);
  let g = '', ui = '', cam = [960, 540, 1];
  if (sh === 0) { g += opTown(t); for (let i = 0; i < 8; i++) g += opMini(300 + i * 190, 900, 1.6, ['#FF9AA8', '#8FD3F0', '#B8E28A', '#FFD36A'][i % 4], t, i, { fight: 0.3 });
    const cv = emE(t, s0 + 0.05, s0 + 0.5), rip = emE(t, tNo, tNo + 0.4);
    g += `<g transform="translate(0 ${f1(-1100 * (1 - cv))})"><g transform="translate(${f1(-600 * rip)} 0)"><rect x="-200" y="-200" width="1180" height="1300" fill="#C8303A" ${opK(8)}/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${-100 + i * 180} -200 V1100" stroke="#A0202A" stroke-width="16"/>`).join('')}</g><g transform="translate(${f1(600 * rip)} 0)"><rect x="960" y="-200" width="1180" height="1300" fill="#C8303A" ${opK(8)}/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${1060 + i * 180} -200 V1100" stroke="#A0202A" stroke-width="16"/>`).join('')}</g>` +
      (rip < 0.3 ? `<g transform="translate(960 480)"><rect x="-200" y="-90" width="400" height="180" rx="20" fill="#FFF4D6" ${opK(7)}/>${opT(0, 34, '끝', 96, OP_INK, { serif: 1, w: 900 })}</g>` : '') + `</g>`;
    if (t > tNo) ui += `<g transform="translate(960 480)">${gfStamp(t, tNo, '아직이다', { size: 72 })}</g>`;
    cam = [960, 540, 1.0]; }
  else if (sh === 1) {   // 반항하는 시민 → 반짝 → 태엽 장난감
    g += opTown(t);
    const toy = t > tToy;
    if (!toy) g += gfActor(emZ, { t, seed: 90, x: 960, y: 880, s: 0.85, vest: '#F7A86A', ex: emEx('z버럭'), look: [0, -0.3], pose: A2.pose({ hL: [50, 110], hR: [350, 110] }) }, {}) + `<g transform="translate(1180 ${f1(560 + Math.sin(t * 6) * 6)})"><rect x="-10" y="0" width="20" height="200" fill="#8A5A3A" ${opK(4)}/><rect x="-100" y="-90" width="200" height="100" rx="10" fill="#FFFFFF" ${opK(6)}/>${opT(0, -26, '반대!', 44, OP_RED, { w: 900 })}</g>`;
    else { const jit = Math.sin(t * 20) * 3; g += `<g transform="translate(0 ${f1(Math.abs(Math.sin(t * 8)) * -10)})">` + char({ t, seed: 90, x: 960 + jit, y: 830, s: 0.85, vest: '#E8C878', goggles: 'none', patch: false, ex: emEx('z멍'), look: [0, 0], still: 1, pose: A2.pose({ hL: [110, 380], hR: [290, 380] }) }) + opWind(960, 830, 0.85, t) + `</g><rect x="820" y="830" width="280" height="50" rx="12" fill="#C9A35A" ${opK(6)}/>`; }
    if (t > tToy - 0.1 && t < tToy + 0.7) g += gfStarBurst(t, tToy - 0.1, 960, 600, { n: 14, d: 0.7 }) + gfPuff(t, tToy - 0.05, 960, 600, 2.2, '#FFE8F4');
    if (t > tRebel) ui += gfChipAt(t, tRebel, 520, 260, '체제에 반항', { size: 40, bg: '#FFFFFF' });
    if (t > tSug) ui += gfChipAt(t, tSug, 1400, 260, '간부 · 슈거의 능력', { size: 38, bg: '#FFD7E2' });
    if (toy) ui += gfChipAt(t, tToy + 0.3, 1400, 360, '사람 → 장난감', { size: 40, bg: '#FFE08A' });
    cam = [960, 540, lerp(1.0, 1.12, emE(t, B12.t0, B12.t1))]; }
  else {   // 집 안: 가족사진에서 한 사람이 지워진다. 창밖에서 장난감이 들여다본다
    g += emInterior({ fy: 880, wall: '#FFF0DA', wall2: '#F4D8B0', stripe: '#FFE4C0' });
    g += emWin(1360, 240, 420, 340, t, 'day') + `<rect x="1360" y="240" width="420" height="340" fill="none" ${opK(10, '#8A6A4A')}/>`;
    // 창밖의 장난감(창틀 안에서만 보인다)
    g += `<g><clipPath id="opWinC"><rect x="1360" y="240" width="420" height="340"/></clipPath><g clip-path="url(#opWinC)">${char({ t, seed: 90, x: 1600, y: 760, s: 0.6, vest: '#E8C878', goggles: 'none', patch: false, ex: emEx(t > tDel ? 'z울먹' : 'z멍'), look: [-0.7, 0], still: 1, pose: A2.pose({ hL: [110, 380], hR: [290, 380] }) })}</g></g>`;
    // 가족사진(셋 → 둘 + 빈칸)
    const er = emE(t, tMem - 0.2, tDel + 0.1);
    g += `<g transform="translate(560 380)"><rect x="-260" y="-170" width="520" height="340" rx="10" fill="#FFFFFF" ${opK(10, '#8A6A4A')}/><rect x="-236" y="-146" width="472" height="292" fill="#D9F0FF"/>` +
      `<g transform="translate(-150 140)">${opShade(0, 0, 0.32, '#FF9AA8')}</g><g transform="translate(150 140)">${opShade(0, 0, 0.24, '#B8E28A')}</g>` +
      `<g opacity="${f1(1 - er)}"><g transform="translate(0 140)">${opShade(0, 0, 0.34, '#F7A86A')}</g></g>` + (er > 0.7 ? `<rect x="-70" y="-30" width="140" height="60" rx="8" fill="#141414"/>${opT(0, 12, '삭제됨', 30, '#FFFFFF', { w: 900 })}` : '') + `</g>`;
    if (er > 0.02 && er < 0.98) g += Array.from({ length: 10 }, (_, i) => `<circle cx="${f1(560 + Math.sin(i * 2.1) * 50)}" cy="${f1(500 - er * 160 - i * 12)}" r="${f1(6 + (i % 3) * 3)}" fill="#FFFFFF" opacity="${f1(1 - er)}"/>`).join('');
    // 엄마와 아이(식탁) — 아무렇지 않은 얼굴
    g += emTable(600, 880, 600, 180) + gfActor(emZ, { t, seed: 91, x: 380, y: 880, s: 0.62, vest: '#FF9AA8', ex: emEx('z기본'), look: [0.4, 0] }, {}) + gfActor(emZ, { t, seed: 92, x: 860, y: 880, s: 0.46, vest: '#B8E28A', ex: emEx('z빵긋'), look: [-0.4, 0] }, {});
    if (t > tFam) ui += gfChipAt(t, tFam, 1000, 220, '가족 · 연인조차', { size: 38, bg: '#FFFFFF' });
    if (t > tDel) ui += gfChipAt(t, tDel, 1570, 660, '기억에서 삭제', { size: 38, bg: '#FFD7D7' });
    cam = [lerp(900, 1000, emE(t, B13.t0, B13.t1)), 520, lerp(1.0, 1.06, emE(t, B13.t0, B13.t1))]; }
  return { g, over: ui + opRuleNow(t), cam }; };

/* ---------- b14~b16: 어디서 본 설정 · 공백의 100년 · 지도에서 지워진 섬 · 새장 속 법 · 언론 · 역사 ---------- */
EM.opvoid = (t, lt, a) => { const s0 = emS0('opvoid'), B14 = emL1('b14'), B15 = emL1('b15'), B16 = emL1('b16');
  const tGov = opA('b15', ['세계정부'], 0.05), tHole = opA('b15', ['공백'], 0.3), tDig = opA('b15', ['캐려다'], 0.48), tBC = opA('b15', ['버스터'], 0.58), tMap = opA('b15', ['지도'], 0.68), tOh = opA('b15', ['오하라'], 0.8), tMini = opA('b15', ['축소판'], 0.93);
  const tCage = opA('b16', ['새장'], 0.25), tLaw = opA('b16', ['법이자', '법'], 0.6), tPress = opA('b16', ['언론'], 0.72), tHis = opA('b16', ['역사'], 0.85);
  const sh = opCut(t, [[0], [B15.t0 - 0.12], [tDig - 0.12], [tMini - 0.15], [B16.t0 - 0.12]]);
  let g = '', ui = '', cam = [960, 540, 1];
  if (sh === 0) { g += opRoom(t) + gfActor(emZ, { t, seed: 5, x: 960, y: 880, s: 0.8, ex: emEx('z의심'), look: [0.3, -0.3], pose: A2.pose({ hL: [150, 330], hR: [250, 330] }) }, {}) + gfEmote(t, B14.t0 + 0.4, 1040, 420, 'q', { hold: 1.6 });
    ui += `<g transform="translate(420 500) rotate(-5) scale(${f1(gfIn(t, B14.t0 + 0.2) * 1000) / 1000})"><rect x="-200" y="-140" width="400" height="280" rx="14" fill="#FFFFFF" ${opK(7)}/><rect x="-180" y="-120" width="360" height="200" fill="#FFF0DA"/>${opT(0, 116, '장난감 왕국', 32, OP_INK, { w: 900 })}${opShade(-40, 60, 0.2, '#E8C878')}</g>` +
      `<g transform="translate(1500 500) rotate(5) scale(${f1(gfIn(t, B14.t0 + 0.6) * 1000) / 1000})"><rect x="-200" y="-140" width="400" height="280" rx="14" fill="#FFFFFF" ${opK(7)}/><rect x="-180" y="-120" width="360" height="200" fill="#BFE6FF"/>${opT(0, 116, '세계', 32, OP_INK, { w: 900 })}<path d="M-100 40 Q0 -20 100 40 Z" fill="#9BDB7E" ${opK(4)}/></g>`;
    cam = [960, 540, lerp(1.0, 1.05, emE(t, s0, B14.t1))]; }
  else if (sh === 1 || sh === 2) {   // 역사책 → 지도
    g += `<rect x="-800" y="-800" width="3520" height="2680" fill="#F7EBD2"/>` + gfRays(t, 960, 500, 1500, '#FFF6E2', 16, 0.6, 5);
    if (sh === 1) { const er = emE(t, tHole - 0.5, tHole + 0.3);
      const inner = [-1, 1].map(sd => [0, 1, 2, 3, 4].map(i => `<path d="M${sd * 40} ${-150 + i * 60} H${sd * 260}" stroke="#B9A888" stroke-width="10" stroke-linecap="round" opacity="${f1(sd > 0 ? 1 - er : 1)}"/>`).join('')).join('') + opT(-150, -170, '역사', 30, '#7A5A30', { serif: 1, w: 900 });
      g += opBook(960, 560, 1.4, '', { open: 1, inner });
      if (er > 0.02 && er < 0.98) { const ex = 1100 + Math.sin(t * 14) * 120, ey = 520 + Math.sin(t * 5) * 80; g += opArm(1500, 1000, ex, ey, '#FFFFFF') + `<g transform="translate(${f1(ex)} ${f1(ey - 30)}) rotate(-20)"><rect x="-50" y="-30" width="100" height="60" rx="10" fill="#FFB7C9" ${opK(5)}/></g>`; }
      if (t > tGov) ui += gfChipAt(t, tGov, 960, 200, '세계정부에 불리한 역사', { size: 40, bg: '#FFFFFF' });
      if (t > tHole) ui += gfChipAt(t, tHole + 0.2, 1240, 860, '공백의 100년', { size: 44, bg: '#FFE08A' });
      cam = [960, 540, lerp(1.0, 1.06, emE(t, B15.t0, tDig))]; }
    else { const er = emE(t, tOh - 0.3, tOh + 0.5);
      g += `<g transform="translate(960 540) rotate(-2)"><rect x="-640" y="-380" width="1280" height="760" rx="20" fill="#F1DDB0" ${opK(9, '#8A6A3A')}/><rect x="-600" y="-340" width="1200" height="680" fill="#BFE6FF" opacity=".75"/>` +
        [[-380, -120, 140], [300, 160, 110], [-200, 220, 90]].map(([x, y, r]) => `<path d="M${x - r} ${y} Q${x} ${y - r} ${x + r} ${y} Q${x} ${y + r * 0.5} ${x - r} ${y} Z" fill="#9BDB7E" ${opK(5)}/>`).join('') +
        `<g opacity="${f1(1 - er)}"><path d="M120 -150 Q260 -300 400 -150 Q260 -80 120 -150 Z" fill="#9BDB7E" ${opK(5)}/><rect x="230" y="-240" width="70" height="60" fill="#FFFFFF" ${opK(4)}/><circle cx="265" cy="-270" r="50" fill="#5AAE5A" ${opK(4)}/></g>` + (er > 0.8 ? `<path d="M140 -150 H380" stroke="#8A6A3A" stroke-width="6" stroke-dasharray="14 10"/>` : '') + `</g>`;
      if (er > 0.02 && er < 0.98) { const ex = 1220 + Math.sin(t * 14) * 80, ey = 400; g += opArm(1700, 900, ex, ey, '#FFFFFF') + `<g transform="translate(${f1(ex)} ${f1(ey - 30)}) rotate(-20)"><rect x="-50" y="-30" width="100" height="60" rx="10" fill="#FFB7C9" ${opK(5)}/></g>`; }
      if (t > tDig) ui += gfChipAt(t, tDig, 1520, 330, '진실을 캐려던 섬', { size: 38, bg: '#FFFFFF' });
      if (t > tBC) ui += gfChipAt(t, tBC, 1520, 420, '버스터 콜', { size: 38, bg: '#FFD7D7' });
      if (t > tOh) ui += gfChipAt(t, tOh, 1225, 230, '오하라', { size: 44, bg: '#FFE08A' });
      cam = [lerp(960, 1150, emE(t, tDig, tOh)), lerp(540, 440, emE(t, tDig, tOh)), lerp(1.0, 1.25, emE(t, tDig, tOh))]; } }
  else if (sh === 3) {   // 축소판: 세계 = 장난감 왕국
    g += `<rect x="-800" y="-800" width="3520" height="2680" fill="#F7EBD2"/>` + gfRays(t, 960, 500, 1500, '#FFF6E2', 16, 0.6, 5);
    g += `<g transform="translate(560 520) rotate(-3)"><rect x="-300" y="-220" width="600" height="440" rx="16" fill="#FFFFFF" ${opK(8)}/><rect x="-270" y="-190" width="540" height="330" fill="#BFE6FF"/>${opT(0, 190, '세계', 44, OP_INK, { w: 900 })}<path d="M-200 100 Q0 0 200 100 Z" fill="#9BDB7E" ${opK(4)}/></g>` + opT(960, 540, '=', 120, OP_INK, { w: 900 }) +
      `<g transform="translate(1360 560) rotate(3) scale(${f1(gfIn(t, tMini - 0.1) * 0.7 * 1000) / 1000})"><rect x="-300" y="-220" width="600" height="440" rx="16" fill="#FFFFFF" ${opK(8)}/><rect x="-270" y="-190" width="540" height="330" fill="#FFF0DA"/>${opT(0, 190, '장난감 왕국', 44, OP_INK, { w: 900 })}${[0, 1, 2].map(i => `<rect x="${-200 + i * 140}" y="-40" width="100" height="140" fill="${['#FF9AA8', '#FFD36A', '#8FD3F0'][i]}" ${opK(4)}/>`).join('')}</g>`;
    ui += `<g transform="translate(1360 300)">${gfStamp(t, tMini, '축소판', { size: 64, col: '#2F74C0' })}</g>`;
    cam = [960, 540, 1.0]; }
  else {   // 새장 속 왕국: 줄 인형사가 법 · 언론 · 역사 카드를 쥔다
    g += opTown(t) + opCage(960, 900, 1250, gfIn(t, tCage - 0.3), t);
    g += opPup(960, 900, 0.95, t, { laugh: 0.5, grin: 1, hR: [140, -360], hL: [-150, -300], str: 260 });
    const card = (x, y, t0, label, icon) => t < t0 ? '' : `<g transform="translate(${x} ${y}) scale(${f1(gfIn(t, t0) * 1000) / 1000})"><rect x="-120" y="-110" width="240" height="220" rx="20" fill="#FFFFFF" ${opK(7)}/><g transform="translate(0 -24)">${icon}</g>${opT(0, 80, label, 44, OP_INK, { w: 900 })}</g>`;
    ui += card(420, 420, tLaw, '법', gfIcon('book', 1.3)) + card(1500, 420, tPress, '언론', `<rect x="-50" y="-40" width="100" height="80" rx="6" fill="#FBF8F0" ${opK(5)}/><path d="M-36 -20 H36 M-36 0 H36 M-36 20 H10" stroke="#888" stroke-width="6"/>`) + card(960, 230, tHis, '역사', gfIcon('scroll', 1.3));
    if (t > tCage) ui += gfChipAt(t, tCage, 1560, 680, '거대한 새장', { size: 38, bg: '#FFFFFF' });
    cam = [960, 560, lerp(1.0, 1.06, emE(t, B16.t0, B16.t1))]; }
  return { g, over: ui + opRuleNow(t), cam }; };
