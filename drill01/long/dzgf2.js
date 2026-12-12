/* 드릴 편 — 훅 뒷부분(대본 10~14줄): 뚝 끊기고 소파의 제로(현실) → 니체의 책을 펼친다 → 카드 두 장(무식한 근성 = 초인 사상) → 붓글씨 제목.
   지킬 것: TV 화면은 보이지 않는다(뒷면과 새어 나오는 빛만). 책 표지는 기기 화면이 아니므로 보여도 된다. 든 물건은 손에 붙는다. */
function dzRoom(t) {
  let g = `<rect x="-400" y="-300" width="2720" height="1100" fill="url(#dzWall)"/><rect x="-400" y="800" width="2720" height="600" fill="#A97C50"/><rect x="-400" y="786" width="2720" height="16" fill="#7A5A3A"/>`;
  g += `<rect x="1300" y="170" width="300" height="270" rx="10" fill="#1A2450" ${DZK(8)}/><circle cx="1520" cy="240" r="30" fill="#FFF3C4"/><path d="M1450 170 V440 M1300 305 H1600" stroke="#141414" stroke-width="6"/>` + [0, 1, 2, 3, 4].map(i => `<circle cx="${f1(1330 + stR(i, 71) * 240)}" cy="${f1(190 + stR(i, 72) * 220)}" r="2.5" fill="#fff" opacity=".7"/>`).join('');
  g += `<circle cx="1730" cy="360" r="250" fill="url(#dzGold)" opacity=".45"/><path d="M1730 380 V800" stroke="#141414" stroke-width="8"/><ellipse cx="1730" cy="802" rx="60" ry="12" fill="#3A3A44" ${DZK(5)}/><path d="M1680 300 H1780 L1806 384 H1654 Z" fill="#FFE2A0" ${DZK(6)}/>`;
  g += `<rect x="430" y="420" width="820" height="300" rx="56" fill="#3F8F8A" ${DZK(7)}/><rect x="410" y="650" width="860" height="150" rx="36" fill="#4BA39D" ${DZK(7)}/><path d="M840 656 V792" stroke="#141414" stroke-width="5" opacity=".4"/><rect x="366" y="560" width="104" height="244" rx="42" fill="#3F8F8A" ${DZK(7)}/><rect x="1210" y="560" width="104" height="244" rx="42" fill="#3F8F8A" ${DZK(7)}/>`;
  return g; }
const dzTable = () => `<rect x="500" y="770" width="640" height="38" rx="10" fill="#C99A64" ${DZK(6)}/><rect x="524" y="808" width="592" height="40" fill="#A97C50" ${DZK(6)}/><rect x="534" y="848" width="30" height="62" fill="#8A623C" ${DZK(5)}/><rect x="1076" y="848" width="30" height="62" fill="#8A623C" ${DZK(5)}/>` +
  `<path d="M1040 722 H1088 V770 H1040 Z" fill="#fff" ${DZK(5)}/><path d="M1088 734 q22 4 0 26" fill="none" ${DZK(5)}/>`;
// TV 뒷면(앞쪽 왼쪽 아래)과 화면에서 새어 나오는 빛. 화면 자체는 보이지 않는다
function dzTvBack(col, k) { return (k > 0.01 ? `<ellipse cx="470" cy="700" rx="640" ry="400" fill="${col}" opacity="${f1(k)}" filter="url(#dzBlur)"/>` : '') +
  `<rect x="-90" y="600" width="380" height="340" rx="24" fill="#15171F" ${DZK(7)}/><path d="M-30 660 H230 M-30 700 H230 M-30 740 H230" stroke="#2C303C" stroke-width="8" stroke-linecap="round"/><rect x="60" y="940" width="80" height="90" fill="#15171F" ${DZK(6)}/>` +
  (k > 0.01 ? `<path d="M290 624 V916" stroke="${col}" stroke-width="10" stroke-linecap="round" opacity="${f1(Math.min(1, k * 4))}"/>` : ''); }
