/* 원피스 편 — 훅(대본 6~20행) + 연설 뒤 말 없는 박자(q4x) + 제목 카드.
   한 편을 꿰는 표시: 왼쪽 위 '현재 규칙' 판(양피지, 우리 디자인). 전장의 규칙 '해적 = 악 · 해군 = 정의'가 연설 뒤 '승자 = 정의 · 패자 = 악'으로 바뀐다.
   지킬 것: 원작 인물의 모습(금발 · 빨간 선글라스 · 핑크 깃털 코트 · 밀짚모자 · 초승달 수염 · 기모노 · 정의 코트)과 고유 물건(전보벌레 · 해군 문장 · 원작 수배서)은 그리지 않는다.
   도플라밍고 역 = '줄 인형사'(보라 그림자 + 하얀 초승달 웃음 + 인형 조종 막대, 우리 그림). 흰 수염 = 얼굴 없는 거대한 흰 그림자. 이름 · 대사는 내레이션 · 자막 · 글자 칩에만.
   밝게: 낮의 전장(하늘 · 바다 · 얼음판 · 밝은 회색 연기), 밝은 방, 대리석 홀. 검은 화면 없음.
   헬퍼는 강철 편(hgT · hgA · hgWin · hgSubtitle)과 앞 편들(em* · gf* · dz*)을 같이 쓴다. 고정 UI: 왼쪽 위 = 규칙판. 칩 · 카드는 위쪽 200px의 왼쪽 680px와 아래 12%를 피한다. */
const OP_INK = '#141414', OP_GOLD = '#F2C14E', OP_RED = '#E5484D', OP_BLUE = '#2F74C0', OP_VIO = '#6B3FA0', OP_VIO2 = '#9B74D1', OP_PAPER = '#F6E8C6';
const opK = (w = 6, c = OP_INK) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const opT = (x, y, s, fs, fill, o = {}) => hgT(x, y, s, fs, fill, o);
// 받아쓰기가 다르게 적는 낱말(이어 읽은 소리 · 인식기 버릇): 장면 시각을 찾을 때 함께 찾는다. build_op.py의 ALT와 같은 표
const OP_ALT = {'임펠다운': ['인펠다운'], '힘으로': ['김으로'], '거짓': ['거지'], '정석': ['정속'], '지옥': ['치욕'], '가치관': ['가치과'], '찍혀': ['지켜'], '모순': ['모습'], '소크라테스': ['소쿠라테스'], '깨부': ['부서'], '깨부숴': ['부서'], '이상국가': ['이상'], '세계정부': ['세계'],  '정의': ['정이'], '정의란': ['정이란', '정일한'], '순응': ['수능'], '새장': ['세장', '세 장', '장을', '장'], '아카이누': ['아카인', '아카이노'], '기원전': ['기원'], '도플라밍고처럼': ['도플라민고처럼'], '도플라밍고': ['도플라민고'], '푸코': ['프코', '푸꼬'], '해부': ['해보'],
  '드레스로자': ['드레스로', '드레스'], '베게': ['100개', '백개', '베개', '100에'], '한 방': ['한방'], '9권': ['체카', '권을'], '씁쓸': ['습쓸', '습슬'], '힘 없는': ['힘'], '때려눕혔': ['때려'], '도게자': ['도계자', '도개자'], '박고': ['받고'], '옳은': ['오른'], '부릅뜨는': ['부릅'] };
const opAlt = keys => { const a = Array.isArray(keys) ? keys : [keys]; return a.concat(...a.map(k => OP_ALT[k] || [])); };
const opA = (id, keys, fb) => hgA(id, opAlt(keys), fb);
const opDefs = () => `<linearGradient id="opSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6FB6F2"/><stop offset=".6" stop-color="#C4E5FF"/><stop offset="1" stop-color="#FFEBD6"/></linearGradient>
<linearGradient id="opSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4AA0E0"/><stop offset="1" stop-color="#2F7CC4"/></linearGradient>
<linearGradient id="opIce" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D8EEFB"/><stop offset="1" stop-color="#F7FCFF"/></linearGradient>
<radialGradient id="opMag"><stop offset="0" stop-color="#FFF6B8"/><stop offset=".45" stop-color="#FF9A3C"/><stop offset="1" stop-color="#FF5A3C" stop-opacity="0"/></radialGradient>
<radialGradient id="opSmoke"><stop offset="0" stop-color="#EEE8E2" stop-opacity=".95"/><stop offset="1" stop-color="#EEE8E2" stop-opacity="0"/></radialGradient>
<radialGradient id="opGlowG"><stop offset="0" stop-color="#FFE08A" stop-opacity=".85"/><stop offset="1" stop-color="#FFE08A" stop-opacity="0"/></radialGradient>
<linearGradient id="opWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF4DE"/><stop offset="1" stop-color="#FCE6C4"/></linearGradient>
<linearGradient id="opMarble" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EEF3FA"/><stop offset="1" stop-color="#FFF8EC"/></linearGradient>
<linearGradient id="opRuin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6B27E"/><stop offset="1" stop-color="#F9D9B0"/></linearGradient>
<linearGradient id="opPeace" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ED2FF"/><stop offset="1" stop-color="#E6F7FF"/></linearGradient>
<linearGradient id="opPaperG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FBF1D8"/><stop offset="1" stop-color="#F1DDB0"/></linearGradient>
<clipPath id="opTearL"><path d="M-300 -400 H10 L-14 -300 L16 -200 L-10 -100 L18 0 L-12 100 L14 200 L-8 300 L12 400 H-300 Z"/></clipPath>
<clipPath id="opTearR"><path d="M300 -400 H10 L-14 -300 L16 -200 L-10 -100 L18 0 L-12 100 L14 200 L-8 300 L12 400 H300 Z"/></clipPath>
<clipPath id="opPanel"><rect x="-350" y="-210" width="700" height="420" rx="22"/></clipPath>
<filter id="opGray"><feColorMatrix type="saturate" values="0.15"/></filter><clipPath id="opCardClip"><rect x="-130" y="-150" width="260" height="210" rx="12"/></clipPath>`;

/* ---------- 고정 UI(왼쪽 위): 현재 규칙 판 ---------- */
const opScaleIcon = (s = 1, col = '#8A5A20') => `<g transform="scale(${s})" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M0 -24 V22 M-16 22 H16 M-24 -14 H24"/><path d="M-24 -14 L-32 6 H-16 Z M24 -14 L16 6 H32 Z"/><circle cx="0" cy="-26" r="4" fill="${col}"/></g>`;
// o: text(큰 글자), head(작은 머리글), glitch(0~1 글자가 어긋남), tb(흔들리는 시각), flash(0~1), upd(0~1 RULE UPDATE 꼬리표)
function opRule(t, o = {}) { const k = o.k == null ? 1 : o.k; if (k <= 0.01) return ''; const W = o.w || 620, gl = o.glitch || 0, sh = o.tb != null ? gfShake(t, o.tb, 9, 0.35) : [0, 0], jx = gl > 0.01 ? Math.sin(t * 61) * 6 * gl : 0;
  let g = `<g data-qa="hud" transform="translate(${f1(48 + sh[0] + jx)} ${f1(36 + sh[1])}) scale(${f1(k * 1000) / 1000})"><rect width="${W}" height="116" rx="14" fill="${OP_PAPER}" ${opK(5, '#5A3A1A')}/><rect x="10" y="10" width="${W - 20}" height="96" rx="9" fill="none" stroke="#C49A5A" stroke-width="3" stroke-dasharray="10 6"/>` +
    `<g transform="translate(58 60)">${opScaleIcon(1.25, gl > 0.3 ? OP_RED : '#8A5A20')}</g>` + opT(108, 42, o.head || '현재 규칙', 26, '#8A5A20', { a: 'start', w: 800, ls: 4 }) + opT(108, 92, o.text, 40, o.col || '#2A1A0A', { a: 'start', w: 900 });
  if (gl > 0.05) g += `<g data-qa="cover" opacity="${f1(gl * 0.55)}">${opT(114, 90, o.text, 40, OP_RED, { a: 'start', w: 900 })}${opT(102, 94, o.text, 40, '#2FA3E0', { a: 'start', w: 900 })}</g>`;
  if (o.flash > 0.01) g += `<rect width="${W}" height="116" rx="14" fill="#fff" opacity="${f1(o.flash)}"/>`;
  if (o.upd > 0.01) g += `<g transform="translate(${W - 100} 132) rotate(-4) scale(${f1(o.upd * 1000) / 1000})"><rect x="-96" y="-22" width="192" height="44" rx="10" fill="${OP_RED}" ${opK(4)}/>${opT(0, 12, 'RULE UPDATE', 24, '#fff', { w: 900, ls: 2 })}</g>`;
  return g + `</g>`; }
// 전장의 규칙 → 연설 뒤 새 규칙(장면마다 같은 모양으로 부른다)
const OP_RULE0 = '해적 = 악 · 해군 = 정의', OP_RULE1 = '승자 = 정의 · 패자 = 악';
// opRuleNow는 opgf2.js(장마다 바뀌는 규칙 목록)

