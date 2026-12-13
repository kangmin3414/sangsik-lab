/* 강철의 연금술사 편 — 훅(대본 6~17줄) + 제목 카드.
   한 편을 꿰는 표시: 금빛 저울(10 : 10). 첫머리에 세상의 절대 법칙으로 내려와 왼쪽 위 머리표가 되고, 훅 끝에서 제로의 주먹에 깨진다.
   지킬 것: 작품의 공식 화면, 작품 속 인물과 그 차림(붉은 코트 · 기계 팔 · 큰 갑옷 · 흰 인간형 실루엣), 원작 아이캐치는 그리지 않는다.
   연성진은 우리 도형(원 + 삼각형 + 작은 원)이고 손뼉 치는 동작은 없다. 손가락 하나만 든 손 없음. 물건은 손이 옮긴다. */
const hgDefs = () => `<linearGradient id="hgNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070C22"/><stop offset=".62" stop-color="#101C44"/><stop offset="1" stop-color="#1A2A5C"/></linearGradient>
<linearGradient id="hgBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DDE8FF" stop-opacity=".0"/><stop offset=".25" stop-color="#DDE8FF" stop-opacity=".16"/><stop offset="1" stop-color="#DDE8FF" stop-opacity=".05"/></linearGradient>
<linearGradient id="hgGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF0A8"/><stop offset=".45" stop-color="#F7C948"/><stop offset="1" stop-color="#C98A12"/></linearGradient>
<radialGradient id="hgGlowB"><stop offset="0" stop-color="#7FE0FF" stop-opacity=".75"/><stop offset="1" stop-color="#7FE0FF" stop-opacity="0"/></radialGradient>
<radialGradient id="hgGlowG"><stop offset="0" stop-color="#FFE27A" stop-opacity=".8"/><stop offset="1" stop-color="#FFE27A" stop-opacity="0"/></radialGradient>
<radialGradient id="hgWhiteV" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".8" stop-color="#F4F4F0"/><stop offset="1" stop-color="#E4E4DE"/></radialGradient>
<linearGradient id="hgOffice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D3D7DE"/><stop offset="1" stop-color="#B8BEC8"/></linearGradient>
<filter id="hgGray" x="-20%" y="-20%" width="140%" height="140%"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope="1.05" intercept=".02"/><feFuncG type="linear" slope="1.05" intercept=".02"/><feFuncB type="linear" slope="1.05" intercept=".02"/></feComponentTransfer></filter>
<filter id="hgPaperF" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .45  0 0 0 0 .33  0 0 0 0 .18  0 0 0 .16 0" result="c"/><feComposite in="c" in2="SourceGraphic" operator="in"/></filter>
<filter id="hgSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>`;
const HGK = (w = 6, c = '#141414') => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const hgT = (x, y, s, fs, fill, o = {}) => dzT(x, y, s, fs, fill, o);
const hgA = (id, keys, fb) => dzAt(id, keys, fb);
const hgRot = (x, y, a) => { const r = a * Math.PI / 180; return [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)]; };
// 감쇠 흔들림: t0 뒤로 amp에서 출렁이다 멈춘다
const hgWob = (t, t0, amp = 10, f = 2.2, lam = 3.2) => t < t0 ? 0 : amp * Math.exp(-(t - t0) * lam) * Math.sin((t - t0) * f * 6.283);

/* ---------- 자막: 아래 띠. 법칙의 목소리(L)는 금빛 테 ---------- */
function hgSubtitle(t) { const L = TL.lines || []; let l = null; for (const x of L) if (x.sub && t >= x.t0 - 0.1 && t <= x.t1 + 0.35) l = x;
  if (!l) return ''; const cues = roCues(l); let c = cues[0]; for (const q of cues) if (t >= q.t0 - 0.08) c = q;
  const fin = clamp((t - (l.t0 - 0.1)) / 0.25, 0, 1) * clamp((l.t1 + 0.35 - t) / 0.3, 0, 1), law = l.v === 'L', col = law ? '#FFE6A0' : (l.v === 'Z' ? '#FFD9B8' : '#fff'), pw = Math.min(1760, gfTextW(c.text, 44) + 70);
  return `<g data-qa="sub" opacity="${f1(fin)}"><rect x="${f1(960 - pw / 2)}" y="948" width="${f1(pw)}" height="74" rx="16" fill="${law ? '#1A1406' : '#0A0D18'}" opacity=".8"${law ? ' stroke="#F2C14E" stroke-width="3"' : ''}/><text x="960" y="1000" text-anchor="middle" font-family="${emSerif}" font-weight="700" font-size="44" fill="${col}" letter-spacing="1">${esc(c.text)}</text></g>`; }

/* ---------- 인물 ---------- */
const hgZ = o => o.gray ? `<g filter="url(#hgGray)">${emZ(o)}</g>` : emZ(o);
// 동생: 제로보다 작고, 청록 티 + 털모자(우리 그림)
const HG_BEANIE = `<path d="M90 138 Q92 46 200 42 Q308 46 310 138 Q200 112 90 138 Z" fill="#2B8FA0" stroke="#141414" stroke-width="7" stroke-linejoin="round"/>` +
  [128, 164, 200, 236, 272].map(x => `<path d="M${x} ${x === 200 ? 52 : 62} Q${x + (x - 200) * 0.08} 96 ${x + (x - 200) * 0.12} ${124 - Math.abs(x - 200) * 0.06}" fill="none" stroke="#1B6C7A" stroke-width="5" stroke-linecap="round"/>`).join('') +
  `<path d="M86 140 Q200 108 314 140 L316 160 Q200 128 84 160 Z" fill="#8EDDE5" stroke="#141414" stroke-width="6" stroke-linejoin="round"/><circle cx="200" cy="36" r="24" fill="#8EDDE5" stroke="#141414" stroke-width="6"/>`;
const hgBro = o => hgZ(Object.assign({ vest: '#36B5C2', vshade: 'rgba(0,70,80,0.22)', headFx: HG_BEANIE }, o));
// 데리다(흰 곱슬머리 스틱맨, 고인). 정장
const HG_DHAIR = (() => { let d = 'M74 176'; const pts = 15; for (let i = 0; i <= pts; i++) { const an = Math.PI + i / pts * Math.PI, r = 138 + (i % 2 ? 22 : 0); d += ` Q${f1(200 + Math.cos(an - 0.1) * (r + 26))} ${f1(160 + Math.sin(an - 0.1) * (r + 26))} ${f1(200 + Math.cos(an) * r)} ${f1(160 + Math.sin(an) * r)}`; }
  return `<path d="${d} Q330 170 318 180 Q300 120 254 112 Q200 128 146 112 Q100 120 82 180 Z" fill="#F4F4F2" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>`; })();

/* ---------- 금빛 저울 ----------
   (x, y) = 받침 바닥 가운데. o.tilt(도, + = 오른쪽이 내려감), o.L / o.R = 접시 위에 얹을 그림(접시 가운데 원점), o.nums = [왼, 오] 숫자,
   o.frost 0~1(서리 · 고드름), o.trap 0~1(접시에 이빨), o.snap 0~1(위턱이 닫힘), o.gray(흑백) */
