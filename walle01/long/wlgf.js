/* 월-E 편 1막(훅 h1~h14) — 회색 디스토피아(밝은 회청색) → 네온 화이트 우주선 라운지 → 밝은 남색 별하늘 카드 → 따뜻한 크림.
   작품 캐릭터(월-E · 이브 · 오토)와 영화 속 의자 · 옷은 그리지 않는다. 우리 것: 깡통이(녹슨 청록 깡통 로봇), 자동항법 기둥, 둥실 쿠션, 하늘색 잠옷 승객, 선장 모자 제로.
   한 편을 꿰는 표시 = 왼쪽 위 HUD '불편함 지수'(0.00% → … 끝에서 100%). */
const wlDefs = () => `<linearGradient id="wlGray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B4BCC8"/><stop offset="1" stop-color="#E2E5EA"/></linearGradient>
<linearGradient id="wlWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7FBFF"/><stop offset="1" stop-color="#DCEEFF"/></linearGradient>
<linearGradient id="wlSpace" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E2F70"/><stop offset=".6" stop-color="#3A56B0"/><stop offset="1" stop-color="#5B7BD6"/></linearGradient>
<linearGradient id="wlDust" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7D9A8"/><stop offset="1" stop-color="#F2E6CC"/></linearGradient>
<linearGradient id="wlCream" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFE8FB"/><stop offset="1" stop-color="#FFF6E0"/></linearGradient>
<linearGradient id="wlRoomNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9C6EE"/><stop offset="1" stop-color="#DCD8F6"/></linearGradient>
<radialGradient id="wlHolo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#BFF4FF" stop-opacity=".9"/><stop offset="1" stop-color="#7FE0FF" stop-opacity="0"/></radialGradient>
<radialGradient id="wlWarm" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE3A8" stop-opacity=".95"/><stop offset="1" stop-color="#FFC870" stop-opacity="0"/></radialGradient>
<filter id="wlBw"><feColorMatrix type="saturate" values="0"/></filter>
<clipPath id="wlPCard"><rect x="-150" y="-170" width="300" height="230" rx="12"/></clipPath>`;
const wlK = w => `stroke="#141414" stroke-width="${w}" stroke-linejoin="round"`;
const wlT = dzT;
const wlA = dzAt;
const wlStars = (t, n, seed, x0, y0, w, h) => Array.from({ length: n }, (_, i) => { const r = 2 + 3 * hash(seed * 31 + i * 7.3), tw = 0.55 + 0.45 * Math.sin(t * 2 + i * 1.7); return `<circle cx="${f1(x0 + w * hash(seed + i * 1.37))}" cy="${f1(y0 + h * hash(seed * 3 + i * 2.11))}" r="${f1(r)}" fill="#FFFFFF" opacity="${f1(tw)}"/>`; }).join('');
/* v2: 자막과 같은 말을 되풀이하는 칩은 그리지 않는다(이름 · 숫자 · 출처 · 물건 이름표 · 게임 수치만 남김) */
const WL_CUT = new Set(["감옥", "고통", "공포", "액시엄", "24시간", "20세기 정치철학자", "인간의 활동 · 세 갈래", "노동하는 동물 · Animal Laborans", "마찰 속에서", "주인공 로봇", "엔딩 크레딧", "상처받을 일 0", "24시간 배달", "고통 0", "배고픔 0", "디스토피아", "독재자", "회색 옷", "강제 노동", "감시 카메라", "쓰레기로 뒤덮인 지구", "초호화 크루즈 우주선", "푹신한 공중 의자", "배고프면", "컵에 담긴 식사", "영화 중반", "#cut", "낡은 지구 사진", "완벽한 낙원", "먼지투성이 지구", "따뜻한 로봇 영화", "지금의 우리", "가장 조용하고 아픈 위로", "20세기 디스토피아 문학", "전혀 다른 예언", "자유를 잃는다?", "『월-E』 속 액시엄", "강제로 묶었나?", "걸을 필요 없음", "고민할 필요 없음", "가장 소름 돋는 장면", "거대한 수영장", "별이 쏟아지는 창문", "평생 처음", "즉각적인 자극", "너무 완벽", "안락함", "생물학적 목숨만 유지", "액시엄을 통제하는 AI", "완벽하게 수행", "진짜 인간다운 삶", "불편하고", "예측 불가능한", "화면이 꺼진 뒤", "작은 정전기", "서툴고 어색한 감각", "진짜 삶 · 첫 순간", "기계처럼 무감각", "가장 먹먹한 역설", "홀로 지구에", "쓰레기 압축", "우주에서 가장 인간다운 존재", "효율만 따지면", "네모나게 뭉쳐 쌓기", "쓸모없는 물건", "낡은 비디오테이프", "손을 잡는 장면", "두 금속 손을 가만히", "비가 쏟아지는 날", "움직이지 않는 로봇", "투박한 뒷모습", "누구도 시키지 않았다", "단 하나의 새싹", "끝까지 지켜내려는 마음", "클라이맥스", "700년 만에", "처음으로 두 발로", "갓난아기처럼", "서툴고", "위태롭고", "땀이 나는", "잠깐 화면에서 눈을 떼고", "지금 우리의 자세", "우주선 액시엄", "손가락 하나만", "둥근 호버체어", "그리 다르지 않다", "너무 친절한 세상", "밖에 안 나가도", "안 부딪혀도", "AI와 화면이", "내 취향에 딱", "편하고 안전", "이유 모를 공허함", "우리 안의 인간성", "조용한 신호", "생존은 이제 그만", "흙먼지가 묻더라도", "진짜로 살아보고 싶다", "여전히 서툴고 약하다", "새싹을 함께 땅에", "서로의 손을 잡고", "내 발로 디딜 거친 땅", "맞잡을 따뜻한 손"]);
const wlChip = (t, t0, x, y, text, o) => WL_CUT.has(text) ? '' : gfChipAt(t, t0, x, y, text, o);
/* v2: 승객 잠옷은 유행이 바뀌기(a10 '파란') 전까지 복숭아색, 그 뒤로 파란색(1~2막 이어짐) */
const wlBlueT = () => wlA('a10', ['파란'], 0.5) + 0.9;
const wlBg = fill => `<rect x="-600" y="-600" width="3120" height="2280" fill="${fill}"/>`;

/* ---------- 왼쪽 위 HUD: 불편함 지수 (편을 꿰는 표시) ---------- */
function wlHud(t, o = {}) { const k = o.k == null ? 1 : o.k; if (k <= 0.01) return '';
  const gl = o.glitch || 0, jx = gl ? (hash(Math.floor(t * 30)) - 0.5) * 22 * gl : 0, red = gl && Math.floor(t * 14) % 2;
  const val = o.val || '0.00%', st = o.state || '완벽한 안락함 · 자동 주행 중', warm = o.warm || 0, ttl = o.title || '불편함 지수';
  return `<g data-qa="hud" transform="translate(${f1(48 + jx)} 36) scale(${f1(Math.min(1.04, k))})"><rect x="0" y="0" width="470" height="128" rx="20" fill="${red ? '#FFE3E6' : warm ? '#FFF4D6' : '#EAF7FF'}" stroke="${red ? '#E5484D' : warm ? '#E5A040' : '#4BB4E6'}" stroke-width="6"/>` +
    `<circle cx="34" cy="34" r="9" fill="${red ? '#E5484D' : '#3DD68C'}"/>` + wlT(54, 44, ttl, 30, warm ? '#8A5A1E' : '#3A5A78', { a: 'start', w: 800 }) + wlT(446, 52, val, 50, red ? '#E5484D' : warm ? '#B8501A' : '#1E3A5A', { a: 'end', w: 900 }) +
    `<path d="M24 74 H446" stroke="${warm ? '#F2D29A' : '#BFE3F6'}" stroke-width="4"/>` + wlT(24, 110, st, 28, warm ? '#8A5A1E' : '#4A6A88', { a: 'start', w: 700 }) +
    (o.crack ? `<path d="M120 0 L150 40 L130 70 L170 128" stroke="#141414" stroke-width="${f1(5 * o.crack)}" fill="none"/>` : '') + `</g>`; }

