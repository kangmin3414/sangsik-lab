/* fem (fm) — 원래 스틱맨(char)의 젊은 여자 인물 (2026-12-09 운영자: "여자가 남자처럼 보임 좀 더 여성스럽게 매력적으로")
   제로와 같은 머리 · 눈 크기는 그대로 두고, 여자로 읽히는 표지를 겹친다.
   1) 실루엣: 좁은 어깨 → 들어간 허리 → 퍼지는 치마(무릎 덮는 길이, 걸으면 끝자락이 살랑). 가슴 · 엉덩이는 따로 그리지 않는다. 노출 없음.
   2) 머리: 얼굴선을 따라 내려오는 옆머리 + 옆 가르마 앞머리 + 어깨에 닿는 뒷머리(몸보다 한 박자 늦게 흔들림), 핀 · 리본.
   3) 얼굴: 눈꼬리 속눈썹(lash2) · 가는 눈썹 · 늘 옅은 볼 · 입술 색.
   4) 손발: 작은 손, 색 있는 구두(메리제인), 가는 팔다리.
   필요: shorts/engine.js(char). 그린 문자열을 고치는 방식이라 char 옵션(pose · ex · hold …)은 그대로 쓴다. */

const FM_TORSO = 'M152 266 Q200 252 248 266 Q258 302 244 342 Q237 362 241 394 L159 394 Q163 362 156 342 Q142 302 152 266 Z';
const FM_SW = (t, amp, sp, ph = 0) => Math.sin(t * sp + ph) * amp;

/* ---------- 머리 ---------- */
const FM_HAIR = {
  // 어깨에 닿는 중단발: 옆 가르마 앞머리 + 얼굴선 옆머리 + 끝이 안으로 말린 뒷머리 + 진주 핀
  mid: (c = '#5A3A2E', pin = '#FFF4F0') => ({
    hairBehind: t => `<g transform="rotate(${f1(FM_SW(t, 1.8, 2.6))} 200 120)"><path d="M72 168 Q62 48 200 40 Q338 48 328 168 Q336 250 320 316 Q302 344 268 330 Q286 296 284 254 L116 254 Q114 296 132 330 Q98 344 80 316 Q64 250 72 168 Z" fill="${c}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
      `<path d="M96 300 Q110 322 130 326 M304 300 Q290 322 270 326" fill="none" stroke="#fff" stroke-width="3" opacity=".18"/></g>`,
    hairFront: t => { const sw = FM_SW(t, 2.5, 3.1, 0.6);
      return `<path d="M82 176 Q76 58 200 48 Q324 56 320 176 Q314 150 300 136 Q266 128 236 112 Q198 98 156 104 Q120 112 100 138 Q90 154 82 176 Z" fill="${c}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
        `<path d="M86 160 Q78 220 ${f1(96 + sw)} 282 Q104 286 108 276 Q98 226 104 170 Z" fill="${c}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
        `<path d="M314 160 Q322 220 ${f1(304 + sw)} 282 Q296 286 292 276 Q302 226 296 170 Z" fill="${c}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
        `<path d="M190 70 Q236 60 280 84" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".32"/><path d="M156 104 Q160 80 172 58" fill="none" stroke="${INK}" stroke-width="3.5" opacity=".45"/><path d="M200 102 Q246 112 290 134" fill="none" stroke="${INK}" stroke-width="3" opacity=".25"/>` +
        `<g transform="translate(272 104) rotate(20)"><rect x="-20" y="-6" width="40" height="12" rx="6" fill="${pin}" stroke="${INK}" stroke-width="4"/><circle cx="-10" cy="0" r="4" fill="#F7C6D4"/><circle cx="2" cy="0" r="4" fill="#F7C6D4"/></g>`; }
  }),
  // 허리까지 오는 긴 물결 머리 + 머리띠(가운데 가르마)
  wave: (c = '#7A4A32', band = '#E8C45A') => ({
    hairBehind: t => `<g transform="rotate(${f1(FM_SW(t, 2.2, 2.3))} 200 110)"><path d="M70 170 Q58 44 200 38 Q342 44 330 170 Q348 240 334 300 Q352 350 326 396 Q300 410 280 392 Q298 350 280 310 Q296 280 280 254 L120 254 Q104 280 120 310 Q102 350 120 392 Q100 410 74 396 Q48 350 66 300 Q52 240 70 170 Z" fill="${c}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
      `<path d="M90 300 Q80 340 96 380 M310 300 Q320 340 304 380" fill="none" stroke="#fff" stroke-width="3" opacity=".18"/></g>`,
    hairFront: t => { const sw = FM_SW(t, 2.5, 2.8, 1.1);
      return `<path d="M82 178 Q76 56 200 48 Q324 56 318 178 Q308 120 262 104 Q226 94 200 104 Q174 94 138 104 Q92 120 82 178 Z" fill="${c}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
        `<path d="M86 164 Q74 226 ${f1(92 + sw)} 290 Q102 294 106 282 Q96 230 104 172 Z" fill="${c}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M314 164 Q326 226 ${f1(308 + sw)} 290 Q298 294 294 282 Q304 230 296 172 Z" fill="${c}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
        `<path d="M96 110 Q200 52 304 110" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M96 110 Q200 52 304 110" fill="none" stroke="${band}" stroke-width="8" stroke-linecap="round"/>` +
        `<path d="M140 74 Q170 62 196 62" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".3"/>`; }
  }),
  // 높이 묶은 포니테일(뛰면 크게 흔들림) + 리본
  pony: (c = '#2E2A33', bow = '#FF7E9C') => ({
    hairBehind: t => `<g transform="rotate(${f1(FM_SW(t, 7, 3.4))} 300 80)"><path d="M290 70 Q378 56 392 150 Q404 240 352 318 Q358 236 326 172 Q308 128 286 108 Z" fill="${c}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/></g>`,
    hairFront: t => `<path d="M82 174 Q76 58 200 48 Q324 56 318 174 Q300 116 250 104 Q214 126 176 108 Q128 104 82 174 Z" fill="${c}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
      `<path d="M88 160 Q82 212 98 262 Q108 262 108 250 Q98 210 104 168 Z" fill="${c}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
      `<g transform="translate(298 74) rotate(24)"><path d="M0 0 L-26 -16 L-26 16 Z M0 0 L26 -16 L26 16 Z" fill="${bow}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/><circle r="8" fill="${bow}" stroke="${INK}" stroke-width="4"/></g>` +
      `<path d="M128 84 Q162 64 200 64" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".28"/>`
  })
};

