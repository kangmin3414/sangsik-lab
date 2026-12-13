/* 베르세르크 편 — 4막(어둠의 짐승 · 모닥불 · 운명애 · 뛰어오르는 물고기) + 5막(새벽의 방 · 거울 · 아침 · 끝 카드).
   색: 4막 모닥불부터 따뜻한 주황, 5막 새벽은 푸른빛 → 여명. 짐승은 우리 그림(붉은 눈의 검은 늑대 그림자), 캐스커는 담요를 덮은 얼굴 없는 인물 + 이름표만.
   끝 장면: 쇳덩이(심은 물건)가 출근 가방으로 돌아오고(깨달음), 지친 친구에게 손을 내민다(감동). 마지막 카드는 빈칸. */
EM.bkch3 = (t) => bkChapter(t, emS0('bkch3'), '제 3 장', '운명애');
// 끝의 상태창: 같은 자리에서 '영구 디버프'가 '상태'로 바뀐다
function bkHudEnd(t, t0, k = 1) { return bkHudS(bkHudEnd0(t, t0)); }
function bkHudEnd0(t, t0) { if (t < t0 - 0.2) return bkHud(t, bkRows(), 1); const u = emE(t, t0 - 0.2, t0 + 0.25), sx = Math.abs(Math.cos(u * Math.PI));
  if (u < 0.5) return `<g transform="translate(328 0) scale(${f1(sx * 1000) / 1000} 1) translate(-328 0)">${bkHud(t, bkRows(), 1)}</g>`;
  const rows = [['밤을 버텨냄', t0 + 0.4], ['상태: 여전히 발버둥 치는 중', t0 + 1.2]]; let g = `<g data-qa="hud" transform="translate(328 0) scale(${f1(sx * 1000) / 1000} 1) translate(-280 36)"><rect width="560" height="${70 + 56 * 2}" rx="10" fill="#120C04" fill-opacity=".97" stroke="#C98A2A" stroke-width="3"/>` +
    `<g transform="translate(40 38)">${bkMark(0, 0, 0.62, t, 0.4)}</g>${bkT(84, 48, '상태', 30, '#FFC46A', { a: 'start', w: 800, ls: 4 })}<path d="M24 66 H536" stroke="#6A4A1A" stroke-width="2"/>`;
  rows.forEach(([s, tt], i) => { if (t < tt) return; const v = clamp((t - tt) / 0.35, 0, 1), y = 70 + 56 * i + 38; g += `<g opacity="${f1(v)}"><path d="M34 ${y - 12} l10 10 l-10 10 l-10 -10 Z" fill="#FFC46A"/>${bkT(60, y + 10, s, 32, '#FFF1D6', { a: 'start', w: 700 })}</g>`; });
  return g + `</g>`; }

/* ---------- f1~f4: 변곡점 · 검은 검사 · 어둠의 짐승 ---------- */
function bkWolf(x, y, s, t, open = 0) { const j = 30 * open;
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M-300 200 Q-330 -40 -200 -140 L-240 -330 L-120 -200 Q-40 -240 40 -200 L160 -330 L130 -150 Q260 -80 300 40 Q330 ${f1(120 + j)} 220 ${f1(150 + j)} L120 ${f1(120 + j)} Q60 ${f1(200 + j)} -40 210 Z" fill="#050506" stroke="#3A0A12" stroke-width="10" stroke-linejoin="round"/>` +
    `<path d="M-120 -90 L-60 -70 L-120 -50 Z" fill="${BK_RED}"/><path d="M80 -90 L140 -70 L80 -50 Z" fill="${BK_RED}"/><circle cx="-90" cy="-70" r="40" fill="url(#bkRedG)" opacity=".7"/><circle cx="110" cy="-70" r="40" fill="url(#bkRedG)" opacity=".7"/>` +
    `<path d="M120 ${f1(110)} l20 30 l14 -30 l18 30 l16 -30 l18 26" stroke="#E8E2D0" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M120 ${f1(130 + j)} l20 -26 l14 26 l18 -26 l16 26 l18 -22" stroke="#E8E2D0" stroke-width="7" fill="none" stroke-linejoin="round" opacity="${f1(open)}"/></g>`; }
