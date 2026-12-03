/* 플라톤 편(글자와 기억) 22~33번: 사무실(팀장의 질문 · 저장이의 대답) + 2011년 실험.
   thgf.js(저장이 · 머릿속 판 · 접수증) · thgf2.js(샷 묶기 thShots · 인물 thU) 뒤에 읽는다. 통화 · 엔딩은 thgf4.js. */
['thoffice', 'thstudy', 'thcall', 'thend'].forEach(k => CAMS[k] = 'fixed');
const TH_DEFS3 = `<defs>
<linearGradient id="thOWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3EFE6"/><stop offset="1" stop-color="#E7E0D2"/></linearGradient>
<linearGradient id="thOWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE4FA"/><stop offset="1" stop-color="#FFF1CC"/></linearGradient>
<linearGradient id="thRBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3F7FC"/><stop offset="1" stop-color="#E4ECF6"/></linearGradient>
<clipPath id="thInset"><rect x="-210" y="-140" width="420" height="280" rx="22"/></clipPath>
</defs>`;

/* ---------- 사무실 무대 ----------
   제로는 책상 뒤에 앉아 있다(앉은 자세가 엔진에 없어서: 서 있는 몸을 52만큼 내리고 책상이 아랫몸을 가린다). 팀장은 책상 오른쪽에 서 있다.
   책상 위: 왼쪽에 책상 전화, 오른쪽에 모니터(뒷면만 보인다. 화면은 제로 쪽). 16번의 '제로 → 두루마리 더미 → 테우트'와 같은 차례로 '제로 → 모니터 → 팀장'. */
