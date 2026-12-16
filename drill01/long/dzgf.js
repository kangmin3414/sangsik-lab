/* 드릴 편 — 훅 앞부분(대본 4~9줄): 우주의 0% 경고창 → 보통 작품의 선택지 · 상식선 → 열혈 모드(이성 걷어차기 · 은하 던지기 · 드릴).
   장치: 목소리는 끝까지 건조한 해설, 화면만 뜨겁다. 차가운 쪽은 언제나 '경고창'(청록 · 각진 창 · 숫자), 뜨거운 쪽은 불꽃 · 집중선 · 붓글씨.
   지킬 것: 작품의 공식 화면, 작품 속 인물과 그 차림은 그리지 않는다(제로와 우리 그림만). 손가락 하나만 든 손 없음. 드릴은 평범한 전동 드릴. */
const dzDefs = () => `<linearGradient id="dzSpace" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#02030A"/><stop offset=".6" stop-color="#070B1E"/><stop offset="1" stop-color="#101A40"/></linearGradient>
<radialGradient id="dzHot" cx=".3" cy=".62" r=".9"><stop offset="0" stop-color="#FFE98A"/><stop offset=".26" stop-color="#FFA53A"/><stop offset=".6" stop-color="#E5351F"/><stop offset="1" stop-color="#4A0812"/></radialGradient>
<linearGradient id="dzHotSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060718"/><stop offset=".45" stop-color="#3A0E2E"/><stop offset=".82" stop-color="#C8321C"/><stop offset="1" stop-color="#FF8A2A"/></linearGradient>
<linearGradient id="dzWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EFE4CC"/><stop offset="1" stop-color="#E0D0B0"/></linearGradient>
<radialGradient id="dzGold"><stop offset="0" stop-color="#FFE27A" stop-opacity=".9"/><stop offset="1" stop-color="#FFE27A" stop-opacity="0"/></radialGradient>
<radialGradient id="dzCyan"><stop offset="0" stop-color="#6FE3FF" stop-opacity=".5"/><stop offset="1" stop-color="#6FE3FF" stop-opacity="0"/></radialGradient>
<radialGradient id="dzGalG"><stop offset="0" stop-color="#FFF6D8" stop-opacity=".95"/><stop offset=".35" stop-color="#B7A6FF" stop-opacity=".6"/><stop offset="1" stop-color="#5A6CFF" stop-opacity="0"/></radialGradient>
<filter id="dzBrush" x="-10%" y="-25%" width="120%" height="150%"><feTurbulence type="fractalNoise" baseFrequency="0.02 0.06" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="11" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency="0.004 0.16" numOctaves="1" seed="3" result="s"/><feColorMatrix in="s" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -8 6.3" result="m"/><feComposite in="d" in2="m" operator="in"/></filter>
<radialGradient id="dzNavy"><stop offset="0" stop-color="#22306A"/><stop offset="1" stop-color="#0B1026"/></radialGradient>
<filter id="dzBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16"/></filter>`;
const DZK = (w = 6) => `stroke="#141414" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const dzT = (x, y, s, fs, fill, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${o.a || 'middle'}" font-family="${o.serif ? emSerif : FONT}" font-weight="${o.w || 900}" font-size="${fs}" fill="${fill}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.st ? ` stroke="${o.st}" stroke-width="${o.sw || f1(fs * 0.18)}" stroke-linejoin="round" paint-order="stroke"` : ''}${o.op != null ? ` opacity="${f1(o.op)}"` : ''}>${esc(s)}</text>`;
// 줄 안에서 낱말이 시작되는 시각(여러 후보 가운데 처음 찾은 것. 인식기가 숫자를 다르게 적을 때를 대비)
const dzAt = (id, keys, fb) => { const l = emLine(id); if (!l) return 1e9; for (const k of [].concat(keys)) { const w = (l.words || []).find(x => x.w.includes(k)); if (w) return l.t0 + w.t; } return l.t0 + fb * (l.t1 - l.t0); };
const dzBump = (t, a, b, c, d) => t <= a || t >= d ? 0 : t < b ? easeInOut((t - a) / (b - a)) : t <= c ? 1 : 1 - easeInOut((t - c) / (d - c));
const dzKey = (t, ks) => { if (t <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) { const k = easeInOut((t - ks[i - 1][0]) / Math.max(0.01, ks[i][0] - ks[i - 1][0])); return ks[i][1].map((v, j) => lerp(ks[i - 1][1][j], v, k)); } return ks[ks.length - 1][1]; };
const dzGY = x => 6840 - Math.sqrt(36e6 - (x - 960) ** 2);      // 작은 별의 땅 높이
const dzStars = (t, n = 70, seed = 1, y0 = -100, y1 = 1000) => Array.from({ length: n }, (_, i) => `<circle cx="${f1(-200 + stR(i, seed) * 2320)}" cy="${f1(y0 + stR(i, seed + 1) * (y1 - y0))}" r="${f1(1 + stR(i, seed + 2) * 2.2)}" fill="#DCE6FF" opacity="${f1(0.15 + 0.5 * Math.abs(Math.sin(t * (0.5 + stR(i, seed + 3)) + i)))}"/>`).join('');
const dzLetterbox = (k = 1, sh = 0) => k <= 0.01 ? '' : `<rect x="0" y="${f1(-130 * (1 - k) + sh)}" width="1920" height="130" fill="#000"/><rect x="0" y="${f1(950 + 130 * (1 - k) - sh)}" width="1920" height="130" fill="#000"/>`;

