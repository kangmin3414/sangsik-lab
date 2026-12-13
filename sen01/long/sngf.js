/* 센 편 1막(훅): 동화책 → 계약서(글자가 뜯겨 나감) → 읽는 법 카드 → 인사 시스템 → 왜 이름부터? → 마르크스의 돋보기 → 제목.
   작품의 인물 모습은 그리지 않는다. 우리 캐릭터: 제로, 도장이(도장 머리의 인사 담당), 마르크스(고인 → 수염 난 스틱맨). 이름 · 대사 · 한자는 글자로만. */
const SNJ = "'Noto Serif CJK JP', 'Noto Serif CJK KR', serif";
const snDefs = () => `<linearGradient id="snNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#161A44"/><stop offset=".65" stop-color="#3A3272"/><stop offset="1" stop-color="#6A4E8E"/></linearGradient>` +
  `<radialGradient id="snRoom" cx=".5" cy=".42" r=".8"><stop offset="0" stop-color="#5A1A1C"/><stop offset=".55" stop-color="#2E0E12"/><stop offset="1" stop-color="#14070A"/></radialGradient>` +
  `<radialGradient id="snLamp"><stop offset="0" stop-color="#FFB05A" stop-opacity=".95"/><stop offset=".4" stop-color="#FF5A3C" stop-opacity=".45"/><stop offset="1" stop-color="#FF3A2A" stop-opacity="0"/></radialGradient>` +
  `<radialGradient id="snGoldG"><stop offset="0" stop-color="#FFF3B0" stop-opacity="1"/><stop offset=".35" stop-color="#FFC83C" stop-opacity=".6"/><stop offset="1" stop-color="#FFB020" stop-opacity="0"/></radialGradient>` +
  `<radialGradient id="snRedG"><stop offset="0" stop-color="#FF6A4A" stop-opacity=".9"/><stop offset=".5" stop-color="#E0382E" stop-opacity=".35"/><stop offset="1" stop-color="#E0382E" stop-opacity="0"/></radialGradient>` +
  `<linearGradient id="snCold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A1020"/><stop offset="1" stop-color="#16263A"/></linearGradient>` +
  `<linearGradient id="snDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E8C96"/><stop offset=".5" stop-color="#8FD3C8"/><stop offset=".82" stop-color="#FFD9A0"/><stop offset="1" stop-color="#FFB27A"/></linearGradient>`;
const snK = (w = 6) => `stroke="#141414" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const snKan = (x, y, ch, fs, fill, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-family="${SNJ}" font-weight="900" font-size="${fs}" fill="${fill}"${o.st ? ` stroke="${o.st}" stroke-width="${o.sw || 8}" stroke-linejoin="round" paint-order="stroke"` : ''}${o.op != null ? ` opacity="${f1(o.op)}"` : ''}>${ch}</text>`;
const snMarx = emC({ vest: '#33343C', tee: false, beard: '#CFCBC2' });
const SN_HAIR = `<path d="M90 158 Q62 96 112 70 Q146 22 200 40 Q254 22 288 70 Q338 96 310 158 Q300 118 268 100 Q200 76 132 100 Q100 118 90 158 Z" fill="#CFCBC2" stroke="#141414" stroke-width="7" stroke-linejoin="round"/>`;
const snWorker = emC({ vest: '#5E7A8C', tee: false });      // 번호표 작업복의 제로(평범한 회청색 작업복)
// 화면 밖 표시: 오늘의 작품
const snTag = k => k <= 0.01 ? '' : `<g transform="translate(70 ${f1(118 - 40 * (1 - k))})" opacity="${f1(k)}"><rect width="${f1(gfTextW('『센과 치히로의 행방불명』', 44) + 60)}" height="108" rx="16" fill="#1A0A0C" fill-opacity=".9" stroke="#FFD24A" stroke-width="4"/>${dzT(30, 38, '오늘의 작품', 27, '#FFD24A', { a: 'start', w: 800 })}${dzT(30, 86, '『센과 치히로의 행방불명』', 44, '#fff', { a: 'start', serif: 1, w: 700 })}</g>`;
// 붉은 등(평범한 둥근 종이 등)
const snLantern = (x, y, s, t, i = 0) => `<circle cx="${x}" cy="${y}" r="${f1(210 * s)}" fill="url(#snLamp)" opacity="${f1(0.55 + 0.1 * Math.sin(t * 2.3 + i * 1.7))}"/><path d="M${x} ${f1(y - 150 * s)} V${f1(y - 54 * s)}" stroke="#141414" stroke-width="5"/><ellipse cx="${x}" cy="${y}" rx="${f1(44 * s)}" ry="${f1(56 * s)}" fill="#E8452E" ${snK(5)}/><path d="M${f1(x - 22 * s)} ${f1(y - 50 * s)} Q${f1(x - 34 * s)} ${y} ${f1(x - 22 * s)} ${f1(y + 50 * s)} M${f1(x + 22 * s)} ${f1(y - 50 * s)} Q${f1(x + 34 * s)} ${y} ${f1(x + 22 * s)} ${f1(y + 50 * s)}" fill="none" stroke="#9E2418" stroke-width="4"/><rect x="${f1(x - 20 * s)}" y="${f1(y - 64 * s)}" width="${f1(40 * s)}" height="${f1(12 * s)}" rx="4" fill="#3A2416" ${snK(4)}/><rect x="${f1(x - 20 * s)}" y="${f1(y + 52 * s)}" width="${f1(40 * s)}" height="${f1(12 * s)}" rx="4" fill="#3A2416" ${snK(4)}/>`;
const snRoom = (t, dark = 0) => `<rect x="-400" y="-300" width="2720" height="1680" fill="url(#snRoom)"/>` + snLantern(250, 170, 1, t, 0) + snLantern(1690, 150, 1.05, t, 1) + snLantern(980, 60, 0.7, t, 2) +
  Array.from({ length: 22 }, (_, i) => `<circle cx="${f1(stR(i, 61) * 1920)}" cy="${f1(900 - ((t * 26 * (0.4 + stR(i, 62)) + stR(i, 63) * 900) % 900))}" r="${f1(1.6 + 2.2 * stR(i, 64))}" fill="#FFD24A" opacity="${f1(0.18 + 0.3 * stR(i, 65))}"/>`).join('') +
  `<rect x="-400" y="880" width="2720" height="500" fill="#1C0C0A"/><path d="M-400 880 H2320" stroke="#3E1E14" stroke-width="8"/>` + (dark > 0 ? `<rect x="-400" y="-300" width="2720" height="1680" fill="#05060C" opacity="${f1(dark)}"/>` : '');