/* ---------- 인물(우리 그림) ---------- */
// '줄 인형사'(도플라밍고 역): 키 큰 보라 그림자 + 하얀 초승달 웃음 + 인형 조종 막대. (x, y) = 발 밑, sit = 바위에 걸터앉음(y = 앉은 자리 높이)
function opPup(x, y, s, t, o = {}) { const lau = o.laugh || 0, bob = -Math.abs(Math.sin(t * 13)) * 9 * lau, grin = o.grin == null ? 1 : o.grin, talk = o.talk || 0, sit = o.sit, tilt = (o.tilt || 0) + lau * Math.sin(t * 13) * 2;
  const hR = o.hR || [118, -262], hL = o.hL || [-112, -196], bar = o.bar !== false, sw = Math.sin(t * 2.2) * 6;
  let g = `<g transform="translate(${f1(x)} ${f1(y + bob)}) scale(${f1(s * 1000) / 1000}) rotate(${f1(tilt)})">`;
  if (sit) { const k1 = Math.sin(t * 3.1) * 10, k2 = Math.sin(t * 3.1 + 1.6) * 10;
    g += `<path d="M-26 -116 L${f1(-30 + k1)} -8 M26 -116 L${f1(30 + k2)} -8" stroke="${OP_INK}" stroke-width="34" stroke-linecap="round"/><path d="M-26 -116 L${f1(-30 + k1)} -8 M26 -116 L${f1(30 + k2)} -8" stroke="#3B2560" stroke-width="22" stroke-linecap="round"/>` +
      `<ellipse cx="${f1(-36 + k1)}" cy="-2" rx="26" ry="12" fill="${OP_INK}"/><ellipse cx="${f1(36 + k2)}" cy="-2" rx="26" ry="12" fill="${OP_INK}"/>`; g = g.replace(`translate(${f1(x)} ${f1(y + bob)})`, `translate(${f1(x)} ${f1(y + bob + 116 * s)})`); }
  else g += `<path d="M-28 -130 V-8 M28 -130 V-8" stroke="${OP_INK}" stroke-width="34" stroke-linecap="round"/><path d="M-28 -130 V-8 M28 -130 V-8" stroke="#3B2560" stroke-width="22" stroke-linecap="round"/><ellipse cx="-34" cy="-2" rx="28" ry="12" fill="${OP_INK}"/><ellipse cx="34" cy="-2" rx="28" ry="12" fill="${OP_INK}"/>`;
  // 긴 겉옷(민무늬)
  g += `<path d="M-66 -332 Q-122 -220 -112 -104 L112 -104 Q122 -220 66 -332 Q0 -352 -66 -332 Z" fill="${OP_VIO}" ${opK(7)}/><path d="M-22 -332 L0 -236 L22 -332" fill="none" stroke="${OP_VIO2}" stroke-width="8" stroke-linecap="round"/>` +
    `<path d="M-111 -140 Q0 -124 111 -140 L112 -104 L-112 -104 Z" fill="${OP_VIO2}" ${opK(5)}/>${[-80, -40, 0, 40, 80].map(d => `<path d="M${d} -128 l9 9 l-9 9 l-9 -9 Z" fill="${OP_GOLD}"/>`).join('')}<path d="M-96 -250 Q-70 -200 -92 -150 M96 -250 Q70 -200 92 -150" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M-70 -326 Q-132 -396 -96 -470 L-26 -340 Z M70 -326 Q132 -396 96 -470 L26 -340 Z" fill="#4A2A78" ${opK(6)}/><circle cx="0" cy="-322" r="13" fill="${OP_GOLD}" ${opK(5)}/>`;      // v3: 옷단 무늬 · 높은 깃 · 금 단추
  // 팔(왼팔 · 오른팔)
  const arm = (hx, hy, sx) => `<path d="M${sx} -300 Q${f1((sx + hx) / 2 + sx * 0.3)} ${f1((-300 + hy) / 2 + 30)} ${f1(hx)} ${f1(hy)}" fill="none" stroke="${OP_INK}" stroke-width="30" stroke-linecap="round"/><path d="M${sx} -300 Q${f1((sx + hx) / 2 + sx * 0.3)} ${f1((-300 + hy) / 2 + 30)} ${f1(hx)} ${f1(hy)}" fill="none" stroke="${OP_VIO}" stroke-width="18" stroke-linecap="round"/><circle cx="${f1(hx)}" cy="${f1(hy)}" r="17" fill="#FFFFFF" ${opK(5)}/>`;
  g += arm(hL[0], hL[1], -58) + arm(hR[0], hR[1], 58);
  // 인형 조종 막대(십자) + 실 넷
  if (bar) { const bx = hR[0], by = hR[1] - 18, ln = o.str || 230;
    g += [-56, -20, 20, 56].map((d, i) => `<path d="M${f1(bx + d)} ${f1(by + (Math.abs(d) > 30 ? 0 : 10))} Q${f1(bx + d + sw * (i % 2 ? 1 : -1))} ${f1(by + ln * 0.6)} ${f1(bx + d * 1.15 + sw)} ${f1(by + ln)}" fill="none" stroke="#D9E2EE" stroke-width="3.5"/>`).join('') +
      `<rect x="${f1(bx - 64)}" y="${f1(by - 7)}" width="128" height="14" rx="6" fill="#B07A44" ${opK(4)}/><rect x="${f1(bx - 7)}" y="${f1(by - 34)}" width="14" height="62" rx="6" fill="#B07A44" ${opK(4)}/>`; }
  // 머리: 가는 흰 눈 + 초승달 웃음
  g += `<circle cx="0" cy="-432" r="96" fill="${OP_VIO}" ${opK(7)}/><ellipse cx="-36" cy="-484" rx="30" ry="13" fill="#fff" opacity=".2" transform="rotate(-26 -36 -484)"/><path d="M62 -366 Q100 -420 84 -486 Q112 -424 78 -360 Z" fill="#000" opacity=".16"/>` + (o.fear ? `<path d="M-70 -478 Q-44 -500 -14 -502 M70 -478 Q44 -500 14 -502" fill="none" stroke="${OP_INK}" stroke-width="6" stroke-linecap="round"/><circle cx="-36" cy="-452" r="19" fill="#FFFFFF" ${opK(4)}/><circle cx="36" cy="-452" r="19" fill="#FFFFFF" ${opK(4)}/><circle cx="-36" cy="-450" r="6" fill="${OP_INK}"/><circle cx="36" cy="-450" r="6" fill="${OP_INK}"/><path d="M-40 -398 q10 -14 20 0 t20 0 t20 0 t20 0" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M66 -470 q10 16 0 26 q-10 -10 0 -26 Z" fill="#9FD8FF" ${opK(3)}/>` : `<path d="M-68 -480 Q-40 -500 -10 -476 M68 -480 Q40 -500 10 -476" fill="none" stroke="${OP_INK}" stroke-width="5" stroke-linecap="round"/><path d="M-60 -452 Q-36 -474 -12 -452 Q-36 -444 -60 -452 Z M60 -452 Q36 -474 12 -452 Q36 -444 60 -452 Z" fill="#FFFFFF" ${opK(4)}/>`) +
    (talk > 0.05 ? `<path d="M-60 -404 Q0 ${f1(-404 + 62 * grin + 46 * talk)} 60 -404 Z" fill="#3A1030" ${opK(5)}/><path d="M-34 ${f1(-404 + 30 * grin + 30 * talk)} Q0 ${f1(-404 + 56 * grin + 40 * talk)} 34 ${f1(-404 + 30 * grin + 30 * talk)}" fill="#E85A7A"/>` : '') +
    (o.fear ? '' : `<path d="M-64 -406 Q0 ${f1(-406 + 62 * grin * (1 - 0.55 * talk))} 64 -406 Q0 ${f1(-406 + 26 * grin * (1 - 0.6 * talk))} -64 -406 Z" fill="#FFFFFF" ${opK(5)}/>`) + (grin > 0.4 && !o.fear ? [-36, -12, 12, 36].map(xx => `<path d="M${xx} ${f1(-404 + 14 * grin)} V${f1(-404 + (32 - Math.abs(xx) * 0.4) * grin)}" stroke="${OP_INK}" stroke-width="3"/>`).join('') : '');
  return g + `</g>`; }
// 얼굴 없는 그림자(흰 수염 · 왕 · 군중 대표 등). col = 몸 색
// 작은 병사(먼 군중): 띠 색으로 편을 가른다

/* ---------- 전장 배경(밝은 낮) ---------- */
function opFort(x, y, s) { let d = `M-320 0 V-150`; for (let i = 0; i < 8; i++) { const x0 = -320 + i * 80; d += ` H${x0 + 40} V-180 H${x0 + 80} V-150`; }
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="${d} V0 Z" fill="#A9B5C6" ${opK(5, '#5D6B80')}/><path d="M-260 -230 V-150 H-180 V-230 H-160 V-260 H-120 V-230 H-100 V-150 Z" fill="#B9C4D3" ${opK(5, '#5D6B80')}/><path d="M120 -260 V-150 H220 V-260 H240 V-290 H200 V-270 H160 V-290 H100 V-260 Z" fill="#B9C4D3" ${opK(5, '#5D6B80')}/>` +
    [-240, -60, 120, 260].map(xx => `<rect x="${xx}" y="-110" width="26" height="40" rx="10" fill="#7C889C"/>`).join('') + `</g>`; }
function opFire(x, y, s, t, seed = 0) { const f = i => Math.sin(t * 11 + seed + i) * 6;
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><ellipse cx="0" cy="-30" rx="60" ry="46" fill="url(#opMag)" opacity=".7"/><path d="M-30 0 Q-40 ${f1(-40 + f(1))} -10 ${f1(-80 + f(2))} Q-6 -50 0 ${f1(-96 + f(3))} Q12 -54 14 ${f1(-70 + f(4))} Q40 -36 30 0 Z" fill="#FF9A3C" ${opK(4, '#B4501C')}/><path d="M-14 0 Q-16 -28 0 ${f1(-52 + f(5))} Q16 -26 14 0 Z" fill="#FFE07A"/></g>`; }
function opMagma(t, k = 1, n = 6, tA = 0) { if (k <= 0.01) return ''; let g = '';
  for (let i = 0; i < n; i++) { const per = 2.2 + hash(i * 3.1) * 1.4, ph = ((t - tA) / per + hash(i * 7.7)) % 1, cyc = Math.floor((t - tA) / per + hash(i * 7.7)); if (t < tA) continue;
    const x0 = 700 + hash(i * 1.3 + cyc * 0.41) * 1500, gx = x0 - 520, gy = 760 + hash(i * 2.9 + cyc) * 120, u = clamp(ph / 0.55, 0, 1);
    if (ph < 0.55) { const x = lerp(x0, gx, u), y = lerp(-120, gy, u * u * 0.6 + u * 0.4);
      g += `<path d="M${f1(x)} ${f1(y)} L${f1(x + 120)} ${f1(y - 150)}" stroke="#FFB46A" stroke-width="16" stroke-linecap="round" opacity=".45"/><circle cx="${f1(x)}" cy="${f1(y)}" r="60" fill="url(#opMag)"/><circle cx="${f1(x)}" cy="${f1(y)}" r="24" fill="#FF8A3C" ${opK(5, '#8C2E10')}/><circle cx="${f1(x - 6)}" cy="${f1(y - 6)}" r="9" fill="#FFE07A"/>`; }
    else { const v = (ph - 0.55) / 0.45; g += `<g opacity="${f1(1 - v)}"><circle cx="${f1(gx)}" cy="${f1(gy - 30 - v * 60)}" r="${f1(40 + v * 70)}" fill="url(#opSmoke)"/>${opFire(gx, gy, 0.9 - v * 0.5, t, i)}</g>`; } }
  return `<g opacity="${f1(k)}">${g}</g>`; }
