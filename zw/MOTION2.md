# 움직임 · 배경 v2 (zw/motion2.js · zw/sets2.js)

운영자(2026-12-09): "모든 케릭터에 대한 움직임과 뒷 배경에 대한 세세한 디자인도 다시 개선해 보자"
시험 영상: `animlab/mv2/out/움직임배경_시험_v2.mp4`(v2 = 여자 인물 바꿈)(30초, 소리 없음, 저장소 밖 — .gitignore), 전후 비교 `animlab/mv2/out/전후비교_v1.jpg`.
인물은 원래 스틱맨(char)과 철학자 도감 원래판(`zw/sages_classic.js`).

## 움직임 (motion2.js, 접두사 mo) — `shorts/anim2.js`(A2) 위에 얹는다
| 무엇 | 함수 | 내용 |
|---|---|---|
| 걸음걸이 | `moWalk(t, { x0, x1, t0, t1, s, gait })` | `MO_GAIT`: zero(통통) · office · brisk(팀장) · light(서윤) · lazy(디오게네스: 발 끌고 몸을 뒤로) · dignified(공자: 두 손 모음) · stomp(니체) · old. 발은 땅에 붙는다(A2.walk). |
| 가만히 있을 때 | `moIdle(t, { seed, s, fidgets, t0, every, pocket, hR, lookBias })` | 무게 옮기기(발은 그 자리) · 눈이 먼저 가고 고개가 0.12초 뒤 따라가는 두리번 · 버릇. 반환한 `dx`를 x에 더한다. |
| 버릇 | `MO_FIDGET` | scratch(머리 긁기) · beard(수염 쓰다듬기) · watch(시계 보기) · tap(팔짱 + 발 구르기) · rock(발꿈치 들썩) · stretch(기지개 + 하품) · glasses(안경 올리기) · hair(머리 넘기기) · sip(컵 한 모금) · pocket. 모두 예비 동작 → 동작 → 안착. |
| 말할 때 | `moTalk(t, env)` + `moTalkPose(pose, tk)` + `moMouth(key, 표정, k)` | 목소리 크기에서 박자 손짓(강세에서 들렸다 천천히 내려옴) · 끄덕임 · 입 크기. 실제 편에서는 env = 녹음 음량(timeline env). |
| 물건 흔들림 | `moSwing(X, t)` | 몸이 가면 뒤로 처지고, 멈추면 앞으로 넘어갔다 돌아온다. `holdR: { svg, rot: moSwing(…) }`. |
| 사람마다 | 시험 영상 기준 | 디오게네스 = lazy + 등불 흔들림 + stretch + 털썩 앉기(`A2.blend` + 착지 찌그러짐). 팀장 = brisk + watch. 서윤 = light + sip · hair. 태호 = 주머니 + scratch. 제로 = zero + 멈출 때 지나쳤다 안착 + rock. 소크라테스 = beard + 말할 때 손바닥. |