// 도장이: 발이 (x, y). 왼손에 보관함, 오른손(o.point)에 손도장(o.tool). o.lift = 오른손을 든 정도, o.eye = 눈 모양
function snDojang(x, y, s, t, o = {}) { const K = snK(6), ax = o.point ? o.point[0] : 128, ay = o.point ? o.point[1] : -170, bob = Math.sin(t * 2.0) * 3, bl = (t * 0.37) % 1 < 0.035;
  let g = `<g filter="url(#halo)" transform="translate(${f1(x)} ${f1(y + bob)}) scale(${f1(s * (o.flip ? -1 : 1))} ${s})">`;
  g += `<path d="M-34 -150 V-10 M34 -150 V-10" fill="none" ${snK(16)}/><ellipse cx="-42" cy="-6" rx="30" ry="12" fill="#141414"/><ellipse cx="42" cy="-6" rx="30" ry="12" fill="#141414"/>`;
  g += `<path d="M-96 -330 Q0 -352 96 -330 L108 -140 Q0 -122 -108 -140 Z" fill="#1F3B34" ${K}/><path d="M-26 -338 L0 -296 L26 -338 Z" fill="#F4ECD8" ${snK(4)}/><circle cx="0" cy="-262" r="9" fill="#FFD24A" ${snK(3)}/><circle cx="0" cy="-222" r="9" fill="#FFD24A" ${snK(3)}/>`;
  // 왼팔 + 보관함
  g += `<path d="M-96 -310 Q-150 -270 -150 -212" fill="none" ${snK(14)}/>` + (o.box === false ? '' : `<g transform="translate(-168 -238)"><path d="M-58 -30 H58 V34 H-58 Z" fill="#8A5A2E" ${K}/><path d="M-58 -30 L-44 -64 H44 L58 -30" fill="#5E3A1A" ${snK(5)}/><rect x="-34" y="-8" width="68" height="28" rx="4" fill="#F4ECD8" ${snK(3)}/><text x="0" y="13" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="22" fill="#3A2416">보관</text></g>`) + `<circle cx="-150" cy="-206" r="18" fill="#fff" ${K}/>`;
  // 오른팔 + 손도장
  g += `<path d="M96 -310 Q${f1((96 + ax) / 2 + 26)} ${f1((-310 + ay) / 2 + 28)} ${f1(ax)} ${f1(ay)}" fill="none" ${snK(14)}/>` + (o.tool ? `<g transform="translate(${f1(ax)} ${f1(ay)}) rotate(${f1(o.toolRot || 0)})"><rect x="-13" y="-74" width="26" height="54" rx="10" fill="#B98A4A" ${snK(5)}/><rect x="-30" y="-24" width="60" height="30" rx="6" fill="#C8201B" ${snK(5)}/></g>` : '') + `<circle cx="${f1(ax)}" cy="${f1(ay)}" r="18" fill="#fff" ${K}/>`;
  // 머리 = 도장(손잡이 + 인주색 몸통)
  const ey = o.eye === 'narrow' ? `<path d="M-52 -468 h36 M16 -468 h36" ${snK(8)} fill="none"/>` : (bl ? `<path d="M-52 -466 h36 M16 -466 h36" ${snK(7)} fill="none"/>` : `<circle cx="-34" cy="-468" r="15" fill="#fff" ${snK(4)}/><circle cx="34" cy="-468" r="15" fill="#fff" ${snK(4)}/><circle cx="${f1(-34 + (o.lookX || 0) * 6)}" cy="-466" r="6" fill="#141414"/><circle cx="${f1(34 + (o.lookX || 0) * 6)}" cy="-466" r="6" fill="#141414"/>`);
  g += `<g transform="rotate(${f1(o.tilt || 0)} 0 -350)"><rect x="-30" y="-640" width="60" height="96" rx="24" fill="#B98A4A" ${K}/><path d="M-18 -610 h36" stroke="#8A5A2E" stroke-width="5" stroke-linecap="round"/><rect x="-104" y="-556" width="208" height="206" rx="30" fill="#C8201B" ${K}/><rect x="-104" y="-556" width="208" height="44" rx="22" fill="#E0463A" opacity=".8"/><rect x="-84" y="-398" width="168" height="34" rx="8" fill="#F4ECD8" ${snK(4)}/><text x="0" y="-372" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="24" fill="#8A1A14">인사 담당</text>${ey}<path d="${o.mouth === 'grin' ? 'M-26 -426 Q0 -408 26 -426' : 'M-22 -424 h44'}" ${snK(6)} fill="none"/></g>`;
  return g + `</g>`; }
// 돼지(종이 오림)
const snPig = (x, y, s, k, flip) => k <= 0.01 ? '' : `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * s * (flip ? -1 : 1))} ${f1(k * s)})" stroke="#fff" stroke-width="9" stroke-linejoin="round" paint-order="stroke"><rect x="-44" y="30" width="16" height="30" rx="6" fill="#E88CA0"/><rect x="26" y="30" width="16" height="30" rx="6" fill="#E88CA0"/><ellipse cx="0" cy="0" rx="72" ry="50" fill="#F2A7B5"/><path d="M70 -8 q22 -16 14 4 q-8 14 6 12" fill="none" stroke="#E88CA0" stroke-width="7" stroke-linecap="round"/><circle cx="-62" cy="-20" r="38" fill="#F2A7B5"/><path d="M-84 -50 l-6 -26 l22 14 Z M-50 -56 l8 -24 l14 20 Z" fill="#E88CA0"/><ellipse cx="-92" cy="-14" rx="17" ry="13" fill="#E88CA0"/><g stroke="none"><circle cx="-97" cy="-14" r="3.2" fill="#8A3A4E"/><circle cx="-88" cy="-14" r="3.2" fill="#8A3A4E"/><circle cx="-60" cy="-30" r="5" fill="#141414"/></g></g>`;