function hgScale(x, y, s, o = {}) { const tilt = o.tilt || 0, K = HGK(6), fill = o.gray ? '#BDBDBD' : 'url(#hgGold)', BY = -330, BL = 220, CH = 150;
  const eL = hgRot(-BL, 0, tilt), eR = hgRot(BL, 0, tilt), pL = [eL[0], BY + eL[1] + CH], pR = [eR[0], BY + eR[1] + CH];
  let g = `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"${o.op != null ? ` opacity="${f1(o.op)}"` : ''}>`;
  if (o.glow) g += `<circle cx="0" cy="${BY + 60}" r="330" fill="url(#hgGlowG)" opacity="${f1(o.glow)}"/>`;
  g += `<path d="M-130 0 L-74 -46 H74 L130 0 Z" fill="${fill}" ${K}/><rect x="-16" y="${BY + 10}" width="32" height="${-BY - 54}" rx="10" fill="${fill}" ${K}/>`;
  // 사슬 + 접시
  const pan = (p, e, inner, side) => { let h = `<path d="M${f1(e[0])} ${f1(BY + e[1])} L${f1(p[0] - 70)} ${f1(p[1] - 6)} M${f1(e[0])} ${f1(BY + e[1])} L${f1(p[0] + 70)} ${f1(p[1] - 6)}" stroke="#141414" stroke-width="4" fill="none"/>`;
    h += `<g transform="translate(${f1(p[0])} ${f1(p[1])})">${inner || ''}<path d="M-100 -4 Q0 64 100 -4 Z" fill="${fill}" ${K}/>`;
    if (o.trap > 0.01) { let te = ''; for (let i = 0; i < 7; i++) { const tx = -84 + i * 28; te += `M${tx - 11} -2 L${tx} ${f1(-2 - 30 * o.trap)} L${tx + 11} -2 `; }
      h += `<path d="${te}" fill="#EDEDED" stroke="#141414" stroke-width="4" stroke-linejoin="round"/>`;
      const sn = o.snap || 0, an = lerp(118, 6, easeIn(sn)) * (side < 0 ? 1 : -1); let jt = ''; for (let i = 0; i < 7; i++) { const tx = -84 + i * 28; jt += `M${tx - 11} 0 L${tx} ${f1(30 * o.trap)} L${tx + 11} 0 `; }
      h += `<g transform="translate(${side < 0 ? 100 : -100} -4) rotate(${f1(an)}) translate(${side < 0 ? -100 : 100} 0)" opacity="${f1(clamp(o.trap * 2, 0, 1))}"><path d="M-100 0 Q0 -64 100 0 Z" fill="${fill}" ${K}/><path d="${jt}" fill="#EDEDED" stroke="#141414" stroke-width="4" stroke-linejoin="round"/></g>`; }
    return h + `</g>`; };
  g += pan(pL, eL, o.L, -1) + pan(pR, eR, o.R, 1);
  g += `<g transform="translate(0 ${BY}) rotate(${f1(tilt)})"><rect x="${-BL - 12}" y="-11" width="${2 * BL + 24}" height="22" rx="11" fill="${fill}" ${K}/>${o.eq ? `<g opacity="${f1(o.eq)}">${hgT(0, -26, '=', 54, '#FFF6C8', { st: '#141414', sw: 9 })}</g>` : ''}</g><circle cx="0" cy="${BY}" r="24" fill="${fill}" ${K}/>`;
  if (o.nums) o.nums.forEach((n, i) => { if (n == null || n === '') return; const e = i ? eR : eL; g += hgT(e[0], BY + e[1] - 44, n, 58, o.gray ? '#333' : '#FFE6A0', { st: '#141414', sw: 10 }); });
  if (o.frost > 0.01) { const fz = o.frost; g += `<g opacity="${f1(clamp(fz * 1.4, 0, 1))}"><rect x="${-BL - 12}" y="${BY - 11}" width="${2 * BL + 24}" height="22" rx="11" fill="#E6FAFF" opacity=".75" transform="rotate(${f1(tilt)} 0 ${BY})"/><path d="M-130 0 L-74 -46 H74 L130 0 Z" fill="#DDF7FF" opacity=".6"/><rect x="-16" y="${BY + 10}" width="32" height="${-BY - 54}" rx="10" fill="#DDF7FF" opacity=".6"/></g>`;
    [pL, pR].forEach((p, j) => { for (let i = 0; i < 6; i++) { const ix = p[0] - 80 + i * 32, len = (22 + 46 * stR(i + j * 7, 13)) * fz; g += `<path d="M${f1(ix - 10)} ${f1(p[1] + 26)} L${f1(ix + 10)} ${f1(p[1] + 26)} L${f1(ix)} ${f1(p[1] + 26 + len)} Z" fill="#E6FAFF" stroke="#5FCBEA" stroke-width="3" stroke-linejoin="round"/>`; } });
    for (let i = 0; i < 9; i++) { const bx = -BL + i * 55, by = BY + hgRot(bx, 0, tilt)[1], len = (16 + 34 * stR(i, 17)) * fz; g += `<path d="M${f1(bx - 8)} ${f1(by + 10)} L${f1(bx + 8)} ${f1(by + 10)} L${f1(bx)} ${f1(by + 10 + len)} Z" fill="#E6FAFF" stroke="#5FCBEA" stroke-width="3" stroke-linejoin="round"/>`; } }
  return g + `</g>`; }
// 저울의 접시 자리(화면 좌표): 물건을 접시에 얹을 때
const hgPan = (x, y, s, tilt, side) => { const e = hgRot(side * 220, 0, tilt); return [x + e[0] * s, y + (-330 + e[1] + 150) * s]; };
// 작은 저울 아이콘(머리표 · 도장용). 원점 가운데
const hgScaleIcon = (s = 1, col = '#F7C948', tilt = 0) => `<g transform="scale(${s})" ${HGK(4)}><path d="M-22 26 L-12 18 H12 L22 26 Z" fill="${col}"/><rect x="-4" y="-22" width="8" height="42" rx="3" fill="${col}"/><g transform="translate(0 -22) rotate(${tilt})"><rect x="-34" y="-4" width="68" height="8" rx="4" fill="${col}"/>` +
  `<path d="M-34 0 L-44 20 M-34 0 L-24 20 M34 0 L24 20 M34 0 L44 20" fill="none" stroke-width="2.5"/><path d="M-48 20 Q-34 32 -20 20 Z M20 20 Q34 32 48 20 Z" fill="${col}"/></g></g>`;

/* ---------- 연성진(우리 도형): 원 두 겹 + 삼각형 + 꼭짓점의 작은 원 + 눈금. draw 0~1(그려지는 정도), glow 0~1 ---------- */
function hgCircle(x, y, rx, ry, draw, glow, t, o = {}) { if (draw <= 0.001) return ''; const col = o.col || gfMix('#6F8BD8', '#9FF0FF', glow), w = 6 + 4 * glow, sp = o.spin == null ? t * 6 : o.spin;
  const dash = `pathLength="1" stroke-dasharray="${f1(draw * 1000) / 1000} 1"`, P = (a, r) => [x + Math.cos(a) * rx * r, y + Math.sin(a) * ry * r];
  let g = '';
  if (glow > 0.01) g += `<ellipse cx="${x}" cy="${y}" rx="${rx * 1.25}" ry="${ry * 1.6}" fill="url(#${o.glowId || 'hgGlowB'})" opacity="${f1(0.8 * glow)}"/>`;
  g += `<g fill="none" stroke="${col}" stroke-linecap="round" stroke-linejoin="round">`;
  g += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" stroke-width="${w}" ${dash}/><ellipse cx="${x}" cy="${y}" rx="${rx * 0.9}" ry="${ry * 0.9}" stroke-width="${w * 0.6}" ${dash}/>`;
  const a0 = sp * Math.PI / 180, tri = [0, 1, 2].map(i => P(a0 - Math.PI / 2 + i * 2 * Math.PI / 3, 0.9));
  g += `<path d="M${tri.map(p => f1(p[0]) + ' ' + f1(p[1])).join(' L')} Z" stroke-width="${w * 0.8}" ${dash}/>`;
  g += `<ellipse cx="${x}" cy="${y}" rx="${rx * 0.36}" ry="${ry * 0.36}" stroke-width="${w * 0.6}" ${dash}/>`;
  tri.forEach(p => g += `<ellipse cx="${f1(p[0])}" cy="${f1(p[1])}" rx="${f1(rx * 0.09)}" ry="${f1(ry * 0.09)}" stroke-width="${w * 0.6}" ${dash}/>`);
  for (let i = 0; i < 24; i++) { const a = a0 * 0.5 + i / 24 * 6.283, p0 = P(a, 0.92), p1 = P(a, i % 3 ? 0.97 : 1.0); if (i / 24 > draw) break; g += `<path d="M${f1(p0[0])} ${f1(p0[1])} L${f1(p1[0])} ${f1(p1[1])}" stroke-width="${w * 0.5}"/>`; }
  g += `</g>`;
  if (glow > 0.3) for (let i = 0; i < 10; i++) { const a = t * 1.3 + i * 0.63, p = P(a, 0.95), up = ((t * 90 + i * 37) % 120); g += gfTwinkle(t, p[0], p[1] - up, 10 * glow, i, o.spark || '#CFF8FF'); }
  return g; }

