/* 파이트 클럽 편 제2장 '페르소나와 그림자'(bs, b1~b12) — 밝은 라벤더 · 청록. 거울 속 반사는 우리 캐릭터 '그림자'. 영화 인물 이름은 자막에만. */
// 가면(페르소나): 얼굴에 붙으면 headFx로(머리 좌표 그대로), 날아올 때만 장면 좌표
const FC_MASKP = `<path fill-rule="evenodd" d="M112 160 Q112 110 200 108 Q288 110 288 160 Q290 250 200 268 Q110 250 112 160 Z M143 190 a22 16 0 1 0 44 0 a22 16 0 1 0 -44 0 Z M213 190 a22 16 0 1 0 44 0 a22 16 0 1 0 -44 0 Z" fill="#FFFFFF" stroke="#141414" stroke-width="6" stroke-linejoin="round"/><path d="M158 226 Q200 254 242 226" stroke="#141414" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="146" cy="222" rx="15" ry="8" fill="#FF9BB0" opacity=".65"/><ellipse cx="254" cy="222" rx="15" ry="8" fill="#FF9BB0" opacity=".65"/>`;
const FC_MASK = FC_BAGS + FC_MASKP;
const fcMaskAt = (x, y, s, rot = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(s)}) translate(-200 -188)">${FC_MASKP}</g>`;
const fcBoss = emC({ vest: '#3A4458', vshade: 'rgba(0,0,0,0.2)', collar: true, tie: '#B8283A', tee: false });
// 운전대(조종권) 아이콘
const fcWheel = (x, y, s, rot = 0, col = '#5A6470') => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(s)})"><circle r="80" fill="none" stroke="#141414" stroke-width="30"/><circle r="80" fill="none" stroke="${col}" stroke-width="18"/><path d="M-74 10 L-20 14 M74 10 L20 14 M0 30 V76" stroke="#141414" stroke-width="20" stroke-linecap="round"/><path d="M-74 10 L-20 14 M74 10 L20 14 M0 30 V76" stroke="${col}" stroke-width="10" stroke-linecap="round"/><circle r="30" fill="${col}" ${snK(6)}/><circle r="10" fill="#FFE14A"/></g>`;
// 세로 게이지(시소처럼 같이 오르는 두 개)
const fcVGauge = (x, y, h, v, col, lab, txt, k, o = {}) => k <= 0.01 ? '' : `<g transform="translate(${x} ${y}) scale(${f1(Math.min(1.04, k))})"><rect x="-44" y="${-h}" width="88" height="${h}" rx="22" fill="#FFFFFF" ${snK(6)}/><rect x="-32" y="${f1(-12 - (h - 24) * clamp(v, 0, 1))}" width="64" height="${f1((h - 24) * clamp(v, 0, 1))}" rx="14" fill="${col}"/>${dzT(0, 44, lab, 30, '#1E1A24', { w: 800 })}${dzT(0, -h - 22, txt, o.fs || 34, o.tc || '#1E1A24', { w: 900 })}</g>`;
// 침대(이불은 허리까지)
const fcBed = (x, y, s = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><rect x="-300" y="-150" width="40" height="230" rx="10" fill="#B88A5A" ${snK(6)}/><rect x="-280" y="-60" width="580" height="90" rx="14" fill="#F4F0FF" ${snK(6)}/><rect x="-250" y="-110" width="150" height="56" rx="24" fill="#FFFFFF" ${snK(5)}/><path d="M-270 30 V80 M290 30 V80" stroke="#8A623C" stroke-width="14"/></g>`;

/* bs: 스포일러 안내(말 없음, 대본 40행 글귀 그대로) */
EM.fcspoil = (t, lt, a) => { const k = gfIn(lt, 0.05, 3, 0.5);
  let g = fcBg('#EEE8FA') + [70, 1010].map(y => `<g><rect x="-20" y="${y - 40}" width="1960" height="80" fill="#FFD24A" ${snK(5)}/>${Array.from({ length: 30 }, (_, i) => `<path d="M${-60 + i * 80 - (lt * 60) % 80} ${y + 40} l40 -80 h34 l-40 80 Z" fill="#2A2A2E"/>`).join('')}</g>`).join('');
  g += `<g transform="translate(960 540) scale(${f1(Math.min(1.04, k))})"><rect x="-620" y="-190" width="1240" height="380" rx="30" fill="#FFFFFF" ${snK(8)}/><path d="M0 -150 L70 -40 H-70 Z" fill="#FFD24A" ${snK(7)}/>${dzT(0, -60, '!', 64, '#141414')}${dzT(0, 50, '여기서부터', 60, '#5A6470')}${dzT(0, 136, '영화의 핵심 스포일러가 포함됩니다.', 64, '#1E1A24')}</g>`;
  return { g, cam: [960, 540, 1] }; };

/* b1~b2: 사무실 화장실 거울 — 억지 미소의 제로, 거울 속에는 그림자 */
EM.fcmirror = (t, lt, a) => { const s0 = emS0('fcmirror'), L1 = emL1('b1'), L2 = emL1('b2');
  const tLove = dzAt('b2', ['동경'], 0.06), tChar = dzAt('b2', ['카리스마'], 0.2), tFact = dzAt('b2', ['사실'], 0.55), tSelf = dzAt('b2', ['자신'], 0.7), tPers = dzAt('b2', ['인격'], 0.9);
  const mx = 1310, my0 = 170, mw = 620, mh = 520, rev = emE(t, tFact - 0.1, tFact + 0.35);
  let g = fcBg('#F1EEF8') + `<g opacity=".55">${Array.from({ length: 12 }, (_, i) => `<path d="M${-60 + i * 170} 0 V880" stroke="#D6D0E8" stroke-width="4"/>`).join('')}${Array.from({ length: 6 }, (_, i) => `<path d="M-400 ${60 + i * 150} H2320" stroke="#D6D0E8" stroke-width="4"/>`).join('')}</g>`;
  g += `<rect x="-400" y="880" width="2720" height="600" fill="#C9C2DE"/><path d="M-400 880 H2320" stroke="#9C94B8" stroke-width="6"/>`;
  // 칸막이 문 둘(왼쪽) · 손 건조기 · 조명
  g += [-40, 230].map(x => `<rect x="${x}" y="300" width="240" height="580" rx="8" fill="#B8A8E0" ${snK(6)}/><circle cx="${x + 200}" cy="600" r="12" fill="#F2D27A" ${snK(4)}/>`).join('') + `<rect x="560" y="420" width="120" height="90" rx="14" fill="#E8E4F4" ${snK(5)}/><path d="M590 510 V540 M650 510 V540" stroke="#141414" stroke-width="6"/>`;
  g += `<ellipse cx="${mx}" cy="120" rx="${mw / 2 + 60}" ry="40" fill="#FFF6D8" opacity=".9"/><rect x="${mx - 200}" y="70" width="400" height="30" rx="15" fill="#FFFFFF" ${snK(5)}/>`;
  // 거울(안쪽은 잘라서 그린다)
  g += `<defs><clipPath id="fcMirC"><rect x="${mx - mw / 2}" y="${my0}" width="${mw}" height="${mh}" rx="16"/></clipPath></defs><rect x="${mx - mw / 2 - 16}" y="${my0 - 16}" width="${mw + 32}" height="${mh + 32}" rx="22" fill="#C8B070" ${snK(7)}/><rect x="${mx - mw / 2}" y="${my0}" width="${mw}" height="${mh}" rx="16" fill="#DDEFF4"/>`;
  const fl = t > tFact - 0.6 && t < tFact ? (Math.floor(t * 18) % 2) : 0;
  let inner = `<rect x="${mx - mw / 2}" y="${my0}" width="${mw}" height="${mh}" fill="${rev > 0.5 ? '#E6DCFF' : '#DDEFF4'}"/>`;
  if (rev < 1) inner += `<g opacity="${f1((1 - rev) * (fl ? 0.4 : 1))}" transform="translate(${2 * mx} 0) scale(-1 1)">${fcZ({ t, seed: 31, x: mx, y: 960, s: 1.05, turn: -0.2, look: [-0.2, 0], ex: emEx(t < tFact ? 'z빵긋' : 'z충격'), pose: A2.pose({ hL: [150, 330], hR: [250, 330] }) })}</g>`;
  if (rev > 0.01) inner += fcShadow(mx, 960, 1.05, t, rev, { grin: 1 });
  inner += `<path d="M${mx - mw / 2 + 40} ${my0 + 40} l80 -30 M${mx - mw / 2 + 50} ${my0 + 90} l140 -60" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round" opacity=".6"/>`;
  g += `<g clip-path="url(#fcMirC)">${inner}</g>`;
  // 세면대
  g += `<rect x="${mx - 380}" y="700" width="760" height="60" rx="12" fill="#FFFFFF" ${snK(7)}/><ellipse cx="${mx}" cy="712" rx="120" ry="20" fill="#DDEFF4" ${snK(5)}/><path d="M${mx} 700 V660 H${mx + 50}" stroke="#141414" stroke-width="12" fill="none" stroke-linecap="round"/><rect x="${mx - 360}" y="760" width="720" height="120" fill="#E8E4F4" ${snK(6)}/>`;
  // 제로(거울 앞, 오른쪽을 본다)
  const zx = 760, zy = 955, zs = 0.95, sh = gfShake(t, tFact, 8, 0.35);
  g += shadow(zx, zy + 2, 90, 0.3) + fcZ({ t, seed: 32, x: zx + sh[0], y: zy, s: zs, turn: 0.55, look: [1, -0.1], ex: emEx(t < tLove ? 'z빵긋' : t < tFact ? 'z설렘' : t < tSelf ? 'z충격' : 'z소름'), pose: A2.pose(t < tFact ? { hL: [150, 330], hR: [282, 214] } : { hL: [120, 260], hR: [280, 260] }) });
  const [ax, ay] = gfAbove(zx, zy, zs, 60, -60); g += gfEmote(t, L1.t0 + 0.4, ax, ay, 'sweat', { hold: 2.4 }) + gfEmote(t, tFact + 0.05, ax, ay, 'shock', { hold: 1.6 });
  // 동경하던 사람(생각 풍선: 반짝이는 실루엣 — 아직 누군지 모른다)
  const kb = gfIn(t, tLove - 0.1) * (1 - emE(t, tFact - 0.35, tFact - 0.1));
  if (kb > 0.01) g += `<g transform="translate(560 290) scale(${f1(kb)})"><circle cx="150" cy="190" r="16" fill="#FFFFFF" ${snK(4)}/><circle cx="110" cy="150" r="24" fill="#FFFFFF" ${snK(4)}/><ellipse cx="0" cy="0" rx="190" ry="150" fill="#FFFFFF" ${snK(6)}/>${emMini(0, 70, 1.3, { col: '#2A2244' })}${gfTwinkle(t, -80, -60, 20, 3, '#FFD24A')}${gfTwinkle(t, 90, -40, 16, 5, '#FFD24A')}</g>` + gfEmote(t, tChar, 740, 180, 'heart', { hold: 1.4 });
  g += gfRing(t, tFact, mx, 430, 60, 520, '#A68CFF', 14, 0.5) + roChip(mx, 120, '또 다른 인격', gfIn(t, tPers), { fs: 46, bg: '#E6DCFF' });
  return { g, cam: [lerp(1000, 1060, emE(t, L2.t0, tFact)), 540, lerp(1, 1.08, emE(t, L2.t0, tFact)) - 0.04 * rev] }; };