/* h1~h2: 어릴 때 본 동화책 */
EM.snbook = (t, lt, a) => { const s0 = emS0('snbook'), L1 = emL1('h1'), L2 = emL1('h2');
  const tTale = dzAt('h2', ['환상', '동화'], 0.2), tPig = dzAt('h2', ['돼지'], 0.38), tPar = dzAt('h2', ['부모'], 0.5), tSave = dzAt('h2', ['구하'], 0.6), tGirl = dzAt('h2', ['소녀'], 0.68), tAdv = dzAt('h2', ['모험'], 0.76), tMem = dzAt('h2', ['기억'], 0.9);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="url(#snNight)"/>` + dzStars(t, 70, 7, -100, 620) + `<circle cx="1640" cy="170" r="260" fill="url(#snGoldG)" opacity=".28"/><circle cx="1640" cy="170" r="64" fill="#FFF3C4"/><circle cx="1668" cy="156" r="56" fill="#2A2A66"/>`;
  // 책
  const bk = gfIn(t, s0 + 0.12, 2.6, 0.55), by = 20 * (1 - bk);
  g += `<g transform="translate(1050 ${f1(640 + by)}) scale(${f1(0.86 + 0.14 * bk)}) translate(-1050 -640)" opacity="${f1(clamp(bk * 2, 0, 1))}"><ellipse cx="1050" cy="905" rx="470" ry="26" fill="#000" opacity=".3"/><path d="M606 372 L1050 396 L1494 372 L1502 892 L1050 878 L598 892 Z" fill="#27306E" ${snK(7)}/><path d="M632 382 L1050 404 L1050 862 L632 876 Z" fill="#FBF3DC" ${snK(6)}/><path d="M1050 404 L1468 382 L1468 876 L1050 862 Z" fill="#F6ECD0" ${snK(6)}/><path d="M1050 404 V862" stroke="#C9B88E" stroke-width="10"/>` +
    [0, 1, 2].map(i => `<path d="M690 ${812 + i * 20} H${940 - i * 60}" stroke="#D8C9A2" stroke-width="6" stroke-linecap="round"/><path d="M1110 ${812 + i * 20} H${1400 - i * 70}" stroke="#D8C9A2" stroke-width="6" stroke-linecap="round"/>`).join('') + `</g>`;
  // 왼쪽 장: 환상적인 동화(달 · 별 · 언덕의 집)
  const k1 = gfIn(t, tTale);
  if (k1 > 0.01) g += `<g transform="translate(840 800) scale(${f1(k1)}) translate(-840 -800)"><path d="M652 790 Q730 700 810 762 Q860 716 912 790 Z" fill="#8FD3A8" stroke="#fff" stroke-width="9" stroke-linejoin="round" paint-order="stroke"/><path d="M724 744 v-56 l38 -32 l38 32 v56 Z" fill="#F7C873" stroke="#fff" stroke-width="9" stroke-linejoin="round" paint-order="stroke"/><rect x="752" y="710" width="20" height="34" rx="4" fill="#B5652A"/><g transform="translate(740 520)"><circle r="50" fill="#FFE28A" stroke="#fff" stroke-width="9"/><circle cx="20" cy="-10" r="42" fill="#FBF3DC"/></g>` +
    [[900, 500, 18], [960, 580, 13], [690, 610, 12]].map(([x, y, r], i) => gfTwinkle(t, x, y, r, i, '#F2B72E')).join('') + `</g>` + roChip(840, 440, '환상적인 동화', k1, { fs: 38, bg: '#FFF3C4' });
  // 오른쪽 장: 돼지 둘 · 아이 · 구하러 가는 화살표
  g += snPig(1250, 730, 1.0, gfIn(t, tPig), false) + snPig(1385, 648, 0.82, gfIn(t, tPig + 0.16), true) + roChip(1318, 545, '부모님', gfIn(t, tPar), { fs: 34, bg: '#FFE3EA' });
  const kg = gfIn(t, tGirl), ks = prog(t, tGirl + 0.15, tGirl + 0.6);
  if (ks > 0.01) g += `<path d="M1010 742 H${f1(1010 + 150 * ks)}" stroke="#E5484D" stroke-width="10" stroke-linecap="round" stroke-dasharray="4 22"/>` + (ks > 0.9 ? `<path d="M1152 722 l30 20 l-30 20 Z" fill="#E5484D"/>` : '');
  if (kg > 0.01) g += `<g stroke="#fff" stroke-width="3">${emMini(950, 770 - 14 * Math.abs(Math.sin((t - tGirl) * 6)) * Math.exp(-(t - tGirl) * 2), 1.5 * kg, { col: '#8FD3C8', arm: 0.9 })}</g>`;
  g += roChip(1330, 440, '모험담', gfIn(t, tAdv), { fs: 40, bg: '#FFF3C4' }) + (t > tAdv ? gfTwinkle(t, 1450, 410, 22, 3, '#FFE14A') + gfTwinkle(t, 1210, 420, 16, 5, '#FFE14A') : '');
  // 제로(옛 생각에 잠김)
  const zx = 300, zy = 950, zs = 0.74;
  g += shadow(zx, zy + 2, 80 * zs, 0.3) + emZ({ t, seed: 3, x: zx, y: zy, s: zs, turn: 0.4, look: [0.8, -0.35], ex: emEx(t < tPig ? 'z빵긋' : t < tMem ? 'z히죽' : 'z뿌듯'), pose: t >= tMem ? '턱괴기' : A2.pose({}) });
  // 제목(h1) → 왼쪽 위 꼬리표
  const kt = gfIn(t, L1.t0 - 0.05), ko = emE(t, L2.t0 - 0.25, L2.t0 + 0.15);
  if (kt > 0.01 && ko < 0.99) g += `<g opacity="${f1(1 - ko)}" transform="translate(960 ${f1(232 - 30 * ko)}) scale(${f1(0.8 + 0.2 * kt)})">${dzT(0, 0, '『센과 치히로의 행방불명』', 96, '#FFF6DC', { serif: 1, w: 900, st: '#141A44', sw: 14 })}${dzT(0, 66, '2001년 · 극장판 애니메이션', 36, '#FFD24A', { w: 800 })}</g>`;
  // 옛 기억의 테두리
  const km = emE(t, tMem - 0.1, tMem + 0.5);
  let over = snTag(ko) + (km > 0.01 ? `<rect width="1920" height="1080" fill="#F2C078" opacity="${f1(0.12 * km)}"/><rect x="28" y="28" width="1864" height="1024" rx="40" fill="none" stroke="#FFF3D0" stroke-width="${f1(26 * km)}" opacity=".75"/>` : '');
  return { g, over, cam: [lerp(960, 990, emE(t, s0, L2.t1)), lerp(540, 560, emE(t, s0, L2.t1)), lerp(1, 1.06, emE(t, s0, L2.t1))] }; };

/* h3~h6: 계약서. 본명에서 글자를 뜯어내고 千만 남긴다 */
const SN_P = { cx: 1010, cy: 500, w: 560, h: 720, rot: -3 };
const snPW = (lx, ly) => { const r = SN_P.rot * Math.PI / 180, dx = lx - SN_P.w / 2, dy = ly - SN_P.h / 2; return [SN_P.cx + dx * Math.cos(r) - dy * Math.sin(r), SN_P.cy + dx * Math.sin(r) + dy * Math.cos(r)]; };
const SN_NAME = [['荻', 244], ['野', 378], ['千', 512], ['尋', 646]];      // 글자, 종이 안의 y(밑줄)
EM.sncon = (t, lt, a) => { const s0 = emS0('sncon'), L3 = emL1('h3'), L4 = emL1('h4'), L5 = emL1('h5'), L6 = emL1('h6');
  const tCon = dzAt('h3', ['계약서', '계약'], 0.36), tChill = dzAt('h3', ['등골', '서늘'], 0.62), tDet = dzAt('h3', ['디테일', '디테'], 0.8);
  const tYu = L4.t0 - 0.1, tNick = dzAt('h4', ['별명'], 0.5), tNot = dzAt('h4', ['아닙', '아닌', '아니'], 0.85);
  const tName = dzAt('h5', ['본명'], 0.14), tOgi = dzAt('h5', ['오기노', '오기'], 0.22), tChi = dzAt('h5', ['치히로', '치히'], 0.3), tTear = dzAt('h5', ['뜯어', '뜯'], 0.62), tOne = dzAt('h5', ['딱'], 0.78), tLeft = dzAt('h5', ['남겨', '남'], 0.9);
  const tSen = L6.t0 + 0.02, tStamp = L6.t0 + 0.62 * (L6.t1 - L6.t0) + 0.08;      // '일천, 천'의 둘째 '천'에 쾅
  let g = snRoom(t, 0.25 * emE(t, tChill - 0.2, tChill + 0.3));
  // 제로(어른이 돼서 다시 보는 사람)
  const zx = 330, zy = 950, zs = 0.8, ex = t < tCon ? 'z무표정' : t < tChill ? 'z의심' : t < tYu + 0.3 ? 'z소름' : t < tTear ? 'z의심' : t < tSen ? 'z충격' : 'z멘붕';
  g += shadow(zx, zy + 2, 84 * zs, 0.35) + emZ({ t, seed: 5, x: zx, y: zy, s: zs, turn: 0.4, look: [0.9, -0.25], ex: emEx(ex), pose: t >= tTear ? A2.pose({ hL: [120, 250], hR: [280, 250] }) : (t >= tCon && t < tYu ? '턱괴기' : A2.pose({})) });
  const [ax, ay] = gfAbove(zx, zy, zs, 0, -80);
  g += gfEmote(t, tChill + 0.05, ax, ay, 'gloom', { hold: 1.5 }) + gfEmote(t, tTear + 0.1, ax, ay, 'bang', { hold: 1.0 });
  // 도장이(온천장 인사 담당): h4에 들어온다. 뜯을 때 손도장을 든다
  const din = gfIn(t, tYu, 2.4, 0.5), dx = lerp(2150, 1610, clamp(din, 0, 1.05)), dy = 955, ds = 0.92, lift = emE(t, tTear - 0.45, tTear - 0.1) * (1 - emE(t, tOne, tOne + 0.4)), st2 = emE(t, tStamp - 0.4, tStamp - 0.12) * (1 - emE(t, tStamp + 0.5, tStamp + 0.9));
  const hand = [lerp(128, 60, Math.max(lift, st2)), lerp(-170, -470, Math.max(lift, st2)) + (t > tStamp - 0.12 && t < tStamp + 0.5 ? 150 * (1 - emE(t, tStamp + 0.05, tStamp + 0.5)) : 0)];
  const boxW = [dx - 168 * ds, dy - 258 * ds];      // 보관함 자리(세계 좌표)
  // 종이
  const pk = gfIn(t, s0 + 0.1, 2.4, 0.6), P = SN_P, redK = emE(t, tSen, tSen + 0.3);
  let inner = `<rect x="6" y="10" width="${P.w}" height="${P.h}" rx="6" fill="#000" opacity=".35"/><rect width="${P.w}" height="${P.h}" rx="6" fill="#EAD9B0" ${snK(6)}/>` +
    Array.from({ length: 16 }, (_, i) => `<path d="M${f1(20 + stR(i, 71) * 500)} ${f1(30 + stR(i, 72) * 650)} q${f1(20 + 30 * stR(i, 73))} ${f1(-8 + 16 * stR(i, 74))} ${f1(50 + 40 * stR(i, 75))} 0" stroke="#D2BE8E" stroke-width="2.5" fill="none"/>`).join('') +
    snKan(210, 92, '契約書', 58, '#2A1A12') + `<path d="M70 118 H350" stroke="#2A1A12" stroke-width="4"/>` +
    [0, 1, 2, 3].map(c => `<path d="M${88 + c * 62} 160 ${Array.from({ length: 12 }, (_, i) => `q${i % 2 ? -9 : 9} 18 0 36`).join(' ')}" stroke="#4A3626" stroke-width="5" fill="none" opacity=".55" stroke-linecap="round"/>`).join('') +
    `<rect x="368" y="124" width="124" height="552" rx="8" fill="none" stroke="#8A6A3E" stroke-width="3" stroke-dasharray="10 8"/>` + dzT(430, 72, '이름', 26, '#6A4A2A', { w: 800 });
  const fly = [];
  SN_NAME.forEach(([ch, y], i) => { const torn = i !== 2, tt = tTear + (i > 2 ? 2 : i) * 0.16, k = torn ? clamp((t - tt) / 0.95, 0, 1) : 0;
    if (!torn) { inner += (redK > 0.01 ? `<circle cx="430" cy="${y - 42}" r="${f1(150 * redK)}" fill="url(#snRedG)"/>` : '') + snKan(430, y, ch, 114, redK > 0.5 ? '#C8201B' : '#1E120C'); return; }
    if (k <= 0) { inner += snKan(430, y, ch, 114, '#1E120C'); return; }
    // 뜯긴 자리
    inner += `<path d="M${370 + 8 * stR(i, 81)} ${y - 108} l22 8 l20 -10 l24 9 l22 -7 l20 10 l${4 + 6 * stR(i, 82)} 30 l-8 26 l9 24 l-10 26 l-24 -6 l-22 9 l-22 -8 l-22 8 l-20 -9 l-6 -30 l8 -24 l-9 -26 Z" fill="#B79E6E" stroke="#8A6A3E" stroke-width="3" opacity="${f1(clamp(k * 6, 0, 1))}"/>`;
    const [sx, sy] = snPW(430, y - 42), kk = clamp((k - 0.22) / 0.78, 0, 1), e = easeInOut(kk), mx = (sx + boxW[0]) / 2, my = Math.min(sy, boxW[1]) - 300, px = (1 - e) * (1 - e) * sx + 2 * e * (1 - e) * mx + e * e * boxW[0], py = (1 - e) * (1 - e) * sy + 2 * e * (1 - e) * my + e * e * boxW[1];
    const sc = k < 0.22 ? 1 + 0.3 * (k / 0.22) : lerp(1.3, 0.26, e), rot = k < 0.22 ? 9 * Math.sin(t * 46 + i) : (i % 2 ? -1 : 1) * 300 * e;
    if (kk < 1) fly.push(`<g transform="translate(${f1(px)} ${f1(py)}) rotate(${f1(rot + P.rot)}) scale(${f1(sc)})" opacity="${f1(clamp((1 - kk) * 8, 0, 1))}">${snKan(0, 42, ch, 114, '#1E120C', { st: '#FFD24A', sw: 10 })}</g>`); });
  g += `<g transform="translate(${P.cx} ${f1(P.cy + 60 * (1 - pk))}) rotate(${P.rot}) scale(${f1(0.9 + 0.1 * pk)}) translate(${-P.w / 2} ${-P.h / 2})" opacity="${f1(clamp(pk * 2, 0, 1))}">${inner}</g>`;
  // 돋보기 동그라미(디테일) → 이름 칸
  const [nx, ny] = snPW(430, 400), kd = gfIn(t, tDet) * (1 - emE(t, tYu - 0.1, tYu + 0.3));
  if (kd > 0.01) g += `<circle cx="${f1(nx)}" cy="${f1(ny)}" r="${f1(300 - 30 * kd)}" fill="none" stroke="#FFE14A" stroke-width="${f1(10 * kd)}" stroke-dasharray="26 18" transform="rotate(${f1(t * 30)} ${f1(nx)} ${f1(ny)})"/>`;
  // 본명 풀이(오기노 = 성, 치히로 = 이름)
  const [o1x, o1y] = snPW(430, 270), [o2x, o2y] = snPW(430, 538), kn = 1 - emE(t, tTear - 0.3, tTear);
  g += roChip(o1x - 236, o1y - 10, '오기노 · 성', gfIn(t, tOgi) * kn, { fs: 36 }) + roChip(o2x - 250, o2y - 10, '치히로 · 이름', gfIn(t, tChi) * kn, { fs: 36 });
  [[o1x, o1y, tOgi], [o2x, o2y, tChi]].forEach(([x, y, tt]) => { const k = gfIn(t, tt) * kn; if (k > 0.01) g += `<path d="M${f1(x - 78)} ${f1(y - 104)} q-22 4 -22 26 v136 q0 22 22 26" fill="none" stroke="#E5484D" stroke-width="${f1(8 * k)}" stroke-linecap="round"/>`; });
  // 새 별명? (아니다)
  const kq = gfIn(t, tNick) * (1 - emE(t, tNot + 0.5, tNot + 0.9));
  g += roChip(620, 300 + 500 * emE(t, tNot + 0.35, tNot + 0.9) ** 2, '새 별명 ♡', kq, { fs: 44, bg: '#FFD9E4', col: '#B03060', rot: -6 }) + (kq > 0.01 ? roX(620, 300, 0.7, clamp((t - tNot) / 0.3, 0, 1) * (t < tNot + 0.5 ? 1 : 0)) : '');
  if (lift > 0.01) g += `<circle cx="${f1(dx + hand[0] * ds)}" cy="${f1(dy + (hand[1] - 40) * ds)}" r="${f1(230 * lift)}" fill="url(#snGoldG)" opacity="${f1(0.85 * lift)}"/>` + gfRays(t, dx + hand[0] * ds, dy + (hand[1] - 40) * ds, 260 * lift, '#FFE9A0', 12, 0.4 * lift);
  if (din > 0.01) g += shadow(dx, dy + 4, 96 * ds, 0.35) + snDojang(dx, dy, ds, t, { point: hand, tool: true, toolRot: st2 > 0.5 ? 180 : 0, lookX: -1, eye: (lift > 0.5 || st2 > 0.5) ? 'narrow' : null, mouth: t > tLeft ? 'grin' : null, tilt: -4 * lift });
  g += roChip(dx, dy - 700 * ds, '온천장 인사 담당 · 도장이', gfIn(t, tYu + 0.45) * (1 - emE(t, tName - 0.2, tName + 0.1)), { fs: 34, bg: '#F4ECD8' });
  g += fly.join('');
  // 남은 한 글자: 千 (붉은 테두리가 쾅)
  const [cx7, cy7] = snPW(430, 470), ko = gfIn(t, tOne), ks = clamp((t - tStamp) / 0.14, 0, 1);
  if (ko > 0.01 && t < tStamp) g += `<circle cx="${f1(cx7)}" cy="${f1(cy7)}" r="${f1(100 + 8 * Math.sin(t * 8))}" fill="none" stroke="#FFE14A" stroke-width="${f1(8 * ko)}" opacity=".9"/>`;
  if (t >= tStamp) g += `<g transform="translate(${f1(cx7)} ${f1(cy7)}) rotate(${P.rot}) scale(${f1(1 + 1.4 * (1 - ks))})" opacity="${f1(ks)}"><rect x="-92" y="-92" width="184" height="184" rx="18" fill="none" stroke="#C8201B" stroke-width="16"/></g>` + gfRing(t, tStamp, cx7, cy7, 90, 520, '#FF5A4A', 14, 0.5);
  g += roChip(cx7 - 262, cy7 + 6, '일천 천', gfIn(t, tSen + 0.15), { fs: 46, bg: '#FFE7DF', col: '#8A1A14' });
  const sh = gfShake(t, tStamp, 18, 0.35), sh2 = gfShake(t, tTear, 8, 0.3), z1 = emE(t, tCon - 0.2, tCon + 0.8), z2 = emE(t, tName - 0.3, tName + 0.5), z3 = emE(t, tSen - 0.2, tSen + 0.5);
  return { g, over: snTag(1 - emE(t, tSen - 0.3, tSen)), cam: [lerp(lerp(lerp(960, 985, z1), 1040, z2), 1196, z3) + sh[0] + sh2[0], lerp(lerp(lerp(540, 520, z1), 505, z2), 486, z3) + sh[1] + sh2[1], lerp(lerp(lerp(1, 1.08, z1), 1.14, z2), 1.38, z3)] }; };

/* h7: 읽는 법 카드. 훈독 '치' → 음독 '센' = 1,000 */
EM.snread = (t, lt, a) => { const s0 = emS0('snread'), L7 = emL1('h7');
  const tHun = dzAt('h7', ['훈독', '훈'], 0.1), tEum = dzAt('h7', ['음독', '의도', '음'], 0.55), tSenW = dzAt('h7', ['센'], 0.68), tCall = dzAt('h7', ['바꿔', '부릅', '바꾸'], 0.84);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#12080A"/><circle cx="960" cy="250" r="520" fill="url(#snRedG)" opacity=".5"/>`;
  g += `<g transform="translate(960 250)"><rect x="-132" y="-132" width="264" height="264" rx="24" fill="#1A0A0C" stroke="#C8201B" stroke-width="16"/>${snKan(0, 86, '千', 240, '#F4ECD8')}</g>`;
  const card = (cx, k, on, head, big, kana, foot, col) => k <= 0.01 ? '' : `<g transform="translate(${cx} 640) scale(${f1(k * (on ? 1.04 : 0.96))})" opacity="${f1(on ? 1 : 0.5)}"><rect x="-250" y="-190" width="500" height="380" rx="26" fill="${on ? '#FFF8EA' : '#B9AE9C'}" ${snK(8)}/><rect x="-250" y="-190" width="500" height="74" rx="26" fill="${col}"/><rect x="-250" y="-150" width="500" height="34" fill="${col}"/>${dzT(0, -138, head, 38, '#fff', { w: 900 })}${dzT(-40, 60, big, 190, '#1E120C')}<text x="120" y="20" text-anchor="middle" font-family="${SNJ}" font-weight="900" font-size="54" fill="#8A6A4A">${kana}</text>${dzT(0, 150, foot, 40, on ? col : '#6A6258', { w: 900 })}</g>`;
  const off = emE(t, tEum + 0.25, tEum + 0.6);
  g += card(560, gfIn(t, tHun), off < 0.5, '훈독 · 뜻으로 읽는 소리', '치', 'ち', "'치히로'의 치", '#3E7C6A') + card(1360, gfIn(t, tEum), t >= tSenW - 0.1 || true, '음독 · 한자의 소리', '센', 'セン', t >= tSenW ? '= 1,000' : '= ?', '#C8201B');
  if (off > 0.01) g += `<path d="M330 640 H${f1(330 + 460 * off)}" stroke="#E5484D" stroke-width="14" stroke-linecap="round"/>`;
  const ka = prog(t, tEum - 0.15, tEum + 0.25);
  if (ka > 0.01) g += `<path d="M840 640 H${f1(840 + 190 * ka)}" stroke="#FFE14A" stroke-width="16" stroke-linecap="round"/>` + (ka > 0.9 ? `<path d="M1030 610 l50 30 l-50 30 Z" fill="#FFE14A" ${snK(5)}/>` : '');
  g += gfRing(t, tSenW, 1360, 640, 120, 430, '#FF5A4A', 12, 0.45);
  // 이름표: 치히로 → 센
  const kf = clamp((t - tCall) / 0.4, 0, 1), sy = Math.abs(Math.cos(kf * Math.PI)), name = kf < 0.5 ? '치히로' : '센', kn = gfIn(t, s0 + 0.25);
  g += `<g transform="translate(1420 232) rotate(6) scale(${f1(kn)} ${f1(kn * Math.max(0.06, sy))})"><path d="M-150 0 L-190 -40" stroke="#F4ECD8" stroke-width="5"/><rect x="-150" y="-52" width="300" height="104" rx="18" fill="${kf < 0.5 ? '#FFF8EA' : '#1A0A0C'}" stroke="${kf < 0.5 ? '#141414' : '#C8201B'}" stroke-width="7"/><circle cx="-118" cy="0" r="10" fill="none" stroke="${kf < 0.5 ? '#141414' : '#C8201B'}" stroke-width="5"/>${dzT(14, 22, name, 60, kf < 0.5 ? '#1E2A4A' : '#FF6A4A')}</g>` + dzT(1420, 150, '부르는 이름', 30, '#C9B88E', { w: 800, op: kn });
  const sh = gfShake(t, tSenW, 10, 0.3); return { g, cam: [960 + sh[0], 540 + sh[1], lerp(1.03, 1, emE(t, s0, s0 + 0.6))] }; };