/* ---------- 상자 · 결과물 · 두루마리 ---------- */
const hgCrate = (x, y, s = 1, glow = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${glow > 0.01 ? `<circle r="120" fill="url(#hgGlowB)" opacity="${f1(glow)}"/>` : ''}<rect x="-62" y="-104" width="124" height="104" rx="14" fill="#8FD9F2" ${HGK(6)}/><path d="M-62 -70 H62" stroke="#141414" stroke-width="4" opacity=".4"/>` +
  `<path d="M-44 -94 L-30 -80" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>${hgT(0, -26, '10', 50, '#0F2A4A')}${hgT(0, -78, '재료', 22, '#0F2A4A', { w: 800 })}</g>`;
const hgOrb = (x, y, s = 1, t = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><circle cy="-52" r="78" fill="url(#hgGlowG)"/><path d="M0 -112 L46 -56 L0 -4 L-46 -56 Z" fill="#FFD54A" ${HGK(6)}/><path d="M0 -112 L0 -4 M-46 -56 H46" stroke="#B57D10" stroke-width="4"/>` +
  `<path d="M-22 -80 L-12 -92" stroke="#fff" stroke-width="6" stroke-linecap="round"/>${gfTwinkle(t, 38, -100, 14, 2, '#fff')}</g>`;
function hgScroll(x, y, k, t) { if (k <= 0.01) return ''; const w = 300 * k; let ln = ''; for (let i = 0; i < 4; i++) ln += `<path d="M${f1(-w / 2 + 34)} ${-40 + i * 26} Q0 ${-46 + i * 26 + 5 * Math.sin(t * 3 + i)} ${f1(w / 2 - 34 - (i === 3 ? 60 : 0))} ${-40 + i * 26}" stroke="#7A5A2E" stroke-width="7" stroke-linecap="round" fill="none" opacity="${f1(k)}"/>`;
  return `<g transform="translate(${f1(x)} ${f1(y + 4 * Math.sin(t * 2))})"><rect x="${f1(-w / 2)}" y="-70" width="${f1(w)}" height="130" rx="8" fill="#FFF1CF" ${HGK(6)}/>${ln}<rect x="${f1(-w / 2 - 18)}" y="-82" width="30" height="154" rx="14" fill="#E3B46A" ${HGK(6)}/><rect x="${f1(w / 2 - 12)}" y="-82" width="30" height="154" rx="14" fill="#E3B46A" ${HGK(6)}/></g>`; }

/* ---------- 돌판 · 머리표 ---------- */
function hgTablet(x, y, s, o = {}) { return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s * 1000) / 1000}) rotate(${f1(o.rot || 0)})"><rect x="-440" y="-112" width="880" height="236" rx="26" fill="#0A1024" opacity=".35"/><rect x="-440" y="-124" width="880" height="236" rx="26" fill="#C9CEDA" ${HGK(8)}/>` +
  `<rect x="-412" y="-98" width="824" height="184" rx="16" fill="none" stroke="#8C93A6" stroke-width="5"/><g transform="translate(-330 -6)">${hgScaleIcon(1.6)}</g>` + hgT(80, -40, '절대 법칙', 40, '#4B5266', { w: 800, ls: 6 }) + hgT(80, 50, '등가교환 · 10 = 10', 76, '#1C2236') + `</g>`; }
// 왼쪽 위 머리표. k = 나타난 정도, crack 0~1, broke 0~1(RULE BROKEN)
function hgHud(t, k, o = {}) { if (k <= 0.01) return '';
  if (o.newLaw) { const nk = o.newLaw; return `<g data-qa="hud" transform="translate(48 36) scale(${f1(k * 1000) / 1000})"><rect width="470" height="112" rx="18" fill="#3A1E08" fill-opacity=".95" stroke="#FFB347" stroke-width="4"/><g transform="translate(66 62)">${hgScaleIcon(1.05, '#FFB347', -10)}</g>` +
    hgT(128, 44, '새로운 법칙', 28, '#FFB347', { a: 'start', w: 800, ls: 3 }) + hgT(128, 92, '10 + 1 = 11', 40, '#FFF3DC', { a: 'start' }) + (nk < 1 ? `<rect width="470" height="112" rx="18" fill="#fff" opacity="${f1(1 - nk)}"/>` : '') + `</g>`; } const crack = o.crack || 0, broke = o.broke || 0, sh = o.tb != null ? gfShake(t, o.tb, 10, 0.35) : [0, 0];
  let g = `<g data-qa="hud" transform="translate(${f1(48 + sh[0])} ${f1(36 + sh[1])}) scale(${f1(k * 1000) / 1000})"><rect width="470" height="112" rx="18" fill="#0B1430" fill-opacity=".95" stroke="${broke > 0.5 ? '#FF5A4A' : '#F2C14E'}" stroke-width="4"/><g transform="translate(66 62)">${hgScaleIcon(1.05, broke > 0.5 ? '#8A8A8A' : '#F7C948')}</g>` +
    hgT(128, 44, '절대 법칙', 28, broke > 0.5 ? '#9AA0AE' : '#F2C14E', { a: 'start', w: 800, ls: 3 }) + hgT(128, 92, '등가교환 10 = 10', 40, broke > 0.5 ? '#8C93A6' : '#fff', { a: 'start' });
  if (crack > 0.01) { const segs = [[110, 0, 150, 40, 132, 70, 170, 112], [300, 0, 286, 34, 318, 60, 300, 112], [470, 40, 420, 56, 396, 92]]; segs.forEach(sg => { let d = `M${sg[0]} ${sg[1]}`; const n = (sg.length / 2 - 1) * crack; for (let i = 1; i <= Math.ceil(n); i++) d += ` L${sg[i * 2]} ${sg[i * 2 + 1]}`; g += `<path d="${d}" stroke="#fff" stroke-width="4" fill="none" stroke-linejoin="round"/>`; }); }
  if (broke > 0.5) g += `<path data-qa="cover" d="M120 80 H440" stroke="#FF5A4A" stroke-width="7" stroke-linecap="round"/><g data-qa="cover" transform="translate(300 64) rotate(-8) scale(${f1(gfBeat(t, o.tb2 || 0, 0.3, 3, 7) * 100) / 100})"><rect x="-150" y="-30" width="300" height="60" rx="10" fill="#2A0606" stroke="#FF5A4A" stroke-width="5"/>${hgT(0, 14, 'RULE BROKEN', 38, '#FF5A4A')}</g>`;
  return g + `</g>`; }
