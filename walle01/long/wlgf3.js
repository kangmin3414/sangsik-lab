/* 월-E 편 4~5막 장면: 심화(깡통이의 비효율적인 다정함, c1~c13) · 현실 연결 & 엔딩(d1~d15). wlgf2.js 다음에 읽는다.
   4막은 따뜻한 낡은 테이프 틀(4:3, 가장자리는 밝은 모래색 — 검은 띠 없음). 흰 로봇은 우리 디자인(네모나게 둥근 몸 + 짧은 다리 + 점 눈). */
const wlDefs3 = () => `<linearGradient id="wlAmber" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD9A0"/><stop offset="1" stop-color="#FFF3DA"/></linearGradient>
<linearGradient id="wlRainSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#AFC4EC"/><stop offset="1" stop-color="#E6ECF8"/></linearGradient>
<linearGradient id="wlNightB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A4FA8"/><stop offset="1" stop-color="#7C92E0"/></linearGradient>
<linearGradient id="wlMorn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE3A8"/><stop offset="1" stop-color="#FFF8E8"/></linearGradient>
<linearGradient id="wlDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8CCBF5"/><stop offset="1" stop-color="#F2FBFF"/></linearGradient>
<radialGradient id="wlSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6C8" stop-opacity=".95"/><stop offset="1" stop-color="#FFD27A" stop-opacity="0"/></radialGradient>`;

// 낡은 테이프 틀(4:3 가운데, 양옆은 밝은 모래색 판 + 주사선 + REC 표시)
function wlVhs(t, k, rec) { if (k <= 0.01) return ''; const w = 240 * clamp(k, 0, 1);
  let g = `<rect x="-600" y="-600" width="${f1(600 + w)}" height="2280" fill="#EAD2AC"/><rect x="${f1(1920 - w)}" y="-600" width="${f1(600 + w)}" height="2280" fill="#EAD2AC"/><path d="M${f1(w)} -600 V1700 M${f1(1920 - w)} -600 V1700" stroke="#B88A5A" stroke-width="10"/>`;
  g += Array.from({ length: 27 }, (_, i) => `<rect x="${f1(w)}" y="${i * 40 + ((t * 60) % 40)}" width="${f1(1920 - 2 * w)}" height="3" fill="#FFFFFF" opacity=".08"/>`).join('');
  g += `<rect x="${f1(w)}" y="0" width="${f1(1920 - 2 * w)}" height="1080" fill="#FFB060" opacity=".08"/>`;
  if (rec) { const on = Math.floor(t * 2) % 2; g += `<g data-qa="hud" transform="translate(${f1(1920 - w - 420)} 40)"><rect x="0" y="0" width="390" height="${rec.length > 1 ? 120 : 70}" rx="16" fill="#FFF4E0" stroke="#C8783A" stroke-width="5" opacity=".95"/><circle cx="34" cy="35" r="12" fill="${on ? '#E5484D' : '#F2A0A0'}"/>${wlT(58, 46, 'REC · ' + rec[0], 28, '#8A4A1E', { a: 'start', w: 800 })}${rec[1] ? wlT(24, 98, rec[1], 26, '#8A5A2E', { a: 'start', w: 700 }) : ''}</g>`; }
  return g; }
// 쓰레기 큐브(압축한 덩어리) · 큐브 탑
const wlCube = (x, y, s, seed) => { const c = ['#C8A27A', '#B8946A', '#D2B08A', '#A88A62'][seed % 4]; return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><rect x="-50" y="-100" width="100" height="100" fill="${c}" ${wlK(5)}/>` + Array.from({ length: 4 }, (_, i) => `<rect x="${f1(-40 + 70 * hash(seed * 9 + i))}" y="${f1(-90 + 70 * hash(seed * 7 + i * 3))}" width="${f1(10 + 14 * hash(seed + i))}" height="${f1(8 + 10 * hash(seed * 3 + i))}" fill="${['#8AB4C8', '#E89A8A', '#9AC88A', '#E8D48A'][i]}" opacity=".85"/>`).join('') + `</g>`; };
const wlTower = (x, n, s, seed) => Array.from({ length: n }, (_, i) => wlCube(x + (hash(seed + i) - 0.5) * 20 * s, 880 - i * 100 * s, s, seed + i)).join('');
// 쓰레기 큐브 탑이 늘어선 밝은 호박빛 지구
function wlEarthSet(t, o = {}) { let g = wlBg(o.sky || 'url(#wlAmber)');
  if (!o.noSun) g += `<circle cx="1500" cy="230" r="220" fill="url(#wlSun)"/><circle cx="1500" cy="230" r="70" fill="#FFF0B8" ${wlK(5)}/>`;
  g += `<g opacity=".5">${wlTower(330, 8, 0.8, 3)}${wlTower(560, 5, 0.8, 11)}${wlTower(1380, 7, 0.8, 21)}${wlTower(1600, 9, 0.8, 31)}</g>` + wlTower(400, 3, 1.0, 41) + wlTower(1530, 4, 1.0, 51);
  g += gfHill(800, 40, 1100, '#E8C898', 200) + `<rect x="-600" y="880" width="3120" height="900" fill="#D8B48A"/><path d="M-600 880 H2520" stroke="#141414" stroke-width="6"/>`;
  return g; }
// 흰 로봇(우리 디자인): 네모나게 둥근 몸 + 회색 얼굴판의 점 눈 + 짧은 다리. off면 눈을 감고 불이 꺼진다
function wlWhite(t, x, y, s, o = {}) { const off = o.off, bob = off ? 0 : 3 * Math.sin(t * 2.6);
  const eyes = off ? `<path d="M-34 -268 h24 M10 -268 h24" stroke="#141414" stroke-width="7" stroke-linecap="round"/>` : `<circle cx="-22" cy="-268" r="11" fill="#141414"/><circle cx="22" cy="-268" r="11" fill="#141414"/><circle cx="-19" cy="-272" r="4" fill="#FFF"/><circle cx="25" cy="-272" r="4" fill="#FFF"/>`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s * (o.flip ? -1 : 1))} ${f1(s)})"><ellipse cx="0" cy="6" rx="90" ry="14" fill="#000" opacity=".14"/><rect x="-46" y="-70" width="30" height="70" rx="12" fill="#E8EEF4" ${wlK(5)}/><rect x="16" y="-70" width="30" height="70" rx="12" fill="#E8EEF4" ${wlK(5)}/>` +
    `<g transform="translate(0 ${f1(bob)})"><rect x="-78" y="-210" width="156" height="150" rx="44" fill="#FFFFFF" ${wlK(7)}/><circle cx="0" cy="-140" r="16" fill="${off ? '#D8DEE6' : '#FFB8D6'}" ${wlK(4)}/><path d="M-78 -170 Q-104 -130 -92 -96" stroke="#141414" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-78 -170 Q-104 -130 -92 -96" stroke="#FFFFFF" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M78 -170 Q104 -130 92 -96" stroke="#141414" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M78 -170 Q104 -130 92 -96" stroke="#FFFFFF" stroke-width="8" fill="none" stroke-linecap="round"/>` +
    `<rect x="-74" y="-320" width="148" height="104" rx="40" fill="#FFFFFF" ${wlK(7)}/><rect x="-56" y="-300" width="112" height="64" rx="28" fill="${off ? '#DCE2EA' : '#EEF3F8'}" stroke="#141414" stroke-width="4"/>${eyes}${off ? '' : `<circle cx="-40" cy="-246" r="7" fill="#FFB8C8" opacity=".7"/><circle cx="40" cy="-246" r="7" fill="#FFB8C8" opacity=".7"/>`}<circle cx="0" cy="-330" r="9" fill="${off ? '#C8D0DA' : '#7FE0FF'}" ${wlK(4)}/></g></g>`; }
// 수집품(상표 없음): 반지 케이스 · 장난감 큐브 · 라이터
const wlRingBox = (x, y, s) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><rect x="-34" y="-30" width="68" height="34" rx="8" fill="#C8486A" ${wlK(4)}/><path d="M-34 -30 Q0 -64 34 -30 Z" fill="#E86A8A" ${wlK(4)}/><circle cx="0" cy="-34" r="8" fill="#FFE14A" ${wlK(3)}/></g>`;
const wlToyCube = (x, y, s) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><rect x="-32" y="-64" width="64" height="64" rx="8" fill="#FFFFFF" ${wlK(4)}/>` + Array.from({ length: 9 }, (_, i) => `<rect x="${-28 + (i % 3) * 19}" y="${-60 + Math.floor(i / 3) * 19}" width="17" height="17" rx="3" fill="${['#FF6A6A', '#FFE14A', '#4BB4E6', '#6CC77A', '#FF9A4A', '#FFFFFF'][(i * 5) % 6]}"/>`).join('') + `</g>`;
const wlLighter = (x, y, s, t) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><rect x="-20" y="-56" width="40" height="56" rx="6" fill="#D8DEE6" ${wlK(4)}/><rect x="-20" y="-70" width="40" height="18" rx="4" fill="#B8C0CA" ${wlK(4)}/><path d="M-12 -44 h24" stroke="#FFF" stroke-width="4" opacity=".8"/>${t > 0 ? gfTwinkle(t, 16, -70, 14, 2, '#FFF6C8') : ''}</g>`;
const wlTape = (x, y, s) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><rect x="-70" y="-42" width="140" height="84" rx="10" fill="#3A3F4A" ${wlK(5)}/><rect x="-50" y="-26" width="100" height="40" rx="6" fill="#F2E2C0"/><circle cx="-24" cy="-6" r="12" fill="#3A3F4A"/><circle cx="24" cy="-6" r="12" fill="#3A3F4A"/></g>`;
const wlUmb = (x, y, s, col = '#F2A0B8') => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M-200 0 Q-200 -150 0 -160 Q200 -150 200 0 Q170 -24 134 0 Q100 -24 66 0 Q33 -24 0 0 Q-33 -24 -66 0 Q-100 -24 -134 0 Q-170 -24 -200 0 Z" fill="${col}" ${wlK(7)}/><path d="M0 -160 V-180" stroke="#141414" stroke-width="7"/><path d="M-100 -150 Q-80 -60 -66 0 M100 -150 Q80 -60 66 0" stroke="#141414" stroke-width="3" opacity=".5" fill="none"/></g>`;

