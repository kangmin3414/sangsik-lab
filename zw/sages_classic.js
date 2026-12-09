/* 철학자 도감 · 원래 스틱맨판 (zc)
   운영자 결정(2026-12-09): "원래 제로 디자인으로 가자 철학자들은 각 특징에 맞게 스틱맨에서 각각의 특징만 주는 걸로"
   → 제로는 올린 영상의 그 제로(흰 머리 + 주황 티, shorts/engine.js의 char). 철학자도 제로와 똑같은 막대 인물에
     표지 두세 개(머리 · 수염 · 옷 · 소품)만 얹는다. 머리 크기 · 눈 · 몸 비율은 바꾸지 않는다.
   → 올린 영상에 이미 나온 사람(소크라테스 · 장자 · 원효 · 데카르트 · 니체 · 쇼펜하우어)은 그 모습 그대로 옮겼다.
   필요: shorts/engine.js, zw/face2.js. 페이지 defs에 #halo · #headClip · #vestClip.
   쓰기: zcOf('diogenes')({ x, y, s, t, ex, pose, look, … }) — char()의 옵션을 그대로 덮어쓸 수 있다.
   이름 접두사 zc(예전 귀여운 시안 zw/sages.js의 zs와 겹치지 않게). */

const ZC_J = `stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"`;
const zcHalo = g => `<g filter="url(#halo)">${g}</g>`;
const ZC_TEE = '#FF9A55';
const ZC_BASE = { goggles: 'none', patch: false, tee: true };