const dzBag = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-52 0 L-46 -128 Q-24 -138 0 -130 Q24 -138 46 -128 L52 0 Z" fill="#F2B72E" ${DZK(6)}/><path d="M-46 -128 L-40 -150 L-22 -138 L-4 -152 L14 -138 L34 -150 L46 -128" fill="#F2B72E" ${DZK(5)}/><ellipse cx="0" cy="-62" rx="30" ry="20" fill="#F6D27A" ${DZK(4)} transform="rotate(-14 0 -62)"/><path d="M-18 -66 q18 -10 36 4" fill="none" stroke="#B9862E" stroke-width="3"/></g>`;
const DZ_CHIP = `<ellipse cx="4" cy="-20" rx="20" ry="13" fill="#F6D27A" stroke="#141414" stroke-width="4" transform="rotate(-20 4 -20)"/>`;
// 우리 장난감 로봇(태엽 감는 네모 깡통 로봇). 어느 작품의 로봇도 아니다
const dzToyRobot = (s = 1, t = 0) => `<g transform="scale(${s})"><path d="M0 -112 V-92" ${DZK(5)}/><circle cx="0" cy="-118" r="9" fill="#FF5A4A" ${DZK(4)}/><rect x="-46" y="-92" width="92" height="66" rx="10" fill="#C9D2E0" ${DZK(6)}/><circle cx="-18" cy="-60" r="11" fill="#fff" ${DZK(4)}/><circle cx="18" cy="-60" r="11" fill="#fff" ${DZK(4)}/><circle cx="-18" cy="-60" r="4" fill="#141414"/><circle cx="18" cy="-60" r="4" fill="#141414"/><path d="M-14 -38 H14" ${DZK(4)}/>` +
  `<rect x="-56" y="-22" width="112" height="84" rx="10" fill="#7FB4E8" ${DZK(6)}/><rect x="-26" y="-4" width="52" height="30" rx="5" fill="#FFE14A" ${DZK(4)}/><path d="M-56 0 H-84 V${f1(30 + 8 * Math.sin(t * 6))} M56 0 H84 V${f1(30 - 8 * Math.sin(t * 6))}" fill="none" ${DZK(7)}/><path d="M-26 62 V96 M26 62 V96" ${DZK(9)}/>` +
  `<g transform="translate(62 40) rotate(${f1(t * 200)})"><path d="M0 0 H22" ${DZK(5)}/><ellipse cx="30" cy="0" rx="8" ry="14" fill="#F2B72E" ${DZK(4)}/></g></g>`;
const dzSpiral = (r, turns = 2.2) => { let d = ''; for (let i = 0; i <= 40; i++) { const k = i / 40, a2 = k * turns * 6.283, rr = r * k; d += `${i ? 'L' : 'M'}${f1(Math.cos(a2) * rr)} ${f1(Math.sin(a2) * rr)}`; } return d; };