/* ======================= 4막 · 심화: 비효율적인 다정함 ======================= */
/* c1~c3: 낡은 테이프 틀 — 호박빛 지구, 홀로 남은 깡통이. 무감각해진 승객들(작은 창) ↔ 가장 인간다운 존재 */
EM.wlvhs = (t, lt, a) => { const s0 = emS0('wlvhs'), L1 = emL1('c1'), L2 = emL1('c2'), L3 = emL1('c3');
  const tPara = wlA('c1', ['역설'], 0.5), tHero = wlA('c1', ['주인공', '월이'], 0.75);
  const tConv = wlA('c2', ['편리함'], 0.25), tMach = wlA('c2', ['기계처럼', '기계'], 0.55), tNumb = wlA('c2', ['무감각'], 0.8);
  const tAlone = wlA('c3', ['홀로'], 0.08), tEarth = wlA('c3', ['지구'], 0.15), tYears = wlA('c3', ['지구'], 0.15) + 0.5, tPress = wlA('c3', ['압축'], 0.4), tOld = wlA('c3', ['낡은'], 0.48), tHuman = wlA('c3', ['인간다운'], 0.78);
  const tape = emE(t, s0, s0 + 0.7);
  let g = wlEarthSet(t), ui = '';
  // 깡통이: 쓰레기를 압축해 큐브를 내놓는다
  if (t > tHuman) g += `<circle cx="960" cy="600" r="${f1(300 * Math.min(1, gfIn(t, tHuman)))}" fill="url(#wlWarm)" opacity=".85"/>`;
  const pr = t > tPress - 0.2 ? ((t - tPress + 0.2) % 2.2) / 2.2 : 0, squash = pr > 0 && pr < 0.25 ? Math.sin(pr / 0.25 * Math.PI) * 0.12 : 0;
  const roll = emE(t, s0 + 0.6, L1.t1 - 0.5), cxr = lerp(560, 960, roll);
  g += `<g transform="translate(${f1(cxr)} 880) scale(${f1(1 + squash)} ${f1(1 - squash)}) translate(${f1(-cxr)} -880)">${wlCan(t, cxr, 880, 1.15, { seed: 3, look: t > tHuman ? 0.3 : roll < 1 ? 0.8 : -0.2, tilt: roll > 0 && roll < 1 ? 3 * Math.sin(t * 9) : 0, armL: [-100, -80], armR: [100, -80] })}</g>`;
  if (t > tPress) for (let i = 0; i < 3; i++) { const born = tPress + 0.5 + i * 2.2; if (t > born) g += wlCube(1160 + i * 110, 880, 0.9, 60 + i); }
  if (t > tPress - 0.3) g += Array.from({ length: 5 }, (_, i) => `<rect x="${f1(1080 + 30 * Math.sin(t * 3 + i))}" y="${f1(780 + i * 14)}" width="18" height="12" fill="${['#8AB4C8', '#E89A8A', '#9AC88A', '#E8D48A', '#C8A27A'][i]}" ${wlK(2)} opacity="${f1(1 - pr)}"/>`).join('');
  // c2: 작은 창 — 라운지의 승객들이 회색으로(무감각)
  const kw = gfIn(t, tConv - 0.2) * gfOut(t, tAlone + 0.2, 0.3);
  if (kw > 0.01) { ui += `<g transform="translate(560 380) scale(${f1(Math.min(1.04, kw))})"><rect x="-320" y="-200" width="640" height="400" rx="26" fill="#EAF4FF" ${wlK(8)}/><g clip-path="url(#wlWin)"><g transform="translate(-960 -560) scale(1)" filter="${t > tMach ? 'url(#wlBw)' : ''}">${[700, 960, 1220].map((x, i) => wlRider(t, x, 760, 0.55, { seed: 90 + i, holo: 1, cup: 1, col: ['#FFD6E4', '#D6F0FF', '#FFF0C8'][i], ex: emEx(t > tMach ? 'z졸음' : 'z멍') })).join('')}</g></g></g>`;
    ui += `<defs><clipPath id="wlWin"><rect x="-310" y="-190" width="620" height="380" rx="20"/></clipPath></defs>`;
    ui += wlChip(t, tMach, 560, 620, '기계처럼 무감각', { size: 40, bg: '#E3E7EE' }); }
  ui += `<g opacity="${f1(gfOut(t, L2.t0, 0.3))}">${wlChip(t, tPara, 960, 220, '가장 먹먹한 역설', { size: 46, bg: '#FFF3DA' })}${wlChip(t, tHero, 960, 330, '주인공 로봇', { size: 36, bg: '#FFFFFF' })}</g>`;
  ui += `<g opacity="${f1(gfOut(t, tHuman - 0.2, 0.3))}">${wlChip(t, tAlone, 760, 250, '홀로 지구에', { size: 40, bg: '#FFFFFF' })}${wlChip(t, tYears, 1160, 250, '700년', { size: 44, bg: '#FFE14A', icon: 'clock' })}${wlChip(t, tPress + 0.2, 1320, 560, '쓰레기 압축', { size: 36, bg: '#F2E2C8' })}</g>`;
  if (t > tHuman) ui += wlChip(t, tHuman, 960, 260, '우주에서 가장 인간다운 존재', { size: 46, bg: '#FFF3C4', icon: 'heart' }) + gfEmote(t, tHuman + 0.3, 1060, 500, 'heart', { hold: 1.6 });
  ui = wlVhs(t, tape, ['오래된 테이프']) + ui + wlStage(t, s0 + 0.5, 4, '비효율적인 다정함', '#C8783A');
  return { g, over: ui, cam: [960, 540, 1] }; };

/* c4~c6: 깡통이의 하루 — 효율만 따지면 큐브를 쌓기만 하면 된다. 그런데 멈춰 서서 쓸모없는 물건을 모은다(반지 케이스 · 장난감 큐브 · 라이터, 상표 없음) */
EM.wlday = (t, lt, a) => { const s0 = emS0('wlday'), L5 = emL1('c5'), L6 = emL1('c6');
  const tDaily = s0 + 0.35;      // v2: c4 줄을 뺐다(장면 첫머리에 제목 칩)
  const tEff = wlA('c5', ['효율'], 0.1), tCube = wlA('c5', ['네모나게', '네모'], 0.5), tStack = wlA('c5', ['쌓기', '싹히', '쌓'], 0.78);
  const tStop = wlA('c6', ['멈춰'], 0.15), tRing = wlA('c6', ['반지'], 0.3), tToy = wlA('c6', ['큐브', '루빅'], 0.42), tLight = wlA('c6', ['라이터', '지포'], 0.55), tUse = wlA('c6', ['쓸모없는', '쓸모'], 0.7), tKeep = wlA('c6', ['소중히', '모아'], 0.88);
  let g = wlEarthSet(t), ui = '';
  // 오른쪽: 나무 상자 선반(집)
  g += `<rect x="1180" y="520" width="400" height="360" rx="12" fill="#D8A36A" ${wlK(7)}/><path d="M1180 640 H1580 M1180 760 H1580" stroke="#8A623C" stroke-width="10"/>`;
  // 효율: 큐브 셋이 착착 쌓인다
  const st = [0, 1, 2].map(i => gfIn(t, tStack - 0.3 + i * 0.25));
  st.forEach((k, i) => { if (k > 0.01) g += `<g transform="translate(560 ${f1(880 - i * 110 - 60 * (1 - Math.min(1, k)))})">${wlCube(0, 0, 1.1, 70 + i)}</g>`; });
  // 깡통이: c5에서는 큐브 옆, c6에서 멈춰 서서 물건을 하나씩 집어 선반에
  const walk = emE(t, tStop - 1.2, tStop), cx = lerp(780, 920, walk);
  const items = [[tRing, wlRingBox, 1280, 640, 1.1], [tToy, wlToyCube, 1380, 640, 1.0], [tLight, wlLighter, 1480, 640, 1.0]];
  let hold = '';
  items.forEach(([tk, f, sx, sy, sc], i) => { const pick = emE(t, tk - 0.3, tk + 0.5); if (t < tk - 0.3) { g += f(cx + 140 + i * 50, 880, sc * 0.9, t); return; } if (pick < 1) hold = f(0, -150, sc * 0.9, t); else g += `<g transform="translate(${sx} ${sy})">${f(0, 0, sc, t)}</g>`; });
  const press = t > tCube - 0.3 && t < tStack + 0.8 ? Math.abs(Math.sin((t - tCube) * 7)) : 0;      // v2: 큐브를 꾹꾹 눌러 뭉쳐 쌓는 손(효율의 일)
  g += wlCan(t, cx, 880, 1.0, { seed: 5, look: t > tStop ? 0.6 : -0.6, tilt: t > tStop && t < tRing ? 8 * Math.sin(t * 6) : -6 * press, armL: [-90 - 40 * press, -110 + 30 * press], armR: hold ? [80, -150] : t < tStop ? [-60 - 30 * press, -120 + 20 * press] : [100, -100], hold });
  if (t > tStop) ui += gfEmote(t, tStop, cx + 60, 520, 'q', { hold: 1.2 });
  ui += `<g opacity="${f1(gfOut(t, L5.t0 + 1.4, 0.3))}">${wlChip(t, tDaily, 960, 260, '깡통이의 하루', { size: 46, bg: '#FFFFFF', icon: 'sun' })}</g>`;
  ui += `<g opacity="${f1(gfOut(t, tStop, 0.3))}">${wlChip(t, tEff, 560, 300, '효율만 따지면', { size: 42, bg: '#E3E7EE' })}${wlChip(t, tCube, 760, 420, '네모나게 뭉쳐 쌓기', { size: 36, bg: '#FFFFFF' })}</g>`;
  ui += wlChip(t, tRing, 1280, 460, '반지 케이스', { size: 30, bg: '#FFFFFF' }) + wlChip(t, tToy, 1430, 380, '장난감 큐브', { size: 30, bg: '#FFFFFF' }) + wlChip(t, tLight, 1500, 300, '라이터', { size: 30, bg: '#FFFFFF' });
  ui += wlChip(t, tUse, 760, 260, '쓸모없는 물건', { size: 40, bg: '#F2E2C8' }) + `<g data-qa="cover" transform="translate(760 380)">${gfStamp(t, tKeep, '보물', { size: 60, rot: -6, col: '#E5487A' })}</g>`;
  const n = [tRing, tToy, tLight].filter(x => t > x + 0.5).length;
  ui = wlVhs(t, 1, ['오래된 테이프', n ? `수집품 +${n}` : '']) + ui;
  return { g, over: ui, cam: [960, 540, lerp(1, 1.04, emE(t, L5.t0, L6.t1))] }; };      // v2: 천천히 다가가는 카메라