function opWarBg(t, o = {}) { const off = o.off || 0;
  let g = `<rect x="-800" y="-800" width="3520" height="2680" fill="url(#opSky)"/>` + gfClouds(t, 110, 4, 7, 10, 1);
  [[260, 0.9, 0], [1120, 1.25, 1], [1760, 0.8, 2]].forEach(([x, s, i]) => { for (let j = 0; j < 6; j++) { const ph = (t * 0.1 + j / 6 + i * 0.3) % 1, y = 610 - ph * 560, r = (60 + ph * 120) * s;
    g += `<circle cx="${f1(x + Math.sin(ph * 5 + i) * 40 * s - off * 0.1)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#opSmoke)" opacity="${f1(0.85 * (1 - ph))}"/>`; } });
  g += `<g data-qa="set">${opFort(360 - off * 0.2, 612, 0.9)}${opFort(1560 - off * 0.2, 606, 0.7)}</g>`;
  g += `<rect x="-800" y="600" width="3520" height="110" fill="url(#opSea)"/>` + [0, 1, 2].map(i => `<path d="M${f1(-200 + ((t * 30 + i * 400) % 600) - off * 0.3)} ${630 + i * 26} q40 -12 80 0 t80 0 t80 0" fill="none" stroke="#DDF2FF" stroke-width="4" opacity=".7"/>`).join('');
  g += `<path d="M-800 700 Q960 676 2720 700 V1900 H-800 Z" fill="url(#opIce)" ${opK(5, '#8FB8D6')}/>` + [[300, 760], [820, 900], [1380, 780], [1700, 960]].map(([x, y]) => `<path d="M${x - off * 0.6} ${y} l60 22 l40 -14 l70 30" fill="none" stroke="#9CC4E0" stroke-width="4"/>`).join('');
  return g; }
// 거대한 흰 그림자(흰 수염 역): 오른쪽 뒤. roar = 포효 시각(동심원)
// 무대 카드(게임의 스테이지 시작 카드)
function opStageCard(t, k, title, sub) { if (k <= 0.01) return ''; const w = Math.max(620, gfTextW(title, 84) + 140);
  return `<g transform="translate(960 300) rotate(-2) scale(${f1(k * 1000) / 1000})"><rect x="${-w / 2}" y="-92" width="${w}" height="184" rx="24" fill="#1D2A4E" ${opK(8)}/><rect x="${-w / 2 + 14}" y="-78" width="${w - 28}" height="156" rx="14" fill="none" stroke="${OP_GOLD}" stroke-width="5"/>` +
    opT(0, -30, sub, 32, OP_GOLD, { w: 800, ls: 8 }) + opT(0, 52, title, 84, '#FFFFFF', { serif: 1, w: 900 }) + `</g>`; }

/* ---------- h1~h3: 정상결전 · 하늘의 마그마 · 웃는 남자 ---------- */
EM.opwar = (t, lt, a) => { const s0 = emS0('opwar'), L1 = emL1('h1'), L2 = emL1('h2'), L3 = emL1('h3');
  const tTitle = (TL.lines.some(l => l.id === 'h0') ? emL1('h0').t0 + 0.15 : opA('h1', ['정상', '결전'], 0.1)), tMag = opA('h2', ['마그마'], 0.25), tWB = opA('h2', ['흰'], 0.55), tRoar = opA('h2', ['포효', '포요'], 0.75), tHell = opA('h2', ['지옥'], 0.86);
  const tMid = opA('h3', ['한복판'], 0.2), tFun = opA('h3', ['즐거워'], 0.5), tMad = opA('h3', ['미친'], 0.75);
  const push = emE(t, tMid - 0.3, L3.t1 + 0.3);
  let g = opWarBg(t, { off: (t - s0) * 6 });
  g += opMagma(t, emE(t, tMag - 0.6, tMag), 7, tMag - 0.6);
  g += opBigShade(1640, 880, 1.15, t, tRoar);
  // 군중: 왼쪽 파란 띠, 오른쪽 붉은 띠가 가운데로 몰려 맞붙는다
  for (let i = 0; i < 16; i++) { const side = i % 2, row = Math.floor(i / 2) % 4, col = Math.floor(i / 8), gx = side ? 1180 + col * 90 + row * 40 : 560 + col * 90 + row * 40, x = gx + (side ? -1 : 1) * 40 * Math.sin(t * 1.3 + i), y = 760 + row * 34;
    g += opMini(x, y, 0.95 + row * 0.06, side ? OP_RED : OP_BLUE, t, i * 1.7); }
  if (t > tHell) g += gfStarBurst(t, tHell, 960, 700, { n: 8, d: 0.5 });
  // 한복판의 바위 + 걸터앉아 웃는 그림자
  g += `<g data-qa="set"><path d="M800 880 Q808 780 880 760 Q960 742 1040 762 Q1112 784 1120 880 Z" fill="#B8C3D2" ${opK(7, '#5D6B80')}/><path d="M850 800 Q900 780 950 790" stroke="#E6EEF6" stroke-width="8" fill="none" stroke-linecap="round"/></g>`;
  g += opPup(960, 762, 0.62, t, { sit: 1, laugh: t > tFun - 0.2 ? 1 : 0.3, hR: [110, -250], hL: [-120, -240], grin: 1 });
  if (t > tFun) g += gfEmote(t, tFun, 1070, 480, 'note', { hold: 2.0 });
  if (t > tMad) g += gfEmote(t, tMad, 850, 480, 'bang', { hold: 1.4 });
  let ui = opStageCard(t, gfIn(t, tTitle - 0.05) * gfOut(t, L2.t0 + 0.9, 0.25), '정상결전 · 마린포드', 'STAGE');
  if (t < tMid - 0.2) { ui += gfChipAt(t, tWB, 1640, 230, '세계 최강의 사나이 · 흰 수염', { size: 32, bg: '#FFFFFF' });
    if (t > tMag) ui += gfChipAt(t, tMag + 0.2, 1240, 210, '하늘에서 마그마', { size: 30, bg: '#FFD7A8' });
    if (t > tHell) ui += gfChipAt(t, tHell, 620, 520, '지옥 같은 전장', { size: 30, bg: '#FFE2D6' }); }
  if (t > tMid) ui += gfChipAt(t, tMid + 0.1, 960, 150, '혼자만 신난 남자', { size: 34, bg: '#E7DAFF' });
  const cam = [lerp(960, 960, push), lerp(540, 640, push), lerp(1.0, 1.55, push)];
  return { g, over: ui + opRuleNow(t, { k: gfIn(t, s0 + 0.6) }), cam }; };