/* ---------- 문자열 덧그림(올린 영상에서 쓴 방식) ---------- */
// 맨발: 발 타원 위에 발가락 선 셋(소크라테스 편 TOES)
const zcToes = s => s.replace(/<ellipse cx="([\d.-]+)" cy="([\d.-]+)" rx="27" ry="14" fill="#fff" stroke="#141414" stroke-width="7" transform="rotate\(([\d.-]+) [^"]*"\/>/g, (m, cx, cy, r) => m + `<g transform="rotate(${r} ${cx} ${cy})">${[-10, 0, 10].map(d => `<line x1="${f1(+cx + d)}" y1="${f1(+cy + 1)}" x2="${f1(+cx + d)}" y2="${f1(+cy + 11)}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`).join('')}</g>`);
// 소크라테스 머리(소크라테스 편 socHead 그대로): 곱슬 흰 수염 · 옆머리 곱슬 · 넓적한 코 · 벗겨진 이마 주름
const ZC_SOCB = '#E2E2E2';
function zcSocHead(s) {
  const bi = s.indexOf('<path d="M90 176 Q94 300 200 322');
  if (bi < 0) return s;
  const q = (p0, p1, p2, k) => [(1 - k) * (1 - k) * p0[0] + 2 * (1 - k) * k * p1[0] + k * k * p2[0], (1 - k) * (1 - k) * p0[1] + 2 * (1 - k) * k * p1[1] + k * k * p2[1]];
  let curls = '';
  for (let i = 1; i <= 6; i++) { const [x, y] = q([90, 176], [94, 300], [200, 322], i / 6.3); curls += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${i > 4 ? 22 : 19}" fill="${ZC_SOCB}" stroke="${INK}" stroke-width="5"/>`; }
  for (let i = 0; i <= 5; i++) { const [x, y] = q([200, 322], [306, 300], [310, 176], 0.06 + i / 6.3); curls += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${i < 2 ? 22 : 19}" fill="${ZC_SOCB}" stroke="${INK}" stroke-width="5"/>`; }
  s = s.slice(0, bi) + curls + s.slice(bi);
  const mk = `<path d="M176 248 Q200 240 224 248" fill="none" stroke="${ZC_SOCB}" stroke-width="12" stroke-linecap="round"/>`;
  const mi = s.indexOf(mk);
  if (mi >= 0) {
    const add = `<path d="M116 222 q9 -11 18 0 M266 222 q9 -11 18 0 M146 276 q9 -11 18 0 M236 278 q9 -11 18 0 M190 300 q9 -11 18 0 M120 252 q8 -9 16 0 M264 254 q8 -9 16 0" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" opacity=".45"/><ellipse cx="200" cy="212" rx="15" ry="12" fill="#F4F0EC" stroke="${INK}" stroke-width="5"/><ellipse cx="205" cy="207" rx="5" ry="3.5" fill="#fff"/>`;
    s = s.slice(0, mi + mk.length) + add + s.slice(mi + mk.length);
  }
  const hk = `<ellipse cx="200" cy="170" rx="118" ry="112" fill="none" stroke="${INK}" stroke-width="8"/>`;
  const hi = s.indexOf(hk);
  if (hi >= 0) {
    const fr = [[104, 120, 18], [90, 150, 24], [84, 184, 22], [296, 120, 18], [310, 150, 24], [316, 184, 22]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${ZC_SOCB}" stroke="${INK}" stroke-width="5"/>`).join('') + `<path d="M162 112 Q200 102 238 112 M172 130 Q200 122 228 130" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" opacity=".25"/>`;
    s = s.slice(0, hi + hk.length) + fr + s.slice(hi + hk.length);
  }
  return s;
}
// 몸통 위 · 팔 아래에 덧그리기(벨트, 단추처럼 옷에 붙는 것). 몸통 그림자 묶음 바로 뒤에 넣는다.
function zcOnTorso(s, add) {
  const k = s.indexOf('<g clip-path="url(#vestClip)">');
  if (k < 0) return s;
  const e = s.indexOf('</g>', k) + 4;
  return s.slice(0, e) + add + s.slice(e);
}

/* ---------- 머리 · 얼굴 표지(머리 로컬 좌표: 머리 가운데 200,170, 반지름 118×112) ---------- */
const ZC_HEAD = {
  // 디오게네스: 빗지 않은 회색 머리(삐죽삐죽, 고르지 않게)
  scruff: c => { const bump = (deg, d, r) => { const q = deg * Math.PI / 180; return `<circle cx="${f1(200 + Math.cos(q) * d * 1.05)}" cy="${f1(168 + Math.sin(q) * d)}" r="${r}" fill="${c}" ${ZC_J} stroke-width="5"/>`; };
    // 빗지 않은 머리: 크기가 제각각인 덩어리(왼쪽이 더 부스스) + 삐친 머리카락 세 가닥. 뾰족한 끝을 쓰지 않는다(왕관 · 뿔처럼 보임).
    const bumps = [[-178, 108, 22], [-160, 116, 30], [-138, 118, 24], [-120, 120, 32], [-98, 116, 22], [-80, 120, 28], [-58, 116, 22], [-38, 114, 30], [-14, 106, 22], [4, 102, 18]];
    const stray = `<g fill="none" stroke-linecap="round"><path d="M108 70 Q86 46 98 28 M182 52 Q176 24 196 14 M290 82 Q318 66 312 44" stroke="${INK}" stroke-width="11"/><path d="M108 70 Q86 46 98 28 M182 52 Q176 24 196 14 M290 82 Q318 66 312 44" stroke="${c}" stroke-width="5"/></g>`;
    return stray + bumps.map(q => bump(...q)).join('') +
      `<path d="M84 168 Q78 66 200 56 Q322 66 316 168 Q306 128 276 122 Q262 104 236 112 Q212 98 190 114 Q166 100 146 116 Q118 108 104 128 Q90 140 84 168 Z" fill="${c}"/>` +
      `<path d="M316 168 Q306 128 276 122 Q262 104 236 112 Q212 98 190 114 Q166 100 146 116 Q118 108 104 128 Q90 140 84 168" fill="none" ${ZC_J} stroke-width="6"/>`; },
  // 추사: 갓(검은 말총이라 챙이 비친다) + 갓끈
  gat: () => `<ellipse cx="200" cy="88" rx="176" ry="30" fill="#1E1E24" fill-opacity=".72" ${ZC_J} stroke-width="6"/>` +
    `<path d="M146 86 L152 22 Q200 8 248 22 L254 86 Q200 98 146 86 Z" fill="#1E1E24" fill-opacity=".9" ${ZC_J} stroke-width="6"/>` +
    `<path d="M152 30 Q200 18 248 30" fill="none" stroke="#fff" stroke-width="4" opacity=".25"/>` +
    `<path d="M104 104 Q96 200 150 262 M296 104 Q304 200 250 262" fill="none" stroke="#1E1E24" stroke-width="4"/>`,
  // 세이건: 숱 많은 옆 가르마 머리(왼쪽에서 갈라 오른쪽으로 덮음)
  sagan: c => `<path d="M80 168 Q70 58 196 46 Q318 44 322 158 Q312 120 284 106 Q244 92 150 102 Q114 112 98 140 Q92 120 104 96 Q88 120 80 168 Z" fill="${c}" ${ZC_J} stroke-width="6"/>` +
    `<path d="M134 102 Q140 76 158 58" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" opacity=".6"/><path d="M170 84 Q220 70 270 92" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".22"/>`,
  // 카뮈: 납작하게 뒤로 넘긴 검은 머리(옆 가르마 선)
  camus: c => `<path d="M88 150 Q86 62 200 56 Q314 62 312 150 Q302 108 252 98 Q206 92 170 100 Q120 104 88 150 Z" fill="${c}" ${ZC_J} stroke-width="6"/>` +
    `<path d="M142 66 Q150 84 166 98 M188 60 Q236 64 286 96" fill="none" stroke="#fff" stroke-width="4" opacity=".22"/>`,
  // 사르트르: 뒤로 빗어 넘긴 얇은 머리
  sartre: c => `<path d="M94 140 Q96 66 200 60 Q304 66 306 140 Q290 104 246 98 Q200 108 154 98 Q110 104 94 140 Z" fill="${c}" ${ZC_J} stroke-width="6"/>` +
    `<path d="M150 74 Q200 64 250 74 M140 88 Q200 78 260 88" fill="none" stroke="#fff" stroke-width="3.5" opacity=".2"/>`
};
// 사르트르: 두꺼운 검은 테 동그란 안경(프랭클의 가는 회색 테와 다르게). 시선을 조금 따라간다.
const zcSartreGlass = (t, look) => { const lk = look || [0, 0], dx = lk[0] * 6, dy = lk[1] * 4;
  return `<g transform="translate(${f1(dx)} ${f1(dy)})" fill="none" stroke="#141414" stroke-linecap="round"><line x1="86" y1="182" x2="128" y2="186" stroke-width="8"/><line x1="314" y1="182" x2="272" y2="186" stroke-width="8"/>` +
    `<circle cx="165" cy="188" r="36" fill="#E8F0F8" fill-opacity=".22" stroke-width="13"/><circle cx="235" cy="188" r="36" fill="#E8F0F8" fill-opacity=".22" stroke-width="13"/><path d="M196 184 Q200 176 204 184" stroke-width="8"/>` +
    `<path d="M144 174 Q148 164 158 161" stroke="#fff" stroke-width="5" opacity=".75"/><path d="M214 174 Q218 164 228 161" stroke="#fff" stroke-width="5" opacity=".75"/></g>`; };
// 장자: 머리 둘레를 맴도는 나비 한 마리
const zcButterfly = (t) => { const a = t * 1.3, x = 200 + Math.cos(a) * 150, y = 70 + Math.sin(a * 2) * 22, fl = 0.45 + 0.55 * Math.abs(Math.sin(t * 14));
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(fl * 100) / 100} 1)"><path d="M0 0 Q-26 -30 -30 -6 Q-28 14 0 0 Q28 14 30 -6 Q26 -30 0 0 Z" fill="#F7C948" ${ZC_J} stroke-width="4"/><path d="M0 0 Q-16 16 -12 26 Q0 20 0 0 Q0 20 12 26 Q16 16 0 0 Z" fill="#F29A3A" ${ZC_J} stroke-width="3.5"/></g>`; };

/* ---------- 옷 표지(몸통 위) ---------- */
const ZC_BODY = {
  // 카뮈: 트렌치코트 허리띠 + 두 줄 단추
  trench: `<path d="M134 372 Q200 384 266 372 L268 396 Q200 408 132 396 Z" fill="#A8926A" ${ZC_J} stroke-width="5"/><rect x="186" y="374" width="28" height="24" rx="4" fill="none" stroke="#5A4A30" stroke-width="5"/>` +
    [[176, 300], [224, 300], [176, 340], [224, 340]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#5A4A30"/>`).join(''),
  // 세이건: 코듀로이 결(세로 줄)
  cord: `<g opacity=".22" stroke="#2A1A10" stroke-width="3">${[150, 162, 238, 250, 262].map(x => `<line x1="${x}" y1="270" x2="${x + (x < 200 ? -6 : 6)}" y2="404"/>`).join('')}</g>`
};

/* ---------- 소품(손 위치가 원점, holdR · holdL에 넣는다) ---------- */
const ZC_PROP = {
  lantern: t => { const fl = 0.85 + 0.15 * Math.sin(t * 11); return `<path d="M0 -6 V22" stroke="${INK}" stroke-width="5"/><circle cx="0" cy="68" r="${f1(54 * fl)}" fill="#FFD66B" opacity=".25"/><path d="M-22 24 H22 L18 34 H-18 Z" fill="#6B5A44" ${ZC_J} stroke-width="5"/>` +
    `<rect x="-18" y="34" width="36" height="58" rx="6" fill="#FFF2C2" ${ZC_J} stroke-width="5"/><path d="M0 76 Q-9 64 0 48 Q9 64 0 76 Z" fill="#F29A3A" transform="scale(1 ${f1(fl)})" transform-origin="0 76"/><path d="M-22 92 H22 L18 100 H-18 Z" fill="#6B5A44" ${ZC_J} stroke-width="5"/>`; },
  stick: `<path d="M-6 -18 Q4 -30 14 -20" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M-6 -18 Q4 -30 14 -20" fill="none" stroke="#7A5236" stroke-width="6" stroke-linecap="round"/><path d="M0 -18 L8 150" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M0 -18 L8 150" stroke="#7A5236" stroke-width="6" stroke-linecap="round"/>`,
  quill: `<path d="M0 0 Q30 -60 74 -96 Q60 -40 0 0 Z" fill="#FAF8F2" ${ZC_J} stroke-width="4"/><path d="M0 0 L60 -82" stroke="${INK}" stroke-width="3" opacity=".5"/><path d="M0 0 L-8 12" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
  slips: `<g transform="rotate(-20)"><rect x="-16" y="-50" width="32" height="100" rx="14" fill="#D9C38A" ${ZC_J} stroke-width="5"/><path d="M-16 -20 H16 M-16 20 H16" stroke="#8A6A3A" stroke-width="5"/></g>`,
  gourd: `<path d="M0 -4 V10" stroke="${INK}" stroke-width="5"/><circle cx="0" cy="26" r="16" fill="#D9B45A" ${ZC_J} stroke-width="5"/><circle cx="0" cy="62" r="26" fill="#D9B45A" ${ZC_J} stroke-width="5"/><path d="M-10 52 Q-4 46 4 46" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/>`,
  brush: `<g transform="rotate(16)"><rect x="-6" y="-70" width="12" height="80" rx="5" fill="#8A6440" ${ZC_J} stroke-width="4"/><path d="M-8 10 Q0 44 0 50 Q0 44 8 10 Z" fill="#2A2A30" ${ZC_J} stroke-width="4"/></g>`,
  notebook: `<g transform="translate(-34 -6) rotate(-8)"><rect x="-30" y="-40" width="60" height="76" rx="5" fill="#E8E2D2" ${ZC_J} stroke-width="5"/><path d="M-16 -18 H16 M-16 -4 H16 M-16 10 H8" stroke="${INK}" stroke-width="3" opacity=".4"/></g>`
};

/* ---------- 버릇 자세(엔진 자세 표와 같은 꼴) ---------- */
const zcPose = r => ({ armL: pts(r.armL), armR: pts(r.armR), legL: P['서기'].legL, legR: P['서기'].legR, hL: r.hL, hR: r.hR, fL: P['서기'].fL, fR: P['서기'].fR, dy: 0 });
const ZC_POSE = {
  ask: zcPose({ armL: '148,285 122,345 116,398', hL: [114, 406], armR: '252,285 292,260 304,206', hR: [306, 196] }),       // 손바닥을 들고 묻는다(손가락 하나만 세운 손은 그리지 않는다)
  wonder: zcPose({ armL: '148,285 122,345 116,398', hL: [114, 406], armR: '252,285 304,268 344,236', hR: [352, 228] }),     // 손바닥을 펴 하늘을 가리킨다
  hold: zcPose({ armL: '148,285 122,345 116,398', hL: [114, 406], armR: '252,285 286,330 306,370', hR: [310, 378] }),       // 소품을 앞으로 든다
  clasp: zcPose({ armL: '148,285 140,340 188,352', hL: [192, 352], armR: '252,285 260,340 212,352', hR: [208, 352] }),       // 두 손을 모아 인사
  write: zcPose({ armL: '148,285 132,340 170,364', hL: [176, 366], armR: '252,285 270,338 230,356', hR: [224, 356] }),       // 가슴 앞에서 적는다
  pocket: zcPose({ armL: '148,285 122,345 116,398', hL: [114, 406], armR: '252,285 282,340 266,394', hR: [262, 400] })      // 주머니(카뮈)
};

/* ---------- 인물 표 ----------
   o: char() 옵션. post: 그린 문자열을 고치는 함수(올린 영상 방식). k: 키 배율. pose · expr: 기본 버릇. from: 올린 영상에서 옮긴 경우 그 편. */
const ZC_CAST = {
  zero: { name: '제로', o: { vest: ZC_TEE, vshade: 'rgba(150,60,0,0.22)' }, expr: 'z빵긋', sign: '흰 머리 · 주황 티(올린 영상 그대로)' },
  socrates: { name: '소크라테스', from: '소크라테스 편', o: { vest: '#EFE8D8', vshade: 'rgba(0,0,0,0.14)', beard: ZC_SOCB, dress: '#C9AE7E', toga: '#C9AE7E' }, post: s => zcToes(zcSocHead(s)), k: 0.96,
    pose: 'ask', expr: 'z의심', sign: '벗겨진 이마 · 곱슬 흰 수염 · 넓적한 코 · 맨발' },
  diogenes: { name: '디오게네스', o: { vest: '#B59F7A', vshade: 'rgba(60,40,10,0.22)', dress: '#8E7A5A', patches: true, beard: '#8E8E96', hairFront: ZC_HEAD.scruff('#9A9AA2'), holdR: ZC_PROP.lantern }, post: zcToes,
    pose: 'hold', expr: 'z멍', sign: '빗지 않은 회색 머리 · 덥수룩한 수염 · 기운 옷 · 맨발 · 등불', propFn: 'lantern' },
  confucius: { name: '공자', o: { vest: '#F1E9D6', vshade: 'rgba(0,0,0,0.14)', robe: '#2F3E5C', topknot: '#2B2B2B', guan: true, longBeard: '#5E5E66' }, k: 1.08,
    pose: 'clasp', expr: 'z빵긋', sign: '큰 키 · 검은 관 · 긴 수염 · 남색 깃의 옷' },
  zhuangzi: { name: '장자', from: '008 쓸모없음 편', o: { vest: '#CFDCC8', vshade: 'rgba(0,0,0,0.15)', topknot: '#D9D9D9', longBeard: '#F4F4F4', robe: '#4E6E58', headFx: zcButterfly },
    expr: 'z졸음', sign: '흰 상투 · 긴 흰 수염 · 연둣빛 옷 · 머리 둘레 나비' },
  wonhyo: { name: '원효', from: '원효 편', o: { vest: '#9EA3AC', vshade: 'rgba(0,0,0,0.2)', robe: '#80858F', holdR: ZC_PROP.gourd },
    pose: 'hold', expr: 'z히죽', sign: '깎은 머리 · 잿빛 승복 · 표주박' },
  chusa: { name: '추사 김정희', o: { vest: '#F4F1EA', vshade: 'rgba(0,0,0,0.12)', robe: '#3A3A40', pencil: '#2B2B2B', hairFront: ZC_HEAD.gat(), holdR: ZC_PROP.brush },
    pose: 'hold', expr: '결심', sign: '갓 · 흰 도포 · 가는 수염 · 붓' },
  descartes: { name: '데카르트', from: '데카르트 편', o: { vest: '#2B2B33', vshade: 'rgba(0,0,0,0.3)', wig: '#3A2A1E', pencil: '#3A2A1E', bandCollar: true, holdR: ZC_PROP.quill },
    pose: 'write', expr: 'z의심', sign: '어깨까지 오는 검은 곱슬머리 · 가는 콧수염 · 흰 깃 · 깃펜' },
  nietzsche: { name: '니체', from: '니체 편', o: { vest: '#3B3F4E', vshade: 'rgba(0,0,0,0.28)', hair: '#5A4130', stache: '#5A4130', noMouth: true, collar: true, tie: '#1E2230', holdR: ZC_PROP.stick },
    pose: 'hold', expr: '결심', sign: '넘긴 머리 · 입을 덮는 큰 콧수염 · 검은 코트 · 지팡이' },
  schopenhauer: { name: '쇼펜하우어', from: '쇼펜하우어 편', o: { vest: '#3B3F4E', vshade: 'rgba(0,0,0,0.3)', collar: true, tie: '#F4F1EA', browW: 15,
    hairBack: `<g fill="#F4F4F4" stroke="${INK}" stroke-width="6" stroke-linejoin="round">${[-1, 1].map(sd => { const c = 200 + sd * 96, X = d => f1(c + sd * d); return `<path d="M${X(0)} 96 L${X(74)} 58 L${X(46)} 112 L${X(104)} 118 L${X(52)} 158 L${X(96)} 196 L${X(34)} 200 L${X(56)} 240 L${X(4)} 214 Z"/>`; }).join('')}</g>` },
    pose: 'pocket', expr: 'z삐짐', poodle: true, sign: '양옆으로 뻗친 흰 머리 · 짙은 눈썹 · 검은 코트 · 푸들' },
  camus: { name: '카뮈', o: { vest: '#C8B48E', vshade: 'rgba(70,50,10,0.2)', hairFront: ZC_HEAD.camus('#1E1E22'), collar: true, tie: '#2B2B30' }, post: s => zcOnTorso(s, ZC_BODY.trench),
    pose: 'pocket', expr: 'z히죽', sign: '넘겨 붙인 검은 머리 · 허리띠 맨 트렌치코트' },
  sartre: { name: '사르트르', o: { vest: '#7A6A5A', vshade: 'rgba(0,0,0,0.22)', hairFront: ZC_HEAD.sartre('#4A4440'), headFx: zcSartreGlass, collar: true, tie: '#2B2B30', holdL: ZC_PROP.notebook }, k: 0.9,
    pose: 'write', expr: '신남', sign: '작은 키 · 두꺼운 검은 테 동그란 안경 · 수첩' },
  sagan: { name: '칼 세이건', o: { vest: '#7A5236', vshade: 'rgba(40,20,0,0.25)', suit: '#2F3038', hairFront: ZC_HEAD.sagan('#4A3426'), browW: 16 }, post: s => zcOnTorso(s, ZC_BODY.cord),
    pose: 'wonder', expr: 'z빵긋', sign: '숱 많은 옆 가르마 갈색 머리 · 짙은 눈썹 · 코듀로이 재킷 + 검은 터틀넥' }
};

// 인물 함수: o(장면이 주는 옵션)가 표의 값을 덮는다. 키 배율 k는 s에 곱한다. 자세 이름이 버릇 자세면 표에서 찾는다.
const zcOf = id => { const c = ZC_CAST[id];
  return (o = {}) => { const pose = o.pose || c.pose; const q = Object.assign({}, ZC_BASE, c.o, o, { s: (o.s || 1) * (c.k || 1), pose: typeof pose === 'string' && ZC_POSE[pose] ? ZC_POSE[pose] : pose });
    if (c.propFn === 'lantern' && q.holdR === ZC_PROP.lantern) q.holdR = ZC_PROP.lantern(q.t || 0);
    if (!q.ex && c.expr) q.ex = { expr: c.expr, prev: c.expr, k: 1, blink: 0 };
    let s = char(q); if (c.post) s = c.post(s); return o.noHalo ? s : zcHalo(s); }; };
// 쇼펜하우어의 푸들(쇼펜하우어 편 그대로). x, y = 발 밑 가운데
function zcPoodle(x, y, s = 1, t = 0, o = {}) { const wag = Math.sin(t * 9) * 14;
  const puffC = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
  return zcHalo(`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1((o.flip ? -s : s) * 1000) / 1000} ${f1(s * 1000) / 1000})">` +
    `<g stroke="${INK}" stroke-width="7" stroke-linecap="round"><line x1="-50" y1="-50" x2="-54" y2="-6"/><line x1="-30" y1="-50" x2="-28" y2="-6"/><line x1="36" y1="-50" x2="38" y2="-6"/><line x1="56" y1="-50" x2="60" y2="-6"/></g>` +
    puffC(-54, -4, 11) + puffC(-28, -4, 11) + puffC(38, -4, 11) + puffC(60, -4, 11) +
    `<ellipse cx="4" cy="-70" rx="76" ry="38" fill="#fff" stroke="${INK}" stroke-width="6"/>` + `<g transform="rotate(${f1(wag)} -70 -86)"><line x1="-70" y1="-86" x2="-96" y2="-120" stroke="${INK}" stroke-width="6"/>${puffC(-100, -126, 16)}</g>` +
    puffC(70, -120, 34) + puffC(56, -150, 22) + `<ellipse cx="108" cy="-110" rx="22" ry="14" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="128" cy="-112" r="6" fill="${INK}"/><circle cx="78" cy="-124" r="5" fill="${INK}"/><ellipse cx="54" cy="-104" rx="14" ry="22" fill="#EDEDED" stroke="${INK}" stroke-width="5"/></g>`); }

const zcZero = zcOf('zero'), zcSocrates = zcOf('socrates'), zcDiogenes = zcOf('diogenes'), zcConfucius = zcOf('confucius'), zcZhuangzi = zcOf('zhuangzi'), zcWonhyo = zcOf('wonhyo'), zcChusa = zcOf('chusa');
const zcDescartes = zcOf('descartes'), zcNietzsche = zcOf('nietzsche'), zcSchopenhauer = zcOf('schopenhauer'), zcCamus = zcOf('camus'), zcSartre = zcOf('sartre'), zcSagan = zcOf('sagan');
const ZC_IDS = ['zero', 'socrates', 'diogenes', 'confucius', 'zhuangzi', 'wonhyo', 'chusa', 'descartes', 'nietzsche', 'schopenhauer', 'camus', 'sartre', 'sagan'];