/* ---------- 우리 소품 · 인물 ---------- */
// 선장 모자(제로의 머리에 headFx로)
const WL_CAP = `<path d="M96 124 Q92 44 200 38 Q308 44 304 124 Z" fill="#FFFFFF" stroke="#141414" stroke-width="6" stroke-linejoin="round"/><rect x="96" y="104" width="208" height="22" fill="#2E3E7A" stroke="#141414" stroke-width="5"/><path d="M116 126 Q200 152 284 126" fill="#2A2A3E" stroke="#141414" stroke-width="5" stroke-linejoin="round"/><circle cx="200" cy="78" r="14" fill="#F2C14A" stroke="#141414" stroke-width="4"/>`;
const wlPass = emC({ vest: '#A8DAF5', vshade: 'rgba(40,90,140,0.18)' });                 // 하늘색 잠옷 승객
const wlCapt = emC({ vest: '#F4F4F8', vshade: 'rgba(0,0,0,0.12)', collar: true });      // 선장(흰 제복) + WL_CAP
const wlBoss = emC({ vest: '#5A6270', vshade: 'rgba(0,0,0,0.2)', collar: true });       // 회색 세계의 독재자(실존 인물 아님)
// 컵(뚜껑 + 빨대)
const wlCup = (x, y, s = 1, col = '#FF9BB8') => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M-26 -60 H26 L20 10 H-20 Z" fill="${col}" ${wlK(5)}/><rect x="-30" y="-70" width="60" height="14" rx="6" fill="#FFFFFF" ${wlK(4)}/><path d="M6 -70 L16 -108" stroke="#141414" stroke-width="10" stroke-linecap="round"/><path d="M6 -70 L16 -108" stroke="#7FE0FF" stroke-width="5" stroke-linecap="round"/></g>`;
// 둥실 쿠션(파스텔 빈백이 떠 있다): 뒤판 · 앞턱을 따로 돌려준다
const wlPodBack = (x, y, s, t, col = '#FFD6E4', seed = 0) => { const b = 8 * Math.sin(t * 1.4 + seed); return `<ellipse cx="${f1(x)}" cy="${f1(y + 110 * s)}" rx="${f1(130 * s)}" ry="${f1(22 * s)}" fill="#7FE0FF" opacity=".35"/><g transform="translate(${f1(x)} ${f1(y + b)}) scale(${s})"><path d="M-170 20 Q-196 -150 -110 -330 Q-60 -400 -10 -330 Q20 -200 60 -110 Q170 -100 190 -10 Q200 60 120 70 H-120 Q-180 70 -170 20 Z" fill="${col}" ${wlK(7)}/><path d="M-120 -260 Q-90 -300 -60 -280" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round" opacity=".7" fill="none"/></g>`; };
const wlPodFront = (x, y, s, t, col = '#FFD6E4', seed = 0) => { const b = 8 * Math.sin(t * 1.4 + seed); return `<g transform="translate(${f1(x)} ${f1(y + b)}) scale(${s})"><path d="M-150 -40 Q-10 -80 170 -40 Q200 20 150 70 H-130 Q-180 30 -150 -40 Z" fill="${col}" ${wlK(7)}/><rect x="90" y="-62" width="56" height="20" rx="8" fill="#FFFFFF" ${wlK(4)}/></g>`; };
// 홀로그램 판(얼굴 앞, 옆에서 본 모양 — 화면 내용은 보이지 않는다)
const wlHolo = (x, y, s, t, k = 1) => k <= 0.01 ? '' : `<g opacity="${f1(k)}"><path d="M${f1(x - 150 * s)} ${f1(y)} L${f1(x)} ${f1(y - 70 * s)} L${f1(x)} ${f1(y + 70 * s)} Z" fill="#9FEAFF" opacity="${f1(0.22 + 0.05 * Math.sin(t * 6))}"/><g transform="translate(${f1(x)} ${f1(y)}) scale(${s}) skewY(-8)"><rect x="-10" y="-90" width="34" height="180" rx="10" fill="#BFF4FF" stroke="#4BB4E6" stroke-width="6" opacity=".95"/><rect x="-2" y="-78" width="12" height="150" rx="5" fill="#FFFFFF" opacity=".8"/></g><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(120 * s)}" fill="url(#wlHolo)" opacity=".5"/></g>`;
// 쿠션에 반쯤 누운 승객(제로)
function wlRider(t, x, y, s, o = {}) { const seed = o.seed || 1, b = 8 * Math.sin(t * 1.4 + seed);
  let g = wlPodBack(x, y, s, t, o.col, seed);
  g += (o.who || (o.cap ? wlCapt : t < wlBlueT() ? wlPassP : wlPass))({ t, seed: 60 + seed, x: x - 10 * s, y: y - 40 * s + b, s: 0.78 * s, turn: o.turn == null ? 0.55 : o.turn, look: o.look || [0.9, -0.1], ex: o.ex || emEx('z멍'), rot: o.rot == null ? -14 : o.rot,
    pose: A2.pose(Object.assign({ dy: 60, hL: [150, 420], hR: [300, 330] }, o.pose || {})), headFx: o.cap ? WL_CAP : undefined });
  g += wlPodFront(x, y, s, t, o.col, seed);
  if (o.cup) g += wlCup(x + 34 * s, y - 168 * s + b, 0.62 * s);
  if (o.holo != null) g += wlHolo(x + 175 * s, y - 300 * s + b, s, t, o.holo);
  return g; }
// 깡통이: 녹슨 청록 깡통 몸 + 뚜껑 머리 + 점 두 개 눈 + 안테나 불빛 + 작은 바퀴 둘 (우리 로봇)
function wlCan(t, x, y, s, o = {}) { const bob = 3 * Math.sin(t * 3 + (o.seed || 0)), tilt = o.tilt || 0, look = o.look || 0, blink = (Math.floor(t * 10 + (o.seed || 0) * 7) % 37 === 0);
  const eyes = blink ? `<path d="M-38 -238 h22 M16 -238 h22" stroke="#141414" stroke-width="7" stroke-linecap="round"/>` : `<circle cx="${-27 + look * 8}" cy="-238" r="10" fill="#141414"/><circle cx="${27 + look * 8}" cy="-238" r="10" fill="#141414"/><circle cx="${-24 + look * 8}" cy="-242" r="3" fill="#FFF"/><circle cx="${30 + look * 8}" cy="-242" r="3" fill="#FFF"/>`;
  const aL = o.armL || [-110, -110], aR = o.armR || [110, -110];
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s * (o.flip ? -1 : 1))} ${f1(s)})"><ellipse cx="0" cy="6" rx="96" ry="14" fill="#000" opacity=".16"/>` +
    `<circle cx="-48" cy="-22" r="24" fill="#4A4A52" ${wlK(6)}/><circle cx="48" cy="-22" r="24" fill="#4A4A52" ${wlK(6)}/><circle cx="-48" cy="-22" r="8" fill="#B8B8C0"/><circle cx="48" cy="-22" r="8" fill="#B8B8C0"/>` +
    `<g transform="translate(0 ${f1(bob)}) rotate(${f1(tilt)} 0 -40)">` +
    `<path d="M-60 -150 L${aL[0]} ${aL[1]}" stroke="#141414" stroke-width="14" stroke-linecap="round"/><path d="M-60 -150 L${aL[0]} ${aL[1]}" stroke="#8A9A96" stroke-width="7" stroke-linecap="round"/><circle cx="${aL[0]}" cy="${aL[1]}" r="15" fill="#C9D2CF" ${wlK(5)}/>` +
    `<path d="M60 -150 L${aR[0]} ${aR[1]}" stroke="#141414" stroke-width="14" stroke-linecap="round"/><path d="M60 -150 L${aR[0]} ${aR[1]}" stroke="#8A9A96" stroke-width="7" stroke-linecap="round"/><circle cx="${aR[0]}" cy="${aR[1]}" r="15" fill="#C9D2CF" ${wlK(5)}/>` +
    `<rect x="-70" y="-190" width="140" height="160" rx="34" fill="#5FA39A" ${wlK(7)}/><path d="M-70 -150 H70 M-70 -70 H70" stroke="#3E7C74" stroke-width="5"/><circle cx="-34" cy="-110" r="14" fill="#C0783A" opacity=".75"/><circle cx="40" cy="-58" r="10" fill="#C0783A" opacity=".7"/>${o.back ? '<rect x="-40" y="-140" width="80" height="60" rx="8" fill="#4E8A82" stroke="#141414" stroke-width="4"/>' : '<rect x="-22" y="-130" width="44" height="30" rx="6" fill="#F2C14A" stroke="#141414" stroke-width="4" stroke-linejoin="round"/>'}` +
    `<path d="M-66 -196 Q0 -300 66 -196 Z" fill="#7DBDB3" ${wlK(7)}/>` + (o.back ? `<rect x="-58" y="-262" width="116" height="52" rx="24" fill="#7DBDB3" ${wlK(5)}/><circle cx="-30" cy="-236" r="5" fill="#3E7C74"/><circle cx="30" cy="-236" r="5" fill="#3E7C74"/>` : `<rect x="-58" y="-262" width="116" height="52" rx="24" fill="#F4F8F6" ${wlK(5)}/>${eyes}`) +
    `<path d="M0 -274 V-318" stroke="#141414" stroke-width="5"/><circle cx="0" cy="-324" r="10" fill="#FFD24A" ${wlK(4)}/><circle cx="0" cy="-324" r="${f1(26 + 6 * Math.sin(t * 4))}" fill="url(#wlWarm)" opacity=".8"/>` +
    (o.hold || '') + `</g></g>`; }
// 금 간 작은 화분 + 새싹(우리 물건)
const wlSprout = (x, y, s, t) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M-40 -60 H40 L30 0 H-30 Z" fill="#D8865A" ${wlK(5)}/><rect x="-46" y="-72" width="92" height="18" rx="6" fill="#E89A6A" ${wlK(5)}/><path d="M-12 -56 L-4 -30 L-14 -10" stroke="#141414" stroke-width="3" fill="none"/>` +
  `<g transform="rotate(${f1(4 * Math.sin(t * 1.8))} 0 -72)"><path d="M0 -72 Q-2 -110 0 -130" stroke="#3E8E52" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M0 -120 Q-40 -140 -46 -110 Q-20 -100 0 -116 Z" fill="#6CC77A" ${wlK(4)}/><path d="M0 -126 Q36 -156 48 -128 Q22 -112 0 -122 Z" fill="#7FD68A" ${wlK(4)}/></g></g>`;
