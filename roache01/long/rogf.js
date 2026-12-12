/* 형벌편(현실 10분, 체감 1,000년) — 공통 도우미 + 훅(h0 ~ h8). emgf.js · emgf2.js · emfx.js(경험 기계 편 도우미) 다음에 읽는다. 전개는 rogf2.js.
   - AI 그림 판은 아래 층: 장면이 { plates: [{ k, op, d, kb }] }를 돌려준다. d = 장면 카메라를 따라가는 정도(기본 1), kb = 판만의 움직임 [cx, cy, z].
     벡터가 판의 자리(탁자 · 창)에 붙는 장면은 d 1 + 장면 카메라, 카드 장면은 d 0 + kb.
   - 한 편을 꿰는 표시: 오른쪽 위 이중 시계 roHUD(현실 mm:ss / 체감 N년). 둘은 늘 같은 비율로 간다(1분 = 100년).
   - 흉악범은 실존 인물이 아닌 줄무늬 옷 막대 인물(눈가에 전등 그늘). 손가락으로 누르는 장면 없음. */
E['z무표정'] = Object.assign({}, E['기본'], { bL: [140, 152, 163, 151, 186, 153], bR: [214, 153, 237, 151, 260, 152], mouth: 'M188 234 L212 234', mouthFill: 'none' });
E['z진지'] = Object.assign({}, E['기본'], { bL: [140, 140, 163, 147, 188, 158], bR: [212, 158, 237, 147, 260, 140], mouth: 'M187 238 Q200 235 213 238', mouthFill: 'none' });
E['ro흉악'] = { eyeL: ell(165, 190, 10, 5), eyeR: ell(235, 190, 10, 5), eyeFill: '#FFF3C8', eyeSW: 0, bL: [138, 152, 164, 162, 190, 174], bR: [210, 174, 236, 162, 262, 152], mouth: 'M176 238 Q206 250 230 230', mouthFill: 'none' };
E['ro공허'] = { eyeL: ell(165, 190, 3.5, 3.5), eyeR: ell(235, 190, 3.5, 3.5), eyeFill: INK, eyeSW: 0, whites: true, bL: [142, 140, 164, 134, 186, 140], bR: [214, 140, 236, 134, 258, 140], mouth: ell(200, 240, 9, 6), mouthFill: '#3A2A30' };

const roDefs = () => `<radialGradient id="roVig"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></radialGradient>
<radialGradient id="roCyan"><stop offset="0" stop-color="#7FF0FF" stop-opacity=".9"/><stop offset="1" stop-color="#7FF0FF" stop-opacity="0"/></radialGradient>
<radialGradient id="roRed"><stop offset="0" stop-color="#FF5A4A" stop-opacity=".8"/><stop offset="1" stop-color="#FF5A4A" stop-opacity="0"/></radialGradient>
<linearGradient id="roShade" gradientUnits="userSpaceOnUse" x1="0" y1="96" x2="0" y2="228"><stop offset="0" stop-color="#12161F" stop-opacity=".96"/><stop offset=".74" stop-color="#12161F" stop-opacity=".88"/><stop offset="1" stop-color="#12161F" stop-opacity="0"/></linearGradient>
<radialGradient id="roFlame"><stop offset="0" stop-color="#FFB04A" stop-opacity=".85"/><stop offset=".5" stop-color="#FF6A2A" stop-opacity=".4"/><stop offset="1" stop-color="#FF6A2A" stop-opacity="0"/></radialGradient>
<radialGradient id="roGold"><stop offset="0" stop-color="#FFD84A" stop-opacity=".8"/><stop offset="1" stop-color="#FFD84A" stop-opacity="0"/></radialGradient>
<radialGradient id="roDarkR"><stop offset="0" stop-color="#04060B" stop-opacity=".96"/><stop offset=".62" stop-color="#04060B" stop-opacity=".9"/><stop offset="1" stop-color="#04060B" stop-opacity="0"/></radialGradient>
<linearGradient id="roBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8F2FF" stop-opacity=".5"/><stop offset="1" stop-color="#E8F2FF" stop-opacity="0"/></linearGradient>
<pattern id="roDots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="2.6" fill="#141414" opacity=".16"/></pattern>
<pattern id="roStripe" width="60" height="44" patternUnits="userSpaceOnUse"><rect width="60" height="44" fill="#D9DEE6"/><rect y="2" width="60" height="20" fill="#4A5262"/></pattern>
<filter id="roRim" x="-20%" y="-20%" width="140%" height="140%"><feOffset in="SourceAlpha" dx="5" dy="12" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="edge"/><feFlood flood-color="#9FB8FF" flood-opacity=".95"/><feComposite in2="edge" operator="in" result="rim"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="rim"/></feMerge></filter>
<filter id="roGray" x="-10%" y="-10%" width="120%" height="120%"><feColorMatrix type="saturate" values="0.05"/></filter>
<filter id="roAsh" x="-10%" y="-10%" width="120%" height="120%"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope="0.6"/><feFuncG type="linear" slope="0.6"/><feFuncB type="linear" slope="0.63"/></feComponentTransfer></filter>
<filter id="roSoft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>`;
const roVig = (op = 1) => `<rect x="-400" y="-300" width="2720" height="1680" fill="url(#roVig)" opacity="${f1(op * 100) / 100}"/>`;
const roIndex = s => emIndex(s);
const roFit = (cx, cy, z) => [clamp(cx, 960 / z, 1920 - 960 / z), clamp(cy, 540 / z, 1080 - 540 / z), z];   // 판 밖이 보이지 않게 카메라 가운데를 가둔다
const roShot = (t, shots, push) => { const c = emShots(t, shots, push); return roFit(c[0], c[1], c[2]); };
const roTri = (t, a, b, c) => t <= a || t >= c ? 0 : (t < b ? (t - a) / (b - a) : (c - t) / (c - b));     // 0 → 1 → 0