/* h8~h9: 인사 시스템. 애칭이 아니라 관리 코드 */
const snToast = (y, txt, k, col = '#6FE3FF') => k <= 0.01 ? '' : `<g transform="translate(${f1(70 - 60 * (1 - clamp(k, 0, 1)))} ${y})" opacity="${f1(clamp(k * 2, 0, 1))}"><rect width="${f1(gfTextW(txt, 36) + 96)}" height="66" rx="12" fill="#071226" fill-opacity=".95" stroke="${col}" stroke-width="4"/><rect x="16" y="19" width="28" height="28" rx="6" fill="${col}"/>${dzT(62, 46, txt, 36, '#EAF8FF', { a: 'start', w: 800 })}</g>`;
EM.snhr = (t, lt, a) => { const s0 = emS0('snhr'), L8 = emL1('h8'), L9 = emL1('h9');
  const tNot = dzAt('h8', ['아닙', '아닌', '아니'], 0.88), tFlip = tNot + 0.3;
  const tHist = dzAt('h9', ['역사'], 0.1), tErase = dzAt('h9', ['지워'], 0.26), tPool = dzAt('h9', ['인력', '풀에', '풀'], 0.45), tReg = dzAt('h9', ['등록'], 0.55), tPart = dzAt('h9', ['노동', '부품'], 0.64), tNum = dzAt('h9', ['번이'], 0.76) - 0.2, tCode = dzAt('h9', ['관리', '코드'], 0.86);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="url(#snCold)"/><circle cx="120" cy="-40" r="620" fill="url(#snLamp)" opacity=".28"/><circle cx="1820" cy="-60" r="560" fill="url(#snLamp)" opacity=".2"/>` +
    Array.from({ length: 13 }, (_, i) => `<path d="M${i * 160} 0 V1080" stroke="#6FE3FF" stroke-width="2" opacity=".05"/>`).join('') + `<rect x="-400" y="900" width="2720" height="500" fill="#0A1420"/><path d="M-400 900 H2320" stroke="#24405A" stroke-width="6"/>`;
  // 제로(번호표 작업복)
  const zx = 500, zy = 940, zs = 1.0, ex = t < tNot ? 'z빵긋' : t < tHist ? 'z당황' : t < tPart ? 'z멍' : 'z무표정', sq = A2.squash(t, tFlip, 0.14, 0.3);
  g += shadow(zx, zy + 2, 96, 0.35) + snWorker({ t, seed: 6, x: zx, y: zy, s: zs, sx: sq[0], sy: sq[1], turn: 0, look: t < tHist ? [0, 0.4] : [0.5, -0.1], ex: emEx(ex), pose: A2.pose({}), noBlink: t > tPart });
  // 가슴의 이름표: '센 ♡' → '#1000'
  const kf = clamp((t - tFlip) / 0.36, 0, 1), sy = Math.max(0.06, Math.abs(Math.cos(kf * Math.PI))), cute = kf < 0.5, tx = zx, ty = zy - 232, pulse = 1 + 0.16 * dzBump(t, tPart, tPart + 0.12, tPart + 0.2, tPart + 0.5);
  g += `<g transform="translate(${tx} ${ty}) scale(${f1(pulse)} ${f1(pulse * sy)})"><rect x="-92" y="-40" width="184" height="80" rx="${cute ? 40 : 10}" fill="${cute ? '#FFD9E4' : '#0E1A2A'}" stroke="${cute ? '#141414' : '#6FE3FF'}" stroke-width="6"/>${cute ? dzT(0, 18, '센 ♡', 50, '#B03060') : dzT(0, 17, '#1000', 46, '#6FE3FF', { ls: 2 })}</g>`;
  if (cute && t < tNot + 0.3) g += [0, 1, 2].map(i => `<text x="${f1(tx + 120 + 30 * i)}" y="${f1(ty - 30 - ((t - s0) * 40 + i * 40) % 120)}" font-size="34" fill="#FF8FB0" opacity="${f1(0.9 - (((t - s0) * 40 + i * 40) % 120) / 140)}" font-family="${FONT}">♡</text>`).join('');
  g += roX(tx, ty, 0.55, clamp((t - tNot) / 0.3, 0, 1) * (t < tFlip + 0.1 ? 1 : 0)) + gfRing(t, tFlip + 0.18, tx, ty, 60, 300, '#6FE3FF', 10, 0.4);
  const [ax, ay] = gfAbove(zx, zy, zs, 0, -60); g += gfEmote(t, tFlip + 0.2, ax, ay, 'bang', { hold: 0.9 });
  const kB = gfIn(t, s0 + 0.3) * (1 - emE(t, L9.t0 - 0.5, L9.t0 - 0.2)), tAe = dzAt('h8', ['애칭', '다정'], 0.7);
  if (kB > 0.01) g += `<g transform="translate(1290 470) rotate(-3) scale(${f1(kB)} ${f1(kB * sy)})"><rect x="-300" y="-150" width="600" height="300" rx="${cute ? 150 : 24}" fill="${cute ? '#FFD9E4' : '#0E1A2A'}" stroke="${cute ? '#141414' : '#6FE3FF'}" stroke-width="9"/>${cute ? dzT(0, 60, '센 ♡', 170, '#B03060') : dzT(0, 56, '#1000', 160, '#6FE3FF', { ls: 6 })}</g>` +
    roChip(1290, 250, cute ? '다정한 애칭?' : '관리 코드', kB * (cute ? gfIn(t, tAe) : 1), { fs: 44, bg: cute ? '#FFF3C4' : '#BFEFFF' }) + roStamp(1290, 470, 1.1, '아님', clamp((t - tNot) / 0.3, 0, 1) * (t < tFlip + 0.12 ? 1 : 0), '#E5484D', -10, '#FFF8EA');
  // 창 1: 사원 정보(지워진다)
  const W = 760, H = 420, k1 = gfIn(t, L9.t0 - 0.25), rows = ['이름', '좋아하는 것', '친구', '돌아갈 곳'];
  let in1 = rows.map((r, i) => { const y = 112 + i * 76, te = tHist + (i === 0 ? 3 : i - 1) * ((tErase + 0.3 - tHist) / 3.4), e = clamp((t - te) / 0.28, 0, 1);
    const val = i === 0 ? dzT(300, y + 14, '오기노 치히로', 42, '#fff', { a: 'start', w: 800 }) : `<path d="M300 ${y} ${Array.from({ length: 7 + i }, (_, j) => `q14 ${j % 2 ? 22 : -22} 28 0`).join(' ')}" stroke="#BFEFFF" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>`;
    return `<rect x="24" y="${y - 34}" width="${W - 48}" height="68" rx="10" fill="#6FE3FF" opacity=".06"/>` + dzT(48, y + 13, r, 34, '#8FB4D8', { a: 'start', w: 800 }) + `<g opacity="${f1(1 - e)}">${val}</g>` + (e > 0 ? `<rect x="296" y="${y - 22}" width="${f1(400 * e)}" height="44" rx="6" fill="#02060C" stroke="#FF5A4A" stroke-width="3"/>` : ''); }).join('');
  if (k1 > 0.01) g += dzWin(1330, 330, W, H, '사원 정보', in1, { sc: k1 });
  // 창 2: 인력 풀(#1000 자리에 등록)
  const W2 = 760, H2 = 320, k2 = gfIn(t, tPool - 0.1), drop = clamp((t - tReg) / 0.35, 0, 1);
  let in2 = ''; for (let i = 0; i < 10; i++) { const c = i % 5, r = Math.floor(i / 5), x = 86 + c * 147, y = 132 + r * 118, last = i === 9, on = !last || drop >= 1;
    in2 += `<rect x="${x - 58}" y="${y - 48}" width="116" height="100" rx="12" fill="${last ? '#FFE14A' : '#6FE3FF'}" opacity="${last ? f1(0.14 + 0.1 * Math.sin(t * 9)) : 0.07}" stroke="${last ? '#FFE14A' : 'none'}" stroke-width="3"/>` + (on ? `<circle cx="${x}" cy="${y - 20}" r="15" fill="${last ? '#FFE14A' : '#7E93A8'}"/><path d="M${x - 20} ${y + 22} q20 -34 40 0 Z" fill="${last ? '#FFE14A' : '#7E93A8'}"/>` : '') + dzT(x, y + 46, '#' + String(991 + i).padStart(4, '0'), 22, last ? '#FFE14A' : '#8FB4D8', { w: 800 }); }
  if (drop > 0 && drop < 1) in2 += `<g transform="translate(${86 + 4 * 147} ${f1(250 - 20 - 300 * (1 - drop) * (1 - drop))})"><circle r="15" fill="#FFE14A"/></g>`;
  if (k2 > 0.01) g += dzWin(1330, 730, W2, H2, '온천장 인력 풀', in2, { sc: k2, col: '#FFD24A' }) + gfRing(t, tReg + 0.35, 1330 - W2 / 2 + 86 + 4 * 147, 730 - H2 / 2 + 250, 30, 200, '#FFE14A', 8, 0.4);
  const sh = gfShake(t, tPart, 8, 0.25);
  const over = snToast(132, '고유명사 삭제 완료', gfIn(t, tErase + 0.45), '#FF7A6A') + snToast(210, '등록 코드: #1000 (센)', gfIn(t, tNum)) + snToast(288, '계약 기간: 무기한', gfIn(t, tCode));
  return { g, over, cam: [960 + sh[0], 540 + sh[1], 1] }; };

/* h10: 왜 목숨이 아니라 이름부터? (선택 커서가 목숨을 지나 이름을 집는다) */
EM.snwhy = (t, lt, a) => { const s0 = emS0('snwhy'), L = emL1('h10');
  const tWhy = dzAt('h10', ['도대체', '왜'], 0.05), tLife = dzAt('h10', ['목숨'], 0.34), tInst = dzAt('h10', ['대신'], 0.5), tName = dzAt('h10', ['이름'], 0.7), tTake = dzAt('h10', ['빼앗', '뺏'], 0.82);
  let g = snRoom(t, 0.45) + `<ellipse cx="960" cy="560" rx="760" ry="420" fill="url(#snGoldG)" opacity=".12"/>`;
  const zx = 250, zy = 950, zs = 0.74; g += shadow(zx, zy + 2, 80 * zs, 0.35) + emZ({ t, seed: 7, x: zx, y: zy, s: zs, turn: 0.4, look: [0.9, -0.2], ex: emEx('z의심'), pose: '턱괴기' });
  const [ax, ay] = gfAbove(zx, zy, zs, 0, -80); g += gfEmote(t, tWhy + 0.2, ax, ay, 'q', { hold: 3.5 });
  const dx = 1650, dy = 955, ds = 0.86; g += shadow(dx, dy + 4, 90 * ds, 0.35) + snDojang(dx, dy, ds, t, { lookX: -1, eye: t > tName ? 'narrow' : null, mouth: t > tTake ? 'grin' : null });
  const take = clamp((t - tTake) / 0.6, 0, 1), e = easeInOut(take), bx = dx - 168 * ds, by = dy - 258 * ds;
  const cardG = (cx, cy, sc, rot, icon, label, sub, dim) => `<g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${f1(rot)}) scale(${f1(sc)})" opacity="${f1(dim)}"><rect x="-160" y="-210" width="320" height="420" rx="24" fill="#FFF8EA" ${snK(8)}/><rect x="-136" y="-186" width="272" height="230" rx="16" fill="#2A1014"/>${icon}${dzT(0, 116, label, 76, '#1E120C')}${dzT(0, 172, sub, 30, '#8A6A4A', { w: 800 })}</g>`;
  const heart = `<path d="M0 36 C-120 -40 -66 -128 0 -70 C66 -128 120 -40 0 36 Z" transform="translate(0 -30)" fill="#E5484D" ${snK(6)}/>`, tagI = `<g transform="translate(0 -72)"><rect x="-98" y="-54" width="196" height="108" rx="16" fill="#F4ECD8" ${snK(6)}/><circle cx="-70" cy="0" r="10" fill="none" ${snK(5)}/><path d="M-40 -16 H70 M-40 16 H40" stroke="#1E120C" stroke-width="10" stroke-linecap="round"/></g>`;
  const k1 = gfIn(t, s0 + 0.2), k2 = gfIn(t, s0 + 0.34);
  g += k1 > 0.01 ? cardG(700, 520, k1, -3, heart, '목숨', t > tInst + 0.2 ? '빼앗지 않음' : '', t > tInst + 0.2 ? 0.55 : 1) : '';
  g += k2 > 0.01 ? cardG(lerp(1120, bx, e), lerp(520, by, e) - 260 * Math.sin(e * Math.PI), k2 * lerp(1, 0.16, e), 3 + 200 * e, tagI, '이름', t > tName + 0.1 ? '먼저 빼앗음' : '', take >= 1 ? 0 : 1) : '';
  // 선택 커서
  const cxs = lerp(700, 1120, emE(t, tInst - 0.05, tInst + 0.35)), kc = gfIn(t, tLife - 0.15) * (1 - emE(t, tTake, tTake + 0.2)), pc = 1 + 0.05 * Math.sin(t * 10);
  if (kc > 0.01) g += `<g transform="translate(${f1(cxs)} 520) scale(${f1(kc * pc)})" fill="none" stroke="#FFE14A" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"><path d="M-190 -170 V-240 H-120 M190 -170 V-240 H120 M-190 170 V240 H-120 M190 170 V240 H120"/></g>`;
  g += gfRing(t, tName, 1120, 520, 150, 520, '#FFE14A', 12, 0.45) + gfRing(t, tTake + 0.6, bx, by, 30, 260, '#FFD24A', 10, 0.4);
  const kw = gfIn(t, tWhy), kq = gfIn(t, tTake + 0.5);
  if (kw > 0.01) g += `<g transform="translate(910 190) scale(${f1(kw)})">${dzBrush(0, 40, '왜', 190, '#F4ECD8')}</g>`;
  if (kq > 0.01) g += `<g transform="translate(1090 190) scale(${f1(kq)})">${dzBrush(0, 40, '?', 190, '#FFD24A')}</g>`;
  const sh = gfShake(t, tTake + 0.6, 10, 0.3); return { g, cam: [960 + sh[0], 540 + sh[1], lerp(1, 1.04, emE(t, s0, L.t1))] }; };