// 작품 꼬리표(머리표 자리를 먼저 쓴다)
const hgWorkChip = (k, y = 36) => k <= 0.01 ? '' : `<g data-qa="hud" transform="translate(48 ${f1(y)}) scale(${f1(k * 100) / 100})"><rect width="${f1(gfTextW('『강철의 연금술사』', 44) + 60)}" height="112" rx="16" fill="#0B1430" fill-opacity=".92" stroke="#F2C14E" stroke-width="4"/>${hgT(30, 40, '오늘의 작품', 28, '#F2C14E', { a: 'start', w: 800 })}${hgT(30, 90, '『강철의 연금술사』', 44, '#fff', { a: 'start', serif: 1, w: 700 })}</g>`;
function hgNightBg(t, o = {}) { let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="url(#hgNight)"/>`;
  g += dzStars(t, 50, 31, -100, 640) + `<rect x="-400" y="880" width="2720" height="600" fill="#0C1534"/><path d="M-400 880 H2320" stroke="#2C3E78" stroke-width="5"/>`;
  if (o.beam) g += `<path d="M${o.beam - 160} -300 L${o.beam + 160} -300 L${o.beam + 520} 900 L${o.beam - 520} 900 Z" fill="url(#hgBeam)"/>` + emDust(t, 16, o.beam - 380, o.beam + 380, 0, 860, '#DDE8FF', 7);
  return g; }

/* h1~h4: 명대사 · 저울 · 연성진 · 절대 법칙 돌판 */
EM.hgquote = (t, lt, a) => { const s0 = emS0('hgquote'), L1 = emL1('h1'), L2 = emL1('h2'), L3 = emL1('h3'), L4 = emL1('h4');
  const tTitle = hgA('h1', ['강철', '연금'], 0.08), tMem = hgA('h1', ['외우'], 0.5), tQ = hgA('h1', ['명대사', '명대'], 0.78);
  const tSac = hgA('h2', ['희생'], 0.3), tNo = hgA('h2', ['없다', '없'], 0.86), tGet = hgA('h3', ['얻기', '얻'], 0.15), tPrice = hgA('h3', ['대가'], 0.7);
  const tPick = Math.min(tGet, L3.t0 + 0.1), tLift = tPick + 0.42, tRel = Math.max(tLift + 1.25, tPrice + 0.15), tReach = tRel - 0.4, tGlow = tRel + 0.25, tRes = tGlow + 0.45, tBack = tRes + 0.15;
  const tLaw = hgA('h4', ['등가'], 0.55), tSlam = L4.t1 + 0.1, tFly = tSlam + 0.85;      // 돌판은 말이 끝난 뒤에 쿵(낱말을 덮지 않게)
  const SX = 1120, SY = 880, SS = 1.18, CX = 1120, CY = 900;
  // 저울 기울기: 상자를 얹으면 왼쪽으로 · 결과물이 생기면 수평으로(출렁)
  const tilt = t < tRel ? 0 : t < tRes ? -13 * A2.spring(t, tRel, 2.2, 0.45) : -13 * (1 - A2.spring(t, tRes, 2.0, 0.42));
  let g = hgNightBg(t, { beam: SX });
  const draw = emE(t, L1.t0 + 0.4, L1.t0 + 2.2), glow = 0.18 + 0.82 * dzBump(t, tGlow - 0.1, tGlow + 0.2, tRes + 0.5, tRes + 1.3) + 0.25 * emE(t, tRes + 1.2, tRes + 1.8);
  g += hgCircle(CX, CY, 430, 92, draw, glow, t);
  // 저울(h2에서 위에서 내려옴)
  const sIn = A2.spring(t, L2.t0 - 0.25, 2.0, 0.5), sy = SY - 900 * (1 - clamp(sIn, 0, 1.2)), hasCrate = t >= tRel, hasOrb = t >= tRes;
  if (t >= L2.t0 - 0.25) {
    const pR = hgPan(SX, sy, SS, tilt, 1), oK = gfIn(t, tRes, 3.4, 0.4);
    const Lin = hasCrate ? hgCrate(0, -2, 0.8 / SS * 1.0) : '', Rin = hasOrb ? `<g transform="scale(${f1(oK * 100) / 100})">${hgOrb(0, 0, 0.82, t)}</g>` : (t < tGlow ? `<g transform="translate(0 -40)"><rect x="-30" y="-20" width="60" height="46" rx="8" fill="#6F7894" ${HGK(5)}/><path d="M-18 -20 V-34 Q0 -58 18 -34 V-20" fill="none" ${HGK(7)}/></g>` : '');
    g += hgScale(SX, sy, SS, { tilt, L: Lin, R: Rin, nums: [hasCrate ? '10' : '', hasOrb ? '10' : ''], eq: emE(t, tRes + 0.6, tRes + 0.9), glow: 0.5 * emE(t, tRes + 0.4, tRes + 1) });
    if (t > tRes) g += gfRing(t, tRes, pR[0], pR[1] - 50, 20, 180, '#FFE27A', 10, 0.45) + gfStarBurst(t, tRes + 0.05, pR[0], pR[1] - 50, { n: 8, d: 0.5 });
    // 접시 아래 이름표(내는 것 / 얻는 것)
    const lk = gfIn(t, L2.t0 + 0.35) * (1 - emE(t, tSlam - 0.3, tSlam)), pl = hgPan(SX, sy, SS, tilt, -1);
    if (lk > 0.01) g += `<g opacity="${f1(lk)}">` + gfChipAt(t, L2.t0 + 0.35, pl[0], pl[1] + 175, '내는 것', { size: 30, bg: '#E6F2FF' }) + gfChipAt(t, L2.t0 + 0.45, pR[0], pR[1] + 175, '얻는 것', { size: 30, bg: '#FFF3C4' }) + `</g>`;
    if (t >= tSac - 0.05 && t < tPick) g += `<ellipse cx="${f1(pl[0])}" cy="${f1(pl[1])}" rx="${f1(120 + 10 * Math.sin(t * 14))}" ry="40" fill="none" stroke="#9FF0FF" stroke-width="6" stroke-dasharray="18 12" opacity="${f1(0.6 + 0.4 * Math.sin(t * 14))}"/>`;
    if (t >= tNo - 0.12 && t < L3.t0 + 0.2) g += `<g transform="translate(${f1(pR[0])} ${f1(pR[1] - 120)}) scale(${f1(gfOut(t, L3.t0, 0.2) * 100) / 100})">${gfStamp(t, tNo, '획득 불가', { size: 40 })}</g>`;
  }
  // 재료 상자(바닥 → 손 → 접시)
  const zs = 0.95, ZY = 900; let zx = lerp(260, 470, emE(t, s0 + 0.1, s0 + 1.5)), walking = t > s0 + 0.1 && t < s0 + 1.5;
  if (t >= tLift && t < tRel + 0.3) { zx = lerp(470, 672, emE(t, tLift, tReach)); walking = t > tLift + 0.05 && t < tReach; }
  if (t >= tRel + 0.3) { zx = lerp(672, 540, emE(t, tBack, tBack + 0.7)); walking = t > tBack && t < tBack + 0.7; }
  const crateX0 = 612, crateK = gfIn(t, L2.t0 + 0.6);
  const kPick = emE(t, tPick, tPick + 0.24), kLift = emE(t, tPick + 0.3, tLift), reach = dzBump(t, tReach, tReach + 0.32, tRel, tRel + 0.3), crouch = 60 * kPick * (1 - kLift);
  const wk = walking ? gfWalk(zx) : null;
  const hgLp = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  let hL = [118, 330], hR = [282, 330];
  if (t >= tPick && t < tRel + 0.3) { hL = hgLp(hgLp([118, 330], [292, 440], kPick), [150, 300], kLift); hR = hgLp(hgLp([282, 330], [400, 440], kPick), [262, 300], kLift);
    if (t >= tReach) { hL = hgLp([150, 300], [300, 330], reach); hR = hgLp([262, 300], [390, 330], reach); } }
  const pose = A2.pose({ hL, hR, dy: crouch, reach: { L: 1.45, R: 1.45 } });
  let crate = '';
  if (t >= L2.t0 + 0.6 && t < tPick + 0.24) crate = hgCrate(crateX0, ZY, 0.8 * crateK);
  else if (t >= tPick + 0.24 && t < tRel) { const hw = gfHand(zx, ZY, zs, [(hL[0] + hR[0]) / 2, (hL[1] + hR[1]) / 2]); crate = hgCrate(hw[0], Math.min(ZY, hw[1] + 52 + crouch * zs), 0.8); }
  // 제로
  const ex = t < tQ ? 'z기본' : t < L2.t0 ? 'z뿌듯' : t < tNo ? 'z무표정' : t < tPick ? 'z당황' : t < tRes ? 'z결심' : t < tLaw - 0.2 ? 'z반짝' : t < tSlam - 0.5 ? 'z무표정' : 'z충격';
  const look = t < s0 + 1.5 ? [0.6, -0.1] : t < tSlam - 0.6 ? [0.8, -0.3] : [0.3, -0.9], hopK = gfHop(t, tSlam + 0.02, 40, 0.35);
  g += shadow(zx, ZY + 2, 70 * zs, 0.3) + hgZ({ t, seed: 3, x: zx, y: ZY + (wk ? wk.dy : 0) - (hopK.air || 0), s: zs, sy: wk ? wk.sy : 1, turn: 0.35, look, ex: emEx(ex), pose: wk && t < tLift ? wk.pose : pose, handL: t >= tPick + 0.2 && t < tRel ? 'grip' : null, handR: t >= tPick + 0.2 && t < tRel ? 'grip' : null });
  g += crate;
  const [ax, ay] = gfAbove(zx, ZY, zs, 0, -70);
  g += gfEmote(t, tNo + 0.05, ax, ay, 'sweat', { hold: 0.9 }) + gfEmote(t, tRes + 0.15, ax, ay, 'spark', { hold: 0.9 }) + gfEmote(t, tSlam + 0.05, ax, ay, 'bang', { hold: 0.7 });
  g += hgScroll(zx + 250, 380, gfIn(t, tQ - 0.05) * gfOut(t, L2.t0 + 0.15, 0.25), t);
  // 돌판: '법칙'에 쿵 → 줄 끝에 머리표로 날아감
  const fall = clamp((t - (tSlam - 0.55)) / 0.55, 0, 1), fly = emE(t, tFly, tFly + 0.5);
  if (t >= tSlam - 0.55 && fly < 1) { const ty = lerp(-260, 236, easeIn(fall)), hx = lerp(960, 48 + 235, fly), hy = lerp(ty, 36 + 56, fly), hs = lerp(1, 0.5, fly);
    g += `<g opacity="${f1(1 - fly)}">${hgTablet(hx, hy, hs, { rot: 2 * Math.sin((t - tSlam) * 22) * Math.exp(-(t - tSlam) * 6) * (t > tSlam ? 1 : 0) })}</g>`; }
  g += gfPuff(t, tSlam, 600, 360, 1.3, '#C9CEDA') + gfPuff(t, tSlam, 1320, 360, 1.3, '#C9CEDA');
  const sh = [gfShake(t, tSlam, 20, 0.4), gfShake(t, tRel, 6, 0.2)].reduce((p, q) => [p[0] + q[0], p[1] + q[1]], [0, 0]);
  const push = emE(t, L1.t0, L1.t1), toS = dzBump(t, tLift, tRel, tRes + 0.6, tRes + 1.3);
  const cam = [lerp(lerp(960, 990, push), 1000, toS) + sh[0], lerp(lerp(540, 560, push), 600, toS) + sh[1], lerp(lerp(1, 1.05, push), 1.1, toS)];
  const over = hgWorkChip(gfIn(t, tTitle - 0.1) * (1 - emE(t, tSlam - 0.5, tSlam - 0.2)), lerp(36, -160, emE(t, tSlam - 0.5, tSlam - 0.2))) + hgHud(t, gfIn(t, tFly + 0.45));
  return { g, over, cam }; };

/* h5~h7: 1화부터 끝까지 · 공짜 없음 · 노력 = 보상 · 공정 */
function hgBars(t, x, y, n, fillT0, step, col, label, o = {}) { let g = `<g transform="translate(${x} ${y})">` + hgT(-24, 20, label, 44, '#fff', { a: 'end' });
  for (let i = 0; i < 10; i++) { const on = t >= fillT0 + i * step, k = on ? gfIn(t, fillT0 + i * step, 3.6, 0.4) : 0; g += `<rect x="${i * 50}" y="-22" width="42" height="56" rx="9" fill="#18244C" stroke="#3B4C86" stroke-width="4"/>` + (k > 0.01 ? `<rect x="${i * 50 + 4}" y="${f1(-18 + 24 * (1 - k))}" width="34" height="${f1(48 * k)}" rx="7" fill="${col}"/>` : ''); }
  const done = t >= fillT0 + 9 * step; g += hgT(530, 22, done ? '10' : String(Math.max(0, Math.min(10, Math.floor((t - fillT0) / step) + 1))), 46, done ? col : '#7C8AB8', { a: 'start' });
  return g + `</g>`; }
const hgEpCard = (x, y, label, stampK, t, gold) => `<g transform="translate(${f1(x)} ${f1(y)})"><rect x="-118" y="-84" width="236" height="168" rx="16" fill="#16224A" stroke="#3B4C86" stroke-width="5"/><rect x="-104" y="-70" width="208" height="96" rx="10" fill="#0D1634"/>` +
  [-86, 86].map(px => [0, 1, 2].map(i => `<rect x="${px - 7}" y="${-60 + i * 30}" width="14" height="16" rx="3" fill="#3B4C86"/>`).join('')).join('') + hgT(0, 66, label, 38, gold ? '#FFE6A0' : '#C9D3F2') +
  (stampK > 0.01 ? `<g transform="translate(0 -22) scale(${f1(stampK * 100) / 100})"><circle r="40" fill="#F7C948" opacity=".25"/>${hgScaleIcon(1.05)}</g>` : '') + `</g>`;
EM.hgfair = (t, lt, a) => { const s0 = emS0('hgfair'), L5 = emL1('h5'), L6 = emL1('h6'), L7 = emL1('h7');
  const tEp = hgA('h5', ['화부터', '일화', '화'], 0.2), tAbs = hgA('h5', ['절대'], 0.6), tLay = hgA('h5', ['깔아'], 0.85);
  const tFree = hgA('h6', ['공짜'], 0.05), tNone = hgA('h6', ['없고', '없'], 0.25), tEff = hgA('h6', ['노력'], 0.45), tRet = hgA('h6', ['돌려'], 0.75);
  const tClean = hgA('h7', ['깔끔'], 0.3), tFair = hgA('h7', ['공정'], 0.55);
  let g = hgNightBg(t, { beam: 1250 });
  // 화 카드 띠(h5)
  const out = emE(t, L6.t0 - 0.35, L6.t0 + 0.1), stripY = lerp(470, -320, out);
  if (out < 1) { const labels = ['1화', '2화', '3화', '4화', '5화', '6화', '7화', '8화', '···', '최종화']; let s = '';
    const off = 1640 - (t - s0) * 140;
    labels.forEach((lb, i) => { const x = off + i * 280 - 900; if (x < -200 || x > 2120) return; const ts = tLay + clamp((x - 100) / 1800, 0, 1) * 0.9, st = t >= ts ? gfIn(t, ts, 3.6, 0.4) : 0; s += hgEpCard(x, stripY, lb, st, t, lb === '최종화'); });
    g += `<g data-qa="set"><path d="M-200 ${f1(stripY - 104)} H2120 M-200 ${f1(stripY + 104)} H2120" stroke="#3B4C86" stroke-width="5" stroke-dasharray="26 18"/>` + s + `</g>`;      // 흘러가는 화 카드 띠: 화면 끝을 지나가는 것이 정상
    g += gfChipAt(t, tAbs - 0.05, 960, stripY + 230, '세계관의 절대 법칙', { size: 40, icon: 'flag', bg: '#FFF3C4' }); }
  // 공짜 선물 상자(h6)
  const gk = gfIn(t, tFree - 0.1) * (1 - emE(t, L7.t1 + 0.2, L7.t1 + 0.5)), gx = 900, gy = 720;
  if (gk > 0.01 && t > L6.t0 - 0.4) g += `<g transform="translate(${gx} ${gy}) scale(${f1(gk * 0.8 * 100) / 100})"><rect x="-110" y="-60" width="220" height="150" rx="14" fill="#FF7EB6" ${HGK(7)}/><rect x="-126" y="-100" width="252" height="52" rx="12" fill="#FF9FCB" ${HGK(7)}/><rect x="-18" y="-100" width="36" height="190" fill="#FFD84A" ${HGK(5)}/><path d="M0 -100 Q-60 -170 -70 -120 Q-60 -96 0 -100 Q60 -170 70 -120 Q60 -96 0 -100" fill="#FFD84A" ${HGK(6)}/>${hgT(0, 150, '공짜', 46, '#fff', { st: '#141414', sw: 9 })}` +
    (t >= tNone - 0.12 ? `<g transform="translate(0 0)">${gfStamp(t, tNone, '없음', { size: 58 })}</g>` : '') + `</g>`;
  // 노력 / 보상 막대
  const bk = gfIn(t, tEff - 0.15), BX = 1090;
  if (t >= tEff - 0.15) { g += `<g transform="translate(0 ${f1(40 * (1 - bk))})" opacity="${f1(clamp(bk, 0, 1))}">${hgBars(t, BX, 420, 10, tEff + 0.1, 0.09, '#7FE07A', '노력')}${hgBars(t, BX, 560, 10, tRet + 0.25, 0.07, '#FFD84A', '보상')}</g>`;
    // 동전이 하나씩 떨어져 보상 칸으로
    for (let i = 0; i < 10; i++) { const c0 = tRet + 0.25 + i * 0.07 - 0.32, u = clamp((t - c0) / 0.32, 0, 1); if (u <= 0 || u >= 1) continue; const cx = BX + 4 + i * 50 + 17, cy = lerp(160, 556, u * u);
      g += `<g transform="translate(${f1(cx)} ${f1(cy)})"><ellipse rx="22" ry="22" fill="#FFD84A" ${HGK(5)}/>${hgT(0, 10, '₩', 24, '#8A5A00')}</g>`; } }
  // 공정: 막대 사이 저울이 딱 수평 + 도장
  const fk = gfIn(t, tClean - 0.1);
  if (t >= tClean - 0.1) g += `<g transform="translate(${BX + 250} 742) scale(${f1(fk * 100) / 100})"><circle r="70" fill="url(#hgGlowG)"/>${hgScaleIcon(2.0, '#F7C948', hgWob(t, tClean, 6, 2.4, 4))}</g>` + gfTwinkle(t, BX + 150, 700, 16 * fk, 1) + gfTwinkle(t, BX + 360, 720, 14 * fk, 4);
  if (t >= tFair - 0.12) g += `<g transform="translate(${BX + 560} 760)">${gfStamp(t, tFair, '공정', { size: 60, col: '#2FB36B', rot: -7 })}</g>`;
  // 제로(h6 ~ h7): 아령을 든다
  const zk = emE(t, L6.t0 - 0.3, L6.t0 + 0.2), zx = lerp(-200, 560, zk), zy = 900, zs = 0.92, lifting = t >= tEff - 0.05 && t < tRet + 0.3;
  if (t >= L6.t0 - 0.4) { const up = lifting ? 0.5 + 0.5 * Math.sin((t - tEff) * 2 * Math.PI * 1.6 - Math.PI / 2) : 0, hy = lerp(380, 270, up);
    const pose = lifting ? A2.pose({ hL: [96, hy], hR: [304, hy] }) : (t > tFair - 0.2 ? '만세' : A2.pose({}));
    const DB = `<g><rect x="-7" y="-34" width="14" height="68" rx="5" fill="#8C93A6" ${HGK(4)}/><rect x="-22" y="-46" width="44" height="20" rx="7" fill="#3E4660" ${HGK(5)}/><rect x="-22" y="26" width="44" height="20" rx="7" fill="#3E4660" ${HGK(5)}/></g>`, bell = '';
    g += shadow(zx, zy + 2, 70 * zs, 0.3) + hgZ({ t, seed: 6, x: zx, y: zy, s: zs, turn: 0.2, look: lifting ? [0.2, -0.4] : [0.7, -0.2], ex: emEx(lifting ? 'z결심' : (t > tFair - 0.2 ? 'z뿌듯' : 'z기본')), pose, handL: lifting ? 'grip' : null, handR: lifting ? 'grip' : null, holdL: lifting ? DB : null, holdR: lifting ? DB : null }) + bell;
    const [ax, ay] = gfAbove(zx, zy, zs, 0, -70); g += gfEmote(t, tEff + 0.3, ax, ay, 'sweat', { hold: 1.2 }) + gfEmote(t, tFair + 0.1, ax, ay, 'spark', { hold: 1.0 }); }
  const k7 = emE(t, L7.t0 - 0.2, L7.t0 + 0.6);
  return { g, over: hgHud(t, 1), cam: [lerp(960, 1180, k7), lerp(540, 590, k7), lerp(1, 1.1, k7)] }; };

/* h8: 어른의 사무실 — 영수증이 정산을 찍는다 */
EM.hgoffice = (t, lt, a) => { const s0 = emS0('hgoffice'), L8 = emL1('h8'), tAd = hgA('h8', ['어른'], 0.05), tCap = hgA('h8', ['자본주의', '자본'], 0.4), tMax = hgA('h8', ['명언'], 0.85);
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="url(#hgOffice)"/>`;
  for (let i = 0; i < 9; i++) g += `<rect x="${200 + i * 22}" y="${150}" width="0" height="0"/>`;
  g += `<g ${HGK(6)}><rect x="1260" y="150" width="420" height="300" rx="10" fill="#E9EEF5"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M1270 ${180 + i * 34} H1670" stroke="#9AA3B2" stroke-width="5"/>`).join('')}</g>`;
  g += `<rect x="-400" y="880" width="2720" height="600" fill="#8E96A6"/><path d="M-400 880 H2320" stroke="#141414" stroke-width="6"/>`;
  // 책상 + 영수증 기계
  g += `<g ${HGK(6)}><rect x="820" y="640" width="760" height="40" rx="10" fill="#B98B5A"/><rect x="860" y="680" width="34" height="200" fill="#9A7046"/><rect x="1506" y="680" width="34" height="200" fill="#9A7046"/><rect x="1060" y="548" width="260" height="96" rx="14" fill="#3E4660"/><rect x="1090" y="560" width="200" height="16" rx="6" fill="#141414"/></g>`;
  const rk = clamp((t - (tAd + 0.15)) / 1.6, 0, 1), RH = 380 * easeOut(rk), rows = [['노동', '10'], ['월급', '10'], ['정산 완료', '']];
  if (rk > 0) { let r = `<g transform="translate(1190 ${f1(566 - RH)})"><path d="M-130 0 ${Array.from({ length: 13 }, (_, i) => `L${-130 + (i + 0.5) * 20} -12 L${-130 + (i + 1) * 20} 0`).join(' ')} L130 ${f1(RH)} L-130 ${f1(RH)} Z" fill="#fff" ${HGK(5)}/>`;
    rows.forEach((rw, i) => { const ry = 60 + i * 96; if (ry > RH - 22) return; r += hgT(-110, ry + 16, rw[0], 44, i === 2 ? '#2FB36B' : '#1C2236', { a: 'start' }) + hgT(106, ry + 16, rw[1], 50, i === 2 ? '#2FB36B' : '#1C2236', { a: 'end' }) + (i === 2 ? `<path d="M74 ${ry} L90 ${ry + 16} L118 ${ry - 16}" fill="none" stroke="#2FB36B" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>` : '') + (i < 2 ? `<path d="M-104 ${ry + 44} H106" stroke="#C3C9D6" stroke-width="3" stroke-dasharray="6 6"/>` : ''); });
    g += r + `</g>`; }
  g += gfChipAt(t, tCap - 0.05, 1560, 760, '자본주의 사회의 정석', { size: 40, icon: 'building', bg: '#fff' });
  // 정장 제로
  const zx = 560, zy = 900, zs = 1.0, nod = dzBump(t, tMax, tMax + 0.15, tMax + 0.3, tMax + 0.5);
  g += shadow(zx, zy + 2, 72, 0.3) + hgZ({ t, seed: 8, x: zx, y: zy, s: zs, turn: 0.3, look: t < tCap ? [0.8, -0.1] : [0.6, 0.2 + 0.5 * nod], ex: emEx(t < tMax ? 'z진지' : 'z뿌듯'), pose: A2.pose({ hL: [130, 340], hR: [270, 340] }), vest: '#46536E', suit: true, tie: '#C8463A' });
  const k = emE(t, s0, L8.t1);
  return { g, over: hgHud(t, 1), cam: [lerp(940, 980, k), lerp(540, 520, k), lerp(1.02, 1.07, k)] }; };

/* h9~h10x: 완벽한 결말 → 순백의 진리의 문 → 저울이 박살 */
function hgTrophy(x, y, s, t) { return `<g transform="translate(${x} ${y}) scale(${s})" ${HGK(6)}><rect x="-110" y="-120" width="220" height="120" rx="12" fill="#2B3350"/><path d="M-40 -120 L-30 -170 H30 L40 -120 Z" fill="url(#hgGold)"/><rect x="-14" y="-230" width="28" height="64" fill="url(#hgGold)"/>` +
  `<path d="M-90 -400 H90 Q90 -250 0 -230 Q-90 -250 -90 -400 Z" fill="url(#hgGold)"/><path d="M-90 -380 Q-150 -380 -140 -330 Q-130 -290 -76 -290 M90 -380 Q150 -380 140 -330 Q130 -290 76 -290" fill="none" stroke="#C98A12" stroke-width="14"/><path d="M-50 -380 Q-60 -310 -24 -270" stroke="#FFF6C8" stroke-width="8" fill="none" opacity=".7"/></g>`; }
function hgDoor(x, y, s, op = 1) { return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${f1(op)}" ${HGK(7)} fill="#FFFFFF"><rect x="-300" y="-790" width="600" height="790" rx="10"/><rect x="-262" y="-750" width="250" height="750" fill="#FCFCFA"/><rect x="12" y="-750" width="250" height="750" fill="#FCFCFA"/>` +
  `<path d="M-236 -712 H-38 V-420 H-236 Z M38 -712 H236 V-420 H38 Z M-236 -380 H-38 V-40 H-236 Z M38 -380 H236 V-40 H38 Z" fill="none" stroke-width="4"/><circle cx="-34" cy="-360" r="12" fill="#141414"/><circle cx="34" cy="-360" r="12" fill="#141414"/></g>`; }