## 배경 (sets2.js, 접두사 st)
- 층: `stLayer(cam, d, 그림)` — d 0(고정) ~ 1(인물 층) ~ 1.5(앞). 먼 층은 외곽선 없이 옅게, 앞 층은 진하게. 카메라가 움직이면 층마다 다르게 움직여 깊이가 생긴다.
- 페이지 defs에 `stDefs()`를 넣는다.
- `stAgora(cam, t, { back, mid, main, front })` 아테네 시장: 하늘 · 해 · 구름 → 먼 언덕과 마을 · 바위 언덕의 회랑 → 마을 집 · 사이프러스 · 올리브 → 회랑(스토아, 왼쪽만 — 오른쪽은 마을이 보이게 열어 둠) → 포석 바닥 → 좌판 셋(줄무늬 차양이 흔들림, 항아리 · 바구니 · 빵) · 샘(물줄기) · 플라타너스(나뭇잎 그늘) → 인물 → 먼 새 → 앞 층 큰 항아리 · 화분 · 포도 덩굴 시렁. 조각: `stPithos`(디오게네스의 누운 술독) · `stDog` · `stPigeon` · `stAmphora` · `stBasket` · `stBread` · `stStall` · `stFountain`.
- `stLobby(cam, t, { main, refl, open1, floor1, arrow1, call, … })` 엘리베이터 앞: 돌판 벽 · 나무 벽 · 천장 조명과 벽에 번지는 빛 · 엘리베이터 둘(층 표시가 내려오고, 문이 열리면 따뜻한 안쪽과 바닥으로 번지는 빛) · 호출 버튼 · 시계 화면 · 화분 · 의자 · 광택 바닥(인물이 옅게 비침: `refl`에 인물 문자열을 한 번 더) · 앞 층 기둥과 잎.
- `stStreet(cam, t, { back, main, front })` 겨울 점심 거리: 먼 산 능선과 높은 건물 → 사무실 건물 창문 → 1층 가게 줄(국밥 · 칼국수 · 김밥 · 카페 · 분식 · 국수 · 백반, 위층 치과 · 학원 · 부동산 같은 보통 낱말만) · 줄무늬 차양 · 따뜻한 가게 안 · 환풍구 김 · 메뉴판 → 보도블록 · 노란 점자 블록 · 연석 · 차도 → 짚 감은 겨울 가로수 · 가로등 · 자전거 거치대 → 인물 → 앞 층(빨리 지나가는 나무 줄기 · 앞사람).
- 규칙: 상표 · 로고 · 종교 상징 · 국기 없음. 기기 화면은 그리지 않는다(시계 화면은 벽에 붙은 시각 표시만).

## 여자 인물 (zw/fem.js, 접두사 fm) — 운영자(같은 날): "여자가 남자처럼 보임 좀 더 여성스럽게 매력적으로"
- 머리 · 눈 크기는 제로와 같게 두고, 여자로 읽히는 표지를 겹친다: 좁은 어깨 → 들어간 허리 → 퍼지는 치마(무릎 덮음, 걸으면 끝자락이 살랑) · 허리띠 · 가슴 리본 · 가디건, 얼굴선을 따라 내려오는 옆머리 + 옆 가르마 앞머리 + 어깨에 닿는 뒷머리(한 박자 늦게 흔들림) · 핀, 눈꼬리 속눈썹 · 가는 눈썹 · 늘 옅은 볼 · 입술 색, 작은 손 · 색 있는 구두 · 가는 팔다리, 키 0.97배.
- 가슴 · 엉덩이는 따로 그리지 않고 노출도 없다(광고 친화).
- 쓰기: `fmSeoyun({ t, x, y, s, pose, ex, holdR … })`(char 옵션 그대로). 새 사람은 `fmGirl({ top, skirt, cardigan, bow, belt, shoe, lip, hem, hair: FM_HAIR.mid | wave | pony(색) })`. 시장 여자 `fmGreekGirl`(발목 치마 · 긴 물결 머리 · 머리띠), 코트 여자 `fmCoatGirl`(포니테일).
- 시트: `animlab/mv2/fem_sheet.html` → `python3 animlab/mv2/fem_shot.py out.jpg` → `animlab/mv2/out/여자인물_전후_v1.jpg`.

## 시험 방법
- `animlab/mv2/mv2.html` + `mv2scenes.js`(세 장면). 스틸: `python3 animlab/mv2/shot.py out.jpg 1.0 13.5 24` (콘솔 오류도 찍음). 렌더: `python3 animlab/mv2/render.py a b` 네 개 병렬(720프레임에 약 4분) → ffmpeg.

## 아직 부족한 것(다음 판 후보)
- 앉은 자세가 쪼그려 앉은 것처럼 보인다 → 다리를 앞으로 뻗은 옆모습 앉기.
- 수염 · 옷자락 · 머리카락(여자 인물 말고)의 늦게 따라오는 흔들림은 아직 없다(char가 그 부분을 따로 그리지 않음).
- 시장 넓은 샷에서는 인물이 작다 → 실제 편에서는 가까운 샷을 섞는다.
- 바닥 반사는 인물을 두 번 그려서 렌더가 조금 느리다(엘리베이터 장면만).