/* 자막 띠 너비는 자막과 같은 글꼴(명조 700 · 44px · 자간 1)로 잰다. 예전에는 고딕 900으로 재서 긴 줄의 양 끝 글자가 띠 밖으로 나갔다(월-E 편 v2, 2026-12-16) */
const _dzSubWc = {};
const dzSubW = s => { if (_dzSubWc[s] == null) { _gfCv.font = `700 44px ${emSerif}`; _dzSubWc[s] = _gfCv.measureText(s).width + s.length * 1; } return _dzSubWc[s]; };
/* ---------- 자막: 아래 띠(명조체). 경고창의 말(K)은 옅은 청록, 제로의 말은 살구색 ---------- */
function dzSubtitle(t) { const L = TL.lines || []; let l = null; for (const x of L) if (x.sub && t >= x.t0 - 0.1 && t <= x.t1 + 0.35) l = x;
  if (!l) return ''; const cues = roCues(l); let c = cues[0]; for (const q of cues) if (t >= q.t0 - 0.08) c = q;
  const fin = clamp((t - (l.t0 - 0.1)) / 0.25, 0, 1) * clamp((l.t1 + 0.35 - t) / 0.3, 0, 1), col = l.v === 'K' ? '#BFEFFF' : (l.v === 'Z' ? '#FFD9B8' : '#fff'), pw = Math.min(1880, dzSubW(c.text) + 70);
  return `<g data-qa="sub" opacity="${f1(fin)}"><rect x="${f1(960 - pw / 2)}" y="948" width="${f1(pw)}" height="74" rx="16" fill="${l.v === 'K' ? '#06131F' : '#0A0D18'}" opacity=".78"${l.v === 'K' ? ' stroke="#6FE3FF" stroke-width="3"' : ''}/><text x="960" y="1000" text-anchor="middle" font-family="${emSerif}" font-weight="700" font-size="44" fill="${col}" letter-spacing="1">${esc(c.text)}</text></g>`; }

/* ---------- 차가운 쪽: 경고창 ---------- */
function dzWin(cx, cy, w, h, title, inner, o = {}) { const col = o.col || '#6FE3FF', sc = o.sc == null ? 1 : o.sc, op = o.op == null ? 1 : o.op; if (sc <= 0.01 || op <= 0.01) return '';
  return `<g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${f1(o.rot || 0)}) scale(${f1(sc * 1000) / 1000})" opacity="${f1(op)}"><g transform="translate(${-w / 2} ${-h / 2})">` +
    `<rect x="-18" y="-18" width="${w + 36}" height="${h + 36}" rx="30" fill="${col}" opacity=".10"/><rect width="${w}" height="${h}" rx="16" fill="#071226" fill-opacity=".95" stroke="${col}" stroke-width="5"/>` +
    `<path d="M0 60 H${w}" stroke="${col}" stroke-width="3" opacity=".6"/>` + dzT(28, 42, title, 30, col, { a: 'start', w: 800 }) +
    [0, 1, 2].map(i => `<rect x="${w - 46 - i * 36}" y="20" width="22" height="22" rx="4" fill="none" stroke="${col}" stroke-width="3" opacity=".7"/>`).join('') + inner + `</g></g>`; }
function dzColdInner(t, W, H, T) { const col = '#BFEFFF'; let g = '';
  if (t < T.tProb) g += dzT(60, 150, '판정 중' + '.'.repeat(1 + Math.floor((t * 2.5) % 3)), 60, col, { a: 'start' }); else g += dzT(60, 150, '이길 확률', 56, col, { a: 'start' });
  if (t >= T.tProb && t < T.tZero) g += dzT(W / 2, 312, (100 * Math.pow(1 - prog(t, T.tProb, T.tZero), 2)).toFixed(2) + '%', 150, col, { w: 700 });
  if (t >= T.tZero) g += `<g transform="translate(${W / 2} 250) scale(${f1(gfBeat(t, T.tZero, 0.35, 3, 7) * 100) / 100})">${dzT(0, 62, '0.00%', 180, '#FF5A4A', { st: '#3A0606', sw: 14 })}</g>`;
  const p = t >= T.tZero ? 1 : prog(t, T.tApp + 0.3, T.tZero) * 0.96;
  g += `<rect x="60" y="356" width="${W - 120}" height="22" rx="11" fill="#12264A" stroke="#6FE3FF" stroke-width="3"/><rect x="60" y="356" width="${f1((W - 120) * p)}" height="22" rx="11" fill="${t >= T.tZero ? '#FF5A4A' : '#6FE3FF'}"/>`;
  if (t >= T.tDone) { const s = '계산 완료.'; g += dzT(60, 436, s.slice(0, Math.ceil(s.length * prog(t, T.tDone, T.tDone + 0.45))), 44, col, { a: 'start' }); }
  const ice = emE(t, T.tCold, T.tCold + 0.9);      // '차갑게': 창 아래에 고드름이 자란다
  if (ice > 0.01) for (let i = 0; i < 13; i++) { const x = 44 + i * 80 + stR(i, 5) * 20, len = (26 + 58 * stR(i, 6)) * ice; g += `<path d="M${f1(x - 13)} ${H} L${f1(x + 13)} ${H} L${f1(x)} ${f1(H + len)} Z" fill="#CFF4FF" stroke="#6FE3FF" stroke-width="3" stroke-linejoin="round" opacity=".9"/>`; }
  return g; }