// 깨진 저울 조각: tHit 뒤 날아가 바닥(y=FY)에 내려앉는다. 결정적(같은 시각이면 같은 자리)
const HG_SHARDS = Array.from({ length: 16 }, (_, i) => ({ vx: (stR(i, 51) - 0.35) * 900, vy: -500 - stR(i, 52) * 700, spin: (stR(i, 53) - 0.5) * 900, w: 30 + stR(i, 54) * 60, h: 16 + stR(i, 55) * 34, y0: -330 + stR(i, 56) * 300, x0: (stR(i, 57) - 0.5) * 380 }));
function hgShards(t, tHit, cx, cy, s, gray, FY = 880) { if (t < tHit) return ''; const u = t - tHit; let g = '';
  HG_SHARDS.forEach((p, i) => { const tl = clamp((-p.vy + Math.sqrt(p.vy * p.vy + 2 * 1800 * (FY - (cy + p.y0 * s)))) / 1800, 0.3, 1.4), uu = Math.min(u, tl), x = cx + p.x0 * s + p.vx * uu * 0.6, y = Math.min(FY - 6, cy + p.y0 * s + p.vy * uu + 900 * uu * uu), r = p.spin * uu + (u > tl ? 0 : 0);
    g += `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)})"><path d="M${f1(-p.w / 2)} ${f1(p.h / 2)} L${f1(-p.w / 4)} ${f1(-p.h / 2)} L${f1(p.w / 2)} ${f1(-p.h / 3)} L${f1(p.w / 3)} ${f1(p.h / 2)} Z" fill="${gray ? '#BDBDBD' : 'url(#hgGold)'}" ${HGK(4)}/></g>`; });
  return g; }