// 자동항법 기둥: 흰 기둥 + 가로로 흐르는 차가운 빨간 빛줄
function wlAuto(t, x, y, s, o = {}) { const sweep = (Math.sin(t * 2.4) + 1) / 2, hot = o.hot || 0, fl = o.flicker && Math.floor(t * 16) % 2;
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><ellipse cx="0" cy="0" rx="120" ry="20" fill="#7FE0FF" opacity=".35"/><path d="M-70 0 L-56 -420 Q0 -460 56 -420 L70 0 Z" fill="#F7FAFC" ${wlK(7)}/><path d="M-40 -60 H40 M-44 -120 H44" stroke="#C8D4DE" stroke-width="5"/>` +
    `<rect x="-50" y="-360" width="100" height="44" rx="20" fill="#2A3050" ${wlK(5)}/><rect x="${f1(-44 + 64 * sweep)}" y="-350" width="24" height="24" rx="8" fill="${fl ? '#FFB0B0' : '#FF3A4A'}"/><rect x="-44" y="-346" width="88" height="16" rx="8" fill="#FF3A4A" opacity="${f1(0.25 + 0.4 * hot)}"/>` +
    `<circle cx="0" cy="-338" r="${f1(70 + 30 * hot)}" fill="#FF6A6A" opacity="${f1(0.12 + 0.25 * hot)}"/></g>`; }
// 철학자 카드(흑백 스틱맨 + 이름표): 실존 인물 사진 · 초상화 없음
function wlPhilCard(t, x, y, k, o) { if (k <= 0.01) return '';
  const port = `<g clip-path="url(#wlPCard)">${char(Object.assign({ t, seed: o.seed || 9, x: 0, y: 160, s: 0.6, ex: emEx(o.ex || 'z기본'), look: o.look || [0, 0], goggles: 'none', patch: false, vest: '#3A3F4A', suit: true, tie: '#666' }, o.opt || {}))}</g>`;
  return `<g data-qa="set" transform="translate(${f1(x)} ${f1(y)}) scale(${f1(Math.min(1.04, k))}) rotate(${o.rot || 0})" filter="url(#wlBw)"><rect x="-180" y="-250" width="360" height="480" rx="22" fill="#FFFFFF" ${wlK(7)}/><rect x="-180" y="-250" width="360" height="66" rx="22" fill="#2A2A2A"/><rect x="-180" y="-210" width="360" height="26" fill="#2A2A2A"/>` +
    wlT(0, -204, o.role, 30, '#FFFFFF', { w: 800 }) + `<rect x="-150" y="-170" width="300" height="230" rx="12" fill="#ECECEC" stroke="#141414" stroke-width="4"/>${port}` + wlT(0, 122, o.name, 44, '#141414') + wlT(0, 176, o.years, 28, '#555', { w: 700 }) + `</g>`; }
const WL_HUX = FC_GLS + `<path d="M92 150 Q96 60 200 52 Q304 60 308 150 Q290 100 240 92 Q190 84 150 104 Q110 114 92 150 Z" fill="#5A5A5A" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>`;
const WL_ARE = `<path d="M84 210 Q74 70 200 56 Q326 70 316 210 Q300 150 282 128 Q240 104 200 104 Q150 104 120 128 Q98 152 84 210 Z" fill="#3A3A3A" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>`;

/* ---------- 세트 ---------- */
// 회색 디스토피아(밝은 회청색 — 검게 칠하지 않는다)
function wlGrayWorld(t) { let g = wlBg('url(#wlGray)');
  g += [[-60, 300, 360], [260, 220, 300], [1460, 260, 340], [1720, 200, 320]].map(([x, h, w]) => `<rect x="${x}" y="${880 - h - 200}" width="${w}" height="${h + 200}" fill="#9EA6B2" stroke="#6E7682" stroke-width="5"/>` + Array.from({ length: 4 }, (_, r) => Array.from({ length: 3 }, (_, c) => `<rect x="${x + 40 + c * 90}" y="${880 - h - 160 + r * 90}" width="40" height="40" fill="#C8CED6"/>`).join('')).join('')).join('');
  g += [380, 1600].map(x => `<rect x="${x}" y="260" width="70" height="420" fill="#8A929E" stroke="#6E7682" stroke-width="5"/>` + Array.from({ length: 3 }, (_, i) => { const u = (t * 0.25 + i / 3) % 1; return `<circle cx="${f1(x + 35 + 60 * u)}" cy="${f1(250 - 220 * u)}" r="${f1(40 + 60 * u)}" fill="#D2D6DC" opacity="${f1(0.8 * (1 - u))}"/>`; }).join('')).join('');
  g += Array.from({ length: 5 }, (_, i) => { const x = ((i * 520 + t * 12) % 2600) - 300; return `<ellipse cx="${f1(x)}" cy="${90 + (i % 2) * 50}" rx="220" ry="60" fill="#A4ACB8" opacity=".8"/><ellipse cx="${f1(x + 120)}" cy="${70 + (i % 2) * 50}" rx="150" ry="50" fill="#AEB5C0" opacity=".8"/>`; }).join('');
  g += `<path d="M1080 140 L${f1(820 + 260 * Math.sin(t * 0.7))} 680 L${f1(1060 + 260 * Math.sin(t * 0.7))} 680 Z" fill="#F4F6F8" opacity=".35"/><rect x="1060" y="120" width="40" height="40" rx="8" fill="#6E7682" ${wlK(4)}/>`;
  g += `<rect x="-600" y="680" width="3120" height="200" fill="#B7BEC8"/>` + Array.from({ length: 34 }, (_, i) => `<path d="M${-560 + i * 90} 680 V880" stroke="#6E7682" stroke-width="10"/>`).join('') + `<path d="M-600 690 H2520" stroke="#6E7682" stroke-width="12"/>`;
  g += `<rect x="-600" y="880" width="3120" height="900" fill="#A9B0BA"/><path d="M-600 880 H2520" stroke="#141414" stroke-width="6"/>`;
  return g; }
// 감시 카메라(기둥 위, 좌우로 돈다)
const wlCctv = (t, x, y, s, k = 1) => { const a = 18 * Math.sin(t * 0.9); return k <= 0.01 ? '' : `<g transform="translate(${x} ${y}) scale(${f1(s * Math.min(1.04, k))})"><rect x="-14" y="0" width="28" height="560" fill="#7A828E" ${wlK(6)}/><g transform="rotate(${f1(a)})"><rect x="-150" y="-70" width="240" height="110" rx="20" fill="#D6DBE2" ${wlK(7)}/><rect x="-190" y="-58" width="60" height="86" rx="12" fill="#5A6270" ${wlK(6)}/><circle cx="-160" cy="-15" r="26" fill="#2A3050" ${wlK(5)}/><circle cx="-160" cy="-15" r="10" fill="#FF5A5A"/></g></g>`; };
// 네온 화이트 라운지(우주선 안)
function wlLounge(t, o = {}) { let g = wlBg('url(#wlWall)');
  g += [260, 960, 1660].map(x => `<circle cx="${x}" cy="330" r="150" fill="url(#wlSpace)" ${wlK(10)}/><circle cx="${x}" cy="330" r="150" fill="none" stroke="#DCEBFA" stroke-width="18"/>` + wlStars(t, 9, x, x - 110, 220, 220, 220)).join('');
  g += `<rect x="-600" y="40" width="3120" height="18" fill="#9FEAFF"/><rect x="-600" y="40" width="3120" height="18" fill="#FFFFFF" opacity="${f1(0.4 + 0.2 * Math.sin(t * 3))}"/><rect x="-600" y="560" width="3120" height="12" fill="#FFB8D6"/>`;
  g += `<rect x="-600" y="700" width="3120" height="1080" fill="#EAF4FF"/><path d="M-600 700 H2520" stroke="#141414" stroke-width="6"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${-200 + i * 300} 700 L${-700 + i * 420} 1300" stroke="#CFE4F8" stroke-width="6"/>`).join('');
  if (o.drift !== false) for (let i = 0; i < 6; i++) { const x = ((i * 380 + t * 40) % 2400) - 240, y = 640 + (i % 2) * 30; g += `<g opacity=".85"><ellipse cx="${f1(x)}" cy="${y + 30}" rx="60" ry="10" fill="#7FE0FF" opacity=".4"/><path d="M${f1(x - 60)} ${y} Q${f1(x - 70)} ${y - 70} ${f1(x - 30)} ${y - 100} Q${f1(x)} ${y - 60} ${f1(x + 60)} ${y - 30} Q${f1(x + 70)} ${y} ${f1(x + 50)} ${y + 10} H${f1(x - 50)} Z" fill="${['#FFD6E4', '#D6F0FF', '#FFF0C8'][i % 3]}" ${wlK(4)}/>${emMini(x + 4, y - 70, 0.55, { col: '#A8DAF5' })}</g>`; }
  return g; }