const TH_O = { GY: 900, DT: 728, ZX: 900, ZY: 952, BX: 1452, DX0: 590, DX1: 1250, MX: 1106, PHX: 706 };
P['th수화기'] = mlPose({ armL: [[148, 285], [108, 300], [96, 240]], hL: [94, 228] });                                  // 왼손(화면 왼쪽)으로 수화기를 귀에
P['th서류'] = mlPose({ armL: [[148, 285], [122, 346], [156, 388]], hL: [164, 392] });                                   // 서류철을 몸 앞에 든다(팀장)
P['th서류톡'] = mlPose({ armL: [[148, 285], [122, 346], [156, 388]], hL: [164, 392], armR: [[252, 285], [262, 330], [214, 340]], hR: [204, 340] });   // 다른 손으로 서류철을 톡
P['th손바닥'] = mlPose({ armR: [[252, 285], [292, 336], [300, 326]], hR: [302, 316] });                                // 오른손을 가슴 앞으로 들어 손바닥을 본다
P['th주머니'] = mlPose({ armR: [[252, 285], [286, 332], [288, 314]], hR: [290, 304] });                                // 오른손을 살짝 들어 으쓱(주머니는 책상에 가려 안 보인다)
const thFolder = `<g transform="translate(0 -32) rotate(-7)"><rect x="-46" y="-78" width="92" height="120" rx="8" fill="#6B3F22" stroke="${INK}" stroke-width="6"/><rect x="-35" y="-67" width="70" height="98" rx="5" fill="none" stroke="#C9A04A" stroke-width="3.5"/><rect x="-52" y="-60" width="11" height="84" rx="4" fill="#4A2A14" stroke="${INK}" stroke-width="4"/></g>`;
const thReceiver = (rot = -68) => `<g transform="rotate(${rot})"><path d="M-46 -8 Q-52 -24 -34 -26 L-14 -22 Q0 -12 14 -22 L34 -26 Q52 -24 46 -8 Q40 10 26 8 L12 2 Q0 -2 -12 2 L-26 8 Q-40 10 -46 -8 Z" fill="#3A4466" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-36 -14 h14 M22 -14 h14" stroke="#7C88B0" stroke-width="4" stroke-linecap="round"/></g>`;
function thOfficeSet(t, o = {}) {
  const { GY, DT, DX0, DX1, MX, PHX } = TH_O;
  let wall = `<rect x="-300" y="-300" width="2520" height="1700" fill="url(#thOWall)"/><rect x="-300" y="${GY - 96}" width="2520" height="96" fill="#D9D0BE"/><rect x="-300" y="${GY}" width="2520" height="600" fill="#B9AE9A"/><rect x="-300" y="${GY - 6}" width="2520" height="16" fill="#F7F3EA" stroke="${INK}" stroke-width="5"/>`;
  wall += Array.from({ length: 9 }, (_, i) => `<path d="M${-200 + i * 300} ${GY + 12} L${-330 + i * 330} ${GY + 400}" stroke="#A89C86" stroke-width="4" opacity=".55"/>`).join('');
  // 옆 창(오른쪽): 오후 빛 + 블라인드
  wall += `<rect x="1630" y="130" width="330" height="470" rx="10" fill="#E9E3D6" stroke="${INK}" stroke-width="9"/><rect x="1654" y="154" width="282" height="422" fill="url(#thOWin)"/>` + Array.from({ length: 7 }, (_, i) => `<path d="M1654 ${186 + i * 34} H1936" stroke="#fff" stroke-width="9" opacity=".75"/>`).join('') + `<path d="M1795 154 V576" stroke="${INK}" stroke-width="6"/>`;
  // 서류 선반(왼쪽) + 벽 달력(11월) + 메모판
  let shelf = `<rect x="-40" y="170" width="430" height="560" rx="12" fill="#EFE9DC" stroke="${INK}" stroke-width="8"/>`;
  for (let r = 0; r < 3; r++) { const by = 330 + r * 176; shelf += `<rect x="-40" y="${by}" width="430" height="16" fill="#CFC6B2" stroke="${INK}" stroke-width="5"/>`;
    for (let i = 0; i < 6; i++) { const c = ['#7FA8D8', '#F2B63C', '#8FCFA8', '#E48A7A', '#B9A6E8', '#9AA6B8'][(i + r * 2) % 6], bx = 4 + i * 62; shelf += `<rect x="${bx}" y="${by - 126 + ((i + r) % 3) * 8}" width="50" height="${126 - ((i + r) % 3) * 8}" rx="6" fill="${c}" stroke="${INK}" stroke-width="5"/><rect x="${bx + 12}" y="${by - 96}" width="26" height="34" rx="4" fill="#fff" opacity=".8"/>`; } }
  wall += shelf;
  wall += `<g transform="translate(486 ${o.calY || 262})"><rect x="-84" y="-104" width="168" height="208" rx="8" fill="#1E2A4A" opacity=".14" transform="translate(6 8)"/><rect x="-84" y="-104" width="168" height="208" rx="8" fill="#FFFDF4" stroke="${INK}" stroke-width="7"/><rect x="-84" y="-104" width="168" height="52" rx="8" fill="#E5484D" stroke="${INK}" stroke-width="7"/>` + gfT(0, -66, '11월', 34, '#fff') +
    Array.from({ length: 4 }, (_, r) => Array.from({ length: 6 }, (_, i) => `<rect x="${-66 + i * 23}" y="${-34 + r * 30}" width="15" height="15" rx="3" fill="${r === 3 && i === 4 ? '#F2B63C' : '#DDE3EC'}"/>`).join('')).join('') + `</g>`;
  wall += `<g transform="translate(716 262) scale(.86)"><rect x="-150" y="-110" width="300" height="220" rx="10" fill="#D9B98A" stroke="${INK}" stroke-width="8"/>` + [[-96, -50, '#FFE98A', -5], [-12, -58, '#BFE6FF', 4], [74, -44, '#FFC9D6', -3], [-70, 40, '#C9F0CF', 6], [30, 44, '#FFE98A', -4]].map(([x, y, c, r]) => `<rect x="${x - 34}" y="${y - 30}" width="68" height="60" fill="${c}" stroke="${INK}" stroke-width="4" transform="rotate(${r} ${x} ${y})"/><path d="M${x - 20} ${y - 8} h36 M${x - 20} ${y + 6} h26" stroke="#8A8F9C" stroke-width="3" opacity=".6" transform="rotate(${r} ${x} ${y})"/>`).join('') + `</g>`;
  // 책상: 윗면 + 앞판(제로의 아랫몸을 가린다)
  const desk = `<rect x="${DX0 - 34}" y="${DT + 40}" width="${DX1 - DX0 + 68}" height="${GY - DT - 40}" rx="8" fill="#C9A877" stroke="${INK}" stroke-width="9"/><path d="M${DX0 + 20} ${DT + 100} H${DX1 - 20}" stroke="#B08F5E" stroke-width="6" opacity=".7"/><rect x="${DX0 + 60}" y="${DT + 122}" width="170" height="16" rx="8" fill="#8A6A44" opacity=".7"/><rect x="${DX1 - 230}" y="${DT + 122}" width="170" height="16" rx="8" fill="#8A6A44" opacity=".7"/>` +
    `<path d="M${DX0 - 66} ${DT + 44} L${DX0 - 30} ${DT} L${DX1 + 30} ${DT} L${DX1 + 66} ${DT + 44} Z" fill="#EAD7B0" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="M${DX0} ${DT + 12} H${DX0 + 360}" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/>`;
  // 모니터(뒷면): 화면은 제로 쪽을 본다
  const mon = `<g transform="translate(${MX} ${DT + 16})"><path d="M-34 0 L-24 -22 L24 -22 L34 0 Z" fill="#8E9BB0" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><rect x="-10" y="-52" width="20" height="34" fill="#8E9BB0" stroke="${INK}" stroke-width="6"/><rect x="-92" y="-170" width="184" height="124" rx="12" fill="#AEB9CC" stroke="${INK}" stroke-width="8"/><rect x="-74" y="-154" width="148" height="92" rx="8" fill="#9CA8BE"/><circle cx="0" cy="-108" r="9" fill="#C9D2E0" stroke="${INK}" stroke-width="4"/><path d="M-60 -70 h50" stroke="#fff" stroke-width="4" opacity=".4" stroke-linecap="round"/></g>`;
  // 책상 전화: 몸통 + 숫자판 + (걸려 있을 때) 수화기 + 꼬인 줄
  const base = `<g transform="translate(${PHX} ${DT + 14})"><path d="M-70 8 L-56 -34 L56 -34 L70 8 Z" fill="#4A5578" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-70 8 L70 8 L70 16 Q0 22 -70 16 Z" fill="#333C5A" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` + Array.from({ length: 3 }, (_, r) => Array.from({ length: 3 }, (_, i) => `<rect x="${6 + i * 17 - r * 2}" y="${-27 + r * 10}" width="11" height="6" rx="2" fill="#C9D2E8"/>`).join('')).join('') + `<rect x="-46" y="-28" width="34" height="14" rx="4" fill="#9FE0C8" stroke="${INK}" stroke-width="3"/></g>`;
  const cradle = o.off ? '' : thCord([PHX - 52, DT - 34], [PHX - 88, DT - 6], 3) + `<g transform="translate(${PHX - 4} ${DT - 26})">${thReceiver(-4)}</g>`;      // 수화기가 놓여 있을 때의 짧은 줄
  const mug = `<g transform="translate(${TH_O.ZX + 196} ${DT + 6})"><rect x="-20" y="-40" width="40" height="44" rx="8" fill="#F4F1EA" stroke="${INK}" stroke-width="6"/><path d="M20 -28 q20 4 0 22" fill="none" stroke="${INK}" stroke-width="6"/><rect x="-12" y="-30" width="24" height="8" rx="4" fill="#FF9A55"/></g>`;
  const papers = `<g transform="translate(${DX0 + 46} ${DT + 18})">` + [0, 1, 2].map(i => `<path d="M${-52 + i * 3} ${6 - i * 9} L${-40 + i * 3} ${-10 - i * 9} L${52 + i * 3} ${-10 - i * 9} L${60 + i * 3} ${6 - i * 9} Z" fill="${i === 2 ? '#FFFDF4' : '#EDE8DA'}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`).join('') + `</g>`;
  const plant = gfPlant(330, GY, 1.05, t);
  return { wall, desk, mon, base, cradle, mug, papers, plant };
}
// 앉은 제로(책상 뒤). 책상 윗면에 올린 손은 책상을 그린 뒤에 덧그린다(hands: 'LR' | 'L' | 'R' | '')
const thSeatZ = o => mlZ(Object.assign({ x: TH_O.ZX, y: TH_O.ZY, s: 1 }, o), true);
const thDeskHands = (which, dy = 0) => ['L', 'R'].filter(k => which.includes(k)).map(k => `<circle cx="${TH_O.ZX + (k === 'L' ? -58 : 58)}" cy="${TH_O.DT + 6 + dy}" r="22" fill="#fff" stroke="${INK}" stroke-width="7"/>`).join('');
// 머릿속 판(사무실): 19번 뒤로 숫자의 이름이 '귀띔'으로 바뀌어 있다
const thMindO = (t, o = {}) => thMind(t, Object.assign({ t0: 0, cnt0: 0, lock: 0, label: '귀띔' }, o));
// 위치 핀이 붙은 폴더 그림(23번: 16번의 펼친 두루마리와 같은 틀)
const thFolderIcon = (c = '#FFD27A', s = 1) => `<g transform="scale(${s})"><path d="M-30 -18 L-30 -26 Q-30 -32 -24 -32 L-8 -32 L0 -24 L24 -24 Q30 -24 30 -18 Z" fill="${c}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><rect x="-30" y="-20" width="60" height="40" rx="6" fill="${c}" stroke="${INK}" stroke-width="5"/><path d="M-20 -8 H12" stroke="#fff" stroke-width="4" opacity=".6" stroke-linecap="round"/></g>`;