function hgWhiteBg(t) { return `<rect x="-400" y="-300" width="2720" height="1680" fill="url(#hgWhiteV)"/><path d="M-400 880 H2320" stroke="#141414" stroke-width="5"/><path d="M-400 920 H2320 M-400 990 H2320" stroke="#D8D8D2" stroke-width="3"/>`; }
EM.hgend = (t, lt, a) => { const s0 = emS0('hgend'), L9 = emL1('h9'), L10 = emL1('h10'), LX = emL1('h10x');
  const t15 = hgA('h9', ['십오', '15', '년'], 0.2), tPerf = hgA('h9', ['완벽'], 0.5), tReal = hgA('h9', ['진짜'], 0.8);
  const tDoor = hgA('h10', ['진리'], 0.12), tEd = hgA('h10', ['에드워드', '에드'], 0.32), tDone = hgA('h10', ['완성'], 0.62), tNot = hgA('h10', ['아니라', '아니'], 0.72), tGive = hgA('h10', ['포기', '폭이'], 0.9);
  const tW = LX.t0 + 0.0, tHit = tW + 0.62, white = t >= L10.t0 - 0.12;
  let g = '';
  if (!white) { // h9: 어두운 무대의 트로피 · 달력 · 뒤집힌 카드
    g += hgNightBg(t, { beam: 960 }) + `<rect x="-400" y="-300" width="2720" height="1680" fill="#000" opacity=".35"/>` + `<path d="M800 -300 L1120 -300 L1300 900 L620 900 Z" fill="url(#hgBeam)"/>`;
    g += hgTrophy(960, 880, 0.95, t) + gfChipAt(t, tPerf - 0.05, 960, 470, '완벽한 결말', { size: 40, bg: '#FFF3C4' });
    for (let i = 0; i < 5; i++) { const k = gfIn(t, tPerf + 0.1 + i * 0.09, 3.6, 0.4); if (k > 0.01) g += `<g transform="translate(${800 + i * 80} 400) scale(${f1(k * 100) / 100})">${gfStar5(26)}</g>`; }
    const fl = emE(t, t15, t15 + 0.6), yr = fl < 0.5 ? '2010' : '2026', ck = gfIn(t, L9.t0 + 0.1);
    g += `<g transform="translate(1530 560) scale(${f1(ck * 100) / 100})" ${HGK(6)}><rect x="-150" y="-150" width="300" height="270" rx="16" fill="#fff"/><rect x="-150" y="-150" width="300" height="72" rx="16" fill="#E5484D"/>${[-90, 90].map(x => `<rect x="${x - 10}" y="-172" width="20" height="44" rx="8" fill="#3E4660"/>`).join('')}` +
      `<g transform="scale(1 ${f1(Math.abs(Math.cos(fl * Math.PI)))})">${hgT(0, 60, yr, 92, '#1C2236')}</g>${hgT(0, -98, '결말', 32, '#fff', { w: 800 })}</g>` + (fl > 0.5 ? gfChipAt(t, t15 + 0.35, 1530, 780, '15년+', { size: 40, bg: '#FFF3C4' }) : '');
    if (t >= tReal - 0.3) { const dk = clamp((t - (tReal - 0.3)) / 0.3, 0, 1), y = lerp(-200, 560, easeIn(dk)), wob = hgWob(t, tReal, 8, 3, 4);
      g += `<g transform="translate(420 ${f1(y)}) rotate(${f1(-6 + wob)})"><rect x="-120" y="-170" width="240" height="340" rx="20" fill="#2B3A78" ${HGK(7)}/><rect x="-98" y="-148" width="196" height="296" rx="12" fill="none" stroke="#F2C14E" stroke-width="5"/>${hgT(0, 52, '?', 170, '#F2C14E', { st: '#141414', sw: 12 })}</g>` + gfPuff(t, tReal, 420, 740, 1, '#8FA4E8') + gfStarBurst(t, tReal + 0.02, 420, 560, { n: 7, d: 0.45 }); }
    return { g, over: hgHud(t, 1), cam: [960, 540, lerp(1, 1.04, emE(t, s0, L9.t1))] }; }
  // h10 ~ h10x: 순백 공간
  g += hgWhiteBg(t) + hgDoor(1400, 880, 0.98, gfIn(t, tDoor - 0.2));
  const SX = 960, SY = 880, SS = 0.86;
  if (t < tHit) g += `<g opacity="${f1(gfIn(t, L10.t0 + 0.2))}"><rect x="${SX - 130}" y="${SY - 40}" width="260" height="40" rx="8" fill="#fff" ${HGK(6)}/></g>` + hgScale(SX, SY - 40, SS, { tilt: 0, nums: ['10', '10'], glow: 0.35 * gfIn(t, L10.t0 + 0.2) });
  else g += `<rect x="${SX - 130}" y="${SY - 40}" width="260" height="40" rx="8" fill="#fff" ${HGK(6)}/>` + hgShards(t, tHit, SX, SY - 40, SS, false, SY - 40);
  // 완성 / 포기 카드
  const card = (x, y, txt, k, o = {}) => k <= 0.01 ? '' : `<g transform="translate(${x} ${y}) scale(${f1(k * 100) / 100}) rotate(${o.rot || 0})">${o.glow ? gfRays(t, 0, 0, 200, '#FFE9A8', 12, 0.5 * o.glow, 30) : ''}<rect x="-130" y="-84" width="260" height="168" rx="18" fill="#fff" ${HGK(7)}/>${hgT(0, 26, txt, 74, '#141414')}</g>`;
  g += card(690, 300, '완성', gfIn(t, tDone - 0.1) * (1 - emE(t, tW, tW + 0.3)), { rot: -4 });
  if (t >= tNot - 0.1 && t < tW + 0.3) g += `<g data-qa="cover" transform="translate(690 300)" opacity="${f1(1 - emE(t, tW, tW + 0.3))}"><path d="M-120 -90 L120 90 M120 -90 L-120 90" stroke="#E5484D" stroke-width="${f1(18 * gfIn(t, tNot - 0.1))}" stroke-linecap="round"/></g>`;
  g += card(1010, 290, '포기', gfIn(t, tGive - 0.1) * (1 - emE(t, tW, tW + 0.3)), { rot: 4, glow: emE(t, tGive, tGive + 0.4) });
  // 제로(흑백): 주먹을 당겼다가 저울을 친다
  const wind = dzBump(t, tW, tW + 0.35, tW + 0.4, tHit - 0.04), dash = emE(t, tW + 0.38, tHit), back = emE(t, tHit + 0.5, tHit + 1.2), zs = 0.95, ZY = 880;
  const zx = lerp(lerp(470, 470 - 30 * wind, 1), 690, dash) - 140 * back;
  const hR = t < tW ? [280, 330] : t < tHit ? [lerp(lerp(280, 150, wind), 400, dash), lerp(lerp(330, 300, wind), 250, dash)] : [lerp(400, 280, back), lerp(250, 330, back)];
  const pose = A2.pose({ hL: [lerp(120, 170, wind), lerp(330, 300, wind)], hR, dy: 20 * wind, reach: { R: 1.3 } });
  g += shadow(zx, ZY + 2, 70 * zs, 0.25) + hgZ({ t, seed: 4, x: zx, y: ZY, s: zs, gray: 1, turn: 0.55, rot: 8 * dash * (1 - back) - 4 * wind, look: t < tEd ? [0.9, -0.4] : [0.9, 0], ex: emEx(t < tEd ? 'z진지' : t < tW ? 'z결심' : t < tHit + 0.6 ? 'z버럭' : 'z무표정'), pose, handL: t >= tW ? 'fist' : null, handR: t >= tW ? 'fist' : null });
  if (t > tEd - 0.1 && t < tW) g += gfChipAt(t, tEd, 220, 770, '주인공 에드워드 엘릭', { size: 32, bg: '#fff' });
  g += gfStarBurst(t, tHit, SX, SY - 330, { n: 12, d: 0.55, cols: ['#FFE27A', '#fff', '#F7C948'] }) + gfRing(t, tHit, SX, SY - 330, 30, 340, '#141414', 8, 0.35);
  const sh = gfShake(t, tHit, 26, 0.45), zin = dzBump(t, tW, tW + 0.4, tHit + 0.1, tHit + 0.7), flash = dzBump(t, tHit - 0.02, tHit + 0.02, tHit + 0.05, tHit + 0.3) + 0.9 * dzBump(t, L10.t0 - 0.12, L10.t0 - 0.05, L10.t0, L10.t0 + 0.4);
  const crack = emE(t, tHit + 0.15, tHit + 0.5), broke = t > tHit + 0.55 ? 1 : 0;
  return { g, over: (flash > 0.01 ? `<rect width="1920" height="1080" fill="#fff" opacity="${f1(clamp(flash, 0, 1))}"/>` : '') + hgHud(t, 1, { crack, broke, tb: tHit + 0.15, tb2: tHit + 0.55 }),
    cam: [lerp(960, 860, zin) + sh[0], lerp(540, 600, zin) + sh[1], lerp(1, 1.25, zin)] }; };

