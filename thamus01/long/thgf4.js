/* 플라톤 편(글자와 기억) 34~51번: 손이 아는 번호(통화) + 엔딩(수리점 · 빈칸 카드).
   thgf3.js(사무실 무대 thOfficeSet · thSeatZ · thMindO) 뒤에 읽는다.
   번호는 화면에 '010'만 보이고 나머지는 ●. 숫자판의 어느 버튼이 켜지는지도 보여 주지 않는다(지어낸 번호라도 누군가의 진짜 번호일 수 있다). 가락도 지어낸 음. */
const TH_DEFS4 = `<defs>
<linearGradient id="thKWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6E2"/><stop offset="1" stop-color="#FBE9C6"/></linearGradient>
<linearGradient id="thKWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CDEBFA"/><stop offset="1" stop-color="#FFF4D0"/></linearGradient>
<linearGradient id="thSun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9C2"/><stop offset="1" stop-color="#FFCF9C"/></linearGradient>
<clipPath id="thPipC"><rect x="-180" y="-130" width="360" height="260" rx="30"/></clipPath>
<clipPath id="thFlC"><rect x="46" y="42" width="1828" height="856" rx="40"/></clipPath>
</defs>`;
/* ---------- 엄마 · 어린 제로 ---------- */
const TH_MHAIR = (() => { let h = ''; for (let i = 0; i < 9; i++) { const a = (198 + i * 18) * Math.PI / 180, x = 200 + Math.cos(a) * 108, y = 166 + Math.sin(a) * 102; h += `<circle cx="${f1(x)}" cy="${f1(y)}" r="34" fill="#5A4034" stroke="${INK}" stroke-width="6"/>`; }
  return h + `<path d="M92 168 Q92 70 200 60 Q308 70 308 168 Q262 118 200 122 Q138 118 92 168 Z" fill="#5A4034"/><path d="M118 132 q14 -18 30 -6 M176 112 q16 -14 30 0 M236 116 q16 -12 28 4" fill="none" stroke="#7A5A48" stroke-width="5" stroke-linecap="round"/>`; })();
