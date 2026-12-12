/* 드릴 편 — 전개 1(대본 16~29줄): 장 제목 카드 · 지하 마을 · 계산이의 보고 · 책상 위 경고창 · 최후의 인간.
   우리 인물: 계산이(계산기 머리의 리스크 관리팀장 = 머릿속 계산기. 0% 경고창과 같은 목소리), 촌장(수염 난 어르신), 니체(세상을 떠난 사람이라 스틱맨으로, 콧수염).
   작품 속 인물은 그리지 않는다. 기기 화면은 보이지 않는다(뒷면만). 이불은 허리까지. */
const dzChief = emC({ vest: '#8A7A66', tee: false, beard: '#F4F0E6' }), dzNie = emC({ vest: '#4A4A58', tee: false, stache: true });
E['dz선글'] = Object.assign({}, E['z결심'], { fxEye: `<path d="M196 184 H204" stroke="#141414" stroke-width="7"/><path d="M130 180 L96 170 M270 180 L304 170" stroke="#141414" stroke-width="7" stroke-linecap="round"/><rect x="128" y="164" width="68" height="48" rx="17" fill="#C8201B" stroke="#141414" stroke-width="7"/><rect x="204" y="164" width="68" height="48" rx="17" fill="#C8201B" stroke="#141414" stroke-width="7"/><path d="M140 176 l12 -4 M216 176 l12 -4" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>` });      // 평범한 모양의 선글라스(눈 위에 그려진다)
// 계산이: 발이 (x, y). o.disp = 머리 화면 글자, o.point = 오른손 자리, o.stick = 지시봉 [dx, dy], o.folder
function dzCalc(x, y, s, t, o = {}) { const K = DZK(6), ax = o.point ? o.point[0] : 132, ay = o.point ? o.point[1] : -176, bob = Math.sin(t * 2.2) * 3;
  let g = `<g filter="url(#halo)" transform="translate(${f1(x)} ${f1(y + bob)}) scale(${s})">`;
  g += `<path d="M-34 -150 V-10 M34 -150 V-10" fill="none" ${DZK(16)}/><ellipse cx="-42" cy="-6" rx="30" ry="12" fill="#141414"/><ellipse cx="42" cy="-6" rx="30" ry="12" fill="#141414"/>`;
  g += `<path d="M-92 -330 Q0 -352 92 -330 L104 -140 Q0 -122 -104 -140 Z" fill="#26324F" ${K}/><path d="M-26 -338 L0 -292 L26 -338 Z" fill="#fff" ${DZK(4)}/><path d="M-10 -308 L0 -292 L10 -308 L6 -214 L0 -200 L-6 -214 Z" fill="#E5484D" ${DZK(4)}/>`;
  g += `<path d="M-92 -310 Q-142 -250 -122 -172" fill="none" ${DZK(14)}/><circle cx="-122" cy="-166" r="18" fill="#fff" ${K}/>` + (o.folder ? `<rect x="-170" y="-204" width="72" height="94" rx="6" fill="#E8D9A8" ${DZK(5)} transform="rotate(-8 -134 -156)"/>` : '');
  g += (o.stick ? `<path d="M${f1(ax)} ${f1(ay)} L${f1(ax + o.stick[0])} ${f1(ay + o.stick[1])}" stroke="#141414" stroke-width="7" stroke-linecap="round"/>` : '') + `<path d="M92 -310 Q${f1((92 + ax) / 2 + 24)} ${f1((-310 + ay) / 2 + 30)} ${f1(ax)} ${f1(ay)}" fill="none" ${DZK(14)}/><circle cx="${f1(ax)}" cy="${f1(ay)}" r="18" fill="#fff" ${K}/>`;
  g += `<g transform="rotate(${f1(o.tilt || 0)} 0 -350)"><rect x="-100" y="-560" width="200" height="222" rx="26" fill="#C9D2E0" ${K}/><rect x="-80" y="-540" width="160" height="64" rx="10" fill="#0E2A2E" ${DZK(4)}/><text x="66" y="-493" text-anchor="end" font-family="${FONT}" font-weight="900" font-size="${o.dfs || 42}" fill="${o.dcol || '#6FE3FF'}">${esc(o.disp == null ? '0%' : o.disp)}</text>`;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) g += `<rect x="${-80 + c * 42}" y="${-462 + r * 38}" width="34" height="28" rx="6" fill="${c === 3 ? (r === 2 ? '#E5484D' : '#F2B72E') : '#fff'}" ${DZK(3)}/>`;
  return g + `</g></g>`; }