// 33번에 책상에 놓인 책(『파이드로스』). 통화 장면과 46번까지 같은 자리에 그대로 있다
const thDeskBook = (k = 1, dx = 0) => `<g transform="translate(${TH_O.ZX + 6 + dx} ${TH_O.DT + 12}) scale(${thN(k)})"><path d="M-74 16 L-58 -22 L62 -22 L78 16 Z" fill="#6B3F22" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-60 9 L-49 -15 L53 -15 L64 9 Z" fill="none" stroke="#C9A04A" stroke-width="3.5"/><path d="M-74 16 L78 16 L78 26 Q2 32 -74 26 Z" fill="#F7EBC6" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g>`;
function thofficeScene(T, lt, a) {
  const { GY, DT, ZX, ZY, BX, MX, PHX } = TH_O, c = thCur(T), id = c.id[0] === 'o' ? c.id : 'o22', n = parseInt(id.slice(1)) || 22, t = T, L = k => thL('o' + k);
  const o22 = L(22), o23 = L(23), o24 = L(24), o30 = L(30), o31 = L(31), o32 = L(32), o33 = L(33), A = n <= 24;
  /* --- 사건 시각 --- */
  const tYo = thAt('o22', '요점', 0.62), tAi = thAt('o23', ['AI', '에이'], 0.16), tGong = thAt('o23', '공유', 0.42), tChoi = thAt('o23', ['최종', '11월'], 0.78), tKing = o24.t0 + 0.3;
  const tNeo = thAt('o30', '때문', 0.08), tMeo = thAt('o30', '머리에', 0.52), tAn = o31.t0 + 0.1, tKk = thAt('o31', '꽉', 0.72), tTeu = thAt('o32', ['테우트', '태우트'], 0.1), tSae = thAt('o32', ['맡겨', '새'], 0.52), tDeul = thAt('o32', '들어온', 0.78);
  const tYr = thAt('o33', ['2400', '이천'], 0.3), tGeon = thAt('o33', ['건너', '건넣'], 0.51), tPla = thAt('o33', '플라톤', 0.62), tGeul = thAt('o33', '글자로', 0.78);
  /* --- 샷 --- */
  const CAST = A ? { Z: { x: ZX, y: ZY - 390, r: 136, to: 'B', seed: 2 }, B: { x: BX, y: GY - 390, r: 136, to: 'Z', status: 0.7, seed: 5 } } : { Z: { x: ZX, y: ZY - 390, r: 136, to: 'J', seed: 2 } };
  const key = A ? '_thPlanOA' : '_thPlanOB';
  if (!window[key]) window[key] = A ? thShots([
      [o22.t0 - 0.15, { x: 1130, y: 560, z: 1.2 }, { push: 1.05, id: 'wide' }],
      [tYo - 0.14, { subj: ['B'], type: 'ots', lead: -230, ignore: ['Z'], p: 0.3 }, { ots: { who: 'Z', side: 'L' }, id: 'bots' }],
      [o23.t0 - 0.15, { subj: ['Z'], type: 'mcu', lead: 70 }, { id: 'z' }],
      [tGong - 0.14, { x: 1150, y: 560, z: 1.42 }, { push: 1.03, id: 'full' }],
      [o24.t0 - 0.15, { subj: ['B'], type: 'cu', lead: -150, zk: 0.9, p: 0.4 }, { push: 1.04, id: 'bc' }]], CAST, o24.t1 + 1.2)
    : thShots([
      [o30.t0 - 0.15, { x: 990, y: 566, z: 1.62 }, { push: 1.04, id: 'two' }],
      [o31.t0 - 0.15, { x: 1016, y: 556, z: 1.86 }, { push: 1.03, id: 'j' }],
      [tKk - 0.14, { x: 960, y: 470, z: 1.36 }, { push: 1.03, id: 'tower' }],
      [o32.t0 - 0.15, { x: 990, y: 566, z: 1.5 }, { push: 1.04, id: 'two2' }],
      [o33.t0 - 0.15, { x: 1010, y: 560, z: 1.3 }, { push: 1.05, id: 'wide2' }]], CAST, o33.t1 + 1.5);
  const PL = window[key]; let sh = PL.shots[0]; for (const q of PL.shots) if (t >= q.t0) sh = q;
  const vis = k => !sh.hide.includes(k);
  let cam = gfxShake(gfxDrift(gfxCam(PL.keys, t), t, 3, 4), t, A ? [[tChoi + 0.02, 6, 0.2], [tKing, 5, 0.3]] : [[tKk + 0.3, 7, 0.3]]);
  const D = gfxDirect(t, CAST, A ? { to: { Z: 'B', B: 'Z' }, focus: [[tGong - 0.05, o23.t1 + 0.3, MX, DT - 120]] } : { to: { Z: 'J' } });
  const mood = gfxMood(t, A ? [[tKing - 0.2, -0.34, 0.5], [tKing + 1.35, -0.1, 0.5]] : [[o30.t0 - 0.2, -0.22, 0.4], [tTeu, -0.05, 1.5], [tPla, 0.3, 2.0]]);
  /* --- 제로 --- */
  const zta = gfxTalkAct(t, 'Z', 2), slump = !A && t < tTeu - 0.2 ? 1 - thS(t, tTeu - 0.9, 0.7) : 0, eyeUp = n === 23 && t >= tAi && t < tGong - 0.15;
  const zBase = n === 22 ? (t > tYo ? 'z당황' : 'z기본') : n === 23 ? (t < tGong - 0.1 ? 'z당황' : 'z뿌듯') : n === 24 ? 'z빵긋' : n === 30 ? 'z삐짐' : n === 31 ? (t > tKk ? 'z당황' : 'z삐짐') : n === 32 ? 'z멍' : (t > tGeul ? 'z히죽' : 'z기본');
  const zPose = A ? actPose([[0, '서기'], [tGong - 0.2, 'th아래R', { f: 3.2, z: 0.55 }], [o24.t0 + 0.5, '서기', { f: 2, z: 0.85 }]], t) : P['서기'];
  const zj = gfM(actHit(t, tYo + 0.1, 0.06, 5, 8), actHit(t, tKk + 0.3, 0.08, 5, 7));
  const zA = eyeUp ? { look: [0.25, -0.95], turn: 0.1, headDy: -4, tilt: -3, sy: 1, rot: 0 } : slump > 0.02 ? { look: [0.9, 0.1], turn: 0.5, headDy: 46 * slump, tilt: 15 * slump, sy: 1, rot: 0 } : (!A ? { look: n === 33 && t > tGeon + 1.4 && t < tGeul ? [0.5, 0.75] : [0.85, -0.2], turn: 0.45, headDy: 0, tilt: 0, sy: 1, rot: 0 } : gfxAct(D.Z));
  const towerK = n === 31 ? gfIn(t, tKk, 3.0, 0.5) * (1 - thS(t, o31.t1 + 0.3, 0.3)) : 0;
  const zero = thSeatZ(Object.assign({ t, pose: zPose }, zA, { y: ZY + 30 * slump + 16 * Math.min(1, towerK), headDy: (zA.headDy || 0) + (zta.headDy || 0), ex: A && !eyeUp ? gfxEx(gfxFace('thzo', zBase, t, 'Z'), D.Z) : gfxFace('thzo', zBase, t, 'Z'), sx: zj.sx, sy: zj.sy * zta.sy, light: 1 }));
  const pointing = A && t >= tGong - 0.1 && t < o24.t0 + 0.6;
  const zHands = slump > 0.5 ? `<rect x="${ZX - 96}" y="${DT - 10}" width="192" height="36" rx="18" fill="#3D4F7A" stroke="${INK}" stroke-width="7"/>` + thDeskHands('LR', 4) : thDeskHands(pointing ? 'L' : 'LR');
  /* --- 팀장 --- */
  const bta = gfxTalkAct(t, 'B', 5), bBase = n === 24 ? 'ml왕의심' : n === 23 ? (t > tGong ? 'ml왕의심' : 'z기본') : 'z기본';
  const bPose = actPose([[0, 'th서류'], [tYo - 0.1, 'th서류톡', { f: 3.4, z: 0.5 }], [o22.t1 + 0.3, 'th서류', { f: 2.4, z: 0.8 }]], t), bj = actHit(t, tYo + 0.05, 0.04, 5, 8);
  const bA = A ? gfxAct(D.B) : {}, boss = A ? mlB(Object.assign({ x: BX, y: GY, s: 1, t, pose: bPose, holdL: thFolder }, bA, { headDy: (bA.headDy || 0) + (bta.headDy || 0), ex: gfxEx(gfxFace('thbo', bBase, t, 'B', { brow: 5 }), D.B), sy: bta.sy * bj.sy, light: -1 })) : '';
  // 24번: 벽에 비친 팀장의 그림자가 0.8초 동안 왕의 모습(머릿수건 + 지팡이)이 됐다가 돌아온다
  let wallSh = ''; if (A && t >= o24.t0 - 0.16) { const kK = n === 24 ? thS(t, tKing, 0.22) * (1 - thS(t, tKing + 1.3, 0.25)) : 0, sx = BX - 288, sy = GY - 380, q = 0.98;
    const man = `<circle cx="0" cy="0" r="${118 * q}"/><path d="M${-78 * q} ${96 * q} Q${-92 * q} ${260 * q} ${-70 * q} ${420 * q} L${70 * q} ${420 * q} Q${92 * q} ${260 * q} ${78 * q} ${96 * q} Z"/>`;
    const king = `<path d="M${-128 * q} ${-30 * q} Q${-124 * q} ${-136 * q} 0 ${-140 * q} Q${124 * q} ${-136 * q} ${128 * q} ${-30 * q} L${176 * q} ${150 * q} L${96 * q} ${150 * q} L${84 * q} ${90 * q} L${-84 * q} ${90 * q} L${-96 * q} ${150 * q} L${-176 * q} ${150 * q} Z"/><path d="M${-78 * q} ${96 * q} Q${-92 * q} ${260 * q} ${-70 * q} ${420 * q} L${70 * q} ${420 * q} Q${92 * q} ${260 * q} ${78 * q} ${96 * q} Z"/><rect x="${-196 * q}" y="${-170 * q}" width="${15 * q}" height="${600 * q}" rx="6"/><path d="M${-188 * q} ${-172 * q} q${-30 * q} ${-44 * q} 0 ${-84 * q} q${30 * q} ${40 * q} 0 ${84 * q} Z"/>`;
    wallSh = `<g transform="translate(${sx} ${sy})" fill="#3A3F5C"><g opacity="${thN(0.24 * (1 - kK))}">${man}</g><g opacity="${thN(0.4 * kK)}">${king}</g></g>`; }
  /* --- 저장이(30번부터): 모니터 위에 걸터앉아 있다 --- */
  const jv = gfxVoice(t, 'J'), JX = MX + 4, JY = DT - 156, jIn = !A ? gfIn(t, o30.t0 - 0.1, 3.2, 0.42) : 0;
  const sav = !A ? thJ(JX, JY + (1 - Math.min(1, jIn)) * 30, 0.86 * Math.min(1.06, jIn || 0.001), { t, look: n === 33 && t > tGeon + 1.4 ? [0.3, 0.6] : [-0.85, 0.15], talk: jv ? jv.e : 0, ex: n === 30 ? 'sad' : n === 31 ? (t > tKk ? 'on' : 'shy') : n === 32 ? 'on' : 'proud', arm: n === 31 && t < tKk ? 'strap' : n === 31 ? 'aim' : n === 33 && t > tGeul ? 'thumb' : 'down', aim: [-1, -0.5] }) : '';
  // 31번 상상: 제로 머리 위에 쪽지 2,148장이 탑처럼(점선 = 상상)
  let tower = ''; if (towerK > 0.02) { const nn = 13, wob = Math.sin(t * 3.1) * 5 + 14 * Math.exp(-(t - tKk) * 2.2) * Math.sin((t - tKk) * 9), hy = ZY + 76 * slump + 16 * Math.min(1, towerK) - 496;
    for (let i = 0; i < nn; i++) { const k = clamp(towerK * nn - i, 0, 1); if (k <= 0) break; tower += `<g transform="translate(${f1(ZX + 16 * slump + wob * (i / nn) * (i / nn) * 6 + (i % 2 ? 7 : -7))} ${f1(hy - 16 - i * 23)}) rotate(${f1(((i * 7) % 5 - 2) * 3 + wob * i / nn)}) scale(${thN(k)})"><rect x="-52" y="-12" width="104" height="24" rx="6" fill="${i % 3 === 1 ? '#E3F2FF' : '#CFE9FF'}" fill-opacity=".85" stroke="#3B6FA8" stroke-width="5" stroke-dasharray="11 7"/><path d="M-34 0 H20" stroke="#6FA8DC" stroke-width="4" stroke-linecap="round" opacity=".8"/></g>`; }
    tower += towerK > 0.7 ? `<g transform="translate(${ZX + 214} ${f1(hy - 230)}) scale(${thN(gfIn(t, tKk + 0.35, 3.2, 0.45))})">${gfChip('2,148장', { size: 36, bg: '#EAF6FF' })}</g>` : ''; }
  /* --- 23번: 모니터 위로 뜨는 폴더 그림 + 위치 핀(16번과 같은 틀) --- */
  let callout = ''; if (n === 23 || (n === 24 && t < o24.t0 + 0.1)) { const k = gfIn(t, tGong, 3.2, 0.45) * (1 - thS(t, o24.t0 - 0.14, 0.12)), cx = MX + 78, cy = DT - 376, kd = t >= tChoi ? gfIn(t, tChoi, 3.4, 0.42) : 0;
    if (k > 0.01) callout = `<path d="M${MX + 30} ${DT - 160} L${cx - 30} ${cy + 96}" stroke="${INK}" stroke-width="5" stroke-dasharray="10 9"/><g transform="translate(${cx} ${cy}) scale(${thN(k * 0.94)})">` + gfPanel(324, 196, { bg: '#F4F7FB', r: 18 }) + (kd > 0.01 ? `<rect x="-148" y="2" width="296" height="66" rx="12" fill="#FFE98A" opacity="${thN(Math.min(1, kd) * 0.95)}"/>` : '') +
      `<g transform="translate(-116 -40)">${thFolderIcon('#FFD27A', 0.8)}</g>` + gfT(-82, -30, '공유 폴더', 30, GFC.navy, { anchor: 'start' }) + `<path d="M-116 -12 V34 H-94" fill="none" stroke="#9AA6B8" stroke-width="4"/><g transform="translate(-68 36)">${thFolderIcon('#FFB45A', 0.8)}</g>` + gfT(-34, 47, "'11월 최종'", 30, GFC.navy, { anchor: 'start' }) +
      (kd > 0.01 ? `<g transform="translate(136 30) scale(${thN(kd * 0.8)})">${gfIcon('pin')}</g>` : '') + `</g>` + gfStarBurst(t, tChoi, cx + 128, cy + 28, { n: 5, r0: 14, r1: 80, size: 10 }); }
  /* --- 33번: 책상 위에 놓이는 책(두루마리가 2,400년을 건너와 책이 된다) --- */
  const tLand = tGeon + 1.35, bookK = n === 33 ? gfIn(t, tLand, 3.2, 0.45) : 0;
  const book = bookK > 0.02 ? thDeskBook(bookK) + gfStarBurst(t, tLand, ZX + 6, DT, { n: 6, r0: 20, r1: 120, size: 13 }) + gfPuff(t, tLand, ZX + 6, DT + 10, 1.0, '#FFF6D8') : '';
  /* --- 층 쌓기 --- */
  const set = thOfficeSet(t), OTSZ = { cloth: '#3D4F7A', noEar: true };
  const em = (A ? (vis('Z') ? gfEmote(t, o23.t0 - 0.1, ZX + 150, ZY - 540, 'bang', { hold: 0.7, s: 0.85 }) : '') + gfEmote(t, tAi + 0.1, ZX + 150, ZY - 540, 'dots', { hold: 1.0, s: 0.85 }) + '' : gfEmote(t, tMeo, ZX - 150, ZY - 444, 'gloom', { hold: 1.2, s: 0.85 }) + gfEmote(t, tKk + 0.4, ZX - 136, ZY - 400, 'sweat', { hold: 1.1, s: 0.85 }) + gfEmote(t, o33.t1 - 0.6, JX + 96, JY - 150, 'note', { hold: 1.2, s: 0.8 }));
  if (A) { if (!vis('B')) gfxUnmark('팀장'); if (!vis('Z')) gfxUnmark('제로'); }
  const lit = wallSh + set.plant + (A && vis('B') ? shadow(BX, GY + 2, 116, 0.24) + boss : '') + (vis('Z') ? zero : '') + set.desk + set.papers + set.base + set.cradle + set.mug + (vis('Z') ? zHands : '') + book + set.mon;
  /* --- 화면 표시 --- */
  let hud = (n === 22 ? mlOp(1 - thS(t, o23.t0 - 0.5, 0.3), gfChipAt(t, o22.t0 + 0.35, 262, 96, '오후 1:30 · 사무실', { size: 34, icon: 'clock' })) : '') + (n === 30 ? mlOp(1 - thS(t, o31.t0 - 0.5, 0.3), gfChipAt(t, o30.t0 + 0.1, 190, 96, '오후 1:40', { size: 34, icon: 'clock' })) : '');
  hud += thMindO(t, { t0: A ? o22.t0 + 0.3 : 0, shake: A ? tAi + 0.15 : tMeo });
  // 21 → 22번: 덮인 책이 팀장이 든 서류철로 줄어든다(모양 잇기)
  if (A && T < o22.t0 + 0.5) { const k = easeInOut(gfK(o22.t0 - 0.12, o22.t0 + 0.42, T)), f = gfxProj(cam, BX - 36, GY - 208), w = lerp(2040, 96 * cam.z, k), h = lerp(1160, 124 * cam.z, k), x = lerp(960, f[0], k), y = lerp(540, f[1], k), r = lerp(0, -7, k);
    hud = (k < 0.5 ? mlOp(1 - k * 2, `<rect x="-40" y="-40" width="2000" height="1160" fill="#6B3F22"/>`) : '') + `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)})"><rect x="${f1(-w / 2)}" y="${f1(-h / 2)}" width="${f1(w)}" height="${f1(h)}" rx="${f1(lerp(0, 8 * cam.z, k))}" fill="#6B3F22" stroke="${INK}" stroke-width="${f1(lerp(0, 6 * cam.z, k))}"/><rect x="${f1(w * lerp(-0.4314, -0.44, k))}" y="${f1(h * lerp(-0.3966, -0.43, k))}" width="${f1(w * lerp(0.8333, 0.88, k))}" height="${f1(h * lerp(0.7931, 0.86, k))}" rx="${f1(lerp(24, 5 * cam.z, k))}" fill="none" stroke="#C9A04A" stroke-width="${f1(lerp(10, 3.5 * cam.z, k))}"/>${k < 0.3 ? `<rect x="-840" y="-420" width="1620" height="840" rx="14" fill="none" stroke="#C9A04A" stroke-width="4" opacity="${thN(1 - k / 0.3)}" transform="scale(${thN(w / 2040)})"/>` : ''}${k < 0.4 ? `<g transform="scale(${thN(w / 2040)})" opacity="${thN(1 - k * 2.5)}">${gfT(0, -70, '플라톤', 60, '#C9A04A')}${gfT(0, 80, '파이드로스', 136, '#C9A04A')}</g>` : ''}</g>` + (k > 0.6 ? mlOp((k - 0.6) / 0.4, hud) : ''); }
  // 32번: 테우트의 빈 말풍선(21번의 굳은 그림)에 저장이의 대답이 들어간다 + '맡겨 두면 새것이 더 잘 들어온다'는 실험(숫자 없는 막대)
  if (n === 32) { const kT = gfIn(t, tTeu, 3.2, 0.45) * (1 - thS(t, o32.t1 + 0.25, 0.3)), kJ = gfIn(t, tTeu + 0.9, 3.4, 0.42);
    if (kT > 0.01) hud += `<g transform="translate(334 348) rotate(-3) scale(${thN(kT * 1.16)})"><rect x="-222" y="-152" width="444" height="304" rx="26" fill="#6B4A2A" stroke="${INK}" stroke-width="7"/><g clip-path="url(#thInset)"><rect x="-210" y="-140" width="420" height="280" fill="#F1DDAC"/><rect x="-210" y="40" width="420" height="100" fill="#E2C487"/><g transform="translate(40 330) scale(.74)">${thU({ x: 0, y: 0, s: 1, t: 3, pose: P['th손들기L'], ex: fEx('th말하려'), look: [-0.6, -0.1], turn: -0.4, noMark: true })}</g>` +
      `<g transform="translate(-104 -58)"><path d="M56 26 L96 52 L66 8 Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><rect x="-86" y="-50" width="172" height="100" rx="44" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M60 24 L72 12" stroke="#fff" stroke-width="9"/>` + (kJ > 0.01 ? `<g transform="translate(0 46) scale(${thN(0.6 * kJ)})">${thJ(0, 0, 1, { t, noMark: true, still: true, ex: 'proud', arm: 'up' })}</g>` : `<rect x="-56" y="-9" width="112" height="18" rx="9" fill="none" stroke="#B9C2D3" stroke-width="5" stroke-dasharray="11 9"/>`) + `</g></g><rect x="-210" y="-140" width="420" height="280" rx="22" fill="#B98A4A" opacity=".12"/></g>` + gfStarBurst(t, tTeu + 0.9, 212, 276, { n: 5, r0: 20, r1: 120, size: 12 });
    const kP = gfIn(t, tSae - 0.1, 3.2, 0.45) * (1 - thS(t, o32.t1 + 0.25, 0.3)), v1 = 0.36 * easeInOut(gfK(tSae + 0.3, tSae + 1.1, t)), v2 = 0.74 * easeInOut(gfK(tDeul - 0.1, tDeul + 0.9, t));
    if (kP > 0.01) hud += `<g transform="translate(1592 548) scale(${thN(kP)})">` + gfPanel(610, 400, { head: '그다음에 본 낱말, 떠올린 만큼', headBg: '#E6F6DF', headSize: 34 }) + gfT(-262, -86, '그냥 닫았을 때', 40, GFC.navy, { anchor: 'start' }) + `<g transform="translate(-262 -40) scale(1.25)">${gfBar(416, v1, { col: '#B9C2D3' })}</g>` + gfT(-262, 70, '저장하고 닫았을 때', 40, GFC.navy, { anchor: 'start' }) + `<g transform="translate(-262 116) scale(1.25)">${gfBar(416, v2, { col: '#7FD08A' })}</g></g>`; }
  // 33번: 2,400년 눈금을 건너오는 두루마리(→ 책상 위의 책) + 깃펜
  if (n === 33) { const kR = gfIn(t, tYr - 0.2, 3.2, 0.45) * (1 - thS(t, tLand + 0.5, 0.4)), X0 = 250, X1 = 1300, kg = easeInOut(gfK(tGeon - 0.3, tLand - 0.25, t)), sxp = lerp(X0, X1, kg), drop = easeIn(gfK(tLand - 0.25, tLand, t)), dst = gfxProj(cam, ZX + 6, DT - 20);
    if (kR > 0.01) { hud += `<g opacity="${thN(Math.min(1, kR))}"><rect x="${X0 - 110}" y="76" width="${X1 - X0 + 200}" height="268" rx="30" fill="#1E2A4A" opacity=".14" transform="translate(0 8)"/><rect x="${X0 - 110}" y="76" width="${X1 - X0 + 200}" height="268" rx="30" fill="#FFFDF4" stroke="${INK}" stroke-width="7"/><path d="M${X0} 236 H${X1}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>` + Array.from({ length: 25 }, (_, i) => `<path d="M${X0 + i * (X1 - X0) / 24} 236 v${i % 6 === 0 ? -26 : -14}" stroke="${INK}" stroke-width="${i % 6 === 0 ? 6 : 4}" stroke-linecap="round"/>`).join('') + `</g>` + `<g transform="translate(${X0 + 20} 304) scale(${thN(kR)})">${gfChip('2,400년 전', { size: 30 })}</g><g transform="translate(${X1 - 10} 304) scale(${thN(kR)})">${gfChip('오늘', { size: 30, bg: '#FFF6D8' })}</g>`;
      if (t < tLand) { const px = lerp(sxp, dst[0], drop), py = lerp(182, dst[1], drop) - Math.sin(Math.PI * drop) * 40; hud += Array.from({ length: 5 }, (_, i) => { const q = kg * 12 - i * 2.2 - 0.6; return q > 0 && q < 2.4 && kg < 0.98 ? `<g transform="translate(${f1(X0 + 90 + i * 215)} 134) scale(${thN(Math.sin(Math.PI * q / 2.4) * 0.7)})">${gfIcon(i % 2 ? 'moon' : 'sun')}</g>` : ''; }).join('') + `<g transform="translate(${f1(px)} ${f1(py)}) rotate(${f1(Math.sin(t * 9) * 5 * (1 - drop) + 30 * drop)}) scale(${thN(1.25 * Math.min(1, kR) * lerp(1, 0.8, drop))})">${thRoll(104)}</g>`; } }
    const kQ = gfIn(t, tGeul, 3.2, 0.45) * (1 - thS(t, o33.t1 + 0.4, 0.3)), bp = gfxProj(cam, ZX + 6, DT - 16);
    if (kQ > 0.01 && bookK > 0.5) hud += `<g transform="translate(${f1(bp[0] + 62 * cam.z + Math.sin(t * 14) * 7)} ${f1(bp[1] - 2 * cam.z + Math.cos(t * 14) * 3)}) rotate(42) scale(${thN(kQ * 0.5 * cam.z)})"><path d="M0 0 L-8 -30 L8 -30 Z" fill="#DADFE8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-9 -30 Q-34 -92 4 -150 Q34 -92 9 -30 Z" fill="#FFF6D8" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M0 -34 V-140" stroke="#C9A04A" stroke-width="4"/></g>` + gfTwinkle(t, bp[0] - 40 * cam.z, bp[1] - 6 * cam.z, 14, 1, '#FFD84A') + gfTwinkle(t, bp[0] + 30 * cam.z, bp[1] + 4 * cam.z, 11, 3, '#FFD84A'); }
  return gfxCompose({ cam, defs: gfDefs() + TH_DEFS + TH_DEFS3 + gfxDefs({ shadow: '#4A4233', lights: [{ id: 'thLo', amb: '#D8D2C6', key: { x: gfxProj(cam, 1800, 300)[0], y: gfxProj(cam, 1800, 300)[1], z: 820 * cam.z, col: '#FFF3D6', k: 0.62 * mood.light }, rim: { dx: 6, dy: -3, col: '#FFF6E0', k: 0.55 }, bump: 5, relief: 7 }] }),
    far: [[0.94, set.wall, { fd: 0.5 }]], lit: [[lit, 1]], light: 'thLo', ots: sh.ots ? gfxOTS(sh.ots.side, Object.assign({ t, cam, dark: 0.05 }, OTSZ)) : '',
    glow: sav + tower + callout + em, grade: gfxGrade('warm', 0.18), mood: mood.over, vig: gfxVignette(0.34), hud });
}