/* c7: 밤(밝은 남색) — 상자 집 안, 낡은 테이프를 틀어 둔 작은 TV(뒷면만, 화면은 보이지 않는다). 깡통이가 두 손을 가만히 맞잡는다 */
EM.wltape = (t, lt, a) => { const s0 = emS0('wltape'), L = emL1('c7');
  const tTape = wlA('c7', ['비디오테이프', '테이프'], 0.15), tPlay = wlA('c7', ['테이프', '비디오'], 0.2) + 0.2, tHand = wlA('c7', ['손을 잡는', '잡는'], 0.55), tCopy = wlA('c7', ['따라'], 0.68), tClasp = wlA('c7', ['맞잡아', '맞잡'], 0.88);
  let g = wlBg('url(#wlNightB)') + dzStars(t, 50, 21, -100, 500) + gfMoon(1560, 170, 50, t), ui = '';
  // 상자 집 안(따뜻한 나무 벽) + 줄 전구
  g += `<rect x="120" y="260" width="1680" height="620" rx="30" fill="#E8B880" ${wlK(9)}/><rect x="150" y="290" width="1620" height="560" rx="22" fill="#F4CF9A"/>` + Array.from({ length: 13 }, (_, i) => { const x = 220 + i * 120, y = 330 + 26 * Math.sin(i * 0.9); return `<circle cx="${x}" cy="${f1(y)}" r="12" fill="${['#FFE14A', '#FFB8D6', '#9FEAFF'][i % 3]}" ${wlK(3)}/><circle cx="${x}" cy="${f1(y)}" r="${f1(26 + 4 * Math.sin(t * 3 + i))}" fill="url(#wlWarm)" opacity=".7"/>`; }).join('') + `<path d="M160 330 Q960 420 1760 330" stroke="#141414" stroke-width="3" fill="none"/>`;
  g += `<rect x="1360" y="560" width="300" height="320" rx="10" fill="#D8A36A" ${wlK(6)}/><path d="M1360 700 H1660" stroke="#8A623C" stroke-width="8"/>${wlRingBox(1430, 690, 1)}${wlToyCube(1520, 690, 0.9)}${wlLighter(1600, 690, 0.9, 0)}`;
  g += `<rect x="-600" y="880" width="3120" height="900" fill="#C89A6A"/><path d="M-600 880 H2520" stroke="#141414" stroke-width="6"/>`;
  // TV(뒷면이 보이게, 오른쪽을 향해 빛이 나온다)
  const on = t > tPlay - 0.2, fl = 0.5 + 0.2 * Math.sin(t * 9) + 0.1 * Math.sin(t * 23);
  if (on) g += `<path d="M640 620 L960 470 L960 820 Z" fill="#BFE4FF" opacity="${f1(0.32 * fl)}"/>`;
  g += `<g transform="translate(560 880)"><rect x="-70" y="-120" width="140" height="120" fill="#B88A5A" ${wlK(5)}/><path d="M-120 -330 L60 -350 L100 -120 L-100 -120 Z" fill="#8A929E" ${wlK(7)}/><path d="M-60 -300 L40 -310 M-60 -270 L40 -280 M-60 -240 L40 -250" stroke="#5A6270" stroke-width="6"/><path d="M-10 -350 L-50 -420 M10 -352 L50 -420" stroke="#141414" stroke-width="5"/></g>`;
  if (t > tTape - 0.2 && t < tPlay + 0.6) { const k = emE(t, tTape - 0.2, tPlay + 0.4); g += wlTape(lerp(700, 560, k), lerp(600, 700, k), 0.8 * (1 - 0.6 * k)); }
  // 깡통이: TV 쪽을 바라보다 두 손을 맞잡는다
  const clasp = emE(t, tClasp - 0.5, tClasp + 0.1), copy = emE(t, tCopy - 0.2, tCopy + 0.4);
  g += `<circle cx="1000" cy="600" r="${f1(on ? 180 : 0)}" fill="#BFE4FF" opacity="${f1(0.18 * fl)}"/>` + wlCan(t, 1000, 880, 1.15, { seed: 6, look: -0.8, tilt: 4 * copy, armL: [lerp(-110, -18, clasp), lerp(-110, -130, clasp)], armR: [lerp(110, 18, clasp), lerp(-110, -126, clasp)] })
  if (clasp > 0.6) g += `<g opacity="${f1(clamp((clasp - 0.6) / 0.3, 0, 1))}"><circle cx="988" cy="736" r="20" fill="#C8D0DA" ${wlK(5)}/><circle cx="1012" cy="732" r="20" fill="#DCE2EA" ${wlK(5)}/></g>`;      // v2: 맞잡은 두 금속 손이 몸 앞에 보이게
  if (t > tClasp) ui += gfEmote(t, tClasp + 0.1, 1080, 470, 'heart', { hold: 2 }) + gfTwinkle(t, 1000, 740, 22, 3, '#FFE9A8');
  ui += `<g opacity="${f1(gfOut(t, tCopy, 0.3))}">${wlChip(t, tTape, 560, 380, '낡은 비디오테이프', { size: 38, bg: '#FFFFFF' })}</g>` + wlChip(t, tHand, 1240, 420, '손을 잡는 장면', { size: 36, bg: '#FFF3DA' }) + wlChip(t, tClasp, 1000, 300, '두 금속 손을 가만히', { size: 40, bg: '#FFF3C4', icon: 'heart' });
  ui = wlVhs(t, 1, ['밤마다 보는 테이프']) + ui;
  return { g, over: ui, cam: [lerp(900, 980, emE(t, tCopy, L.t1)), 560, lerp(1, 1.12, emE(t, tCopy, L.t1))] }; };

/* c8~c9: 비 오는 날(밝은 하늘빛) — 전원이 꺼진 흰 로봇 옆에서 깡통이가 우산을 씌워 준다(뒷모습). 비효율적인 다정함 */
EM.wlrain = (t, lt, a) => { const s0 = emS0('wlrain'), L8 = emL1('c8'), L9 = emL1('c9');
  const tRain = wlA('c8', ['비가', '쏟아'], 0.1), tOff = wlA('c8', ['전원', '꺼져'], 0.3), tEve = wlA('c8', ['이브', '이부', '입을'], 0.45), tUmb = wlA('c8', ['우산'], 0.65), tBack = wlA('c8', ['뒷모습'], 0.9);
  const tNoOne = wlA('c9', ['누구도', '시키지'], 0.15), tSurv = wlA('c9', ['생존'], 0.4), tKind = wlA('c9', ['다정', '타정'], 0.85);
  let g = wlEarthSet(t, { sky: 'url(#wlRainSky)', noSun: 1 }), ui = '';
  g += [[-100, 120], [500, 90], [1200, 130], [1800, 100]].map(([x, y], i) => `<ellipse cx="${f1(x + 20 * Math.sin(t * 0.3 + i))}" cy="${y}" rx="300" ry="80" fill="#C8D4EC" opacity=".9"/>`).join('');
  // 흰 로봇(꺼짐) + 깡통이(뒷모습)가 우산을 든다
  const wx = 1060, cx = 820, umbK = emE(t, tUmb - 0.5, tUmb + 0.1);
  g += wlWhite(t, wx, 880, 1.0, { off: 1 });
  g += wlCan(t, cx, 880, 1.05, { seed: 7, back: 1, armL: [-100, -110], armR: [lerp(120, 150, umbK), lerp(-300, -330, umbK)] });
  const ux = lerp(cx + 60, wx - 10, umbK), uy = lerp(500, 470, umbK);
  g += `<path d="M${f1(cx + lerp(120, 150, umbK) * 1.05)} ${f1(880 - lerp(300, 330, umbK) * 1.05)} L${f1(ux)} ${f1(uy)}" stroke="#141414" stroke-width="9"/>` + `<g transform="rotate(${f1(lerp(6, -8, umbK))} ${f1(ux)} ${f1(uy)})">${wlUmb(ux, uy, 0.95)}</g>`;
  // 비(우산 아래는 비가 없다)
  if (t > tRain - 0.5) { const rk = clamp(gfIn(t, tRain - 0.5), 0, 1); g += Array.from({ length: 90 }, (_, i) => { const x = (i * 61.7) % 2200 - 140, u = ((t * 1.3 + hash(i) * 3) % 1), y = -60 + 1000 * u; if (Math.abs(x - ux) < 180 && y > uy - 20) return ''; return `<path d="M${f1(x)} ${f1(y)} l-10 36" stroke="#6A86C8" stroke-width="4" stroke-linecap="round" opacity="${f1(0.7 * rk)}"/>`; }).join('');
    g += Array.from({ length: 8 }, (_, i) => { const u = ((t * 2 + i / 8) % 1); return `<ellipse cx="${200 + i * 230}" cy="878" rx="${f1(10 + 30 * u)}" ry="${f1(3 + 6 * u)}" fill="none" stroke="#8AA4D8" stroke-width="3" opacity="${f1(1 - u)}"/>`; }).join(''); }
  ui += `<g opacity="${f1(gfOut(t, L9.t0, 0.3))}">${wlChip(t, tRain, 560, 230, '비가 쏟아지는 날', { size: 40, bg: '#FFFFFF' })}${wlChip(t, tOff, 1300, 320, '전원 꺼짐', { size: 36, bg: '#E3E7EE' })}${wlChip(t, tEve, 1300, 420, '움직이지 않는 로봇', { size: 32, bg: '#FFFFFF' })}${wlChip(t, tBack, 560, 340, '투박한 뒷모습', { size: 38, bg: '#FFF3DA' })}</g>`;
  ui += wlChip(t, tNoOne, 520, 240, '누구도 시키지 않았다', { size: 38, bg: '#FFFFFF' }) + wlChip(t, tSurv, 1380, 240, '생존에 도움 0', { size: 38, bg: '#E3E7EE' });
  ui += `<g data-qa="cover" transform="translate(560 330)">${gfStamp(t, tKind, '다정함 +1', { size: 64, rot: -5, col: '#E5487A' })}</g>`;
  if (t > tKind) ui += gfEmote(t, tKind + 0.2, cx + 20, 480, 'heart', { hold: 2 });
  ui = wlVhs(t, 1, ['비 오는 날']) + ui;
  return { g, over: ui, cam: [960, 540, lerp(1, 1.08, emE(t, L8.t0, L9.t1))] }; };