/* ---------- 옷(몸통 위에 덧그림) ---------- */
function fmClothes(t, c) { const hem = c.hem || 478, sw = c.still ? 0 : FM_SW(t, 3, 4.2), sk = c.skirt || '#2F3E66';
  let g = '';
  if (c.cardigan) g += `<path d="M152 266 Q144 306 156 342 Q163 362 159 394 L178 394 Q176 330 182 270 Z" fill="${c.cardigan}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M248 266 Q256 306 244 342 Q237 362 241 394 L222 394 Q224 330 218 270 Z" fill="${c.cardigan}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>` +
    [306, 336, 366].map(y => `<circle cx="187" cy="${y}" r="3.5" fill="#fff" stroke="${INK}" stroke-width="2"/>`).join('');
  // 치마: 허리에서 무릎 아래까지 퍼짐, 끝자락이 살랑
  g += `<path d="M158 388 L242 388 Q268 430 ${f1(290 + sw)} ${hem} Q${f1(250 + sw * 0.5)} ${hem + 14} 200 ${hem + 14} Q${f1(150 + sw * 0.5)} ${hem + 14} ${f1(110 + sw)} ${hem} Q132 430 158 388 Z" fill="${sk}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  if (c.pleats !== false) g += `<path d="M180 396 L${f1(164 + sw * 0.6)} ${hem + 6} M200 396 L${f1(200 + sw * 0.4)} ${hem + 12} M220 396 L${f1(236 + sw * 0.6)} ${hem + 6}" stroke="${INK}" stroke-width="3" opacity=".22"/>`;
  if (c.trim) g += `<path d="M${f1(116 + sw)} ${hem - 8} Q200 ${hem + 6} ${f1(284 + sw)} ${hem - 8}" fill="none" stroke="${c.trim}" stroke-width="5"/>`;
  // 허리띠 · 가슴 리본
  g += `<rect x="157" y="382" width="86" height="12" rx="5" fill="${c.belt || '#2B2B30'}" stroke="${INK}" stroke-width="3.5"/>`;
  if (c.bow) g += `<g transform="translate(200 300)"><path d="M0 0 L-18 -10 L-18 10 Z M0 0 L18 -10 L18 10 Z" fill="${c.bow}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><circle r="5" fill="${c.bow}" stroke="${INK}" stroke-width="3"/></g>`;
  return g; }