/* ======================= 장면 ======================= */
/* h1~h2: 우리가 아는 디스토피아 — 회색 도시, 채찍, 회색 옷의 강제 노동, 거대한 감시 카메라 */
// 선장 외침용 버럭: 김 방울은 모자 옆에서 조각처럼 보여서 뺀다(다른 눈 h10 지적)
E['wl버럭'] = Object.assign({}, E['z버럭'], { fx: t => `<path d="M178 240 L222 240 M192 227 L192 253 M208 227 L208 253" stroke="${INK}" stroke-width="3.5"/>` + zVein(288, 96, 1 + 0.12 * Math.abs(Math.sin(t * 8))) });
EM.wlgray = (t, lt, a) => { const s0 = emS0('wlgray'), L1 = emL1('h1'), L2 = emL1('h2');
  const tDys = wlA('h1', ['디스토피아'], 0.3), tDark = wlA('h1', ['끔찍', '어둡'], 0.75);
  const tBoss = wlA('h2', ['독재자', '무자비'], 0.1), tWhip = wlA('h2', ['채찍'], 0.22), tGray = wlA('h2', ['회색', '회세'], 0.36), tLabor = wlA('h2', ['강제', '노동'], 0.52), tCam = wlA('h2', ['감시', '감식', '카메라'], 0.7), tCtrl = wlA('h2', ['통제'], 0.9);
  let g = wlGrayWorld(t), ui = '';
  // 감시 카메라(오른쪽 큰 기둥)
  g += wlCctv(t, 1540, 230, lerp(0.9, 1.2, emE(t, tCam - 0.2, tCam + 0.4)), gfIn(t, tCam - 0.3));
  // 독재자(단 위) + 채찍
  const kb = gfIn(t, tBoss - 0.2), crack = t > tWhip ? Math.max(0, Math.sin(Math.min(1, (t - tWhip) * 3) * Math.PI)) : 0;
  if (kb > 0.01) { g += `<rect x="470" y="700" width="300" height="180" fill="#8A929E" ${wlK(6)}/><rect x="450" y="680" width="340" height="30" fill="#6E7682" ${wlK(5)}/>` + shadow(620, 682, 70, 0.3) + wlBoss({ t, seed: 2, x: 620, y: 680, s: 0.82, turn: 0.5, look: [0.8, 0.1], ex: emEx('z버럭'), pose: A2.pose({ hR: [lerp(300, 360, crack), lerp(300, 200, crack)] }) });
    if (t > tWhip - 0.3) { const hx = 620 + (lerp(300, 360, crack) - 200) * 0.82, hy = 680 + (lerp(300, 200, crack) - 560) * 0.82; g += `<path d="M${f1(hx)} ${f1(hy)} Q${f1(hx + 140)} ${f1(hy - 120 * crack + 60)} ${f1(hx + 260)} ${f1(hy + 80 - 160 * crack)}" stroke="#3A2A1E" stroke-width="8" fill="none" stroke-linecap="round"/>`; if (crack > 0.7) g += gfStarBurst(t, tWhip + 0.15, hx + 260, hy - 60, { n: 6, d: 0.4 }); } }
  // 회색 옷의 사람들: 상자를 지고 줄지어 간다
  const kw = gfIn(t, tGray - 0.2); if (kw > 0.01) for (let i = 0; i < 6; i++) { const x = ((i * 260 + 60 * (t - tGray)) % 1560) + 120 - (i % 2) * 20; if ((x > 1300 && x < 1560) || x < 330) continue; const st = Math.sin(t * 6 + i);
    g += `<g opacity="${f1(clamp(kw, 0, 1))}">${emMini(x, 850, 1.6, { col: '#8A929E', leg: 0.5 * st, arm: -0.6, face: 'none' })}<path d="M${f1(x - 26)} ${f1(850 - 134)} h14 M${f1(x + 12)} ${f1(850 - 134)} h14 M${f1(x - 12)} ${f1(850 - 108)} h24" stroke="#141414" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="${f1(x - 50)}" y="${f1(850 - 250)}" width="100" height="76" rx="8" fill="#B89A6A" ${wlK(6)}/></g>`; }
  // 제로(왼쪽 앞): 보는 사람
  g += shadow(170, 882, 80, 0.3) + emZ({ t, seed: 1, x: 170, y: 880, s: 0.92, turn: 0.5, look: [0.9, -0.2], ex: emEx(t > tCam ? 'z소름' : t > tDark ? 'z당황' : 'z기본'), pose: A2.pose({}) });
  g += gfEmote(t, tCtrl, ...gfAbove(170, 880, 0.92, 60, -40), 'sweat', { hold: 1.4 });
  ui += `<g opacity="${f1(gfOut(t, L1.t1 + 0.2, 0.3))}">${wlChip(t, tDys, 960, 240, '디스토피아', { size: 56, bg: '#D6DBE2' })}</g>`;
  if (t > L2.t0 - 0.1) ui += [[tBoss, '독재자', 620, 200], [tGray, '회색 옷', 900, 640], [tLabor, '강제 노동', 1150, 560], [tCam, '감시 카메라', 1440, 420]].map(([tt, s, x, y]) => wlChip(t, tt, x, y, s, { size: 36, bg: '#ECEEF2' })).join('');
  ui += `<g data-qa="cover" transform="translate(960 220)">${gfStamp(t, tCtrl + 0.1, '통제', { size: 70, rot: -8, col: '#5A6270' })}</g>`;
  return { g, over: ui, cam: [960, 540, lerp(1, 1.04, emE(t, L2.t0, L2.t1))] }; };

/* h3: 그런데 『월-E』는 — 회색 세계가 오른쪽부터 밀려나고 눈부신 네온 화이트 라운지가 들어온다. 가장 친절한 디스토피아 */
EM.wlflip = (t, lt, a) => { const s0 = emS0('wlflip'), L = emL1('h3');
  const tYear = wlA('h3', ['이천팔', '2008'], 0.12), tPix = wlA('h3', ['픽사'], 0.2), tFilm = wlA('h3', ['월이', '워리', '월-'], 0.35), tWeird = wlA('h3', ['섬뜩', '선뜻', '기묘'], 0.65), tDys = wlA('h3', ['디스토피아'], 0.86);
  const w = emE(t, tFilm - 0.3, tFilm + 0.5);
  let g = wlLounge(t);
  if (w < 1) g += `<g transform="translate(${f1(-1960 * w)} 0)">${wlGrayWorld(t)}${wlCctv(t, 1540, 230, 1.2, 1)}<rect x="470" y="700" width="300" height="180" fill="#8A929E" ${wlK(6)}/><rect x="450" y="680" width="340" height="30" fill="#6E7682" ${wlK(5)}/>${shadow(620, 682, 70, 0.3)}${wlBoss({ t, seed: 2, x: 620, y: 680, s: 0.82, turn: 0.5, look: [0.8, 0.1], ex: emEx('z버럭'), pose: A2.pose({}) })}${[880, 1120, 1360].map((x, i) => `${emMini(x, 850, 1.6, { col: '#8A929E', leg: 0.4 * Math.sin(t * 6 + i), arm: -0.6, face: 'none' })}<path d="M${x - 26} 716 h14 M${x + 12} 716 h14 M${x - 12} 742 h24" stroke="#141414" stroke-width="5" stroke-linecap="round"/><rect x="${x - 50}" y="600" width="100" height="76" rx="8" fill="#B89A6A" ${wlK(6)}/>`).join('')}${shadow(170, 882, 80, 0.3)}${emZ({ t, seed: 1, x: 170, y: 880, s: 0.92, turn: 0.5, look: [0.9, -0.2], ex: emEx('z의심'), pose: A2.pose({}) })}<path d="M1920 -600 V1700" stroke="#141414" stroke-width="12"/></g>`;
  // 승객 둘(쿠션에서 웃으며 화면을 본다) + 깡통이는 아직 없다
  if (w > 0.3) g += wlRider(t, 560, 760, 1, { seed: 1, cup: 1, holo: 1, ex: emEx('z빵긋') }) + wlRider(t, 1320, 780, 0.9, { seed: 3, col: '#D6F0FF', holo: 1, ex: emEx('z빵긋') });
  if (t > tWeird) g += gfEmote(t, tWeird, 700, 380, 'heart', { hold: 1.4 }) + gfEmote(t, tWeird + 0.3, 1440, 420, 'note', { hold: 1.2 });
  let ui = wlChip(t, tFilm, 960, 120, '『월-E』 · 2008 · 픽사', { size: 44, bg: '#FFFFFF' });
  ui += `<g data-qa="cover" transform="translate(960 250)">${gfStamp(t, tDys + 0.1, '가장 친절한 디스토피아', { size: 54, rot: -5, col: '#E5487A' })}</g>`;
  ui += wlHud(t, { k: gfIn(t, tFilm + 0.4) });
  return { g, over: ui, cam: [960, 540, lerp(1, 1.04, emE(t, L.t0, L.t1))] }; };      // v2: 천천히 다가가는 카메라