/* h11~h12: 형제 · 데리다의 돋보기 · '공정함'이 차가운 덫이 된다 */
function hgDerridaCard(x, y, k, t) { if (k <= 0.01) return ''; const port = `<g transform="translate(0 40)"><g clip-path="url(#hgCardClip)">${char({ t, seed: 9, x: 0, y: 120, s: 0.62, ex: emEx('z진지'), look: [-0.2, 0], hairFront: HG_DHAIR, vest: '#3A3F4C', suit: true, goggles: 'none', patch: false })}</g></g>`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * 100) / 100}) rotate(3)" filter="url(#hgGray)"><rect x="-190" y="-260" width="380" height="520" rx="22" fill="#fff" ${HGK(7)}/><rect x="-190" y="-260" width="380" height="74" rx="22" fill="#2A2A2A"/><rect x="-190" y="-210" width="380" height="24" fill="#2A2A2A"/>` +
    hgT(0, -210, '프랑스 철학자', 32, '#fff', { w: 800 }) + `<clipPath id="hgCardClip"><rect x="-160" y="-220" width="320" height="250" rx="12"/></clipPath><rect x="-160" y="-180" width="320" height="250" rx="12" fill="#ECECEC" stroke="#141414" stroke-width="4"/>${port}` +
    hgT(0, 150, '자크 데리다', 52, '#141414') + hgT(0, 205, '1930 ~ 2004', 30, '#555', { w: 700 }) + `</g>`; }