/* c10: 쓸모없어 보이는 호기심과 외로움, 그리고 단 하나의 새싹을 끝까지 지키는 마음(화면은 금 간 화분 — '장화'는 말로만) */
EM.wlsprout = (t, lt, a) => { const s0 = emS0('wlsprout'), L = emL1('c10');
  const tCur = wlA('c10', ['호기심'], 0.2), tLone = wlA('c10', ['외로움'], 0.32), tOne = wlA('c10', ['초록', '새싹'], 0.6), tGreen = wlA('c10', ['새싹', '초록'], 0.72), tKeep = wlA('c10', ['지켜', '끝까지'], 0.88);
  let g = wlEarthSet(t), ui = '';
  g += `<circle cx="960" cy="640" r="${f1(220 + 260 * emE(t, tKeep - 0.3, L.t1))}" fill="url(#wlWarm)" opacity=".75"/>`;
  const hug = emE(t, tKeep - 0.3, tKeep + 0.3);
  g += wlCan(t, 960, 880, 1.25, { seed: 8, look: 0.1, tilt: -4 * hug, armL: [-70 + 18 * hug, -70 + 8 * hug], armR: [70 - 18 * hug, -70 + 8 * hug], hold: wlSprout(0, -40, 0.8, t) });
  ui += gfEmote(t, tCur, 820, 430, 'q', { hold: 1.4 }) + gfEmote(t, tLone, 1100, 430, 'dots', { hold: 1.4 });      // v2: 자막을 되풀이하던 칩 대신 머리 위 기호
  ui += wlChip(t, tOne, 960, 230, '단 하나의 새싹', { size: 48, bg: '#E3F8E6' }) + wlChip(t, tKeep, 960, 330, '끝까지 지켜내려는 마음', { size: 42, bg: '#FFF3C4', icon: 'heart' });
  if (t > tGreen) ui += gfTwinkle(t, 900, 600, 20, 2, '#B8F0A0') + gfTwinkle(t, 1030, 580, 16, 5, '#B8F0A0');
  ui = wlVhs(t, 1 - emE(t, L.t1 - 0.2, L.t1 + 0.4), ['오래된 테이프', '수집품: 새싹 1개']) + ui;
  return { g, over: ui, cam: [960, lerp(560, 600, emE(t, L.t0, L.t1)), lerp(1, 1.12, emE(t, L.t0, L.t1))] }; };

/* c11~c13: 클라이맥스 — 선장(제로 + 선장 모자)이 쿠션을 짚고 비틀거리며 처음으로 일어선다. HUD 불편함 지수 0.00% → 100% (따뜻하게) */
EM.wlstand = (t, lt, a) => { const s0 = emS0('wlstand'), L11 = emL1('c11'), L12 = emL1('c12'), L13 = emL1('c13');
  const tClimax = wlA('c11', ['클라이맥스', '클라이막스'], 0.08), tTry = wlA('c11', ['일어나려던', '의자에서'], 0.3), tWob = wlA('c11', ['비틀'], 0.45), tYears = wlA('c11', ['칠백', '700'], 0.62), tFirst = wlA('c11', ['처음으로'], 0.72), tStand = wlA('c11', ['일어섭'], 0.93);
  const tBaby = wlA('c12', ['갓난', '갓나나', '아기', '간난'], 0.2), tClum = wlA('c12', ['서툴'], 0.35), tRisk = wlA('c12', ['위태'], 0.55), tSweat = wlA('c12', ['땀'], 0.72);
  const tShake = wlA('c13', ['흔들리는', '두 발'], 0.2), tBright = wlA('c13', ['찬란'], 0.7), tHuman = wlA('c13', ['인간다운', '순간'], 0.88);
  let g = wlBridgeSet(t), ui = '';
  const rays = emE(t, tBright - 0.4, tBright + 0.6);
  if (rays > 0.01) g += `<g opacity="${f1(rays)}">${Array.from({ length: 12 }, (_, i) => { const an = i / 12 * 6.283 + t * 0.15; return `<path d="M1100 520 L${f1(1100 + 1400 * Math.cos(an - 0.08))} ${f1(520 + 1400 * Math.sin(an - 0.08))} L${f1(1100 + 1400 * Math.cos(an + 0.08))} ${f1(520 + 1400 * Math.sin(an + 0.08))} Z" fill="#FFE9A8" opacity=".45"/>`; }).join('')}<circle cx="1100" cy="520" r="420" fill="url(#wlWarm)"/></g>`;
  g += wlAuto(t, 1560, 900, 1.0, { hot: 0.2 });
  const up = emE(t, tWob - 0.3, tFirst), standing = t > tFirst - 0.05;      // v2: '비틀거리며'에서 몸을 일으켜 '처음으로'에 선다(말보다 늦지 않게)
  const zx0 = 760, wob = gfShake(t, tWob, 8, 0.6)[0] + (standing ? 6 * Math.sin(t * 7) * (1 - emE(t, tBright, tBright + 1)) : 0);
  const walk = standing ? emE(t, L12.t0, L13.t0 + 0.5) * 220 : 0;
  g += wlPodBack(zx0, 880, 1.1, t, '#F0F4FA', 4) + wlPodFront(zx0, 880, 1.1, t, '#F0F4FA', 4);
  if (!standing) g += wlRider(t, zx0 + wob, 880, 1.1, { seed: 4, cap: 1, col: '#F0F4FA', turn: 0.3, look: [0.4, 0.3], ex: emEx(t > tTry ? 'z결심' : 'z멍'), pose: { hL: [160, 400], hR: [300, 390] }, rot: lerp(-10, 6, up) });
  else { const wk = gfWalk(walk * 1.4, 0.5), sx = zx0 + 160 + walk + wob;
    g += gfActor(wlCapt, { t, seed: 4, x: sx, y: 880, s: 0.9, turn: 0.4, look: [0.6, -0.1], headFx: WL_CAP, ex: emEx(t > tBright ? 'z뿌듯' : 'z당황'), pose: walk > 1 ? wk.pose : A2.pose({ hL: [120, 330], hR: [290, 330] }) }, { dy: walk > 1 ? wk.dy : 0, sy: walk > 1 ? wk.sy : 1 });
    if (t > tSweat) ui += gfEmote(t, tSweat, ...gfAbove(sx, 880, 0.9, 70, -30), 'sweat', { hold: 2.5 });
    if (t > tShake - 0.2 && t < tBright) g += `<path d="M${f1(sx - 60)} 860 q-10 -14 0 -28 M${f1(sx + 60)} 860 q10 -14 0 -28" stroke="#141414" stroke-width="4" fill="none"/>`; }
  ui += `<g opacity="${f1(gfOut(t, L12.t0, 0.3))}">${wlChip(t, tClimax, 960, 160, '클라이맥스', { size: 44, bg: '#FFFFFF', icon: 'flag' })}${wlChip(t, tYears, 1240, 300, '700년 만에', { size: 42, bg: '#FFE14A', icon: 'clock' })}${wlChip(t, tFirst, 1240, 400, '처음으로 두 발로', { size: 42, bg: '#FFF3C4' })}</g>`;
  ui += `<g opacity="${f1(gfOut(t, L13.t0, 0.3))}">${wlChip(t, tBaby, 560, 240, '갓난아기처럼', { size: 38, bg: '#FFFFFF' })}${wlChip(t, tClum, 860, 300, '서툴고', { size: 38, bg: '#FFFFFF' })}${wlChip(t, tRisk, 1160, 240, '위태롭고', { size: 38, bg: '#FFFFFF' })}${wlChip(t, tSweat, 1440, 320, '땀이 나는', { size: 38, bg: '#E3F4FF' })}</g>`;
  ui += gfStarBurst(t, tBright, 1100, 380, { n: 12, d: 0.6 });      // v2: '찬란한 순간' 도장(자막 되풀이) 대신 빛 터짐
  // HUD: 일어서려는 순간부터 불편함 지수가 0 → 100%로 오르고 따뜻해진다
  const v = emE(t, tTry, tStand + 0.2), pct = v >= 0.999 ? '100%' : (v * 100).toFixed(2) + '%';
  ui += wlHud(t, { val: pct, warm: v > 0.98 ? 1 : 0, state: t > tBright ? '스스로 걷기 시작함' : t > tTry ? '중력 저항: 높음' : undefined, glitch: v > 0.02 && v < 0.98 ? 0.4 : 0 }) + wlHudFlash(t, tStand + 0.25, '#E5A040');
  return { g, over: ui, cam: [lerp(900, 980, emE(t, L12.t0, L13.t1)), 540, lerp(1.05, 1.0, emE(t, L13.t0, L13.t1))] }; };