// 그린 char 문자열을 여자 인물로 고친다
function fmPost(s, c, t) {
  const OLD = 'M142 262 Q200 248 258 262 L270 412 Q200 424 130 412 Z';
  s = s.replace(`<path d="${OLD}"`, `<clipPath id="fmClip"><path d="${FM_TORSO}"/></clipPath><path d="${FM_TORSO}"`).replace('url(#vestClip)', 'url(#fmClip)');
  const k = s.indexOf('<g clip-path="url(#fmClip)">'); if (k >= 0) { const e = s.indexOf('</g>', k) + 4; s = s.slice(0, e) + fmClothes(t, c) + s.slice(e); }
  // 작은 구두(메리제인)
  const shoe = c.shoe || '#7A2E3A';
  s = s.replace(/<ellipse cx="([\d.-]+)" cy="([\d.-]+)" rx="27" ry="14" fill="#fff" stroke="#141414" stroke-width="7"/g, (m, cx, cy) => `<ellipse cx="${cx}" cy="${f1(+cy + 2)}" rx="18" ry="11" fill="${shoe}" stroke="#141414" stroke-width="5"`);
  s = s.replace(/<path d="M([\d.-]+) ([\d.-]+) Q([\d.-]+) ([\d.-]+) ([\d.-]+) ([\d.-]+)" fill="none" stroke="#141414" stroke-width="4" transform="rotate/g, (m, x0, y0, x1, y1, x2, y2) => `<path d="M${f1(+x0 + 8)} ${f1(+y0 - 10)} L${f1(+x2 - 8)} ${f1(+y2 - 10)}" fill="none" stroke="#141414" stroke-width="3" opacity=".5" transform="rotate`);
  // 작은 손
  s = s.replace(/r="22" fill="#fff" stroke="#141414" stroke-width="7"/g, 'r="17" fill="#fff" stroke="#141414" stroke-width="6"');
  // 입술 색
  s = s.replace(/(translate\(200 235\) scale\([\d.]+\) translate\(-200 -235\)"><path d="[^"]*" fill="[^"]*" stroke=")#141414/, `$1${c.lip || '#C2456A'}`);
  return s; }

// 여자 인물 만들기: fmGirl({ top, skirt, cardigan, bow, belt, shoe, lip, hem, hair: FM_HAIR.mid(…), vshade })
const fmGirl = c => (o = {}) => { const t = o.t || 0;
  const q = Object.assign({ goggles: 'none', patch: false, tee: true, vest: c.top || '#FFF6F0', vshade: c.vshade || 'rgba(160,80,100,0.12)', lash2: true, browW: 9, lw: 0.86,
    headFx: `<ellipse cx="146" cy="214" rx="20" ry="10" fill="#FF9BB0" opacity=".42"/><ellipse cx="254" cy="214" rx="20" ry="10" fill="#FF9BB0" opacity=".42"/>` }, c.hair || {}, c.o || {}, o);
  q.s = (o.s || 1) * (c.k || 0.97); const s = fmPost(char(q), c, t); return o.noHalo ? s : `<g filter="url(#halo)">${s}</g>`; };

// 자주 쓰는 사람
const fmSeoyun = fmGirl({ top: '#FFF6F0', cardigan: '#F7B7C8', skirt: '#2F3E66', bow: '#2F3E66', belt: '#2F3E66', shoe: '#7A2E3A', hair: FM_HAIR.mid('#5A3A2E') });   // 서윤(20대 신입)
const fmGreekGirl = fmGirl({ top: '#F4EBDA', skirt: '#7E9CC0', hem: 522, belt: '#C9A04A', shoe: '#8A6440', trim: '#F4EBDA', pleats: true, hair: FM_HAIR.wave('#7A4A32', '#E8C45A'), vshade: 'rgba(0,0,0,0.12)' });
const fmCoatGirl = fmGirl({ top: '#B65A4A', skirt: '#B65A4A', belt: '#7A3428', shoe: '#2B2B30', pleats: false, hair: FM_HAIR.pony('#2E2A33', '#F4E6C8'), vshade: 'rgba(0,0,0,0.2)' });