const dzHud = k => k <= 0.01 ? '' : `<g transform="translate(1440 ${f1(150 - 40 * (1 - k))})" opacity="${f1(k)}"><rect width="400" height="110" rx="16" fill="#071226" fill-opacity=".95" stroke="#6FE3FF" stroke-width="4"/>${dzT(26, 70, '승률', 38, '#BFEFFF', { a: 'start', w: 800 })}${dzT(376, 82, '0.00%', 64, '#FF5A4A', { a: 'end' })}</g>`;
function dzSpaceBg(t) { return `<rect x="-400" y="-300" width="2720" height="1680" fill="url(#dzSpace)"/><ellipse cx="300" cy="300" rx="520" ry="200" fill="#5A4AC8" opacity=".12" filter="url(#dzBlur)"/>` + dzStars(t, 80, 11); }
function dzPlanet() { let g = `<circle cx="960" cy="6840" r="6000" fill="#1B2346" stroke="#4A5CA0" stroke-width="6"/>`;
  [[250, 44, 70], [1180, 60, 90], [1560, 36, 50], [700, 100, 60]].forEach(([x, dy, r]) => g += `<ellipse cx="${x}" cy="${f1(dzGY(x) + dy)}" rx="${r}" ry="${f1(r * 0.22)}" fill="#141A38" opacity=".8"/>`); return g; }

