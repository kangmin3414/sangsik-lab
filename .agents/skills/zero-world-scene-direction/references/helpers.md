# 도우미 함수 요약

장면 파일에서 가장 자주 쓰는 것만 추렸다. 인자가 헷갈리면 정의를 직접 본다: `zw/gf.js`(게임 감각 층), `expmachine01/long/emgf.js`(`em*`), `drill01/long/dzgf.js`(`dz*`), `hagane01/long/hggf.js`(`hg*`), `shorts/engine.js`(`char`, `lerp` …).
아래 `fn*`은 프리렌 편(`frieren01/long/fngf.js`)의 것이다. 새 편에서는 그 편의 접두사로 얇은 껍데기를 만든다(`const xxT = hgT; const xxA = hgA;`).

## 좌표와 약속

- 화면 1920×1080, 바닥선 y=880, 인물의 `x, y`는 **발바닥 가운데**. 인물 크기 `s` 0.85~0.95가 보통, 머리 위 기호 자리는 `y - 545 * s`쯤(`gfAbove`).
- 장면 함수의 반환: `{ g, over, cam }`. `g`는 카메라를 따라가고 `over`는 화면에 고정(HUD · 고리 · 도장), `cam = [가운데 x, 가운데 y, 확대]`. `over` 다음에 자막이 그려진다.
- 줄이 바뀔 때 0.15초 먼저 다음 줄의 장면으로 넘어간다(`emS0`이 `t0 - 0.15`를 돌려주는 까닭). 장면이 바뀌는 곳에는 짧은 어두워짐이 자동으로 들어가고, 줄의 `args`에 `{'cut': True}`를 주면 그 없이 뚝 넘어간다.
- 숫자를 글자로 넣을 때는 `f1(값)`(소수 한 자리)로 줄인다. SVG가 가벼워진다.

## 시각

| 함수 | 뜻 |
|---|---|
| `emS0('장면 이름')` | 그 장면이 시작한 시각 |
| `emL1('줄 id')` | 그 줄의 `{ t0, t1 }`(없으면 아주 먼 시각) |
| `fnA(줄 id, ['낱말', '다른 표기'], 0.5)` (= `hgA` = `dzAt`) | 그 줄에서 후보 낱말이 처음 들리는 시각. 못 찾으면 줄의 50% 지점. 낱말은 **포함** 여부로 찾는다(`'마왕'`은 `'마왕을'`에 맞는다) |
| `emE(t, a, b)` | a에서 b 사이에 0 → 1로 부드럽게(양끝 느리게) |
| `clamp(v, 0, 1)`, `lerp(a, b, k)`, `easeInOut(k)`, `easeOut(k)`, `hash(n)`(0~1 흩뿌림) | 엔진 기본 |

## 움직임(탄력)

| 함수 | 돌려주는 것 | 쓰임 |
|---|---|---|
| `gfIn(t, t0, f = 3.0, z = 0.45)` | 0 → 살짝 넘침 → 1 | 톡 튀어나옴. `scale(...)`에 곱한다 |
| `gfOut(t, t1, d = 0.16)` | 1 → 0 | 쏙 들어감. `opacity`나 scale에 |
| `gfBeat(t, t0, A = 0.14)` | 1 → 커졌다 → 1 | 이미 있는 것을 강조 |
| `gfJelly(t, t0)` | `{ sx, sy }` | 눌렸다 출렁 |
| `gfShake(t, t0, amp = 10, d = 0.3)` | `[dx, dy]` | 부르르 |
| `gfHop(t, t0, h = 46, d = 0.4)` | `{ dy, sx, sy, air }` | 깡충(웅크림 → 뜀 → 착지) |
| `gfWalk(걸은 거리, amp = 0.8)` | `{ pose, sy, dy }` | 통통 걷기. 제자리 걷기는 `gfWalk(t * 250, 0.75)` |
| `gfM(a, b, …)` | 움직임 합치기 | `gfActor`의 셋째 인자로 |
| `hgWob(t, t0, amp = 10)` | 각도 | 내려놓은 뒤 까딱까딱 |

## 인물

```js
gfActor(fnElf, { t, seed: 3, x: 900, y: 880, s: 0.9,
                 turn: 0.4,            // 머리 돌림 -1(왼쪽) ~ 1(오른쪽)
                 look: [0.8, -0.1],    // 눈동자 [좌우, 상하]
                 ex: emEx('z멍'),      // 표정
                 pose: A2.pose({}) },  // 자세. 손 자리를 주려면 A2.pose({ hR: [330, 250] })
        { dy: wk.dy, sy: wk.sy })      // 움직임(없으면 생략). 바닥 그림자는 gfActor가 같이 그린다
```

- 표정 이름(`emEx`): `z기본` `z멍` `z빵긋` `z뿌듯` `z히죽` `z반짝` `z설렘` `z하트눈` `z의심` `z결심` `z당황` `z민망` `z삐짐` `z버럭` `z충격` `z소름` `z멘붕` `z울먹` `z엉엉` `z졸음` `z하품` `z메롱` `z기절`.
- 역할 붙이기: 제로(`emZ`)에 옵션을 덧씌운다. `vest`(티 색) `vshade` `hair` `hairFront` `hairBack` `hairBehind`(망토처럼 몸 뒤에 그릴 것) `beard` `stache` `suit` `tie`. 프리렌 편: `fnElf`(뾰족 귀 + 풀빛 망토), `fnHero`(빨간 티 + 노란 머리띠), `fnPalA` · `fnPalB`. **작품 인물의 겉모습을 흉내 내지 않고, 역할이 읽히는 표시 하나만.**
- 머리 위 자리: `gfAbove(x, y, s, dx, dy)` → `[x, y]`. 감정 기호: `gfEmote(t, t0, ...gfAbove(x, 880, s, 90, -40), 'q', { hold: 2.2 })`. 종류: `bang`(!) `q`(?) `dots`(…) `note` `sweat` `heart` `idea` `zzz` `spark` `gloom` `vein` `shock`.
- 작은 군중은 `emMini(x, y, s, o)`. 기본 얼굴이 **웃음**이니 상황에 맞는지 꼭 본다.