EM.bkbeast = (t, lt, a) => { const s0 = emS0('bkbeast'), L1 = emL1('f1'), L2 = emL1('f2'), L3 = emL1('f3'), L4 = emL1('f4');
  const tRev = bkA('f1', ['복수극'], 0.35), tWork = bkA('f1', ['걸작으로', '걸작'], 0.6), tTurn = bkA('f1', ['변곡점', '병곡점', '곡점'], 0.85), tBlack = bkA('f2', ['검은'], 0.1), tRage = bkA('f2', ['분노와', '분노'], 0.6), tHate = bkA('f2', ['증오만으로', '증오'], 0.75);
  const tBeast = bkA('f4', ['짐승이', '어둠의'], 0.25), tKill = bkA('f4', ['괴물을', '괴물'], 0.5), tApos = bkA('f4', ['사도와', '사도'], 0.75), tEat = bkA('f4', ['먹혀버립니다', '먹혀'], 0.9);
  let g = bkNightBg(t, { storm: 1 }), ui = '';
  const ZX = 640, ZY = 880, S = 0.92, grow = emE(t, tBeast - 0.6, tBeast + 0.8), eat = emE(t, tEat - 0.2, tEat + 0.4);
  // 그림자가 짐승으로 커진다(제로 뒤)
  if (t >= L4.t0 - 0.2) g += `<g opacity="${f1(clamp(0.3 + grow, 0, 1))}">${bkWolf(lerp(ZX + 40, ZX + 160, grow), lerp(ZY - 40, ZY - 470, grow), lerp(0.25, 1.45, grow), t, eat)}</g>`;
  g += shadow(ZX, ZY + 2, 76, 0.45) + `<g opacity="${f1(1 - 0.55 * eat)}">${bkZ({ t, seed: 3, x: ZX, y: ZY, s: S, glow: t >= tRage ? 1 : 0.6, cuts: 1, look: t < L4.t0 ? [0.8, 0] : [0.6, 0.3], ex: emEx(t < tBlack ? 'z진지' : t < tEat ? 'z버럭' : 'z멍'), pose: A2.pose({ hR: [340, 230], reach: { R: 1.6 } }) })}</g>`;
  const hw = gfHand(ZX, ZY, S, [340, 230]); g += `<g opacity="${f1(1 - 0.55 * eat)}" clip-path="url(#bkGround)">${bkSlab(hw[0], hw[1], 15, S, {})}</g>`;
  if (t >= tRage) g += `<g opacity="${f1(0.6 + 0.4 * Math.sin(t * 9))}"><circle cx="${ZX - 22}" cy="${f1(ZY - 412 * S)}" r="9" fill="${BK_RED}"/><circle cx="${ZX + 34}" cy="${f1(ZY - 412 * S)}" r="9" fill="${BK_RED}"/></g>`;
  // f1: 변곡점 그래프
  const ck = gfIn(t, tRev - 0.3) * gfOut(t, L2.t0 + 0.1);
  if (ck > 0.01) { const dr = emE(t, tRev - 0.2, tTurn + 0.2); let d = ''; for (let j = 0; j <= 30; j++) { const u = j / 30 * dr, x = -260 + 520 * u, y = u < 0.55 ? 40 - 40 * u : 18 - 260 * (u - 0.55) ** 1.4; d += `${j ? 'L' : 'M'}${f1(x)} ${f1(y)} `; }
    ui += hgWin(1320, 450, 680, 400, ck, '', `<path d="M-280 110 H290 M-280 110 V-150" stroke="#6A6A74" stroke-width="3"/><path d="${d}" stroke="#E8E2D0" stroke-width="8" fill="none" stroke-linecap="round"/>${bkT(-240, 150, '피칠갑 복수극', 30, '#B8B8C4', { a: 'start', w: 700 })}${t >= tWork ? bkT(260, -120, '철학적 걸작', 32, '#F2C14E', { a: 'end', w: 800 }) : ''}${t >= tTurn ? `<circle cx="26" cy="18" r="${f1(18 + 4 * Math.sin(t * 6))}" fill="none" stroke="${BK_RED}" stroke-width="6"/>` + bkT(26, 80, '변곡점', 32, '#FF8A90', { w: 800 }) : ''}`, { bg: '#0A0A0C', st: '#6A6A74' }); }
  // f2: 검은 검사 시절 · 분노 / 증오 막대
  if (t >= tBlack - 0.1 && t < L4.t0 + 0.2) { ui += gfChipAt(t, tBlack, 1320, 250, '검은 검사 시절', { size: 34, bg: '#C8C8D2' });
    const gk = gfIn(t, tRage - 0.2) * gfOut(t, L4.t0); ui += hgWin(1320, 430, 560, 240, gk, '', [['분노', tRage], ['증오', tHate]].map(([s, tt], i) => `${bkT(-240, -30 + i * 80, s, 36, '#FF8A90', { a: 'start', w: 800 })}<rect x="-120" y="${-56 + i * 80}" width="340" height="34" rx="6" fill="#2A0A0E"/><rect x="-120" y="${-56 + i * 80}" width="${f1(340 * emE(t, tt - 0.1, tt + 0.5))}" height="34" rx="6" fill="${BK_RED}"/>${t >= tt + 0.5 ? bkT(240, -30 + i * 80, 'MAX', 28, '#fff', { a: 'end', w: 900 }) : ''}`).join(''), { bg: '#0A0A0C', st: '#6A1A22' }); }
  if (t >= L3.t0 + 0.2 && t < L4.t0) ui += gfEmote(t, L3.t0 + 0.2, ...gfAbove(ZX, ZY, S, 90, -60), 'q', { hold: 1.2 });
  if (t >= tBeast) ui += gfChipAt(t, tBeast, 1500, 200, '어둠의 짐승', { size: 38, bg: '#F2C8CC' });
  if (t >= tApos) ui += gfChipAt(t, tApos, 1500, 280, '= 사도와 다를 바 없는 짐승', { size: 32, bg: '#E8E6DE' });
  const k = emE(t, s0, L4.t1);
  return { g, over: bkRain(t, 0.6) + ui + bkHudAll(t), cam: [lerp(960, 1000, k), lerp(540, 520, k), lerp(1.0, 1.05, k)] }; };

/* ---------- f5~f8: 모닥불 · 캐스커 · 동료 · 다시 쥐는 쇳덩이 · 짊어지고 걷는다 ---------- */
function bkFire(x, y, s, t) { let g = `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><circle r="260" fill="url(#bkFireG)"/>`;
  [[-60, 0], [60, 0], [0, -10]].forEach(([dx], i) => { g += `<rect x="${dx - 70}" y="-12" width="140" height="24" rx="10" fill="#4A3020" ${BKK(5)} transform="rotate(${i === 2 ? 0 : (i ? 20 : -20)} ${dx} 0)"/>`; });
  for (let i = 0; i < 3; i++) { const h = 120 + 30 * Math.sin(t * 7 + i * 2), w = 50 - i * 12; g += `<path d="M${-w} -10 Q${-w * 0.8} ${f1(-h * 0.5)} 0 ${f1(-h)} Q${w * 0.8} ${f1(-h * 0.5)} ${w} -10 Z" fill="${['#E8742A', '#F2A93B', '#FFE08A'][i]}" ${i ? '' : BKK(5)}/>`; }
  return g + `</g>`; }