/* ======================= 5막 · 현실 연결 & 엔딩 ======================= */
// 제로의 방(밝은 라벤더 밤 → 아침). o: zero 'lie' | 'sit' | 'stand' | 'none', phone 'hand' | 'table', curtain 0(반쯤 닫힘)~1(활짝), morn 0~1, can(깡통이 탁자 옆)
function wlRoom(t, o = {}) { const morn = o.morn || 0, bx = 1000, by = 760, tableX = 330;
  let g = wlBg('url(#wlRoomNight)') + (morn > 0.01 ? `<rect x="-600" y="-600" width="3120" height="2280" fill="url(#wlMorn)" opacity="${f1(morn)}"/>` : '') + `<rect x="-600" y="840" width="3120" height="900" fill="${morn > 0.5 ? '#E8C89A' : '#A99CC8'}"/><path d="M-600 840 H2520" stroke="#141414" stroke-width="6"/>`;
  // 창(밤: 밝은 남색 + 달 + 불 켜진 창 / 아침: 하늘 + 해)
  g += `<rect x="1180" y="120" width="460" height="330" rx="12" fill="${morn > 0.5 ? '#9AD4F8' : '#2E4296'}" ${wlK(8)}/>`;
  if (morn < 0.5) g += wlStars(t, 14, 3, 1200, 135, 420, 200) + `<circle cx="1540" cy="210" r="36" fill="#FFF6D8" ${wlK(4)}/>` + Array.from({ length: 6 }, (_, i) => `<rect x="${1200 + i * 72}" y="${370 - (i % 3) * 30}" width="56" height="${80 + (i % 3) * 30}" fill="#4A5AA8"/><rect x="${1214 + i * 72}" y="${386 - (i % 3) * 30}" width="12" height="12" fill="#FFC870"/>`).join('');
  else g += `<circle cx="1300" cy="250" r="70" fill="#FFF0B8" ${wlK(5)}/>` + Array.from({ length: 6 }, (_, i) => `<rect x="${1200 + i * 72}" y="${370 - (i % 3) * 30}" width="56" height="${80 + (i % 3) * 30}" fill="#B8C8E8"/>`).join('');
  g += `<path d="M1410 120 V450 M1180 285 H1640" stroke="#F4F0FF" stroke-width="10"/><rect x="1180" y="120" width="460" height="330" rx="12" fill="none" ${wlK(8)}/>`;
  const cu = clamp(o.curtain || 0, 0, 1), cw = lerp(150, 40, cu);
  g += `<path d="M1150 100 H${f1(1150 + cw)} Q${f1(1170 + cw)} 300 ${f1(1150 + cw)} 480 H1150 Z" fill="#FFC6DA" opacity=".93" ${wlK(5)}/><path d="M1670 100 H${f1(1670 - cw)} Q${f1(1650 - cw)} 300 ${f1(1670 - cw)} 480 H1670 Z" fill="#FFC6DA" opacity=".93" ${wlK(5)}/><path d="M1130 100 H1690" stroke="#8A623C" stroke-width="10" stroke-linecap="round"/>`;
  if (morn > 0.01) g += `<path d="M1180 450 L620 840 H1500 L1640 450 Z" fill="#FFE9A8" opacity="${f1(0.45 * morn)}"/>`;
  if (morn < 0.6) g += fcLampOn(150, 840, t);
  // 침대
  g += `<rect x="${bx - 420}" y="${by - 120}" width="40" height="200" rx="10" fill="#B88A5A" ${wlK(6)}/><rect x="${bx - 400}" y="${by - 20}" width="600" height="100" rx="16" fill="#F4F0FF" ${wlK(6)}/><rect x="${bx + 186}" y="${by - 60}" width="30" height="140" rx="10" fill="#B88A5A" ${wlK(6)}/><rect x="${bx - 380}" y="${by - 72}" width="190" height="58" rx="24" fill="#FFFFFF" ${wlK(5)}/>`;
  const ex = o.ex || emEx('z멍');
  if (o.zero === 'lie') { const zx = bx + 51, zy = by - 50;
    g += emZ({ t, seed: 5, x: zx, y: zy, s: 0.85, rot: -88, turn: 0.2, look: o.look || [0.9, -0.5], ex, pose: A2.pose({ hL: [300, 280], hR: [300, 250] }) });
    g += `<path d="M${bx - 100} ${by - 88} Q${bx + 40} ${by - 152} ${bx + 196} ${by - 84} L${bx + 196} ${by + 10} L${bx - 100} ${by + 10} Z" fill="#9AD0C8" ${wlK(6)}/>`;
    if (o.phone !== 'table') { const px = zx - 263, py = zy - 110; g += `<g transform="translate(${f1(px)} ${f1(py)}) rotate(-12)"><rect x="-36" y="-58" width="72" height="116" rx="12" fill="#3A3F4A" ${wlK(5)}/><circle cx="0" cy="-38" r="6" fill="#5A6270"/></g><path d="M${f1(px - 30)} ${f1(py + 40)} L${f1(px - 120)} ${f1(py + 130)} L${f1(px + 10)} ${f1(py + 120)} Z" fill="#9FEAFF" opacity="${f1(0.3 + 0.06 * Math.sin(t * 7))}"/>`; } }
  else if (o.zero === 'sit') { const zx = bx - 250, zy = by + 95;
    g += emZ({ t, seed: 5, x: zx, y: zy, s: 0.8, turn: o.turn == null ? -0.3 : o.turn, look: o.look || [-0.6, 0], ex, pose: A2.pose(o.pose || { hL: [150, 360], hR: [260, 360] }) });
    g += `<rect x="${bx - 400}" y="${by - 20}" width="600" height="130" rx="16" fill="#F4F0FF" ${wlK(6)}/><rect x="${bx + 186}" y="${by - 60}" width="30" height="170" rx="10" fill="#B88A5A" ${wlK(6)}/>`;
    g += `<path d="M${bx - 320} ${by - 40} Q${bx - 100} ${by - 70} ${bx + 196} ${by - 50} L${bx + 196} ${by + 10} L${bx - 320} ${by + 10} Z" fill="#9AD0C8" ${wlK(6)}/>`; }
  else g += `<path d="M${bx + 20} ${by - 46} Q${bx + 110} ${by - 66} ${bx + 196} ${by - 52} L${bx + 196} ${by + 10} L${bx + 20} ${by + 10} Z" fill="#9AD0C8" ${wlK(6)}/><path d="M${bx + 30} ${by - 22} Q${bx + 110} ${by - 36} ${bx + 190} ${by - 26}" stroke="#7FB8B0" stroke-width="5" fill="none"/>`;      // v2: 일어난 뒤에도 이불은 발치에 개켜져 남는다
  // 머리맡 탁자 + 화분(h13에서 깡통이가 놓아 둔 것) + 엎어 둔 폰
  g += `<rect x="${tableX}" y="700" width="170" height="24" rx="8" fill="#E8D4A8" ${wlK(5)}/><path d="M${tableX + 20} 724 V840 M${tableX + 150} 724 V840" stroke="#8A623C" stroke-width="10"/>`;
  if (o.pot !== false) g += wlSprout(tableX + 85, 700, 0.9, t);
  if (o.phone === 'table') g += `<rect x="${tableX + 104}" y="684" width="56" height="16" rx="6" fill="#3A3F4A" ${wlK(4)}/>`;
  if (o.can !== false) g += wlCan(t, tableX - 70, 840, 0.85, { seed: 2, look: o.canLook == null ? 0.4 : o.canLook, armL: [-70, -100], armR: [70, -100] });
  return g; }
// 쿠션 윤곽(침대 위에 겹친다)
const wlPodGhost = (k, bx = 1000, by = 760) => k <= 0.01 ? '' : `<g opacity="${f1(0.8 * clamp(k, 0, 1))}" transform="translate(${bx - 120} ${by + 40}) scale(1.5 1.0)"><path d="M-170 20 Q-196 -150 -110 -330 Q-60 -400 -10 -330 Q20 -200 60 -110 Q170 -100 190 -10 Q200 60 120 70 H-120 Q-180 70 -170 20 Z" fill="none" stroke="#4BB4E6" stroke-width="8" stroke-dasharray="20 14"/></g>`;