/* h1~h4: 우주의 경고창 → 보통 작품의 선택지 → 상식선을 넘는다 */
EM.dzcold = (t, lt, a) => { const s0 = emS0('dzcold'), L2 = emL1('h2'), L3 = emL1('h3'), L4 = emL1('h4');
  const T = { tApp: emAt('h1', '나타나', 0.55), tCold: emAt('h1', '차갑게', 0.72), tProb: emAt('h2', '확률', 0.28), tZero: dzAt('h2', ['0%', '영', '퍼센', '0'], 0.45), tDone: emAt('h2', '계산', 0.68) };
  const tMenu = L3.t0 - 0.3, tPlan = emAt('h3', '작전', 0.45), tRet = emAt('h3', '퇴각', 0.78), tTitle = dzAt('h4', ['천원', '그렌', '천'], 0.1), tLine = emAt('h4', '선을', 0.6), tCross = dzAt('h4', ['넘습', '넘'], 0.85), tLand = tCross + 0.42;
  const W = 1040, H = 470, wcx = 1220, wcy = 415, drop = A2.spring(t, T.tApp - 0.1, 2.4, 0.5), kH = emE(t, tMenu - 0.1, tMenu + 0.3);
  let g = dzSpaceBg(t) + dzPlanet();
  // 경고창의 빛
  g += `<circle cx="${wcx}" cy="${f1(wcy - 900 * (1 - drop))}" r="760" fill="url(#dzCyan)" opacity="${f1(0.55 * (1 - kH) * clamp(drop, 0, 1))}"/>`;
  // 제로(작은 별 위)
  const hop = clamp((t - (tCross - 0.08)) / 0.5, 0, 1), zx = lerp(440, 800, easeInOut(hop)) - 26 * dzBump(t, T.tApp, T.tApp + 0.2, 1e8, 1e9), air = 150 * 4 * hop * (1 - hop) + 46 * dzBump(t, T.tApp, T.tApp + 0.14, T.tApp + 0.16, T.tApp + 0.34), zy = dzGY(zx), zs = 0.62;
  const sq = A2.squash(t, tLand, 0.16, 0.3), ex = t < T.tApp ? 'z멍' : t < T.tZero ? 'z충격' : t < tMenu ? 'z멘붕' : t < tLine - 0.2 ? 'z의심' : t < tLand ? 'z결심' : 'z히죽';
  const look = t < T.tApp ? [0.5 * Math.sin((t - s0) * 1.6), -0.2] : t < tMenu ? [0.8, -0.7] : t < tLine - 0.2 ? [0.9, -0.3] : [0.7, 0];
  const pose = t >= tMenu + 0.3 && t < tLine - 0.2 ? '턱괴기' : t >= tLine - 0.2 ? A2.pose({ hL: [110, 330], hR: [290, 330] }) : (t >= T.tZero && t < tMenu ? A2.pose({ hL: [120, 250], hR: [280, 250] }) : A2.pose({}));
  g += shadow(zx, zy + 2, 70 * zs * (1 - air / 400), 0.3) + emZ({ t, seed: 4, x: zx, y: zy - air, s: zs, sx: sq[0], sy: sq[1], turn: t < T.tApp ? 0 : 0.35, look, ex: emEx(ex), pose, handL: t >= tLine - 0.2 ? 'fist' : null, handR: t >= tLine - 0.2 ? 'fist' : null });
  const [ax, ay] = gfAbove(zx, zy - air, zs, 0, -80);      // 감정 기호는 머리에서 조금 띄운다(머리 위를 덮지 않게)
  g += gfEmote(t, T.tApp + 0.08, ax, ay, 'bang', { hold: 0.9 }) + gfEmote(t, T.tZero + 0.2, ax, ay, 'gloom', { hold: 1.4 }) + gfEmote(t, tMenu + 0.5, ax, ay, 'dots', { hold: 1.6 }) + gfPuff(t, tLand, 800, dzGY(800), 1.1, '#AFC0FF');
  // 큰 경고창(위에서 쿵 내려온다 → h3에서 작은 표시로 줄어든다)
  if (kH < 0.99) g += dzWin(wcx + 300 * kH, wcy - 900 * (1 - drop) - 170 * kH, W, H, '우주 끝판왕의 선고', dzColdInner(t, W, H, T), { sc: 1 - 0.55 * kH, op: 1 - kH, rot: 2.5 * Math.sin((t - T.tApp) * 14) * Math.exp(-(t - T.tApp) * 5) * (t > T.tApp ? 1 : 0) });
  g += gfRing(t, T.tZero, wcx, wcy + 20, 120, 620, '#FF5A4A', 12, 0.5);
  // 보통 작품의 선택지
  const mk = gfIn(t, tMenu + 0.15), fall = clamp((t - (tLand + 0.12)) / 0.7, 0, 1), mx = 1230, my = 465, MW = 620, MH = 330;
  if (mk > 0.01 && fall < 1) { const row = t < tRet - 0.06 ? 0 : 1, cur = t >= tPlan - 0.12, sh = gfShake(t, tLand, 16, 0.3);
    let inner = [['작전', '신중하게'], ['퇴각', '비장하게']].map(([s, d], i) => { const y = 150 + i * 100, on = cur && row === i && fall <= 0;
      return `<rect x="24" y="${y - 44}" width="${MW - 48}" height="88" rx="14" fill="#6FE3FF" opacity="${on ? 0.2 : 0.05}"/>` + (on ? `<path d="M52 ${y - 22} L86 ${y} L52 ${y + 22} Z" fill="#FFE14A" transform="translate(${f1(5 * Math.sin(t * 9))} 0)"/>` : '') +
        dzT(120, y + 22, s, 62, on ? '#fff' : '#9FB4D8', { a: 'start' }) + dzT(MW - 50, y + 16, d, 36, on ? '#BFEFFF' : '#6F86B0', { a: 'end', w: 700 }) +
        (t > tLand ? `<path d="M40 ${y} H${MW - 40}" stroke="#FF5A4A" stroke-width="9" stroke-linecap="round" opacity="${f1(prog(t, tLand + i * 0.06, tLand + 0.1 + i * 0.06))}"/>` : ''); }).join('');
    g += dzWin(mx + sh[0], my + sh[1] + 1100 * fall * fall, MW, MH, '보통 작품의 선택지', inner, { sc: mk, rot: 16 * fall }); }
  // 상식선
  const lk = emE(t, tLine - 0.2, tLine + 0.15), lx = 640, ly = dzGY(lx), brk = clamp((t - tLand) / 0.6, 0, 1);
  if (lk > 0.01 && brk < 1) { let d = ''; for (let i = 0; i < 9; i++) { const y0 = ly - 6 - i * 44 * lk; d += `<path d="M${f1(lx + (i % 2 ? 1 : -1) * 90 * brk * stR(i, 2))} ${f1(y0 + 500 * brk * brk)} v${f1(-26 * lk)}" stroke="${brk > 0 ? '#FF5A4A' : '#FFE14A'}" stroke-width="10" stroke-linecap="round"/>`; }
    g += `<g opacity="${f1(1 - brk * brk)}">${d}<g transform="translate(${lx} ${f1(ly - 420 * lk + 500 * brk * brk)}) rotate(${f1(40 * brk)})"><rect x="-92" y="-36" width="184" height="72" rx="12" fill="#FFE14A" ${DZK(6)}/>${dzT(0, 16, '상식선', 44, '#141414')}</g></g>`; }
  const k = emE(t, s0, L2.t1) * (1 - emE(t, tMenu - 0.2, tMenu + 0.5)), s1 = gfShake(t, T.tApp + 0.1, 16, 0.35), s2 = gfShake(t, T.tZero, 12, 0.3), s3 = gfShake(t, tLand, 8, 0.25);
  // 화면 밖 표시: 위아래 검은 띠(영화처럼 진지하게) · 작품 이름 · 줄어든 승률
  const tk = gfIn(t, tTitle - 0.1), endSh = t > L4.t1 ? 7 * Math.sin(t * 60) * prog(t, L4.t1, L4.t1 + 0.4) : 0;
  let over = dzLetterbox(1, endSh) + dzHud(kH);
  if (tk > 0.01) over += `<g transform="translate(70 152) scale(${f1(tk * 100) / 100})"><rect width="${f1(gfTextW('『천원돌파 그렌라간』', 46) + 60)}" height="112" rx="16" fill="#071226" fill-opacity=".92" stroke="#FFE14A" stroke-width="4"/>${dzT(30, 40, '오늘의 작품', 28, '#FFE14A', { a: 'start', w: 800 })}${dzT(30, 90, '『천원돌파 그렌라간』', 46, '#fff', { a: 'start', serif: 1, w: 700 })}</g>`;
  return { g, over, cam: [lerp(960, 1010, k) + s1[0] + s2[0] + s3[0], lerp(540, 528, k) + s1[1] + s2[1] + s3[1], lerp(1, 1.06, k)] }; };