/* ---------- 자막: 아래 띠(명조체). 질문 줄(q)은 위쪽 가운데. 핵심 숫자(10분 · 1,000년)만 노랗게 ---------- */
const roHL = s => esc(s).replace(/(1,000년|10분)/g, '<tspan fill="#FFD84A">$1</tspan>');
// 끊는 곳은 대사 목록의 br(그 말 뒤에서 끊음), 없으면 글자 수로. 칸이 바뀌는 시각은 낱말 시각(글자 수 비율로 짝지음)에 맞춘다
function roCues(l) { if (l._rc) return l._rc; const br = l.args && l.args.br; let parts = [];
  if (br) { let rest = l.sub; for (const b of br) { const i = rest.indexOf(b); if (i < 0) continue; parts.push(rest.slice(0, i + b.length).trim()); rest = rest.slice(i + b.length); } if (rest.trim()) parts.push(rest.trim()); }
  else parts = cuesOf(l).map(c => c.text);
  const nz = s => s.replace(/[\s,.?!'"]/g, '').length, tot = nz(l.sub) || 1, W = l.words || [], wt = W.reduce((n, w) => n + nz(w.w), 0) || 1, out = []; let acc = 0;
  for (const p of parts) { const f = acc / tot; let t0 = l.t0 + (l.t1 - l.t0) * f;
    if (acc > 0 && W.length) { let c = 0; for (const w of W) { if (c / wt >= f - 0.015) { t0 = l.t0 + w.t; break; } c += nz(w.w); } }
    out.push({ text: p, t0: acc === 0 ? l.t0 : t0 }); acc += nz(p); }
  return (l._rc = out); }
function roSubtitle(t) { const L = TL.lines || []; let l = null; for (const x of L) if (x.sub && t >= x.t0 - 0.1 && t <= x.t1 + (x.args && x.args.qc ? 0.6 : 0.35)) l = x;
  if (!l) return ''; const cues = roCues(l); let c = cues[0]; for (const q of cues) if (t >= q.t0 - 0.08) c = q;
  const fin = clamp((t - (l.t0 - 0.1)) / 0.25, 0, 1) * clamp((l.t1 + 0.35 - t) / 0.3, 0, 1);
  if (l.args && l.args.q) { const lines = cues.map(q => q.text), c0 = l.args.qc, cy = c0 ? 520 : 150, fs = c0 ? 84 : 54, lh = c0 ? 124 : 78, fq = c0 ? clamp((t - (l.t0 - 0.1)) / 0.7, 0, 1) * clamp((l.t1 + 0.6 - t) / 0.4, 0, 1) : fin;
    return `<g opacity="${f1(fq)}">${lines.map((s, i) => `<text x="${l.args.qx || 960}" y="${f1(cy + (i - (lines.length - 1) / 2) * lh)}" text-anchor="middle" font-family="${emSerif}" font-weight="700" font-size="${fs}" fill="#fff" stroke="#000" stroke-opacity=".6" stroke-width="10" paint-order="stroke" letter-spacing="${c0 ? 4 : 2}">${roHL(s)}</text>`).join('')}</g>`; }
  const col = l.v === 'Z' ? '#FFD9B8' : '#fff', pw = Math.min(1760, gfTextW(c.text, 44) + 70);
  return `<g opacity="${f1(fin)}"><rect x="${f1(960 - pw / 2)}" y="948" width="${f1(pw)}" height="74" rx="16" fill="#0A0D18" opacity=".66"/><text x="960" y="1000" text-anchor="middle" font-family="${emSerif}" font-weight="700" font-size="44" fill="${col}" stroke="#000" stroke-opacity=".7" stroke-width="7" paint-order="stroke">${roHL(c.text)}</text></g>`; }

/* ---------- 이중 시계(현실 / 체감): 화면 오른쪽 위, 카메라 밖 ---------- */
const roMMSS = s => { s = clamp(s, 0, 600); const m = Math.floor(s / 60), x = Math.floor(s % 60); return `${String(m).padStart(2, '0')}:${String(x).padStart(2, '0')}`; };
const roYears = y => Math.round(clamp(y, 0, 1000)).toLocaleString('en-US');
function roHUD(t, o = {}) { const k = o.k == null ? 1 : o.k; if (k <= 0.01) return ''; const real = clamp(o.real || 0, 0, 600), felt = clamp(o.felt || 0, 0, 1000), hot = clamp((felt - 800) / 200, 0, 1), x = 1452, y = 34;
  const pie = real / 600, an = pie * Math.PI * 2, wedge = pie >= 0.999 ? `<circle r="20" fill="#7FF0FF"/>` : (pie > 0.002 ? `<path d="M0 0 L0 -20 A20 20 0 ${pie > 0.5 ? 1 : 0} 1 ${f1(20 * Math.sin(an))} ${f1(-20 * Math.cos(an))} Z" fill="#7FF0FF"/>` : '');
  const jit = o.fast ? Math.sin(t * 61) * 1.6 : 0, fcol = gfMix('#FFD84A', '#FF5A4A', hot), spin = o.fast ? (t * 420) % 360 : (o.rew ? -(t * 420) % 360 : 0), fs = 50 + 6 * hot;
  return `<g opacity="${f1(k)}" transform="translate(${x} ${f1(y - 46 * (1 - k))})"><rect width="436" height="186" rx="24" fill="#0A0D18" fill-opacity=".84" stroke="${o.rew ? '#7FF0FF' : '#3A4670'}" stroke-width="4"/>` +
    `<path d="M24 94 H412" stroke="#2A3458" stroke-width="3"/>` +
    `<g transform="translate(50 52)"><circle r="24" fill="#16203A" stroke="#E8EEF6" stroke-width="5"/>${wedge}<path d="M-7 -31 H7" stroke="#E8EEF6" stroke-width="6" stroke-linecap="round"/></g>` +
    `<text x="90" y="66" font-family="${FONT}" font-weight="800" font-size="32" fill="#AFC0E0">현실</text><text x="414" y="70" text-anchor="end" font-family="${FONT}" font-weight="900" font-size="50" fill="#fff" letter-spacing="2">${roMMSS(real)}</text>` +
    `<g transform="translate(50 138) rotate(${f1(spin)})"><path d="M-15 -21 H15 L3 0 L15 21 H-15 L-3 0 Z" fill="#FFE9A0" stroke="#141414" stroke-width="4" stroke-linejoin="round"/></g>` +
    `<text x="90" y="152" font-family="${FONT}" font-weight="800" font-size="32" fill="#FFB8A0">체감</text><text x="${f1(414 + jit)}" y="${f1(157 + 2 * hot)}" text-anchor="end" font-family="${FONT}" font-weight="900" font-size="${f1(fs)}" fill="${fcol}">${roYears(felt)}년</text>` +
    (o.rew ? `<text x="218" y="232" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="36" fill="#7FF0FF" stroke="#000" stroke-width="7" paint-order="stroke" opacity="${f1(0.65 + 0.35 * Math.sin(t * 20))}">◀◀ 같은 10분</text>` : '') + `</g>`; }

/* ---------- 카드 · 도장 · 소품 ---------- */
// 게임 카드: 가운데 기준. o = { k(튀어나옴 0~1), sc(크기), rot, bg, col(제목 색), fs, op }
function roCard(x, y, w, h, title, inner, o = {}) { const k = o.k == null ? 1 : o.k; if (k <= 0) return ''; const sc = easeOutBack(clamp(k, 0, 1)) * (o.sc == null ? 1 : o.sc);
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(o.rot || 0)}) scale(${f1(sc * 1000) / 1000})" opacity="${f1(o.op == null ? 1 : o.op)}"><rect x="${-w / 2 + 10}" y="${-h / 2 + 12}" width="${w}" height="${h}" rx="26" fill="#000" opacity=".3"/>` +
    `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="26" fill="${o.bg || '#FFF8EA'}" ${emK(7)}/>${inner}` + (title ? `<text x="0" y="${h / 2 - 34}" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="${o.fs || 52}" fill="${o.col || '#1E2A4A'}">${esc(title)}</text>` : '') + `</g>`; }