/* ---------- h4~h5: 현상 수배지 · 장비 칸 · 훗훗훗 · 거인 · 이름 ---------- */
function opPoster(t, x, y, s, o = {}) { const tear = o.tear || 0, wob = Math.sin(t * 2) * 1.5;
  const body = `<path d="M-260 -360 L-200 -366 L-120 -358 L-30 -366 L60 -358 L160 -366 L260 -360 L266 -200 L258 0 L266 200 L260 360 L120 366 L0 358 L-140 366 L-260 360 L-266 180 L-258 0 L-266 -200 Z" fill="url(#opPaperG)" ${opK(7, '#6A4520')}/>` +
    opT(0, -250, 'WANTED', 104, '#5A2A10', { serif: 1, w: 900, ls: 6 }) + `<rect x="-190" y="-200" width="380" height="330" rx="8" fill="#FFF8E8" ${opK(6, '#6A4520')}/>` +
    `<g transform="translate(0 120) scale(.62)"><path d="M-66 -332 Q-122 -220 -112 -104 L112 -104 Q122 -220 66 -332 Q0 -352 -66 -332 Z M-28 -104 V0 H28 V-104 Z" fill="#2A1F35"/><circle cx="0" cy="-432" r="96" fill="#2A1F35"/></g>` + opT(0, -10, '?', 150, '#FFFFFF', { w: 900 }) +
    opT(0, 212, '현상금', 34, '#7A4A20', { w: 800, ls: 6 }) + opT(0, 284, '₩ ???,???,???', 58, '#3A1A08', { w: 900 }) + `<path d="M-200 316 H200" stroke="#B08A50" stroke-width="4"/>`;
  if (tear <= 0.001) return `<g transform="translate(${f1(x)} ${f1(y + wob)}) scale(${s})">${body}</g>`;
  const dx = 420 * tear, r = 14 * tear, dy = 120 * tear * tear;
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})" opacity="${f1(1 - clamp((tear - 0.7) / 0.3, 0, 1))}"><g transform="translate(${f1(-dx)} ${f1(dy)}) rotate(${f1(-r)})"><g clip-path="url(#opTearL)">${body}</g></g><g transform="translate(${f1(dx)} ${f1(dy)}) rotate(${f1(r)})"><g clip-path="url(#opTearR)">${body}</g></g></g>`; }
function opGiantLegs(x, s, t, cut, tCut) { const drop = 150 * cut, tilt = -7 * cut;
  let g = `<g transform="translate(${f1(x)} ${f1(880 + drop * 0.3)}) scale(${s}) rotate(${f1(tilt)})">` +
    `<path d="M-200 -1400 L-190 -220 Q-196 -40 -150 0 H-40 Q-30 -120 -40 -420 L-10 -1400 Z" fill="#9A8574" ${opK(8)}/><path d="M30 -1400 L40 -420 Q30 -120 40 0 H150 Q196 -40 190 -220 L200 -1400 Z" fill="#8C7766" ${opK(8)}/>` +
    `<path d="M-180 -40 H-40 M40 -40 H180" stroke="#5A4A3E" stroke-width="10"/><path d="M-210 -70 H-30 Q10 -70 20 0 H-230 Q-236 -50 -210 -70 Z M30 -70 H210 Q236 -50 230 0 H20 Q10 -40 30 -70 Z" fill="#4A3A2E" ${opK(8)}/><path d="M-196 -560 Q-150 -600 -40 -560 M40 -560 Q150 -600 196 -560" fill="none" stroke="#6E5C4E" stroke-width="10" stroke-linecap="round"/>`;
  if (t > tCut - 0.05 && t < tCut + 0.4) { const u = clamp((t - tCut + 0.05) / 0.2, 0, 1); g += `<path d="M-260 -380 L${f1(-260 + 520 * u)} -420" stroke="#F4FAFF" stroke-width="10" stroke-linecap="round"/><path d="M-260 -380 L${f1(-260 + 520 * u)} -420" stroke="#9FC4E8" stroke-width="3"/>`; }
  return g + `</g>` + (cut > 0.05 && cut < 0.95 ? `<circle cx="${x}" cy="860" r="${f1(60 + 160 * cut)}" fill="url(#opSmoke)" opacity="${f1(1 - cut)}"/>` : ''); }
EM.opwanted = (t, lt, a) => { const s0 = emS0('opwanted'), L4 = emL1('h4'), L5 = emL1('h5');
  const tCoat = opA('h4', ['코트', '깃털', '기털'], 0.45), tGlass = opA('h4', ['선글라스'], 0.85), tHut = opA('h5', ['훗훗', '훈훈', '후후'], 0.25), tGiant = opA('h5', ['거인'], 0.5), tCut = opA('h5', ['잘라'], 0.62) + 0.15, tName = opA('h5', ['돈키', '동키'], 0.8);
  const tear = emE(t, tName - 0.15, tName + 0.55), cut = emE(t, tCut + 0.2, tCut + 0.9), legX = lerp(-300, 330, emE(t, tGiant - 0.5, tGiant + 0.1));
  let g = `<rect x="-800" y="-800" width="3520" height="2680" fill="url(#opSky)"/>` + gfClouds(t, 120, 3, 11, 10, 1);
  // 나무 게시판 벽
  g += `<g data-qa="set"><rect x="-600" y="160" width="3120" height="720" fill="#E9C496" ${opK(6, '#8A5A30')}/>` + [0, 1, 2, 3, 4, 5].map(i => `<path d="M-600 ${f1(160 + i * 120)} H2520" stroke="#C99A66" stroke-width="5"/>`).join('') + `<rect x="-600" y="880" width="3120" height="900" fill="#D8EEFB"/><path d="M-600 880 H2520" ${opK(6, '#8FB8D6')}/></g>`;
  if (t > tGiant - 0.6) g += opGiantLegs(legX, 0.6, t, cut, tCut);
  // 수배지 뒤에서 기다리던 그림자가 찢어진 틈으로 나온다
  if (tear > 0.02) g += opPup(960, 880, 0.95, t, { laugh: 0.6, hR: [130, -300], hL: [-120, -210] }) + gfStarBurst(t, tName + 0.1, 960, 450, { n: 10, d: 0.5 });
  g += opPoster(t, 960, 500, 0.92, { tear });
  // 훗훗훗: 수배지 둘레로 톡톡
  if (t > tHut - 0.05 && t < tGiant + 0.8) [[640, 250], [1290, 330], [700, 640], [1250, 690], [960, 170]].forEach(([x, y], i) => { const t0 = tHut + i * 0.12, k = gfIn(t, t0) * gfOut(t, tGiant + 0.5, 0.2); if (k > 0.01) g += `<g transform="translate(${x} ${f1(y + Math.sin(t * 5 + i) * 6)}) rotate(${(i % 2 ? 8 : -8)}) scale(${f1(k * 1000) / 1000})">${opT(0, 20, '훗', 72, OP_VIO, { w: 900 })}</g>`; });
  // 오른쪽: 캐릭터 정보 창 — 장비는 글자로만(그림 없음)
  let ui = '';
  const wk = gfIn(t, tCoat - 0.35) * gfOut(t, tHut + 0.2, 0.2);
  if (wk > 0.01) { let inner = opT(-220, -70, '장비', 30, '#8A5A20', { a: 'start', w: 800, ls: 4 });
    if (t > tCoat) inner += `<g transform="translate(0 -6) scale(${f1(gfIn(t, tCoat) * 1000) / 1000})">${gfChip('핑크색 플라밍고 깃털 코트', { size: 32, bg: '#FFC7E0' })}</g>`;
    if (t > tGlass) inner += `<g transform="translate(0 72) scale(${f1(gfIn(t, tGlass) * 1000) / 1000})">${gfChip('뾰족한 빨간 선글라스', { size: 32, bg: '#FFB4B4' })}</g>`;
    ui += hgWin(1560, 520, 520, 300, wk, '캐릭터 정보', inner); }
  if (t > tName) ui += gfChipAt(t, tName + 0.25, 960, 150, '돈키호테 도플라밍고', { size: 40, bg: OP_GOLD });
  if (t > tCut + 0.3) ui += gfChipAt(t, tCut + 0.3, 330, 330, '거인', { size: 30, bg: '#FFFFFF' });
  const k = emE(t, s0, L5.t1);
  return { g, over: ui + opRuleNow(t), cam: [lerp(960, 960, k), lerp(540, 520, k), lerp(1.0, 1.05, k)] }; };

/* ---------- h6 · q1~q4 · q4x: 30초 연설 ---------- */
function opWatch(t, k, n) { if (k <= 0.01) return ''; const a = (n / 30) * 360, r = 70, rad = (a - 90) * Math.PI / 180;
  return `<g transform="translate(1760 190) scale(${f1(k * 1000) / 1000})"><circle r="${r + 16}" fill="#FFFFFF" ${opK(7)}/><rect x="-14" y="${-r - 44}" width="28" height="24" rx="6" fill="${OP_RED}" ${opK(5)}/>` +
    (n > 0.01 ? `<path d="M0 0 V${-r} A${r} ${r} 0 ${a > 180 ? 1 : 0} 1 ${f1(Math.cos(rad) * r)} ${f1(Math.sin(rad) * r)} Z" fill="#FFD7A8"/>` : '') + opT(0, 20, `${Math.ceil(n)}`, 56, OP_INK, { w: 900 }) + opT(0, r + 58, '초', 30, OP_INK, { w: 800 }) + `</g>`; }
function opFlag(x, y, t, text, col, flip, o = {}) { const sy = Math.cos(flip * Math.PI), w = 280, h = 150, wv = i => Math.sin(t * 4 + i) * 10;
  return `<g transform="translate(${x} ${y})"><path d="M0 0 V-420" stroke="#6A4A2A" stroke-width="14" stroke-linecap="round"/><g transform="translate(0 ${-420 + h / 2}) scale(1 ${f1(sy * 1000) / 1000})"><path d="M0 ${-h / 2} Q${w * 0.5} ${f1(-h / 2 + wv(0))} ${w} ${f1(-h / 2 + wv(1))} V${f1(h / 2 + wv(1))} Q${w * 0.5} ${f1(h / 2 + wv(0))} 0 ${h / 2} Z" fill="${col}" ${opK(6)}/>` +
    (Math.abs(sy) > 0.25 ? `<g transform="scale(1 ${sy < 0 ? -1 : 1})">${opT(w / 2, 14, text, 42, '#FFFFFF', { w: 900 })}</g>` : '') + `</g></g>`; }
function opPanel(cx, cy, k, kind, t, o = {}) { if (k <= 0.01) return ''; const war = kind === 'war';
  let inner = war ? `<rect x="-360" y="-220" width="720" height="440" fill="url(#opRuin)"/><path d="M-360 120 L-300 20 L-240 60 L-200 -60 L-140 -20 L-120 120 Z M150 120 L190 -10 L260 30 L300 -80 L360 -40 V120 Z" fill="#B9937A" ${opK(5, '#7A5A48')}/>` + [[-80, -120], [120, -150]].map(([x, y], i) => `<circle cx="${x}" cy="${f1(y - (t * 30 + i * 40) % 80)}" r="${40 + i * 10}" fill="url(#opSmoke)"/>`).join('') + `<rect x="-360" y="120" width="720" height="100" fill="#D9B48E"/>`
    : `<rect x="-360" y="-220" width="720" height="440" fill="url(#opPeace)"/>` + gfSun(250, -130, 36, t) + `<path d="M-360 90 Q0 40 360 90 V220 H-360 Z" fill="#9BDB7E"/>` + [[-260, 120, '#FFB7C9'], [-180, 140, '#FFFFFF'], [200, 130, '#FFE08A'], [270, 150, '#FFB7C9']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="12" fill="${c}" ${opK(3)}/>`).join('') +
      `<g transform="translate(150 ${f1(-90 + Math.sin(t * 2) * 10)}) rotate(${f1(Math.sin(t * 1.6) * 8)})"><path d="M0 -50 L36 0 L0 50 L-36 0 Z" fill="#FF8A5B" ${opK(4)}/><path d="M0 50 Q-10 120 30 170" stroke="#141414" stroke-width="3" fill="none"/></g>`;
  const kid = emZ({ t, seed: war ? 21 : 22, x: war ? -60 : -80, y: 160, s: 0.42, ex: emEx(war ? 'z울먹' : 'z빵긋'), look: [war ? 0.3 : 0.5, war ? 0.2 : -0.2], vest: war ? '#9A8C7E' : '#58BFA6', vshade: 'rgba(0,0,0,0.18)', pose: war ? A2.pose({ hL: [150, 330], hR: [250, 330] }) : A2.pose({ hR: [320, 120], reach: { R: 1.4 } }) });
  return `<g transform="translate(${cx} ${cy}) scale(${f1(k * 1000) / 1000})"><rect x="-362" y="-212" width="724" height="444" rx="24" fill="#000" opacity=".22"/><g clip-path="url(#opPanel)">${inner}${kid}</g><rect x="-350" y="-210" width="700" height="420" rx="22" fill="none" ${opK(8)}/></g>`; }
function opLever(x, y, k, side, t) { if (k <= 0.01) return ''; const ang = lerp(-38, 38, side);
  return `<g transform="translate(${x} ${y}) scale(${f1(k * 1000) / 1000})"><rect x="-200" y="-30" width="400" height="140" rx="24" fill="#3A3F5E" ${opK(7)}/>` + opT(-120, 70, '선', 64, side < 0.5 ? '#FFE08A' : '#7C82A0', { w: 900 }) + opT(120, 70, '악', 64, side > 0.5 ? '#FF8A8A' : '#7C82A0', { w: 900 }) +
    `<g transform="rotate(${f1(ang)})"><path d="M0 0 V-170" stroke="#C9CED8" stroke-width="18" stroke-linecap="round"/><circle cx="0" cy="-180" r="30" fill="${OP_RED}" ${opK(6)}/></g><circle r="26" fill="#8A90A8" ${opK(6)}/></g>`; }
function opFormula(t, k, swap) { if (k <= 0.01) return ''; const card = (x, s, bg, fg) => `<g transform="translate(${f1(x)} 0)"><rect x="-120" y="-60" width="240" height="120" rx="20" fill="${bg}" ${opK(7)}/>${opT(0, 22, s, 60, fg, { w: 900 })}</g>`;
  const a = swap < 0.5 ? ['정의', '승리'] : ['승자', '정의'], fl = Math.abs(Math.cos(swap * Math.PI));
  return `<g transform="translate(1250 330) scale(${f1(k * 1000) / 1000} ${f1(k * Math.max(0.05, fl) * 1000) / 1000})">` + card(-200, a[0], swap < 0.5 ? '#FFFFFF' : OP_GOLD, OP_INK) + `<path d="M-60 0 H48 M28 -22 L60 0 L28 22" fill="none" ${opK(10)}/>` + card(200, a[1], swap < 0.5 ? '#FFFFFF' : '#FFE9A8', OP_INK) + `</g>`; }
// 화면 전체 붓글씨 카드
function opBrush(t, k, tHit) { if (k <= 0.01) return ''; const sh = gfShake(t, tHit, 16, 0.4), sc = 1 + 0.5 * (1 - clamp((t - tHit) / 0.12, 0, 1));
  const splat = [[-560, -120, 26], [-480, 150, 14], [520, -160, 18], [600, 120, 30], [380, 200, 12], [-300, -210, 10]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${OP_INK}"/>`).join('');
  return `<g opacity="${f1(k)}"><rect width="1920" height="1080" fill="#F7EEDC"/><g transform="translate(${f1(960 + sh[0])} ${f1(500 + sh[1])}) scale(${f1(sc * 1000) / 1000})">${splat}<path d="M-640 110 Q0 150 640 96" stroke="#A0181E" stroke-width="26" stroke-linecap="round" opacity=".85"/>` +
    opT(0, 40, '승자만이 정의다', 172, OP_INK, { serif: 1, w: 900 }) + `<g transform="translate(560 -150) rotate(8)"><rect x="-58" y="-58" width="116" height="116" rx="10" fill="#C21E2A"/>${opT(0, 26, '승', 74, '#F7EEDC', { serif: 1, w: 900 })}</g></g></g>`; }
EM.opspeech = (t, lt, a) => { const s0 = emS0('opspeech'), L6 = emL1('h6'), Q1 = emL1('q1'), Q2 = emL1('q2'), Q3 = emL1('q3'), Q4 = emL1('q4'), QX = emL1('q4x');
  const t30 = opA('h6', ['30', '삼십'], 0.7), tBoom = opA('h6', ['터뜨'], 0.9);
  const tFlip = opA('q1', ['뒤집혀', '뒤집'], 0.7), tPeace = opA('q2', ['평화'], 0.05), tWar = opA('q2', ['전쟁'], 0.45), tVal = opA('q2', ['가치관', '가치'], 0.75);
  const tTop = opA('q3', ['정점'], 0.05), tRev = opA('q3', ['뒤집는'], 0.4), tNeu = opA('q3', ['중립'], 0.85), tWin = opA('q4', ['승리한', '승리'], 0.25), tSure = opA('q4', ['당연'], 0.55), tOnly = opA('q4', ['승자만', '승자'], 0.78);
  const tHit = QX.t0 + 0.8, frz = t > QX.t0 - 0.1 && t < tHit;
  const speak = t >= Q1.t0 - 0.1 && t <= Q4.t1, n = t < Q1.t0 ? 30 : 30 * (1 - clamp((t - Q1.t0) / (Q4.t1 - Q1.t0), 0, 1));
  let g = opWarBg(t, { off: (t - s0) * 4 });
  for (let i = 0; i < 12; i++) { const side = i % 2, row = Math.floor(i / 2) % 3, x = side ? 1250 + (i % 4) * 70 : 330 + (i % 4) * 70, y = 800 + row * 30; g += opMini(x, y, 1, side ? OP_RED : OP_BLUE, t, i * 2.3, { fight: t > tBoom - 0.3 ? 0.08 : 1 }); }
  if (t < Q1.t0 + 0.5) g += `<path d="M600 -200 L860 -200 L840 640 L620 640 Z" fill="#FFF6C8" opacity="${f1(0.45 * gfIn(t, s0 + 0.2) * gfOut(t, Q1.t0 + 0.2, 0.3))}"/>`;      // 빛줄기(그림자 뒤)
  // 성벽 위의 그림자(정점)
  g += `<g data-qa="set"><path d="M520 880 V640 H560 V610 H620 V640 H700 V610 H760 V640 H840 V610 H900 V640 H940 V880 Z" fill="#B9C4D3" ${opK(7, '#5D6B80')}/>` + [600, 700, 800].map(x => `<rect x="${x}" y="720" width="34" height="56" rx="12" fill="#8E9AAE"/>`).join('') + `</g>`;
  const lau = t > tSure - 0.1 && t < tOnly ? 1 : speak ? 0.35 : 0.1, raise = t > tRev - 0.4 && t < tNeu;
  const talk = speak ? clamp(env(t) * 2.2, 0, 1) : 0;
  g += opPup(730, 640, 0.78, t, { laugh: lau * (1 - talk * 0.6), talk, hR: raise ? [140, -420] : [130, -300], hL: speak ? [-150, -330] : [-110, -200], grin: 1, str: raise ? 340 : 230 });
  // 연설이 시작되면 병사들이 싸움을 멈추고 성벽을 올려다본다(! 표시)
  if (t > tBoom - 0.2 && t < Q2.t0) [[400, 700], [1320, 700], [1460, 730]].forEach(([x, y], i) => { g += gfEmote(t, tBoom - 0.2 + i * 0.15, x, y, 'bang', { hold: 1.6 }); });
  // q1: 깃발 둘(오른쪽)이 뒤집힌다
  const fk = gfIn(t, Q1.t0 + 0.2) * gfOut(t, Q2.t0 - 0.05, 0.2), flip = emE(t, tFlip - 0.1, tFlip + 0.45) + emE(t, tFlip + 0.6, tFlip + 1.05);
  if (fk > 0.01) { const sw = (flip % 2) > 0.5 && flip < 1.5; g += `<g transform="translate(0 ${f1(300 * (1 - fk))})">` + opFlag(1180, 880, t, sw ? '해적 = 정의' : '해적 = 악', OP_RED, flip) + opFlag(1560, 880, t, sw ? '해군 = 악' : '해군 = 정의', OP_BLUE, flip) + `</g>`; }
  // q3: 레버(선 ⇄ 악)를 줄로 당긴다 · 중립 고리
  const lk = gfIn(t, tTop - 0.1) * gfOut(t, Q4.t0 - 0.05, 0.2), side = emE(t, tRev - 0.05, tRev + 0.3);
  if (lk > 0.01) { g += opLever(1380, 620, lk, side, t); if (raise) g += `<path d="M870 ${f1(640 - 0.78 * 420 - 18)} Q1100 300 ${f1(1380 + Math.sin(lerp(-38, 38, side) * Math.PI / 180) * 180)} ${f1(620 - Math.cos(lerp(-38, 38, side) * Math.PI / 180) * 180)}" fill="none" stroke="#E8F0FA" stroke-width="4"/>`; }
  const nk = emE(t, tNeu - 0.2, tNeu + 0.5) * gfOut(t, Q4.t0 + 0.4, 0.3);
  if (nk > 0.01) g += `<ellipse cx="960" cy="840" rx="${f1(880 * nk)}" ry="${f1(110 * nk)}" fill="none" stroke="${OP_GOLD}" stroke-width="10" stroke-dasharray="34 18"/>`;
  let ui = '';
  ui += opWatch(t, gfIn(t, t30 - 0.1) * gfOut(t, QX.t0, 0.2), n);
  if (t > tBoom && t < Q1.t0 + 0.6) ui += gfChipAt(t, tBoom, 1260, 250, '연설 시작', { size: 34, bg: '#FFE08A' });
  if (fk > 0.3 && t > tFlip + 0.5) ui += gfChipAt(t, tFlip + 0.5, 1370, 290, '뒤집힘 × ∞', { size: 34, bg: '#FFFFFF' });
  // q2: 두 아이(화면 속 판 둘)
  const pk = gfIn(t, tPeace - 0.1) * gfOut(t, Q3.t0 + 0.1, 0.25), pk2 = gfIn(t, tWar - 0.1) * gfOut(t, Q3.t0 + 0.1, 0.25);
  ui += opPanel(560, 430, pk, 'war', t) + opPanel(1360, 430, pk2, 'peace', t);
  if (pk > 0.5) ui += gfChipAt(t, tPeace + 0.15, 560, 700, '평화를 모르는 아이', { size: 32, bg: '#FFE2D6' });
  if (pk2 > 0.5) ui += gfChipAt(t, tWar + 0.15, 1360, 700, '전쟁을 모르는 아이', { size: 32, bg: '#DFF4FF' });
  if (t > tVal && pk2 > 0.3) ui += `<g transform="translate(960 430) scale(${f1(gfIn(t, tVal) * pk2 * 1000) / 1000})"><circle r="62" fill="#FFFFFF" ${opK(7)}/>${opT(0, 30, '≠', 92, OP_RED, { w: 900 })}</g>` + gfChipAt(t, tVal + 0.2, 560, 184, '선 = 살아남는 것', { size: 30, bg: '#FFFFFF' }) + gfChipAt(t, tVal + 0.35, 1360, 184, '선 = 규칙을 지키는 것', { size: 30, bg: '#FFFFFF' });
  if (lk > 0.5 && t > tTop + 0.1) ui += gfChipAt(t, tTop + 0.1, 980, 160, '정점에 선 자', { size: 34, bg: OP_GOLD });
  if (nk > 0.6) ui += `<g transform="translate(1500 780) rotate(-8)">${gfStamp(t, tNeu + 0.1, '중립 지대', { size: 54, col: '#C98A12' })}</g>`;
  // q4: 공식 카드 '정의 → 승리'가 '승자 → 정의'로 뒤집힌다
  const fq = gfIn(t, tWin - 0.15) * gfOut(t, tOnly + 0.45, 0.15), swp = emE(t, tOnly - 0.2, tOnly + 0.15);
  ui += opFormula(t, fq, swp);
  if (t > tSure && t < tOnly + 0.2) ui += gfEmote(t, tSure, 870, 160, 'note', { hold: 1.0 });
  // q4x: 0.8초 정적(멈춘 화면이 바래짐) → 실 튕김 + 둥, 붓글씨
  const fade = frz ? clamp((t - QX.t0 + 0.1) / 0.35, 0, 1) : 0;
  if (fade > 0.01) ui += `<rect width="1920" height="1080" fill="#FFFFFF" opacity="${f1(0.45 * fade)}"/>`;
  if (t > tHit - 0.08 && t < tHit + 0.25) { const u = clamp((t - tHit + 0.08) / 0.12, 0, 1); ui += `<path d="M-40 980 L${f1(-40 + 2000 * u)} ${f1(980 - 900 * u)}" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round"/><path d="M-40 980 L${f1(-40 + 2000 * u)} ${f1(980 - 900 * u)}" stroke="#9FC4E8" stroke-width="4"/>`; }
  ui += opBrush(t, t > tHit ? 1 : 0, tHit);
  const rule = opRuleNow(t, { glitch: Math.min(1, (t > tFlip - 0.1 && t < tFlip + 1.4 ? 1 : 0) + (t > tRev - 0.1 && t < tRev + 0.8 ? 1 : 0)), tb: t < tHit ? tFlip : tHit, flash: t > tHit ? 1 - clamp((t - tHit) / 0.4, 0, 1) : 0, upd: t > tHit + 0.1 ? gfIn(t, tHit + 0.1) : 0 });
  const k = emE(t, s0, L6.t1), shk = gfShake(t, tFlip, 8, 0.3);
  const up = emE(t, tTop - 0.25, tTop + 0.35) * (1 - emE(t, tNeu - 0.45, tNeu - 0.05)), cu = emE(t, tOnly + 0.3, tOnly + 0.7);
  let cam = t < Q1.t0 ? [lerp(960, 900, k), lerp(540, 520, k), lerp(1.0, 1.12, k)] : [960 + shk[0], 540 + shk[1], lerp(1.0, 1.04, emE(t, Q1.t0, Q4.t1))];
  if (up > 0.001) cam = [lerp(cam[0], 1060, up), lerp(cam[1], 440, up), lerp(cam[2], 1.25, up)];
  if (cu > 0.001) cam = [lerp(cam[0], 730, cu), lerp(cam[1], 300, cu), lerp(cam[2], 2.7, cu)];
  return { g: frz && t > QX.t0 ? `<g filter="url(#opGray)">${g}</g>` : g, over: ui + rule, cam }; };

/* ---------- h7~h9: 팬의 방 · 15년 · 반박 0명 ---------- */
function opRoom(t) { let g = `<rect x="-800" y="-800" width="3520" height="2680" fill="url(#opWall)"/>`;
  g += `<g data-qa="set"><rect x="1240" y="150" width="440" height="330" rx="16" fill="#BFE6FF" ${opK(8)}/><ellipse cx="${f1(1330 + (t * 8) % 60)}" cy="250" rx="70" ry="26" fill="#FFFFFF"/><ellipse cx="${f1(1560 + (t * 6) % 40)}" cy="400" rx="60" ry="22" fill="#FFFFFF"/><path d="M1460 150 V480 M1240 315 H1680" ${opK(7)}/><rect x="1220" y="470" width="480" height="26" rx="8" fill="#E8C49A" ${opK(6)}/>` +
    `<rect x="300" y="230" width="300" height="200" rx="10" fill="#FFFFFF" ${opK(6)}/><path d="M330 400 L400 330 L450 370 L520 290 L570 400 Z" fill="#9BDB7E" ${opK(4)}/><circle cx="530" cy="280" r="20" fill="#FFD84A" ${opK(4)}/></g>`;
  g += `<rect x="-800" y="880" width="3520" height="900" fill="#E3B98A"/><path d="M-800 880 H2720" ${opK(6)}/>` + [0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${-200 + i * 380} 880 V1080" stroke="#C99A66" stroke-width="4"/>`).join('');
  g += `<g data-qa="set"><rect x="520" y="640" width="640" height="160" rx="40" fill="#F08A5D" ${opK(8)}/><rect x="480" y="600" width="120" height="250" rx="40" fill="#E07A4D" ${opK(8)}/><rect x="1080" y="600" width="120" height="250" rx="40" fill="#E07A4D" ${opK(8)}/><rect x="560" y="780" width="600" height="80" rx="20" fill="#D8703F" ${opK(7)}/><rect x="540" y="860" width="30" height="24" fill="#6A4A2A"/><rect x="1130" y="860" width="30" height="24" fill="#6A4A2A"/></g>`;
  return g; }
function opShield(t, k, hits) { if (k <= 0.01) return ''; let g = `<g transform="translate(1420 430) scale(${f1(k * 1000) / 1000})"><path d="M0 -190 L160 -130 Q160 80 0 190 Q-160 80 -160 -130 Z" fill="#6B3FA0" ${opK(8)}/><path d="M0 -150 L120 -104 Q120 60 0 148 Q-120 60 -120 -104 Z" fill="none" stroke="${OP_GOLD}" stroke-width="6"/>` +
    opT(0, -16, '승자만이', 44, '#FFFFFF', { w: 900 }) + opT(0, 42, '정의다', 52, '#FFE08A', { w: 900 }) + `</g>`;
  hits.forEach((th, i) => { const u = (t - th) / 0.9; if (u < 0 || u > 1) return; const ang = [-0.5, 0.15, 0.7][i % 3], x0 = 700, y0 = 230 + i * 120, hx = 1250, hy = 420 + Math.sin(ang) * 90;
    const p = u < 0.45 ? u / 0.45 : 1, x = u < 0.45 ? lerp(x0, hx, p) : hx - (u - 0.45) * 500, y = u < 0.45 ? lerp(y0, hy, p) : hy + (u - 0.45) * 600 * (u - 0.45) * 3 - 80 * (u - 0.45), rot = u < 0.45 ? Math.atan2(hy - y0, hx - x0) * 180 / Math.PI : 200 + (u - 0.45) * 400;
    g += `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)})"><path d="M-80 0 H40" stroke="#6A4A2A" stroke-width="10" stroke-linecap="round"/><path d="M40 -16 L74 0 L40 16 Z" fill="#8C96A8" ${opK(4)}/><path d="M-80 0 L-104 -16 M-80 0 L-104 16" stroke="${OP_RED}" stroke-width="8"/></g>` + (u > 0.43 && u < 0.6 ? gfStarBurst(t, th + 0.4, hx, hy, { n: 6, d: 0.3 }) : ''); });
  return g; }
EM.opfan = (t, lt, a) => { const s0 = emS0('opfan'), L7 = emL1('h7'), L8 = emL1('h8'), L9 = emL1('h9');
  const tThr = opA('h7', ['전율'], 0.6), tYear = opA('h8', ['15', '십오'], 0.15), tTalk = opA('h8', ['회자'], 0.4), tChar = opA('h8', ['카리스마'], 0.75), tNot = opA('h8', ['아닙니다', '아닙'], 0.92);
  const tCold = opA('h9', ['냉정'], 0.05), tEnd = opA('h9', ['끝까지'], 0.3), tNone = opA('h9', ['한', '명도'], 0.8);
  // h7: ① 만화책 속 칸을 들여다보는 장면(제로의 두 손이 책을 쥐고 있다) → ② '전율'에서 제로의 얼굴로 컷(책을 내리고 소름) → ③ h8부터 방 전체, 제로는 소파 옆에 선다
  const tCut = tThr - 0.15, phA = t < tCut, phB = t >= tCut && t < L8.t0 - 0.05;
  let g = opRoom(t);
  const shiv = t > tThr && t < tThr + 1.6 ? Math.sin(t * 60) * 4 : 0, wd = emE(t, L9.t0 - 0.4, L9.t0 + 0.4);
  const zx = phB ? 960 + shiv : 430, zy = 880, zs = phB ? 0.8 : 0.72;
  g += gfActor(emZ, { t, seed: 5, x: zx, y: zy, s: zs, look: phB ? [0.05, 0.1] : [t > tCold ? 0.9 : -0.6, -0.1], ex: emEx(phB ? 'z반짝' : t > tCold ? 'z의심' : 'z기본'),
    pose: phB ? A2.pose({ hL: [150, 300], hR: [250, 300] }) : A2.pose({ hL: [170, 330], hR: [230, 330] }) }, {});
  // 손에 든 책(표지가 보임): 표지는 우리 디자인('만화' + 별)
  const bkY = zy - 230 * zs + (phB ? Math.sin(t * 40) * 2 : 0);
  if (!phA) g += `<g transform="translate(${f1(zx)} ${f1(bkY)}) rotate(${phB ? -6 : -2})"><rect x="-74" y="-54" width="148" height="104" rx="8" fill="#FF8A5B" ${opK(6)}/><path d="M-74 -54 V50" stroke="#C4552F" stroke-width="10"/>${opT(6, -4, '만화', 34, '#FFFFFF', { w: 900 })}<path d="M30 20 l8 16 l16 2 l-12 11 l3 16 l-15 -8 l-15 8 l3 -16 l-12 -11 l16 -2 Z" fill="${OP_GOLD}" transform="scale(.5) translate(30 -10)"/></g>`;
  if (phB && t > tThr) { [0, 1, 2, 3, 4].forEach(i => { const ang = -2.8 + i * 0.6, r0 = 150, hy = zy - 382 * zs; g += `<path d="M${f1(zx + Math.cos(ang) * r0)} ${f1(hy + Math.sin(ang) * r0)} l${f1(Math.cos(ang) * 46)} ${f1(Math.sin(ang) * 46)}" stroke="#FFB020" stroke-width="10" stroke-linecap="round"/>`; });
    g += [[-120, -40], [-130, 10], [118, -30], [126, 20]].map(([dx, dy], i) => `<circle cx="${f1(zx + dx)}" cy="${f1(zy - 382 * zs + dy + Math.sin(t * 30 + i) * 2)}" r="5" fill="#FFB020"/>`).join(''); }
  if (!phA && !phB && t > tNone) g += gfEmote(t, tNone, zx + 110, zy - 470, 'q', { hold: 1.6 });
  // ① 인서트: 펼친 만화책(우리 그림) — 왼쪽 쪽은 전장 칸들, 오른쪽 쪽은 큰 칸(줄 인형사 + 말풍선)
  let ins = '';
  if (phA) { const bob = Math.sin(t * 1.4) * 4, tu = emE(t, s0, tCut);
    ins += `<rect width="1920" height="1080" fill="#FFF4DE" opacity=".55"/><g transform="translate(960 ${f1(500 + bob)}) rotate(-1.5) scale(${f1((1.0 + 0.06 * tu) * 1000) / 1000})">` +
      `<path d="M-640 -330 Q-320 -360 0 -320 Q320 -360 640 -330 V330 Q320 300 0 340 Q-320 300 -640 330 Z" fill="#FFFFFF" ${opK(9)}/><path d="M0 -320 V340" stroke="#C9CED8" stroke-width="8"/>` +
      `<rect x="-600" y="-280" width="270" height="250" fill="#DDF0FB" ${opK(5)}/><rect x="-310" y="-280" width="270" height="250" fill="#FFE2D6" ${opK(5)}/><rect x="-600" y="-10" width="560" height="300" fill="#EEF3FA" ${opK(5)}/>` +
      `<g transform="translate(-465 -60) scale(.3)">${opShade(0, 0, 1, '#FAFAFA')}</g><g transform="translate(-175 -50)">${opMagma(t + 1.3, 1, 2, 0).replace(/<g opacity="1">/, '<g opacity="1" transform="scale(.25) translate(-1100 -500)">')}</g>` +
      [0, 1, 2, 3, 4, 5].map(i => opMini(-560 + i * 90, 250, 0.9, i % 2 ? OP_RED : OP_BLUE, t, i)).join('') +
      `<rect x="40" y="-280" width="560" height="570" fill="#F6F0FF" ${opK(5)}/>` + [0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${60 + i * 80} -260 L${110 + i * 80} 270" stroke="#E6DDF7" stroke-width="10"/>`).join('') +
      opPup(250, 270, 0.62, t, { laugh: 0.8, hR: [120, -300], hL: [-120, -220] }) +
      `<path d="M330 -250 Q330 -280 380 -280 H560 Q590 -280 590 -250 V-150 Q590 -120 560 -120 H430 L380 -70 L392 -120 Q330 -120 330 -150 Z" fill="#FFFFFF" ${opK(6)}/>${opT(460, -200, '승자만이', 40, OP_INK, { w: 900 })}${opT(460, -150, '정의다!!', 40, OP_RED, { w: 900 })}` +
      `<circle cx="-560" cy="300" r="34" fill="#FFFFFF" ${opK(6)}/><circle cx="560" cy="300" r="34" fill="#FFFFFF" ${opK(6)}/></g>`; }
  let ui = '';
  ui = ins + ui;
  if (phB && t > tThr) ui += gfChipAt(t, tThr + 0.1, 1340, 300, '전율', { size: 48, bg: '#FFE08A' });
  // h8: 달력 2009 → 2026, 말풍선(회자), 이유 막대
  const ck = gfIn(t, tYear - 0.2) * gfOut(t, tChar - 0.3, 0.2);      // 막대가 뜨면 달력 · 말풍선은 들어간다
  if (ck > 0.01) { const yr = Math.round(lerp(2009, 2026, emE(t, tYear, tYear + 1.0)));
    ui += `<g transform="translate(1460 330) scale(${f1(ck * 1000) / 1000})"><rect x="-150" y="-110" width="300" height="230" rx="18" fill="#FFFFFF" ${opK(7)}/><rect x="-150" y="-110" width="300" height="66" rx="18" fill="${OP_RED}" ${opK(7)}/><rect x="-146" y="-70" width="292" height="26" fill="${OP_RED}"/>${opT(0, -62, '연도', 30, '#FFFFFF', { w: 800 })}${opT(0, 60, String(yr), 92, OP_INK, { w: 900 })}</g>`;
    if (t > tYear + 1.0) ui += gfChipAt(t, tYear + 1.0, 1460, 580, '15년 넘게', { size: 34, bg: '#FFE08A' }); }
  if (t > tTalk && ck > 0.3) [['그 연설 알지?', 1080, 210], ['아직도 소름', 1150, 470], ['반박해 봐', 1080, 620]].forEach(([s, x, y], i) => { if (t > tTalk + i * 0.25) ui += `<g opacity="${f1(ck)}">${gfChipAt(t, tTalk + i * 0.25, x, y, s, { size: 28, bg: '#FFFFFF' })}</g>`; });
  const bk = gfIn(t, tChar - 0.2) * gfOut(t, L9.t0 - 0.1, 0.2);
  if (bk > 0.01) { const fill = emE(t, tChar, tChar + 0.5);
    ui += `<g transform="translate(800 300) scale(${f1(bk * 1000) / 1000})"><rect x="-430" y="-46" width="860" height="92" rx="46" fill="#FFFFFF" ${opK(7)}/><rect x="-422" y="-38" width="${f1(320 * fill)}" height="76" rx="38" fill="${OP_VIO2}"/>${opT(-262, 14, '카리스마', 36, '#FFFFFF', { w: 900 })}${opT(170, 16, '???', 44, '#8A90A8', { w: 900 })}</g>`;
    if (t > tNot) ui += `<g transform="translate(1310 396)">${gfStamp(t, tNot, '그것만이 아님', { size: 40, rot: -6 })}</g>`; }
  // h9: 반박 판 — 화살이 방패에 튕긴다, 완벽한 반박 0명
  const sk = gfIn(t, tCold - 0.1);
  ui += opShield(t, sk, [tCold + 0.5, tEnd + 0.3, tEnd + 1.1]);
  if (sk > 0.5 && t > tNone) ui += `<g transform="translate(1420 760) scale(${f1(gfIn(t, tNone) * 1000) / 1000})"><rect x="-230" y="-52" width="460" height="104" rx="22" fill="#1D2A4E" ${opK(7)}/>${opT(0, 18, '완벽한 반박: 0명', 46, '#FFE08A', { w: 900 })}</g>`;
  if (t > tEnd && sk > 0.5) ui += gfChipAt(t, tEnd, 760, 300, '작품 끝까지', { size: 30, bg: '#FFFFFF' });
  const k = emE(t, L8.t0, L9.t1);
  const cam = phA ? [960, 540, 1.0] : phB ? [960, lerp(600, 590, emE(t, tCut, L8.t0)), lerp(1.75, 1.85, emE(t, tCut, L8.t0))] : [lerp(960, 980, k), lerp(540, 520, k), lerp(1.0, 1.05, k)];
  return { g, over: ui + opRuleNow(t), cam }; };

/* ---------- h10: 2,400년 · 플라톤 ↔ 푸코 · 30초 만에 찌른다 ---------- */
const OP_PLATO = `<path d="M120 196 Q130 300 200 330 Q270 300 280 196 Q240 236 200 232 Q160 236 120 196 Z" fill="#FFFFFF" stroke="#141414" stroke-width="6" stroke-linejoin="round"/><path d="M96 140 Q100 64 200 56 Q300 64 304 140 Q280 96 200 96 Q120 96 96 140 Z" fill="#FFFFFF" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>`;
const OP_SPECS = `<g fill="none" stroke="#141414" stroke-width="7"><circle cx="158" cy="176" r="30"/><circle cx="242" cy="176" r="30"/><path d="M188 176 H212 M128 170 L98 160 M272 170 L302 160"/></g>`;
function opPhilCard(x, y, k, t, who) { if (k <= 0.01) return ''; const pl = who === 'plato';
  const fig = char({ t, seed: pl ? 31 : 32, x: 0, y: 120, s: 0.56, ex: emEx('z기본'), look: [pl ? 0.3 : -0.3, 0], headFx: pl ? OP_PLATO : OP_SPECS, vest: pl ? '#F4F0E4' : '#2A2A2E', suit: !pl, goggles: 'none', patch: false });
  const nm = pl ? ['고대 그리스', '플라톤', '기원전 4세기'] : ['프랑스 철학자', '미셸 푸코', '1926 ~ 1984'];
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * 1000) / 1000}) rotate(${pl ? -3 : 3})"><rect x="-160" y="-230" width="320" height="460" rx="22" fill="#FFFFFF" ${opK(7)}/><rect x="-160" y="-230" width="320" height="66" rx="22" fill="${pl ? '#3E6FB0' : '#2A2A2A'}"/><rect x="-160" y="-186" width="320" height="22" fill="${pl ? '#3E6FB0' : '#2A2A2A'}"/>` +
    opT(0, -186, nm[0], 30, '#FFFFFF', { w: 800 }) + `<rect x="-130" y="-150" width="260" height="210" rx="12" fill="#EEF3FA" stroke="#141414" stroke-width="4"/><g clip-path="url(#opCardClip)">${fig}</g>` + opT(0, 130, nm[1], 50, OP_INK) + opT(0, 184, nm[2], 28, '#555', { w: 700 }) + `</g>`; }