// 굴 속(지하 마을)
function dzCave(t, o = {}) { const c = o.ceil || 130, lx = o.lx || 1320; let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#2B1F17"/><ellipse cx="960" cy="560" rx="1150" ry="430" fill="#3A2A1F"/>`;
  [[250, 570], [610, 480], [1530, 520], [1780, 630]].forEach(([x, y], i) => g += `<path d="M${x - 70} ${y + 90} V${y} Q${x} ${y - 70} ${x + 70} ${y} V${y + 90} Z" fill="#1E1510" ${DZK(5)}/><rect x="${x - 22}" y="${y + 8}" width="44" height="40" rx="6" fill="#FFD86A" opacity="${f1(0.7 + 0.2 * Math.sin(t * 2 + i))}"/>`);
  let d = `M-400 -300 H2320 V${c}`; for (let i = 0; i < 17; i++) d += ` L${2320 - i * 160 - 80} ${f1(c + 36 + 70 * stR(i, 91))} L${2320 - (i + 1) * 160} ${c}`;
  g += `<path d="${d} Z" fill="#17100B" ${DZK(6)}/><rect x="-400" y="840" width="2720" height="600" fill="#4A3526"/><path d="M-400 840 H2320" fill="none" ${DZK(6)}/>`;
  if (!o.noLamp) g += `<circle cx="${lx}" cy="330" r="240" fill="url(#dzGold)" opacity=".32"/><path d="M${lx} ${c + 20} V290" fill="none" ${DZK(4)}/><rect x="${lx - 22}" y="290" width="44" height="58" rx="8" fill="#FFD86A" ${DZK(5)}/>`;
  return g; }
const DZ_SHOVEL = `<g><path d="M0 26 L0 -110" stroke="#8A623C" stroke-width="10" stroke-linecap="round"/><path d="M-24 -110 H24 L17 -172 Q0 -188 -17 -172 Z" fill="#B9C2D0" stroke="#141414" stroke-width="5" stroke-linejoin="round"/></g>`;
// 왼쪽 위 단계 꼬리표(화면 좌표)
const dzStage = (k, lv, name, col = '#FFE14A') => k <= 0.01 ? '' : `<g transform="translate(70 ${f1(60 - 60 * (1 - Math.min(1, k)))}) scale(${f1(Math.min(1.1, k) * 100) / 100})" opacity="${f1(Math.min(1, k))}"><rect width="${f1(gfTextW(lv + name, 50) + 110)}" height="96" rx="18" fill="#071226" fill-opacity=".93" stroke="${col}" stroke-width="5"/>${dzT(30, 66, lv, 50, col, { a: 'start' })}${dzT(gfTextW(lv, 50) + 60, 66, name, 50, '#fff', { a: 'start' })}</g>`;
const dzDim = k => k <= 0.01 ? '' : `<rect x="-400" y="-300" width="2720" height="1680" fill="#05060E" opacity="${f1(k)}"/>`;

/* 장 제목(말 없음): 검은 화면에 붓글씨. 북 한 번 */
EM.dzchap = (t, lt, a) => { const k = clamp((lt - 0.12) / 0.1, 0, 1), sh = gfShake(lt, 0.14, 14, 0.25);
  return { g: `<rect x="-400" y="-300" width="2720" height="1680" fill="#0A0A0C"/>` + (lt > 0.12 ? `<g transform="translate(960 540) scale(${f1((1 + 0.4 * (1 - k)) * 100) / 100}) translate(-960 -540)">${dzBrush(960, 410, a.n, 84, '#FFE14A')}${dzBrush(960, 640, a.title, 190, '#F4ECD8')}</g>` : ''), cam: [960 + sh[0], 540 + sh[1], 1] }; };