/* b3: 칼 융 — '단순한 반전 트릭'은 ✕, 소름 돋는 '심리 해부도'(의식의 위층 · 무의식의 지하실) */
EM.fcjung = (t, lt, a) => { const s0 = emS0('fcjung'), L = emL1('b3');
  const tTh = dzAt('b3', ['이론'], 0.22), tTw = dzAt('b3', ['반전'], 0.37), tTr = dzAt('b3', ['트릭', '정신분열'], 0.5), tNo = dzAt('b3', ['아니라'], 0.6), tChill = dzAt('b3', ['소름'], 0.68), tAn = dzAt('b3', ['해부도', '심리'], 0.85);
  let g = fcBg('#EAF3F4') + `<rect x="-400" y="860" width="2720" height="600" fill="#C8B49A"/><path d="M-400 860 H2320" stroke="#9A8468" stroke-width="6"/>`;
  g += [-60, 1720].map(x => `<rect x="${x}" y="150" width="260" height="710" fill="#C8A07A" ${snK(6)}/>` + [0, 1, 2, 3].map(r => `<rect x="${x + 14}" y="${180 + r * 170}" width="232" height="14" fill="#8A623C"/>` + [0, 1, 2, 3, 4].map(c => `<rect x="${x + 22 + c * 44}" y="${110 + r * 170 + 70}" width="34" height="${80 + (c % 2) * 14}" transform="translate(0 ${(c % 2) * -14})" fill="${['#7A5CC8', '#2E9C94', '#E8A040', '#E5484D', '#4A8AD0'][(c + r) % 5]}" stroke="#141414" stroke-width="3"/>`).join('')).join('')).join('');
  // 융(이름표)
  const jx = 360, jy = 955, js = 0.95, kj = gfIn(t, s0 - 0.1, 2.4, 0.5);
  g += shadow(jx, jy + 2, 90, 0.3) + fcJung({ t, seed: 33, x: jx, y: jy, s: js, turn: 0.4, look: [0.9, -0.2], ex: emEx(t > tChill ? 'z히죽' : 'z기본'), pose: A2.pose({ hR: t > tAn - 0.2 ? [340, 250] : [300, 380] }), headFx: FC_JUNG }) + roChip(jx, jy - 610 * js, '칼 융', gfIn(t, s0 + 0.1), { fs: 34 });
  // 칠판: 처음엔 '트릭?' 카드 → ✕ → 심리 해부도
  const bx = 1110, by = 480, an = emE(t, tAn - 0.25, tAn + 0.2);
  g += `<rect x="${bx - 440}" y="${by - 330}" width="880" height="620" rx="18" fill="#2E6A5E" stroke="#8A623C" stroke-width="22"/><rect x="${bx - 440}" y="${by - 330}" width="880" height="620" rx="18" fill="none" ${snK(6)}/>`;
  const kt = gfIn(t, tTr) * (1 - an);
  if (t < tTr) g += `<g opacity="${f1(gfIn(t, tTw) * (1 - an))}">${dzT(bx, by - 120, '반전', 70, '#F4ECD8')}${dzT(bx, by, '= ?', 70, '#F4ECD8')}</g>`;
  if (kt > 0.01) g += `<g transform="translate(${bx} ${by}) scale(${f1(kt)})"><rect x="-260" y="-110" width="520" height="220" rx="16" fill="#FFF6E0" ${snK(7)}/>${dzT(0, -20, '단순한', 44, '#5A6470')}${dzT(0, 60, '반전 트릭?', 60, '#1E1A24')}</g>` + roX(bx + 250, by - 100, 1.0, clamp((t - tNo) / 0.25, 0, 1) * (1 - an));
  if (an > 0.01) { let d = `<g opacity="${f1(an)}">`;
    // 집 단면: 위층(의식) · 지하실(무의식)
    d += `<path d="M${bx - 300} ${by - 120} L${bx} ${by - 290} L${bx + 300} ${by - 120} Z" fill="#F2D27A" ${snK(6)}/><rect x="${bx - 280}" y="${by - 120}" width="560" height="170" fill="#FFF6E0" ${snK(6)}/><rect x="${bx - 280}" y="${by + 50}" width="560" height="200" fill="#C8A47A" ${snK(6)}/>`;
    d += emMini(bx - 60, by + 2, 0.95, { col: '#F4F4F8' }) + fcMaskAt(bx - 60, by - 64, 0.2) + `<g transform="translate(${bx + 120} ${by + 230}) scale(.42)">${fcShadow(0, 0, 1, t, 1)}</g>`;
    d += dzT(bx + 160, by - 30, '의식', 40, '#2E5C9A') + dzT(bx - 150, by + 170, '무의식', 40, '#5A2A12');
    d += `</g>`; g += d + roChip(bx, by - 360, '심리 해부도', gfIn(t, tAn), { fs: 46, bg: '#FFE14A' }); }
  g += gfEmote(t, tChill, ...gfAbove(jx, jy, js, 40, -40), 'spark', { hold: 1.2 });
  return { g, cam: [960, 540, 1] }; };