/* h4: 쓰레기로 뒤덮인 지구를 떠나 700년째 — 밝은 남색 우주, 갈색 지구, 우리 크루즈 우주선 */
EM.wlship = (t, lt, a) => { const s0 = emS0('wlship'), L = emL1('h4');
  const tEarth = wlA('h4', ['지구'], 0.15), tLeave = wlA('h4', ['떠나'], 0.25), tYears = wlA('h4', ['칠백', '700'], 0.4), tLux = wlA('h4', ['초호화', '크루즈', '초호', '크로즈'], 0.6), tName = wlA('h4', ['액시엄', '액시', '액션'], 0.88);
  let g = wlBg('url(#wlSpace)') + dzStars(t, 80, 4, -200, 1100);
  // 지구(왼쪽 아래): 갈색 안개 + 쓰레기 더미
  const ex = 340, ey = 700; g += `<circle cx="${ex}" cy="${ey}" r="230" fill="#C9A27A" ${wlK(8)}/><path d="M${ex - 200} ${ey - 60} Q${ex - 60} ${ey - 120} ${ex + 40} ${ey - 40} Q${ex + 140} ${ey + 20} ${ex + 210} ${ey - 30}" stroke="#9A7A5A" stroke-width="30" fill="none" opacity=".6"/>` +
    [[-120, -150], [-20, -190], [80, -160], [150, -110]].map(([dx, dy], i) => `<path d="M${ex + dx - 30} ${ey + dy + 30} L${ex + dx} ${ey + dy - 10} L${ex + dx + 34} ${ey + dy + 30} Z" fill="#8A6E50" ${wlK(4)}/><rect x="${ex + dx - 8}" y="${ey + dy + 4}" width="14" height="12" fill="#B8A07A" stroke="#141414" stroke-width="3"/>`).join('') + `<circle cx="${ex}" cy="${ey}" r="260" fill="#D8B48A" opacity=".18"/>`;
  // 우리 우주선: 길쭉한 흰 선체 + 줄지은 둥근 창 + 파스텔 돔 (오른쪽으로 떠간다)
  const sx = lerp(860, 1180, emE(t, tLeave - 0.4, L.t1 + 0.6)), sy = 420 + 10 * Math.sin(t * 1.2), ks = gfIn(t, tLeave - 0.5);
  if (ks > 0.01) g += `<g transform="translate(${f1(sx)} ${f1(sy)}) scale(${f1(Math.min(1.03, ks))}) rotate(-6)"><ellipse cx="-470" cy="20" rx="80" ry="34" fill="#9FEAFF" opacity="${f1(0.5 + 0.2 * Math.sin(t * 9))}"/><path d="M-440 -40 Q-460 -110 -300 -130 H300 Q480 -120 520 0 Q480 120 300 130 H-300 Q-460 110 -440 40 Z" fill="#F7FAFC" ${wlK(8)}/><path d="M-430 40 H500" stroke="#4BB4E6" stroke-width="16"/>` +
    Array.from({ length: 11 }, (_, i) => `<circle cx="${-320 + i * 64}" cy="-30" r="20" fill="#FFF3C4" stroke="#141414" stroke-width="4"/>`).join('') + Array.from({ length: 9 }, (_, i) => `<circle cx="${-280 + i * 66}" cy="80" r="14" fill="#BFF4FF" stroke="#141414" stroke-width="4"/>`).join('') +
    `<path d="M-120 -130 Q0 -250 140 -130 Z" fill="#FFD6E4" ${wlK(7)}/><path d="M-60 -170 Q0 -200 60 -170" stroke="#FFFFFF" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/></g>`;
  let ui = wlChip(t, tEarth, 340, 470, '쓰레기로 뒤덮인 지구', { size: 36, bg: '#F2E2C8' }) + wlChip(t, tYears, 960, 160, '700년째', { size: 52, bg: '#FFE14A', icon: 'clock' });
  ui += wlChip(t, tLux, sx + 60, sy + 230, '초호화 크루즈 우주선', { size: 38, bg: '#FFFFFF' }) + `<g opacity="${f1(gfOut(t, L.t1, 0.2))}">${wlChip(t, tName, sx + 60, sy + 310, '액시엄', { size: 46, bg: '#D6F0FF' })}</g>`;
  ui += gfRing(t, tName, sx, sy, 60, 520, '#BFF4FF', 10, 0.5);
  return { g, over: ui, cam: [960, 540, lerp(1, 1.05, emE(t, L.t0, L.t1))] }; };

/* h5: 독재자도 · 가난도 · 폭력도 · 노동도 없다 — 라운지의 안내판에 넷이 하나씩 지워진다 */
EM.wlnone = (t, lt, a) => { const s0 = emS0('wlnone'), L = emL1('h5');
  const T = [wlA('h5', ['독재자'], 0.15), wlA('h5', ['가난'], 0.35), wlA('h5', ['폭력'], 0.55), wlA('h5', ['노동'], 0.85)];
  let g = wlLounge(t), ui = '';
  // 안내판(세계 안의 물건): 흰 판 + 분홍 테
  g += `<rect x="460" y="150" width="1000" height="470" rx="30" fill="#FFFFFF" ${wlK(8)}/><rect x="460" y="150" width="1000" height="80" rx="30" fill="#FFB8D6" ${wlK(8)}/><rect x="460" y="200" width="1000" height="30" fill="#FFB8D6"/>` + wlT(960, 208, '액시엄에 없는 것', 44, '#1E1A24');
  const IC = [`<path d="M-40 20 L-20 -30 L0 0 L20 -30 L40 20 Z" fill="#F2C14A" ${wlK(5)}/>`, `<rect x="-40" y="-20" width="80" height="44" rx="8" fill="#B8A07A" ${wlK(5)}/><circle r="10" fill="#8A6E50"/>`, `<path d="M-40 -10 Q-40 -40 -10 -40 L20 -40 Q40 -40 40 -14 L40 30 H-40 Z" fill="#FFB8A0" ${wlK(5)}/>`, `<rect x="-44" y="-24" width="88" height="56" rx="6" fill="#B89A6A" ${wlK(5)}/><path d="M-44 0 H44" stroke="#141414" stroke-width="4"/>`];
  ['독재자', '가난', '폭력', '노동'].forEach((nm, i) => { const k = gfIn(t, T[i] - 0.15), x = 590 + i * 245, y = 420; if (k <= 0.01) return;
    g += `<g transform="translate(${x} ${y}) scale(${f1(Math.min(1.04, k))})"><rect x="-100" y="-120" width="200" height="230" rx="18" fill="#F4F8FC" ${wlK(5)}/><g transform="translate(0 -36)">${IC[i]}</g>${wlT(0, 80, nm, 40, '#1E1A24')}</g>`;
    ui += `<g data-qa="cover">${roX(x + 70, y - 90, 0.75, clamp((t - T[i] - 0.15) / 0.25, 0, 1))}</g>`; });
  g += wlRider(t, 260, 820, 0.8, { seed: 2, cup: 1, holo: 1, ex: emEx('z빵긋') }) + wlRider(t, 1660, 830, 0.8, { seed: 5, col: '#FFF0C8', holo: 1, ex: emEx('z멍') });
  ui += wlHud(t);
  return { g, over: ui, cam: [960, 540, lerp(1, 1.04, emE(t, L.t0, L.t1))] }; };      // v2: 천천히 다가가는 카메라

/* h6~h8: 둥실 쿠션에 반쯤 누운 제로 — 버튼(눌림 표시) → 작은 배달 드론이 컵을 손에 → 눈앞 20cm 홀로그램 → 24시간 웃음 → 완벽한 천국(뒤로 빠지며 수백 개의 쿠션) */
const wlDrone = (t, x, y, s, hold) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M-70 -40 H70" stroke="#141414" stroke-width="6"/><ellipse cx="-70" cy="-46" rx="${f1(40 * Math.abs(Math.sin(t * 40)) + 6)}" ry="6" fill="#BFF4FF" ${wlK(3)}/><ellipse cx="70" cy="-46" rx="${f1(40 * Math.abs(Math.cos(t * 40)) + 6)}" ry="6" fill="#BFF4FF" ${wlK(3)}/><ellipse cx="0" cy="0" rx="56" ry="40" fill="#FFFFFF" ${wlK(6)}/><rect x="-30" y="-12" width="60" height="18" rx="9" fill="#2A3050"/><circle cx="${f1(-12 + 6 * Math.sin(t * 3))}" cy="-3" r="5" fill="#7FE0FF"/><circle cx="${f1(12 + 6 * Math.sin(t * 3))}" cy="-3" r="5" fill="#7FE0FF"/><path d="M-14 38 L-20 60 M14 38 L20 60" stroke="#141414" stroke-width="6" stroke-linecap="round"/>${hold ? wlCup(0, 130, 0.6) : ''}</g>`;
EM.wlchair = (t, lt, a) => { const s0 = emS0('wlchair'), L6 = emL1('h6'), L7 = emL1('h7'), L8 = emL1('h8');
  const tSoft = wlA('h6', ['푹신', '공중'], 0.3), tLie = wlA('h6', ['누워'], 0.6), tHung = wlA('h7', ['배가', '고프'], 0.05), tBtn = wlA('h7', ['버튼'], 0.12), tCup = wlA('h7', ['컵'], 0.2), tDeliv = wlA('h7', ['배달'], 0.38);
  const tBore = wlA('h7', ['심심'], 0.45), tCm = wlA('h7', ['이십', '센티', '20'], 0.55), tHolo = wlA('h7', ['홀로그램'], 0.66), tDay = wlA('h7', ['이십사', '24'], 0.8), tLaugh = wlA('h7', ['웃음'], 0.9), tWorry = wlA('h8', ['걱정'], 0.3), tHeaven = wlA('h8', ['천국'], 0.8);
  const zx = 820, zy = 780, zs = 1.15, b = 8 * Math.sin(t * 1.4 + 1);
  let g = wlLounge(t), ui = '';
  // 뒤쪽 줄지은 쿠션들(h8에서 카메라가 빠지면 보인다)
  for (let r = 0; r < 2; r++) for (let c = 0; c < 9; c++) { const x = -500 + c * 360 + r * 180, y = 640 + r * 0; if (Math.abs(x - zx) < 300 && r === 1) continue; g += `<g opacity=".95">${wlRider(t, x, y, 0.5, { seed: 10 + c + r * 9, col: ['#FFD6E4', '#D6F0FF', '#FFF0C8'][(c + r) % 3], holo: 1, ex: emEx('z멍') })}</g>`; }
  // 제로의 쿠션
  const gotCup = t > tDeliv + 0.5, ate = t > tDeliv + 0.5;
  g += wlRider(t, zx, zy, zs, { seed: 1, cup: gotCup, holo: gfIn(t, tHolo - 0.3) * 1, ex: emEx(t > tLaugh ? 'z히죽' : t > tHolo ? 'z멍' : t > tLie ? 'z빵긋' : 'z기본'), pose: gotCup ? {} : { hR: [300, 420] } });
  // 팔걸이 버튼: 눌림 표시(손가락 없음)
  const bx = zx + 120 * zs, by = zy - 30 * zs + b, pr = t > tBtn && t < tBtn + 0.4;
  g += `<circle cx="${f1(bx)}" cy="${f1(by)}" r="${pr ? 18 : 24}" fill="${t > tBtn ? '#3DD68C' : '#FF9BB8'}" ${wlK(5)}/><circle cx="${f1(bx - 6)}" cy="${f1(by - 6)}" r="6" fill="#FFFFFF" opacity=".8"/>` + gfRing(t, tBtn, bx, by, 20, 130, '#3DD68C', 10, 0.45);
  // 배달 드론: 오른쪽 위에서 날아와 컵을 손에 넘기고 돌아간다
  const din = emE(t, tCup - 0.6, tDeliv + 0.2), dout = emE(t, tDeliv + 0.5, tDeliv + 1.2), hand = [zx + 92 * zs, zy - 196 * zs + b];
  if (din > 0.01 && dout < 1) g += wlDrone(t, lerp(1900, hand[0], din) + 900 * dout, lerp(80, hand[1] - 130 * 0.9 - 10, din) - 300 * dout, 0.9, !gotCup);
  // 20cm 자(얼굴과 홀로그램 사이) · 24시간 시계 · 웃음 기호
  const fx = zx + 10, fy = zy - 40 * zs - 330 * 0.78 * zs + b, hx = zx + 175 * zs;
  if (t > tCm - 0.1 && t < L8.t0) g += `<g opacity="${f1(gfIn(t, tCm - 0.1) * gfOut(t, tDay + 0.4, 0.3))}"><path d="M${f1(fx + 70)} ${f1(fy + 20)} H${f1(hx - 14)}" stroke="#E5484D" stroke-width="7"/><path d="M${f1(fx + 70)} ${f1(fy)} v40 M${f1(hx - 14)} ${f1(fy)} v40" stroke="#E5484D" stroke-width="7"/></g>` + `<g opacity="${f1(gfOut(t, tDay + 0.4, 0.3))}">${wlChip(t, tCm, (fx + 70 + hx) / 2, fy - 50, '20cm', { size: 40, bg: '#FFFFFF' })}</g>`;
  ui += `<g opacity="${f1(gfOut(t, L8.t0, 0.3))}">${wlChip(t, tDay, hx + 210, fy - 60, '24시간', { size: 42, bg: '#FFE14A', icon: 'clock' })}</g>`;
  if (t > tLaugh) for (let i = 0; i < 4; i++) g += gfEmote(t, tLaugh + i * 0.25, hx + 40 + i * 50, fy - 140 - (i % 2) * 40, i % 2 ? 'note' : 'heart', { hold: 1.6 });
  g += `<g opacity="${f1(gfOut(t, tHung, 0.3))}">${wlChip(t, tSoft, zx - 330, zy - 380, '푹신한 공중 의자', { size: 40, bg: '#FFFFFF' })}</g>`; ui += '' + `<g opacity="${f1(gfOut(t, tCup, 0.3))}">${wlChip(t, tHung, bx + 160, by - 140, '배고프면', { size: 36, bg: '#FFF0C8' })}</g>` + `<g opacity="${f1(gfOut(t, tBore, 0.3))}">${wlChip(t, tCup + 0.2, hand[0] + 260, hand[1] + 60, '컵에 담긴 식사', { size: 36, bg: '#FFE3EA' })}</g>`;
  // h8: 천국
  ui += `<g data-qa="cover" transform="translate(960 300)">${gfStamp(t, tHeaven + 0.1, '걱정 0', { size: 72, rot: -6, col: '#E5487A' })}</g>`;
  if (t > tHeaven) ui += gfTwinkle(t, 720, 260, 24, 1, '#FFD24A') + gfTwinkle(t, 1220, 250, 20, 2, '#FFD24A');
  ui += wlHud(t, { k: 1 }) + wlHudFlash(t, tWorry, '#4BB4E6');
  const pull = emE(t, L8.t0 - 0.2, L8.t1 + 0.3);
  return { g, over: ui, cam: [lerp(900, 960, pull), lerp(560, 520, pull), lerp(1.08, 0.82, pull)] }; };