/* p1~p4: 지하 마을. 고글 쓴 제로가 굴을 판다 → 촌장이 천장을 가리키며 겁을 준다 → "안전하잖아" */
EM.dzcave = (t, lt, a) => { const s0 = emS0('dzcave'), L2 = emL1('p2'), L3 = emL1('p3'), L4 = emL1('p4'), zx = 900, zy = 840, zs = 0.95;
  const tVil = emAt('p2', '지하', 0.42), tLife = emAt('p2', '평생', 0.66), tSun = emAt('p2', '햇빛', 0.2), tCeil = emAt('p3', '천장', 0.15), tDanger = emAt('p3', '위험', 0.34), tNo = emAt('p3', '절대', 0.5), tScare = emAt('p3', '겁을', 0.84), tSafe = emAt('p4', '안전', 0.75);
  const in3 = t >= L3.t0 - 0.2 && t < L4.t0 - 0.15, in4 = t >= L4.t0 - 0.15, dig = !in3, ph = (t * 1.5) % 1, sw = dig ? Math.sin(ph * Math.PI) : 0;
  let g = dzCave(t);
  // 천장의 뚜껑(위로 가는 길)과 경고
  const hk = emE(t, tCeil - 0.2, tCeil + 0.2); g += `<ellipse cx="1180" cy="128" rx="150" ry="34" fill="#0C0806" ${DZK(6)}/><path d="M1040 128 H1320" stroke="#FFF3C4" stroke-width="5" opacity="${f1(0.25 + 0.2 * Math.sin(t * 3))}"/>`;
  if (hk > 0.01 && !in4) g += `<g opacity="${f1(hk)}"><rect x="1010" y="150" width="340" height="40" fill="#F2C230" ${DZK(5)}/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${1030 + i * 56} 150 l-24 40 h28 l24 -40 Z" fill="#141414"/>`).join('')}</g>` +
    (t > tDanger ? `<g transform="translate(1330 290) scale(${f1(gfIn(t, tDanger) * 100) / 100})"><path d="M0 -70 L74 56 H-74 Z" fill="#FFE14A" ${DZK(7)}/>${dzT(0, 40, '!', 80, '#141414')}</g>` + roChip(1380, 410, '올라가지 마시오', gfIn(t, tNo), { fs: 40, bg: '#FFE14A' }) : '');
  // 흙더미
  g += `<path d="M1010 840 Q1100 ${f1(742 - 6 * sw)} 1210 840 Z" fill="#5A4130" ${DZK(6)}/>`;
  if (dig && ph > 0.5) for (let i = 0; i < 5; i++) { const u = (ph - 0.5) * 2; g += `<circle cx="${f1(1040 + i * 26 + 90 * u * (stR(i, 3) - 0.3))}" cy="${f1(760 - 150 * u + 260 * u * u - 20 * stR(i, 4))}" r="${f1(7 + 5 * stR(i, 5))}" fill="#5A4130" stroke="#141414" stroke-width="3"/>`; }
  // 촌장(왼쪽): 지팡이로 천장을 가리킨다
  const ck = emE(t, L3.t0 - 0.5, L3.t0 + 0.1) * (1 - emE(t, L4.t0 + 0.2, L4.t0 + 0.8)), cx = lerp(-160, 520, ck);
  if (ck > 0.01) { const up = emE(t, tCeil - 0.2, tCeil + 0.15); g += shadow(cx, 842, 66, 0.3) + dzChief({ t, seed: 9, x: cx, y: 840, s: 0.95, turn: 0.35, look: [0.6, -0.4 * up], ex: emEx(t > tScare - 0.2 ? 'z버럭' : 'z진지'), pose: A2.pose({ hL: [120, 400], hR: [lerp(280, 300, up), lerp(400, 220, up)] }), handR: 'grip', holdR: `<g transform="rotate(${f1(lerp(0, 34, up))})"><path d="M0 60 L0 -150" stroke="#6A4A2C" stroke-width="10" stroke-linecap="round"/></g>` });
    g += gfEmote(t, tScare, cx + 190, 250, 'bang', { hold: 1.0 }); }
  // 제로: 고글을 내리고 삽질. p3에는 멈추고 천장을 본다
  const hR = dig ? [262 + 34 * sw, 330 + 70 * sw] : [270, 392], scared = in3 && t > tDanger, shv = scared ? 4 * Math.sin(t * 46) : 0;
  g += shadow(zx, zy + 2, 70, 0.3) + emZ({ t, seed: 3, x: zx + shv, y: zy, s: zs, goggles: dig ? 'down' : 'up', turn: in3 ? -0.2 : 0.4, rot: dig ? 8 * sw : 0, look: in3 ? [t < tCeil + 0.6 ? -0.7 : 0.5, t > tCeil ? -0.8 : 0] : [0.5, 0.6],
    ex: in4 ? emTalkEx('z민망', t) : emEx(scared ? 'z당황' : in3 ? 'z멍' : 'z기본'), pose: A2.pose({ hL: dig ? [226 + 30 * sw, 372 + 50 * sw] : [130, 400], hR, reach: { L: 1.1 } }), handR: 'grip', holdR: `<g transform="rotate(${f1(dig ? 150 - 40 * sw : 178)})">${DZ_SHOVEL}</g>` });
  g += gfEmote(t, tDanger + 0.3, zx, 310, 'sweat', { hold: 1.4 });
  if (in4) [0, 1, 2, 3].forEach(i => { const tb = tSafe - 0.9 + i * 0.67; g += emWord(t, tb, 1150 + (i % 2) * 90, 640 - (i % 2) * 50, '안전 +1', { size: 44, hold: 0.5, col: '#BFF3C4' }); });
  // 화면 밖 표시: 마을 이름 · 굴 파기 경험치(차도 다시 0으로)
  const vk = gfIn(t, tVil), lk = gfIn(t, tLife) * (in3 ? 0.5 : 1), bar = (t * 0.8) % 1;
  let over = roChip(250, 90, '지하 마을', vk, { fs: 46 });
  if (lk > 0.01) over += `<g transform="translate(1400 50) scale(${f1(Math.min(1, lk * 1.2) * 100) / 100})" opacity="${f1(Math.min(1, lk * 2))}"><rect width="450" height="120" rx="18" fill="#071226" fill-opacity=".93" stroke="#FFD86A" stroke-width="4"/>${dzT(26, 50, '굴 파기 Lv.1', 36, '#FFD86A', { a: 'start' })}<rect x="26" y="70" width="398" height="24" rx="12" fill="#2A2418" stroke="#FFD86A" stroke-width="3"/><rect x="26" y="70" width="${f1(398 * bar)}" height="24" rx="12" fill="#FFD86A"/></g>`;
  if (t > tSun && t < L3.t0 - 0.2) over += `<g transform="translate(560 96) scale(${f1(gfIn(t, tSun) * 100) / 100})"><circle r="30" fill="#FFE14A" ${DZK(5)}/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${f1(Math.cos(i * 0.785) * 40)} ${f1(Math.sin(i * 0.785) * 40)} L${f1(Math.cos(i * 0.785) * 54)} ${f1(Math.sin(i * 0.785) * 54)}" ${DZK(5)}/>`).join('')}<path d="M-46 -46 L46 46" stroke="#E5484D" stroke-width="12" stroke-linecap="round"/></g>`;
  const zk = emE(t, L4.t0 - 0.2, L4.t0 + 0.6), pan = emE(t, s0, L2.t0 + 1.2), qs = scared ? gfShake(t, tScare, 8, 0.3) : [0, 0];
  return { g, over, cam: [lerp(lerp(820, 960, pan), 1010, zk) + qs[0], lerp(lerp(520, 540, pan), 600, zk) + qs[1], lerp(1, 1.16, zk)] }; };