/* ---------- 25~29번: 2011년 실험(화면 좌표의 도해) ----------
   참가자는 회색 둥근 머리(실존 인물을 그리지 않는다), 문장 카드는 글자 대신 줄무늬, 노트북은 뒷면만. 숫자는 대본에 나오는 것(마흔 개 · 열에 셋꼴 · 열에 둘꼴)만 쓰고, 29번 막대에는 숫자를 붙이지 않는다. */
const thSaveIcon = (s = 1, col = '#3B9BE8') => `<g transform="scale(${s})"><circle r="34" fill="${col}" stroke="${INK}" stroke-width="6"/><path d="M0 -17 V5 M-10 -5 L0 5 L10 -5" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16 9 V16 H16 V9" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const thEraseIcon = (s = 1) => `<g transform="scale(${s})"><circle r="34" fill="#FF9BB0" stroke="${INK}" stroke-width="6"/><g transform="rotate(-32)"><rect x="-22" y="-11" width="44" height="22" rx="5" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="-22" y="-11" width="16" height="22" rx="5" fill="#FFD0DA" stroke="${INK}" stroke-width="5"/></g><path d="M-16 20 H18" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="6 6"/></g>`;
const thCard = (w = 76, h = 46, o = {}) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="8" fill="${o.fill || '#FFFDF4'}" stroke="${o.stroke || INK}" stroke-width="${o.sw || 5}"${o.dash ? ' stroke-dasharray="9 7"' : ''}/><path d="M${-w / 2 + 12} ${-h * 0.14} H${w / 2 - 12} M${-w / 2 + 12} ${h * 0.18} H${w / 2 - 26}" stroke="${o.line || '#9AA6B8'}" stroke-width="4" stroke-linecap="round"/>`;
const thLaptop = (x, y, s = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M-78 0 L-66 -96 L66 -96 L78 0 Z" fill="#C5CEDD" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><circle cx="0" cy="-50" r="11" fill="#E6EBF3" stroke="${INK}" stroke-width="4"/><rect x="-92" y="-4" width="184" height="14" rx="7" fill="#9AA6B8" stroke="${INK}" stroke-width="6"/></g>`;
function thstudyScene(t, lt, a) {
  const c = thCur(t), id = c.id[0] === 'r' ? c.id : 'r25', n = parseInt(id.slice(1)) || 25, L = k => thL('r' + k); gfxMarksProject({ x: 960, y: 540, z: 1 });
  const r25 = L(25), r26 = L(26), r27 = L(27), r28 = L(28), r29 = L(29);
  const tSci = thAt('r25', ['사이언스', '학술지'], 0.24) + 1.2, tPp = thAt('r25', '사람들', 0.49) - 0.2, tSen = thAt('r25', ['상식', '문장'], 0.61), tForty = thAt('r25', ['40', '마흔'], 0.75);
  const tSave = thAt('r26', '저장된다', 0.22), tErase = thAt('r26', '지워진다', 0.62);
  const tM1 = thAt('r27', '믿은', 0.32, 0), tSet = thAt('r27', ['세골', '셋', '세'], 0.47), tM2 = thAt('r27', '믿은', 0.7, 1), tDul = thAt('r27', ['둘골', '둘', '두골'], 0.86);
  const tMun = thAt('r29', '문장보다', 0.15), tNeo = thAt('r29', ['넣어', '문장을'], 0.5), tPol = thAt('r29', '폴더를', 0.62), tDeo = thAt('r29', ['더', '잘'], 0.77);
  let s = `<rect x="-60" y="-60" width="2040" height="1200" fill="url(#thRBg)"/><rect x="-60" y="-60" width="2040" height="1200" fill="url(#gfDots)" opacity=".3"/>`, top = '';
  const kB = n >= 29 ? thS(t, r29.t0 - 0.15, 0.35) : 0;      // 29번: 앞의 도해가 물러난다
  if (kB < 0.99) { const A = `opacity="${thN(1 - kB)}" transform="translate(0 ${f1(kB * 60)})"`;
    // 책상과 참가자 넷(26번에 두 무리로 갈린다)
    const kSp = n >= 26 ? thS(t, r26.t0 - 0.1, 0.6) : 0, PX = [lerp(420, 370, kSp), lerp(780, 650, kSp), lerp(1140, 1270, kSp), lerp(1500, 1550, kSp)], TY = 800, kPp = gfIn(t, tPp, 3.0, 0.5);
    let ppl = ''; PX.forEach((x, i) => { const typing = n === 25 && t > tSen - 0.2, bob = typing ? Math.abs(Math.sin(t * 9 + i * 1.7)) * 4 : 0;
      ppl += `<path d="M${f1(x - 122)} ${TY} Q${f1(x - 126)} ${TY - 66} ${f1(x - 62)} ${TY - 74} H${f1(x + 62)} Q${f1(x + 126)} ${TY - 66} ${f1(x + 122)} ${TY} Z" fill="#AEB9CC" stroke="${INK}" stroke-width="8" stroke-linejoin="round" opacity="${thN(Math.min(1, kPp))}" transform="translate(0 ${f1((1 - Math.min(1, kPp)) * 80)})"/>` + mlSil(x, TY + 96 + (1 - Math.min(1, kPp)) * 80, 0.9, '#AEB9CC', { head: '#F2F5F9', op: Math.min(1, kPp), face: `<circle cx="-28" cy="${-296 + bob}" r="7.5" fill="${INK}"/><circle cx="28" cy="${-296 + bob}" r="7.5" fill="${INK}"/><path d="M-10 ${-262 + bob} H10" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>` }); });
    const table = (x0, x1) => `<rect x="${f1(x0)}" y="${TY}" width="${f1(x1 - x0)}" height="26" rx="10" fill="#D9C6A0" stroke="${INK}" stroke-width="7"/><path d="M${f1(x0 + 40)} ${TY + 26} V${TY + 120} M${f1(x1 - 40)} ${TY + 26} V${TY + 120}" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`;
    const tables = kSp < 0.02 ? table(250, 1670) : table(lerp(250, 210, kSp), lerp(950, 810, kSp)) + table(lerp(970, 1110, kSp), lerp(1670, 1710, kSp));
    const laps = PX.map(x => thLaptop(x, TY, Math.min(1, kPp))).join('');
    s += `<g ${A}>${ppl}${kPp > 0.5 ? tables + laps : ''}</g>`;
    // 25번: 문장 카드 마흔 장(8 × 5)이 노트북에서 하나씩 올라와 모인다
    if (n === 25 || (n === 26 && t < r26.t0 + 0.6)) { const kOut = n === 26 ? thS(t, r26.t0 - 0.1, 0.5) : 0, slot = i => [616 + (i % 8) * 86 + 43, 196 + Math.floor(i / 8) * 56 + 23], t1 = tForty + 0.5; let cards = '', done = 0;
      for (let i = 0; i < 40; i++) { const ti = lerp(tSen, t1, i / 39), u = (t - ti) / 0.34; if (u <= 0) continue; const [gx, gy] = slot(i);
        if (u >= 1) { done++; cards += `<g transform="translate(${gx} ${gy}) scale(${thN(gfBeat(t, ti + 0.34, 0.12, 5, 10))})">${thCard(76, 46)}</g>`; }
        else { const e = easeInOut(u), x0 = [420, 780, 1140, 1500][i % 4]; cards += `<g transform="translate(${f1(lerp(x0, gx, e))} ${f1(lerp(690, gy, e) - Math.sin(Math.PI * u) * 50)}) scale(${thN(lerp(0.5, 1, e))})">${thCard(76, 46)}</g>`; } }
      top += mlOp(1 - kOut, cards + (done > 0 ? `<g transform="translate(1500 300) scale(${thN(gfIn(t, tSen + 0.3, 3.2, 0.45) * (done >= 40 ? gfBeat(t, t1 + 0.34, 0.16, 4, 8) : 1))})">${gfChip('문장 ' + done + '개', { size: 44, bg: done >= 40 ? '#FFE98A' : '#fff' })}</g>` : '')); }
    // 26번: 두 무리와 안내 카드
    if (n >= 26) { const CX = [510, 1410], kd = thS(t, r26.t0 + 0.1, 0.4);
      s += `<g ${A}><path d="M960 150 V900" stroke="#9AA6B8" stroke-width="6" stroke-dasharray="18 16" opacity="${thN(0.8 * kd)}"/></g>`;
      const card = (i, t0, txt, icon, bg, tb) => t < t0 ? '' : `<g transform="translate(${CX[i]} 250) scale(${thN(gfIn(t, t0, 3.2, 0.45) * gfBeat(t, tb, 0.1, 4, 8))})">` + gfPanel(440, 150, { bg }) + `<g transform="translate(-150 0)">${icon}</g>` + gfT(40, 16, txt, 46, GFC.navy) + `</g>`;
      top += `<g ${A}>` + card(0, tSave, '저장됩니다', thSaveIcon(1), '#EAF6FF', n === 27 ? tM2 : 1e9) + card(1, tErase, '지워집니다', thEraseIcon(1), '#FFF0F3', n === 27 ? tM1 : 1e9);
      // 27번: 열 가운데 몇을 떠올렸나(오른쪽 셋 → 왼쪽 둘)
      if (n >= 27) { const row = (i, lit, t0, lab) => { let h = ''; for (let k = 0; k < 10; k++) { const on = k < lit && t >= t0 + k * 0.14, x = CX[i] - 189 + k * 42; h += `<g transform="translate(${x} 410) scale(${thN(on ? gfBeat(t, t0 + k * 0.14, 0.3, 4, 9) : 1)})"><circle r="16" fill="${on ? '#FFC83A' : '#DCE3EE'}" stroke="${INK}" stroke-width="5"/></g>` + (on ? gfStarBurst(t, t0 + k * 0.14, x, 410, { n: 4, r0: 12, r1: 56, size: 9 }) : ''); }
          return `<g opacity="${thN(thS(t, r27.t0 - 0.05, 0.3))}">${h}</g>` + (t >= t0 + 0.45 ? `<g transform="translate(${CX[i]} 488) scale(${thN(gfIn(t, t0 + 0.45, 3.2, 0.45))})">${gfChip(lab, { size: 40, bg: '#FFF6D8' })}</g>` : ''); };
        top += row(1, 3, tSet, '열에 셋꼴') + row(0, 2, tDul, '열에 둘꼴') + mlOp(n >= 28 ? 1 - thS(t, r28.t0 - 0.3, 0.25) : 1, gfChipAt(t, r27.t0 + 0.1, 960, 96, '나중에 떠올린 문장', { size: 36 })); }
      top += `</g>`;
      // 28번: 저장이가 [저장됩니다] 카드 위에서 뿌듯해하고, 구석의 제로가 째려본다
      if (n >= 28 && kB < 0.5) { const jv = gfxVoice(t, 'J'), kJ = gfIn(t, r28.t0 - 0.12, 3.2, 0.42), kZ = gfIn(t, r28.t0 + 0.15, 3.0, 0.5);
        top += `<g ${A}>` + thJ(CX[0] + 196, 182 + (1 - Math.min(1, kJ)) * 40, 1.0 * Math.min(1.06, kJ), { t, look: [-0.6, 0.4], talk: jv ? jv.e : 0, ex: 'proud', arm: 'up' }) + gfEmote(t, r28.t0 + 0.5, CX[0] + 330, 70, 'note', { hold: 1.4, s: 0.85 }) +
          mlZ({ x: 214, y: 1250 + (1 - Math.min(1, kZ)) * 300, s: 1.12, t, pose: P['서기'], ex: fEx('z삐짐'), look: [0.75, -0.6], turn: 0.35, tilt: -6 }, true) + gfEmote(t, r28.t0 + 0.6, 296, 706, 'vein', { hold: 1.4, s: 0.9 }) + `</g>`; } } }
  // 29번: 문장보다 폴더(같은 논문의 다른 실험). 막대에는 숫자가 없다
  if (n >= 29) { const FX = i => 300 + i * 152, cols = ['#FFD27A', '#9AD0FF', '#B7E8A8', '#FFB7C8', '#D6C2FF'], kIn = thS(t, r29.t0 - 0.05, 0.4);
    let fo = ''; cols.forEach((cc, i) => { const t0 = tNeo + i * 0.1, u = gfK(t0, t0 + 0.3, t), kf = gfIn(t, r29.t0 + 0.05 + i * 0.06, 3.2, 0.45);
      fo += (u > 0 && u < 1 ? `<g transform="translate(${FX(i)} ${f1(lerp(300, 440, easeIn(u)))}) scale(${thN(lerp(1, 0.6, u))})" opacity="${thN(1 - u * u)}">${thCard(84, 52)}</g>` : (t < t0 && kf > 0.9 ? `<g transform="translate(${FX(i)} ${f1(300 + Math.sin(t * 3 + i) * 4)})">${thCard(84, 52)}</g>` : '')) +
        `<g transform="translate(${FX(i)} 470) scale(${thN(kf * (t >= t0 + 0.3 ? gfBeat(t, t0 + 0.3, 0.14, 4, 9) : 1))})">${thFolderIcon(cc, 2.1)}</g>`; });
    s += fo;
    // 참가자 하나 + 생각 풍선: 문장은 흐릿, 폴더는 또렷
    const px = 1560, kb = gfIn(t, tMun - 0.25, 3.0, 0.5), v1 = 0.3 * easeInOut(gfK(tMun + 0.1, tMun + 0.9, t)), v2 = 0.66 * easeInOut(gfK(tPol, tPol + 0.9, t)), kp = t >= tPol + 0.5 ? gfIn(t, tPol + 0.5, 3.4, 0.42) : 0;
    s += mlOp(kIn, `<path d="M${px - 150} 826 V930 M${px + 150} 826 V930" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M${px - 116} 800 Q${px - 120} 742 ${px - 58} 734 H${px + 58} Q${px + 120} 742 ${px + 116} 800 Z" fill="#AEB9CC" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` + mlSil(px, 896, 0.8, '#AEB9CC', { head: '#F2F5F9', face: `<circle cx="-28" cy="-300" r="7.5" fill="${INK}"/><circle cx="28" cy="-300" r="7.5" fill="${INK}"/><path d="M-10 -264 Q0 -258 10 -264" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>` }) + `<rect x="${px - 190}" y="800" width="380" height="26" rx="10" fill="#D9C6A0" stroke="${INK}" stroke-width="7"/>` + thLaptop(px, 800, 1));
    if (kb > 0.01) top += `<circle cx="${px - 60}" cy="520" r="12" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="${px - 96}" cy="482" r="18" fill="#fff" stroke="${INK}" stroke-width="5"/><g transform="translate(${px - 150} 300) scale(${thN(kb)})">` + gfPanel(540, 300, { r: 70 }) + gfT(0, -104, '떠올린 정도', 30, '#8A93A6') +
      gfT(-232, -38, '문장', 38, '#8A93A6', { anchor: 'start' }) + `<g transform="translate(-92 -52)" opacity=".55">${thCard(76, 46, { dash: true, stroke: '#8A93A6', line: '#C2C9D6' })}</g><g transform="translate(-20 -64)">${gfBar(240, v1, { col: '#B9C2D3' })}</g>` +
      gfT(-232, 78, '폴더', 38, GFC.navy, { anchor: 'start' }) + `<g transform="translate(-92 62)">${thFolderIcon('#FFD27A', 1.15)}</g><g transform="translate(-20 52)">${gfBar(240, v2, { col: '#FFC25A' })}</g>` + (kp > 0.01 ? `<g transform="translate(-118 34) scale(${thN(kp * 0.8)})">${gfIcon('pin')}</g>` : '') + `</g>` + gfStarBurst(t, tPol + 0.5, px - 250, 330, { n: 5, r0: 14, r1: 80, size: 10 });
    top += gfChipAt(t, r29.t0 + 0.15, 960, 96, '다른 실험', { size: 36 }); }
  const chips = gfChipAt(t, r25.t0 + 0.1, 196, 96, '2011년', { size: 34, icon: 'calendar' }) + gfChipAt(t, tSci, 436, 96, '『사이언스』', { size: 34, icon: 'book' }) +
    (n === 25 && t < tPp + 0.2 ? `<g transform="translate(960 ${f1(430 - 20 * thS(t, r25.t0, 2.5))}) scale(${thN(gfIn(t, r25.t0 + 0.05, 3.0, 0.5) * (1 - thS(t, tPp - 0.25, 0.3)))})">${gfT(0, 60, '2011', 230, GFC.navy, { sw: 22, stroke: '#fff' })}${gfT(0, 60, '2011', 230, GFC.navy)}<g transform="translate(0 150)">${gfChip('『사이언스』에 실린 실험', { size: 44, bg: '#FFF6D8' })}</g></g>` : '');
  return gfxScreen(gfDefs() + TH_DEFS + TH_DEFS3 + s + top + chips + gfxVignette(0.26));
}