/* h9~h10: 선장실 — 선장 모자를 쓴 제로가 낡은 지구 사진(우리 그림)을 들여다보다가, 자동항법 기둥을 향해 외친다 */
const wlPhoto = (x, y, s, rot, kind, k) => k <= 0.01 ? '' : `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${rot}) scale(${f1(s * Math.min(1.04, k))})"><rect x="-90" y="-100" width="180" height="200" rx="6" fill="#FFF8E7" ${wlK(5)}/><rect x="-74" y="-84" width="148" height="128" fill="${['#9ED0F0', '#FFE3A8', '#BFE8A0'][kind]}"/>` +
  (kind === 0 ? `<path d="M-74 44 V10 Q-30 -10 0 10 Q40 -6 74 12 V44 Z" fill="#6CBF86"/><circle cx="40" cy="-50" r="16" fill="#FFE14A"/>` : kind === 1 ? `${emMini(-30, 30, 0.7, { col: '#E5487A', arm: -0.8 })}${emMini(30, 30, 0.7, { col: '#4A8AD0', arm: -0.8 })}` : `<path d="M-74 44 L-20 -20 L20 -20 L74 44 Z" fill="#8FC86A"/>${Array.from({ length: 4 }, (_, i) => `<path d="M${-50 + i * 34} 40 L${-14 + i * 10} -16" stroke="#5A8A3A" stroke-width="4"/>`).join('')}`) +
  `<rect x="-90" y="-100" width="180" height="200" rx="6" fill="#E8C98A" opacity=".18"/>${wlT(0, 84, ['푸른 하늘', '춤', '농사'][kind], 26, '#5A4632', { w: 800 })}</g>`;
EM.wlbridge = (t, lt, a) => { const s0 = emS0('wlbridge'), L9 = emL1('h9'), L10 = emL1('h10');
  const tMid = wlA('h9', ['중반'], 0.08), tYears = wlA('h9', ['칠백', '700'], 0.2), tCapt = wlA('h9', ['선장'], 0.38), tPhoto = wlA('h9', ['사진'], 0.5), tLook = wlA('h9', ['들여다'], 0.6), tAuto = wlA('h9', ['자동항법', '자동'], 0.72), tAI = wlA('h9', ['오토', '에이아이'], 0.8), tCry = wlA('h9', ['외칩', '울부짖'], 0.92);
  const tSurv = wlA('h10', ['살아남'], 0.3), tLive = wlA('h10', ['살고'], 0.75);
  let g = wlBg('url(#wlWall)'), ui = '';
  // 넓은 전면 창(밝은 남색 우주 + 별) · 계기판
  g += `<rect x="120" y="90" width="1680" height="470" rx="40" fill="url(#wlSpace)" ${wlK(10)}/>` + wlStars(t, 46, 7, 150, 110, 1620, 430) + `<circle cx="1500" cy="300" r="70" fill="#C9A27A" ${wlK(6)}/><circle cx="1500" cy="300" r="90" fill="#D8B48A" opacity=".25"/>` + `<path d="M120 320 H1800" stroke="#DCEBFA" stroke-width="10"/>`;
  g += `<rect x="-600" y="700" width="3120" height="1080" fill="#EAF4FF"/><path d="M-600 700 H2520" stroke="#141414" stroke-width="6"/><rect x="300" y="600" width="1320" height="100" rx="20" fill="#F7FAFC" ${wlK(7)}/>` + Array.from({ length: 10 }, (_, i) => `<circle cx="${380 + i * 120}" cy="650" r="14" fill="${['#7FE0FF', '#FFB8D6', '#3DD68C'][i % 3]}" ${wlK(4)}/>`).join('');
  // 자동항법 기둥(오른쪽)
  const hot = emE(t, tAuto - 0.2, tAuto + 0.4) * 0.6 + (t > L10.t0 ? 0.4 : 0);
  g += wlAuto(t, 1480, 880, 1.05, { hot, flicker: t > tLive });
  // 선장(제로 + 선장 모자): 쿠션에 앉아 사진을 본다 → 몸을 돌려 외친다
  const shout = t > tCry - 0.15, sh = gfShake(t, tLive, 10, 0.5);
  g += wlRider(t, 700 + sh[0], 860, 1.1, { seed: 4, cap: 1, col: '#F0F4FA', turn: shout ? 0.7 : t > tAuto ? 0.6 : 0.1, look: shout ? [1, -0.2] : t > tAuto ? [1, -0.1] : [0.2, 0.6], ex: shout ? emTalkEx(t > tLive - 0.2 ? 'wl버럭' : 'z결심', t) : emEx(t > tLook ? 'z울먹' : 'z멍'),
    pose: shout ? { hL: [170, 360], hR: [330, 240] } : { hL: [230, 330], hR: [290, 330] }, rot: shout ? -4 : -10 });
  // 낡은 지구 사진 셋(손 앞에서 부채꼴) — 외칠 때는 내려놓는다(팔걸이 위)
  const kp = gfIn(t, tPhoto - 0.2), put = emE(t, L10.t0 - 0.4, L10.t0);
  if (kp > 0.01) [[-130, -8, 0], [0, 0, 1], [130, 8, 2]].forEach(([dx, r, kd], i) => { g += wlPhoto(lerp(880 + dx * 0.9, 860 + i * 104, put), lerp(725 + Math.abs(dx) * 0.2, 820, put), lerp(0.85, 0.45, put), r, kd, gfIn(t, tPhoto - 0.2 + i * 0.15)); });
  ui += `<g opacity="${f1(gfOut(t, tCapt, 0.3))}">${wlChip(t, tMid, 960, 140, '영화 중반', { size: 40, bg: '#FFFFFF' })}</g>` + `<g opacity="${f1(gfOut(t, L10.t0, 0.3))}">${wlChip(t, tYears, 360, 520, '#cut', { size: 44, bg: '#FFE14A', icon: 'clock' })}${wlChip(t, tCapt, 640, 250, '선장', { size: 40, bg: '#FFFFFF' })}${wlChip(t, tPhoto + 0.1, 1060, 420, '낡은 지구 사진', { size: 36, bg: '#FFF8E7' })}</g>`;
  ui += `<g opacity="${f1(gfOut(t, L10.t1, 0.3))}">${wlChip(t, tAI, 1480, 380, '자동항법 AI', { size: 40, bg: '#FFE3E6' })}</g>`;
  ui += gfEmote(t, tLook, ...gfAbove(700, 860, 0.86, 40, -40), 'dots', { hold: 1.4 });
  // 외침: 화면이 흔들리고 HUD가 깨질 듯 흔들린다
  if (t > tLive) ui += gfStarBurst(t, tLive, 820, 420, { n: 9, d: 0.5 });
  ui += wlHud(t, { glitch: t > tSurv ? emE(t, tSurv, tLive) : 0, val: t > tLive ? '??.??%' : '0.00%', state: t > tLive ? '경고 · 자동 주행 거부' : undefined });
  const zc = emE(t, L10.t0 - 0.4, L10.t0 + 0.6);
  return { g, over: ui, cam: [lerp(960, 860, zc) + sh[0], lerp(540, 520, zc), lerp(1, 1.16, zc)] }; };