/* b4~b6: 융이 본 두 구조 — 첫째, 가면(페르소나)이 날아와 제로 얼굴에 붙는다 → 착한 회사원 체크리스트 */
EM.fcpersona = (t, lt, a) => { const s0 = emS0('fcpersona'), L4 = emL1('b4'), L5 = emL1('b5'), L6 = emL1('b6');
  const tTwo = dzAt('b4', ['두', '가지'], 0.45), tCore = dzAt('b4', ['핵심', '구조'], 0.65), tOne = L5.t0 + 0.1, tFace = dzAt('b5', ['얼굴'], 0.4), tMask = dzAt('b5', ['가면'], 0.62), tPer = dzAt('b5', ['페르소나'], 0.75);
  const tMain = dzAt('b6', ['본체'], 0.08), tBow = dzAt('b6', ['굽신', '상사'], 0.25), tTie = dzAt('b6', ['넥타이'], 0.38), tRule = dzAt('b6', ['규칙'], 0.52), tSup = dzAt('b6', ['억누르', '감정'], 0.7), tGood = dzAt('b6', ['착한', '회사원'], 0.85);
  let g = fcOfficeRoom(t, { skip: 760 }) + `<rect x="-400" y="-300" width="2720" height="1680" fill="#FFFFFF" opacity=".25"/>`;
  // 두 구조 슬롯 카드(b4~b5)
  const ks = gfIn(t, tTwo - 0.1) * (1 - emE(t, L6.t0 - 0.3, L6.t0));
  if (ks > 0.01) { const sl = (x, n, nm, ic, lock, hi) => `<g transform="translate(${x} 270) scale(${f1(ks * (hi ? 1.08 : 1))})"><rect x="-170" y="-150" width="340" height="300" rx="22" fill="${lock ? '#D6D0E8' : '#FFFFFF'}" stroke="${hi ? '#FFB400' : '#141414'}" stroke-width="${hi ? 12 : 7}"/>${dzT(-130, -104, n, 34, '#7A5CC8', { a: 'start' })}${ic}${dzT(0, 120, nm, 40, '#1E1A24')}</g>`;
    const flown = t > tMask;
    g += sl(700, '1', t > tPer ? '페르소나' : '가면', flown ? `<rect x="-70" y="-60" width="140" height="110" rx="20" fill="none" stroke="#B8B0D0" stroke-width="6" stroke-dasharray="12 10"/>` : fcMaskAt(0, 0, 0.62), false, t > tOne && t < tMask + 0.4) + sl(1220, '2', '???', `<rect x="-36" y="-30" width="72" height="62" rx="10" fill="#7A6A9A" ${snK(5)}/><path d="M-22 -30 V-56 Q0 -84 22 -56 V-30" fill="none" ${snK(8)}/>`, true, false);
    g += roChip(960, 80, '핵심 구조 둘', gfIn(t, tCore), { fs: 40, bg: '#E6DCFF' }); }
  // 상사(오른쪽, 왼쪽을 본다): b6에서 등장
  const kb = gfIn(t, tBow - 0.6, 2.4, 0.5), bx = lerp(2150, 1330, clamp(kb, 0, 1.02));
  if (kb > 0.01) g += shadow(bx, 957, 90, 0.3) + fcBoss({ t, seed: 34, x: bx, y: 955, s: 0.98, turn: -0.4, look: [-0.9, 0.1], ex: emEx('z삐짐'), pose: A2.pose({ hL: [130, 300] }) });
  // 제로: 가면이 붙으면 headFx로
  const zx = 760, zy = 955, zs = 0.95, on = t > tMask + 0.05, bow = t > tBow && t < tTie - 0.1 ? Math.sin(clamp((t - tBow) / (tTie - tBow - 0.1), 0, 1) * Math.PI) : 0;
  g += shadow(zx, zy + 2, 90, 0.3) + fcOff({ t, seed: 35, x: zx, y: zy, s: zs, rot: 22 * bow, turn: 0.3, look: [0.6, 0.2], ex: emEx(on ? 'z기본' : t > tFace ? 'z당황' : 'z기본'), pose: A2.pose(t > tTie && t < tRule ? { hL: [176, 330], hR: [226, 330] } : {}), headFx: on ? FC_MASK : FC_BAGS });
  // 날아오는 가면(장면 좌표 → 얼굴)
  const fk = clamp((t - tFace) / Math.max(0.2, tMask - tFace + 0.05), 0, 1);
  if (t > tFace && !on && ks > 0.01) { const hx = zx, hy = zy - 372 * zs; g += fcMaskAt(lerp(700, hx, easeInOut(fk)), lerp(270, hy, easeInOut(fk)) - 120 * Math.sin(fk * Math.PI), lerp(0.62, zs, fk), 360 * (1 - fk)); }
  g += gfRing(t, tMask + 0.05, zx, zy - 372 * zs, 30, 220, '#FFFFFF', 12, 0.4);
  // 체크리스트(착한 회사원 조건)
  const kw = gfIn(t, tBow - 0.3);
  if (kw > 0.01) { const it = [['상사에게 굽신', tBow], ['넥타이 매기', tTie], ['규칙 지키기', tRule], ['감정 누르기', tSup]];
    const inn = it.map(([nm, tt], i) => { const c = t > tt + 0.15; return `<rect x="34" y="${70 + i * 64}" width="40" height="40" rx="8" fill="${c ? '#3DD68C' : '#FFFFFF'}" stroke="#141414" stroke-width="5"/>${c ? `<path d="M42 ${90 + i * 64} l10 10 l18 -22" stroke="#141414" stroke-width="7" fill="none" stroke-linecap="round"/>` : ''}${dzT(96, 102 + i * 64, nm, 32, c ? '#FFFFFF' : '#9FB4D0', { a: 'start', w: 800 })}`; }).join('');
    g += dzWin(1560, 250, 440, 330, '착한 회사원 조건', inn, { sc: kw, col: '#9AD0C8' }); }
  g += roStamp(zx, 300, 1.05, '착한 회사원', clamp((t - tGood) / 0.3, 0, 1), '#2E9C94', -8, '#FFFFFF') + gfEmote(t, tSup, ...gfAbove(zx, zy, zs, 70, -40), 'gloom', { hold: 1.4 });
  return { g, cam: [960, 540, 1] }; };