/* h11: 마르크스의 돋보기로 온천장을 들여다본다(단면이 드러난다) */
// 온천장(우리가 그린 탑 모양 건물). sec = 단면으로 보이는 정도
function snTower(x, y, t, sec = 0, sign = true) { const F = [[430, 150, '#3A2A24', '#6E7A86', 'B1'], [360, 150, '#8A2A22', '#C8453A', '2F'], [290, 150, '#B8862E', '#F2C14A', 'TOP']]; let g = '', yy = y;
  g += `<rect x="${x - 250}" y="${y}" width="500" height="34" rx="8" fill="#2A1A14" ${snK(6)}/>`;
  F.forEach(([w, h, c1, c2, lab], i) => { yy -= h; const col = sec > 0.5 ? c2 : c1;
    g += `<rect x="${x - w / 2}" y="${yy}" width="${w}" height="${h}" rx="6" fill="${col}" ${snK(6)}/><path d="M${x - w / 2 - 30} ${yy} H${x + w / 2 + 30}" stroke="#141414" stroke-width="16" stroke-linecap="round"/><path d="M${x - w / 2 - 30} ${yy} H${x + w / 2 + 30}" stroke="#5A2A1E" stroke-width="8" stroke-linecap="round"/>`;
    if (sec > 0.5) { if (sec > 1.5) g += dzT(x + w / 2 + 70, yy + h / 2 + 14, lab, 40, c2, { w: 900 });
      if (i === 0) g += [-120, -30, 70, 150].map((dx, j) => emMini(x + dx, yy + h - 46 + 4 * Math.sin(t * 7 + j), 0.62, { col: '#55606C', face: 'none', arm: 0.2 + 0.2 * Math.sin(t * 7 + j) }) + `<circle cx="${f1(x + dx + 16)}" cy="${f1(yy + h - 96)}" r="11" fill="#141414"/>`).join('') + `<circle cx="${x - 180}" cy="${yy + h - 40}" r="34" fill="url(#snLamp)"/>`;
      if (i === 1) g += [-100, 0, 100].map((dx, j) => emMini(x + dx, yy + h - 46, 0.62, { col: '#F2D8D0', face: 'none', arm: -0.5 + 0.3 * Math.sin(t * 6 + j) })).join('');
      if (i === 2) g += `<rect x="${x - 34}" y="${yy + 52}" width="68" height="84" rx="10" fill="#7A1E1A" ${snK(5)}/><rect x="${x - 46}" y="${yy + 104}" width="92" height="20" rx="6" fill="#B8862E" ${snK(4)}/>` + [-90, 90].map(dx => `<circle cx="${x + dx}" cy="${yy + 40}" r="12" fill="#FFF3B0"/>`).join(''); }
    else g += Array.from({ length: 4 - i }, (_, j) => `<circle cx="${f1(x - w / 2 + (j + 0.5) * w / (4 - i))}" cy="${yy + h / 2 + 8}" r="26" fill="#FFB05A" ${snK(5)} opacity="${f1(0.8 + 0.2 * Math.sin(t * 3 + j + i))}"/>`).join(''); });
  g += `<path d="M${x - 70} ${yy} L${x} ${yy - 70} L${x + 70} ${yy} Z" fill="#5A2A1E" ${snK(6)}/>` + (sec > 0.5 || !sign ? '' : `<rect x="${x - 86}" y="${y - 96}" width="172" height="56" rx="10" fill="#F4ECD8" ${snK(5)}/>${dzT(x, y - 56, '온천장', 36, '#8A1A14')}`);
  return g; }