const TH_MHAIR_Y = `<path d="M86 164 Q80 54 200 48 Q320 54 314 164 Q280 104 214 108 Q150 96 86 164 Z" fill="#3B2A20" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cx="318" cy="150" r="13" fill="#FF9BB0" stroke="${INK}" stroke-width="5"/>`;
const thMom = (o, young) => HALO(char(Object.assign({ goggles: 'none', vest: young ? '#FFC9B0' : '#B9A6E8', patch: false, tee: true, vshade: 'rgba(60,40,90,0.16)', lashes: true, dress: young ? '#8FB7E8' : '#F7E3C0', hairFront: young ? TH_MHAIR_Y : TH_MHAIR }, young ? { longHair: '#3B2A20' } : {}, mlHead('엄마', o))));
const TH_KHAT = `<path d="M86 132 Q90 40 200 36 Q310 40 314 132 Z" fill="#FFD84A" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M62 130 Q200 100 338 130 Q340 152 200 142 Q60 152 62 130 Z" fill="#FFC21A" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
const thKid = o => mlZ(Object.assign({ hairFront: TH_KHAT, hairBehind: `<rect x="112" y="286" width="176" height="136" rx="34" fill="#59B7F5" stroke="${INK}" stroke-width="7"/>` }, o), false);
P['th전화L'] = mlPose({ armL: [[148, 285], [108, 300], [96, 240]], hL: [94, 228] });
P['th국자'] = mlPose({ armL: [[148, 285], [108, 300], [96, 240]], hL: [94, 228], armR: [[252, 285], [298, 266], [324, 216]], hR: [332, 204] });
P['th국자손사래'] = mlPose({ armL: [[148, 285], [108, 300], [96, 240]], hL: [94, 228], armR: [[252, 285], [300, 322], [306, 256]], hR: [308, 244] });
P['th꼽기'] = mlPose({ armL: [[148, 285], [108, 300], [96, 240]], hL: [94, 228], armR: [[252, 285], [286, 330], [254, 300]], hR: [246, 292] });
const thPhoneBack = `<g transform="rotate(-12)"><rect x="-22" y="-40" width="44" height="80" rx="10" fill="#232A42" stroke="${INK}" stroke-width="6"/><circle cx="-8" cy="-26" r="5" fill="#3A4466" stroke="${INK}" stroke-width="3"/></g>`;
const thLadle = `<g transform="rotate(14)"><path d="M0 0 L78 10" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M0 0 L78 10" stroke="#C9965A" stroke-width="6" stroke-linecap="round"/><path d="M70 6 Q72 40 98 38 Q122 34 116 4 Z" fill="#AEB9CC" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/></g>`;
/* ---------- 부엌 무대 ---------- */
const TH_K = { GY: 900, CT: 706, MX: 1076 };
function thKitchenSet(t) {
  const { GY, CT } = TH_K;
  let wall = `<rect x="-300" y="-300" width="2520" height="1700" fill="url(#thKWall)"/><rect x="-300" y="430" width="2520" height="290" fill="#FDF0D2"/>` + Array.from({ length: 22 }, (_, i) => `<path d="M${-300 + i * 116} 430 V720" stroke="#EAD3A2" stroke-width="4"/>`).join('') + `<path d="M-300 430 H2220 M-300 526 H2220 M-300 622 H2220" stroke="#EAD3A2" stroke-width="4"/>`;
  wall += `<rect x="-300" y="${GY}" width="2520" height="600" fill="#E3C79A"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${-200 + i * 300} ${GY + 10} L${-330 + i * 330} ${GY + 400}" stroke="#CFAF7C" stroke-width="4" opacity=".6"/>`).join('');
  // 창(왼쪽) + 짧은 커튼
  wall += `<rect x="170" y="120" width="400" height="290" rx="10" fill="#EFE3C8" stroke="${INK}" stroke-width="9"/><rect x="194" y="144" width="352" height="242" fill="url(#thKWin)"/><path d="M370 144 V386 M194 265 H546" stroke="${INK}" stroke-width="6"/>` + `<path d="M160 110 H580 V178 Q545 204 510 178 Q475 204 440 178 Q405 204 370 178 Q335 204 300 178 Q265 204 230 178 Q195 204 160 178 Z" fill="#FFB7A0" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  // 선반(오른쪽 위): 양념 병 · 그릇
  wall += `<rect x="1330" y="286" width="470" height="18" rx="6" fill="#C9965A" stroke="${INK}" stroke-width="6"/>` + [[1380, '#E48A7A', 70], [1460, '#8FCFA8', 86], [1540, '#F2B63C', 64], [1640, '#B9A6E8', 78], [1730, '#7FA8D8', 60]].map(([x, c, h]) => `<rect x="${x - 26}" y="${286 - h}" width="52" height="${h}" rx="10" fill="${c}" stroke="${INK}" stroke-width="5"/><rect x="${x - 30}" y="${286 - h - 12}" width="60" height="16" rx="6" fill="#F7EBC6" stroke="${INK}" stroke-width="5"/>`).join('');
  // 조리대 + 가스레인지 + 냄비(김)
  let cab = `<rect x="-300" y="${CT + 36}" width="2520" height="${GY - CT - 36}" fill="#E9D3A6" stroke="${INK}" stroke-width="8"/>` + Array.from({ length: 9 }, (_, i) => `<rect x="${-240 + i * 280}" y="${CT + 62}" width="240" height="${GY - CT - 88}" rx="10" fill="none" stroke="#CDB07A" stroke-width="5"/><circle cx="${-40 + i * 280}" cy="${CT + 120}" r="7" fill="#B08F5E"/>`).join('') + `<rect x="-300" y="${CT}" width="2520" height="40" fill="#FBF3E2" stroke="${INK}" stroke-width="8"/>`;
  const px = 1280, st = (i) => { const u = (t * 0.5 + i * 0.33) % 1; return `<path d="M${px - 30 + i * 30} ${CT - 132 - u * 90} q14 -22 0 -44 q-14 -22 0 -44" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity="${thN(0.7 * Math.sin(Math.PI * u))}"/>`; };
  const pot = `<rect x="${px - 120}" y="${CT - 16}" width="240" height="22" rx="8" fill="#3A4152" stroke="${INK}" stroke-width="6"/><path d="M${px - 78} ${CT - 112} L${px - 70} ${CT - 18} L${px + 70} ${CT - 18} L${px + 78} ${CT - 112} Z" fill="#E0574F" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><ellipse cx="${px}" cy="${CT - 112}" rx="78" ry="16" fill="#F7C873" stroke="${INK}" stroke-width="7"/><path d="M${px - 78} ${CT - 80} h-22 M${px + 78} ${CT - 80} h22" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>` + st(0) + st(1) + st(2);
  const board = `<g transform="translate(650 ${CT + 4})"><rect x="-90" y="-16" width="180" height="20" rx="8" fill="#D9B98A" stroke="${INK}" stroke-width="6"/><circle cx="-34" cy="-30" r="20" fill="#7BDA7F" stroke="${INK}" stroke-width="5"/><circle cx="6" cy="-28" r="17" fill="#5FC46E" stroke="${INK}" stroke-width="5"/><rect x="30" y="-34" width="46" height="18" rx="9" fill="#FF9A55" stroke="${INK}" stroke-width="5"/></g>`;
  return { wall, cab, pot, board };
}
/* ---------- 통화 상대가 뜨는 작은 창(화면 좌표) ---------- */
function thPip(t, x, y, k, inner, bg, tag) { if (k <= 0.01) return '';
  return `<g transform="translate(${f1(x)} ${f1(y + Math.sin(t * 1.3) * 3)}) scale(${thN(k)})"><rect x="-196" y="-146" width="392" height="292" rx="44" fill="#1E2A4A" opacity=".2" transform="translate(0 10)"/><rect x="-196" y="-146" width="392" height="292" rx="44" fill="#fff" stroke="${INK}" stroke-width="8"/><g clip-path="url(#thPipC)"><rect x="-180" y="-130" width="360" height="260" fill="${bg}"/>${inner}</g><rect x="-180" y="-130" width="360" height="260" rx="30" fill="none" stroke="${INK}" stroke-width="6"/>` +
    `<g transform="translate(-150 -146)">${gfChip(tag, { size: 26, bg: '#EAF6FF' })}</g></g>`; }
/* ---------- 35번: 제로 시점의 책상 전화(화면 좌표). 숫자판 전체가 가락에 맞춰 은은하게 켜지고, 작은 창에는 010 뒤로 ●만 찍힌다 ---------- */
const TH_TUNE = [0.4, 0.59, 0.78, 1.16, 1.35, 1.54, 1.73, 2.11, 2.3, 2.49, 2.68];
function thKeypadPOV(t) {
  const l = thL('c35'), u = t - l.t0, nOn = TH_TUNE.filter(x => u >= x).length, last = nOn ? u - TH_TUNE[nOn - 1] : 9, pulse = Math.exp(-last * 7), z = 1 + 0.05 * gfK(0, 3.4, u);
  let s = `<rect x="-400" y="-300" width="2720" height="1700" fill="url(#thWood)"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M-400 ${-200 + i * 130} Q960 ${-240 + i * 130 + (i % 3) * 30} 2320 ${-190 + i * 130}" fill="none" stroke="#D2BA8C" stroke-width="5" opacity=".5"/>`).join('');
  // 꼬인 줄(왼쪽 위로: 수화기는 귀에 있다)
  let cord = 'M430 250'; for (let i = 0; i < 16; i++) cord += ` q${i % 2 ? -34 : 6} -22 -28 -34`; s += `<path d="${cord}" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="${cord}" fill="none" stroke="#3A4466" stroke-width="10" stroke-linecap="round"/>`;
  s += `<rect x="364" y="96" width="1192" height="1300" rx="70" fill="#1E2A4A" opacity=".2" transform="translate(14 18)"/><rect x="364" y="96" width="1192" height="1300" rx="70" fill="#4A5578" stroke="${INK}" stroke-width="12"/><rect x="398" y="130" width="1124" height="1240" rx="50" fill="#56628A"/>`;
  // 작은 창: 010 - ●●●● - ●●●●
  const chars = ['0', '1', '0', '●', '●', '●', '●', '●', '●', '●', '●'], xs = [548, 622, 696, 826, 898, 970, 1042, 1166, 1238, 1310, 1382];
  s += `<rect x="470" y="190" width="980" height="210" rx="26" fill="#BFD8C6" stroke="${INK}" stroke-width="10"/><rect x="486" y="206" width="948" height="24" rx="10" fill="#fff" opacity=".35"/>` + (nOn >= 3 ? gfT(761, 330, '-', 96, '#33405E', { wt: 800 }) : '') + (nOn >= 7 ? gfT(1104, 330, '-', 96, '#33405E', { wt: 800 }) : '');
  chars.forEach((ch, i) => { if (i < nOn) s += `<g transform="translate(${xs[i]} 300) scale(${thN(gfBeat(t, l.t0 + TH_TUNE[i], 0.28, 4, 9))})">${gfT(0, ch === '●' ? 26 : 36, ch, ch === '●' ? 74 : 104, '#1E2A4A', { wt: 800 })}</g>`; });
  // 숫자판(위 두 줄 반만 보인다): 버튼마다 따로 켜지지 않고 전체가 함께 은은하게 빛난다
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9']; keys.forEach((kk, i) => { const kx = 640 + (i % 3) * 320, ky = 560 + Math.floor(i / 3) * 190;
    s += `<rect x="${kx - 130}" y="${ky - 70}" width="260" height="150" rx="34" fill="#2C3552" stroke="${INK}" stroke-width="9" transform="translate(0 10)"/><rect x="${kx - 130}" y="${ky - 70}" width="260" height="140" rx="34" fill="${gfMix('#E4E9F5', '#FFF1B8', clamp(pulse, 0, 1))}" stroke="${INK}" stroke-width="9"/>` + gfT(kx, ky + 30, kk, 84, '#33405E', { wt: 800 }); });
  if (nOn) s += gfRing(t, l.t0 + TH_TUNE[nOn - 1], 960, 660, 60, 520, '#FFE27A', 16, 0.35) + `<rect x="398" y="460" width="1124" height="700" rx="50" fill="#FFE27A" opacity="${thN(0.16 * pulse)}"/>`;
  // 오른손: 숫자판 위에 떠 있기만 한다(누르지 않는다). 가락에 맞춰 살짝 까딱인다
  const hx = 1330 + Math.sin(u * 2.2) * 26, hy = 930 - 16 * pulse + Math.sin(u * 3.1) * 6;
  s += `<ellipse cx="${f1(hx - 30)}" cy="${f1(hy + 80)}" rx="130" ry="40" fill="#000" opacity=".1"/><path d="M${f1(hx + 640)} ${f1(hy + 560)} L${f1(hx + 110)} ${f1(hy + 96)}" fill="none" stroke="${INK}" stroke-width="214" stroke-linecap="round"/><path d="M${f1(hx + 640)} ${f1(hy + 560)} L${f1(hx + 110)} ${f1(hy + 96)}" fill="none" stroke="#3D4F7A" stroke-width="190" stroke-linecap="round"/><circle cx="${f1(hx)}" cy="${f1(hy)}" r="104" fill="#fff" stroke="${INK}" stroke-width="12"/><path d="M${f1(hx - 40)} ${f1(hy + 50)} Q${f1(hx + 10)} ${f1(hy + 74)} ${f1(hx + 56)} ${f1(hy + 34)}" fill="none" stroke="#C9D6E2" stroke-width="10" stroke-linecap="round"/>`;
  TH_TUNE.forEach((x, i) => { if (u >= x && u < x + 0.7) { const q = (u - x) / 0.7; s += `<g transform="translate(${f1(520 + (i * 173) % 880)} ${f1(150 - q * 90)}) scale(${thN(0.8 * Math.sin(Math.PI * q))})" opacity="${thN(1 - q)}">${gfIcon('note')}</g>`; } });
  s = `<g transform="translate(960 540) scale(${thN(z)}) translate(-960 -540)">${s}</g>` + gfxGrade('warm', 0.2 + 0.12 * gfK(0.4, 2.7, u)) + gfxVignette(0.46);
  return gfxScreen(gfDefs() + TH_DEFS + TH_DEFS3 + TH_DEFS4 + s + thMindO(t, {}));
}
/* ---------- 37번: 회상(노을빛 틀). 현관에서 엄마가 어린 제로의 가방 이름표를 짚는다 ---------- */
function thMomFlash(t) {
  const l = thL('c37'), tNum = thAt('c37', ['번호', '이'], 0.5), kIn = thS(t, l.t0 - 0.5, 0.35) * (1 - thS(t, l.t1 + 0.45, 0.35)), mv = gfxVoice(t, 'O');
  let s = `<rect x="-40" y="-40" width="2000" height="1160" fill="url(#thSun)"/><rect x="-40" y="-40" width="2000" height="1160" fill="url(#gfDots)" opacity=".35"/>`;
  // 현관: 문(오른쪽) · 신발장 · 바닥 단
  s += `<rect x="1380" y="150" width="330" height="700" rx="12" fill="#E9B98A" stroke="${INK}" stroke-width="10"/><rect x="1414" y="190" width="262" height="280" rx="8" fill="#F6D2A8" stroke="${INK}" stroke-width="6"/><circle cx="1426" cy="560" r="18" fill="#F2B63C" stroke="${INK}" stroke-width="6"/>` + `<rect x="150" y="560" width="330" height="290" rx="12" fill="#D9A877" stroke="${INK}" stroke-width="9"/><path d="M150 700 H480" stroke="${INK}" stroke-width="6"/><rect x="190" y="640" width="70" height="40" rx="14" fill="#E0574F" stroke="${INK}" stroke-width="5"/><rect x="290" y="646" width="80" height="34" rx="14" fill="#59B7F5" stroke="${INK}" stroke-width="5"/>` + `<rect x="-40" y="850" width="2000" height="300" fill="#EFC89A"/><path d="M-40 850 H1960" stroke="${INK}" stroke-width="8"/>`;
  const kid = thKid({ x: 760, y: 852, s: 0.64, t, pose: P['서기'], ex: gfxFace('thkd', 'z기본', t, null), look: [0.8, -0.5], turn: 0.5, noMark: true, talk: 0 });
  const mom = thMom({ x: 1130, y: 1010, s: 1.0, t, pose: actPose([[0, '서기'], [tNum - 0.25, 'ml가리킴L', { f: 3, z: 0.6 }]], t), ex: gfxFace('thmy', 'z빵긋', t, 'O', { brow: 4 }), look: [-0.8, 0.35], turn: -0.5, headDy: mv ? -5 * mv.e : 0, noMark: true }, true);
  // 가방 안쪽 이름표(번호는 ●)
  const kT = gfIn(t, tNum, 3.2, 0.45);
  const tag = kT > 0.01 ? `<path d="M700 640 L640 470" stroke="${INK}" stroke-width="5" stroke-dasharray="10 9"/><g transform="translate(600 400) rotate(-4) scale(${thN(kT)})">` + gfPanel(430, 150, { bg: '#FFFDF4', r: 22 }) + gfT(-176, -18, '이름', 28, '#8A93A6', { anchor: 'start' }) + gfT(-96, -16, '제로', 38, GFC.navy, { anchor: 'start' }) + gfT(-176, 44, '전화', 28, '#8A93A6', { anchor: 'start' }) + gfT(-96, 46, '010-●●●●-●●●●', 34, '#C98A12', { anchor: 'start' }) + `</g>` + gfStarBurst(t, tNum, 600, 400, { n: 6, r0: 30, r1: 150, size: 13 }) : '';
  const dots = t > tNum + 0.5 ? [0, 1, 2].map(i => `<circle cx="${800 + i * 26}" cy="${560 - i * 10}" r="${thN(7 * (0.5 + 0.5 * Math.sin(t * 9 - i)))}" fill="#C98A12"/>`).join('') : '';      // 어린 제로가 따라 왼다(입 모양 대신 점)
  s = `<g transform="translate(960 620) scale(1.26) translate(-960 -690)">` + s + shadow(760, 854, 70, 0.16) + kid + mom + tag + dots + `</g>`;
  const frame = `<rect x="34" y="30" width="1852" height="880" rx="46" fill="none" stroke="#fff" stroke-width="22"/><rect x="34" y="30" width="1852" height="880" rx="46" fill="none" stroke="${INK}" stroke-width="6"/>`;
  return mlOp(kIn, `<rect x="-40" y="-40" width="2000" height="1160" fill="#FFF3DC"/><g clip-path="url(#thFlC)">${s}</g>` + gfxGrade('old', 0.3) + frame);
}

