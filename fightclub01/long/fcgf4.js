/* 파이트 클럽 편 제3장 '주먹질과 메이헴'(c1~c10) — 따뜻하고 밝은 세피아 지하실. 피 · 상처 없음(만화식 별과 '퍽'만). 영화 인물 이름표 없음. */
const fcCellar = (t, o = {}) => { const fy = o.fy || 880; let g = fcBg('#F2DDB8') + Array.from({ length: 9 }, (_, r) => Array.from({ length: 13 }, (_, c) => `<rect x="${-140 + c * 170 + (r % 2) * 85}" y="${-30 + r * 100}" width="160" height="90" rx="8" fill="#EBCB9C" stroke="#C8A070" stroke-width="4"/>`).join('')).join('');
  g += `<rect x="-400" y="${fy}" width="2720" height="600" fill="#B8946A"/><path d="M-400 ${fy} H2320" stroke="#8A6A44" stroke-width="6"/>`;
  const sw = 4 * Math.sin(t * 1.6); (o.bulbs || [960]).forEach(x => { g += `<g transform="rotate(${f1(sw)} ${x} -10)"><path d="M${x} -10 V150" stroke="#141414" stroke-width="5"/><circle cx="${x}" cy="172" r="26" fill="#FFE9A8" ${snK(4)}/><circle cx="${x}" cy="172" r="260" fill="url(#fcBulb)" opacity=".75"/></g>`; });
  return g; };
// 둘러선 사람들(뒷줄, 작게) — 손뼉
const fcCrowd = (t, fy, n = 8, x0 = 120, dx = 240, s = 0.85, skip = []) => Array.from({ length: n }, (_, i) => { const x = x0 + i * dx; if (skip.some(v => Math.abs(v - x) < 160)) return ''; return `<g opacity=".92">${snMini(x, fy - 40, s, { col: ['#E8D4B8', '#D8E4F0', '#F0DCE4', '#E4ECD8'][i % 4], arm: 0.3 + 0.3 * Math.max(0, Math.sin(t * 8 + i)) })}</g>`; }).join('');

/* c1~c2: 왜 지하실에 모여 주먹을? — 폭력 찬양 ✕ */
EM.fcwhyfist = (t, lt, a) => { const s0 = emS0('fcwhyfist'), L1 = emL1('c1'), L2 = emL1('c2');
  const tCel = dzAt('c1', ['지하실'], 0.42), tGat = dzAt('c1', ['모아'], 0.53), tFist = dzAt('c1', ['주먹'], 0.74), tWhy = dzAt('c1', ['했을까'], 0.9), tViol = dzAt('c2', ['폭력'], 0.2), tPraise = dzAt('c2', ['찬양'], 0.42), tNo = dzAt('c2', ['아닙니'], 0.72);
  let g = fcCellar(t) + `<ellipse cx="960" cy="905" rx="560" ry="70" fill="none" stroke="#FFF6E0" stroke-width="10" stroke-dasharray="26 18" opacity=".9"/>`;
  const kc = gfIn(t, tGat - 0.2); if (kc > 0.01) g += `<g opacity="${f1(clamp(kc, 0, 1))}">${fcCrowd(t, 880, 8, 80, 250, 0.9, [700, 1220])}</g>`;
  // 두 사람이 주먹을 주고받는다
  const ph = (t * 1.3) % 2, pA = t > tFist ? Math.max(0, Math.sin(Math.min(1, ph) * Math.PI)) : 0, pB = t > tFist ? Math.max(0, Math.sin(Math.max(0, ph - 1) * Math.PI)) : 0;
  g += shadow(780, 902, 70, 0.3) + shadow(1140, 902, 70, 0.3) + fcFighter(780, 880, 2.2, 1, pA, '#E5484D', pB * 0.8) + fcFighter(1140, 880, 2.2, -1, pB, '#4A8AD0', pA * 0.8);
  if (pA > 0.85) g += `<g transform="translate(1010 640)">${gfTwinkle(t, 0, 0, 34, 2, '#FFD24A')}</g>`; if (pB > 0.85) g += `<g transform="translate(910 640)">${gfTwinkle(t, 0, 0, 34, 4, '#FFD24A')}</g>`;
  g += roChip(960, 120, '지하실', gfIn(t, tCel), { fs: 40, bg: '#FFF6E0' });
  const kq = gfIn(t, tWhy - 0.2) * (1 - emE(t, L2.t0 - 0.2, L2.t0 + 0.1)); if (kq > 0.01) g += `<g transform="translate(960 330) scale(${f1(kq)})"><circle r="110" fill="#FFFFFF" ${snK(8)}/>${dzT(0, 46, '?', 140, '#C8702A')}</g>`;
  const kv = gfIn(t, tViol - 0.1); if (kv > 0.01) g += `<g transform="translate(960 330) scale(${f1(kv)})"><rect x="-300" y="-90" width="600" height="180" rx="20" fill="#FFFFFF" ${snK(8)}/>${dzT(0, 30, t > tPraise - 0.1 ? '폭력 찬양' : '폭력', 80, '#1E1A24')}</g>` + roX(1250, 260, 1.0, clamp((t - tNo) / 0.25, 0, 1));
  return { g, cam: [960, 540, lerp(1, 1.06, emE(t, L1.t0, tFist))] }; };