/* d1~d4: 우리도 이미 의자에 — 침대에 누운 제로, 폰 빛에서 칩이 떠오르고(손가락 없음), 침대 위로 쿠션 윤곽 */
EM.wlnow = (t, lt, a) => { const s0 = emS0('wlnow'), L1 = emL1('d1'), L2 = emL1('d2'), L3 = emL1('d3'), L4 = emL1('d4');
  const tEye = wlA('d1', ['눈을'], 0.25), tPose = wlA('d1', ['자세'], 0.75);
  const tNot = wlA('d2', ['타지'], 0.75);
  const tWork = wlA('d3', ['퇴근'], 0.15), tBed = wlA('d3', ['침대'], 0.3), tFing = wlA('d3', ['손가락'], 0.42), tAlg = wlA('d3', ['알고리즘'], 0.6), tShorts = wlA('d3', ['쇼츠', '쇼초'], 0.78), tReels = wlA('d3', ['릴스'], 0.86);
  const tRound = wlA('d4', ['둥근', '호버체어'], 0.3), tSame = wlA('d4', ['다르지'], 0.7);
  const away = t > tEye - 0.1 && t < L3.t0 - 0.2;      // v2: '화면에서 눈을 떼고'에서 제로도 폰에서 눈을 떼고 우리(카메라)를 본다
  let g = wlRoom(t, { zero: 'lie', ex: emEx(t > tSame ? 'z멍' : 'z기본'), look: away ? [0, 0] : [0.9, -0.5] }), ui = '';
  const px = 1051 - 263, py = 710 - 110;
  // 폰 빛에서 떠오르는 칩(쇼츠 · 릴스 · 추천 · 다음)
  if (t > tAlg - 0.3) [['추천', tAlg], ['쇼츠', tShorts], ['릴스', tReels], ['다음', tReels + 0.4], ['다음', tReels + 1.0]].forEach(([lab, tk], i) => { if (t < tk) return; const u = Math.min(1, (t - tk) / 2.6); if (u >= 1) return;
    ui += `<g opacity="${f1(1 - u)}">${wlChip(t, tk, px - 60 - 40 * i + 30 * Math.sin(t * 2 + i), py - 80 - 300 * u, lab, { size: 34, bg: ['#FFE3EA', '#E3F4FF', '#FFF3C4'][i % 3] })}</g>`; });
  // 떠먹여 주는 숟가락(폰 쪽에서 하트를 입가로)
  if (t > tAlg) { const u = ((t - tAlg) % 1.6) / 1.6; ui += `<g transform="translate(${f1(lerp(px - 10, 900, u))} ${f1(lerp(py - 20, 580, u) - 60 * Math.sin(u * Math.PI))})" opacity="${f1(Math.sin(u * Math.PI))}"><path d="M-50 0 H10" stroke="#C8D0DA" stroke-width="10" stroke-linecap="round"/><ellipse cx="26" cy="0" rx="20" ry="13" fill="#C8D0DA" ${wlK(3)}/><g transform="translate(26 -18) scale(.6)">${gfIcon('heart', 1, t)}</g></g>`; }
  g += wlPodGhost(emE(t, tRound - 0.3, tRound + 0.2));
  ui += `<g opacity="${f1(gfOut(t, L2.t0, 0.3))}">${wlChip(t, tEye, 760, 200, '잠깐 화면에서 눈을 떼고', { size: 42, bg: '#FFFFFF' })}${wlChip(t, tPose, 760, 310, '지금 우리의 자세', { size: 42, bg: '#FFF3C4' })}</g>`;
  ui += `<g opacity="${f1(gfOut(t, L3.t0, 0.3))}">${wlChip(t, L2.t0 + 0.3, 760, 230, '액시엄', { size: 44, bg: '#E3F4FF', icon: 'star' })}<g data-qa="cover" transform="translate(760 330)">${gfStamp(t, tNot, '탑승 전', { size: 52, rot: -6 })}</g></g>`;
  ui += `<g opacity="${f1(gfOut(t, L4.t0, 0.3))}">${wlChip(t, tWork, 1420, 560, '퇴근 후', { size: 40, bg: '#FFFFFF', icon: 'clock' })}${wlChip(t, tFing, 1420, 660, '손가락 하나만', { size: 36, bg: '#FFFFFF' })}</g>`;
  ui += wlChip(t, tRound, 760, 230, '둥근 호버체어', { size: 42, bg: '#E3F4FF' }) + wlChip(t, tSame, 760, 330, '그리 다르지 않다', { size: 40, bg: '#FFE3EA' });
  ui += wlStage(t, s0 + 0.2, 5, '우리도 이미 의자에 앉아 있는 건 아닐까', '#4BB4E6') + wlHud(t, { k: gfIn(t, tRound), state: '완벽한 안락함 · 자동 재생 중' });
  return { g, over: ui, cam: [960, 540, lerp(1, 1.06, emE(t, L3.t0, L4.t1))] }; };

/* d5~d7: 너무 친절한 세상 — 창으로 드론이 위로 · 쾌락을 배달, 밖에 안 나가도 · 안 부딪혀도. 편하고 안전, 상처 0 */
EM.wlkind = (t, lt, a) => { const s0 = emS0('wlkind'), L5 = emL1('d5'), L6 = emL1('d6'), L7 = emL1('d7');
  const tKind = wlA('d5', ['친절'], 0.6);
  const tOut = wlA('d6', ['나가지'], 0.15), tBump = wlA('d6', ['부딪히지', '부딪'], 0.35), tAI = wlA('d6', ['에이아이', '화면이'], 0.5), tTaste = wlA('d6', ['취향'], 0.62), tDay = wlA('d6', ['이십사', '24'], 0.85);
  const tSafe = wlA('d7', ['안전'], 0.3), tHurt = wlA('d7', ['상처'], 0.75);
  let g = wlRoom(t, { zero: 'lie', ex: emEx(t > tTaste ? 'z히죽' : 'z멍') }), ui = '';
  // 드론 셋이 창 쪽에서 침대로 하트 · 컵 · 상자를 나른다
  for (let i = 0; i < 3; i++) { const t0 = tKind - 0.6 + i * 1.3, u = ((t - t0) % 3.9) / 3.9; if (t < t0) continue;
    const x = lerp(1420, 760 - i * 40, Math.min(1, u * 1.6)) + (u > 0.72 ? (u - 0.72) / 0.28 * 500 : 0), y = lerp(300, 380 + i * 20, Math.min(1, u * 1.6)) - 40 * Math.sin(u * 6) - (u > 0.72 ? (u - 0.72) / 0.28 * 600 : 0);      // v2: 배달 뒤 위로 날아 나간다
    g += `<g>${wlDrone(t, x, y, 0.6, false)}<g transform="translate(${f1(x)} ${f1(y + 70)})">${i === 0 ? gfIcon('heart', 1.2, t) : i === 1 ? wlCup(0, 30, 0.6) : `<rect x="-30" y="-24" width="60" height="48" rx="6" fill="#E8C89A" ${wlK(4)}/><path d="M-30 -6 H30" stroke="#B88A5A" stroke-width="5"/>`}</g></g>`; }
  ui += `<g opacity="${f1(gfOut(t, L6.t0, 0.3))}">${wlChip(t, tKind, 760, 230, '너무 친절한 세상', { size: 46, bg: '#FFE3EA', icon: 'heart' })}</g>`;
  ui += `<g opacity="${f1(gfOut(t, L7.t0, 0.3))}">${wlChip(t, tOut, 600, 200, '밖에 안 나가도', { size: 36, bg: '#FFFFFF' })}${wlChip(t, tBump, 960, 200, '안 부딪혀도', { size: 36, bg: '#FFFFFF' })}${wlChip(t, tAI, 780, 300, 'AI와 화면이', { size: 36, bg: '#E3F4FF' })}${wlChip(t, tTaste, 1080, 300, '내 취향에 딱', { size: 36, bg: '#FFF3C4' })}${wlChip(t, tDay, 1420, 560, '24시간 배달', { size: 40, bg: '#FFE14A', icon: 'clock' })}</g>`;
  ui += wlChip(t, tSafe, 760, 230, '편하고 안전', { size: 44, bg: '#E3F8E6', icon: 'check' }) + wlChip(t, tHurt, 760, 330, '상처받을 일 0', { size: 42, bg: '#FFFFFF' });
  ui += wlHud(t, { state: '완벽한 안락함 · 자동 재생 중' }) + wlHudFlash(t, tSafe, '#4BB4E6');
  return { g, over: ui, cam: [960, 540, 1.04] }; };

/* d8~d9: 이유 모를 공허함이 밀려오는 밤 — 제로가 일어나 앉는다. 머리맡 화분의 새싹이 조용히 신호를 보낸다(빛 고리) */
EM.wlempty = (t, lt, a) => { const s0 = emS0('wlempty'), L8 = emL1('d8'), L9 = emL1('d9');
  const tEmpty = wlA('d8', ['공허'], 0.25), tNight = wlA('d8', ['밤이'], 0.4), tHuman = wlA('d8', ['인간성'], 0.7), tSig = wlA('d8', ['신호'], 0.88);
  const tStopS = wlA('d9', ['그만', '생존'], 0.15), tDust = wlA('d9', ['흙먼지', '불편'], 0.5), tLive = wlA('d9', ['살아보고', '살아'], 0.85);
  const sit = t > tEmpty - 0.4;
  let g = wlRoom(t, { zero: sit ? 'sit' : 'lie', phone: sit ? 'table' : 'hand', ex: emEx(t > tLive ? 'z울먹' : t > tSig ? 'z반짝' : sit ? 'z멍' : 'z멍'), look: t > tSig ? [-0.9, 0.2] : [0, -0.3], turn: t > tSig ? -0.6 : 0 }), ui = '';
  // 새싹의 신호(머리맡 탁자 위)
  const sx = 415, sy = 610, sg = gfIn(t, tSig - 0.2);
  if (sg > 0.01) { g += `<circle cx="${sx}" cy="${sy}" r="${f1(90 + 40 * Math.sin(t * 3) + 120 * emE(t, tLive - 0.3, tLive + 0.5))}" fill="url(#wlWarm)" opacity=".8"/>`; for (let i = 0; i < 3; i++) { const u = ((t * 0.7 + i / 3) % 1); g += `<circle cx="${sx}" cy="${sy}" r="${f1(40 + 200 * u)}" fill="none" stroke="#6CC77A" stroke-width="6" opacity="${f1(0.8 * (1 - u) * clamp(sg, 0, 1))}"/>`; } }
  // 빈 생각 풍선(점선, 속이 비어 있음) = 이유 모를 공허함
  if (sit && t > tEmpty) { const kb = Math.min(1.04, gfIn(t, tEmpty)), by = f1(6 * Math.sin(t * 2));
    ui += `<g transform="translate(0 ${by})" opacity="${f1(gfOut(t, tSig, 0.3))}"><g transform="translate(905 345) scale(${f1(kb)})"><ellipse rx="96" ry="64" fill="#FFFFFF" fill-opacity=".75" stroke="#7A8AA8" stroke-width="7" stroke-dasharray="16 11"/></g><circle cx="860" cy="432" r="${f1(15 * kb)}" fill="#FFFFFF" fill-opacity=".75" stroke="#7A8AA8" stroke-width="5"/><circle cx="836" cy="462" r="${f1(9 * kb)}" fill="#FFFFFF" fill-opacity=".75" stroke="#7A8AA8" stroke-width="4"/></g>`; }
  ui += `<g opacity="${f1(gfOut(t, L9.t0, 0.3))}">${wlChip(t, tEmpty, 760, 230, '이유 모를 공허함', { size: 44, bg: '#E3E7EE' })}${wlChip(t, tHuman, 1420, 560, '우리 안의 인간성', { size: 38, bg: '#FFFFFF' })}${wlChip(t, tSig, 415, 430, '조용한 신호', { size: 36, bg: '#E3F8E6' })}</g>`;
  ui += wlChip(t, tStopS, 760, 230, '생존은 이제 그만', { size: 42, bg: '#E3EEF8' }) + wlChip(t, tDust, 760, 330, '흙먼지가 묻더라도', { size: 38, bg: '#F2E2C8' }) + wlChip(t, tLive, 1420, 560, '진짜로 살아보고 싶다', { size: 40, bg: '#FFF3C4', icon: 'heart' });
  ui += wlHud(t, { val: t > tSig ? '??.??%' : '0.00%', state: t > tSig ? '신호 감지 · 자동 재생 멈춤' : '완벽한 안락함 · 자동 재생 중', glitch: t > tSig && t < tSig + 0.8 ? 0.5 : 0 });
  return { g, over: ui, cam: [960, 540, lerp(1.04, 1.1, emE(t, L8.t0, L9.t1))] }; };