/* h7~h10: 소파의 제로. 과자를 먹으며 심드렁 → 책을 펼치자 빛 → 등골이 서늘 */
EM.dzsofa = (t, lt, a) => { const s0 = emS0('dzsofa'), L8 = emL1('h8'), L9 = emL1('h9'), L10 = emL1('h10'), zx = 760, zy = 774, zs = 0.95, DY = 60, HW = h => [zx + (h[0] - 200) * zs, zy + (h[1] + DY - 560) * zs];
  const tSmirk = emAt('h7', '피식', 0.55), tSpirit = dzAt('h8', ['기합', '기암', '기한', '만으로'], 0.32), tPhys = emAt('h8', '물리', 0.5), tChew = emAt('h8', '씹어', 0.64) + 0.15, tDumb = emAt('h8', '무식', 0.85);
  const tHype = emAt('h9', '뽕', 0.4), tRobot = emAt('h9', '로봇', 0.6), tOnly = emAt('h9', '생각', 0.84);
  const tBut = L10.t0, tNie = emAt('h10', '니체', 0.32), tBook = emAt('h10', '책을', 0.37), tOpen = emAt('h10', '펼쳐', 0.4) + 0.42, tBinge = emAt('h10', '정주행', 0.64), tChill = dzAt('h10', ['등골', '등꼬', '등'], 0.75);
  const tvOn = 1 - emE(t, tBut - 0.05, tBut + 0.12), hype = dzBump(t, tHype - 0.1, tHype + 0.1, tRobot + 0.3, tRobot + 0.8), pal = ['#FF8A2A', '#FF3B30', '#FFE14A', '#FF5AA8', '#6FE3FF'], col = pal[Math.floor(t * (6 + 8 * hype)) % (hype > 0.3 ? 5 : 3)];
  let g = dzRoom(t);
  // 소파 위 물건: 왼쪽에 책(누워 있음), 오른쪽에 과자 봉지
  const lift = emE(t, tBook - 0.05, tBook + 0.4), reachB = dzBump(t, tNie - 0.1, tBook - 0.08, tBook - 0.02, tBook + 0.1), open = emE(t, tOpen - 0.12, tOpen + 0.22);
  if (t < tBook - 0.03) g += `<rect x="552" y="662" width="150" height="38" rx="6" fill="#7A2E3A" ${DZK(5)}/><rect x="560" y="668" width="134" height="9" fill="#F4ECD8"/>` + roChip(540, 606, '니체의 책', gfIn(t, tNie), { fs: 38 }) + (t > tNie + 0.1 ? `<path d="M586 634 L610 656 L560 636 Z" fill="#FFF8EA" ${DZK(5)}/>` : '');      // 책이 무엇인지 꼬리표로(뜻 없는 고리 대신)
  g += dzBag(935, 700);
  // 제로: 과자를 집어 먹는 손(쉬는 자리 → 입 → 봉지 → 쉬는 자리)
  const REST = [262, 372], MOUTH = [224, 246], BAG = [372, 300], bites = [s0 + 0.8, tChew];
  let hR = REST, chip = true; for (const b of bites) if (t > b - 0.4 && t < b + 1.25) { hR = dzKey(t, [[b - 0.4, REST], [b, MOUTH], [b + 0.18, MOUTH], [b + 0.62, BAG], [b + 0.82, BAG], [b + 1.25, REST]]); chip = t < b || t > b + 0.74; }
  const up = emE(t, tBut, tBut + 0.5), hold = lift > 0.01;      // '그런데'에서 허리를 편다
  let hL = [128, 392];
  if (reachB > 0.01 && !hold) hL = [lerp(128, 78, reachB), lerp(392, 400, reachB)];
  if (hold) { hL = [lerp(78, 124 - 54 * open, lift), lerp(400, 424, lift)]; hR = [lerp(REST[0], 276 + 54 * open, lift), lerp(REST[1], 424, lift)]; chip = false; }
  const chill = t > tChill, shv = chill ? 5 * Math.sin(t * 52) * Math.exp(-(t - tChill) * 1.2) : 0, hop = 14 * hype * Math.abs(Math.sin(t * 9));
  const talk = t >= L8.t0 - 0.05 && t <= L8.t1 + 0.1;
  const exN = t < tSmirk ? 'z멍' : t < L8.t0 - 0.1 ? 'z히죽' : t < L9.t0 ? 'z의심' : hype > 0.3 ? 'z반짝' : t < tBut ? 'z기본' : t < tOpen ? 'z의심' : t < tChill ? 'z충격' : 'z소름';
  const look = t < tBut ? (talk ? [-0.3, 0.1] : [-0.75, 0.4]) : t < tBook + 0.4 ? [-0.6, 0.7] : t < tBinge ? [0, 0.8] : t < tChill ? [0.5 * Math.sin(t * 5), 0.6] : [0, 0];
  const pose = A2.pose({ hL, hR, dy: DY, fL: [138, 534], fR: [262, 534], reach: { L: hold ? 1.3 : 1.15, R: hold ? 1.3 : 1.12 } });
  g += emZ({ t, seed: 7, x: zx + shv, y: zy - hop, s: zs, rot: 7 * (1 - up), tilt: 6 * (1 - up), look, ex: talk ? emTalkEx(exN, t) : emEx(exN), pose, handR: hype > 0.3 ? 'fist' : null, holdR: chip && !hold ? DZ_CHIP : null });
  // 든 책(표지가 카메라 쪽) → 펼치면 겉표지 두 쪽이 보이고 안쪽 빛이 얼굴을 비춘다
  if (hold) { const p0 = [627, 681], p1 = [HW([200, 0])[0], HW([200, 424])[1] - 6], bx = lerp(p0[0], p1[0], lift), by = lerp(p0[1], p1[1], lift), w = lerp(130, 230, open), h = lerp(38, 180, lift), glow = open * (0.75 + 0.1 * Math.sin(t * 5));
    if (open > 0.01) { g += `<ellipse cx="${f1(bx)}" cy="${f1(by - 150)}" rx="330" ry="300" fill="url(#dzGold)" opacity="${f1(glow)}"/>`;
      for (let i = 0; i < 7; i++) { const an = -Math.PI / 2 + (i - 3) * 0.24, len = 330 + 50 * Math.sin(t * 4 + i); g += `<path d="M${f1(bx + (i - 3) * 30)} ${f1(by - h / 2)} L${f1(bx + Math.cos(an - 0.05) * len)} ${f1(by - h / 2 + Math.sin(an - 0.05) * len)} L${f1(bx + Math.cos(an + 0.05) * len)} ${f1(by - h / 2 + Math.sin(an + 0.05) * len)} Z" fill="#FFF3C4" opacity="${f1(0.3 * glow)}"/>`; } }
    g += `<rect x="${f1(bx - w / 2)}" y="${f1(by - h / 2)}" width="${f1(w)}" height="${f1(h)}" rx="8" fill="#7A2E3A" ${DZK(6)}/>` + (open > 0.3 ? `<path d="M${f1(bx)} ${f1(by - h / 2)} V${f1(by + h / 2)}" stroke="#141414" stroke-width="10" opacity=".5"/><path d="M${f1(bx - w / 2 + 8)} ${f1(by - h / 2 - 5)} H${f1(bx + w / 2 - 8)}" stroke="#FFF8E0" stroke-width="9" stroke-linecap="round"/>` : '') +
      (lift > 0.85 ? dzT(bx + (w - 130) / 2, by + 16, '니체', 44, '#FFE14A', { serif: 1 }) + `<path d="M${f1(bx + (w - 130) / 2 - 40)} ${f1(by + 36)} h80" stroke="#FFE14A" stroke-width="4"/>` : '');
    if (open > 0.5) for (let i = 0; i < 6; i++) { const ph = ((t - tOpen) * 0.45 + i / 6) % 1; g += `<path d="${dzSpiral(20)}" fill="none" stroke="#FFE14A" stroke-width="5" stroke-linecap="round" opacity="${f1(Math.sin(ph * Math.PI) * 0.9)}" transform="translate(${f1(bx - 200 + stR(i, 61) * 400)} ${f1(by - 100 - 380 * ph)}) rotate(${f1(t * 140 + i * 60)})"/>`; }
    if (open > 0.3) g += `<circle cx="${f1(zx)}" cy="${f1(HW([200, 170])[1])}" r="118" fill="url(#dzGold)" opacity="${f1(0.42 * open)}"/>`; }
  g += dzTable();
  // 등골이 서늘: 양옆으로 푸른 떨림 줄
  if (chill) { const k = Math.min(1, (t - tChill) / 0.2); [-1, 1].forEach(sd => { let d = `M${zx + sd * 150} ${f1(470 + 30 * ((t * 3) % 1))}`; for (let i = 0; i < 5; i++) d += ` l${sd * (i % 2 ? 14 : -14)} 26`; g += `<path d="${d}" fill="none" stroke="#9FD8FF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity="${f1(0.9 * k)}"/>`; }); }
  const [ax, ay] = [zx, HW([200, 170])[1] - 150];
  g += gfEmote(t, tChill + 0.05, ax, ay, 'shock', { hold: 1.5 }) + emWord(t, tSmirk, 950, 400, '피식', { size: 50, hold: 0.9, col: '#fff', rot: -8 });
  // h8: 기합 · 물리 법칙(씹어 먹힌다)
  const out8 = 1 - emE(t, L9.t0 - 0.25, L9.t0), sk = gfIn(t, tSpirit) * out8, pk = gfIn(t, tPhys) * out8;
  if (sk > 0.01) { let d = ''; for (let i = 0; i < 16; i++) { const an = i * Math.PI / 8, r = i % 2 ? 78 : 104; d += `${i ? 'L' : 'M'}${f1(Math.cos(an) * r)} ${f1(Math.sin(an) * r)}`; }
    g += `<g transform="translate(470 250) scale(${f1(sk * (1 + 0.05 * Math.sin(t * 14)) * 100) / 100})"><path d="${d}Z" fill="#FF7A1A" ${DZK(6)}/>${dzT(0, 20, '기합', 56, '#fff', { st: '#141414', sw: 10 })}</g>`; }
  if (pk > 0.01) { const b1 = t > tChew, b2 = t > tChew + 0.32;
    g += `<mask id="dzBite"><rect x="-120" y="-130" width="240" height="260" fill="#fff"/>${b1 ? '<circle cx="78" cy="-92" r="46" fill="#000"/><circle cx="46" cy="-112" r="22" fill="#000"/>' : ''}${b2 ? '<circle cx="92" cy="6" r="42" fill="#000"/>' : ''}</mask>` +
      `<g transform="translate(1090 255) scale(${f1(pk * gfBeat(t, tChew, 0.1, 4, 8) * 100) / 100}) rotate(6)"><g mask="url(#dzBite)"><rect x="-84" y="-104" width="168" height="208" rx="10" fill="#3B6FD0" ${DZK(6)}/><rect x="-84" y="-104" width="22" height="208" fill="#2A4E9A"/><rect x="-46" y="-70" width="114" height="124" rx="6" fill="#fff"/>${dzT(11, -16, '물리', 44, '#16213F')}${dzT(11, 34, '법칙', 44, '#16213F')}</g></g>`;
    [tChew, tChew + 0.32].forEach((tb, j) => { const u = (t - tb) / 0.6; if (u > 0 && u < 1) for (let i = 0; i < 6; i++) g += `<rect x="${f1(1160 + j * 14 + (stR(i, 81 + j) - 0.5) * 120 * u)}" y="${f1(170 + j * 90 + 260 * u * u + stR(i, 83) * 30)}" width="12" height="9" fill="#3B6FD0" stroke="#141414" stroke-width="2" opacity="${f1(1 - u)}" transform="rotate(${f1(i * 50 + u * 300)} 1160 200)"/>`; }); }
  g += gfEmote(t, tDumb, ax, ay, 'q', { hold: 1.0 }) + gfEmote(t, tHype, ax, ay - hop, 'spark', { hold: 0.8 });
  // h9: 생각 구름 속 장난감 로봇
  const rk = gfIn(t, tRobot - 0.1) * (1 - emE(t, tBut - 0.1, tBut + 0.15));
  if (rk > 0.01) g += `<circle cx="928" cy="410" r="${f1(13 * rk)}" fill="#fff" ${DZK(5)}/><circle cx="982" cy="372" r="${f1(22 * rk)}" fill="#fff" ${DZK(5)}/><g transform="translate(1130 250) scale(${f1(rk * 100) / 100})"><circle r="128" fill="#fff" ${DZK(7)}/><g transform="translate(0 14)">${dzToyRobot(0.92, t)}</g></g>` + roChip(1130, 418, '그냥 로봇 애니', gfIn(t, tOnly) * (rk > 0.9 ? 1 : rk), { fs: 40 });
  g += dzTvBack(col, tvOn * (0.14 + 0.05 * Math.sin(t * 23) + 0.08 * hype));
  if (t > tBut) g += `<rect x="-400" y="-300" width="2720" height="1680" fill="#0A1030" opacity="${f1(0.22 * emE(t, tBut, tBut + 0.4))}"/>`;
  const zk = emE(t, tBut + 0.2, tOpen), s1 = gfShake(t, tOpen, 12, 0.3);
  return { g, cam: [lerp(960, 800, zk) + s1[0], lerp(540, 520, zk) + s1[1], lerp(1, 1.28, zk)] }; };