/* c3: 갇힌 감각 → 지하실 한 대 → '살아 있구나'(감각 마비 해제! / 현실감 +100) */
EM.fcring = (t, lt, a) => { const s0 = emS0('fcring'), L = emL1('c3');
  const tSmile = dzAt('c3', ['미소'], 0.03), tCat = dzAt('c3', ['카탈로그'], 0.07), tMon = dzAt('c3', ['모니터'], 0.12), tTrap = dzAt('c3', ['갇혀'], 0.19), tAlive = dzAt('c3', ['살아'], 0.26), tNumb = dzAt('c3', ['마비'], 0.35);
  const tNose = dzAt('c3', ['코뼈', '콧'], 0.41), tPain = dzAt('c3', ['고통'], 0.6), tAh = dzAt('c3', ['유일'], 0.65), tReal = dzAt('c3', ['가짜가'], 0.8), tLive = dzAt('c3', ['살아있', '살아 있'], 0.86), tKnow = dzAt('c3', ['깨닫'], 0.92);
  const toRing = emE(t, tNose - 0.5, tNose - 0.1);
  let g = '';
  if (toRing < 1) { // 앞부분: 밝은 사무실 유리 상자 안의 제로
    let p = fcOfficeRoom(t) + `<rect x="-400" y="-300" width="2720" height="1680" fill="#FFFFFF" opacity=".35"/>`;
    const zx = 960, zy = 900, zs = 0.95, cg = gfIn(t, tTrap - 0.2);
    p += shadow(zx, zy + 2, 90, 0.3) + fcZ({ t, seed: 41, x: zx, y: zy, s: zs, turn: 0, look: [0, 0.1], ex: emEx(t > tNumb - 0.2 ? 'z멍' : 'z빵긋'), pose: A2.pose({}) });
    // 감옥이 되는 세 가지: 가짜 미소 · 카탈로그 가구 · 모니터 숫자
    const it = [[520, 380, tSmile, fcMaskAt(0, 0, 0.75), '가짜 미소'], [960, 200, tCat, fcSofa(0, 40, 0.5, '#8FA6B8'), '카탈로그 가구'], [1400, 380, tMon, `<rect x="-90" y="-64" width="180" height="120" rx="10" fill="#2A3444" ${snK(6)}/>${dzT(0, 12, '₩ 1,290', 34, '#3DD68C', { w: 800 })}<path d="M-20 56 V80 H20 V56" fill="#5A6470" ${snK(4)}/>`, '모니터 숫자']];
    it.forEach(([x, y, tt, svg, lab], i) => { const k = gfIn(t, tt); if (k <= 0.01) return; const xx = lerp(x, lerp(x, zx, 0.35), cg), yy = lerp(y, lerp(y, 460, 0.3), cg);
      p += `<g transform="translate(${f1(xx)} ${f1(yy)}) scale(${f1(k)})"><circle r="120" fill="#FFFFFF" ${snK(6)}/>${svg}</g>` + roChip(xx, yy + 150, lab, k, { fs: 32, bg: '#FFF6E0' }); });
    if (cg > 0.01) { p += `<g opacity="${f1(clamp(cg, 0, 1))}"><rect x="${zx - 260}" y="${f1(lerp(-200, 330, clamp(cg, 0, 1)))}" width="520" height="570" rx="16" fill="#DFF0F6" fill-opacity=".25" stroke="#141414" stroke-width="8"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${zx - 200 + i * 80} ${f1(lerp(-200, 330, clamp(cg, 0, 1)))} v570" stroke="#5A6470" stroke-width="10"/>`).join('')}</g>`; }
    // 감각 게이지: 마비
    const kn = gfIn(t, tAlive - 0.2); if (kn > 0.01) p += `<g transform="translate(1560 760) scale(${f1(kn)})"><rect x="-200" y="-34" width="400" height="68" rx="34" fill="#FFFFFF" ${snK(5)}/><rect x="-188" y="-22" width="${f1(376 * lerp(0.3, 0.03, emE(t, tAlive, tNumb)))}" height="44" rx="22" fill="#9FB4D0"/>${dzT(0, -52, '감각', 32, '#2A2244')}${dzT(0, 13, t > tNumb ? '마비' : '…', 32, '#1E1A24')}</g>`;
    g += `<g opacity="${f1(1 - toRing)}">${p}</g>`; }
  if (toRing > 0.01) { // 지하실 링: 넥타이를 풀어 던지고 한 대 → 쓰러져서도 피식
    let p = fcCellar(t, { bulbs: [960] }) + fcCrowd(t, 880, 8, 80, 250, 0.9, [760, 1200]);
    const hitT = tNose + 0.1, hit = emE(t, hitT - 0.05, hitT + 0.15), down = emE(t, hitT + 0.2, hitT + 0.7), zx = 760, zy = 900, zs = 0.9;
    const tieK = clamp((t - (tNose - 0.6)) / 0.7, 0, 1); if (tieK > 0 && tieK < 1) p += `<path d="M${f1(zx + 40 + 500 * tieK)} ${f1(560 - 300 * Math.sin(tieK * Math.PI))} l16 0 l-8 70 z" fill="#5B6B8C" ${snK(4)} transform="rotate(${f1(tieK * 540)} ${f1(zx + 48 + 500 * tieK)} ${f1(590 - 300 * Math.sin(tieK * Math.PI))})"/>`;
    const op = t < hitT ? Math.max(0, Math.sin(clamp((t - (hitT - 0.5)) / 0.5, 0, 1) * Math.PI / 2)) : lerp(1, 0, emE(t, hitT + 0.1, hitT + 0.6));
    p += shadow(1200, 902, 70, 0.3) + fcFighter(1200, 880, 2.2, -1, op, '#4A8AD0', 0);
    const ex = t < hitT ? 'z결심' : t < tAh ? 'z기절' : 'z히죽', rot = -lerp(0, 70, down), yy = zy - 10 * hit;
    p += shadow(zx, zy + 2, 90, 0.3) + emZ({ t, seed: 42, x: zx - 60 * down, y: yy, s: zs, turn: 0.4, look: [0.8, -0.3], ex: emEx(ex), pose: A2.pose(down > 0.5 ? { hL: [110, 420], hR: [290, 420] } : { hL: [150, 330], hR: [260, 330] }), rot, collar: true, vest: '#F4F4F8', tee: false });
    if (t > hitT) p += `<g transform="translate(${zx + 70} ${zy - 420 * zs}) scale(${f1(gfIn(t, hitT, 4, 0.5))})"><path d="M0 -90 L24 -30 L90 -50 L44 0 L96 40 L30 40 L34 100 L0 50 L-34 100 L-30 40 L-96 40 L-44 0 L-90 -50 L-24 -30 Z" fill="#FFD24A" ${snK(6)}/>${dzT(0, 18, '퍽!', 56, '#E5484D')}</g>`.repeat(t < hitT + 0.9 ? 1 : 0) + gfEmote(t, hitT + 0.3, zx - 160, zy - 380 * zs, 'spark', { hold: 1.6 });
    // 고통 → 감각 게이지가 단번에 가득
    const kn = gfIn(t, tPain - 0.3), v = lerp(0.03, 1, emE(t, tPain, tPain + 0.5)); if (kn > 0.01) p += `<g transform="translate(1150 520) scale(${f1(kn)})"><rect x="-200" y="-34" width="400" height="68" rx="34" fill="#FFFFFF" ${snK(5)}/><rect x="-188" y="-22" width="${f1(376 * v)}" height="44" rx="22" fill="#FF7A3A"/>${dzT(0, -52, '감각', 32, '#2A2244')}${dzT(0, 13, Math.round(v * 100) + '%', 32, '#1E1A24')}</g>`;
    const kw = gfIn(t, tReal - 0.2); if (kw > 0.01) p += dzWin(1150, 320, 600, 220, '알림', `${dzT(300, 110, '감각 마비 해제!', 48, '#FFE14A')}${dzT(300, 180, '현실감 +100', 44, '#3DD68C')}`, { sc: kw, col: '#FFD24A' });
    if (t > tLive) { const hb = 1 + 0.12 * Math.max(0, Math.sin((t - tLive) * 9)); p += `<g transform="translate(${zx - 120} 520) scale(${f1(hb * gfIn(t, tLive))})"><path d="M0 40 C-80 -10 -60 -70 -20 -60 C0 -56 0 -40 0 -30 C0 -40 0 -56 20 -60 C60 -70 80 -10 0 40 Z" fill="#FF6A8A" ${snK(6)}/></g>`; }
    g += `<g opacity="${f1(toRing)}">${p}</g>`; }
  const sh = gfShake(t, tNose + 0.1, 16, 0.35), zc = emE(t, tAh - 0.2, tKnow);
  return { g, cam: [lerp(960, 800, zc) + sh[0], lerp(540, 620, zc) + sh[1], lerp(1, 1.25, zc)] }; };

/* c4: 그림자를 영웅으로 끝내지 않았다 — 받침대 위 '영웅?' → ✕, 받침대가 갈라진다 */
EM.fchero = (t, lt, a) => { const s0 = emS0('fchero'), L = emL1('c4');
  const tMaster = dzAt('c4', ['명작'], 0.3), tHero = dzAt('c4', ['영웅'], 0.65), tNot = dzAt('c4', ['않았'], 0.82);
  let g = fcCellar(t, { bulbs: [520, 1400] }) + `<path d="M760 -40 L560 880 H1360 L1160 -40 Z" fill="#FFF3C4" opacity=".45"/>`;
  const crack = emE(t, tNot, tNot + 0.4), tilt = 10 * crack;
  g += `<g transform="rotate(${f1(tilt * 0.3)} 960 880)"><rect x="760" y="640" width="400" height="240" rx="10" fill="#FFFFFF" ${snK(8)}/><rect x="730" y="610" width="460" height="40" rx="10" fill="#F2D27A" ${snK(7)}/>${crack > 0.01 ? `<path d="M960 610 L930 700 L990 760 L950 880" stroke="#141414" stroke-width="${f1(8 * crack)}" fill="none"/>` : ''}</g>`;
  g += `<g transform="rotate(${f1(tilt)} 960 610)">${fcShadow(960, 610, 0.85, t, 1, { pose: A2.pose({ hL: [110, 250], hR: [290, 250] }) })}</g>`;
  const kh = gfIn(t, tHero - 0.1); if (kh > 0.01) g += `<g transform="translate(960 120) scale(${f1(kh)})"><path d="M-170 -10 Q-100 -90 0 -96 Q100 -90 170 -10" fill="none" stroke="#6AB87A" stroke-width="22" stroke-linecap="round"/><rect x="-150" y="-50" width="300" height="100" rx="20" fill="#FFE14A" ${snK(7)}/>${dzT(0, 20, '영웅?', 56, '#1E1A24')}</g>` + gfTwinkle(t, 760, 160, 20, 1, '#FFD24A') + gfTwinkle(t, 1160, 150, 18, 3, '#FFD24A');
  g += roStamp(1390, 380, 1.3, '영웅 아님', clamp((t - tNot) / 0.3, 0, 1), '#E5484D', -10, '#FFFFFF');
  // 제로(왼쪽 아래, 올려다본다)
  g += shadow(380, 902, 80, 0.3) + fcZ({ t, seed: 43, x: 380, y: 900, s: 0.85, turn: 0.4, look: [0.7, -0.8], ex: emEx(t > tNot ? 'z의심' : t > tHero ? 'z반짝' : 'z기본'), pose: A2.pose({}) }) + roChip(960, 120, '명작인 이유', gfIn(t, tMaster) * (1 - emE(t, tHero - 0.3, tHero - 0.1)), { fs: 40, bg: '#FFF6E0' });
  return { g, cam: [960, 540, 1] }; };

/* c5~c7: 파이트 클럽 → '프로젝트 메이헴'으로 변질 — 돋보기 — 똑같이 밀고, 똑같이 입고, 이름 대신 번호, 기계처럼 복종 */
EM.fcmayhem = (t, lt, a) => { const s0 = emS0('fcmayhem'), L5 = emL1('c5'), L6 = emL1('c6'), L7 = emL1('c7');
  const tPm = dzAt('c5', ['프로젝트'], 0.4), tTer = dzAt('c5', ['테러', '조직'], 0.7), tRot = dzAt('c5', ['변질'], 0.85), tLook = dzAt('c6', ['유심히'], 0.45);
  const tGath = dzAt('c7', ['모인', '남자'], 0.2), tShave = dzAt('c7', ['머리'], 0.36), tBlack = dzAt('c7', ['검은'], 0.5), tName = dzAt('c7', ['이름'], 0.59), tOrder = dzAt('c7', ['명령'], 0.81), tObey = dzAt('c7', ['기계', '복종'], 0.88);
  const ph7 = t > L7.t0 - 0.3;
  let g = fcCellar(t, { bulbs: [480, 1440] });
  if (!ph7) { // 문 팻말이 바뀐다
    const sw = emE(t, tPm - 0.1, tPm + 0.3), dk = emE(t, tRot - 0.1, tRot + 0.4);
    g += `<rect x="760" y="300" width="400" height="580" rx="12" fill="#8A623C" ${snK(8)}/><rect x="790" y="330" width="340" height="530" rx="8" fill="#6A4A2E" ${snK(5)}/>`;
    g += `<g transform="translate(960 420) rotate(${f1(-6 + 12 * sw)})"><rect x="-260" y="-70" width="520" height="140" rx="14" fill="${sw > 0.5 ? '#2A2A2E' : '#FFF6E0'}" ${snK(8)}/>${dzT(0, 22, sw > 0.5 ? '프로젝트 메이헴' : '파이트 클럽', sw > 0.5 ? 54 : 64, sw > 0.5 ? '#FF6A5A' : '#B8283A')}</g>`;
    if (dk > 0.01) g += `<path d="M760 300 L860 460 L800 600 L900 880" stroke="#141414" stroke-width="${f1(8 * dk)}" fill="none"/>` + roStamp(1400, 300, 1.2, '변질', dk, '#7A5CC8', -10, '#FFFFFF');
    g += roChip(960, 180, '테러 조직으로', gfIn(t, tTer), { fs: 40, bg: '#FFD0D4' }) + fcCrowd(t, 880, 8, 60, 260, 0.9, [960]);
    // c6: 돋보기
    const km = gfIn(t, L6.t0 - 0.1); if (km > 0.01) { const mx = lerp(1500, 1080, emE(t, L6.t0, tLook + 0.3)), my = 520; g += `<g transform="translate(${f1(mx)} ${my}) scale(${f1(km)})"><circle r="150" fill="#DFF0F6" fill-opacity=".35" stroke="#141414" stroke-width="18"/><circle r="150" fill="none" stroke="#F2D27A" stroke-width="8"/><path d="M106 106 L220 220" stroke="#141414" stroke-width="40" stroke-linecap="round"/><path d="M106 106 L220 220" stroke="#8A623C" stroke-width="26" stroke-linecap="round"/></g>`; }
  } else { // c7: 줄 맞춰 선 사람들
    const cols = 7, rows = 3, tG0 = Math.min(tGath - 0.4, L7.t0 + 0.2), kg = gfIn(t, tG0), shave = emE(t, tShave, tShave + 0.5), black = emE(t, tBlack, tBlack + 0.5), num = emE(t, tName, tName + 0.4), obey = t > tObey ? Math.max(0, Math.sin(Math.min(1, (t - tObey) * 1.6) * Math.PI / 2)) : 0;
    const CC = ['#E8B4C8', '#BFD8F0', '#F2D27A', '#9AD0C8', '#E8A060', '#C9B8F0', '#B8D8A8'];
    // 무대 뒤의 큰 그림자(명령)
    const kS = gfIn(t, tOrder - 0.3, 2.4, 0.5); if (kS > 0.01) g += `<rect x="800" y="560" width="320" height="320" rx="10" fill="#B88A5A" ${snK(6)}/><rect x="770" y="548" width="380" height="34" rx="10" fill="#8A623C" ${snK(6)}/>` + fcShadow(960, 560, 0.7, t, clamp(kS, 0, 1), { pose: A2.pose({ hR: [330, 240] }) }) + `<g transform="translate(1200 260) scale(${f1(kS)})"><rect x="-120" y="-50" width="240" height="100" rx="20" fill="#FFFFFF" ${snK(6)}/>${dzT(0, 16, '명령!', 44, '#E5484D')}</g>`;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const i = r * cols + c, x = 220 + c * 250 + (r % 2) * 125, y = 640 + r * 120, s = 0.78 + r * 0.16, k = gfIn(t, tG0 + i * 0.03); if (k <= 0.01) continue;
      const col = black > 0.5 ? '#3A3A44' : CC[(i * 3) % 7], hair = shave < 0.5 && i % 3 !== 2;
      let fig = snMini(x, y, s, { col, arm: obey > 0.1 ? -0.9 * obey : 0.15 + (black < 0.5 ? 0.15 * Math.sin(t * 4 + i) : 0) });
      if (hair) fig += `<path d="M${f1(x - 20 * s)} ${f1(y - 102 * s)} q${f1(20 * s)} ${f1(-22 * s)} ${f1(40 * s)} 0" stroke="#5A4632" stroke-width="${f1(10 * s)}" fill="none" stroke-linecap="round"/>`;
      const tag = num > 0.5 ? 'No.' + String(i + 1).padStart(2, '0') : ['민수', '지훈', '영호', '태식', '준', '현우', '석진'][(i * 5) % 7];
      if (num > 0.01 || t > tG0 + 0.4) fig += `<rect x="${f1(x - 46 * s)}" y="${f1(y - 38 * s)}" width="${f1(92 * s)}" height="${f1(30 * s)}" rx="5" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>${dzT(x, y - 15 * s, tag, 22 * s, num > 0.5 ? '#E5484D' : '#1E1A24', { w: 800 })}`;
      g += `<g opacity="${f1(clamp(k, 0, 1))}">${fig}</g>`; }
    g += roChip(420, 120, '똑같이 밀고', gfIn(t, tShave), { fs: 36, bg: '#FFF6E0' }) + roChip(960, 120, '똑같이 입고', gfIn(t, tBlack), { fs: 36, bg: '#FFF6E0' }) + roChip(1500, 120, '이름 대신 번호', gfIn(t, tName), { fs: 36, bg: '#FFD0D4' });
    g += roStamp(1560, 400, 1.1, '복종', clamp((t - tObey) / 0.3, 0, 1), '#E5484D', -8, '#FFFFFF'); }
  return { g, cam: [960, 540, ph7 ? 1 : lerp(1, 1.08, emE(t, L6.t0, tLook + 0.4))] }; };

/* c8~c9: 데칼코마니 — 왼쪽 출근 행렬 / 오른쪽 제복 행렬이 겹친다. 경고창: 시스템 탈출 시도… → ERROR: 새 시스템에 종속됨 */
EM.fcdecal = (t, lt, a) => { const s0 = emS0('fcdecal'), L8 = emL1('c8'), L9 = emL1('c9');
  const tBreak = dzAt('c9', ['부수'], 0.14), tOut = dzAt('c9', ['뛰쳐'], 0.22), tEnd = dzAt('c9', ['결국'], 0.35), tTot = dzAt('c9', ['전체주의'], 0.65), tPart = dzAt('c9', ['부품'], 0.79);
  const fold = emE(t, tEnd - 0.2, tEnd + 0.8);
  let g = `<rect x="-400" y="-300" width="1360" height="1680" fill="#E4EEF4"/><rect x="960" y="-300" width="1360" height="1680" fill="#F2DDB8"/><rect x="-400" y="860" width="2720" height="600" fill="#B8C4CC"/><rect x="960" y="860" width="1360" height="600" fill="#B8946A"/>`;
  g += dzT(480, 120, '회사', 52, '#2E5C9A') + dzT(1440, 120, '메이헴', 52, '#8A3A1A');
  // 두 행렬: 접히면서 가운데로 모여 겹친다
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { const s = 0.95 + r * 0.15, y = 760 + r * 100, step = Math.sin(t * 6 + c) * 0.4;
    const xl = lerp(160 + c * 200, 960 + (c - 1.5) * 200, fold), xr = lerp(1760 - c * 200, 960 - (c - 1.5) * 200, fold);
    g += snMini(xl, y, s, { col: '#E8ECF4', leg: step, arm: 0.1 }) + `<path d="M${f1(xl)} ${f1(y - 70 * s)} v${f1(30 * s)}" stroke="#2E5C9A" stroke-width="${f1(8 * s)}"/>`;
    g += `<g opacity="${f1(lerp(1, 0.6, fold))}">${snMini(xr, y, s, { col: '#3A3A44', leg: step, arm: -0.9 })}</g>`; }
  if (fold < 0.99) g += `<path d="M960 -40 V1120" stroke="#141414" stroke-width="8" stroke-dasharray="20 16" opacity="${f1(1 - fold)}"/>`;
  g += roChip(960, 560, '똑같다', gfIn(t, tEnd + 0.8), { fs: 52, bg: '#FFE14A' });
  // 경고창
  const k1 = gfIn(t, tBreak - 0.2) * (1 - emE(t, tTot - 0.1, tTot + 0.1)), pr = clamp((t - tOut) / 1.6, 0, 0.92);
  if (k1 > 0.01) g += dzWin(960, 330, 640, 200, '시스템', `${dzT(320, 94, '시스템 탈출 시도…', 44, '#FFFFFF')}<rect x="60" y="124" width="520" height="34" rx="17" fill="#3A4458"/><rect x="66" y="130" width="${f1(508 * pr)}" height="22" rx="11" fill="#3DD68C"/>`, { sc: k1, col: '#9AD0C8' });
  const k2 = gfIn(t, tTot); if (k2 > 0.01) g += dzWin(960, 330, 700, 200, '오류', `${dzT(350, 96, 'ERROR', 56, '#FF5A5A')}${dzT(350, 160, '새 시스템에 종속됨', 42, '#FFFFFF')}`, { sc: k2, col: '#FF5A5A' });
  // 톱니(부품)
  const kp = gfIn(t, tPart); if (kp > 0.01) g += `<g transform="translate(1560 560) scale(${f1(kp)}) rotate(${f1(t * 60)})">${Array.from({ length: 8 }, (_, i) => `<rect x="-16" y="-96" width="32" height="40" rx="6" fill="#9FB4D0" ${snK(5)} transform="rotate(${i * 45})"/>`).join('')}<circle r="70" fill="#9FB4D0" ${snK(6)}/><circle r="24" fill="#E4EEF4" ${snK(5)}/></g>` + roChip(1560, 700, '부품', kp, { fs: 40, bg: '#FFFFFF' });
  // 제로(c8: 소름)
  const kz = gfIn(t, L8.t0 - 0.2) * (1 - emE(t, tBreak - 0.3, tBreak)); if (kz > 0.01) g += `<g opacity="${f1(clamp(kz, 0, 1))}">${shadow(960, 902, 80, 0.3)}${fcZ({ t, seed: 44, x: 960, y: 900, s: 0.9, turn: 0, look: [0, -0.2], ex: emEx('z소름'), pose: A2.pose({ hL: [150, 330], hR: [250, 330] }) })}</g>` + gfEmote(t, L8.t0 + 0.2, ...gfAbove(960, 900, 0.9, 60, -40), 'shock', { hold: 1.4 });
  const sh = gfShake(t, tTot, 10, 0.3); return { g, cam: [960 + sh[0], 540 + sh[1], 1] }; };

/* c10: 통합 실패(퍼즐 두 조각이 튕겨 나간다) → 운전대를 그림자에게 통째로 → 다시 쇠사슬(또 다른 광기의 노예) */
const fcPiece = (x, y, s, col, rot = 0, flip = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(s * flip)} ${f1(s)})"><path d="M-110 -110 H0 Q-10 -70 20 -60 Q50 -50 50 -20 Q50 10 20 20 Q-10 30 0 70 V110 H-110 Z" fill="${col}" ${snK(8)}/></g>`;
EM.fcwheel = (t, lt, a) => { const s0 = emS0('fcwheel'), L = emL1('c10');
  const tJ = L.t0 + 0.2, tSh = dzAt('c10', ['그림자를'], 0.15), tInt = dzAt('c10', ['통합'], 0.26), tFail = dzAt('c10', ['못하고'], 0.3), tWh = dzAt('c10', ['운전'], 0.46), tHand = dzAt('c10', ['넘겨'], 0.55), tFree = dzAt('c10', ['자유'], 0.67), tNot = dzAt('c10', ['아니라'], 0.72), tMad = dzAt('c10', ['광기'], 0.86), tSlave = dzAt('c10', ['노예'], 0.9);
  let g = fcCellar(t, { bulbs: [960] });
  // 융 카드(처음)
  const kj = gfIn(t, tJ) * (1 - emE(t, tSh, tSh + 0.3)); if (kj > 0.01) g += `<g transform="translate(260 300) scale(${f1(kj)})"><rect x="-190" y="-190" width="380" height="330" rx="20" fill="#FFFFFF" ${snK(7)}/>${fcJung({ t, seed: 45, x: 0, y: 110, s: 0.5, turn: 0.3, look: [0.6, 0], ex: emEx('z기본'), pose: A2.pose({ hR: [330, 250] }), headFx: FC_JUNG })}${dzT(0, -150, '칼 융', 36, '#5A4632')}</g>`;
  // 퍼즐 두 조각(통합 실패)
  let pz = ''; const kp = gfIn(t, tInt - 0.3) * (1 - emE(t, tWh - 0.4, tWh)); if (kp > 0.01) { const app = emE(t, tInt - 0.2, tFail), bounce = emE(t, tFail, tFail + 0.4);
    const gap = lerp(260, 8, app) + 300 * bounce; pz += `<g opacity="${f1(clamp(kp, 0, 1))}">${fcPiece(960 - gap / 2 - 55, 340, 1.2, '#FFFFFF', -20 * bounce)}${fcPiece(960 + gap / 2 + 55, 340, 1.2, '#2A2238', 20 * bounce, -1)}${dzT(960 - gap / 2 - 110, 350, '나', 52, '#1E1A24')}${dzT(960 + gap / 2 + 110, 350, '그림자', 40, '#F2F0FF')}</g>` + roChip(960, 180, '통합', gfIn(t, tInt), { fs: 42, bg: '#E6DCFF' }) + roX(960, 340, 1.2, clamp((t - tFail) / 0.25, 0, 1) * clamp(kp, 0, 1)); }
  // 운전대 넘기기 → 사슬
  const zx = 520, zy = 900, zs = 0.9, sx = 1400, sy = 900, kz = gfIn(t, s0 + 0.1);
  if (kz > 0.01) { const hk = emE(t, tHand - 0.1, tHand + 0.5), wx = lerp(zx + 120, sx - 110, hk), wy = lerp(zy - 250 * zs, sy - 247, hk) - 70 * Math.sin(hk * Math.PI), kwh = gfIn(t, tWh - 0.5);
    g += `<g opacity="${f1(clamp(kz, 0, 1))}">${shadow(zx, zy + 2, 80, 0.3)}${fcZ({ t, seed: 46, x: zx, y: zy, s: zs, turn: 0.4, look: [0.8, 0], ex: emEx(t > tSlave ? 'z울먹' : t > tFree ? 'z반짝' : 'z멍'), pose: A2.pose(hk < 0.3 && kwh > 0.3 ? { hR: [300, 330] } : {}) })}${fcShadow(sx, sy, 0.95, t, 1, { pose: A2.pose({ hL: hk > 0.6 ? [110, 300] : [140, 400] }) })}${kwh > 0.01 ? fcWheel(wx, wy, 0.7 * kwh, hk * 300, hk > 0.5 ? '#9C7CFF' : '#5A6470') : ''}</g>`;
    g += roChip(960, 180, '운전대 통째로', gfIn(t, tWh) * (t > tInt ? 1 : 0), { fs: 40, bg: '#FFFFFF' }) + roChip(zx, 300, '자유?', gfIn(t, tFree) * (1 - emE(t, tNot, tNot + 0.3)), { fs: 44, bg: '#FFE14A' });
    const kc = clamp((t - tMad) / 0.7, 0, 1); if (kc > 0.01) { const nx = zx, ny = zy - 255 * zs, n = 12; let ch = '';
      for (let i = 0; i < n * kc; i++) { const u = i / n, x = lerp(nx + 46, sx - 95, u), y = lerp(ny, sy - 260, u) + 40 * Math.sin(u * Math.PI); ch += i % 2 ? `<path d="M${f1(x - 15)} ${f1(y)} H${f1(x + 15)}" stroke="#141414" stroke-width="14" stroke-linecap="round"/><path d="M${f1(x - 15)} ${f1(y)} H${f1(x + 15)}" stroke="#A8B0BC" stroke-width="7" stroke-linecap="round"/>` : `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="24" ry="13" fill="none" stroke="#141414" stroke-width="12"/><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="24" ry="13" fill="none" stroke="#A8B0BC" stroke-width="6"/>`; }
      g += `<ellipse cx="${f1(nx)}" cy="${f1(ny)}" rx="${f1(52 * zs)}" ry="${f1(16 * zs)}" fill="none" stroke="#141414" stroke-width="16"/><ellipse cx="${f1(nx)}" cy="${f1(ny)}" rx="${f1(52 * zs)}" ry="${f1(16 * zs)}" fill="none" stroke="#A8B0BC" stroke-width="8"/>` + ch; }
    g += roStamp(960, 330, 1.2, '또 다른 노예', clamp((t - tSlave) / 0.3, 0, 1), '#E5484D', -8, '#FFFFFF'); }
  g += pz;
  return { g, cam: [960, 540, 1] }; };