function opMarbleBg(t) { let g = `<rect x="-800" y="-800" width="3520" height="2680" fill="url(#opMarble)"/>`;
  g += `<g data-qa="set">` + [120, 1800].map(x => `<g transform="translate(${x} 0)"><rect x="-60" y="140" width="120" height="740" fill="#FFFFFF" ${opK(6, '#9AA6B8')}/>${[0, 1, 2, 3].map(i => `<path d="M${-36 + i * 24} 160 V860" stroke="#D5DDE8" stroke-width="5"/>`).join('')}<rect x="-86" y="110" width="172" height="40" rx="8" fill="#FFFFFF" ${opK(6, '#9AA6B8')}/><rect x="-86" y="860" width="172" height="30" rx="6" fill="#FFFFFF" ${opK(6, '#9AA6B8')}/></g>`).join('') + `</g>`;
  g += `<rect x="-800" y="880" width="3520" height="900" fill="#E9E2D6"/><path d="M-800 880 H2720" ${opK(6, '#9AA6B8')}/>` + [0, 1, 2, 3, 4].map(i => `<path d="M${-100 + i * 480} 880 L${-300 + i * 480} 1080" stroke="#D2C8B8" stroke-width="4"/>`).join('');
  return g; }
function opTarget(x, y, k, hit, t) { if (k <= 0.01) return ''; const sh = hit > 0 && hit < 1 ? Math.sin(t * 50) * 6 * (1 - hit) : 0;
  return `<g transform="translate(${f1(x + sh)} ${y}) scale(${f1(k * 1000) / 1000})"><circle r="150" fill="#FFFFFF" ${opK(8)}/><circle r="108" fill="#FFD7D7" ${opK(5)}/><circle r="66" fill="#FFFFFF" ${opK(5)}/><circle r="28" fill="${OP_RED}" ${opK(5)}/>` + opT(0, 210, '권력과 정의의 민낯', 40, OP_INK, { w: 900 }) + `</g>`; }