/* h11: 카드 두 장 — 무식한 근성 = 초인 사상 */
EM.dzcards = (t, lt, a) => { const tDumb = emAt('h11', '무식', 0.06), tLaugh = emAt('h11', '웃어', 0.2), tNie = emAt('h11', '니체', 0.48), tLife = emAt('h11', '평생', 0.56), tPerf = emAt('h11', '완벽', 0.82), tFilm = emAt('h11', '영상화', 0.9);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#0B1026"/><circle cx="960" cy="470" r="1100" fill="url(#dzNavy)"/>`;
  const card = (cx, k, title, cap, icon, glow) => k <= 0.01 ? '' : `<g transform="translate(${cx} 450) scale(${f1(k * 100) / 100})">${glow > 0.01 ? `<rect x="-282" y="-232" width="564" height="464" rx="40" fill="#FFE14A" opacity="${f1(0.5 * glow)}"/>` : ''}<rect x="-260" y="-210" width="520" height="420" rx="28" fill="#FFF6E0" ${DZK(8)}/><g transform="translate(0 -70)">${icon}</g>${dzT(0, 108, title, 62, '#16213F')}${dzT(0, 166, cap, 36, '#5A6480', { w: 700 })}</g>`;
  const eq = gfIn(t, tPerf), glow = dzBump(t, tPerf, tPerf + 0.15, tFilm + 0.6, tFilm + 1.2);
  const drill = `<g transform="translate(-46 26) rotate(-24)">${dzDrill(1.05, t * 2)}</g>`, book = `<rect x="-70" y="-78" width="140" height="150" rx="8" fill="#7A2E3A" ${DZK(6)}/><rect x="-70" y="-78" width="20" height="150" fill="#5A1E28"/>${dzT(8, 12, '니체', 44, '#FFE14A', { serif: 1 })}`;
  g += card(500, gfIn(t, tDumb), '무식한 근성', '그렌라간의 서사', drill, glow) + card(1420, gfIn(t, tNie), '초인 사상', '니체가 평생 쓴 것', book, glow);
  g += emSay(t, tLaugh, 690, 168, 'ㅋㅋㅋ', { hold: Math.max(0.8, tNie - tLaugh - 0.35), size: 54, tail: -40 });      // 웃어넘김: 카드에 붙은 말풍선 하나로(흩어진 글자 대신)
  if (eq > 0.01) g += `<g transform="translate(960 450) scale(${f1(eq * gfBeat(t, tFilm, 0.2, 3, 7) * 100) / 100})">${dzT(0, 62, '=', 190, '#FFE14A', { st: '#141414', sw: 16 })}</g>` + gfRing(t, tPerf, 960, 450, 60, 340, '#FFE14A', 14, 0.5);
  if (t >= tFilm) g += `<g transform="translate(960 770) rotate(-4) scale(${f1((1 + 1.3 * (1 - clamp((t - tFilm) / 0.14, 0, 1))) * 100) / 100})"><rect x="-190" y="-70" width="380" height="132" rx="16" fill="#0B1026" stroke="#FF5A4A" stroke-width="10"/>${dzT(0, 30, '영상화', 84, '#FF5A4A')}</g>`;
  const sh = gfShake(t, tFilm, 12, 0.3); return { g, cam: [960 + sh[0], 540 + sh[1], 1 + 0.03 * emE(t, emS0('dzcards'), emL1('h11').t1)] }; };