/* ---------- 34~44번: 사무실의 제로 ↔ 부엌의 엄마 ----------
   말하는 쪽을 화면 가득, 듣는 쪽은 왼쪽 위 작은 창. 제로는 수화기를 왼손에(화면 왼쪽), 엄마는 폰 뒷면만 보인다. */
function thcallScene(T, lt, a) {
  const { GY, DT, ZX, ZY, MX, PHX } = TH_O, c = thCur(T), id = c.id[0] === 'c' ? c.id : 'c34', n = parseInt(id.slice(1)) || 34, t = T, L = k => thL('c' + k);
  if (n === 35) return thKeypadPOV(t);
  const c34 = L(34), c36 = L(36), c37 = L(37), c38 = L(38), c39 = L(39), c40 = L(40), c41 = L(41), c42 = L(42), c43 = L(43), c44 = L(44), f45 = thL('f45');
  const tHa = thAt('c34', '하나도', 0.1), tJe = thAt('c34', '제로는', 0.45), tSu = thAt('c34', ['수화기', '수학'], 0.77), tGw = thAt('c36', ['귀띔', '귀'], 0.21), tAn = thAt('c36', ['안에', '적혀'], 0.72);
  const tR1 = c38.t0 - 1.5, tR2 = c38.t0 - 0.8, tMun = thAt('c39', '문자', 0.76), tBap = thAt('c39', ['먹었어', '밥'], 0.89), tYong = thAt('c40', '용케', 0.64), tEom = thAt('c41', '엄마도', 0.59), tGil = thAt('c42', ['기르', '길', '내가'], 0.6), tO = thAt('c43', '오늘', 0.52), tDa = thAt('c44', ['다음', '그'], 0.5);
  const kitchen = n === 40 || n === 42 || n === 44, onCall = t >= c38.t0 - 0.25;
  const zv = gfxVoice(t, 'Z'), ov = gfxVoice(t, 'O'), jv = gfxVoice(t, 'J');
  const gold = t >= tGw + 0.2 ? thS(t, tGw + 0.2, 0.6) : 0, hudO = { gold, noFaint: false, shake: n === 34 ? tHa + 0.2 : null };
  // 44번 뒤: 제로가 번호를 불러 주고(소리는 가락만), 엄마 머리 위 칸에 금빛 점이 하나씩 켜진다
  const mDots = n === 44 ? Math.min(11, (t >= c44.t0 + 0.05 ? 1 : 0) + (t >= c44.t0 + 0.4 ? 1 : 0) + (t >= c44.t0 + 0.75 ? 1 : 0) + Math.max(0, Math.floor((t - (c44.t1 + 0.35)) / 0.26) + 1) * (t >= c44.t1 + 0.35 ? 1 : 0)) : 0;
  const dictate = n === 44 && t >= c44.t1 + 0.3;
  /* --- 작은 창에 들어갈 상대 --- */
  const momIn = () => `<rect x="-180" y="20" width="360" height="110" fill="#FDF0D2"/><path d="M-180 20 H180 M-90 20 V130 M0 20 V130 M90 20 V130" stroke="#EAD3A2" stroke-width="4"/>` + thMom({ x: 10, y: 268, s: 0.72, t, pose: P['th전화L'], holdL: thPhoneBack, ex: gfxFace('thmp', n === 41 && t > tEom ? 'z멍' : n === 43 ? 'z빵긋' : n === 38 ? 'z기본' : 'z빵긋', t, 'O', { brow: 4 }), look: [-0.5, 0.05], turn: -0.3, headDy: ov ? -4 * ov.e : actNod(t, tBap + 0.3, 2, 6, 0.4), noMark: true });
  const zeroIn = () => thSeatZ({ x: -6, y: 268, s: 0.72, t, pose: P['th수화기'], holdL: thReceiver(), ex: dictate ? fEx(Math.floor(t * 5) % 2 ? 'th말하려' : 'z기본') : gfxFace('thzp', n === 42 ? 'z히죽' : n === 40 ? 'z민망' : 'z기본', t, 'Z'), look: [0.5, 0.05], turn: 0.3, noMark: true });
  const pipK = onCall ? gfIn(t, c38.t0 - 0.25, 3.2, 0.45) : 0;
  let hud = '', frame;
  if (!kitchen) {
    /* --- 사무실 --- */
    const cuts = [[c34.t0 - 0.15, { x: 950, y: 566, z: 1.45 }, c36.t0 - 0.15, 1.05], [c36.t0 - 0.15, { x: 950, y: 548, z: 1.7 }, tAn - 0.14, 1.04], [tAn - 0.14, { x: 960, y: 584, z: 2.02 }, c37.t0 - 0.5, 1.04], [c37.t0 - 0.5, { x: 940, y: 566, z: 1.52 }, c39.t0 - 0.15, 1.04], [c39.t0 - 0.15, { x: 900, y: 586, z: 2.0 }, tMun - 0.5, 1.03], [tMun - 0.5, { x: 870, y: 576, z: 1.72 }, c40.t0 - 0.15, 1.04],
      [c41.t0 - 0.15, { x: 930, y: 612, z: 2.2 }, tEom - 0.14, 1.03], [tEom - 0.14, { x: 900, y: 580, z: 1.95 }, c42.t0 - 0.15, 1.03], [c43.t0 - 0.15, { x: 930, y: 606, z: 1.72 }, c44.t0 - 0.15, 1.04]], keys = [];
    cuts.forEach(([t0, cm, t1, push]) => { keys.push([t0, Object.assign({ r: 0, f: 1, p: 0 }, cm), { ease: 'cut' }]); keys.push([t0 + 0.02, { z: cm.z * push, y: cm.y - 3 }, { d: Math.max(0.3, t1 - t0), ease: 'lin' }]); });
    const cam = gfxShake(gfxDrift(gfxCam(keys, t), t, 3, 4), t, [[tGw + 0.25, 6, 0.25]]);
    const mood = gfxMood(t, [[c34.t0, 0.05, 1.0], [tGw + 0.2, 0.4, 1.6]]);
    const held = t >= tSu, eyeUp = n === 34 && t >= tHa && t < tJe - 0.1, palm = n === 41 && t < tEom - 0.1, pocket = n === 43 && t >= tO - 0.15;
    const zBase = n === 34 ? (eyeUp ? 'z멍' : 'z기본') : n === 36 ? (t > tGw ? 'z당황' : 'z멍') : n <= 38 ? 'z멍' : n === 39 ? (t > tMun - 0.3 ? 'z민망' : 'z빵긋') : n === 41 ? (t > tEom ? 'z빵긋' : 'z기본') : 'z히죽';
    const zPose = actPose([[0, '서기'], [tSu - 0.25, 'th수화기', { f: 3, z: 0.6 }], [c41.t0 - 0.1, Object.assign({}, P['th수화기'], { armR: P['th손바닥'].armR, hR: P['th손바닥'].hR }), { f: 3, z: 0.6 }], [tEom - 0.15, 'th수화기', { f: 2.6, z: 0.7 }], [tO - 0.2, Object.assign({}, P['th수화기'], { armR: P['th주머니'].armR, hR: P['th주머니'].hR }), { f: 3.2, z: 0.55 }]], t);
    const zta = gfxTalkAct(t, 'Z', 2), pat = pocket ? actHit(t, tO, 0.03, 6, 7).sy * actHit(t, tO + 0.28, 0.03, 6, 7).sy : 1;
    const zA = eyeUp ? { look: [0.25, -0.95], turn: 0.1, tilt: -3, headDy: -4 } : n === 34 ? { look: t < tHa ? [0.3, -0.2] : [-0.75, 0.7], turn: t < tHa ? 0.2 : -0.35, tilt: 0, headDy: t >= tJe ? 6 : 0 } : palm ? { look: [0.5, 0.85], turn: 0.3, tilt: 5, headDy: 8 } : n === 36 ? { look: t > tAn ? [0.2, 0.8] : [0.6, -0.7], turn: 0.25, tilt: 0, headDy: 0 } : { look: [-0.35, 0.15], turn: -0.22, tilt: zv ? 0 : -3, headDy: 0 };
    const zero = thSeatZ(Object.assign({ t, pose: zPose, holdL: held ? thReceiver() : null }, zA, { headDy: (zA.headDy || 0) + (zta.headDy || 0), ex: gfxFace('thzc', zBase, t, 'Z'), sy: zta.sy * pat, light: 1 }));
    // 저장이: 모니터 위 → (36번) 제로 머리로 가서 쪽지를 떼려다 못 뗀다 → 가슴을 가리킨다 → 모니터 위로
    const J0 = [MX + 4, DT - 156], J1 = [ZX + 150, ZY - 470], kGo = n === 36 ? thS(t, c36.t0 - 0.3, 0.4) * (1 - thS(t, c36.t1 + 0.2, 0.4)) : 0, tug = n === 36 && t < tGw ? Math.sin((t - c36.t0) * 13) * 7 * (t > c36.t0 ? 1 : 0) : 0;
    const jx = lerp(J0[0], J1[0], kGo) + tug, jy = lerp(J0[1], J1[1], kGo) - Math.sin(Math.PI * kGo) * 40 * (kGo < 1 ? 1 : 0);
    const sav = thJ(jx, jy, 0.86, { t, look: n === 36 ? (t > tAn ? [-0.7, 0.8] : [-0.8, 0.5]) : n === 43 && t > tO ? [0.8, -0.6] : [-0.85, 0.1], talk: jv ? jv.e : 0, ex: n === 36 ? (t > tAn ? 'on' : t > tGw ? 'shock' : 'on') : n === 34 && t > tSu ? 'shock' : n >= 39 ? 'proud' : 'on', arm: n === 36 ? 'aim' : 'down', aim: t > tAn ? [-0.75, 1] : [-1, 0.45] });
    // 떼어지지 않는 쪽지(금빛): 36번, 제로 머리 위
    let note = ''; if (n === 36) { const kN = gfIn(t, c36.t0 - 0.05, 3.2, 0.45) * (1 - thS(t, c36.t1 + 0.1, 0.3)), g = thS(t, tGw, 0.5);
      note = `<g transform="translate(${f1(ZX + 44 + tug * 0.5)} ${f1(ZY - 520)}) rotate(${f1(8 + tug * 0.6)}) scale(${thN(1.3 * kN)})"><rect x="-27" y="-33" width="54" height="66" rx="11" fill="${gfMix('#CFE9FF', '#FFE27A', g)}" stroke="${g > 0.5 ? '#C98A12' : INK}" stroke-width="5"/>` + [[-12, -16], [0, -16], [12, -16], [-15, 0], [-5, 0], [5, 0], [15, 0], [-15, 16], [-5, 16], [5, 16], [15, 16]].map(([px, py]) => `<circle cx="${px}" cy="${py}" r="4.2" fill="${gfMix('#6FA8DC', '#C98A12', g)}"/>`).join('') + `</g>` + gfStarBurst(t, tGw + 0.1, ZX + 44, ZY - 520, { n: 7, r0: 30, r1: 150, size: 14, cols: ['#FFD84A', '#fff', '#FFC21A'] }); }
    const chest = n >= 36 && t >= tAn ? gfxGlow(ZX, ZY - 262, 150, '#FFD84A', 0.5 * thS(t, tAn, 0.5) * (n === 36 ? 1 : 0.35)) : '';
    // 39번: 아까 못 본 문자(4번) → "밥 먹었어"에 ✓
    let msg = ''; if (n === 39 && t >= tMun) { const k = gfIn(t, tMun, 3.4, 0.45), kc = t >= tBap ? gfIn(t, tBap, 3.4, 0.4) : 0;
      msg = `<g transform="translate(262 522) rotate(-3) scale(${thN(0.98 * k)})"><rect x="-158" y="-62" width="316" height="124" rx="26" fill="#1E2A4A" opacity=".16" transform="translate(6 8)"/><rect x="-158" y="-62" width="316" height="124" rx="26" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cx="-110" cy="0" r="30" fill="#3DDBB4" stroke="${INK}" stroke-width="5"/><path d="M-124 -8 h28 v16 h-14 l-8 8 v-8 h-6 Z" fill="#fff"/>` + gfT(-66, -8, '엄마', 34, GFC.navy, { anchor: 'start' }) + gfT(-66, 36, '밥은?', 38, '#33405E', { anchor: 'start' }) + (kc > 0.01 ? `<g transform="translate(140 -52) scale(${thN(kc)})"><circle r="30" fill="#34C98E" stroke="${INK}" stroke-width="6"/><path d="M-13 0 l10 10 l17 -20" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>` : '') + `</g>` + gfStarBurst(t, tBap, 400, 470, { n: 5, r0: 16, r1: 90, size: 11 }); }
    // 41번: 손바닥에 비치는 금빛 점 열한 개
    let palmDots = ''; if (palm) { const k = thS(t, c41.t0 + 0.25, 0.5), hx = ZX + 102, hy = ZY - 250; palmDots = gfxGlow(hx, hy, 90, '#FFD84A', 0.5 * k) + `<g transform="translate(${hx} ${hy - 6}) scale(${thN(1.5 * k)})" opacity="${thN(k)}">` + [[-12, -16], [0, -16], [12, -16], [-15, 0], [-5, 0], [5, 0], [15, 0], [-15, 16], [-5, 16], [5, 16], [15, 16]].map(([px, py], i) => `<circle cx="${px}" cy="${py - 40}" r="${thN(4.4 * (0.8 + 0.2 * Math.sin(t * 6 - i)))}" fill="#E09A12"/>`).join('') + `</g>`; }
    const set = thOfficeSet(t, { off: held });
    const em = gfEmote(t, tHa + 0.2, ZX + 150, ZY - 540, 'q', { hold: 1.1, s: 0.85 }) + gfEmote(t, tSu + 0.45, MX + 100, DT - 300, 'bang', { hold: 0.9, s: 0.8 }) + gfEmote(t, tR1, PHX - 20, DT - 150, 'note', { hold: 0.5, s: 0.7 }) + gfEmote(t, tR2, PHX - 20, DT - 150, 'note', { hold: 0.5, s: 0.7 }) + gfEmote(t, tO + 0.5, MX + 96, DT - 300, 'note', { hold: 1.2, s: 0.8 }) + gfEmote(t, tEom + 0.3, ZX + 150, ZY - 540, 'heart', { hold: 1.2, s: 0.8 });
    const lit = set.plant + zero + set.desk + set.papers + set.base + set.cradle + set.mug + thDeskBook(1) + thDeskHands(pocket || palm ? '' : 'R') + set.mon;
    hud = (n === 34 ? mlOp(1 - thS(t, c34.t1 - 0.4, 0.3), gfChipAt(t, c34.t0 + 0.1, 190, 96, '오후 2:40', { size: 34, icon: 'clock' })) : '') + thMindO(t, hudO) + (onCall && n !== 37 ? thPip(t, 250, 262, pipK, momIn(), '#FFF3DA', '엄마') + msg : '');
    if (t >= c37.t0 - 0.5 && t < c37.t1 + 0.85) hud += thMomFlash(t);
    frame = { cam, defs: gfDefs() + TH_DEFS + TH_DEFS3 + TH_DEFS4 + gfxDefs({ shadow: '#4A4233', lights: [{ id: 'thLo', amb: '#D8D2C6', key: { x: gfxProj(cam, 1800, 300)[0], y: gfxProj(cam, 1800, 300)[1], z: 820 * cam.z, col: '#FFF3D6', k: 0.62 * mood.light }, rim: { dx: 6, dy: -3, col: '#FFF6E0', k: 0.55 }, bump: 5, relief: 7 }] }),
      far: [[0.94, set.wall, { fd: 0.5 }]], lit: [[lit, 1]], light: 'thLo', glow: chest + sav + note + palmDots + em, grade: gfxGrade('warm', 0.18 + 0.14 * gold), mood: mood.over, vig: gfxVignette(0.34), hud };
  } else {
    /* --- 부엌 --- */
    const K = TH_K, MMX = K.MX, keys = [];
    [[c40.t0 - 0.15, { x: 1090, y: 548, z: 1.62 }, c41.t0 - 0.15, 1.04], [c42.t0 - 0.15, { x: 1040, y: 536, z: 1.86 }, c43.t0 - 0.15, 1.04], [c44.t0 - 0.15, { x: 1030, y: 500, z: 1.66 }, f45.t0 - 0.15, 1.06]].forEach(([t0, cm, t1, push]) => { keys.push([t0, Object.assign({ r: 0, f: 1, p: 0 }, cm), { ease: 'cut' }]); keys.push([t0 + 0.02, { z: cm.z * push, y: cm.y - 3 }, { d: Math.max(0.3, t1 - t0), ease: 'lin' }]); });
    const cam = gfxDrift(gfxCam(keys, t), t, 3, 4), mta = gfxTalkAct(t, 'O', 4);
    const tFull = c44.t1 + 0.35 + 7 * 0.26, mBase = n === 40 ? 'z빵긋' : n === 42 ? 'z빵긋' : (t < c44.t1 + 0.2 ? 'z기본' : t >= tFull + 0.08 ? 'z빵긋' : 'z멍');
    const mPose = n === 44 ? actPose([[0, 'th국자'], [c44.t0 - 0.05, 'th꼽기', { f: 3, z: 0.6 }]], t) : n === 42 ? actPose([[0, 'th국자'], [tGil - 0.5, 'th국자손사래', { f: 3.6, z: 0.5 }], [c42.t1 + 0.1, 'th국자', { f: 2.6, z: 0.7 }]], t) : P['th국자'];
    const wave = n === 42 && t > tGil - 0.4 && t < c42.t1 ? Math.sin(t * 16) * 10 : 0, stir = n === 40 ? Math.sin(t * 4.2) * 8 : 0;
    const mom = thMom({ x: MMX, y: K.GY, s: 1, t, pose: mPose, holdL: thPhoneBack, holdR: n === 44 ? null : `<g transform="rotate(${f1((n === 42 && t > tGil - 0.5 && t < c42.t1 + 0.1 ? -60 : 26) + wave + stir)})">${thLadle}</g>`, ex: gfxFace('thmk', mBase, t, 'O', { brow: 4 }), look: n === 44 && t > c44.t1 ? [0.3, -0.7] : [-0.6, 0.1], turn: -0.28, tilt: mta.tilt + (n === 42 ? 4 : 0), headDy: mta.headDy, sy: mta.sy, light: -1 });
    const set = thKitchenSet(t), laid = n === 44 ? `<g transform="translate(${MMX + 150} ${K.CT - 8}) rotate(-8)">${thLadle}</g>` : '';
    // 엄마 머리 위의 작은 칸: 공 · 일 · 공에서 점 셋, 그다음은 제로가 불러 주는 대로 하나씩
    let slot = ''; if (n === 44) { const k = gfIn(t, c44.t0 - 0.05, 3.2, 0.45), sx = MMX + 190, sy = K.GY - 600;
      slot = `<circle cx="${MMX + 104}" cy="${K.GY - 520}" r="9" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="${MMX + 136}" cy="${K.GY - 548}" r="13" fill="#fff" stroke="${INK}" stroke-width="5"/><g transform="translate(${sx} ${sy}) scale(${thN(k)})">` + gfPanel(210, 170, { head: '머릿속', headBg: '#FFE98A', headSize: 26, r: 26 }) + `<rect x="-56" y="-52" width="112" height="118" rx="16" fill="#FFF8E0" stroke="#C98A12" stroke-width="4" stroke-dasharray="${mDots >= 11 ? '0' : '8 6'}"/>` +
        [[-22, -22], [0, -22], [22, -22], [-30, 6], [-10, 6], [10, 6], [30, 6], [-30, 34], [-10, 34], [10, 34], [30, 34]].map(([px, py], i) => `<circle cx="${px}" cy="${py}" r="${i < mDots ? 8 : 6}" fill="${i < mDots ? '#E09A12' : '#EADFC2'}"/>`).join('') + `</g>` + gfStarBurst(t, tFull, sx, sy + 8, { n: 7, r0: 40, r1: 170, size: 13 }); }
    const em = gfEmote(t, tYong + 0.1, MMX + 160, K.GY - 560, 'note', { hold: 1.2, s: 0.8 }) + gfEmote(t, c44.t1 + 0.05, MMX - 150, K.GY - 540, 'q', { hold: 0.9, s: 0.8 });
    hud = thPip(t, 250, 262, 1, zeroIn(), '#EDE6D8', '제로');
    frame = { cam, defs: gfDefs() + TH_DEFS + TH_DEFS3 + TH_DEFS4 + gfxDefs({ shadow: '#5A4426', lights: [{ id: 'thLk', amb: '#E2D6BE', key: { x: gfxProj(cam, 370, 260)[0], y: gfxProj(cam, 370, 260)[1], z: 820 * cam.z, col: '#FFF1CC', k: 0.66 }, rim: { dx: -6, dy: -3, col: '#FFF4D6', k: 0.55 }, bump: 5, relief: 7 }] }),
      far: [[0.94, set.wall, { fd: 0.5 }]], lit: [[set.cab + set.board + laid + shadow(MMX, K.GY + 2, 110, 0.22) + mom + set.pot, 1]], light: 'thLk', glow: slot + em, grade: gfxGrade('warm', 0.3), vig: gfxVignette(0.34), hud };
  }
  return gfxCompose(frame);
}