/* ---------- 뜨거운 쪽 ---------- */
function dzGalaxy(x, y, r, t, o = {}) { const tilt = o.tilt == null ? 0.36 : o.tilt, sp = o.spin == null ? t * 1.2 : o.spin; let arms = '';
  for (let a2 = 0; a2 < 2; a2++) for (let i = 0; i < 26; i++) { const k = i / 25, th = sp + a2 * Math.PI + k * 4.4, rr = r * (0.12 + 0.88 * k);
    arms += `<circle cx="${f1(Math.cos(th) * rr)}" cy="${f1(Math.sin(th) * rr)}" r="${f1(r * (0.085 - 0.05 * k))}" fill="${i % 3 ? '#FFF3C4' : '#BFE4FF'}" opacity="${f1(0.95 - 0.5 * k)}"/>`; }
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(o.rot || 0)}) scale(1 ${tilt})" opacity="${f1(o.op == null ? 1 : o.op)}"><circle r="${f1(r * 1.15)}" fill="url(#dzGalG)"/>${arms}<circle r="${f1(r * 0.2)}" fill="#FFFBE8"/></g>`; }
// 평범한 전동 드릴. 손잡이 가운데가 원점, 날은 오른쪽. spin = 날의 줄무늬가 흐른 정도
function dzDrill(s = 1, spin = 0) { const K = DZK(5); let bit = '';
  for (let i = 0; i < 5; i++) { const ph = ((i / 5 + spin) % 1 + 1) % 1, bx = 96 + ph * 70; bit += `<path d="M${f1(bx)} -46 L${f1(bx + 10)} -32" stroke="#141414" stroke-width="4" stroke-linecap="round" opacity="${f1(Math.sin(ph * Math.PI))}"/>`; }
  return `<g transform="scale(${s})"><path d="M-16 -18 L-10 44 Q-8 54 6 54 L22 54 Q30 54 28 44 L20 -18 Z" fill="#2B2F3A" ${K}/><rect x="-10" y="48" width="48" height="22" rx="6" fill="#3A4050" ${K}/>` +
    `<path d="M-34 -62 H52 Q66 -62 70 -52 L70 -26 Q66 -16 52 -16 H-34 Q-48 -16 -48 -39 Q-48 -62 -34 -62 Z" fill="#F2B72E" ${K}/><path d="M70 -52 L92 -48 V-30 L70 -26 Z" fill="#555C6E" ${K}/>` +
    `<path d="M92 -45 H166 L182 -39 L166 -33 H92 Z" fill="#C9D2E0" ${K}/>${bit}<path d="M-30 -50 H30" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/></g>`; }
function dzFlame(x, y, s, t) { let g = ''; [[-150, 300], [-78, 420], [0, 520], [78, 430], [150, 310]].forEach(([dx, h], i) => { const hh = h * s * (0.86 + 0.14 * Math.sin(t * 11 + i * 1.7)), w = 78 * s, sw = 20 * s * Math.sin(t * 7 + i);
    g += `<path d="M${f1(x + dx * s - w)} ${y} Q${f1(x + dx * s - w * 1.25)} ${f1(y - hh * 0.5)} ${f1(x + dx * s + sw)} ${f1(y - hh)} Q${f1(x + dx * s + w * 1.25)} ${f1(y - hh * 0.5)} ${f1(x + dx * s + w)} ${y} Z" fill="#E5351F" opacity=".85"/>` +
      `<path d="M${f1(x + dx * s - w * 0.5)} ${y} Q${f1(x + dx * s - w * 0.7)} ${f1(y - hh * 0.3)} ${f1(x + dx * s + sw * 0.6)} ${f1(y - hh * 0.62)} Q${f1(x + dx * s + w * 0.7)} ${f1(y - hh * 0.3)} ${f1(x + dx * s + w * 0.5)} ${y} Z" fill="#FFE27A" opacity=".85"/>`; }); return g; }
const dzEmbers = (t, n = 26) => Array.from({ length: n }, (_, i) => `<circle cx="${f1(stR(i, 41) * 1920 + 30 * Math.sin(t * 2 + i))}" cy="${f1(1000 - ((t * 150 * (0.5 + stR(i, 42)) + stR(i, 43) * 1100) % 1100))}" r="${f1(3 + stR(i, 44) * 5)}" fill="#FFE27A" opacity=".7"/>`).join('');
// 붓글씨(굵은 명조에 거친 붓 효과). 글꼴을 내려받지 않고 낸 효과다
const dzBrush = (x, y, s, fs, fill, o = {}) => `<g filter="url(#dzBrush)"><text x="${f1(x)}" y="${f1(y)}" text-anchor="${o.a || 'middle'}" font-family="${emSerif}" font-weight="900" font-size="${fs}" fill="${fill}"${o.st ? ` stroke="${o.st}" stroke-width="${o.sw || f1(fs * 0.09)}" stroke-linejoin="round" paint-order="stroke"` : ''}>${esc(s)}</text></g>`;

/* h5~h6: 이성을 걷어차고 · 불가능에서 '불'을 날리고 · 은하를 던지고 · 드릴로 0을 뚫는다 */
EM.dzhot = (t, lt, a) => { const s0 = emS0('dzhot'), L5 = emL1('h5'), L6 = emL1('h6'), zx = 560, zy = 900, zs = 1.05, HW = h => [zx + (h[0] - 200) * zs, zy + (h[1] - 560) * zs];
  const tKick = dzAt('h5', ['걷어', '거더', '걷'], 0.12) + 0.3, tImp = emAt('h5', '불가능', 0.4), tPoss = dzAt('h5', ['가능하게', '하게'], 0.56), tWay = emAt('h5', '방식', 0.86);
  const tGal = emAt('h6', '은하', 0.25), tShur = emAt('h6', '수리검', 0.38), tThrow = dzAt('h6', ['던지', '집어'], 0.48), tHit = tThrow + 0.34, tZeroP = dzAt('h6', ['0%', '영', '퍼센', '0'], 0.66), tDrill = emAt('h6', '드릴', 0.76), tGo = dzAt('h6', ['뚫어', '뚫'], 0.86), tThru = tGo + 0.3, tNum = tThru + 0.55, tBoom = tThru + 1.05;
  const k6 = emE(t, L6.t0 - 0.3, L6.t0 + 0.2), out5 = 1 - k6;
  let g = `<rect x="-400" y="-300" width="2720" height="1680" fill="url(#dzHot)"/>` + (k6 > 0 ? `<g opacity="${f1(k6)}"><rect x="-400" y="-300" width="2720" height="1680" fill="url(#dzHotSky)"/>${dzStars(t, 46, 21, -80, 430)}</g>` : '');
  g += emFocus(t, zx, zy - 380, 330, 1500, '#FFF3C4', 0.34 - 0.16 * k6, 26) + dzEmbers(t) + `<rect x="-400" y="900" width="2720" height="500" fill="#3A0810"/><path d="M-400 900 H2320" stroke="#141414" stroke-width="6"/>`;
  // 과녁이 될 경고창(h6)
  const WX = 1480, WY = 262, WW = 600, WH = 300, wk = gfIn(t, L6.t0 + 0.05), gone = clamp((t - tBoom) / 0.3, 0, 1);
  if (wk > 0.01 && gone < 1) { const hitK = t > tHit ? 1 : 0, wob = t > tHit ? 5 * Math.sin((t - tHit) * 30) * Math.exp(-(t - tHit) * 4) : 0, col = t >= tNum ? '#FFE14A' : (t >= tThru ? '#FF5A4A' : '#6FE3FF');
    let inner = dzT(40, 112, '승률', 40, '#BFEFFF', { a: 'start', w: 800 });
    if (t < tThru) { const gl = hitK && Math.floor(t * 14) % 3 === 0; inner += `<g transform="translate(300 215) scale(${f1(gfBeat(t, tZeroP, 0.22, 3, 6) * 100) / 100})">${dzT(gl ? 6 : 0, 44, gl ? '0.0?%' : '0.00%', 124, '#FF5A4A')}</g>` + (t > tZeroP ? `<circle cx="168" cy="215" r="${f1(70 + 6 * Math.sin(t * 12))}" fill="none" stroke="#FFE14A" stroke-width="7" stroke-dasharray="26 16" transform="rotate(${f1(t * 90)} 168 215)"/>` : ''); }
    else if (t < tNum) inner += dzT(262, 210, 'ERROR', 84, '#FF5A4A', { a: 'start' }) + dzT(264, 258, '물리법칙 무시됨', 32, '#FFC9BE', { a: 'start', w: 800 });
    else inner += `<g transform="translate(262 236) scale(${f1(gfBeat(t, tNum, 0.3, 3, 7) * 100) / 100})">${dzT(0, 0, '99999%', 72, '#FFE14A', { a: 'start' })}</g>`;
    if (hitK) inner += [[300, 62, 420, 150], [300, 62, 250, 120], [560, 300, 470, 190], [40, 240, 110, 200]].map(([x0, y0, x1, y1]) => `<path d="M${x0} ${y0} L${(x0 + x1) / 2 + 14} ${(y0 + y1) / 2 - 10} L${x1} ${y1}" fill="none" stroke="#DFF8FF" stroke-width="4" stroke-linejoin="round" opacity=".85"/>`).join('');
    if (t >= tThru) { let d = ''; for (let i = 0; i < 14; i++) { const an = i / 14 * 6.283, r = 58 + 20 * stR(i, 9); d += `${i ? 'L' : 'M'}${f1(168 + Math.cos(an) * r)} ${f1(215 + Math.sin(an) * r)}`; }
      inner += `<path d="${d}Z" fill="#0A0A22" stroke="#DFF8FF" stroke-width="5" stroke-linejoin="round"/>` + [0.4, 1.5, 2.6, 3.9, 5.2].map(an => `<path d="M${f1(168 + Math.cos(an) * 76)} ${f1(215 + Math.sin(an) * 76)} L${f1(168 + Math.cos(an + 0.1) * 122)} ${f1(215 + Math.sin(an + 0.1) * 122)}" stroke="#DFF8FF" stroke-width="4" stroke-linecap="round" opacity=".8"/>`).join(''); }
    g += dzWin(WX, WY, WW, WH, '끝판왕의 계산', inner, { sc: wk * (1 + 0.3 * gone), op: 1 - gone, rot: wob + (t > tHit ? 4 : 0), col }); }
  if (t >= tBoom) { const u = clamp((t - tBoom) / 0.7, 0, 1); for (let i = 0; i < 10; i++) { const an = i / 10 * 6.283 + 0.3, r = 60 + 620 * easeOut(u); g += `<path d="M-26 -18 L30 0 L-14 24 Z" fill="#6FE3FF" stroke="#DFF8FF" stroke-width="3" opacity="${f1(1 - u)}" transform="translate(${f1(WX + Math.cos(an) * r)} ${f1(WY + Math.sin(an) * r + 300 * u * u)}) rotate(${f1(i * 47 + u * 400)})"/>`; }
    g += gfStarBurst(t, tBoom, WX, WY, { n: 9, d: 0.6 }); }
  // '이성' 상자: 발로 차서 별이 된다
  const kb = clamp((t - (tKick + 0.03)) / 0.6, 0, 1), bx = 800 + 1300 * kb, by = 835 - 1000 * kb + 260 * kb * kb, bk = gfIn(t, s0 + 0.2);
  let boxG = ''; if (kb < 1 && out5 > 0.01) boxG = `<g transform="translate(${f1(bx)} ${f1(by)}) rotate(${f1(600 * kb)}) scale(${f1(bk * (1 - 0.5 * kb) * 100) / 100})" opacity="${f1(out5)}"><rect x="-82" y="-65" width="164" height="130" rx="14" fill="#9DB6E8" ${DZK(7)}/><path d="M-82 -30 H82" stroke="#141414" stroke-width="4" opacity=".35"/>${dzT(0, 30, '이성', 66, '#16213F')}</g>`;
  g += gfStarBurst(t, tKick + 0.03, 730, 840, { n: 6, d: 0.35 }) + gfTwinkle(t, 1840, 110, t > tKick + 0.6 && t < tKick + 1.3 ? 34 * Math.sin((t - tKick - 0.6) / 0.7 * Math.PI) : 0, 3, '#fff');
  // 붓글씨 '불가능' → 기합으로 '불'이 날아간다 → '가능'
  if (t >= tImp - 0.1 && out5 > 0.01) { const ik = gfIn(t, tImp - 0.1, 3, 0.5), fly = clamp((t - (tPoss + 0.14)) / 0.5, 0, 1), sl = emE(t, tPoss + 0.25, tPoss + 0.55), gold = t > tPoss + 0.14, bt = gfBeat(t, tPoss + 0.55, 0.2, 3, 7);
    g += `<g opacity="${f1(out5)}">` + (fly < 1 ? `<g transform="translate(${f1(1170 + 260 * fly)} ${f1(470 - 900 * fly)}) rotate(${f1(500 * fly)}) scale(${f1(ik * 100) / 100})">${dzBrush(0, 60, '불', 176, '#1B0B0B', { st: '#FFF3D0' })}</g>` : '') +
      `<g transform="translate(${f1(1425 - 85 * sl)} 470) scale(${f1(ik * bt * 100) / 100})">${dzBrush(0, 60, '가능', 176, gold ? '#FFE14A' : '#1B0B0B', { st: gold ? '#3A0A06' : '#FFF3D0' })}</g></g>`;
    g += gfRing(t, tPoss + 0.02, lerp(770, 1170, clamp((t - tPoss) / 0.14, 0, 1)), lerp(575, 470, clamp((t - tPoss) / 0.14, 0, 1)), 30, 150, '#fff', 12, 0.3) + gfStarBurst(t, tPoss + 0.14, 1170, 470, { n: 8, d: 0.4 }); }
  if (t >= tWay - 0.05 && out5 > 0.01) g += `<g opacity="${f1(out5)}" transform="translate(1340 720) rotate(-7) scale(${f1((1 + 1.4 * (1 - clamp((t - tWay + 0.05) / 0.14, 0, 1))) * 100) / 100})"><rect x="-190" y="-96" width="380" height="176" rx="18" fill="#FFF3D0" fill-opacity=".9" stroke="#C8201B" stroke-width="14"/>${dzT(0, 52, '근성', 150, '#C8201B', { serif: 1 })}</g>`;
  // 제로
  const kick = dzBump(t, tKick - 0.14, tKick, tKick + 0.1, tKick + 0.42), punch = dzBump(t, tPoss - 0.1, tPoss, tPoss + 0.35, tPoss + 0.6);
  const gHold = t >= tGal - 0.05 && t < tThrow + 0.02, wind = dzBump(t, tShur - 0.1, tThrow - 0.16, tThrow - 0.1, tThrow + 0.02), rel = dzBump(t, tThrow - 0.06, tThrow + 0.04, tDrill - 0.5, tDrill - 0.25);
  const hasDrill = t >= tDrill - 0.2, crouch = dzBump(t, tGo - 0.28, tGo - 0.1, tGo - 0.06, tGo), fl = clamp((t - tGo) / 0.5, 0, 1);
  let hR = [305 + 35 * punch, 300 - 50 * punch], hL = [95, 300];
  if (t >= tGal - 0.3) hR = [lerp(lerp(330, 306, wind), 340, rel), lerp(lerp(190, 345, wind), 215, rel)];      // 감아 돌릴 때 팔을 오른쪽 아래로 뺀다(은하가 얼굴 앞을 지나가지 않게)
  if (hasDrill) hR = [310, 285];
  const hw = HW(hR), spin = t * 1.5 + (t > tShur ? (t - tShur) * 14 : 0);
  // 은하: 하늘에서 내려와 손에 잡힌다 → 감아 돌린다 → 날아가 창에 박힌다
  let gal = '';
  if (t >= tGal - 0.35 && t < tHit) { let gx, gy, gr = 170;
    if (t < tGal - 0.05) { const u = easeInOut((t - (tGal - 0.35)) / 0.3); gx = lerp(1080, hw[0] + 150, u); gy = lerp(-120, hw[1] - 34, u); gr = lerp(70, 170, u); }
    else if (t < tThrow + 0.02) { gx = hw[0] + 150; gy = hw[1] - 34; }
    else { const u = clamp((t - (tThrow + 0.02)) / (tHit - tThrow - 0.02), 0, 1), p0 = HW([340, 215]); gx = lerp(p0[0] + 150, WX, u); gy = lerp(p0[1] - 34, WY, u) - 70 * Math.sin(u * Math.PI); gr = lerp(170, 120, u);
      for (let i = 3; i >= 1; i--) { const v = Math.max(0, u - i * 0.07); gal += dzGalaxy(lerp(p0[0] + 150, WX, v), lerp(p0[1] - 34, WY, v) - 70 * Math.sin(v * Math.PI), gr, t, { spin: spin - i * 0.8, op: 0.22 }); } }
    gal += dzGalaxy(gx, gy, gr, t, { spin }); }
  const galBack = t < tGal - 0.05;      // 내려오는 동안은 제로 뒤, 잡은 뒤로는 앞
  if (galBack) g += gal;
  g += gfStarBurst(t, tHit, WX, WY, { n: 12, d: 0.5 }) + gfRing(t, tHit, WX, WY, 40, 360, '#FFF3C4', 14, 0.4);
  if (fl <= 0) { const pose = A2.pose({ hL: hasDrill ? [150, 330] : hL, hR, fR: [240 + 110 * kick, 534 - 96 * kick, -30 * kick], dy: 46 * crouch, reach: { R: 1.15 } });
    g += dzFlame(zx, zy, 1 - 0.25 * k6, t) + shadow(zx, zy + 2, 76, 0.35) + emZ({ t, seed: 5, x: zx, y: zy, s: zs, rot: -5 * kick - 9 * wind + 6 * rel, turn: 0.35, look: hasDrill || k6 > 0.5 ? [0.8, -0.6] : [0.6, -0.1], ex: emEx(t > tGal - 0.3 && t < tShur ? 'z반짝' : 'z버럭'), pose, handL: 'fist', handR: hasDrill ? 'grip' : (gHold ? 'grip' : 'fist'),
      holdR: hasDrill ? `<g transform="rotate(-38) scale(${f1(gfIn(t, tDrill - 0.2) * 100) / 100})">${dzDrill(0.78, t * 6)}</g>` : null }); }
  else { const px = lerp(zx, 2260, fl), py = lerp(zy - 270, -70, fl), pose = A2.pose({ hL: [168, 168], hR: [236, 150], reach: { L: 1.3, R: 1.3 }, fL: [176, 548], fR: [224, 548] });
    g += (fl >= 1 ? '' : [1, 2, 3, 4].map(i => `<path d="M${f1(px - 150 - i * 60)} ${f1(py + 62 + i * 25 + (i % 2) * 40)} l-${180 + i * 30} ${f1((180 + i * 30) * 0.42)}" stroke="#FFF3C4" stroke-width="${10 - i}" stroke-linecap="round" opacity=".7"/>`).join('')) +
      `<g transform="translate(${f1(px)} ${f1(py)}) rotate(66) translate(0 ${f1(270 * zs)})">${emZ({ t, seed: 5, x: 0, y: 0, s: zs, still: true, look: [0, -0.8], ex: emEx('z버럭'), pose, handL: 'grip', handR: 'grip', holdR: `<g transform="rotate(-90)">${dzDrill(0.78, t * 9)}</g>` })}</g>`; }
  if (!galBack) g += gal;
  g += boxG;      // '이성' 상자는 불꽃 · 제로보다 앞(차는 발이 상자 모서리에 닿는다)
  g += emWord(t, tGal + 0.05, 860, 330, '은하 획득!', { size: 54, hold: 0.9 }) + (fl <= 0 ? emWord(t, tDrill - 0.1, 950, 400, '드릴 장착!', { size: 54, hold: 0.7, col: '#FFF3C4' }) : '') + gfStarBurst(t, tThru, WX - 132, WY + 65, { n: 10, d: 0.5 });
  const sh = [gfShake(t, tKick + 0.03, 12, 0.25), gfShake(t, tPoss + 0.14, 12, 0.25), gfShake(t, tWay, 18, 0.3), gfShake(t, tHit, 16, 0.3), gfShake(t, tThru, 22, 0.35), gfShake(t, tBoom, 14, 0.3)].reduce((p, q) => [p[0] + q[0], p[1] + q[1]], [0, 0]);
  const flash = Math.max(dzBump(t, s0, s0 + 0.04, s0 + 0.06, s0 + 0.3), 0.8 * dzBump(t, tThru - 0.02, tThru + 0.02, tThru + 0.04, tThru + 0.3));
  return { g, over: flash > 0.01 ? `<rect width="1920" height="1080" fill="#fff" opacity="${f1(flash * 0.85)}"/>` : '', cam: [lerp(900, 960, k6) + sh[0], lerp(560, 540, k6) + sh[1], lerp(1.1, 1.0, k6)] }; };