/* p5~p8: 계산이의 보고(끝판왕과 같은 논리). 진화 → 멸망 그래프, 나선력을 누르고 울타리 안에, 악당이 아니라 현실주의자 */
EM.dzboss = (t, lt, a) => { const s0 = emS0('dzboss'), L6 = emL1('p6'), L7 = emL1('p7'), L8 = emL1('p8'), BX = 760, BY = 150, BW = 960, BH = 560;
  const tSame = emAt('p5', '똑같은', 0.7), tEvo = emAt('p6', '진화', 0.35), tDoom = dzAt('p6', ['멸망', '별망', '망한'], 0.82), tPress = emAt('p7', '억누르', 0.5), tSafe = emAt('p7', '안전', 0.62), tPen = emAt('p7', '가축', 0.75), tVillain = emAt('p8', '악당', 0.42), tReal = dzAt('p8', ['현실'], 0.8);
  const in6 = t >= L6.t0 - 0.2 && t < L7.t0 - 0.2, in7 = t >= L7.t0 - 0.2 && t < L8.t0 - 0.2, in8 = t >= L8.t0 - 0.2, walk = emE(t, s0, s0 + 0.9), cx = lerp(-160, 420, walk);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#0C1224"/><rect x="-400" y="880" width="2720" height="500" fill="#1A2440"/><path d="M-400 880 H2320" stroke="#3A4A80" stroke-width="5"/>`;
  // 발표 화면
  let b = '';
  if (!in6 && !in7 && !in8) b += dzT(60, 150, '결론: 위험하니 하지 말 것', 58, '#BFEFFF', { a: 'start' }) + (t > tSame ? `<g transform="translate(60 250)">${[['촌장', '올라가지 마라'], ['끝판왕', '진화하지 마라']].map(([w, s], i) => dzT(0, i * 90, w, 46, '#FFE14A', { a: 'start', op: prog(t, tSame + i * 0.35, tSame + i * 0.35 + 0.15) }) + dzT(220, i * 90, '“' + s + '”', 46, '#fff', { a: 'start', op: prog(t, tSame + i * 0.35, tSame + i * 0.35 + 0.15) })).join('')}</g>` + (t > tSame + 0.8 ? `<g transform="translate(790 300) scale(${f1(gfIn(t, tSame + 0.8) * 100) / 100})">${dzT(0, 20, '=', 110, '#FFE14A')}</g>` : '') : '');
  if (in6) { const k = prog(t, tEvo - 0.3, tDoom), boom = t > tDoom; let d = ''; for (let i = 0; i <= 40; i++) { const u = i / 40 * k; d += `${i ? 'L' : 'M'}${f1(110 + 700 * u)} ${f1(470 - 330 * u * u * u)}`; }
    b += `<path d="M110 110 V470 H850" fill="none" stroke="#6FE3FF" stroke-width="5"/><rect x="110" y="110" width="740" height="56" fill="#E5484D" opacity="${boom ? 0.5 + 0.3 * Math.sin(t * 16) : 0.22}"/>` + dzT(128, 152, '멸망', 40, '#FF8A80', { a: 'start' }) + dzT(120, 518, '시간 →', 34, '#9FB4D8', { a: 'start', w: 700 }) + dzT(96, 300, '진화', 40, '#BFF3C4', { a: 'end' }) +
      `<path d="${d}" fill="none" stroke="#7BDA7F" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>` + (boom ? gfStarBurst(t, tDoom, 620, 138, { n: 10, d: 0.6 }) + `<g transform="translate(620 138) scale(${f1(gfIn(t, tDoom) * 100) / 100})">${gfIcon('skull', 1.6, t)}</g>` : ''); }
  if (in7) { const v = 1 - 0.94 * emE(t, tPress - 0.2, tPress + 0.5), pk = gfIn(t, tPen - 0.15);
    b += dzT(60, 140, '대책', 58, '#BFEFFF', { a: 'start' }) + dzT(60, 240, '나선력(도전 · 욕망)', 42, '#fff', { a: 'start' }) + `<rect x="60" y="270" width="620" height="40" rx="20" fill="#12264A" stroke="#6FE3FF" stroke-width="4"/><rect x="60" y="270" width="${f1(620 * v)}" height="40" rx="20" fill="${gfMix('#6FE3FF', '#FFE14A', v)}"/>` + (t > tPress ? `<path d="M${f1(60 + 620 * v + 40)} 250 v80" stroke="#E5484D" stroke-width="12" stroke-linecap="round"/><path d="M780 290 h-70 m0 0 l24 -18 m-24 18 l24 18" fill="none" stroke="#E5484D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>` : '');
    if (pk > 0.01) b += `<g transform="translate(470 440) scale(${f1(pk * 100) / 100})"><rect x="-250" y="-70" width="500" height="150" rx="16" fill="#3A2A1F" ${DZK(5)}/>${[-150, 0, 150].map((x, i) => emMini(x, 34, 0.9, { face: 'none', arm: 0 })).join('')}${[-250, -150, -50, 50, 150, 250].map(x => `<path d="M${x} -90 V96" ${DZK(9)}/>`).join('')}<path d="M-260 -40 H260 M-260 50 H260" ${DZK(7)}/></g>` + roChip(BW - 250, 440, '안전', gfIn(t, tSafe + 0.2), { fs: 46, bg: '#BFF3C4' }); }
  if (in8) b += dzT(60, 150, '평가', 58, '#BFEFFF', { a: 'start' }) + `<g transform="translate(300 300)">${dzT(0, 20, '악당', 84, '#9FB4D8')}</g>` + roX(300, 296, 1.0, gfIn(t, tVillain + 0.25)) + (t > tReal - 0.1 ? `<g transform="translate(480 450) rotate(-4) scale(${f1((1 + 1.2 * (1 - clamp((t - tReal + 0.1) / 0.14, 0, 1))) * 100) / 100})"><rect x="-330" y="-64" width="660" height="120" rx="16" fill="#071226" stroke="#FFE14A" stroke-width="9"/>${dzT(0, 26, '합리적인 현실주의자', 66, '#FFE14A')}</g>` : '');
  g += dzWin(BX + BW / 2, BY + BH / 2, BW, BH, '보고: 우주 리스크', b, { sc: gfIn(t, s0 + 0.5, 2.4, 0.6) });
  // 계산이
  const tgt = in6 ? [lerp(230, 330, prog(t, tEvo, tDoom)), lerp(-260, -470, prog(t, tEvo, tDoom))] : in7 ? [300, -330] : in8 ? [132, -176] : [250, -400];
  g += shadow(cx, 884, 90, 0.35) + dzCalc(cx, 880, 1.0, t, { disp: in8 ? (t > tReal ? '합리' : '...') : in7 ? '안전' : in6 ? (t > tDoom ? '멸망' : '계산') : '0%', point: walk < 1 ? null : tgt, stick: walk < 1 || in8 ? null : [110, -46], folder: true, tilt: in8 ? 4 * Math.sin(t * 2) : 0 });
  g += roChip(420, 262, '리스크 관리팀장 계산이', gfIn(t, s0 + 1.1), { fs: 36, bg: '#DCE6F6' });
  const zk = emE(t, L8.t0 - 0.2, L8.t0 + 0.6), sh = gfShake(t, tDoom, 12, 0.3);
  return { g, cam: [lerp(960, 900, zk) + sh[0], lerp(540, 520, zk) + sh[1], lerp(1, 1.06, zk)] }; };