/* ---------- 45~51번: 엔딩 ----------
   45 파피루스의 먹그림(8번의 그림으로 돌아온다): 이야기꾼의 손에서 나온 금빛 말이 두루마리를 지나쳐 듣는 이의 가슴에 적힌다
   46 사무실: 수화기를 내려놓는 제로, 가슴 안의 금빛 점 열한 개 → [기억 1]
   47~49 수리점(오후 3:10): 폰이 켜지고 쪽지가 저장이 바구니로 돌아온다 → "지워졌다 치고" → 머릿속 둘째 칸에 새 점
   50~51 빈칸 카드(1번의 접수증과 같은 종이) */
const TH_DOT11 = [[-12, -16], [0, -16], [12, -16], [-15, 0], [-5, 0], [5, 0], [15, 0], [-15, 16], [-5, 16], [5, 16], [15, 16]];
function thendScene(T, lt, a) {
  const c = thCur(T), id = c.id[0] === 'f' ? c.id : 'f45', n = parseInt(id.slice(1)) || 45, t = T, L = k => thL('f' + k);
  const f45 = L(45), f46 = L(46), f47 = L(47), f48 = L(48), f49 = L(49), f50 = L(50), f51 = L(51);
  /* --- 45번: 먹그림 --- */
  if (n === 45) { const tSo = thAt('f45', '소크라테스', 0.15), tGeul = thAt('f45', '글자보다', 0.44), tMa = thAt('f45', ['마음에', '사람의'], 0.79), ink = '#5A3A1E', kIn = thS(t, f45.t0 - 0.2, 0.5);
    const kg = clamp((t - tMa) / 1.0, 0, 1), kS = gfIn(t, tGeul, 3.2, 0.45), kd = thS(t, tMa + 0.8, 0.5), arm = thS(t, tSo, 0.4);
    const sk = `<g fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M1012 624 Q1008 596 1014 574 M1014 580 Q992 566 996 548 Q1000 532 1016 536 Q1024 522 1040 530 Q1054 536 1046 554 Q1052 570 1032 574 Q1022 580 1014 574"/>` +
      `<path d="M1088 624 V598 M1088 606 L1078 618 M1088 604 L${f1(1104 + 2 * arm)} ${f1(592 - 6 * arm)} M1088 598 m-9 -9 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0"/><path d="M1140 624 Q1136 612 1144 606 M1144 606 L1158 612 L1166 624 M1144 606 m-8 -8 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0"/></g>`;
    const roll = kS > 0.01 ? `<g transform="translate(1119 617) scale(${thN(kS)})" opacity="${thN(1 - 0.5 * kd)}"><rect x="-10" y="-5" width="20" height="10" rx="5" fill="#F7EBC6" stroke="${ink}" stroke-width="2"/><path d="M-4 -2 h9 M-4 2 h6" stroke="${ink}" stroke-width="1.2"/></g>` : '';
    const gp = 'M1106 586 Q1124 552 1149 604';
    const gold = kg > 0 ? `<path d="${gp}" fill="none" stroke="#FFE27A" stroke-width="7" stroke-linecap="round" opacity=".45" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${thN(1 - kg)}"/><path d="${gp}" fill="none" stroke="#E09A12" stroke-width="2.6" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${thN(1 - kg)}"/>` : '';
    const heart = kd > 0.01 ? `<circle cx="1150" cy="611" r="${f1(9 * kd + Math.sin(t * 5) * 0.8)}" fill="#FFE27A" opacity=".55"/>` + [[1147, 609], [1150, 612], [1153, 609]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${thN(1.5 * kd)}" fill="#E09A12"/>`).join('') : '';
    const paper = `<g transform="translate(960 590) scale(5.3) translate(-1094 -596)">${thPapySheet()}${sk}<path d="M990 624 H1180" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>${roll}${gold}${heart}</g>`;
    const tw = kd > 0.3 ? gfTwinkle(t, 1190, 560, 22, 1, '#FFD84A') + gfTwinkle(t, 1330, 600, 16, 3, '#FFD84A') + gfTwinkle(t, 1280, 720, 14, 2, '#fff') : '';
    return gfxScreen(gfDefs() + TH_DEFS + TH_DEFS2 + TH_DEFS3 + TH_DEFS4 + mlOp(kIn, paper + gfxGrade('gold', 0.5) + tw + gfxVignette(0.42) + gfChipAt(t, f45.t0 + 0.3, 326, 96, '플라톤 『파이드로스』', { size: 34, icon: 'book' }))); }
  /* --- 50~51번: 빈칸 카드(접수증의 그 칸) --- */
  if (n >= 50) { const u = t - f50.t0, F = TH_FORM, kIn = thS(t, f50.t0 - 0.2, 0.5), tNu = thAt('f51', '누구의', 0.57), z = 1.5 + 0.1 * gfK(0, 9, u), cx = 1040, cy = 606, blink = 0.35 + 0.35 * Math.sin(t * 6);
    const row = (y, label, val) => `<text x="470" y="${y + 14}" font-family="${FONT}" font-weight="800" font-size="36" fill="#9AA3B5">${label}</text><path d="M800 ${y + 26} H1450" stroke="#D5DAE4" stroke-width="4"/>` + (val ? `<text x="820" y="${y + 12}" font-family="${FONT}" font-weight="800" font-size="46" fill="#9AA6C8" transform="rotate(-2 820 ${y})">${val}</text>` : '');
    let paper = `<rect x="-400" y="-300" width="2720" height="1700" fill="url(#thWood)"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M-400 ${-200 + i * 130} Q960 ${-240 + i * 130 + (i % 3) * 30} 2320 ${-190 + i * 130}" fill="none" stroke="#D2BA8C" stroke-width="5" opacity=".5"/>`).join('');
    paper += `<rect x="352" y="48" width="1216" height="1150" rx="34" fill="#66758C" stroke="${INK}" stroke-width="12"/><rect x="404" y="112" width="1112" height="1040" rx="10" fill="#FFFDF4" stroke="${INK}" stroke-width="7"/>` + row(F.rows[0], '이름', '제로') + row(F.rows[1], '증상', '화면이 자꾸 꺼짐');
    paper += `<rect x="446" y="${F.rows[2] - 60}" width="1028" height="138" rx="18" fill="#FFE98A" opacity="${thN(0.6 * (0.85 + 0.15 * Math.sin(t * 5)))}"/><text x="470" y="${F.rows[2] - 6}" font-family="${FONT}" font-weight="900" font-size="36" fill="${GFC.navy}">내가 외우는</text><text x="470" y="${F.rows[2] + 38}" font-family="${FONT}" font-weight="900" font-size="36" fill="${GFC.navy}">번호</text>`;
    paper += `<rect x="784" y="${F.by - 62}" width="262" height="70" rx="10" fill="#6C8CFF" opacity="${thN(blink * 0.4)}"/><path d="M790 ${F.by} H1040" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><text x="1062" y="${F.by - 2}" font-family="${FONT}" font-weight="900" font-size="58" fill="${GFC.navy}">의 번호</text>`;
    // 51번: 빈칸 아래에서 금빛 점 열한 개가 천천히 깜빡인다(3 · 4 · 4)
    if (n === 51 || u > 1.2) { const kD = thS(t, f50.t0 + 1.2, 0.8); paper += [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => { const gx = 816 + i * 30 + (i >= 3 ? 26 : 0) + (i >= 7 ? 26 : 0), on = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.4 - i * 0.5)); return `<circle cx="${gx}" cy="${F.by + 56}" r="${thN(9 * kD)}" fill="#E09A12" opacity="${thN(on * kD)}"/>`; }).join(''); }
    const s = `<g transform="translate(960 540) scale(${thN(z)}) translate(${f1(-cx + Math.sin(t * 0.45) * 3)} ${f1(-cy + Math.sin(t * 0.36 + 1) * 2)})">${paper}</g>` + gfxGrade('warm', 0.22) + gfxVignette(0.42);
    return gfxScreen(gfDefs() + TH_DEFS + TH_DEFS3 + TH_DEFS4 + mlOp(kIn, s)); }
  /* --- 46번: 사무실 --- */
  if (n === 46) { const { DT, ZX, ZY, MX } = TH_O, tAn = thAt('f46', ['안에', '제로'], 0.3), tYeol = thAt('f46', ['11', '열한'], 0.74), t0d = tYeol + 0.35 - 2.3, nOn = TH_TUNE.filter(x => t >= t0d + x - 0.4).length, tDown = f46.t0 + 0.25;
    const keys = [[f46.t0 - 0.15, { x: 930, y: 592, z: 1.9, r: 0, f: 1, p: 0 }, { ease: 'cut' }], [f46.t0 - 0.13, { z: 2.12, y: 600 }, { d: f47.t0 - f46.t0, ease: 'lin' }]], cam = gfxDrift(gfxCam(keys, t), t, 3, 4);
    const zPose = actPose([[0, 'th수화기'], [tDown, '서기', { f: 2.6, z: 0.7 }], [tAn - 0.2, 'ml가슴손', { f: 2.8, z: 0.65 }]], t), held = t < tDown + 0.22;
    const zero = thSeatZ({ t, pose: zPose, holdL: held ? thReceiver() : null, ex: gfxFace('thzf', t > tAn ? 'z뿌듯' : 'z기본', t, null), look: t > tAn ? [0.1, 0.7] : [-0.5, 0.5], turn: t > tAn ? 0.1 : -0.25, tilt: t > tAn ? 4 : 0, headDy: t > tAn ? 6 : 0, light: 1 });
    const tEnd = t0d + TH_TUNE[10] + 0.25, kW = gfIn(t, tAn, 3.0, 0.5), kBack = thS(t, tEnd, 0.45), bx = lerp(430, TH_MIND.X + 132, kBack), by = lerp(430, TH_MIND.Y + 8, kBack), bs = lerp(3.7, 1, kBack) * Math.min(1, kW);
    const big = kW > 0.01 && kBack < 0.995 ? `<g transform="translate(${f1(bx)} ${f1(by)}) scale(${thN(bs)})"><rect x="-27" y="-33" width="54" height="66" rx="11" fill="#1E2A4A" opacity=".16" transform="translate(2 3)"/><rect x="-27" y="-33" width="54" height="66" rx="11" fill="#FFF1B8" stroke="#C98A12" stroke-width="3"/>` + TH_DOT11.map(([px, py], i) => { const on = i < nOn; return `<g transform="translate(${px} ${py}) scale(${thN(on ? gfBeat(t, t0d + TH_TUNE[i] - 0.4, 0.45, 4, 9) : 1)})"><circle r="${on ? 4.4 : 3.4}" fill="${on ? '#E09A12' : '#E6D9B0'}"/></g>`; }).join('') + `</g>` : '';
    const win = t >= tAn ? gfxGlow(ZX, ZY - 300, 170, '#FFD84A', 0.5 * thS(t, tAn, 0.5)) : '';
    const sav = thJ(MX + 4, DT - 156, 0.86, { t, look: [-0.85, 0.2], ex: nOn >= 11 ? 'proud' : 'on', arm: 'down' });
    const set = thOfficeSet(t, { off: held }), mood = gfxMood(t, [[f46.t0 - 1, 0.4, 0.5]]);
    const hud = thMindO(t, { gold: 1, noFaint: false, mem: t >= tEnd + 0.4 ? tEnd + 0.4 : null }) + big;
    return gfxCompose({ cam, defs: gfDefs() + TH_DEFS + TH_DEFS3 + TH_DEFS4 + gfxDefs({ shadow: '#4A4233', lights: [{ id: 'thLo', amb: '#D8D2C6', key: { x: gfxProj(cam, 1800, 300)[0], y: gfxProj(cam, 1800, 300)[1], z: 820 * cam.z, col: '#FFF3D6', k: 0.62 * mood.light }, rim: { dx: 6, dy: -3, col: '#FFF6E0', k: 0.55 }, bump: 5, relief: 7 }] }),
      far: [[0.94, set.wall, { fd: 0.5 }]], lit: [[set.plant + zero + set.desk + set.papers + set.base + set.cradle + set.mug + thDeskBook(1) + thDeskHands(t > tDown + 0.3 && t < tAn - 0.2 ? 'LR' : t >= tAn - 0.2 ? 'L' : 'R') + set.mon, 1]], light: 'thLo', glow: sav + win, grade: gfxGrade('warm', 0.32), mood: mood.over, vig: gfxVignette(0.34), hud }); }
  /* --- 47~49번: 수리점(오후 3:10) --- */
  const { GY, ZX, CT } = TH_S, u = t - f47.t0, tOn = f47.t0 + 0.35, tThud = f47.t0 + 1.05, tEye = f47.t0 + 2.0, tJi = thAt('f48', '지워졌다', 0.05), tHan = thAt('f48', ['한', '번'], 0.5), tHa = thAt('f49', '하나를', 0.28), tNu = thAt('f49', '누구', 0.58), tAp = thAt('f49', ['합니다', '압니다', '제로만'], 0.9);
  const JX = ZX + 205, JY = GY - 395, jv = gfxVoice(t, 'J');
  const keys = [[f47.t0 - 0.15, { x: ZX + 60, y: 552, z: 1.6, r: 0, f: 1, p: 0 }, { ease: 'cut' }], [f47.t0 - 0.13, { z: 1.7 }, { d: 3.3, ease: 'lin' }], [f48.t0 - 0.15, { x: ZX + 80, y: 520, z: 2.15 }, { ease: 'cut' }], [f48.t0 - 0.13, { z: 2.24 }, { d: f49.t0 - f48.t0, ease: 'lin' }],
    [f49.t0 - 0.15, { x: ZX + 60, y: 548, z: 1.66 }, { ease: 'cut' }], [f49.t0 - 0.13, { z: 1.2, x: ZX - 205, y: 560 }, { d: f50.t0 - f49.t0 - 0.3, ease: 'io' }]];
  const cam = gfxShake(gfxDrift(gfxCam(keys, t), t, 3, 2), t, [[tThud, 9, 0.3]]);
  const lit0 = thS(t, tOn, 0.3), load = n === 47 ? clamp((t - (tOn + 0.15)) / 0.75, 0, 1) : 1, dip = n === 47 && t >= tThud ? 30 * Math.exp(-(t - tThud) * 5) * Math.cos((t - tThud) * 14) : 0;
  const eyes = n === 47 ? t >= tEye : n === 48 ? true : t < tAp - 0.2, zBase = eyes ? 'z뿌듯' : n === 47 ? 'z반짝' : 'z빵긋';
  const mum = (n === 48 && t > tHan + 0.3) || (n === 49 && t < tAp - 0.2);      // 눈을 감고 번호를 입속으로 왼다
  const zero = mlZ({ x: ZX, y: GY, s: 1, t, pose: P['ml폰'], holdR: null, ex: mum ? fEx(Math.floor(t * 4.5) % 2 ? 'th말하려' : zBase) : gfxFace('thze', zBase, t, null), look: eyes ? [0, 0.2] : [0.1, 0.6], turn: 0.2, tilt: eyes ? -3 : 0, headDy: eyes ? -4 : 2, light: -1 }, true);
  const ph = `<g transform="translate(${ZX} ${GY - 196}) rotate(-4) scale(.86)"><rect x="-39" y="-66" width="78" height="132" rx="14" fill="#232A42" stroke="${INK}" stroke-width="7"/><circle cx="-19" cy="-45" r="7" fill="#3A4466" stroke="${INK}" stroke-width="3"/></g>` + [-38, 38].map(dx => `<circle cx="${ZX + dx}" cy="${GY - 152}" r="23" fill="#fff" stroke="${INK}" stroke-width="7"/>`).join('');
  // 쪽지가 폰에서 쏟아져 저장이의 바구니로(47번)
  let notes = ''; if (n === 47) for (let i = 0; i < 14; i++) { const f = thFly(t, tOn + 0.12 + i * 0.05, 0.42, [ZX + (i % 3 - 1) * 14, GY - 250], [JX + (i % 2 ? 14 : -14), JY - 150], 110 + (i % 4) * 26); if (f) notes += `<g transform="translate(${f1(f.x)} ${f1(f.y)}) rotate(${f1(f.rot)}) scale(${thN(lerp(0.5, 0.9, f.k))})">${thNote()}</g>`; }
  const sav = thJ(JX, JY + dip, 0.92, Object.assign({ t, look: n === 48 ? [-0.8, 0.1] : [-0.7, 0.2], talk: jv ? jv.e : 0, ex: n === 47 ? (t >= tThud && t < tThud + 0.5 ? 'shock' : t >= tThud ? 'proud' : 'on') : n === 48 ? 'on' : 'proud', arm: n === 48 ? 'aim' : n === 47 && t >= tThud + 0.5 ? 'up' : 'down', aim: [-1, -0.2], load }, n === 47 ? { sy: 1 - 0.08 * Math.exp(-Math.max(0, t - tThud) * 6) * (t >= tThud ? 1 : 0) } : {}));
  // 48번: 저장이가 쪽지 한 장을 뒤집어 가린다(뒷면에 지우개 표시)
  let flip = ''; if (n === 48 || (n === 49 && t < f49.t0 + 0.4)) { const k = gfIn(t, f48.t0 - 0.1, 3.2, 0.45) * (1 - thS(t, f49.t0, 0.3)), fl = clamp((t - tJi) / 0.36, 0, 1), sx = Math.abs(Math.cos(Math.PI * fl)), back = fl > 0.5;
    flip = k > 0.01 ? `<g transform="translate(${JX - 150} ${JY - 96}) rotate(-6) scale(${thN(1.7 * k * Math.max(0.06, sx))} ${thN(1.7 * k)})">` + (back ? `<rect x="-27" y="-33" width="54" height="66" rx="11" fill="#FFF0F3" stroke="${INK}" stroke-width="5"/><g transform="scale(.5)">${thEraseIcon(1)}</g>` : thNote()) + `</g>` + gfStarBurst(t, tJi + 0.36, JX - 150, JY - 96, { n: 5, r0: 16, r1: 90, size: 11 }) : ''; }
  const dots = mum ? [0, 1, 2].map(i => `<circle cx="${ZX - 150 - i * 26}" cy="${GY - 330 - i * 12}" r="${thN(7 * (0.5 + 0.5 * Math.sin(t * 9 - i)))}" fill="#C98A12"/>`).join('') : '';
  const set = thShopSet(t, { hour: 95, num: '47' }), door = gfxProj(cam, 1775, 470, 0.94), g2 = n === 49 ? clamp((t - tHa) / 2.6, 0, 1) * 11 : 0;
  const glow = gfxGlow(ZX, GY - 230, 170, '#BFD9FF', 0.4 * lit0 * (n === 47 ? 1 : 0.5)) + sav + notes + flip + dots + (n === 47 ? gfRing(t, tOn, ZX, GY - 200, 30, 220, '#BFD9FF', 12, 0.5) + gfPuff(t, tThud, JX, JY - 150, 1.3, '#EAF6FF') + gfStarBurst(t, tThud, JX, JY - 120, { n: 7, r0: 30, r1: 170, size: 15 }) : '') + gfEmote(t, tAp, ZX - 150, GY - 540, 'heart', { hold: 1.4, s: 0.85 });
  const hud = (n === 47 ? mlOp(1 - thS(t, f48.t0 - 0.4, 0.3), gfChipAt(t, f47.t0 + 0.1, 262, 96, '오후 3:10 · 수리점', { size: 34, icon: 'clock' })) : '') + thMindO(t, { gold: 1, noFaint: false, mem: 0, unlock: tThud + 0.25, gold2: g2, shake: n === 47 ? tThud : null, cntBeat: n === 47 ? gfBeat(t, tThud + 0.25, 0.16, 4, 9) : 1 });
  const lit = set.clerk + set.counter + set.basket + set.clip + set.plant + shadow(ZX, GY + 2, 110, 0.22) + zero + ph;
  return gfxCompose({ cam, defs: gfDefs() + TH_DEFS + TH_DEFS3 + TH_DEFS4 + gfxDefs({ shadow: '#33405E', lights: [{ id: 'thLs', amb: '#D2D6DC', key: { x: door[0], y: door[1], z: 760 * cam.z, col: '#FFF0CC', k: 0.62 }, rim: { dx: 6, dy: -3, col: '#FFF4D6', k: 0.55 }, bump: 5, relief: 7 }] }),
    far: [[0.94, set.wall, { fd: 0.42 }]], lit: [[lit, 1]], light: 'thLs', glow, grade: gfxGrade('warm', 0.26) + `<g>${gfxGlow(door[0], door[1], 520 * cam.z, '#FFE9B0', 0.42)}</g>`, vig: gfxVignette(0.36), hud });
}