## 화면 표시(UI)

| 함수 | 쓰임 |
|---|---|
| `gfChipAt(t, t0, x, y, '글자', { size: 40, bg: '#FFF3C4', icon: 'clock', rot: 0 })` | 낱말 칩이 톡. 없앨 때는 `<g opacity="${gfOut(t, t1, 0.25)}">`로 감싼다 |
| `gfStamp(t, t0, '아님', { size: 56, rot: -8, col })` | 도장 쾅. 원점에 그려지니 `<g data-qa="cover" transform="translate(x y)">`로 자리를 준다 |
| `gfRing(t, t0, x, y, r0, r1, 색, 두께, 길이)` | 퍼지는 고리(짚기, 변한 순간) |
| `gfStarBurst(t, t0, x, y, { n: 8, d: 0.45 })`, `gfTwinkle(t, x, y, r, seed, 색)`, `gfConfetti(t, t0)` | 반짝 · 색종이 |
| `gfPanel(w, h, { bg })`, `gfBar(w, v, { h, col })`, `gfItem(t, t0, { svg, … })`, `gfStage`, `gfQuest` | 판 · 막대 · 아이템 카드 · 단계 카드 · 할 일 목록(인자는 `zw/gf.js`) |
| `gfIcon('clock', s, t)` | 아이콘: heart star spark sun moon skull ghost check cross scroll book pin calendar flask flag bulb note clock letter chart … |
| `fnT(x, y, '글자', 크기, 색, { a: 'start' \| 'end', serif: 1, w: 700, ls: 4, op, st })` (= `hgT`) | 글자. 가운데 맞춤이 기본, `serif: 1`은 명조 |
| `gfTextW('글자', 크기)` | 글자 폭 어림(상자 크기 계산) |
| `fnEra(t, { text, post, strike, tb, flash, hot, w, k })` | 프리렌 편의 왼쪽 위 연표. `strike` 0~1 줄 긋기, `flash` 흰 번쩍, `hot` 굵은 테두리, `tb` 그 시각에 부르르 |

## 무대(세트)

```js
`<rect x="-600" y="-600" width="3120" height="2280" fill="url(#fnDawn)"/>`     // 하늘(그라디언트는 그 편의 defs에)
+ gfSun(1560, 210, 54, t) + gfClouds(t, 150, 3, 7, 8, 0.9)                   // 해, 구름(y, 개수, 씨앗, 속도, 크기)
+ gfHill(700, 86, 1300, '#B4B8EE', 100) + gfHill(790, 60, 900, '#9BA6E6', 420) // 먼 언덕 둘(꼭대기 y, 굴곡, 물결 길이, 색, 어긋남)
+ `<rect x="-600" y="880" width="3120" height="900" fill="#86C9A0"/><path d="M-600 880 H2520" stroke="#141414" stroke-width="6"/>`  // 땅 + 바닥선
+ gfTree(1740, 880, 1.1, t, '#6CBF86') + gfPine(300, 880, 0.9, t) + gfGrass(x, 880)
```

- 그 밖: `gfMoon(x, y, r, t)`, `dzStars(t, 개수, 씨앗, y0, y1)`(별), `gfRoom` `gfDoor` `gfWindow` `gfDesk` `gfPlant` `gfClock`(실내), 프리렌 편의 `fnHouse(x, y, s, 지붕색, 벽색, 불빛)` `fnGrave` `fnPlace(번호, t, o)` `fnDayBg` `fnNightBg`.
- 색 이름표 `GFC`: `sky` `sky2` `grass` `grass2` `sand` `cream` `coral` `sun` `mint` `berry` `grape` `navy` `wood` `stone` `paper`. 외곽선은 `#141414`, 두께 6~8.
- 프리렌 편 v2의 바탕색: 낮 `fnDay`(#7CC8F5 → #F2FBFF) · 밤 `fnNight`(#101C58 → #4D6BC7) · 새벽 `fnDawn`(#6C7FD6 → #F4B3C0 → #FFE6B8) · 아침 `fnMorn`(#BFE1FF → #F6FBFF) · 종이 `fnPaperBg`(#CFE8FB → #FFF6E0). 새 편도 이 정도 밝기에서 고른다.

## 소리(`build_*.py`, 화면과 같은 낱말 시각)

- `zw/gf_sfx.py`: `pop` `blip` `tick` `boing` `land` `step` `coin` `ding` `sparkle` `flip` `stamp` `strike` `gauge(v0, v1)` `bang` `question` `heart` / 가락 `item` `equip` `stage` `clear` `morning`.
- 믹스는 `zw/gfx_mix.py`의 `render(…, margin=12)`: 줄마다 말소리 띠에서 목소리가 배경음보다 12dB는 크게.
- 낱말 위의 소리는 짧고 작게(0.3 안팎), 가락은 말이 끝난 뒤. 핵심 낱말 위에는 아무 소리도 두지 않는다.