/* h12: 붓글씨 제목(말 없음). 채널 이름은 이 카드에만 */
EM.dztitle = (t, lt, a) => { const s0 = emS0('dztitle'), t1 = s0 + 0.35, t2 = s0 + 1.0, t3 = s0 + 1.7;
  const ink = (tk, inner) => t < tk ? '' : `<g transform="translate(960 0) scale(${f1((1 + 0.35 * (1 - clamp((t - tk) / 0.12, 0, 1))) * 100) / 100}) translate(-960 0)" opacity="${f1(clamp((t - tk) / 0.08, 0, 1))}">${inner}</g>`;
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#0A0A0C"/>` + ink(t1, dzBrush(960, 400, "확률 0%를 뚫어버리는 '근성'은", 104, '#F4ECD8')) + ink(t2, dzBrush(960, 600, '정말 무식한 걸까?', 150, '#F4ECD8'));
  if (t >= t3) g += `<g transform="translate(1500 790) rotate(-4) scale(${f1((1 + 1.2 * (1 - clamp((t - t3) / 0.12, 0, 1))) * 100) / 100})"><rect x="-150" y="-46" width="300" height="88" rx="10" fill="#C8201B"/>${dzT(0, 16, '제로의 세계', 44, '#FFF6E0', { ls: 4 })}</g>`;
  const sh = [gfShake(t, t1, 10, 0.25), gfShake(t, t2, 14, 0.3)].reduce((p, q) => [p[0] + q[0], p[1] + q[1]], [0, 0]); return { g, cam: [960 + sh[0], 540 + sh[1], 1] }; };