EM.opthink = (t, lt, a) => { const s0 = emS0('opthink'), L = emL1('h10');
  const tVil = opA('h10', ['악당'], 0.18), tYrs = opA('h10', ['2', '이천'], 0.28), tPla = opA('h10', ['플라톤'], 0.4), tFou = opA('h10', ['푸코'], 0.55), tFace = opA('h10', ['민낯'], 0.72), t30 = opA('h10', ['30', '삼십'], 0.82), tStab = opA('h10', ['찔러'], 0.9);
  let g = opMarbleBg(t);
  // 아래 가운데: 작은 그림자가 조종 막대를 들고 있다가 실을 쏜다
  const shot = emE(t, tStab - 0.15, tStab + 0.15);
  if (t > tYrs - 0.35) g += `<g transform="translate(960 880) scale(${f1(gfIn(t, tYrs - 0.35) * 1000) / 1000}) translate(-960 -880)">${opPup(960, 880, 0.42, t, { laugh: t > tStab + 0.2 ? 0.8 : 0.2, hR: [120, -330], hL: [-110, -200], grin: 1 })}</g>`;
  const HX = 960 + 0.42 * 120, HY = 880 - 0.42 * 350;
  if (shot > 0.01) g += `<path d="M${f1(HX)} ${f1(HY)} L${f1(lerp(HX, 960, shot))} ${f1(lerp(HY, 300, shot))}" stroke="#F4FAFF" stroke-width="8" stroke-linecap="round"/><path d="M${f1(HX)} ${f1(HY)} L${f1(lerp(HX, 960, shot))} ${f1(lerp(HY, 300, shot))}" stroke="#9FC4E8" stroke-width="3"/>`;
  let ui = '';
  const ck = gfIn(t, s0 + 0.05) * gfOut(t, tYrs - 0.25, 0.25);
  if (ck > 0.01) ui += `<g transform="translate(960 420) rotate(-2) scale(${f1(ck * 1000) / 1000})"><rect x="-380" y="-250" width="760" height="500" rx="8" fill="#FFFFFF" ${opK(10)}/>` +
    [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${-360 + i * 95} -230 L${-300 + i * 95} 230" stroke="#E6ECF4" stroke-width="10"/>`).join('') + opPup(-120, 230, 0.62, t, { laugh: 0.7, hR: [120, -300], hL: [-120, -220] }) +
    `<path d="M60 -200 Q60 -250 150 -250 H300 Q350 -250 350 -200 V-110 Q350 -60 300 -60 H170 L120 -10 L130 -60 Q60 -60 60 -110 Z" fill="#FFFFFF" ${opK(7)}/>${opT(205, -138, '승자만이', 44, OP_INK, { w: 900 })}${opT(205, -86, '정의다!!', 44, OP_RED, { w: 900 })}` + opT(-260, -190, '만화', 34, '#8A90A8', { w: 800, ls: 6 }) + `</g>`;
  if (t > tYrs - 0.2) ui += gfChipAt(t, tYrs - 0.2, 1190, 760, '만화 악당', { size: 32, bg: '#E7DAFF' });
  // 시간 자: 기원전 4세기 ←── 2,400년 ──→ 20세기
  const rk = gfIn(t, tYrs - 0.2);
  if (rk > 0.01) ui += `<g transform="translate(960 620) scale(${f1(rk * 1000) / 1000} 1)" opacity="${f1(Math.min(1, rk))}"><path d="M-660 0 H660" ${opK(8)}/>${[-660, -330, 0, 330, 660].map(x => `<path d="M${x} -16 V16" ${opK(6)}/>`).join('')}${opT(-660, 58, '기원전 4세기', 30, '#3E6FB0', { w: 900 })}${opT(660, 58, '20세기', 30, '#2A2A2A', { w: 900 })}</g>` + (t > tYrs + 0.4 ? gfChipAt(t, tYrs + 0.4, 960, 578, '2,400년', { size: 34, bg: '#FFE08A' }) : '');
  ui += opPhilCard(300, 360, gfIn(t, tPla - 0.15) * 0.9, t, 'plato') + opPhilCard(1620, 360, gfIn(t, tFou - 0.15) * 0.9, t, 'foucault');
  const hit = emE(t, tStab + 0.12, tStab + 0.6);
  ui += opTarget(960, 300, gfIn(t, tFace - 0.25), hit, t);
  if (t > tStab + 0.12) ui += gfStarBurst(t, tStab + 0.12, 960, 300, { n: 12, d: 0.55 }) + `<g transform="translate(960 300) rotate(-12)">${gfStamp(t, tStab + 0.2, '명중', { size: 50 })}</g>`;
  if (t > t30) ui += gfChipAt(t, t30, 730, 760, '단 30초', { size: 34, bg: '#FFD7A8' });
  const k = emE(t, s0, L.t1);
  return { g, over: ui + opRuleNow(t), cam: [960, lerp(540, 530, k), lerp(1.0, 1.04, k)] }; };

/* ---------- h11: 제목 카드 ---------- */
EM.optitle = (t, lt, a) => { const s0 = emS0('optitle'), u = t - s0;
  let g = `<rect x="-800" y="-800" width="3520" height="2680" fill="#F7EEDC"/>` + [[-560, -300, 30], [640, -260, 20], [700, 240, 34], [-620, 260, 16]].map(([x, y, r]) => `<circle cx="${960 + x}" cy="${540 + y}" r="${r}" fill="${OP_INK}" opacity=".85"/>`).join('');
  g += `<path d="M300 610 Q960 650 1620 600" stroke="#A0181E" stroke-width="22" stroke-linecap="round" opacity=".8"/>`;
  const k1 = gfIn(t, s0 + 0.1), k2 = gfIn(t, s0 + 0.5), k3 = gfIn(t, s0 + 0.9);
  g += `<g transform="translate(960 470) scale(${f1(k1 * 1000) / 1000})">${opT(0, 40, '승자가 곧 정의다', 140, OP_INK, { serif: 1, w: 900 })}</g>`;
  g += `<g transform="translate(960 720) scale(${f1(k2 * 1000) / 1000})">${opT(0, 0, '도플라밍고의 정상결전 연설이 15년째 반박 불가인 진짜 이유', 44, '#3A2A1A', { w: 800 })}</g>`;
  g += `<g transform="translate(960 220) scale(${f1(k3 * 1000) / 1000})"><rect x="-300" y="-40" width="600" height="80" rx="40" fill="#FFFFFF" ${opK(6)}/>${opT(0, 14, '『원피스』 × 플라톤 · 미셸 푸코', 34, OP_INK, { w: 800 })}</g>`;
  return { g, over: '', cam: [960, 540, lerp(1.0, 1.03, clamp(u / 3.4, 0, 1))] }; };