/* b7~b9: 2단 단면 — 위층(밝은 사무실)의 가면 쓴 제로 / 아래(따뜻한 지하실)의 그림자. 삼킨 것들이 바닥 문으로 떨어져 그림자를 키운다 */
const fcCut = (t, o = {}) => { const fy = 520; let g = fcBg('url(#fcOffice)') + `<rect x="-400" y="${fy}" width="2720" height="1000" fill="#D9B98E"/>`;
  g += Array.from({ length: 4 }, (_, i) => `<rect x="${-100 + i * 560}" y="40" width="380" height="22" rx="11" fill="#F6FFF0" stroke="#7E8C76" stroke-width="4"/>`).join('');
  for (let c = 0; c < 5; c++) { const x = 80 + c * 420; if (Math.abs(x - 760) < 200 || Math.abs(x - 1120) < 160) continue; g += `<g opacity=".8">${snMini(x, fy - 110, 0.7, { col: '#F4F4F8', arm: 0.15 + 0.1 * Math.max(0, Math.sin(t * 9 + c)) })}<rect x="${x - 80}" y="${fy - 90}" width="160" height="50" rx="6" fill="#B9A586" ${snK(4)}/></g>`; }
  // 바닥(위층 마루 = 지하실 천장)
  g += `<rect x="-400" y="${fy - 20}" width="2720" height="44" fill="#A8B89E" ${snK(6)}/>`;
  // 지하실: 벽돌 · 백열등(밝은 세피아)
  g += Array.from({ length: 5 }, (_, r) => Array.from({ length: 13 }, (_, c) => `<rect x="${-120 + c * 170 + (r % 2) * 85}" y="${fy + 40 + r * 90}" width="160" height="80" rx="6" fill="#E8CBA0" stroke="#B89468" stroke-width="4"/>`).join('')).join('');
  g += `<path d="M1500 ${fy + 24} V${fy + 110}" stroke="#141414" stroke-width="5"/><circle cx="1500" cy="${fy + 130}" r="24" fill="#FFE9A8" ${snK(4)}/><circle cx="1500" cy="${fy + 130}" r="150" fill="url(#fcBulb)" opacity=".6"/>`;
  // 바닥 문(뚜껑이 열리면 아래로 통한다)
  const op = o.hatch || 0; g += `<rect x="1050" y="${fy - 20}" width="150" height="44" fill="#5A4632"/><g transform="translate(1050 ${fy - 20}) rotate(${f1(-70 * op)})"><rect x="0" y="0" width="150" height="20" rx="4" fill="#B88A5A" ${snK(5)}/></g>`;
  g += `<rect x="-400" y="1010" width="2720" height="300" fill="#B8946A"/><path d="M-400 1010 H2320" stroke="#8A6A44" stroke-width="6"/>`;
  if (o.labels) g += roChip(1800, 110, '의식', o.labels, { fs: 34, bg: '#FFFFFF' }) + roChip(1800, fy + 90, '무의식', o.labels, { fs: 34, bg: '#FFF0D8' });
  return g; };