const bkBlanket = (x, y, s) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><circle cx="-150" cy="-60" r="48" fill="#E8D8C0" ${BKK(6)}/><path d="M-120 -90 Q40 -130 180 -70 Q210 -20 180 0 H-140 Q-170 -40 -120 -90 Z" fill="#7A5A44" ${BKK(6)}/><path d="M-60 -100 Q-40 -50 -50 0 M40 -110 Q60 -60 50 0" stroke="#5A3E2E" stroke-width="6" fill="none"/></g>`;
EM.bkcamp = (t, lt, a) => { const s0 = emS0('bkcamp'), L5 = emL1('f5'), L6 = emL1('f6'), L7 = emL1('f7'), L8 = emL1('f8');
  const tRevg = bkA('f5', ['복수심이', '복수심'], 0.6), tCasca = bkA('f6', ['캐스커를', '캐스커'], 0.2), tFriends = bkA('f6', ['동료들을', '동료'], 0.55), tGrip = bkA('f6', ['쥐기', '주기'], 0.78), tMark = bkA('f7', ['낙인을', '낙인'], 0.65), tNo = bkA('f7', ['부정하지', '부정'], 0.85);
  const tArm = bkA('f8', ['팔도', '왼쪽'], 0.2), tScar = bkA('f8', ['상처도', '상처'], 0.45), tCarry = bkA('f8', ['짊어진', '짊어'], 0.65), tWalk = bkA('f8', ['걸어가죠', '걸어'], 0.85);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#100A08"/><rect x="-400" y="-300" width="2720" height="1680" fill="url(#bkHatch)"/>` + dzStars(t, 40, 7, -100, 560);
  g += `<rect x="-400" y="880" width="2720" height="520" fill="#1A120C"/><path d="M-400 880 H2320" stroke="#6A4A30" stroke-width="5"/>`;
  const gBg = g.length; const FX = 1000, FY = 880; g += bkFire(FX, FY, 1.0, t);
  // 담요를 덮은 캐스커(이름표만) · 동료들(따뜻한 빛의 얼굴 없는 그림자)
  g += bkBlanket(1260, 884, 0.9) + gfChipAt(t, tCasca, 1170, 720, '캐스커', { size: 30, bg: '#F2E2C8' });
  if (t >= tFriends - 0.3) [[1460, 0.42], [1560, 0.36], [1650, 0.4]].forEach(([x, s], i) => { g += `<g opacity="${f1(clamp(gfIn(t, tFriends - 0.3 + i * 0.12), 0, 1))}">${bkShade(x, 884, s, '#E8C49A')}</g>`; });
  if (t >= tFriends) g += gfChipAt(t, tFriends + 0.1, 1560, 640, '새로운 동료들', { size: 30, bg: '#F2E2C8' });
  // 제로: 모닥불 왼쪽. 쇳덩이는 땅에 꽂혀 있다가 '쥐기'에서 손에 들린다. f8에서 오른쪽으로 걸어 나간다
  const walk = emE(t, tWalk - 0.5, L8.t1 + 0.6), ZX = lerp(640, 1700, walk), ZY = lerp(880, 846, Math.min(1, walk * 4)), S = lerp(0.9, 0.84, Math.min(1, walk * 4)), held = t >= tGrip - 0.1;
  const neck = t >= tMark - 0.3 && t < tNo + 0.6, hand = held ? [340, 230] : [282, 330];
  const SXp = 820, slabPlanted = [SXp, ZY - (98 + 380) * S];
  if (!held) g += `<g clip-path="url(#bkGround)">${bkSlab(slabPlanted[0], slabPlanted[1], 180, S, {})}</g>`;
  const pose = walk > 0.001 && walk < 0.999 ? moWalk(t, { x0: 640, x1: 1700, t0: tWalk - 0.5, t1: L8.t1 + 0.6, s: S, hR: [340, 230] }).pose : A2.pose(neck ? { hR: hand, hL: [168, 196], reach: { R: 1.6, L: 1.6 } } : { hR: hand, reach: { R: 1.6 } });
  let zs = shadow(ZX, ZY + 2, 70, 0.45) + bkZ({ t, seed: 3, x: ZX, y: ZY, s: S, glow: neck ? 1 : 0.5, cuts: 1, look: t < tGrip ? [0.8, 0.1] : [0.9, -0.1], ex: emEx(t < tRevg + 0.3 ? 'z진지' : t < tGrip ? 'z울먹' : 'z결심'), pose });
  if (held) { const hw = gfHand(ZX, ZY, S, [340, 230]); zs += `<g clip-path="url(#bkGround)">${bkSlab(hw[0], hw[1], 15, S, {})}</g>`; }
  g = walk > 0.001 ? g.slice(0, gBg) + zs + g.slice(gBg) : g + zs;
  // 따뜻한 빛
  let ui = `<rect width="1920" height="1080" fill="#FF9A3A" opacity="${f1(0.08 + 0.03 * Math.sin(t * 5))}"/>`;
  if (t >= tRevg - 0.1 && t < L6.t0 + 0.4) { ui += `<g transform="translate(640 300)">${gfChipAt(t, tRevg, 0, 0, '복수심', { size: 40, bg: '#C8C8D2' })}</g>`; if (t >= tRevg + 0.3) ui += `<g transform="translate(815 300)">${gfStamp(t, tRevg + 0.35, '✗', { size: 70, rot: -8 })}</g>`; }
  if (t >= tMark - 0.1 && t < L8.t0) ui += gfChipAt(t, tNo, 640, 300, '낙인 · 부정하지 않음', { size: 34, bg: '#F2E2C8' });
  const camX = lerp(980, 1100, emE(t, tWalk - 0.5, L8.t1)), zm = lerp(1.0, 1.04, emE(t, s0, L8.t1)), sx = 960 + (ZX - camX) * 0.88 * zm - 290;
  [['낙인', tCarry - 0.1], ['잃어버린 팔', tArm], ['지워지지 않는 상처', tScar]].forEach(([s, tt], i) => { if (t >= tt) ui += gfChipAt(t, tt, sx, 352 + i * 64, s, { size: 30, bg: '#E8E6DE' }); });
  if (t >= tCarry) ui += gfChipAt(t, tCarry, sx, 286, '전부 짊어지고', { size: 32, bg: '#F2E2B0' });
  const k = emE(t, s0, L8.t1);
  return { g, over: ui + bkHudAll(t), cam: [lerp(980, 1100, emE(t, tWalk - 0.5, L8.t1)), lerp(540, 520, k), lerp(1.0, 1.04, k)] }; };