EM.snmarx = (t, lt, a) => { const s0 = emS0('snmarx'), L = emL1('h11');
  const tMx = dzAt('h11', ['칼', '마르', '철학'], 0.1), tGaze = dzAt('h11', ['시선'], 0.2), tLook = dzAt('h11', ['들여다', '들여'], 0.32), tMiya = dzAt('h11', ['미야자키', '미아', '미야'], 0.4), tYear = dzAt('h11', ['2001', '이천', '2천'], 0.5), tBub = dzAt('h11', ['거품'], 0.56), tBurst = dzAt('h11', ['붕괴'], 0.63), tCruel = dzAt('h11', ['잔인'], 0.8), tSat = dzAt('h11', ['풍자'], 0.86), tRev = dzAt('h11', ['드러', '그대로'], 0.93);
  const cold = emE(t, tCruel - 0.2, tRev + 0.3);
  let g = snRoom(t, 0.3 + 0.35 * cold);
  const TX = 1420, TY = 880, rev = emE(t, tRev - 0.1, tRev + 0.55), lk = emE(t, tLook - 0.1, tLook + 0.5), lr = lerp(lerp(96, 210, lk), 1900, rev * rev), lcx = lerp(735, TX, lk), lcy = lerp(615, 600, lk);
  g += snTower(TX, TY, t, 0, lk < 0.3);
  // 돋보기 속 = 단면
  const cid = 'snLens';
  if (t > tGaze - 0.2) g += `<clipPath id="${cid}"><circle cx="${f1(lcx)}" cy="${f1(lcy)}" r="${f1(lr)}"/></clipPath><g clip-path="url(#${cid})"><rect x="-400" y="-300" width="2720" height="1680" fill="#0C1626"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 130} -100 V1200" stroke="#6FE3FF" stroke-width="2" opacity=".07"/>`).join('')}${snTower(TX, TY, t, rev > 0.75 ? 2 : 1)}</g>` + (rev < 0.98 ? `<circle cx="${f1(lcx)}" cy="${f1(lcy)}" r="${f1(lr)}" fill="none" stroke="#F4ECD8" stroke-width="16" opacity="${f1(1 - rev)}"/><circle cx="${f1(lcx)}" cy="${f1(lcy)}" r="${f1(lr - 12)}" fill="none" stroke="#141414" stroke-width="6" opacity="${f1(1 - rev)}"/>` : '');
  // 제로
  const zx = 250, zy = 955, zs = 0.66; g += shadow(zx, zy + 2, 72 * zs, 0.35) + emZ({ t, seed: 8, x: zx, y: zy, s: zs, turn: 0.4, look: t < tLook ? [0.6, 0] : [0.9, -0.4], ex: emEx(t < tLook ? 'z멍' : t < tRev ? 'z의심' : 'z충격'), pose: A2.pose({}) });
  // 마르크스(고인 → 수염 난 스틱맨)
  const mk = gfIn(t, tMx - 0.2, 2.4, 0.5), mx = lerp(-260, 560, clamp(mk, 0, 1.04)), my = 955, ms = 0.9, up = emE(t, tGaze - 0.15, tGaze + 0.25) * (1 - rev), hR = [lerp(262, 330, up), lerp(380, 255, up)];
  if (mk > 0.01) { g += shadow(mx, my + 2, 90 * ms, 0.35) + snMarx({ t, seed: 9, x: mx, y: my, s: ms, turn: 0.4, look: [0.9, -0.2], ex: emEx('z진지'), pose: A2.pose({ hR }), headFx: SN_HAIR });
    const hx = mx + (hR[0] - 200) * ms, hy = my + (hR[1] - 560) * ms;
    if (up > 0.01 && rev < 0.5) { const ang = Math.atan2(lcy - hy, lcx - hx), ex2 = lcx - Math.cos(ang) * lr, ey2 = lcy - Math.sin(ang) * lr; g += `<path d="M${f1(hx)} ${f1(hy)} L${f1(lerp(hx, ex2, lk < 0.05 ? 1 : 1 - lk))} ${f1(lerp(hy, ey2, lk < 0.05 ? 1 : 1 - lk))}" stroke="#5A3A1E" stroke-width="16" stroke-linecap="round" opacity="${f1(up)}"/>`; }
    g += roChip(mx, my - 600 * ms, '칼 마르크스 · 19세기 철학자', gfIn(t, tMx + 0.25) * (1 - emE(t, tMiya - 0.3, tMiya)), { fs: 34 }); }
  // 감독(이름표만) · 2001 · 거품
  const kmi = gfIn(t, tMiya) * (1 - emE(t, tCruel - 0.3, tCruel)), ky = gfIn(t, tYear) * (1 - emE(t, tCruel - 0.3, tCruel));
  g += roChip(760, 210, '감독 미야자키 하야오', kmi, { fs: 40 }) + roChip(760, 300, '2001', ky, { fs: 52, bg: '#FFE14A' });
  const kb = gfIn(t, tBub), pop = clamp((t - tBurst) / 0.4, 0, 1), bxx = 930, byy = 560 - 60 * emE(t, tBub, tBurst);
  if (kb > 0.01 && pop <= 0) g += `<g transform="translate(${bxx} ${f1(byy)}) scale(${f1(kb * (1 + 0.04 * Math.sin(t * 9)))})"><circle r="96" fill="#BFEFFF" fill-opacity=".22" stroke="#EAF8FF" stroke-width="6"/><path d="M-56 -46 q20 -30 52 -34" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>${dzT(0, 30, '¥', 96, '#FFE9A0', { w: 900 })}</g>`;
  if (pop > 0 && pop < 1) g += Array.from({ length: 10 }, (_, i) => { const an = i * 0.628; return `<path d="M${f1(bxx + Math.cos(an) * (96 + 90 * pop))} ${f1(byy + Math.sin(an) * (96 + 90 * pop))} l${f1(Math.cos(an) * 26)} ${f1(Math.sin(an) * 26)}" stroke="#EAF8FF" stroke-width="7" stroke-linecap="round" opacity="${f1(1 - pop)}"/>`; }).join('');
  const kl = prog(t, tBurst + 0.05, tBurst + 0.7) * (1 - emE(t, tCruel - 0.3, tCruel));
  if (kl > 0.01) { const pts = [[820, 520], [880, 500], [930, 540], [980, 640], [1040, 700]]; let d = `M${pts[0][0]} ${pts[0][1]}`; const n = Math.max(1, Math.floor(prog(t, tBurst + 0.05, tBurst + 0.7) * (pts.length - 1) + 0.999)); for (let i = 1; i <= n; i++) d += ` L${pts[i][0]} ${pts[i][1]}`; g += `<path d="${d}" fill="none" stroke="#FF5A4A" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity="${f1(kl > 0 ? 1 - emE(t, tCruel - 0.3, tCruel) : 0)}"/>`; }
  if (t > tSat) g += `<g transform="translate(960 200) scale(${f1(gfIn(t, tSat))})">${dzBrush(0, 40, '풍자', 170, '#F4ECD8')}</g>`;
  const sh = gfShake(t, tBurst, 8, 0.25), sh2 = gfShake(t, tSat, 12, 0.3);
  return { g, cam: [lerp(960, 985, rev) + sh[0] + sh2[0], 540 + sh[1] + sh2[1], lerp(1, 1.04, rev)] }; };

/* h12: 제목 카드(채널 이름은 여기에만) */
EM.sntitle = (t, lt, a) => { const s0 = emS0('sntitle'), t1 = s0 + 0.35, t2 = s0 + 0.95, t3 = s0 + 1.55, t4 = s0 + 1.9;
  const ink = (tk, inner) => t < tk ? '' : `<g transform="translate(960 0) scale(${f1((1 + 0.35 * (1 - clamp((t - tk) / 0.12, 0, 1))) * 100) / 100}) translate(-960 0)" opacity="${f1(clamp((t - tk) / 0.08, 0, 1))}">${inner}</g>`;
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#0A0A0C"/><circle cx="960" cy="470" r="700" fill="url(#snRedG)" opacity=".16"/>` + ink(t1, dzBrush(960, 370, "유바바가 치히로의 '이름'부터", 100, '#F4ECD8')) + ink(t2, dzBrush(960, 560, '빼앗은 소름 돋는 이유', 138, '#F4ECD8'));
  if (t >= t3) g += dzT(960, 690, '『센과 치히로의 행방불명』 × 칼 마르크스', 46, '#D8C9A2', { serif: 1, w: 700, op: clamp((t - t3) / 0.3, 0, 1) });
  if (t >= t4) g += `<g transform="translate(1500 810) rotate(-4) scale(${f1((1 + 1.2 * (1 - clamp((t - t4) / 0.12, 0, 1))) * 100) / 100})"><rect x="-150" y="-46" width="300" height="88" rx="10" fill="#C8201B"/>${dzT(0, 16, '제로의 세계', 44, '#FFF6E0', { ls: 4 })}</g>`;
  const sh = [gfShake(t, t1, 10, 0.25), gfShake(t, t2, 14, 0.3)].reduce((p, q) => [p[0] + q[0], p[1] + q[1]], [0, 0]); return { g, cam: [960 + sh[0], 540 + sh[1], 1] }; };