/* h10x: 말 없는 카드 — 밝은 남색 별하늘, 생존(Survive) vs 삶(Live), 영화 대사(영문) */
EM.wlcard = (t, lt, a) => { const k1 = gfIn(lt, 0.05), k2 = gfIn(lt, 0.3), kq = gfIn(lt, 0.5), pl = lt > 0.8 ? 1 + 0.05 * Math.sin((lt - 0.8) * 9) : 1;      // v2: 카드가 1.8초라 빨리 뜨고, '삶' 카드가 두근거린다
  let g = wlBg('url(#wlSpace)') + dzStars(t, 90, 11, -200, 1100) + gfMoon(1680, 170, 40, t), ui = '';
  ui += `<g transform="translate(560 520) scale(${f1(Math.min(1.04, k1))})"><rect x="-300" y="-170" width="600" height="340" rx="30" fill="#E3EEF8" ${wlK(8)}/>${wlT(0, -30, '생존', 110, '#3A5A78', { serif: 1 })}${wlT(0, 90, 'Survive', 64, '#6A8AA8', { serif: 1 })}</g>`;
  ui += `<g transform="translate(1360 520) scale(${f1(Math.min(1.04, k2) * pl)})"><rect x="-300" y="-170" width="600" height="340" rx="30" fill="#FFF3D6" ${wlK(8)}/>${wlT(0, -30, '삶', 120, '#B86A1A', { serif: 1 })}${wlT(0, 90, 'Live', 70, '#D8862A', { serif: 1 })}</g>`;
  ui += `<g transform="translate(960 520) scale(${f1(Math.min(1.04, k2))})"><circle r="64" fill="#FFFFFF" ${wlK(7)}/>${wlT(0, 18, 'vs', 54, '#1E1A24')}</g>`;
  ui += `<g opacity="${f1(clamp(kq, 0, 1))}">${wlT(960, 210, '"I don\'t want to survive. I want to live!"', 50, '#FFF6E0', { serif: 1 })}</g>`;
  return { g, over: ui, cam: [960, 540, 1] }; };

/* h11: 왜 완벽한 낙원을 스스로 부수고 먼지투성이 지구로? — 왼쪽 라운지(금이 간다) | 오른쪽 먼지 낀 땅 + 화분의 새싹 */
EM.wlwhy = (t, lt, a) => { const s0 = emS0('wlwhy'), L = emL1('h11');
  const tPain = wlA('h11', ['고통'], 0.15), tHung = wlA('h11', ['배고픔'], 0.28), tPara = wlA('h11', ['낙원', '나건'], 0.42), tBreak = wlA('h11', ['부수', '푸수'], 0.55), tDust = wlA('h11', ['먼지'], 0.7), tBack = wlA('h11', ['돌아가'], 0.85), tQ = wlA('h11', ['했을까'], 0.95);
  let g = `<g clip-path="url(#wlHalfL)">${wlLounge(t, { drift: false })}${wlRider(t, 520, 800, 0.95, { seed: 6, cup: 1, holo: 1, ex: emEx(t > tBreak ? 'z충격' : 'z멍') })}</g>`;
  g += `<defs><clipPath id="wlHalfL"><rect x="-600" y="-600" width="1560" height="2280"/></clipPath><clipPath id="wlHalfR"><rect x="960" y="-600" width="1560" height="2280"/></clipPath></defs>`;
  g += `<g clip-path="url(#wlHalfR)">${wlBg('url(#wlDust)')}${gfSun(1640, 220, 60, t)}${gfHill(700, 70, 900, '#E2BE8A', 300)}<rect x="-600" y="880" width="3120" height="900" fill="#D8B48A"/><path d="M-600 880 H2520" stroke="#141414" stroke-width="6"/>` +
    [[1100, 870], [1780, 880], [1260, 900]].map(([x, y], i) => `<path d="M${x - 70} ${y} L${x - 20} ${y - 60} L${x + 40} ${y - 30} L${x + 80} ${y} Z" fill="#B8946A" ${wlK(4)}/>`).join('') + `${wlSprout(1440, 880, 1.5, t)}</g>`;
  if (t > tDust) g += Array.from({ length: 10 }, (_, i) => { const u = ((t - tDust) * 0.4 + i / 10) % 1; return `<circle cx="${f1(1000 + i * 90 + 30 * Math.sin(t + i))}" cy="${f1(860 - 300 * u)}" r="${f1(6 + 8 * u)}" fill="#E8D4B0" opacity="${f1(0.7 * (1 - u))}"/>`; }).join('');
  g += `<path d="M960 -600 V1700" stroke="#141414" stroke-width="10"/>`;
  // 스스로 부순다: 왼쪽 유리에 금
  const cr = emE(t, tBreak - 0.05, tBreak + 0.4);
  if (cr > 0.01) g += `<path d="M960 300 L${f1(960 - 200 * cr)} ${f1(300 + 90 * cr)} L${f1(960 - 300 * cr)} ${f1(300 + 40 * cr)} M${f1(960 - 200 * cr)} ${f1(300 + 90 * cr)} L${f1(960 - 260 * cr)} ${f1(300 + 260 * cr)} M960 300 L${f1(960 - 120 * cr)} ${f1(300 - 160 * cr)}" stroke="#141414" stroke-width="8" fill="none"/>`;
  let ui = wlChip(t, tPain, 300, 250, '고통 0', { size: 38, bg: '#FFFFFF' }) + wlChip(t, tHung, 640, 250, '배고픔 0', { size: 38, bg: '#FFFFFF' }) + wlChip(t, tPara, 470, 340, '완벽한 낙원', { size: 44, bg: '#FFE3EA' });
  ui += wlChip(t, tDust, 1440, 470, '먼지투성이 지구', { size: 40, bg: '#F2E2C8' });
  if (t > tQ - 0.1) ui += `<g transform="translate(960 560) scale(${f1(gfIn(t, tQ - 0.1))})"><circle r="90" fill="#FFFFFF" ${wlK(8)}/>${wlT(0, 40, '?', 120, '#E5487A')}</g>`;
  ui += wlHud(t, { crack: cr });
  return { g, over: ui, cam: [960, 540, 1] }; };

/* h12: 헉슬리 · 아렌트의 시선 — 흑백 스틱맨 카드 둘, 가운데로 깡통이가 화분을 안고 굴러 들어온다(따뜻한 로봇 영화) */
EM.wlphil = (t, lt, a) => { const s0 = emS0('wlphil'), L = emL1('h12');
  const tHux = wlA('h12', ['작가', '헉슬리', '올더스'], 0.1), tAre = wlA('h12', ['아렌트', '한나'], 0.5), tEye = wlA('h12', ['시선'], 0.65), tWarm = wlA('h12', ['따뜻한', '로봇'], 0.8);
  let g = wlBg('url(#wlCream)') + gfClouds(t, 120, 3, 5, 6, 0.8) + `<rect x="-600" y="880" width="3120" height="900" fill="#F2E2C0"/><path d="M-600 880 H2520" stroke="#141414" stroke-width="6"/>`;
  g += `<path d="M960 -100 L700 880 H1220 Z" fill="#FFE9B8" opacity="${f1(0.55 * gfIn(t, tWarm - 0.3))}"/>`;
  g += wlPhilCard(t, 420, 430, gfIn(t, tHux - 0.15), { role: '영국 작가', name: '올더스 헉슬리', years: '1894 ~ 1963', seed: 21, ex: 'z의심', look: [0.4, 0], opt: { headFx: WL_HUX }, rot: -3 });
  g += wlPhilCard(t, 1500, 430, gfIn(t, tAre - 0.15), { role: '철학자', name: '한나 아렌트', years: '1906 ~ 1975', seed: 22, ex: 'z결심', look: [-0.4, 0], opt: { headFx: WL_ARE, suit: false, vest: '#4A4F5A', tie: undefined }, rot: 3 });
  const cx = lerp(2140, 960, emE(t, tWarm - 0.7, tWarm + 0.3));
  g += wlCan(t, cx, 880, 1.05, { seed: 1, look: -0.4, armL: [-70, -100], armR: [70, -100], hold: wlSprout(0, -96, 0.9, t) });
  let ui = '';
  if (t > tEye) ui += [[420, 700], [1500, 700]].map(([x, y]) => `<path d="M${x} ${y} Q${(x + 960) / 2} ${y + 60} ${lerp(x, 960, 0.8)} ${y + 90}" stroke="#E5A040" stroke-width="7" stroke-dasharray="14 12" fill="none" opacity="${f1(gfIn(t, tEye))}"/>`).join('');
  ui += wlChip(t, tWarm, 960, 300, '따뜻한 로봇 영화', { size: 44, bg: '#FFF3C4', icon: 'heart' }) + gfEmote(t, tWarm + 0.4, cx + 90, 520, 'heart', { hold: 1.4 });
  return { g, over: ui, cam: [960, 540, lerp(1, 1.04, emE(t, L.t0, L.t1))] }; };      // v2: 천천히 다가가는 카메라