function hgLoupe(x, y, s, t) { return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s}) rotate(-30)" ${HGK(8)}><circle r="110" fill="#E8F6FF" fill-opacity=".35"/><circle r="110" fill="none" stroke-width="16"/><path d="M-60 -50 Q-40 -80 -6 -86" stroke="#fff" stroke-width="10" fill="none" opacity=".8"/><rect x="-18" y="116" width="36" height="150" rx="14" fill="#6B4A2A"/></g>`; }
EM.hgwhy = (t, lt, a) => { const s0 = emS0('hgwhy'), L11 = emL1('h11'), L12 = emL1('h12'), LX = emL1('h10x'), tHit = LX.t0 + 0.62;
  const tBro = hgA('h11', ['형제'], 0.25), tBreak = hgA('h11', ['깨부', '스스로'], 0.82);
  const tDer = hgA('h12', ['데리다', '데리', '대리'], 0.16), tEye = hgA('h12', ['시선'], 0.24), tFair = hgA('h12', ['공정'], 0.58), tCold = hgA('h12', ['차갑'], 0.76), tTrap = hgA('h12', ['함정'], 0.86);
  const SX = 1000, SY = 880, SS = 0.86;
  let g = hgWhiteBg(t) + hgDoor(1400, 880, 0.98, 1 - 0.85 * emE(t, L11.t1, L12.t0 + 0.5));
  // 조각 → (공정함) 다시 붙은 저울 → 서리 → 덫
  const rebuild = emE(t, tFair - 0.55, tFair);
  if (rebuild < 1) g += `<g opacity="${f1(1 - rebuild)}">` + `<rect x="${960 - 130}" y="${SY - 40}" width="260" height="40" rx="8" fill="#fff" ${HGK(6)}/>` + hgShards(Math.max(t, tHit + 3), tHit, 960, SY - 40, SS, false, SY - 40) + `</g>`;
  if (rebuild > 0) { const frost = emE(t, tCold - 0.05, tCold + 0.6), trap = emE(t, tTrap - 0.5, tTrap - 0.1), snap = clamp((t - tTrap) / 0.12, 0, 1);
    g += `<g opacity="${f1(rebuild)}" transform="translate(0 ${f1(60 * (1 - rebuild))})">${hgScale(SX, SY, SS * (0.6 + 0.4 * rebuild), { tilt: hgWob(t, tTrap, 5, 3, 5), nums: frost > 0.5 ? null : ['10', '10'], frost, trap, snap, glow: 0.5 * (1 - frost) })}</g>`;
    g += gfChipAt(t, tFair - 0.05, SX - 160, 330, '공정함', { size: 44, icon: 'eq', bg: frost > 0.5 ? '#E6FAFF' : '#FFF3C4' });
    if (t >= tTrap) { const pl = hgPan(SX, SY, SS, 0, -1), pr = hgPan(SX, SY, SS, 0, 1); g += gfStarBurst(t, tTrap, pl[0], pl[1], { n: 6, d: 0.35, cols: ['#fff', '#BFEFFF'] }) + gfStarBurst(t, tTrap, pr[0], pr[1], { n: 6, d: 0.35, cols: ['#fff', '#BFEFFF'] }); }
    if (t >= tTrap + 0.15) g += `<g transform="translate(${SX + 150} 330)">${gfStamp(t, tTrap + 0.25, '함정', { size: 58, col: '#2B6FE5', rot: 8 })}</g>`; }
  // 형제(흑백)
  const jump = gfHop(t, tTrap + 0.02, 70, 0.45), zk = jump.air || 0, zx = 560 - 60 * emE(t, tTrap, tTrap + 0.4), bx = 360 - 50 * emE(t, tTrap, tTrap + 0.4), ZY = 880;
  const look = t < tDer ? [0.7, 0.7] : t < tFair - 0.3 ? [0.9, -0.2] : [0.8, 0.2];
  g += shadow(zx, ZY + 2, 66, 0.22) + hgZ({ t, seed: 4, x: zx, y: ZY - zk, s: 0.92, gray: 1, turn: 0.45, look, ex: emEx(t < tTrap ? (t < tFair ? 'z의심' : 'z진지') : 'z충격'), pose: t > tTrap ? '만세' : A2.pose({}) });
  const bk = gfIn(t, tBro - 0.15);
  if (bk > 0.01) g += shadow(bx, ZY + 2, 54, 0.22) + `<g transform="translate(${bx} ${ZY}) scale(${f1(bk * 100) / 100}) translate(${-bx} ${-ZY})">${hgBro({ t, seed: 7, x: bx, y: ZY - zk * 0.8, s: 0.74, gray: 1, turn: 0.45, look, ex: emEx(t < tTrap ? 'z의심' : 'z충격'), pose: t > tTrap ? '만세' : A2.pose({}) })}</g>` + gfPuff(t, tBro - 0.15, bx, ZY, 0.8, '#ddd');
  if (t >= tBro - 0.05 && t < tBreak - 0.1) { const o = 1 - emE(t, tBreak - 0.45, tBreak - 0.15); g += `<g opacity="${f1(o)}">${gfChipAt(t, tBro, zx, 300, '형', { size: 34 })}${gfChipAt(t, tBro + 0.1, bx, 420, '동생', { size: 30 })}</g>`; }
  const [ax, ay] = gfAbove(zx, ZY, 0.92, 0, -70), [bx2, by2] = gfAbove(bx, ZY, 0.74, 0, -70);
  g += gfEmote(t, tBreak - 0.1, ax, ay, 'q', { hold: 1.1 }) + gfEmote(t, tBreak, bx2, by2, 'q', { hold: 1.0 }) + gfEmote(t, tTrap + 0.05, ax, ay - 30, 'bang', { hold: 0.7 });
  // 데리다 카드 + 돋보기
  g += hgDerridaCard(1560, 450, gfIn(t, tDer - 0.1), t);
  // 데리다의 '시선': 카드에서 저울로 이어지는 점선 + 겨냥 틀(화면 UI, 물건이 아님)
  const lk = clamp(gfIn(t, tEye - 0.1), 0, 1) * (1 - emE(t, tCold + 0.3, tCold + 0.6));
  if (lk > 0.01) { const reach = emE(t, tEye - 0.1, tEye + 0.5), x0 = 1440, y0 = 380, x1 = lerp(x0, SX + 20, reach), y1 = lerp(y0, 720, reach), pul = 1 + 0.05 * Math.sin(t * 8), bw = 230 * pul, bh = 150 * pul, cx = SX - 20, cy = 730;
    g += `<g opacity="${f1(lk)}"><path d="M${x0} ${y0} L${f1(x1)} ${f1(y1)}" stroke="#2B6FE5" stroke-width="7" stroke-dasharray="4 18" stroke-linecap="round" stroke-dashoffset="${f1(-t * 60)}"/><circle cx="${x0}" cy="${y0}" r="12" fill="#2B6FE5"/>`;
    if (reach > 0.95) g += [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => `<path d="M${f1(cx + sx * bw)} ${f1(cy + sy * (bh - 40))} L${f1(cx + sx * bw)} ${f1(cy + sy * bh)} L${f1(cx + sx * (bw - 40))} ${f1(cy + sy * bh)}" fill="none" stroke="#2B6FE5" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
    g += `</g>`; }
  const sh = gfShake(t, tTrap, 18, 0.35), k = emE(t, L12.t0, L12.t1);
  return { g, over: hgHud(t, 1, { crack: 1, broke: 1 }), cam: [lerp(960, 980, k) + sh[0], 540 + sh[1], lerp(1, 1.04, k)] }; };

/* h13: 제목 카드(종이 질감, 채널 이름 없음) */
EM.hgtitle = (t, lt, a) => { const s0 = emS0('hgtitle'), u = t - s0;
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="#F1E4C6"/><rect x="-400" y="-300" width="2720" height="1680" fill="#F1E4C6" filter="url(#hgPaperF)"/><rect x="60" y="60" width="1800" height="960" rx="10" fill="none" stroke="#8A6A3A" stroke-width="5"/><rect x="80" y="80" width="1760" height="920" rx="6" fill="none" stroke="#8A6A3A" stroke-width="2"/>`;
  const ik = gfIn(t, s0 + 0.1), l1 = gfIn(t, s0 + 0.35), l2 = gfIn(t, s0 + 0.75), l3 = gfIn(t, s0 + 1.3);
  g += `<g transform="translate(960 300) scale(${f1(ik * 1.6 * 100) / 100})"><circle r="80" fill="url(#hgGlowG)"/>${hgScaleIcon(1.4, '#F7C948', -10)}<path d="M-8 -40 L6 -16 L-6 4 L8 30" stroke="#5A3A12" stroke-width="5" fill="none"/></g>`;
  g += `<g opacity="${f1(clamp(l1, 0, 1))}" transform="translate(0 ${f1(20 * (1 - l1))})">${hgT(960, 520, "완벽한 '등가교환'의 세계에서,", 64, '#3A2A14', { serif: 1, w: 700 })}</g>`;
  g += `<g transform="translate(960 650) scale(${f1(l2 * 100) / 100})">${hgT(0, 0, '형제는 왜 그 법칙을 부쉈을까?', 96, '#1C140A', { serif: 1, w: 900 })}</g>`;
  g += `<g opacity="${f1(clamp(l3, 0, 1))}">${hgT(960, 790, '『강철의 연금술사』 × 자크 데리다', 40, '#7A5A2E', { serif: 1, w: 700 })}</g>`;
  return { g, cam: [960, 540, 1 + 0.02 * u] }; };