/* ---------- f9~f10: 니체 · 운명애 스킬 카드 · 고통의 벽을 뚫는다 ---------- */
EM.bkamor = (t, lt, a) => { const s0 = emS0('bkamor'), L9 = emL1('f9'), L10 = emL1('f10');
  const tNie = bkA('f9', ['니체는', '니체'], 0.25), tAmor = bkA('f9', ['운명애', '아모르'], 0.7), tRat = bkA('f10', ['합리화하는', '합리화'], 0.2), tPain = bkA('f10', ['고통마저', '고통'], 0.55), tMat = bkA('f10', ['재료로', '재료'], 0.7), tBreak = bkA('f10', ['뚫고'], 0.85);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#14100C"/><rect x="-400" y="-300" width="2720" height="1680" fill="url(#bkHatch)"/><rect x="-400" y="880" width="2720" height="520" fill="#1A120C"/><path d="M-400 880 H2320" stroke="#6A4A30" stroke-width="5"/>`, ui = '';
  if (t < L10.t0 - 0.1) { g += bkPhilCard(600, 520, gfIn(t, Math.min(tNie - 0.2, emL1('f9').t0 + 0.3)), t, 'nie');
    const sk = gfIn(t, tAmor - 0.3); if (sk > 0.01) ui += `<g transform="translate(1320 470) scale(${f1(sk * gfBeat(t, tAmor + 0.3, 0.12, 3, 6) * 100) / 100})"><rect x="-260" y="-300" width="520" height="600" rx="18" fill="#1A1408" stroke="#F2C14E" stroke-width="8"/><rect x="-236" y="-276" width="472" height="552" rx="12" fill="none" stroke="#8A6A2A" stroke-width="3"/>${bkT(0, -210, '스킬', 34, '#C9A85A', { serif: 1, w: 800, ls: 8 })}<g transform="translate(0 -60)">${bkMark(0, 0, 2.2, t, 0.3).replace(/#E0283A/g, '#F2C14E')}</g>${bkT(0, 110, '운명애', 80, '#FFE8A8', { serif: 1, w: 900 })}${bkT(0, 180, 'AMOR FATI', 38, '#C9A85A', { serif: 1, w: 700, ls: 10 })}</g>`; }
  else { const ZX = lerp(420, 1500, emE(t, tMat, tBreak + 0.4)), ZY = 880, S = 0.9, br = emE(t, tBreak - 0.05, tBreak + 0.5), WX = 1060;
    // 고통의 벽(블록) → 뚫린다. 흩어진 블록은 앞으로 깔려 길이 된다
    for (const i of [0, 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 4]) { const r = Math.floor(i / 3), c = i % 3, bx = WX - 90 + c * 90, by = 880 - 50 - r * 100, fly = br * (1 + (i % 4) * 0.3);
      const x = bx + (c - 1) * 160 * fly + 200 * br, y = Math.min(866, by - 120 * Math.sin(Math.PI * Math.min(1, fly)) + 420 * br * br), rot = 90 * fly * (c - 1);
      if (t >= tPain - 0.3) g += `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)})" opacity="${f1(clamp(gfIn(t, tPain - 0.3 + i * 0.03), 0, 1))}"><rect x="-44" y="-48" width="88" height="96" fill="#4A3A30" ${BKK(5, '#B89A7A')}/>${i === 4 ? bkT(0, 12, '고통', 30, '#FFE0C0', { w: 800 }) : ''}</g>`; }
    const hand = t < tBreak - 0.3 ? [340, 230] : [390, lerp(230, 300, br)], hw = gfHand(ZX, ZY, S, hand);
    g += shadow(ZX, ZY + 2, 70, 0.45) + bkZ({ t, seed: 3, x: ZX, y: ZY, s: S, glow: 0.6, cuts: 1, look: [0.9, 0], ex: emEx(t < tBreak - 0.3 ? 'z결심' : 'z버럭'), pose: t >= tMat && t < tBreak + 0.4 ? moWalk(t, { x0: 420, x1: 1500, t0: tMat, t1: tBreak + 0.4, s: S, hR: hand }).pose : A2.pose({ hR: hand, reach: { R: 1.6 } }) }) + `<g clip-path="url(#bkGround)">${bkSlab(hw[0], hw[1], t < tBreak - 0.3 ? 15 : lerp(15, 95, emE(t, tBreak - 0.3, tBreak)), S, {})}</g>`;
    if (t >= tBreak) g += gfStarBurst(t, tBreak, WX, 700, { n: 12, d: 0.6, cols: ['#FFE0C0', '#B89A7A'] });
    if (t >= tRat - 0.1 && t < tPain) { ui += `<g transform="translate(960 260)">${gfChipAt(t, tRat, 0, 0, '비극을 좋다고 합리화', { size: 36, bg: '#E8E6DE' })}${t >= tRat + 0.4 ? `<g transform="translate(270 0)">${gfStamp(t, tRat + 0.45, '✗', { size: 64, rot: -8 })}</g>` : ''}</g>`; }
    if (t >= tMat) ui += gfChipAt(t, tMat, 960, 260, '고통 = 삶의 재료', { size: 38, bg: '#F2E2B0' }); }
  if (t >= tAmor && t < L10.t0) ui += `<rect width="1920" height="1080" fill="#FFB347" opacity="${f1(0.06 * (1 + Math.sin(t * 4)))}"/>`;
  const k = emE(t, s0, L10.t1);
  return { g, over: ui + bkHudAll(t), cam: [960, lerp(540, 520, k), lerp(1.0, 1.04, k)] }; };