/* h13: 동화가 아니라 — 침대에 누워 폰을 쥔 우리(제로), 침대 위로 둥실 쿠션 윤곽이 겹친다. HUD가 이 방에도 뜬다. 깡통이가 화분을 머리맡에 놓는다(조용하고 아픈 위로) */
EM.wlbed = (t, lt, a) => { const s0 = emS0('wlbed'), L = emL1('h13');
  const tTale = wlA('h13', ['동화'], 0.15), tNot = wlA('h13', ['아니라'], 0.22), tPhone = wlA('h13', ['스마트폰'], 0.35), tLie = wlA('h13', ['누워'], 0.45), tUs = wlA('h13', ['우리'], 0.52), tQuiet = wlA('h13', ['조용'], 0.68), tComfort = wlA('h13', ['위로'], 0.8), tReal = wlA('h13', ['깨닫'], 0.92);
  let g = wlBg('url(#wlRoomNight)') + `<rect x="-600" y="840" width="3120" height="900" fill="#A99CC8"/><path d="M-600 840 H2520" stroke="#141414" stroke-width="6"/>`;
  g += `<rect x="1180" y="120" width="460" height="330" rx="12" fill="#2E4296" ${wlK(8)}/>` + wlStars(t, 14, 3, 1200, 135, 420, 200) + `<circle cx="1540" cy="210" r="36" fill="#FFF6D8" ${wlK(4)}/>` + Array.from({ length: 6 }, (_, i) => `<rect x="${1200 + i * 72}" y="${370 - (i % 3) * 30}" width="56" height="${80 + (i % 3) * 30}" fill="#4A5AA8"/><rect x="${1214 + i * 72}" y="${386 - (i % 3) * 30}" width="12" height="12" fill="#FFC870"/>`).join('') + `<path d="M1410 120 V450 M1180 285 H1640" stroke="#F4F0FF" stroke-width="10"/><rect x="1180" y="120" width="460" height="330" rx="12" fill="none" ${wlK(8)}/>`;
    g += `<path d="M1150 100 H1300 Q1320 300 1300 480 H1150 Z" fill="#FFC6DA" opacity=".93" ${wlK(5)}/><path d="M1670 100 H1520 Q1500 300 1520 480 H1670 Z" fill="#FFC6DA" opacity=".93" ${wlK(5)}/><path d="M1130 100 H1690" stroke="#8A623C" stroke-width="10" stroke-linecap="round"/>`;      // v2: 5막과 같은 방(커튼)
  g += fcLampOn(150, 840, t);
  // 침대(머리맡은 왼쪽) + 누운 제로(머리는 베개 위, 이불은 허리까지) + 폰(뒷면, 얼굴에 푸른 빛)
  const bx = 1000, by = 760, zx = bx + 51, zy = by - 50, zs = 0.85;
  g += `<rect x="${bx - 420}" y="${by - 120}" width="40" height="200" rx="10" fill="#B88A5A" ${wlK(6)}/><rect x="${bx - 400}" y="${by - 20}" width="600" height="100" rx="16" fill="#F4F0FF" ${wlK(6)}/><rect x="${bx + 186}" y="${by - 60}" width="30" height="140" rx="10" fill="#B88A5A" ${wlK(6)}/><rect x="${bx - 380}" y="${by - 72}" width="190" height="58" rx="24" fill="#FFFFFF" ${wlK(5)}/>`;
  g += emZ({ t, seed: 5, x: zx, y: zy, s: zs, rot: -88, turn: 0.2, look: t > tQuiet ? [-0.8, 0.5] : [0.9, -0.5], ex: emEx(t > tComfort ? 'z울먹' : 'z멍'), pose: A2.pose({ hL: [300, 280], hR: [300, 250] }) });
  g += `<path d="M${bx - 100} ${by - 88} Q${bx + 40} ${by - 152} ${bx + 196} ${by - 84} L${bx + 196} ${by + 10} L${bx - 100} ${by + 10} Z" fill="#9AD0C8" ${wlK(6)}/>`;
  const px = zx - 263, py = zy - 110;
  g += `<g transform="translate(${f1(px)} ${f1(py)}) rotate(-12)"><rect x="-36" y="-58" width="72" height="116" rx="12" fill="#3A3F4A" ${wlK(5)}/><circle cx="0" cy="-38" r="6" fill="#5A6270"/></g><path d="M${f1(px - 30)} ${f1(py + 40)} L${f1(px - 120)} ${f1(py + 130)} L${f1(px + 10)} ${f1(py + 120)} Z" fill="#9FEAFF" opacity="${f1(0.3 + 0.06 * Math.sin(t * 7))}"/>`;
  // 둥실 쿠션 윤곽이 침대에 겹친다(같은 자세)
  const ov = gfIn(t, tLie - 0.1) * (1 - emE(t, tQuiet - 0.3, tQuiet));
  if (ov > 0.01) g += `<g opacity="${f1(0.8 * clamp(ov, 0, 1))}" transform="translate(${bx - 120} ${by + 40}) scale(1.5 1.0)"><path d="M-170 20 Q-196 -150 -110 -330 Q-60 -400 -10 -330 Q20 -200 60 -110 Q170 -100 190 -10 Q200 60 120 70 H-120 Q-180 70 -170 20 Z" fill="none" stroke="#4BB4E6" stroke-width="8" stroke-dasharray="20 14"/></g>`;
  // 깡통이: 왼쪽에서 굴러 와 머리맡 탁자에 화분을 내려놓는다
  const tableX = 330, kc = emE(t, tQuiet - 1.2, tQuiet + 0.2), put = t > tComfort - 0.2;
  g += `<rect x="${tableX}" y="700" width="170" height="24" rx="8" fill="#E8D4A8" ${wlK(5)}/><path d="M${tableX + 20} 724 V840 M${tableX + 150} 724 V840" stroke="#8A623C" stroke-width="10"/>`;
  if (put) g += wlSprout(tableX + 85, 700, 0.9, t) + `<circle cx="${tableX + 85}" cy="620" r="${f1(110 * gfIn(t, tComfort))}" fill="url(#wlWarm)" opacity=".8"/>`;
  if (kc > 0.01) { const rx = lerp(-260, tableX - 70, kc); g += wlCan(t, rx, 840, 0.85, { seed: 2, look: 0.4, armL: [-70, -100], armR: put ? [120, -150] : [70, -100], hold: put ? '' : wlSprout(0, -96, 0.9, t) }); }
  let ui = `<g opacity="${f1(gfOut(t, tPhone + 0.3, 0.3))}">${wlChip(t, tTale, 760, 230, '아이들을 위한 동화', { size: 50, bg: '#FFFFFF', icon: 'book' })}<g data-qa="cover" transform="translate(760 330)">${gfStamp(t, tNot + 0.05, '아님', { size: 54, rot: -8 })}</g></g>`;
  ui += `<g opacity="${f1(gfOut(t, tComfort - 0.3, 0.3))}">${wlChip(t, tUs, zx - 300, zy - 260, '지금의 우리', { size: 40, bg: '#FFF3C4' })}</g>` + wlChip(t, tComfort, tableX + 85, 470, '가장 조용하고 아픈 위로', { size: 36, bg: '#FFE9B8', icon: 'heart' });
  if (ov > 0.01) ui += `<g opacity="${f1(clamp(ov, 0, 1))}">${wlChip(t, tLie, 1000, 380, '= 공중 의자', { size: 38, bg: '#E3F4FF' })}</g>`;      // v2: 점선 윤곽이 무엇인지(다른 눈 지적)
  ui += wlHud(t, { k: gfIn(t, tPhone), state: '완벽한 안락함 · 자동 재생 중' });
  return { g, over: ui, cam: [960, 540, lerp(1, 1.06, emE(t, tQuiet, L.t1))] }; };

/* h14: 제목 카드(말 없음) — 하늘빛 → 크림, 구름, 금빛 테두리 판. 채널 이름 없음 */
EM.wltitle = (t, lt, a) => { const k = gfIn(lt, 0.15), k2 = gfIn(lt, 0.6);
  let g = wlBg('url(#wlCream)') + gfClouds(t, 140, 4, 3, 8, 0.9) + gfSun(1700, 160, 46, t);
  let ui = `<g transform="translate(960 500) scale(${f1(Math.min(1.04, k))})"><rect x="-760" y="-220" width="1520" height="440" rx="36" fill="#FFF8E7" stroke="#E5A040" stroke-width="12"/><rect x="-740" y="-200" width="1480" height="400" rx="28" fill="none" ${wlK(4)}/>` +
    wlT(0, -70, '아무것도 안 해도 되는 완벽한 우주선에서,', 60, '#3A2A1E', { serif: 1 }) + wlT(0, 40, "인류는 왜 '살아남는 것'을 거부했을까?", 72, '#B8501A', { serif: 1 }) + `</g>`;
  ui += `<g transform="translate(960 800) scale(${f1(Math.min(1.04, k2))})"><rect x="-420" y="-44" width="840" height="88" rx="44" fill="#FFFFFF" ${wlK(6)}/>${wlT(0, 14, '『월-E』 × 올더스 헉슬리 · 한나 아렌트', 40, '#1E1A24')}</g>`;
  g += wlSprout(260, 880, 1.2, t);
  return { g, over: ui, cam: [960, 540, lerp(1, 1.04, clamp(lt / 2.4, 0, 1))] }; };