const roX = (x, y, s, k) => k <= 0 ? '' : `<g data-qa="cover" transform="translate(${f1(x)} ${f1(y)}) scale(${f1((1 + 1.4 * (1 - clamp(k * 2.5, 0, 1))) * s * 100) / 100}) rotate(-8)" opacity="${f1(clamp(k * 2.5, 0, 1))}"><path d="M-90 -90 L90 90 M90 -90 L-90 90" stroke="#141414" stroke-width="46" stroke-linecap="round"/><path d="M-90 -90 L90 90 M90 -90 L-90 90" stroke="#E5484D" stroke-width="30" stroke-linecap="round"/></g>`;
const roStamp = (x, y, s, txt, k, col = '#E5484D', rot = -10, bg = 'none') => k <= 0 ? '' : `<g data-qa="cover" transform="translate(${f1(x)} ${f1(y)}) rotate(${rot}) scale(${f1((1 + 1.2 * (1 - clamp(k * 3, 0, 1))) * s * 100) / 100})" opacity="${f1(clamp(k * 3, 0, 1))}"><rect x="${f1(-gfTextW(txt, 64) / 2 - 30)}" y="-54" width="${f1(gfTextW(txt, 64) + 60)}" height="104" rx="14" fill="${bg}" stroke="${col}" stroke-width="10"/><text x="0" y="22" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="64" fill="${col}">${esc(txt)}</text></g>`;
const roChip = (x, y, txt, k, o = {}) => k <= 0 ? '' : `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${o.rot || 0}) scale(${f1(easeOutBack(clamp(k, 0, 1)) * (o.sc || 1) * 100) / 100})"><rect x="${f1(-gfTextW(txt, o.fs || 44) / 2 - 28)}" y="${-(o.fs || 44) * 0.86}" width="${f1(gfTextW(txt, o.fs || 44) + 56)}" height="${(o.fs || 44) * 1.62}" rx="16" fill="${o.bg || '#FFF8EA'}" ${emK(6)}/><text x="0" y="${(o.fs || 44) * 0.3}" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="${o.fs || 44}" fill="${o.col || '#1E2A4A'}">${esc(txt)}</text></g>`;
const RO_SYR = `<g><path d="M-70 0 H-122" stroke="#141414" stroke-width="7" stroke-linecap="round"/><path d="M-70 0 H-120" stroke="#DDE6F0" stroke-width="3" stroke-linecap="round"/><rect x="-70" y="-16" width="124" height="32" rx="7" fill="#DDF8FF" ${emK(5)}/><rect x="-60" y="-9" width="78" height="18" rx="3" fill="#4FE3F5"/><path d="M-34 -16 v8 M-10 -16 v8 M14 -16 v8" stroke="#141414" stroke-width="3"/><path d="M54 -24 V24" ${emK(7)}/><path d="M54 0 H86" ${emK(7)}/><rect x="82" y="-18" width="12" height="36" rx="4" fill="#E8EEF6" ${emK(5)}/></g>`;
const RO_GAVEL = `<g><rect x="-14" y="-9" width="150" height="18" rx="8" fill="#B07A4E" ${emK(5)}/><rect x="-58" y="-46" width="68" height="92" rx="14" fill="#7A4E34" ${emK(6)}/><rect x="-58" y="-15" width="68" height="30" fill="#D9B45A" ${emK(4)}/></g>`;
const RO_BOWL = `<g><path d="M-13 -50 q-7 -9 0 -18 M11 -52 q-7 -9 0 -18" fill="none" stroke="#8A93A6" stroke-width="4.5" stroke-linecap="round"/><path d="M-32 -6 Q-28 -46 0 -46 Q28 -46 32 -6 Z" fill="#fff" ${emK(5)}/><path d="M-48 -8 H48 Q44 34 16 44 H-16 Q-44 34 -48 -8 Z" fill="#5A8AD8" ${emK(5)}/><path d="M-30 8 Q0 16 30 8" fill="none" stroke="#fff" stroke-width="4" opacity=".5"/><rect x="-15" y="42" width="30" height="9" rx="3" fill="#3A6AB8" ${emK(4)}/></g>`;
const RO_BED = `<g><path d="M-58 24 V42 M58 24 V42" ${emK(7)}/><rect x="-58" y="-8" width="116" height="34" rx="8" fill="#8FA8E8" ${emK(5)}/><rect x="-56" y="-32" width="38" height="26" rx="9" fill="#fff" ${emK(4)}/><text x="18" y="-26" font-family="${FONT}" font-weight="900" font-size="30" fill="#DDE6FF" stroke="#141414" stroke-width="5" paint-order="stroke">z</text></g>`;
const roCoin = (x, y, s = 1, rot = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${s})"><circle r="24" fill="#FFD84A" ${emK(5)}/><circle r="15" fill="none" stroke="#B8860B" stroke-width="3"/><text x="0" y="10" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="26" fill="#8A5A00">₩</text></g>`;
// 뇌 + 그 안의 시계. ang = 분침 각(라디안), blur = 빠르게 도는 잔상(0~1)
function roBrain(x, y, s, ang, blur = 0) { let hands = '';
  if (blur > 0.05) for (let i = 7; i >= 1; i--) hands += `<path d="M0 0 L${f1(36 * Math.sin(ang - i * 0.38))} ${f1(-36 * Math.cos(ang - i * 0.38))}" stroke="#141414" stroke-width="7" stroke-linecap="round" opacity="${f1(blur * 0.5 * (1 - i / 8))}"/>`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s * 100) / 100})"><path d="M20 96 Q34 150 12 176 L58 176 Q70 140 66 100 Z" fill="#F29AB0" ${emK(7)}/><path d="M-132 20 Q-152 -92 -40 -112 Q0 -152 62 -112 Q152 -102 142 0 Q152 82 62 102 Q0 132 -62 102 Q-152 102 -132 20 Z" fill="#FFB8C8" ${emK(7)}/>` +
    `<path d="M-84 -66 Q-104 -30 -78 0 Q-104 36 -76 70 M86 -70 Q106 -34 82 0 Q106 40 78 74 M-20 -122 Q-34 -96 -14 -78 M30 -120 Q44 -96 22 -80 M-16 86 Q-30 104 -10 116" fill="none" stroke="#141414" stroke-width="5" stroke-linecap="round" opacity=".5"/>` +
    `<circle r="58" fill="#fff" ${emK(6)}/>${[0, 1, 2, 3].map(i => `<path d="M${f1(46 * Math.sin(i * Math.PI / 2))} ${f1(-46 * Math.cos(i * Math.PI / 2))} L${f1(53 * Math.sin(i * Math.PI / 2))} ${f1(-53 * Math.cos(i * Math.PI / 2))}" stroke="#141414" stroke-width="5"/>`).join('')}` +
    hands + `<path d="M0 0 L${f1(24 * Math.sin(ang / 12))} ${f1(-24 * Math.cos(ang / 12))}" stroke="#E5484D" stroke-width="8" stroke-linecap="round"/><path d="M0 0 L${f1(36 * Math.sin(ang))} ${f1(-36 * Math.cos(ang))}" stroke="#141414" stroke-width="7" stroke-linecap="round"/><circle r="6" fill="#141414"/></g>`; }

/* ---------- 흉악범(줄무늬 옷 · 수갑 · 전등 그늘에 가린 눈) ---------- */
const RO_SHADE = `<g clip-path="url(#headClip)"><rect x="60" y="40" width="280" height="200" fill="url(#roShade)"/></g>`;
const RO_CUFF = (() => { const band = x => `<path d="M${x - 21} -15 Q${x} -32 ${x + 21} -15" fill="none" stroke="#141414" stroke-width="15" stroke-linecap="round"/><path d="M${x - 21} -15 Q${x} -32 ${x + 21} -15" fill="none" stroke="#C3CAD6" stroke-width="8" stroke-linecap="round"/>`;
  const link = x => `<ellipse cx="${x}" cy="-12" rx="9" ry="6" fill="none" stroke="#141414" stroke-width="8"/><ellipse cx="${x}" cy="-12" rx="9" ry="6" fill="none" stroke="#C3CAD6" stroke-width="3.5"/>`;
  return band(0) + band(72) + link(25) + link(36) + link(47); })();