/* ---------- f11~f14: 인과율의 강 · 뛰어오르는 물고기 · 파문 · 시나리오의 균열 ---------- */
const bkFish = (x, y, s, rot, col = '#8C8C98', glow = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${s})">${glow ? `<circle r="90" fill="url(#bkWhiteG)" opacity="${f1(glow)}"/>` : ''}<path d="M-50 0 Q-10 -34 40 0 Q-10 34 -50 0 Z M-50 0 L-80 -24 L-74 0 L-80 24 Z" fill="${col}" ${BKK(4)}/><circle cx="22" cy="-6" r="5" fill="#141414"/></g>`;
EM.bkfish = (t, lt, a) => { const s0 = emS0('bkfish'), L11 = emL1('f11'), L12 = emL1('f12'), L13 = emL1('f13'), L14 = emL1('f14');
  const tRiver = bkA('f11', ['강물'], 0.3), tTrap = bkA('f11', ['갇힌'], 0.45), tCant = bkA('f12', ['바꿀'], 0.3), tLeap = bkA('f12', ['뛰어오르는', '뛰어'], 0.55), tMoment = bkA('f12', ['찰나만큼은', '찰나'], 0.68), tRip = bkA('f12', ['파문을', '파문'], 0.85);
  const tNever = bkA('f13', ['순응하지', '순응', '수능'], 0.5), tCrack = bkA('f14', ['균열을', '균열'], 0.6), tHope = bkA('f14', ['가능성입니다', '가능성'], 0.9);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#0C0E14"/><rect x="-400" y="-300" width="2720" height="1680" fill="url(#bkHatch)"/>` + dzStars(t, 50, 13, -100, 420);
  const WY = 560; g += `<rect x="-400" y="${WY}" width="2720" height="900" fill="#141A26"/><path d="M-400 ${WY} H2320" stroke="#B8C4D8" stroke-width="5"/>`;
  for (let i = 0; i < 9; i++) { const y = WY + 50 + i * 50, off = (t * (120 + i * 10)) % 300; g += `<path d="M${f1(-400 + off)} ${y} ${Array.from({ length: 10 }, (_, j) => `h120 m180 0`).join(' ')}" stroke="#3A4A66" stroke-width="5" stroke-linecap="round"/>`; }
  // 흐름을 따라가는 물고기들
  for (let i = 0; i < 9; i++) { const x = ((t * 140 + i * 260) % 2400) - 300, y = WY + 90 + (i % 4) * 90 + 10 * Math.sin(t * 2 + i); g += bkFish(x, y, 0.8, 0, '#5A6478'); }
  // 뛰어오르는 한 마리(f12 '뛰어오르는' · f13에 다시 두 번)
  const leaps = [tLeap - 0.2, L13.t0 + 1.0, L13.t0 + 2.6], FXc = 960; let ripple = '';
  leaps.forEach((t0, i) => { const u = (t - t0) / 1.3; if (u < 0 || u > 1) return; const x = FXc - 260 + 520 * u + i * 60, y = WY - 360 * Math.sin(Math.PI * u), rot = -60 + 120 * u; g += bkFish(x, y, 1.3, rot, '#F4F4EE', 0.8); });
  leaps.forEach((t0, i) => { for (const [tx, k] of [[t0 + 0.05, 0], [t0 + 1.3, 1]]) { if (t < tx) continue; const v = (t - tx) / 2.4; if (v > 1) continue; for (let r = 0; r < 3; r++) { const vv = v - r * 0.15; if (vv <= 0) continue; ripple += `<ellipse cx="${f1(FXc - 260 + 520 * k + i * 60)}" cy="${WY + 6}" rx="${f1(30 + 420 * vv)}" ry="${f1(8 + 60 * vv)}" fill="none" stroke="#E8F0FF" stroke-width="5" opacity="${f1(0.8 * (1 - vv))}"/>`; } } });
  g += ripple;
  let ui = '';
  if (t >= tRiver - 0.1) ui += gfChipAt(t, tRiver, 360, WY + 60, '인과율의 강', { size: 36, bg: '#D8E0EE' });
  if (t >= L11.t0 + 0.2 && t < L12.t0 + 0.4) ui += gfChipAt(t, L11.t0 + 0.2, 1560, 200, '해골 기사', { size: 32, bg: '#D8D8DE' });
  if (t >= tLeap - 0.1) ui += bkSys(1420, 250, 620, gfIn(t, tLeap) * gfOut(t, L13.t1), [['경고: 인과율 궤도 이탈 감지', '#FF8A90']].concat(t >= tRip ? [['파문 발생: 운명 수정 가능성 +0.01%', '#F2C14E']] : []), { title: 'SYSTEM', st: '#8A1A22' });
  if (t >= tNever) ui += gfChipAt(t, tNever, 760, 300, '순응 0회 · 가츠', { size: 34, bg: '#E8E6DE' });
  // f14: 시나리오 두루마리(2막) 위로 금이 간다
  if (t >= L14.t0 - 0.2) { const sk = gfIn(t, L14.t0 - 0.2), cr = emE(t, tCrack - 0.05, tCrack + 0.4); ui += `<g transform="translate(1420 300) scale(${f1(sk * 100) / 100})"><rect x="-170" y="-40" width="340" height="340" fill="#E8E2D0" ${BKK(5)}/>${[0, 1, 2, 3].map(i => `<path d="M-130 ${30 + i * 64} H${90 - 30 * (i % 2)}" stroke="#5A5A66" stroke-width="8" stroke-linecap="round"/>`).join('')}<rect x="-190" y="-60" width="380" height="40" rx="18" fill="#8A6A3A" ${BKK(5)}/>${bkT(0, -90, '시나리오', 40, '#E8E2D0', { serif: 1, w: 800 })}` +
    `<path d="M-60 -40 L-20 40 L-50 110 L10 190 L-20 300" stroke="${BK_RED}" stroke-width="10" fill="none" stroke-dasharray="500" stroke-dashoffset="${f1(500 * (1 - cr))}"/></g>`;
    if (t >= tHope) ui += gfChipAt(t, tHope, 1420, 690, '인간의 가능성', { size: 36, bg: '#F2E2B0' }); }
  const k = emE(t, s0, L14.t1);
  return { g, over: ui + bkHudAll(t), cam: [960, lerp(540, 520, k), lerp(1.0, 1.04, k)] }; };

/* ---------- e1~e5: 새벽 네 시의 방 · 굴러오는 일상 · 값싼 위로 · 세 장의 카드 ---------- */
function bkRoom(t, dawn = 0) { const sky = dawn > 0.01 ? `<rect x="1240" y="160" width="420" height="320" fill="#F2A96A" opacity="${f1(dawn)}"/>` : '';
  return `<rect x="-400" y="-300" width="2720" height="1680" fill="#1A1E2A"/><rect x="-400" y="-300" width="2720" height="1680" fill="url(#bkHatch)"/><rect x="-400" y="880" width="2720" height="520" fill="#22262E"/><path d="M-400 880 H2320" stroke="#6A7088" stroke-width="5"/>` +
    `<rect x="1240" y="160" width="420" height="320" fill="#26344E" ${BKK(6, '#8A90A8')}/>${sky}<path d="M1450 160 V480 M1240 320 H1660" stroke="#8A90A8" stroke-width="6"/>` +
    `<rect x="-60" y="700" width="560" height="180" rx="16" fill="#3A4256" ${BKK(6, '#8A90A8')}/><rect x="-40" y="660" width="200" height="60" rx="20" fill="#E8E2D0" ${BKK(5)}/>`; }
EM.bkdawn = (t, lt, a) => { const s0 = emS0('bkdawn'), L1 = emL1('e1'), L2 = emL1('e2'), L3 = emL1('e3'), L4 = emL1('e4'), L5 = emL1('e5');
  const tLess = bkA('e1', ['덜'], 0.3), tMore = bkA('e1', ['집요하게', '집요'], 0.7), tBad = bkA('e2', ['불운', '불은'], 0.3), tRock = bkA('e2', ['바위'], 0.75), tCheap = bkA('e3', ['값싼'], 0.6), tNone = bkA('e3', ['아무도'], 0.85);
  const tYears = bkA('e4', ['30년', '삼십', '30'], 0.2), tLife = bkA('e4', ['인생작'], 0.45), tFalse = bkA('e4', ['거짓된', '거짓'], 0.8), tW = bkA('e5', ['세상은', '세상'], 0.1), tN = bkA('e5', ['밤은', '밤'], 0.45), tS = bkA('e5', ['상처는', '상처'], 0.7);
  let g = bkRoom(t), ui = '';
  g += `<g transform="translate(300 430)"><rect x="-70" y="-50" width="140" height="100" rx="20" fill="#E8E2D0" ${BKK(5)}/>${bkT(0, 16, '04:30', 36, '#C9283A', { w: 900 })}</g>`;
  const ZX = 620, ZY = 880, S = 0.9;
  g += shadow(ZX, ZY + 2, 70, 0.45) + bkZ({ t, seed: 3, x: ZX, y: ZY, s: S, glow: 0.25, look: t < L3.t0 ? [0.8, 0.2] : [0.7, -0.1], ex: emEx(t < L3.t0 ? 'z졸음' : t < tNone ? 'z무표정' : 'z진지'), pose: A2.pose({}), vest: '#5A6478' });
  if (t < L5.t0 - 0.1) { if (t >= tLess) ui += gfChipAt(t, tLess, 870, 330, '덜 극적', { size: 32, bg: '#D8E0EE' }); if (t >= tMore) ui += gfChipAt(t, tMore, 870, 395, '더 집요하게', { size: 32, bg: '#F2C8CC' }); }
  // e2: 일상의 바위들이 굴러온다(오른쪽 → 제로 앞에서 멈춤)
  if (t >= tBad - 0.4 && t < L3.t0 - 0.1) [['불운', tBad - 0.4], ['월요일', tRock - 0.5], ['야근', tRock - 0.1]].forEach(([s, tt], i) => { if (t < tt) return; const u = emE(t, tt, tt + 1.0), x = lerp(2100, 900 + i * 150, u), y = 880 - 70; g += bkBoulder(x, y, 70, -u * 540) + `<g transform="translate(${f1(x)} ${f1(y - 120)})">${bkT(0, 0, s, 30, '#E8E2D0', { w: 800 })}</g>`; });
  // e3: 휴대폰 속 값싼 위로
  const pk = gfIn(t, L3.t0 - 0.1) * gfOut(t, L4.t0 + 0.1);
  if (pk > 0.01) { ui += `<g transform="translate(1260 470) scale(${f1(pk * 100) / 100})"><rect x="-200" y="-300" width="400" height="600" rx="40" fill="#0E1018" ${BKK(7, '#8A90A8')}/><rect x="-170" y="-150" width="340" height="170" rx="24" fill="#E8E2D0"/>${bkT(0, -90, '버티다 보면', 34, '#141414', { w: 800 })}${bkT(0, -40, '언젠가 다 잘 될 거야', 30, '#141414', { w: 700 })}</g>`;
    if (t >= tCheap) ui += `<g transform="translate(1260 705) rotate(-6)">${gfChipAt(t, tCheap, 0, 0, '값싼 위로 ₩0', { size: 34, bg: '#F2E2B0' })}</g>`; if (t >= tNone) ui += `<g transform="translate(1260 585)">${gfStamp(t, tNone + 0.05, '아무도 안 믿음', { size: 44, rot: -8 })}</g>`; }
  // e4: 책 더미 · 30년 · 거짓 희망을 팔지 않는다
  const bk = gfIn(t, tYears - 0.3) * gfOut(t, L5.t0 + 0.1);
  if (bk > 0.01) { let bks = ''; for (let i = 0; i < 9; i++) bks += `<rect x="${-200 + i * 46}" y="${-180 + (i % 3) * 6}" width="40" height="${180 - (i % 3) * 6}" fill="${['#3A3A44', '#4A4A55', '#2E2E36'][i % 3]}" ${BKK(4, '#B8B8C4')}/>`;
    ui += `<g transform="translate(1260 620) scale(${f1(bk * 100) / 100})">${bks}<path d="M-210 0 H220" stroke="#B8B8C4" stroke-width="6"/></g>`; if (t >= tYears) ui += gfChipAt(t, tYears, 1260, 340, '30년 넘게 · 어른들의 인생작', { size: 32, bg: '#E8E6DE' });
    if (t >= tFalse) ui += `<g transform="translate(1100 260)">${gfChipAt(t, tFalse, 0, 0, '거짓 희망 판매', { size: 34, bg: '#D8D8DE' })}${t >= tFalse + 0.3 ? `<g transform="translate(225 0)">${gfStamp(t, tFalse + 0.35, '안 함', { size: 40, rot: -8 })}</g>` : ''}</g>`; }
  // e5: 세 장의 카드
  [['세상', '불공정', tW], ['밤', '길다', tN], ['상처', '잘 안 아묾', tS]].forEach(([a1, b1, tt], i) => { const ck = gfIn(t, tt - 0.1); if (ck < 0.01) return; ui += `<g transform="translate(${1000 + i * 290} 470) scale(${f1(ck * 100) / 100}) rotate(${(i - 1) * 3})"><rect x="-125" y="-170" width="250" height="340" rx="16" fill="#E8E2D0" ${BKK(6)}/>${bkT(0, -60, a1, 40, '#5A5A66', { serif: 1, w: 800 })}${bkT(0, 40, b1, 44, '#141414', { serif: 1, w: 900 })}</g>`; });
  const k = emE(t, s0, L5.t1);
  return { g, over: ui + bkHudAll(t), cam: [lerp(960, 980, k), lerp(540, 525, k), lerp(1.0, 1.04, k)] }; };

// 등에 멘 긴 가방(쇳덩이를 닮은 모양): 'bag' = 몸 뒤에 먼저, 'strap' = 몸 앞을 가로지르는 끈
const bkBackBag = (x, y, s, part) => part === 'bag' ? `<g transform="translate(${f1(x - 70 * s)} ${f1(y - 300 * s)}) rotate(-28) scale(${s})"><rect x="-44" y="-250" width="88" height="330" rx="20" fill="#2A2A30" ${BKK(6, '#B8B8C4')}/><path d="M0 -230 V60" stroke="#4A4A55" stroke-width="6"/></g>` : `<path d="M${f1(x - 55 * s)} ${f1(y - 290 * s)} L${f1(x + 50 * s)} ${f1(y - 160 * s)}" stroke="#3A3A44" stroke-width="${f1(14 * s)}" stroke-linecap="round"/>`;
/* ---------- e6~e7: 거울 · 가방을 어깨에 · 문을 열면 새벽 · 지친 친구에게 손 ---------- */
EM.bkmorning = (t, lt, a) => { const s0 = emS0('bkmorning'), L6 = emL1('e6'), L7 = emL1('e7');
  const tMark = bkA('e6', ['낙인에서', '낙인'], 0.25), tBlood = bkA('e6', ['피가'], 0.35), tBag = bkA('e6', ['쇳덩이를', '쇳덩', '쇄덩', '쇠덩'], 0.62), tOut = bkA('e6', ['걸어'], 0.88);
  const tHold = bkA('e7', ['버티는', '버티'], 0.35), tWin = bkA('e7', ['승리라는', '승리'], 0.6), tShow = bkA('e7', ['보여줬기', '보여'], 0.88);
  let g = '', ui = '';
  const outside = t >= tOut + 0.5;
  if (!outside) { const dawn = emE(t, tOut - 0.2, tOut + 0.5); g = bkRoom(t, dawn * 0.6);
    // 거울(왼쪽 벽) · 문(오른쪽)
    const MX = 360, MY = 530; g += `<rect x="${MX - 120}" y="${MY - 200}" width="240" height="400" rx="20" fill="#3A4256" ${BKK(7, '#B8B8C4')}/><rect x="${MX - 100}" y="${MY - 180}" width="200" height="360" rx="12" fill="#5A6478"/>`;
    g += `<g clip-path="url(#bkMirror)">${bkZ({ t, seed: 3, x: MX, y: MY + 290, s: 0.62, glow: 0, look: [-0.6, 0], ex: emEx('z진지'), pose: A2.pose({}), vest: '#5A6478' })}${t >= tMark && t < tBlood + 1.0 ? bkMark(MX + 4, MY + 290 - 268 * 0.62, 0.7, t, 1 - emE(t, tBlood + 0.4, tBlood + 1.0)) : ''}</g>`;
    const DX = 1720; g += `<rect x="${DX - 130}" y="440" width="260" height="440" fill="#2E3446" ${BKK(6, '#8A90A8')}/>` + (dawn > 0.01 ? `<rect x="${DX - 130}" y="440" width="${f1(260 * dawn)}" height="440" fill="#FFC27A"/><rect x="${DX - 600}" y="500" width="${f1(600 * dawn)}" height="380" fill="#FFC27A" opacity="${f1(0.25 * dawn)}"/>` : '') + `<circle cx="${DX + 90}" cy="660" r="12" fill="#E8E2D0"/>`;
    // 제로: 거울 앞 → 가방을 들어 어깨에 → 문으로
    const walk = emE(t, tBag + 0.4, tOut + 0.4), ZX = lerp(620, 1580, walk), ZY = 880, S = 0.9, bagOn = t >= tBag;
    const bagHand = bagOn ? [300, 280] : [282, 330];
    if (!bagOn) g += `<g transform="translate(900 870)"><rect x="-150" y="-60" width="300" height="60" rx="14" fill="#2A2A30" ${BKK(5, '#B8B8C4')}/><path d="M-100 -60 Q0 -130 100 -60" stroke="#B8B8C4" stroke-width="7" fill="none"/></g>` + gfChipAt(t, L6.t0 + 0.3, 900, 760, '가방', { size: 28, bg: '#E8E6DE' });
    if (bagOn) g += bkBackBag(ZX, ZY, S, 'bag');
    g += shadow(ZX, ZY + 2, 70, 0.45) + bkZ({ t, seed: 3, x: ZX, y: ZY, s: S, glow: t >= tMark && t < tBlood + 1.0 ? 0.9 : 0.2, look: t < tBag ? [-0.8, 0] : [0.9, 0], ex: emEx('z진지'), pose: walk > 0.001 && walk < 0.999 ? moWalk(t, { x0: 620, x1: 1580, t0: tBag + 0.4, t1: tOut + 0.4, s: S, hR: bagHand }).pose : A2.pose({ hR: bagHand, reach: { R: 1.4 } }), vest: '#5A6478' });
    if (bagOn) g += bkBackBag(ZX, ZY, S, 'strap');
    if (t >= tBag + 0.1) ui += gfChipAt(t, tBag + 0.1, ZX, 300, '오늘의 쇳덩이', { size: 32, bg: '#F2E2B0' }); }
  else { // 바깥: 새벽 정류장. 벤치에 지친 친구(목 뒤에 작은 붉은 빛) → 손을 내민다
    g = `<rect x="-400" y="-300" width="2720" height="1680" fill="url(#bkDawnSky)"/><rect x="-400" y="-300" width="2720" height="1680" fill="url(#bkHatch)"/><circle cx="1500" cy="700" r="170" fill="#FFD08A" opacity=".75"/>` +
      [[-200, 260, 300], [120, 200, 220], [1700, 240, 260], [2000, 260, 340]].map(([x, w, h]) => `<rect x="${x}" y="${880 - h}" width="${w}" height="${h}" fill="#3A3446" stroke="#6A5A70" stroke-width="4"/>`).join('') + `<rect x="-400" y="880" width="2720" height="520" fill="#2E2A34"/><path d="M-400 880 H2320" stroke="#B89A8A" stroke-width="5"/>`;
    g += `<rect x="1020" y="790" width="300" height="24" rx="8" fill="#6A5A50" ${BKK(5)}/><path d="M1050 814 V880 M1290 814 V880" stroke="#141414" stroke-width="8"/><rect x="1380" y="520" width="16" height="360" fill="#6A6A74"/><rect x="1340" y="480" width="96" height="70" rx="10" fill="#E8E2D0" ${BKK(4)}/>${bkT(1388, 526, 'BUS', 24, '#141414', { w: 900 })}`;
    const help = emE(t, tWin - 0.2, tWin + 0.6), FX = 1170, FY = 880, walkIn = emE(t, L7.t0 - 0.6, tHold - 0.1), ZX = lerp(400, 900, walkIn), S = 0.9;
    g += `<circle cx="${FX + 6}" cy="${f1(FY - 60 - 268 * 0.85 * (1 - 0.0))}" r="60" fill="url(#bkRedG)" opacity="${f1(0.5 * (1 - help))}"/>`;
    g += shadow(FX, FY + 2, 60, 0.4) + `<g transform="translate(${FX} ${FY}) scale(1 ${f1(lerp(0.82, 1, help))}) translate(${-FX} ${-FY})">${hgFriend({ t, seed: 9, x: FX, y: FY, s: 0.85, turn: -0.3, look: t < tHold ? [-0.2, 0.6] : [-0.8, -0.1], ex: emEx(help > 0.6 ? 'z빵긋' : 'z울먹'), pose: A2.pose({ hL: t >= tWin - 0.3 ? [lerp(118, 40, help), lerp(330, 290, help)] : [150, 380], reach: { L: 1.6 } }) })}</g>`;
    const zHand = t >= tHold ? [lerp(282, 380, emE(t, tHold, tWin - 0.2)), lerp(330, 300, emE(t, tHold, tWin - 0.2))] : [340, 230];
    g += bkBackBag(ZX, FY, S, 'bag') + shadow(ZX, FY + 2, 70, 0.45) + bkZ({ t, seed: 3, x: ZX, y: FY, s: S, glow: 0.5, look: [0.8, 0.1], ex: emEx(t < tHold ? 'z결심' : 'z빵긋'), pose: walkIn > 0.001 && walkIn < 0.999 ? moWalk(t, { x0: 400, x1: 900, t0: L7.t0 - 0.6, t1: tHold - 0.1, s: S, hL: [118, 300] }).pose : A2.pose({ hR: zHand, hL: [118, 300], reach: { R: 1.6 } }), vest: '#5A6478' });
    g += bkBackBag(ZX, FY, S, 'strap');
    if (t >= tWin + 0.4) ui += gfChipAt(t, tWin + 0.4, FX, 470, '동료 +1', { size: 36, bg: '#F2E2B0' }) + gfStarBurst(t, tWin + 0.4, (ZX + FX) / 2 + 40, 620, { n: 8, d: 0.6, cols: ['#FFD08A', '#fff'] }); }
  const k = emE(t, s0, L7.t1);
  return { g, over: ui + bkHudEnd(t, tHold), cam: [960, lerp(540, 525, k), lerp(1.0, 1.04, k)] }; };

/* ---------- e8~e10: 질문 두 개 · 끝 카드(빈칸) ---------- */
EM.bkask2 = (t, lt, a) => { const s0 = emS0('bkask2'), L8 = emL1('e8'), L9 = emL1('e9'), LE = emL1('e10');
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="url(#bkDawnSky)"/><rect x="-400" y="-300" width="2720" height="1680" fill="url(#bkHatch)"/><circle cx="1500" cy="760" r="220" fill="#FFD08A" opacity=".8"/><path d="M-400 820 Q300 760 960 800 Q1600 760 2320 820 V1400 H-400 Z" fill="#2E2A34" stroke="#B89A8A" stroke-width="5"/>`, ui = '';
  // 황야를 걷는 제로(쇳덩이를 세워 든 채, 오른쪽 해 쪽으로)
  const ZX = lerp(300, 1180, emE(t, s0, LE.t1)), ZY = 810, S = 0.62, hw = gfHand(ZX, ZY, S, [340, 230]);
  g += shadow(ZX, ZY + 2, 50, 0.45) + bkZ({ t, seed: 3, x: ZX, y: ZY, s: S, glow: 0.5, cuts: 1, look: [0.9, -0.1], ex: emEx('z결심'), pose: moWalk(t, { x0: 300, x1: 1180, t0: s0, t1: LE.t1, s: S, hR: [340, 230] }).pose }) + `<g clip-path="url(#bkGround)">${bkSlab(hw[0], hw[1], 15, S, {})}</g>`;
  const q1 = gfIn(t, L8.t0 - 0.1) * gfOut(t, L9.t0 - 0.05), q2 = gfIn(t, L9.t0 + 0.1) * gfOut(t, LE.t0 + 0.1), e = gfIn(t, LE.t0 + 0.1);
  const card = (k, l1, l2) => k <= 0.01 ? '' : `<g opacity="${f1(clamp(k, 0, 1))}"><rect x="0" y="230" width="1920" height="260" fill="#000" opacity=".55"/><path d="M200 240 H1720 M200 480 H1720" stroke="#E8E2D0" stroke-opacity=".45" stroke-width="2"/>${bkT(960, 340, l1, 52, '#E8E2D0', { serif: 1, w: 700 })}${bkT(960, 430, l2, 64, '#FFF1D6', { serif: 1, w: 900 })}</g>`;
  ui += card(q1, '당신의 목 뒤에 찍혀 있는', "현실의 '낙인'은 무엇인가요?") + card(q2, '그럼에도 오늘 다시', '검을 집어 들게 만드는 이유는?');
  if (e > 0.01) ui += `<g opacity="${f1(clamp(e, 0, 1))}"><rect x="0" y="200" width="1920" height="330" fill="#000" opacity=".55"/>${bkT(960, 300, '오늘 다시 검을 집어 드는 나의 이유', 52, '#FFF1D6', { serif: 1, w: 800 })}<path d="M560 420 H1360" stroke="#FFC46A" stroke-width="4" stroke-dasharray="18 14"/>${bkT(960, 490, '댓글로 들려주세요', 34, '#C9B8A8', { w: 700 })}</g>`;
  return { g, over: ui + bkHudEnd(t, bkA('e7', ['버티는', '버티'], 0.35)), cam: [960, 540, 1 + 0.02 * (t - s0) / 10] }; };