/* d10~d11: 엔딩 크레딧 — 지구로 돌아온 승객들이 서툴게 걷고, 화분의 새싹을 함께 땅에 심고, 손을 잡고 걸어간다 */
EM.wlcred = (t, lt, a) => { const s0 = emS0('wlcred'), L10 = emL1('d10'), L11 = emL1('d11');
  const tCred = wlA('d10', ['크레딧', '엔딩'], 0.15), tBack = wlA('d10', ['돌아온'], 0.4), tWeak = wlA('d10', ['서툴고', '약합'], 0.8);
  const tPlant = wlA('d11', ['심고'], 0.45), tHand = wlA('d11', ['손을'], 0.7), tWalk = wlA('d11', ['걸어'], 0.9);
  let g = wlBg('url(#wlDay)') + gfSun(1640, 190, 60, t) + gfClouds(t, 140, 4, 31, 7, 0.9) + gfHill(720, 70, 1000, '#CFE8A8', 100) + gfHill(800, 50, 800, '#B8DC90', 400) + `<rect x="-600" y="880" width="3120" height="900" fill="#C8A878"/><path d="M-600 880 H2520" stroke="#141414" stroke-width="6"/>`, ui = '';
  g += `<g opacity=".35">${wlTower(-60, 5, 0.8, 71)}${wlTower(1900, 6, 0.8, 81)}</g>`;
  // 심는 자리(가운데 흙더미)
  const planted = t > tPlant;
  g += `<path d="M860 882 Q960 836 1060 882 Z" fill="#8A623C" ${wlK(5)}/>`;
  if (planted) g += `<g transform="translate(960 850) scale(${f1(Math.min(1.04, gfIn(t, tPlant)))})"><g transform="rotate(${f1(4 * Math.sin(t * 1.8))})"><path d="M0 0 Q-2 -40 0 -60" stroke="#3E8E52" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M0 -50 Q-40 -70 -46 -40 Q-20 -30 0 -46 Z" fill="#6CC77A" ${wlK(4)}/><path d="M0 -56 Q36 -86 48 -58 Q22 -42 0 -52 Z" fill="#7FD68A" ${wlK(4)}/></g></g>` + gfStarBurst(t, tPlant, 960, 800, { n: 8, d: 0.45 });
  // 승객들: 서툴게 걸어오다(비틀) 심고, 손을 잡고 오른쪽으로
  const go = emE(t, tWalk - 0.6, L11.t1 + 1.5) * 420, kneel = !planted && t > tPlant - 1.2;
  g += wlCan(t, 1640 + go * 0.4, 880, 0.6, { seed: 9, look: -0.6, armL: t > tHand ? [-120, -120] : [-100, -100] }) + wlWhite(t, 1530 + go * 0.4, 880, 0.55, { flip: 0 });
  const people = [[wlPass, 680, 81], [wlMary, 860, 82], [wlPass, 1080, 83], [wlPass, 1260, 84]];
  people.forEach(([who, x0, seed], i) => { const come = emE(t, s0, tBack + 0.8), x = lerp(x0 + (i < 2 ? -560 : 800), x0, come) + go, d = Math.abs(x - x0) + t * 30, wk = gfWalk(d * 1.2, 0.6), wob = 5 * Math.sin(t * 5 + i);
    const holding = t > tHand;
    const inner = i % 2 === 0 ? 'R' : 'L', ap = A2.pose(inner === 'R' ? { hR: [325, 385] } : { hL: [75, 385] });      // v2b: 팔이 거의 펴진 채 맞잡게(팔꿈치가 꺾여 손만 떠 보이지 않게)
    const moving = come < 1 || go > 1, base = moving ? wk.pose : A2.pose({});
    const pose = holding ? Object.assign({}, base, inner === 'R' ? { armR: ap.armR, hR: ap.hR } : { armL: ap.armL, hL: ap.hL }) : base;
    let pose2 = pose;      // v2: 가운데 둘(메리 · 옆 사람)이 두 손으로 화분을 함께 내려 심는다(화분이 손 없이 뜨지 않게)
    if (!planted && t > tPlant - 1.2 && (i === 1 || i === 2)) { const pk = emE(t, tPlant - 1.2, tPlant), hy = 560 + (lerp(790, 845, pk) - 35 - 880) / 0.72;
      const q = A2.pose(i === 1 ? { hR: [200 + (928 - x) / 0.72, hy] } : { hL: [200 + (992 - x) / 0.72, hy] }); pose2 = Object.assign({}, pose, i === 1 ? { armR: q.armR, hR: q.hR } : { armL: q.armL, hL: q.hL }); }
    g += gfActor(who, { t, seed, x: x + (holding ? 0 : wob), y: 880, s: 0.72, turn: holding ? 0 : go > 1 ? 0.6 : i < 2 ? 0.5 : -0.5, look: planted && !holding ? [0, 0.6] : holding ? [i % 2 ? -0.5 : 0.5, -0.1] : [0.6, -0.1], ex: emEx(t > tHand ? 'z빵긋' : t > tWeak ? 'z당황' : 'z기본'), pose: pose2 }, { dy: moving ? wk.dy : 0, sy: moving ? wk.sy : 1 });
    if (holding && i % 2 === 1) { const mx = x - 90, hy = 880 - 0.72 * 175; g += `<circle cx="${f1(mx)}" cy="${f1(hy + (moving ? wk.dy : 0))}" r="14" fill="#FFFFFF" ${wlK(5)}/>` + (t < tHand + 0.6 ? gfStarBurst(t, tHand, mx, hy - 10, { n: 6, d: 0.4 }) : ''); } });
  // 깡통이와 흰 로봇(뒤에서 나란히)
  if (!planted && t > tPlant - 1.2) g += `<g transform="translate(960 ${f1(lerp(790, 845, emE(t, tPlant - 1.2, tPlant)))}) scale(${f1(Math.min(1.04, gfIn(t, tPlant - 1.2)))})">${wlSprout(0, 0, 0.7, t)}</g>`;
  ui += `<g opacity="${f1(gfOut(t, L11.t0, 0.3))}">${wlChip(t, tCred, 960, 200, '엔딩 크레딧', { size: 44, bg: '#FFFFFF', icon: 'star' })}${wlChip(t, tWeak, 960, 310, '여전히 서툴고 약하다', { size: 40, bg: '#FFF3DA' })}</g>`;
  ui += wlChip(t, tPlant, 960, 240, '새싹을 함께 땅에', { size: 42, bg: '#E3F8E6' }) + wlChip(t, tHand, 960, 340, '서로의 손을 잡고', { size: 42, bg: '#FFF3C4', icon: 'heart' });
  return { g, over: ui, cam: [960 + go * 0.3, 540, 1] }; };