const roCrimC = emC({ vest: 'url(#roStripe)', vshade: 'rgba(0,0,0,0.28)' });
const roCrim = (t, x, y, s, o = {}) => shadow(x, y - 8 * s, 70 * s, 0.4) + roCrimC(Object.assign({ t, seed: 41, x, y, s, look: [0, 0.1], ex: emEx('ro흉악'), headFx: RO_SHADE, pose: A2.pose({ hL: [164, 384], hR: [236, 384] }), holdL: { svg: RO_CUFF, rot: 0 } }, o));
// 카드 모서리에 붙는 흉악범 얼굴 딱지(누구에게 내리는 벌인지)
const roMug = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="58" fill="#D9DEE6" ${emK(6)}/><clipPath id="roMugC"><circle r="55"/></clipPath><g clip-path="url(#roMugC)"><path d="M-60 26 H60 V60 H-60 Z" fill="#4A5262"/><path d="M-60 40 H60" stroke="#D9DEE6" stroke-width="8"/></g><circle cy="-6" r="40" fill="#fff" ${emK(5)}/><path d="M-40 -6 A40 40 0 0 1 40 -6 Q0 8 -40 -6 Z" fill="#12161F"/><ellipse cx="-14" cy="-9" rx="7" ry="3.2" fill="#FFF3C8"/><ellipse cx="14" cy="-9" rx="7" ry="3.2" fill="#FFF3C8"/><path d="M-9 14 Q6 22 16 10" fill="none" ${emK(4.5)}/></g>`;
// 취조실 판 위의 전등 빛(판 좌표: 전구 960,340). fl = 깜빡임(0~1)
const roBulb = (fl = 0) => `<path d="M934 366 L640 1010 H1280 L986 366 Z" fill="url(#roBeam)" opacity="${f1(0.42 * (1 - fl))}"/><circle cx="960" cy="340" r="${f1(70 - 30 * fl)}" fill="#E8F2FF" opacity="${f1(0.22 * (1 - fl))}" filter="url(#roSoft)"/>` + (fl > 0 ? emFull('#05080F', 0.45 * fl) : '');

// 무릎을 안고 고개를 파묻은 옆모습(바닥 가운데 기준)
function roCurl(x, y, s, o = {}) { const c = o.fill || '#10162E', L = `fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round"`;
  const body = `<path d="M178 572 L312 448 L336 586" ${L} stroke-width="26"/><ellipse cx="350" cy="590" rx="44" ry="17"/><path d="M128 588 Q96 500 150 420 Q190 372 262 380 L300 470 Q250 560 200 590 Z"/>` +
    `<path d="M236 410 Q330 410 352 470 Q356 500 318 506" ${L} stroke-width="24"/><circle cx="310" cy="500" r="28"/><g transform="rotate(28 300 330)"><ellipse cx="300" cy="320" rx="122" ry="116"/></g>`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(o.rot || 0)}) scale(${s}) translate(-250 -604)" opacity="${f1(o.op == null ? 1 : o.op)}"><g fill="${c}"${o.rim ? ' filter="url(#roRim)"' : ''}>${body}</g></g>`; }

/* =================== 1. 훅 =================== */
// h0 · h1 — 어둠 속, 약 안의 소용돌이만 아주 가까이 → '약'에서 물러나며 빛나는 주사기 전체가 드러난다
EM.rovoid = (t, lt, a) => { const tY = emAt('h1', '약이', 0.45), rv = emE(t, tY - 0.25, tY + 0.55), ap = emE(t, 0.25, 1.5), pulse = 0.92 + 0.08 * Math.sin(t * 3.1);
  const z = lerp(2.55 - 0.1 * t, 1.2, rv), cx = lerp(925, 960, rv), cy = lerp(585, 575, rv);
  const g = emG('', emDust(t, 24, 260, 1660, 120, 980, '#BFF3FF', 4), 0.35 + 0.65 * rv) + gfRing(t, tY - 0.12, 960, 560, 80, 760, '#7FF0FF', 9, 0.7) + roVig(1 - 0.35 * rv);
  return { g, plates: [{ k: 'syringe', op: lerp(0.62 * ap, 1, rv) * pulse, d: 0, kb: [cx, cy, z] }], cam: [960, 540, 1] }; };

// h2 — 콕(주사 한 방) → 뇌 속 시계가 미친 듯이 → 카드 두 장: 현실 10분 = 머릿속 1,000년 → 오른쪽 위 이중 시계로 줄어든다
EM.rodrug = (t, lt, a) => { const s0 = emS0('rodrug'), l = emL1('h2'), tJab = emAt('h2', '한방', 0.05) + 0.12, tB = emAt('h2', '뇌', 0.14), tF = emAt('h2', '빨라', 0.37), tR = emAt('h2', '현실', 0.44), tM = emAt('h2', '머릿속', 0.68), tK = emAt('h2', '1000', 0.82), tEnd = l.t1;
  // 주사기 판: 바늘 쪽(왼쪽 아래)으로 콕 찔렀다가 돌아온다
  const u = t - tJab; let jk = 0; if (u > -0.25 && u <= 0) jk = -0.35 * easeInOut(clamp((u + 0.25) / 0.25, 0, 1)); else if (u > 0 && u <= 0.08) jk = lerp(-0.35, 1, u / 0.08); else if (u > 0.08) jk = Math.exp(-(u - 0.08) * 6) * Math.cos((u - 0.08) * 13);
  const kz = 1.26 + 0.04 * emE(t, s0, tB), kb = [930 + 0.814 * 64 * jk / kz, 600 - 0.58 * 64 * jk / kz, kz], tip = [(505 - 930) * kz + 960, (865 - 600) * kz + 540];
  const dim = emE(t, tB - 0.3, tB + 0.25);
  let g = gfRing(t, tJab + 0.06, tip[0], tip[1], 14, 230, '#7FF0FF', 10, 0.5) + gfStarBurst(t, tJab + 0.06, tip[0], tip[1], { n: 8, r0: 20, r1: 190, d: 0.5, cols: ['#7FF0FF', '#fff'] }) + emWord(t, tJab + 0.04, tip[0] + 150, tip[1] - 150, '콕!', { size: 84, col: '#BFF3FF', hold: 0.55 });
  g += emFull('#04070E', 0.8 * dim);
  // 뇌 속 시계: 처음엔 제 속도, '미친 듯이 빨라져서'에서 잔상이 생길 만큼
  const r0 = tF - 0.75, r1 = tF + 0.3, ramp = t < r0 ? 0 : (t < r1 ? (t - r0) * (t - r0) / (2 * (r1 - r0)) : (r1 - r0) / 2 + (t - r1)), ang = 1.3 * Math.max(0, t - tB) + 42 * ramp, fast = emE(t, r0, r1);
  const kB = emE(t, tB - 0.2, tB + 0.2) * (1 - emE(t, tR - 0.42, tR - 0.1));
  if (kB > 0.01) { const wob = fast * Math.sin(t * 46) * 5; g += emG(`translate(${f1(960 + wob)} 480) scale(${f1(easeOutBack(clamp(kB, 0, 1)) * 100) / 100})`, (fast > 0.3 ? `<circle r="250" fill="url(#roCyan)" opacity="${f1(0.4 * fast)}"/>` : '') + roBrain(0, 0, 1.7, ang, fast), clamp(kB * 1.5, 0, 1)) +
      (fast > 0.2 ? emG('', emSpeed(t, 520, 300, 880, 360, 10, '#FFE0EA'), fast * kB) : '') + emWord(t, tF - 0.1, 960, 190, '휘리릭', { size: 72, col: '#FFB8C8', hold: 0.9 }); }
  // 카드 두 장 → 끝에서 이중 시계 자리로 줄어든다
  const kR = emE(t, tR - 0.22, tR + 0.12), kM = emE(t, tM - 0.22, tM + 0.12), sh = emE(t, tEnd + 0.08, tEnd + 0.62), cs = 1 - 0.82 * sh, cop = 1 - sh * sh;
  const mv = (x0, y0, x1, y1) => [lerp(x0, x1, sh), lerp(y0, y1, sh)];
  if (kR > 0 && sh < 1) { const p = mv(560, 500, 1560, 86), sw = easeInOut(clamp((t - (tR + 0.35)) / 2.0, 0, 1)), aa = sw * Math.PI / 3;   // 분침이 12 → 2(= 10분)
    g += roCard(p[0], p[1], 480, 540, '현실 10분', `<circle cx="0" cy="-62" r="158" fill="#fff" ${emK(7)}/>` + (sw > 0.01 ? `<path d="M0 -62 L0 -206 A144 144 0 0 1 ${f1(144 * Math.sin(aa))} ${f1(-62 - 144 * Math.cos(aa))} Z" fill="#7FE3F5" opacity=".75"/>` : '') +
      Array.from({ length: 12 }, (_, i) => `<path d="M${f1(128 * Math.sin(i * Math.PI / 6))} ${f1(-62 - 128 * Math.cos(i * Math.PI / 6))} L${f1(146 * Math.sin(i * Math.PI / 6))} ${f1(-62 - 146 * Math.cos(i * Math.PI / 6))}" stroke="#141414" stroke-width="${i % 3 ? 5 : 9}" stroke-linecap="round"/>`).join('') +
      `<path d="M0 -62 L${f1(70 * Math.sin(Math.PI / 2 + aa / 12))} ${f1(-62 - 70 * Math.cos(Math.PI / 2 + aa / 12))}" stroke="#141414" stroke-width="13" stroke-linecap="round"/><path d="M0 -62 L${f1(118 * Math.sin(aa))} ${f1(-62 - 118 * Math.cos(aa))}" stroke="#E5484D" stroke-width="9" stroke-linecap="round"/><circle cx="0" cy="-62" r="11" fill="#141414"/>`, { k: kR, sc: cs, rot: -3 * (1 - sh), op: cop, fs: 60 }); }
  if (kM > 0 && sh < 1) { const p = mv(1360, 500, 1720, 172), run = clamp((t - (tM + 0.25)) / Math.max(0.6, tK + 0.45 - (tM + 0.25)), 0, 1), yrs = 1000 * run * run, done = run >= 1;
    const leaves = Array.from({ length: 9 }, (_, i) => { const kk = ((t * 1.7 + i / 9) % 1); return run > 0 && !done ? `<g transform="translate(${f1(-170 + stR(i, 5) * 340)} ${f1(-250 + kk * 330)}) rotate(${f1(kk * 260 + i * 40)})" opacity="${f1(0.75 * Math.sin(kk * Math.PI))}"><rect x="-22" y="-27" width="44" height="54" rx="4" fill="#F2F4F8"/><rect x="-22" y="-27" width="44" height="14" fill="#E5484D"/></g>` : ''; }).join('');
    g += roCard(p[0], p[1], 480, 540, '머릿속 1,000년', `<rect x="-206" y="-236" width="412" height="330" rx="18" fill="#0B1020" ${emK(5)}/><svg x="-206" y="-236" width="412" height="330" viewBox="-206 -236 412 330">${leaves}</svg>` +
      `<text x="0" y="-56" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="${done ? 150 : 132}" fill="${done ? '#FF6B5A' : '#FFD84A'}" stroke="#000" stroke-width="10" paint-order="stroke">${roYears(yrs)}</text><text x="0" y="46" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="64" fill="${done ? '#FF6B5A' : '#FFD84A'}">년</text>`, { k: kM, sc: cs * (done ? 1 + 0.05 * Math.exp(-(t - (tK + 0.45)) * 5) : 1), rot: 3 * (1 - sh), op: cop, bg: '#232B52', col: '#FFD84A', fs: 54 });
    g += gfStarBurst(t, tK + 0.45, 1360, 440, { n: 12, r0: 120, r1: 430, d: 0.7, cols: ['#FFD84A', '#FF6B5A', '#fff'] }); }
  { const kE = gfIn(t, tK + 0.6) * (1 - clamp(sh * 4, 0, 1)); if (kE > 0.02) g += emG(`translate(960 480) scale(${f1(kE * 100) / 100})`, `<path d="M-44 -22 H44 M-44 22 H44" stroke="#141414" stroke-width="30" stroke-linecap="round"/><path d="M-44 -22 H44 M-44 22 H44" stroke="#FFD84A" stroke-width="18" stroke-linecap="round"/>`); }
  return { g, over: roHUD(t, { k: emE(t, tEnd + 0.3, tEnd + 0.7), real: 0, felt: 0 }) + gfRing(t, tEnd + 0.55, 1670, 127, 60, 300, '#7FF0FF', 8, 0.45), plates: [{ k: 'syringe', op: 1, d: 0, kb }], cam: [960, 540, 1] }; };

// h3 — 취조실: 전등 아래 흉악범. 거울 속 사람들(수십 명)이 하나씩 잿빛으로 금이 간다 → 얼굴 가까이
function roVictims(t, tIn, tOut) { let g = ''; const cols = ['#E8B45A', '#7FB8E8', '#E88A8A', '#8ACB9A', '#B89AE8'];
  for (let c = 0; c < 7; c++) for (let r = 0; r < 3; r++) { const i = c * 3 + r, fx = (c + 0.5) / 7, x = lerp(112, 418, fx), top = lerp(150, 300, fx) + 22, bot = lerp(655, 600, fx) - 8, y = lerp(top, bot, (r + 0.92) / 3.05), s = lerp(0.62, 0.4, fx);
      const kI = clamp((t - (tIn + (c * 0.05 + r * 0.03) + stR(i, 3) * 0.12)) / 0.2, 0, 1); if (kI <= 0) continue; const kO = clamp((t - (tOut + stR(i, 7) * 0.55)) / 0.16, 0, 1), sh = kO > 0 && kO < 1 ? Math.sin(t * 80 + i) * 3 : 0;
      g += `<g transform="translate(${f1(x + sh)} ${f1(y)}) scale(${f1(easeOutBack(kI) * 100) / 100})" opacity="${f1(0.92 - 0.3 * kO)}">${emMini(0, 0, s, { col: kO > 0.5 ? '#59606E' : cols[i % 5], face: kO > 0.5 ? 'sad' : undefined, rot: 9 * kO * (i % 2 ? 1 : -1) })}` +
        (kO > 0.5 ? `<path d="M${f1(-6 * s)} ${f1(-108 * s)} l${f1(9 * s)} ${f1(20 * s)} l${f1(-12 * s)} ${f1(14 * s)} l${f1(10 * s)} ${f1(22 * s)}" fill="none" stroke="#141414" stroke-width="${f1(5 * s)}" stroke-linejoin="round" stroke-linecap="round"/>` : '') + `</g>`; }
  return g; }
EM.rointerro = (t, lt, a) => { const s0 = emS0('rointerro'), tS = emAt('h3', '수십', 0.18), tR = emAt('h3', '망쳐', 0.48), tW = emAt('h3', '흉악범', 0.76), cu = t >= tW - 0.5;
  const fl = Math.max(roTri(t, s0 + 0.55, s0 + 0.6, s0 + 0.7), roTri(t, s0 + 0.78, s0 + 0.84, s0 + 1.0));   // 전등이 두 번 깜빡
  let g = emFull('#070B14', 0.22) + roVictims(t, tS - 0.15, tR - 0.05) + roBulb(fl);
  g += roCrim(t, 960, 950, 0.9, { tilt: 3, headDy: cu ? 0 : Math.sin(t * 1.1) * 2 });
  if (cu) g += emG(`translate(1180 486) rotate(5) scale(${f1(gfIn(t, tW - 0.08) * 100) / 100})`, `<path d="M-100 6 L-136 22" stroke="#141414" stroke-width="5" stroke-linecap="round"/><rect x="-100" y="-32" width="200" height="64" rx="10" fill="#E5484D" ${emK(5)}/><text x="0" y="14" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="38" fill="#fff">흉악범</text>`);
  return { g: g + roVig(0.85), plates: [{ k: 'interro', op: 1 }], over: roHUD(t, { real: 0, felt: 0 }), cam: roShot(t, [[s0 - 1, 960, 552, 1.05], [tW - 0.5, 960, 606, 1.62]], 0.03) }; };

// h4 — 법정: '징역 10년' 카드(세금 동전 → 밥 · 잠) → X, 옆으로 밀려나고 → '주사 한 방' 카드 + 의사봉 쾅
EM.rocourt = (t, lt, a) => { const s0 = emS0('rocourt'), tJ = emAt('h4', '징역', 0.12), tTax = emAt('h4', '세금', 0.43), tBap = emAt('h4', '밥', 0.5), tSl = emAt('h4', '재워', 0.6), tIn = emAt('h4', '대신', 0.66), tSy = emAt('h4', '주사', 0.72), tBang = emAt('h4', '방을', 0.88) + 0.12;
  const kA = emE(t, tJ - 0.22, tJ + 0.1), mv = emE(t, tIn + 0.22, tIn + 0.7), ax = lerp(760, 420, mv), ay = lerp(470, 500, mv), as = lerp(1, 0.74, mv);
  let g = emFull('#080C18', 0.42);
  // 세금 주머니(오른쪽 아래) → 동전이 카드로
  const kP = emE(t, tTax - 0.35, tTax - 0.1) * (1 - emE(t, tIn + 0.1, tIn + 0.45));
  if (kP > 0.01) { g += emG(`translate(1420 760) scale(${f1(easeOutBack(clamp(kP, 0, 1)) * 100) / 100})`, `<ellipse cx="0" cy="66" rx="110" ry="20" fill="#000" opacity=".3"/><path d="M-78 60 Q-108 -20 -34 -62 L34 -62 Q108 -20 78 60 Q0 84 -78 60 Z" fill="#C9A06A" ${emK(7)}/><path d="M-36 -62 Q0 -44 36 -62 L48 -96 Q0 -78 -48 -96 Z" fill="#B88A54" ${emK(6)}/><path d="M-36 -62 H36" stroke="#6E4630" stroke-width="9" stroke-linecap="round"/>` +
      `<text x="0" y="26" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="46" fill="#5A3A1E">세금</text>`) + roChip(1420, 618, '국민', emE(t, tTax - 0.75, tTax - 0.5) * kP, { fs: 36, bg: '#DDE6F0' });
    for (let i = 0; i < 9; i++) { const k = clamp((t - (tTax - 0.05 + i * 0.16)) / 0.55, 0, 1); if (k <= 0 || k >= 1) continue; const tx = i % 2 ? ax + 78 : ax - 78, x = lerp(1400, tx, easeInOut(k)), y = lerp(700, ay + 118, easeInOut(k)) - 230 * Math.sin(k * Math.PI);
      g += roCoin(x, y, 0.95, k * 420); } }
  // 징역 10년 카드
  if (kA > 0) { const dimA = 1 - 0.38 * mv, chip = (dx, k, icon, lab) => k <= 0.01 ? '' : `<g transform="translate(${dx} 118) scale(${f1(k * 100) / 100})"><circle r="62" fill="#EAF2FF" ${emK(6)}/><g transform="translate(0 -4) scale(0.9)">${icon}</g></g>` + (k > 0.6 ? `<text x="${dx}" y="216" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="34" fill="#5A6A8A">${lab}</text>` : '');
    g += roCard(ax, ay, 460, 600, '', roMug(-196, -268, 0.95) + `<g transform="translate(10 -200) rotate(-28) scale(1.1)">${RO_GAVEL}</g><text x="0" y="-52" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="74" fill="#1E2A4A">징역 10년</text><path d="M-170 -18 H170" stroke="#D5CDB8" stroke-width="6" stroke-linecap="round"/>` +
      chip(-88, gfIn(t, tBap - 0.08), RO_BOWL, '밥') + chip(88, gfIn(t, tSl - 0.08), RO_BED, '잠'), { k: kA, sc: as, rot: -3, op: dimA }) + roX(ax, ay - 10, 1.5 * as, emE(t, tIn - 0.06, tIn + 0.2)); }
  // 주사 한 방 카드: 쿵 내려앉는다
  const kS = clamp((t - (tSy - 0.12)) / 0.2, 0, 1);
  if (kS > 0) { const sl = lerp(2.3, 1, easeOut(kS)), bx = 1180, by = 470, hit = clamp((t - tBang) / 0.5, 0, 1);
    g += `<g transform="translate(${bx} ${by}) scale(${f1(sl * 100) / 100})" opacity="${f1(kS)}">` + roCard(0, 0, 520, 600, '주사 한 방', `<circle cx="0" cy="-60" r="200" fill="url(#roCyan)" opacity=".55"/><g transform="translate(14 -60) rotate(-34) scale(2.05)">${RO_SYR}</g>` + roMug(-226, -268, 0.95), { rot: 2, bg: '#EAFBFF', fs: 66 }) + `</g>`;
    g += gfStarBurst(t, tSy + 0.06, bx, by, { n: 10, r0: 180, r1: 470, d: 0.55, cols: ['#7FF0FF', '#fff'] });
    // 의사봉: 손잡이 끝(축)을 중심으로 들었다가 받침을 내리친다. rr = 든 각도(0 = 받침에 닿음)
    const dt = t - tBang, rr = dt < -0.3 ? 52 : (dt < -0.12 ? lerp(52, 72, easeOut((dt + 0.3) / 0.18)) : (dt < 0 ? lerp(72, 0, easeIn((dt + 0.12) / 0.12)) : 9 * Math.exp(-dt * 9) * Math.abs(Math.cos(dt * 22)))), kG = emE(t, tSy - 0.05, tSy + 0.2);
    if (kG > 0.01) g += emG(`translate(1740 470) scale(${f1(easeOutBack(clamp(kG, 0, 1)) * 100) / 100})`, `<ellipse cx="-200" cy="100" rx="96" ry="18" fill="#000" opacity=".35"/><rect x="-272" y="58" width="144" height="36" rx="10" fill="#7A4E34" ${emK(6)}/><g transform="rotate(${f1(rr)})"><g transform="translate(-170 0) scale(1.25)">${RO_GAVEL}</g></g>`);
    if (hit > 0 && hit < 1) g += gfStarBurst(t, tBang, 1540, 520, { n: 9, r0: 30, r1: 230, d: 0.45, cols: ['#FFD84A', '#fff'] }) + emWord(t, tBang, 1640, 700, '쾅!', { size: 96, col: '#FFD84A', hold: 0.6, rot: 6 }); }
  const sk = roTri(t, tBang, tBang + 0.04, tBang + 0.32), sx = Math.sin(t * 90) * 12 * sk, sy = Math.cos(t * 77) * 9 * sk;
  return { g, plates: [{ k: 'court', op: 1, d: 0, kb: [960, 500, 1.05 + 0.07 * emE(t, s0, s0 + 8)] }], over: roHUD(t, { real: 0, felt: 0 }), cam: [960 + sx, 540 + sy, 1] }; };

// h5 — 현실의 우리: 환한 방, 커피 한 모금. 벽시계 분침이 10분을 가고, 이중 시계는 둘 다 달린다(00:00 → 10:00, 0 → 1,000년)
EM.rocoffee = (t, lt, a) => { const s0 = emS0('rocoffee'), l = emL1('h5'), tC = emAt('h5', '커피', 0.18), tSip = emAt('h5', '마시', 0.44), tD = emAt('h5', '딱', 0.56), tEnd = l.t1 + 0.3;
  const run = clamp((t - (tC - 0.1)) / (tEnd - (tC - 0.1)), 0, 1), real = 600 * run, felt = 1000 * run, sip = emE(t, tSip - 0.45, tSip - 0.08) * (1 - emE(t, tD - 0.12, tD + 0.25)), ah = t > tD + 0.2;
  let g = emInterior({ wall: '#F3E6CC', wall2: '#E6D2AC', floor: '#C89E70', stripe: '#EFE0C0' }) + emWin(1010, 236, 330, 270, t, 'day', { curt: '#F0A77A', open: 0.9 });
  g += `<circle cx="600" cy="300" r="104" fill="#8A6A4A" ${emK(7)}/>` + gfClock(600, 300, 88, 3, real / 60) + (run > 0.02 ? `<path d="M600 300 L600 222 A78 78 0 0 1 ${f1(600 + 78 * Math.sin(run * Math.PI / 3))} ${f1(300 - 78 * Math.cos(run * Math.PI / 3))} Z" fill="#7FE3F5" opacity=".55"/>` : '');
  g += emShelf(1420, 560, 300, 4) + emLampF(1790, 902, 0.45) + emTable(1190, 902, 340, 190, '#B07A4E') + `<ellipse cx="1190" cy="684" rx="66" ry="12" fill="#fff" ${emK(4)}/><ellipse cx="1190" cy="682" rx="36" ry="6" fill="#E9DDC6"/>`;
  g += emOf(t, 780, 905, 0.95, emZ, { seed: 31, turn: 0.22, tilt: -7 * sip, look: [0.3, -0.15 - 0.4 * sip], ex: emEx(sip > 0.6 ? 'z뿌듯' : 'z빵긋'), pose: A2.pose({ hL: P['서기'].hL, hR: [lerp(268, 226, sip), lerp(338, 262, sip)] }), holdR: { svg: `<g transform="translate(0 -6) rotate(${f1(-18 * sip)}) scale(1.5)">${emCup(sip < 0.5, t)}</g>`, rot: 0 } });
  g += gfEmote(t, tD + 0.25, 850, emHeadY(905, 0.95) + 30, 'note', { hold: 1.2 }) + emWord(t, tD + 0.25, 600, 136, '딱 10분', { size: 62, col: '#fff', hold: 1.6 });
  return { g, over: roHUD(t, { real, felt, fast: run > 0 && run < 1 }), cam: emShots(t, [[s0 - 1, 960, 560, 1.06], [tD - 0.1, 700, 420, 1.46]]) }; };

// h6 — 그 사이 흉악범은: 그늘진 이마 속으로 → 칠흑 독방 → 혼자 웅크림 → 벽에 날 세는 금이 미친 듯이 늘고, 체감 숫자가 1,000년까지 → 번쩍, 깨어난 얼굴
function roTally(n, seed = 2) { let d = ''; const cells = [];
  for (let r = 0; r < 9; r++) for (let c = 0; c < 22; c++) { const x = 528 + c * 40 + (r % 2) * 8, y = 172 + r * 64; if (x > 820 && x < 1100 && y < 400) continue; cells.push([x, y, stR(r * 31 + c, seed)]); }
  cells.sort((p, q) => p[2] - q[2]); const N = Math.min(cells.length, Math.floor(n * cells.length));
  for (let i = 0; i < N; i++) { const [x, y, k] = cells[i], j = k * 6 - 3; d += `M${f1(x)} ${f1(y + j)} v32 M${f1(x + 7)} ${f1(y + j + 1)} v31 M${f1(x + 14)} ${f1(y + j)} v32 M${f1(x + 21)} ${f1(y + j + 2)} v30 M${f1(x - 4)} ${f1(y + j + 24)} L${f1(x + 26)} ${f1(y + j + 6)} `; }
  return d ? `<path d="${d}" fill="none" stroke="#9FB0D8" stroke-width="3.2" stroke-linecap="round" opacity=".62"/>` : ''; }
EM.rocell = (t, lt, a) => { const s0 = emS0('rocell'), l = emL1('h6'), u = t - s0, tDark = emAt('h6', '칸칸', 0.28), tAlone = emAt('h6', '혼자', 0.48), tLock = emAt('h6', '갖춰', 0.5) + 0.5, tK = emAt('h6', '천', 0.59), tWake = emAt('h6', '깨어', 0.91) + 0.1;
  const tRun = tDark + 0.15, tFull = tWake - 0.3, run = clamp((t - tRun) / (tFull - tRun), 0, 1), flash = roTri(t, tWake - 0.1, tWake, tWake + 0.22);
  // E. 깨어남: 다시 취조실, 텅 빈 눈
  if (t >= tWake) { const g = emFull('#070B14', 0.2) + roBulb(0) + roCrim(t, 960, 950, 0.9, { ex: emEx('ro공허'), headFx: null, shiver: true, noBlink: true, look: [0, 0], tilt: 0 }) + roVig(0.9) + emFull('#fff', flash);
    return { g, plates: [{ k: 'interro', op: 1 }], over: roHUD(t, { real: 600, felt: 1000 }), cam: roFit(960, 604, 1.66 + 0.03 * (t - tWake)) }; }
  // A. 그늘진 이마 속으로 들어간다(이중 시계는 같은 10분의 처음으로 되감긴다)
  const tDive = tDark - 0.55;
  if (t < tDive) { const dv = easeIn(clamp((t - (s0 + 0.7)) / (tDive - (s0 + 0.7)), 0, 1)), z = lerp(1.32, 7.5, dv), rw = clamp((u - 0.3) / 0.8, 0, 1);
    const g = emFull('#070B14', 0.22) + roBulb(0) + roCrim(t, 960, 950, 0.9, { tilt: 3 }) + roVig(0.85);
    return { g, plates: [{ k: 'interro', op: 1 }], black: emE(t, tDive - 0.55, tDive - 0.05), over: roHUD(t, { real: 600 * (1 - rw), felt: 1000 * (1 - rw), rew: rw > 0 && rw < 1 }), cam: roFit(960, lerp(606, 566, dv), z) }; }
  // B ~ D. 머릿속 독방
  const kIn = emE(t, tDive, tDive + 0.7), kFig = emE(t, tAlone - 0.2, tAlone + 0.5), acc = clamp((t - tAlone) / (tFull - tAlone), 0, 1), ph = 2 * Math.PI * (0.5 * (t - tAlone) + 1.6 * acc * acc * (tFull - tAlone)), day = t > tAlone ? 0.5 - 0.5 * Math.cos(ph) : 0;
  let g = `<path d="M868 342 L560 1010 H1360 L1052 342 Z" fill="#CFE0FF" opacity="${f1(0.02 + 0.11 * day)}"/>`;
  g += `<rect x="868" y="214" width="184" height="128" fill="#D6ECFF" opacity="${f1(0.9 * day)}"/>` + [893, 936, 978, 1018].map(x => `<rect x="${x - 5}" y="212" width="10" height="132" fill="#0B0F1A" opacity="${f1(day)}"/>`).join('');
  g += roTally(easeIn(acc), 2);
  if (kFig > 0.01) { const tr = Math.sin(t * 37) * 1.2 * acc; g += `<ellipse cx="962" cy="930" rx="150" ry="20" fill="#000" opacity="${f1(0.5 * kFig)}"/>` + roCurl(960 + tr, 932, 0.6, { fill: '#080C18', rim: true, op: kFig, rot: -1.5 * acc }); }
  g += emG('', emDust(t, 16, 560, 1360, 260, 900, '#9FB8FF', 3), 0.5 * kIn);
  // 문이 닫히며 문틈 빛이 사라진다
  { const kL = emE(t, tLock - 0.15, tLock + 0.05); if (kL > 0.01) g += `<path d="M1528 110 L1770 110 L1770 990 L1528 880 Z" fill="#05070D" opacity="${f1(0.8 * kL)}"/><ellipse cx="1500" cy="908" rx="380" ry="104" fill="url(#roDarkR)" opacity="${f1(kL)}"/>`; }
  const kN = emE(t, tK - 0.25, tK + 0.1), hot = clamp((run - 0.8) / 0.2, 0, 1), jx = run < 1 ? Math.sin(t * 53) * 2.5 * hot : 0;
  const big = kN > 0.01 ? `<text x="${f1(960 + jx)}" y="172" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="${f1(120 + 24 * hot)}" fill="${gfMix('#FFD84A', '#FF5A4A', hot)}" stroke="#000" stroke-width="12" paint-order="stroke" opacity="${f1(kN)}">${roYears(1000 * run)}년</text>` : '';
  return { g: g + roVig(1) + emFull('#fff', flash), black: 1 - kIn, over: big + roHUD(t, { real: 600 * run, felt: 1000 * run, fast: run > 0 && run < 1 }), plates: [{ k: 'cell', op: 1 }], cam: roFit(960, 560, lerp(1.2, 1.0, emE(t, tDive, tFull))) }; };

// h7 — 찬성? 반대? 두 버튼 사이에서 두리번거리는 제로(누르는 손 없음: 불빛만 번갈아)
const roBtn = (x, y, col, sym, lab, k, lit, s = 1) => k <= 0.01 ? '' : emG(`translate(${x} ${y}) scale(${f1(easeOutBack(clamp(k, 0, 1)) * s * 100) / 100})`, (lit > 0.02 ? `<ellipse cx="0" cy="20" rx="290" ry="190" fill="${col}" opacity="${f1(0.3 * lit)}" filter="url(#roSoft)"/>` : '') + `<ellipse cx="0" cy="128" rx="200" ry="36" fill="#000" opacity=".4"/><path d="M-176 34 V96 Q0 156 176 96 V34 Z" fill="${gfMix(col, '#000000', 0.4)}" ${emK(8)}/><ellipse cx="0" cy="34" rx="176" ry="68" fill="${gfMix(col, '#FFFFFF', 0.18 * lit)}" ${emK(8)}/><ellipse cx="-56" cy="6" rx="70" ry="20" fill="#fff" opacity=".22"/>` +
  `<text x="0" y="62" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="92" fill="#fff" stroke="#141414" stroke-width="8" paint-order="stroke">${sym}</text><text x="0" y="232" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="60" fill="${lit > 0.5 ? '#fff' : '#9AA6C8'}">${lab}</text>`);
EM.rovote = (t, lt, a) => { const s0 = emS0('rovote'), l = emL1('h7'), tY = emAt('h7', '찬성', 0.4), tN = emAt('h7', '반대', 0.7), side = t < tY - 0.15 ? 0 : (t < tN - 0.15 ? -1 : (t < l.t1 + 0.05 ? 1 : (Math.sin((t - l.t1) * 14) > 0 ? 1 : -1)));
  const lk = emE(t, tY - 0.25, tY) * -1 + emE(t, tN - 0.25, tN) * 2 - emE(t, l.t1 - 0.1, l.t1 + 0.2);
  let g = emStage(t, { bg: '#12172A' });
  g += roBtn(470, 600, '#3A7BE0', 'O', '찬성', emE(t, s0 + 0.15, s0 + 0.5), side < 0 ? 1 : 0) + roBtn(1450, 600, '#E5484D', 'X', '반대', emE(t, s0 + 0.3, s0 + 0.65), side > 0 ? 1 : 0);
  g += emOf(t, 960, 905, 0.9, emZ, { seed: 33, look: [lk * 0.9, -0.1], turn: lk * 0.4, ex: emEx(t > l.t1 - 0.1 ? 'z당황' : 'z의심'), pose: A2.pose({ hL: [150, 330], hR: [250, 330] }) }) + gfEmote(t, tN + 0.5, 1040, emHeadY(905, 0.9) + 40, 'q', { hold: 2 });
  return { g, cam: emShots(t, [[s0 - 1, 960, 548, 1.03]]) }; };

// h8 — 제목 카드(말 없음)
EM.rotitle = (t, lt, a) => { const s0 = emS0('rotitle'), k1 = gfIn(t, s0 + 0.2), k2 = gfIn(t, s0 + 0.62), kl = emE(t, s0 + 0.35, s0 + 0.9);
  let g = emFull('#05070E') + emG('', emDust(t, 22, 0, 1920, 0, 1080, '#3A4670', 3), 0.8) + `<path d="M${f1(960 - 420 * kl)} 524 H${f1(960 + 420 * kl)}" stroke="#3A4670" stroke-width="4" stroke-linecap="round"/>`;
  g += `<g transform="translate(960 446) scale(${f1(k1 * 100) / 100})"><text text-anchor="middle" font-family="${emSerif}" font-weight="700" font-size="104" fill="#E8EEF6" letter-spacing="4">현실 10분,</text></g>`;
  g += `<g transform="translate(960 668) scale(${f1(k2 * 100) / 100})"><text text-anchor="middle" font-family="${emSerif}" font-weight="700" font-size="150" fill="#FFD84A" stroke="#000" stroke-width="8" paint-order="stroke" letter-spacing="4">체감 1,000년</text></g>` + gfStarBurst(t, s0 + 0.66, 960, 620, { n: 12, r0: 200, r1: 640, d: 0.7, cols: ['#FFD84A', '#FF6B5A', '#fff'] });
  return { g: g + roVig(0.8), cam: [960, 540, 1 + 0.03 * clamp((t - s0) / 2.2, 0, 1)] }; };