// 떨어지는 '삼킨 것' 카드
const fcDrop = (t, t0, x0, y0, x1, y1, svg, lab) => { if (t < t0) return ''; const u = clamp((t - t0) / 1.1, 0, 1); if (u >= 1) return '';
  const x = lerp(x0, x1, u), y = u < 0.35 ? y0 - 40 * Math.sin(u / 0.35 * Math.PI) : lerp(y0, y1, (u - 0.35) / 0.65), sc = lerp(1, 0.4, Math.max(0, (u - 0.6) / 0.4));
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(sc)}) rotate(${f1(u * 200)})">${svg}</g>` + (u < 0.5 ? roChip(x, y - 80, lab, 1, { fs: 32, bg: '#FFFFFF' }) : ''); };
EM.fcshadow = (t, lt, a) => { const s0 = emS0('fcshadow'), L7 = emL1('b7'), L8 = emL1('b8'), L9 = emL1('b9');
  const tUnc = dzAt('b7', ['무의식'], 0.4), tCel = dzAt('b7', ['지하실'], 0.46), tShove = dzAt('b7', ['처박', '억지로'], 0.58), tDes = dzAt('b7', ['욕망'], 0.66), tAng = dzAt('b7', ['분노'], 0.74), tSh = dzAt('b7', ['그림자'], 0.88);
  const tSwear = dzAt('b9', ['욕설'], 0.27), tQuit = dzAt('b9', ['사표'], 0.46), tFace = dzAt('b9', ['체면'], 0.68), tWild = dzAt('b9', ['야성'], 0.9);
  const reveal = emE(t, tUnc - 0.4, tUnc + 0.4), hatch = emE(t, tShove - 0.3, tShove) * (1 - emE(t, L9.t1 - 0.4, L9.t1));
  let g = fcCut(t, { hatch, labels: gfIn(t, tUnc) });
  // 위층 제로(가면)
  const zx = 760, zy = 505, zs = 0.62, push = t > tShove && t < L8.t0 ? 0.5 + 0.5 * Math.sin(t * 10) : 0;
  g += shadow(zx, zy + 2, 60, 0.3) + fcOff({ t, seed: 36, x: zx, y: zy, s: zs, turn: 0.5, look: [0.8, 0.4], ex: emEx('z기본'), pose: A2.pose(push ? { hL: [250, 400 - 30 * push], hR: [300, 410 - 30 * push] } : { hL: [140, 330], hR: [260, 330] }), headFx: FC_MASK });
  // 그림자(지하실): 받은 만큼 자란다
  const fed = [tDes, tAng, tSwear, tQuit, tFace, tWild].filter(x => t > x + 1.0).length, gs = lerp(0.5, 0.95, fed / 6) + 0.02 * Math.sin(t * 3), ks = gfIn(t, tCel, 2.4, 0.5);
  const sx = 1340, sy = 1010;
  g += fcShadow(sx, sy, gs, t, clamp(ks, 0, 1) * (t > tSh ? 1 : 0.55), { grin: t > tSh ? 1 : 0.3 });
  // 떨어지는 것들
  const smoke = `<ellipse rx="70" ry="44" fill="#2A2238" ${snK(5)}/><ellipse cx="-30" cy="-20" rx="36" ry="28" fill="#3A3048"/>`;
  g += fcDrop(t, tDes, 1000, 460, sx, sy - 300, smoke, '욕망') + fcDrop(t, tAng, 1010, 460, sx, sy - 300, smoke.replace(/#2A2238/, '#5A1E2A'), '분노');
  g += fcDrop(t, tSwear, 900, 300, sx, sy - 300, `<rect x="-90" y="-50" width="180" height="100" rx="20" fill="#FFFFFF" ${snK(6)}/>${dzT(0, 16, '＃＠！', 44, '#E5484D')}`, '욕설');
  g += fcDrop(t, tQuit, 900, 300, sx, sy - 300, `<rect x="-80" y="-56" width="160" height="112" rx="8" fill="#FFF6E0" ${snK(6)}/><path d="M-80 -56 L0 6 L80 -56" fill="none" ${snK(5)}/>${dzT(0, 40, '사표', 34, '#1E1A24')}`, '사표 충동');
  g += fcDrop(t, tFace, 900, 300, sx, sy - 300, `<g transform="scale(1.3)">${fcMaskAt(0, 0, 0.5)}</g>`, '체면 버리기');
  g += fcDrop(t, tWild, 900, 300, sx, sy - 300, `<path d="M0 60 Q-70 20 -50 -40 Q-30 0 -10 -20 Q-20 -70 20 -80 Q10 -30 40 -30 Q70 10 0 60 Z" fill="#FF7A3A" ${snK(6)}/>`, '야성');
  g += roChip(sx - 260 * gs - 90, sy - 430 * gs, '그림자', gfIn(t, tSh), { fs: 46, bg: '#E6DCFF' }) + gfRing(t, tSh, sx, sy - 390 * gs, 40, 300, '#A68CFF', 12, 0.45);
  // b8: 그림자 쪽으로 다가간다(이름표는 달지 않는다)
  const z8 = emE(t, L8.t0 - 0.2, L8.t0 + 0.4) * (1 - emE(t, L8.t1 + 0.1, L8.t1 + 0.6));
  const cam = [lerp(lerp(960, 960, reveal), sx, z8), lerp(lerp(300, 540, reveal), sy - 380 * gs, z8), lerp(lerp(1.6, 1, reveal), 1.7, z8)];
  return { g, cam }; };

/* b10~b11: 융의 경고 — 위층은 "네, 죄송합니다" 하며 검은 연기를 카펫 밑으로, 아래층 그림자는 점점 거대해진다. 두 게이지가 같이 오른다 */
EM.fcseesaw = (t, lt, a) => { const s0 = emS0('fcseesaw'), L10 = emL1('b10'), L11 = emL1('b11');
  const tPerf = dzAt('b11', ['완벽'], 0.08), tGood = dzAt('b11', ['착할'], 0.2), tCel = dzAt('b11', ['지하실'], 0.32), tBig = dzAt('b11', ['거대'], 0.62), tFer = dzAt('b11', ['흉포'], 0.71), tMon = dzAt('b11', ['괴물'], 0.81), tGrow = dzAt('b11', ['자라'], 0.88);
  let g = fcCut(t, { hatch: 0 });
  // 위층: 카펫 · 쓸어 넣는 제로 · 말풍선
  const zx = 700, zy = 505, zs = 0.62, sw = Math.sin(t * 7);
  g += `<path d="M880 498 Q1000 ${f1(470 - 14 * clamp((t - s0) / 8, 0, 1))} 1260 498 Z" fill="#7A5CC8" ${snK(5)}/><rect x="860" y="492" width="420" height="16" rx="6" fill="#9C7CFF" ${snK(4)}/>`;
  for (let i = 0; i < 3; i++) { const u = ((t * 0.6 + i / 3) % 1); g += `<ellipse cx="${f1(lerp(840, 980, u))}" cy="${f1(470 + 6 * Math.sin(t * 4 + i))}" rx="${f1(40 * (1 - u) + 10)}" ry="${f1(22 * (1 - u) + 6)}" fill="#2A2238" opacity="${f1(0.8 * (1 - u))}"/>`; }
  g += shadow(zx, zy + 2, 60, 0.3) + fcOff({ t, seed: 37, x: zx, y: zy, s: zs, turn: 0.5, look: [0.8, 0.5], ex: emEx('z기본'), pose: A2.pose({ hL: [260 + 40 * sw, 375], hR: [321 + 40 * sw, 431] }), headFx: FC_MASK }) + `<path d="M${f1(zx + 25 * sw)} ${zy - 150} L${f1(zx + 150 + 25 * sw)} ${zy - 10}" stroke="#8A623C" stroke-width="10" stroke-linecap="round"/><path d="M${f1(zx + 120 + 25 * sw)} ${zy - 4} h70 l-10 -26 h-50 Z" fill="#F2D27A" ${snK(4)}/>`;
  const kq = gfIn(t, L10.t0 + 0.2);
  if (kq > 0.01) g += `<g transform="translate(${zx - 40} 170) scale(${f1(kq)})"><rect x="-190" y="-56" width="380" height="112" rx="26" fill="#FFFFFF" ${snK(6)}/><path d="M40 56 L70 96 L90 56" fill="#FFFFFF" ${snK(5)}/>${dzT(0, 16, '네, 죄송합니다', 42, '#1E1A24')}</g>`;
  // 아래층: 그림자가 자란다
  const gr = emE(t, tCel, tGrow + 0.5), gs = lerp(0.6, 1.15, gr), sh = t > tFer ? gfShake(t, tFer, 6, 2) : [0, 0];
  g += fcShadow(1220 + sh[0], 1010 + sh[1], gs, t, 1, { grin: lerp(0.4, 1, gr) });
  // 융(작게, 왼쪽 위 카드)
  const kj = gfIn(t, L10.t0 - 0.1) * (1 - emE(t, tGood, tGood + 0.4));
  if (kj > 0.01) g += `<g transform="translate(260 740) scale(${f1(kj)})"><rect x="-200" y="-200" width="400" height="320" rx="20" fill="#FFFFFF" ${snK(7)}/>${fcJung({ t, seed: 38, x: 0, y: 100, s: 0.5, turn: 0.3, look: [0.6, 0], ex: emEx('z결심'), pose: A2.pose({ hR: [330, 250] }), headFx: FC_JUNG })}${dzT(0, -160, '융의 경고', 36, '#E5484D')}</g>` + gfEmote(t, L10.t0 + 0.3, 490, 580, 'bang', { hold: 1.2 });
  // 시소 게이지 둘(같이 오른다)
  const vm = lerp(0.5, 0.95, emE(t, tPerf, tGood + 0.4)), vs = lerp(0.4, 0.99, emE(t, tCel, tMon + 0.4)), kg = gfIn(t, tPerf - 0.2), blink = t > tMon && Math.floor(t * 6) % 2;
  g += fcVGauge(1660, 760, 260, vm, '#9AD0C8', '착한 가면', Math.round(vm * 100) + '% ▲', kg);
  g += fcVGauge(1830, 760, 260, vs, blink ? '#FF3A4A' : '#9C7CFF', '그림자', Math.round(vs * 100) + '% ▲', kg, { tc: t > tMon ? '#E5484D' : '#1E1A24' });
  g += roChip(1745, 395, '폭주 임박!', clamp((t - tMon) / 0.25, 0, 1), { fs: 38, bg: '#FFD0D4' });
  return { g, cam: [960, 540, 1] }; };

/* b12: 의식이 흐려진 밤 — 의식 게이지가 꺼지고, 그림자가 운전대를 빼앗는다. 아파트 카드에 '펑', 지하실 문에 '파이트 클럽' 팻말 */
EM.fcnight = (t, lt, a) => { const s0 = emS0('fcnight'), L = emL1('b12');
  const tIns = dzAt('b12', ['불면'], 0.06), tDim = dzAt('b12', ['흐려'], 0.18), tNight = dzAt('b12', ['밤마다'], 0.22), tSh = dzAt('b12', ['그림자'], 0.37), tCtrl = dzAt('b12', ['주도권'], 0.54), tSteal = dzAt('b12', ['빼앗'], 0.59), tApt = dzAt('b12', ['아파트'], 0.72), tBoom = dzAt('b12', ['폭파'], 0.76), tClub = dzAt('b12', ['파이트', '클럽'], 0.83), tBuilt = dzAt('b12', ['세워'], 0.93);
  let g = gfRoom({ wall: '#CFC8EE', wall2: '#BDB4E4', floor: '#8E86B8', base: '#E6E0F8', fy: 880, dots: false }) + gfWindow(1380, 140, 400, 300, t, { sky: 'gfNight' }) + `<circle cx="1500" cy="230" r="40" fill="#FFF6D8" ${snK(4)}/>` + gfClock(320, 190, 56, 3, 0);
  g += `<rect x="-400" y="-300" width="2720" height="1680" fill="#FFF6D8" opacity="${f1(0.15 + 0.05 * Math.sin(t * 2))}"/>`;
  // 침대 · 앉은 제로(이불은 허리까지)
  const zx = 700, zy = 860, zs = 0.9, cons = lerp(1, 0.08, emE(t, tDim - 0.3, tNight + 0.8)), sleep = cons < 0.3;
  g += fcBed(720, 820, 1.05) + shadow(zx, zy + 2, 70, 0.2);
  g += fcZ({ t, seed: 39, x: zx, y: zy, s: zs, turn: 0.1, look: [0.2, 0.3], ex: emEx(sleep ? 'z졸음' : t > tIns ? 'z멍' : 'z기본'), pose: A2.pose({ dy: 72, hL: [150, 430], hR: [250, 430] }), rot: sleep ? -6 : 0 });
  g += `<path d="M${zx - 210} ${f1(zy - 100 * zs)} Q${zx} ${f1(zy - 140 * zs)} ${zx + 360} ${f1(zy - 100 * zs)} L${zx + 380} ${zy - 20} L${zx - 230} ${zy - 20} Z" fill="#9AD0C8" ${snK(6)}/>`;
  const [ax, ay] = gfAbove(zx, zy + 72 * zs, zs, 60, -40); g += gfEmote(t, tNight + 0.4, ax, ay, 'zzz', { hold: 3.5 });
  // 의식 게이지
  const kc = gfIn(t, tIns - 0.2); if (kc > 0.01) g += `<g transform="translate(${zx} 120) scale(${f1(kc)})"><rect x="-200" y="-34" width="400" height="68" rx="34" fill="#FFFFFF" ${snK(5)}/><rect x="-188" y="-22" width="${f1(376 * cons)}" height="44" rx="22" fill="${cons < 0.3 ? '#FF7A6A' : '#FFD24A'}"/>${dzT(0, -52, '의식', 32, '#2A2244')}${dzT(0, 13, Math.round(cons * 100) + '%', 32, '#1E1A24')}</g>`;
  // 그림자: 뒤에서 일어나 운전대를 빼앗는다
  const kS = gfIn(t, tSh - 0.3, 2.4, 0.5), sx = 1060, sy = 880;
  g += fcShadow(sx, sy, 0.95, t, clamp(kS, 0, 1), { pose: A2.pose({ hL: t > tSteal ? [100, 300] : [120, 400] }) });
  const wk = emE(t, tSteal - 0.1, tSteal + 0.5), wx = lerp(zx, sx - 95, wk), wy = lerp(zy - 130 * zs, sy - 247, wk) - 80 * Math.sin(wk * Math.PI);
  if (t > tCtrl - 0.4) g += fcWheel(wx, wy, 0.75 * gfIn(t, tCtrl - 0.4), wk * 360, wk > 0.5 ? '#9C7CFF' : '#5A6470') + roChip(wx, wy + 95, '조종권', gfIn(t, tCtrl), { fs: 32, bg: wk > 0.5 ? '#E6DCFF' : '#FFFFFF' });
  // 아파트 카드 → 펑 / 지하실 문 팻말
  const ka = gfIn(t, tApt - 0.1) * (1 - emE(t, tClub - 0.3, tClub - 0.05)); if (ka > 0.01) { const boom = t > tBoom, bp = gfIn(t, tBoom);
    g += `<g transform="translate(1600 600) scale(${f1(ka)})"><rect x="-150" y="-180" width="300" height="320" rx="18" fill="#FFFFFF" ${snK(7)}/><rect x="-70" y="-120" width="140" height="190" fill="#C9B8F0" ${snK(6)}/>${[0, 1, 2].map(r => [0, 1].map(c => `<rect x="${-46 + c * 56}" y="${-100 + r * 56}" width="36" height="34" fill="${boom && r === 1 && c === 1 ? '#FF7A3A' : '#FFF3C4'}"/>`).join('')).join('')}${dzT(0, 116, '내 아파트', 32, '#1E1A24')}` +
      (boom ? `<g transform="translate(30 -40) scale(${f1(bp)})"><path d="M0 -110 L26 -40 L100 -60 L50 0 L110 40 L36 44 L40 116 L0 60 L-40 116 L-36 44 L-110 40 L-50 0 L-100 -60 L-26 -40 Z" fill="#FFD24A" ${snK(6)}/>${dzT(0, 16, '펑!', 52, '#E5484D')}</g>` : '') + `</g>`; }
  const kd = gfIn(t, tClub - 0.1); if (kd > 0.01) g += `<g transform="translate(1600 600) scale(${f1(kd)})"><rect x="-170" y="-230" width="340" height="420" rx="14" fill="#8A623C" ${snK(8)}/><rect x="-140" y="-200" width="280" height="360" rx="8" fill="#6A4A2E" ${snK(5)}/><circle cx="100" cy="0" r="14" fill="#F2D27A" ${snK(4)}/><g transform="rotate(-6)"><rect x="-190" y="-90" width="380" height="110" rx="12" fill="#FFF6E0" ${snK(7)}/>${dzT(0, -20, '파이트 클럽', 52, '#B8283A')}</g>${dzT(0, 150, '지하실', 30, '#F4ECD8')}</g>` + gfRing(t, tBuilt, 1600, 560, 40, 320, '#FFD24A', 12, 0.45);
  return { g, cam: [960, 540, 1] }; };