/* d11x(말 없음) ~ d12: 제로가 폰을 엎어 두고 일어나 커튼을 걷는다 → 아침 햇살. 밖으로 나가 깡통이와 화분의 새싹을 땅에 심고, 손을 맞잡는다 */
EM.wlmorning = (t, lt, a) => { const s0 = emS0('wlmorning'), Lx = emL1('d11x'), L12 = emL1('d12');
  const tLand = wlA('d12', ['땅과', '거친'], 0.45), tHand = wlA('d12', ['따뜻한', '맞잡을'], 0.72), tChoose = wlA('d12', ['선택'], 0.9);
  let g = '', ui = '';
  if (t < L12.t0 - 0.15) { // 방: 폰을 엎어 두고 → 일어나 창으로 → 커튼을 걷는다
    const put = emE(t, Lx.t0 + 0.1, Lx.t0 + 0.8), rise = emE(t, Lx.t0 + 0.9, Lx.t0 + 1.5), go = emE(t, Lx.t0 + 1.5, Lx.t0 + 2.8), open = emE(t, Lx.t0 + 2.8, Lx.t0 + 3.4);
    const morn = emE(t, Lx.t0 + 2.9, Lx.t0 + 3.9);
    g = wlRoom(t, { zero: rise > 0.01 ? 'none' : 'sit', phone: 'table', curtain: open, morn, ex: emEx('z결심'), look: [-0.9, 0.3], turn: -0.6, pose: put < 1 ? { hL: [lerp(150, 60, put), lerp(360, 300, put)], hR: [260, 360] } : undefined, canLook: lerp(0.4, 0.8, go) });
    if (rise > 0.01) { const x = lerp(760, 1300, go), wk = gfWalk(go * 520, 0.7);
      g += gfActor(emZ, { t, seed: 5, x, y: 880, s: 0.8, turn: 0.6, look: [0.8, -0.3], ex: emEx(morn > 0.5 ? 'z반짝' : 'z결심'), pose: open > 0.01 ? A2.pose({ hL: [60, 200], hR: [340, 200] }) : go > 0.01 && go < 1 ? wk.pose : A2.pose({}) }, { dy: go > 0.01 && go < 1 ? wk.dy : 0, sy: go > 0.01 && go < 1 ? wk.sy : 1 }); }
    if (morn > 0.01) ui += `<rect x="-600" y="-600" width="3120" height="2280" fill="#FFF3C8" opacity="${f1(0.25 * Math.sin(morn * Math.PI))}"/>`;
    ui += wlHud(t, { val: morn > 0.5 ? '해제' : '0.00%', title: morn > 0.5 ? '자동 주행' : '불편함 지수', warm: morn > 0.5 ? 1 : 0, state: morn > 0.5 ? '아침 · 스스로 일어남' : '자동 재생 멈춤' });
    return { g, over: ui, cam: [lerp(960, 1080, emE(t, Lx.t0 + 1.5, Lx.t0 + 3.4)), 540, lerp(1.04, 1.0, emE(t, Lx.t0 + 1.5, Lx.t0 + 3.4))] }; }
  // 밖: 아침 마당. 제로가 무릎 꿇고 새싹을 심는다 → 일어나 깡통이의 손을 맞잡는다
  g = wlBg('url(#wlMorn)') + `<circle cx="1560" cy="200" r="260" fill="url(#wlSun)"/>` + gfSun(1560, 200, 64, t) + gfClouds(t, 150, 3, 41, 6, 0.8) + gfHill(720, 60, 1000, '#CFE8A8', 100) + `<rect x="-600" y="880" width="3120" height="900" fill="#B8925E"/><path d="M-600 880 H2520" stroke="#141414" stroke-width="6"/>`;
  g += [[200, 880], [1800, 880]].map(([x, y]) => gfTree ? gfTree(x, y, 1.0, t, '#8CCB7A') : '').join('') + `<rect x="-600" y="840" width="3120" height="20" fill="#C8A26E" opacity=".5"/>`;
  const plant = emE(t, L12.t0 + 0.3, tLand), stand = emE(t, tLand + 0.2, tHand - 0.3), hold = emE(t, tHand - 0.3, tHand + 0.2);
  const zx = 900, cx = 1180;
  // 흙에 심긴 새싹(화분은 옆에 비어 있다)
  g += `<path d="M640 884 Q760 840 880 884 Z" fill="#7A5232" ${wlK(5)}/>`;
  if (plant > 0.6) g += `<g transform="translate(760 856) rotate(${f1(4 * Math.sin(t * 1.8))})"><path d="M0 0 Q-2 -40 0 -60" stroke="#3E8E52" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M0 -50 Q-40 -70 -46 -40 Q-20 -30 0 -46 Z" fill="#6CC77A" ${wlK(4)}/><path d="M0 -56 Q36 -86 48 -58 Q22 -42 0 -52 Z" fill="#7FD68A" ${wlK(4)}/></g>`;
  else g += wlSprout(lerp(860, 760, plant), lerp(760, 870, plant), 0.8, t);
  if (plant > 0.6) g += `<g transform="translate(560 880)"><path d="M-40 -60 H40 L30 0 H-30 Z" fill="#D8865A" ${wlK(5)}/><rect x="-46" y="-72" width="92" height="18" rx="6" fill="#E89A6A" ${wlK(5)}/></g>`;
  const kneelDy = 120 * (1 - stand);
  g += gfActor(emZ, { t, seed: 5, x: zx, y: 880 + kneelDy * 0.0, s: 0.85, turn: hold > 0.5 ? 0.6 : -0.4, look: hold > 0.5 ? [0.9, -0.1] : [-0.6, 0.7], ex: emEx(t > tChoose ? 'z뿌듯' : hold > 0.5 ? 'z빵긋' : 'z결심'), pose: A2.pose(stand < 0.5 ? { hL: [80, 470], hR: [170, 480], dy: 110 } : { hL: [140, 380], hR: [lerp(260, 400, hold), lerp(380, 400, hold)] }) });
  g += wlCan(t, cx, 880, 0.95, { seed: 2, look: -0.6, armL: [lerp(-100, -160, hold), lerp(-100, -140, hold)], armR: [100, -100] });
  if (hold > 0.9) ui += gfEmote(t, tHand + 0.2, (zx + cx) / 2, 560, 'heart', { hold: 2.4 }) + gfTwinkle(t, (zx + cx) / 2, 680, 22, 7, '#FFE9A8');
  ui += wlChip(t, tLand, 520, 440, '내 발로 디딜 거친 땅', { size: 38, bg: '#F2E2C8' }) + wlChip(t, tHand, 1040, 380, '맞잡을 따뜻한 손', { size: 42, bg: '#FFF3C4', icon: 'heart' });
  ui += wlHud(t, { title: '오늘의 선택', val: t > tChoose ? '살아가기' : '…', warm: 1, state: '자동 주행 해제 · 아침' }) + wlHudFlash(t, tChoose, '#E5A040');
  return { g, over: ui, cam: [960, 540, 1] }; };

/* d13~d15: 질문 카드 — 아침 마당, 새싹에 새 잎. 오늘 나를 작은 화면 밖으로 고개 들게 한 순간은? 빈칸은 시청자가 채운다(채널 이름 · 끝인사 없음) */
EM.wlask = (t, lt, a) => { const s0 = emS0('wlask'), L13 = emL1('d13'), L14 = emL1('d14');
  const tQ = wlA('d13', ['오늘'], 0.05), tSmall = wlA('d13', ['순간'], 0.8), tCmt = wlA('d14', ['댓글'], 0.1), tSprout = wlA('d14', ['새싹'], 0.6);
  let g = wlBg('url(#wlMorn)') + `<circle cx="1640" cy="170" r="220" fill="url(#wlSun)"/>` + gfSun(1640, 170, 54, t) + gfClouds(t, 140, 3, 51, 6, 0.8) + gfHill(740, 60, 1000, '#CFE8A8', 100) + `<rect x="-600" y="880" width="3120" height="900" fill="#B8925E"/><path d="M-600 880 H2520" stroke="#141414" stroke-width="6"/>`, ui = '';
  // 아래: 새싹(새 잎이 하나 더) · 깡통이 · 제로가 나란히 앉아 본다
  const leaf = gfIn(t, tSprout);
  g += `<path d="M880 884 Q960 846 1040 884 Z" fill="#7A5232" ${wlK(5)}/><g transform="translate(960 858) scale(1.3) rotate(${f1(4 * Math.sin(t * 1.8))})"><path d="M0 0 Q-2 -50 0 -80" stroke="#3E8E52" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M0 -50 Q-40 -70 -46 -40 Q-20 -30 0 -46 Z" fill="#6CC77A" ${wlK(4)}/><path d="M0 -56 Q36 -86 48 -58 Q22 -42 0 -52 Z" fill="#7FD68A" ${wlK(4)}/>${leaf > 0.01 ? `<g transform="translate(0 -78) scale(${f1(Math.min(1.04, leaf))})"><path d="M0 0 Q-26 -30 -6 -44 Q10 -26 0 0 Z" fill="#9AE6A0" ${wlK(4)}/></g>` : ''}</g>`;
  const wave = t > tCmt - 0.1, hop = wave ? Math.max(0, Math.sin((t - tCmt) * 5)) * 18 * (1 - emE(t, tCmt + 1.2, tCmt + 1.6)) : 0;      // v2: '댓글로'에서 제로가 우리 쪽을 보며 손을 흔든다
  g += gfActor(emZ, { t, seed: 5, x: 700, y: 880 - hop, s: 0.75, turn: wave ? 0.1 : 0.5, look: wave ? [0, 0] : [0.8, 0.4], ex: emEx('z빵긋'), pose: A2.pose(wave ? { hR: [330, 190 + 30 * Math.sin(t * 9)] } : {}) }) + wlCan(t, 1220, 880, 0.85, { seed: 2, look: wave ? -0.2 : -0.5, armL: wave ? [-90, -180 - 20 * Math.sin(t * 9)] : undefined });
  if (leaf > 0.5) ui += gfStarBurst(t, tSprout, 960, 740, { n: 7, d: 0.45 });
  const kq = gfIn(t, tQ - 0.1);
  if (kq > 0.01) ui += `<g transform="translate(960 285) scale(${f1(Math.min(1.04, kq))})"><rect x="-760" y="-170" width="1520" height="340" rx="36" fill="#FFF8E7" stroke="#E5A040" stroke-width="12"/><rect x="-740" y="-150" width="1480" height="300" rx="28" fill="none" ${wlK(4)}/>` +
    wlT(0, -56, '오늘, 나를 고개 들게 한', 56, '#3A2A1E', { serif: 1 }) + wlT(0, 32, '작고 따뜻한 순간은?', 66, '#B8501A', { serif: 1 }) +
    `<path d="M-300 106 H300" stroke="#141414" stroke-width="5" stroke-dasharray="18 12"/>${t > tSmall ? `<g transform="translate(340 112)">${wlSprout(0, 0, 0.4, t)}</g>` : ''}</g>`;
  ui += wlChip(t, tCmt, 1480, 530, '댓글로 · 새싹 이야기', { size: 44, bg: '#E3F8E6', icon: 'letter' }) + gfEmote(t, tSmall, 700, 520, 'heart', { hold: 1.4 });
  return { g, over: ui, cam: [960, 540, 1] }; };