/* 책상(책상 뒤 인물 · 모니터 뒷면). dzdesk · dzoffice가 같이 쓴다 */
function dzDeskSet(t, o = {}) { let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="${o.wall || '#DCE4EE'}"/><rect x="-400" y="800" width="2720" height="600" fill="#B9C4D4"/><rect x="1380" y="150" width="360" height="250" rx="10" fill="#EAF2FA" ${DZK(7)}/><path d="M1560 150 V400 M1380 275 H1740" stroke="#141414" stroke-width="5"/>`;
  return g; }
const dzDeskFront = () => `<rect x="560" y="700" width="900" height="44" rx="10" fill="#C99A64" ${DZK(7)}/><rect x="590" y="744" width="840" height="200" fill="#A97C50" ${DZK(7)}/><rect x="1130" y="770" width="270" height="74" rx="8" fill="#B98A5A" ${DZK(5)}/><circle cx="1265" cy="807" r="9" fill="#141414"/>` +
  `<rect x="640" y="520" width="250" height="170" rx="12" fill="#2B2F3A" ${DZK(7)}/><rect x="745" y="690" width="40" height="14" fill="#2B2F3A" ${DZK(5)}/><path d="M690 560 H840 M690 596 H800" stroke="#3E4454" stroke-width="8" stroke-linecap="round"/>`;
// 작은 경고창(차가운 쪽). lines = [[글자, 크기, 색]]
function dzPop(cx, cy, w, title, lines, k, o = {}) { if (k <= 0.01) return ''; const h = 84 + lines.reduce((n, l) => n + l[1] + 22, 0); let y = 70, inner = '';
  lines.forEach(([s, fs, col]) => { y += fs + 10; inner += dzT(w / 2, y, s, fs, col || '#fff'); y += 12; });
  return dzWin(cx, cy, w, h, title, inner, Object.assign({ sc: k }, o)); }

/* p9~p12: 어디서 많이 들어본 논리 — 뭔가 시작하려 하면 머릿속 계산기가 경고창을 띄운다 */
EM.dzdesk = (t, lt, a) => { const s0 = emS0('dzdesk'), L11 = emL1('p11'), L12 = emL1('p12'), zx = 1010, zy = 930, zs = 1.0;
  const tStart = emAt('p10', '시작', 0.3), tCalc = emAt('p10', '계산기', 0.85), tJob = L11.t0 + 0.1, tEco = emAt('p11', '경기', 0.55), tYt = L12.t0 + 0.1, tRed = emAt('p12', '레드', 0.3), tPct = dzAt('p12', ['1%', '1', '일', '퍼센', '확률'], 0.62), tLie = L12.t1 + 0.15;
  let g = dzDeskSet(t);
  const sad = emE(t, tPct, tPct + 0.6), calcK = gfIn(t, tCalc - 0.1);
  g += shadow(zx, 946, 70, 0.2) + emZ({ t, seed: 5, x: zx, y: zy, s: zs, turn: -0.25, tilt: 10 * sad, look: t < tStart ? [-0.7, 0.4] : t < tJob ? [0.2, -0.6] : [0.4 * Math.sin(t * 3), -0.2], ex: emEx(t < tStart ? 'z기본' : t < tCalc ? 'z반짝' : t < tJob ? 'z의심' : t < tPct ? 'z당황' : 'z멘붕'), pose: A2.pose({ hL: [130, 392], hR: [270, 392] }) });
  g += dzDeskFront();
  g += gfEmote(t, s0 + 0.4, zx, 330, 'q', { hold: 1.2 }) + gfEmote(t, tStart, zx, 330, 'idea', { hold: 1.0 });
  // 머리에서 튀어나온 계산이(작게, 오른쪽 어깨 위)
  if (calcK > 0.01) g += `<g transform="translate(${f1(lerp(zx, 1300, Math.min(1, calcK)))} ${f1(lerp(420, 640, Math.min(1, calcK)))})">${dzCalc(0, 0, 0.5 * Math.min(1.1, calcK), t, { disp: t < tJob ? String(Math.floor(t * 30) % 90 + 10) : t < tYt ? '경기↓' : t < tPct ? '레드' : '<1%', dcol: t >= tJob ? '#FF8A80' : '#6FE3FF', dfs: 38, tilt: 5 * Math.sin(t * 9) })}</g>` + gfPuff(t, tCalc - 0.1, zx, 400, 1.2);
  // 경고창들(얼굴을 가리지 않게 머리 둘레에)
  g += dzPop(470, 250, 560, '경고', [['이직?', 54, '#fff'], ['지금 경기 안 좋음', 44, '#FF8A80']], gfIn(t, tJob)) + dzPop(1010, 150, 520, '경고', [['유튜브?  레드오션', 46, '#FF8A80']], gfIn(t, tRed - 0.15)) +
    dzPop(480, 520, 500, '계산 결과', [['성공 확률', 40, '#BFEFFF'], ['1% 미만', 76, '#FF5A4A']], gfIn(t, tPct - 0.1), { rot: -3 }) + dzPop(1530, 560, 520, '추천', [['그냥 누워 계세요', 46, '#fff']], gfIn(t, tLie), { rot: 3 });
  const sh = [gfShake(t, tJob, 6, 0.2), gfShake(t, tRed - 0.15, 6, 0.2), gfShake(t, tPct - 0.1, 10, 0.25)].reduce((p, q) => [p[0] + q[0], p[1] + q[1]], [0, 0]);
  return { g, cam: [960 + sh[0], 540 + sh[1], 1 + 0.04 * emE(t, s0, L12.t1)] }; };

/* p13~p16: 니체가 가장 경멸한 인간 — 이불 속 '최후의 인간' */
function dzBedroom(t) { return `<rect x="-400" y="-300" width="2720" height="1680" fill="#1B1D36"/><rect x="-400" y="850" width="2720" height="600" fill="#12132A"/><rect x="250" y="200" width="300" height="240" rx="10" fill="#0E1230" ${DZK(7)}/><circle cx="470" cy="270" r="26" fill="#FFF3C4"/><path d="M400 200 V440 M250 320 H550" stroke="#141414" stroke-width="5"/>` +
  `<rect x="600" y="470" width="760" height="130" rx="26" fill="#5A4A70" ${DZK(7)}/><rect x="560" y="660" width="840" height="200" rx="24" fill="#3E3558" ${DZK(7)}/><rect x="640" y="560" width="220" height="110" rx="30" fill="#F4ECD8" ${DZK(6)}/>`; }
EM.dzlast = (t, lt, a) => { const s0 = emS0('dzlast'), L13 = emL1('p13'), L14 = emL1('p14'), L15 = emL1('p15'), L16 = emL1('p16');
  if (t < L14.t0 - 0.2) {      // p13: 서재 — 니체와 그의 책
    const tBook = emAt('p13', '차라', 0.12), tHate = emAt('p13', '경멸', 0.82), bk = gfIn(t, tBook - 0.1);
    let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#16122A"/><circle cx="640" cy="470" r="430" fill="url(#dzGold)" opacity="${f1(0.35 * Math.min(1, bk))}"/><rect x="-400" y="880" width="2720" height="500" fill="#0E0B1E"/>`;
    g += `<g transform="translate(640 470) rotate(-5) scale(${f1(bk * 100) / 100})"><rect x="-150" y="-190" width="300" height="380" rx="12" fill="#7A2E3A" ${DZK(8)}/><rect x="-150" y="-190" width="34" height="380" fill="#5A1E28"/><rect x="-86" y="-130" width="206" height="150" rx="6" fill="none" stroke="#FFE14A" stroke-width="5"/>${dzT(17, -78, '차라투스트라는', 28, '#FFE14A', { serif: 1, w: 700 })}${dzT(17, -30, '이렇게 말했다', 28, '#FFE14A', { serif: 1, w: 700 })}${dzT(17, 120, '니체', 50, '#FFE14A', { serif: 1 })}</g>`;
    g += shadow(1320, 884, 72, 0.35) + dzNie({ t, seed: 8, x: 1320, y: 880, s: 1.05, turn: -0.3, look: [-0.6, t > tHate ? 0.3 : 0], ex: emEx(t > tHate - 0.1 ? 'z삐짐' : 'z진지'), crossArms: t > tHate - 0.1, pose: A2.pose({ hL: [130, 400], hR: [270, 400] }) }) + roChip(1320, 240, '프리드리히 니체', gfIn(t, s0 + 0.3), { fs: 40 }) + gfEmote(t, tHate, 1320, 300, 'vein', { hold: 1.2 });
    return { g, cam: [960, 540, 1 + 0.04 * emE(t, s0, L13.t1)] }; }
  // p14~p16: 침대 위, 이불은 허리까지. 폰은 뒷면만
  const tHurt = emAt('p14', '상처', 0.02), tFail = emAt('p14', '실패', 0.22), tStar = emAt('p14', '별을', 0.52), tGive = emAt('p14', '포기', 0.82), tCurl = emAt('p15', '웅크려', 0.14), tHappy = emAt('p15', '행복', 0.28), tBlink = emAt('p15', '깜빡', 0.5), tLast = emAt('p15', '최후', 0.78), tForce = emAt('p16', '강요', 0.3), tDoom = emAt('p16', '멸망', 0.45), tMal = dzAt('p16', ['말인', '마린'], 0.82);
  const zx = 980, zy = 818, zs = 0.95, curl = emE(t, tCurl - 0.2, tCurl + 0.3), giveK = clamp((t - tGive) / 0.7, 0, 1), blinkOn = t > tBlink && t < tBlink + 1.4 ? (Math.sin((t - tBlink) * 13) > 0.3 ? 1 : 0) : 0;
  let g = dzBedroom(t) + `<ellipse cx="${zx}" cy="560" rx="170" ry="150" fill="#9FD8FF" opacity="${f1(0.16 + 0.04 * Math.sin(t * 7))}" filter="url(#dzBlur)"/>`;
  g += emZ({ t, seed: 6, x: zx, y: zy + 30 * curl, s: zs, rot: 4 * curl, look: [0, 0.7], ex: Object.assign(emEx(t < tGive ? 'z의심' : 'z졸음'), blinkOn ? { blink: 1 } : {}), pose: A2.pose({ hL: [170, 372], hR: [230, 372] }), holdR: `<g transform="translate(-30 -8)"><rect x="-30" y="-52" width="60" height="96" rx="10" fill="#2B2F3A" stroke="#141414" stroke-width="5"/><circle cx="0" cy="-34" r="6" fill="#3E4454"/></g>` });
  g += `<path d="M560 720 Q760 ${f1(660 - 16 * curl)} 980 ${f1(668 - 20 * curl)} Q1200 ${f1(660 - 16 * curl)} 1400 720 V862 H560 Z" fill="#7C6AA8" ${DZK(7)}/><path d="M700 740 Q760 760 800 850 M1180 730 Q1220 780 1200 850" fill="none" stroke="#141414" stroke-width="5" opacity=".35"/>`;
  // 꿈(별)을 버린다
  if (t >= tStar - 0.15 && giveK < 1) { const sx = lerp(1420, 1640, easeIn(giveK)), sy = lerp(300, 760, giveK * giveK); g += `<circle cx="1250" cy="430" r="14" fill="#fff" ${DZK(5)} opacity="${f1(1 - giveK)}"/><circle cx="1310" cy="380" r="22" fill="#fff" ${DZK(5)} opacity="${f1(1 - giveK)}"/><g transform="translate(${f1(sx)} ${f1(sy)}) scale(${f1(gfIn(t, tStar - 0.15) * (1 - 0.6 * giveK) * 100) / 100})"><circle r="120" fill="#fff" ${DZK(7)}/><g transform="translate(0 -6) rotate(${f1(10 * Math.sin(t * 2) + 200 * giveK)})">${gfStar5(64)}</g></g>`; }
  g += `<path d="M1570 760 H1710 L1694 900 H1586 Z" fill="#555C6E" ${DZK(6)}/><path d="M1560 760 H1720" ${DZK(8)}/>` + (giveK >= 1 ? gfPuff(t, tGive + 0.7, 1640, 760, 1) : '');
  g += roChip(470, 560, '상처받기 싫음', gfIn(t, tHurt) * (1 - emE(t, L15.t0 - 0.3, L15.t0)), { fs: 38, bg: '#FFD9D0' }) + roChip(430, 650, '실패하기 싫음', gfIn(t, tFail) * (1 - emE(t, L15.t0 - 0.3, L15.t0)), { fs: 38, bg: '#FFD9D0' });
  g += emSay(t, tHappy - 0.1, 640, 360, '우리는 행복을 발명했다', { hold: Math.max(1.2, tLast - tHappy - 0.2), size: 40, tail: 150, tailTo: 60 });
  // 계산이가 상태를 고정한다(p16)
  const ck = emE(t, L16.t0 - 0.3, L16.t0 + 0.3);
  if (ck > 0.01) g += shadow(lerp(2100, 1560, ck), 944, 70, 0.3) + dzCalc(lerp(2100, 1560, ck), 940, 0.8, t, { disp: t > tMal ? '∞' : '고정', point: t > tForce ? [-150, -330] : null, folder: true });
  // 화면 밖 표시: 칭호 획득
  const tk = gfIn(t, tLast - 0.1), lock = t > tMal;
  let over = '';
  if (tk > 0.01) over += `<g transform="translate(960 150) scale(${f1(Math.min(1.08, tk) * 100) / 100})" opacity="${f1(Math.min(1, tk * 2))}"><rect x="-430" y="-96" width="860" height="192" rx="20" fill="#071226" fill-opacity=".94" stroke="${lock ? '#FF5A4A' : '#FFE14A'}" stroke-width="5"/>${dzT(0, -44, lock ? '상태 고정 ∞' : '칭호 획득', 32, lock ? '#FF8A80' : '#FFE14A', { w: 800 })}${dzT(0, 20, '최후의 인간 (말인)', 60, '#fff')}${dzT(0, 72, '안전 +100   꿈 0', 34, '#9FD8FF', { w: 700 })}</g>`;
  if (t > tDoom && t < tMal) over += `<g transform="translate(330 330)">${roChip(0, 0, '멸망', gfIn(t, tDoom), { fs: 52, bg: '#FFD9D0' })}${roX(0, -6, 1.1, gfIn(t, tDoom + 0.35))}</g>`;
  const sh = gfShake(t, tMal, 10, 0.3);
  return { g, over, cam: [960 + sh[0], 540 + sh[1], 1 + 0.05 * emE(t, L14.t0, L16.t1)] }; };
