"""경험 기계 편 1막: 목소리 + 배경음(Lyria, 노래 목소리 검사 0) + 효과음(모두 직접 합성) → /dev/shm/em/mix.wav
가이드: 인트로 = 째깍거리는 초침 + 낮은 피아노 단음, 마지막 대사에 유리문이 '철컥' 잠김 / 전개 1 = 알림음 · 숏폼 전자음 · 게임 효과음이 웅웅거리며 몽환적으로 왜곡.
낱말 위의 소리는 짧고 작게, 가락은 말이 끝난 뒤에. 끝나면 qa_em.py로 줄마다 음성 인식."""
import json, os, sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE); sys.path.insert(0, '../../zw')
import gf_sfx as S, gfx_mix as GM
SR = 44100; O = '/dev/shm/em/'; B = O + 'bgm/'
TL = json.load(open('timeline_em.json')); L = {l['id']: l for l in TL['lines']}; DUR = TL['duration']
T0 = lambda k: L[k]['t0']; T1 = lambda k: L[k]['t1']
def At(lid, key, fb=0.5):
    l = L[lid]; m = [w for w in l.get('words', []) if key in w['w']]
    if not m: print('  낱말 못 찾음:', lid, key)
    return l['t0'] + (m[0]['t'] if m else fb * (l['t1'] - l['t0']))
M = GM.Mix(DUR)
def norm(w, target=0.085):
    a = np.abs(w); act = w[a > a.max() * 0.05]; r = float(np.sqrt(np.mean(act ** 2))) if len(act) else 0; return w * float(np.clip(target / (r + 1e-9), 0.5, 2.6))
for l in TL['lines']:
    if not l.get('v'): continue
    c = l['clip']; w, sr = sf.read(c['take'], dtype='float32'); w = (w.mean(1) if w.ndim > 1 else w)[c['a0']:c['a1']]; w = resample_poly(w, 441, 240) if sr == 24000 else w
    w = norm(w.astype(np.float64))
    if l['args'].get('inner'): M.voice(w, l['t0'], x=1000, room='hall', wet=0.16)      # 속으로 하는 말
    else: M.voice(w, l['t0'])
# ---------- 배경음 ----------
tE = T0('e13') - 0.15
M.bed(B + 'capsule.wav', 0.6, tE + 0.4, g=0.30, fin=2.5, fout=1.0)
FULL = 'n1' in L
if not FULL: M.bed(B + 'nightfeed.wav', tE - 0.2, DUR, g=0.26, fin=1.5, fout=2.5)
else:
    M.bed(B + 'nightfeed.wav', tE - 0.2, T0('n1') - 0.1, g=0.26, fin=1.5, fout=1.2)
    M.bed(B + 'study.wav', T0('n1') - 0.6, T0('d1') - 0.2, g=0.24, fin=1.2, fout=1.4)        # 전개 2: 칠판 서재
    M.bed(B + 'deep.wav', T0('d1') - 0.5, T0('s1') - 0.1, g=0.24, fin=1.2, fout=1.6)         # 심화
    M.bed(B + 'hope.wav', T0('s1') - 0.4, T0('c1') - 0.2, g=0.22, fin=1.2, fout=1.6)         # 해결책
    # 클라이맥스: 핵심 문장(c2) 직전 1.5초는 배경음도 효과음도 없는 완전한 무음
    tS0, tS1 = T1('c1') + 0.1, T0('c2') - 0.05
    M.bed(B + 'swell.wav', T0('c1') - 0.8, tS0, g=0.22, fin=1.5, fout=0.35)
    M.bed(B + 'swell.wav', tS1, T0('x1') + 0.6, g=0.22, fin=2.0, fout=1.8, off=tS1 - (T0('c1') - 0.8))
    M.bed(B + 'warm.wav', T0('x1') - 0.4, DUR, g=0.24, fin=2.0, fout=3.0)                   # 엔딩
fx = lambda t, w, g=1.0, x=960, room=None: M.sfx(w, t, g, x, room)
_t = lambda d: np.arange(int(d * SR)) / SR
def wob(w, depth=0.02, rate=3.2):   # 웅웅거리는 왜곡: 시간축을 살짝 흔들어 음높이가 출렁이게(depth 0.02 ≈ ±0.003초)
    n = len(w); ti = np.arange(n); i = ti + depth * 0.15 * SR * np.sin(2 * np.pi * rate * ti / SR); return np.interp(np.clip(i, 0, n - 1), ti, w)
def tone(f, d, dec=0.6, a=0.02):
    t = _t(d); e = np.minimum(1, t / a) * np.exp(-t / dec); return np.sin(2 * np.pi * f * t) * e
# ---------- 인트로: 초침(째깍 · 째깍) — '철컥' 뒤에 멈춘다 ----------
tLock = T1('i12') - 0.05
k = 0; t = 1.0
while t < tLock:
    fx(t, S.tick(1650 if k % 2 == 0 else 1250) * 0.9, 0.10, 960); t += 1.0; k += 1
fx(T0('i2') - 0.2, GM.rumble(3.5, 40, 180) * 0.6, 0.35); fx(T0('i2') + 0.3, S.whoosh(2.0, 200, 1400), 0.10)   # 캡슐이 드러남
fx(At('i3', '눕기', 0.35) - 0.2, S.sparkle(5, 0.6), 0.10, 900)                                                       # 안의 실루엣
for key, lid, x in (('없어', 'i4', 700), ('없고', 'i5', 1080), ('없죠', 'i5', 1300)): fx(At(lid, key, 0.8) + 0.12, S.pop(640), 0.10, x)   # 걱정 방울이 톡
for key, x in (('성공', 620), ('사랑', 960), ('기분', 1300)): fx(At('i6', key, 0.5), S.sparkle(4, 0.4), 0.09, x)
fx(T1('i6') + 0.25, S.morning() * 0.8, 0.12)                                                                           # 피어남(말 끝난 뒤)
fx(At('i7', '지워', 0.8) - 0.2, S.whoosh(0.8, 1500, 7000), 0.10, 660)                                                  # 지우개 빛
fx(T1('i8') + 0.1, S.ding(), 0.10, 660)                                                                                # '진짜 현실'
fx(T0('i10') + 0.1, tone(98, 2.4, 1.2) * 0.8, 0.22, 420); fx(T0('i11') + 0.1, tone(130.8, 2.4, 1.2) * 0.8, 0.20, 1500)   # 낮은 단음: 왼쪽 기계 · 오른쪽 문
fx(T0('i12') + 0.2, S.whoosh(max(1.0, tLock - T0('i12') - 0.4), 120, 900), 0.12)                                       # 덮개가 천천히 내려옴
fx(tLock, GM.clack(420) * 1.0, 0.55); fx(tLock + 0.03, S.stamp(), 0.35); fx(tLock + 0.06, GM.clack(980) * 0.6, 0.3)     # 철컥
fx(tLock + 0.1, tone(55, 3.0, 1.6), 0.3)                                                                                # 잠긴 뒤의 낮은 울림
# ---------- 전개 1 ----------
fx(T0('e13') - 0.4, S.whoosh(0.5, 300, 2000), 0.12)
fx(T0('e14') + 0.5, S.pop(560), 0.10, 1330)                                                                            # 생각 풍선
fx(T0('e15') - 0.3, S.boing(260, 520, 0.2), 0.07, 1000)                                                               # 주먹 불끈
fx(T0('e18') + 0.4, S.sparkle(6, 0.9), 0.10); fx(T0('e18') + 0.4, tone(880, 2.0, 0.9) * 0.4, 0.10)                    # 유리 껍데기가 드러남
fx(T0('e19') - 0.2, S.breath(0.9), 0.35, 880)                                                                          # 지친 한숨
fx(At('e20', '스마트폰', 0.5) - 0.1, wob(S.blip(1320), 0.02, 3.0), 0.12, 900)                                                    # 폰이 켜짐
# 피드가 0.7초마다 저절로 넘어감: 짧은 스침
s0 = T0('e21') - 0.15; t = s0
while t < T0('e22') - 0.2: fx(t + 0.05, S.whoosh(0.16, 1500, 6000), 0.05); t += 0.7
tP = At('e21', '쏟아', 0.75)
for i in range(9): fx(tP - 0.1 + i * 0.13, wob(S.blip(900 + (i % 4) * 220), 0.02, 2.4), 0.06, 400 + i * 140, 'hall')  # 쏟아지는 알림음(왜곡)
fx(At('e22', '나가는', 0.45) - 0.4, S.whoosh(0.3, 800, 4000), 0.07)
fx(At('e23', '레벨', 0.15) + 0.2, wob(S.stage(), 0.02, 2.0), 0.07, 700, 'hall')                                        # 레벨 업(멀리, 출렁)
fx(At('e23', '술', 0.4), wob(S.ding(), 0.03, 1.6), 0.05, 1100, 'hall')                                                 # 잔 부딪힘
for i in range(6): fx(T0('e23') + 0.8 + i * 1.4, wob(S.blip(700 + i * 90), 0.025, 2.8), 0.045, 500 + i * 160, 'hall')
tC = At('e24', '행복', 0.35) - 0.3
fx(tC, GM.rumble(2.6, 40, 200) * 0.5, 0.3); fx(tC + 0.3, S.sparkle(7, 1.2), 0.09); fx(tC + 0.3, tone(659, 2.5, 1.2) * 0.35, 0.08)   # 작은 유리 캡슐
if FULL:
    def clap(n=14, d=1.6, seed=3):   # 박수(짧은 잡음 알갱이를 흩뿌림, 직접 합성)
        r = np.random.default_rng(seed); out = np.zeros(int(d * SR) + 4000)
        for _ in range(n):
            i = int(r.random() * d * SR); g = S._bp(r.standard_normal(1200), 900, 3200) * np.exp(-np.arange(1200) / 180) * (0.5 + 0.5 * r.random()); out[i:i + 1200] += g
        return out * np.sin(np.linspace(0, np.pi, len(out))) ** 0.5
    def shatter(d=1.2, seed=7):      # 유리 깨짐: 높은 잡음 터짐 + 흩어지는 쨍그랑 알갱이
        r = np.random.default_rng(seed); out = np.zeros(int(d * SR)); b = S._bp(r.standard_normal(int(0.25 * SR)), 2500, 9000) * np.exp(-np.arange(int(0.25 * SR)) / (0.05 * SR)); out[:len(b)] += b * 0.9
        for k in range(26):
            i = int((0.02 + r.random() ** 1.6 * (d - 0.2)) * SR); f = 2400 + r.random() * 4200; n = int(0.09 * SR); out[i:i + n] += np.sin(2 * np.pi * f * np.arange(n) / SR) * np.exp(-np.arange(n) / (0.018 * SR)) * 0.35 * (1 - i / len(out))
        return out
    def crack(): return S.mix(GM.clack(2600) * 0.8, S._bp(np.random.default_rng(2).standard_normal(int(0.12 * SR)), 3000, 9000) * np.exp(-np.arange(int(0.12 * SR)) / 900) * 0.6)
    # ---------- 전개 2: 노직 · 쾌락주의 · 찬물 ----------
    fx(T0('n1') - 0.4, S.whoosh(0.5, 300, 2200), 0.12)
    for i in range(5): fx(T0('n1') + 0.1 + i * 0.36, S.step(), 0.16, 1700 - i * 80)                       # 노직이 걸어 들어옴
    fx(At('n2', '경험', 0.4) - 0.1, S.pop(620), 0.10, 960)
    fx(T0('n3') + 0.2, S.scribble(1.2), 0.18, 700)                                                              # 분필
    tS = At('n6', '찬물', 0.5); fx(tS - 0.15, S.whoosh(0.3, 400, 3000), 0.10); fx(tS + 0.3, S.slosh(0.5), 0.32); fx(tS + 0.4, S.rain(0.9) * 0.6, 0.12)   # 찬물 확
    fx(T0('n8') + 0.3, S.gauge(0.0, 1.0), 0.08, 1200)                                                          # 행복 게이지가 차오름
    fx(At('n10', '찝찝', 0.55) - 0.1, tone(73.4, 2.6, 1.4), 0.26)                                              # 찝찝: 낮은 울림
    for i in range(3): fx(T0('n12') + 0.45 + i * 0.35, S.pop(560 + i * 120), 0.10, 560 + i * 400)             # 세 장의 카드
    # ---------- 심화 01 / 과정 ----------
    for lid in ('d1', 'd8', 'd16'): fx(T0(lid) - 0.1, S.flip(), 0.12, 300)                                    # 목차 칩
    for lid, key in (('d1', '힘으로'), ('d8', '진짜')): fx(At(lid, key, 0.55) - 0.15, S.pop(780), 0.10, 1300)
    fx(At('d2', '무적', 0.5) - 0.05, S.equip(), 0.09, 960)
    tK = At('d3', '쓰러', 0.5); fx(tK - 0.1, S.whoosh(0.4, 200, 1800), 0.10); fx(tK, GM.rumble(0.9, 40, 260) * 0.6, 0.22); fx(tK + 0.1, S.sparkle(6, 0.6), 0.05)   # 보스 증발
    fx(T1('d3') + 0.1, S.clear(), 0.07)                                                                        # 승리!(말 끝난 뒤)
    fx(At('d4', '끄고', 0.8) - 0.05, GM.clack(900) * 0.6, 0.3, 960); fx(At('d4', '끄고', 0.8), tone(110, 1.4, 0.6), 0.12)   # 게임기 끄고(툭)
    fx(At('d5', '택시', 0.3) - 0.3, S.whoosh(0.7, 120, 1400), 0.14, 400); fx(At('d5', '1등', 0.8), S.coin(), 0.07, 1300)
    fx(At('d6', '아니에', 0.8) - 0.1, S.stamp(), 0.18, 960)                                                    # 결과표에 도장
    fx(At('d7', '넘어지', 0.3), S.land(), 0.30, 820); fx(At('d7', '안', 0.5), S.hurt(), 0.06, 820)
    fx(T1('d7') + 0.1, S.item(), 0.07, 960)                                                                    # 끝내 넘었다(말 끝난 뒤)
    # ---------- 심화 02 / 존재 ----------
    fx(T0('d10') + 0.6, clap(16, 1.8), 0.16, 960, 'room'); fx(At('d10', '고마워', 0.7) + 0.6, clap(10, 1.2, 5), 0.12, 960, 'room')
    fx(T0('d11') + 0.3, S.heart(), 0.07, 960)
    tB = At('d12', '알고', 0.25) - 0.2; fx(tB, tone(65.4, 2.0, 1.0), 0.28); fx(tB + 0.02, GM.clack(300) * 0.5, 0.25)   # 암전(딸깍)
    tM = At('d12', '연기자', 0.6) - 0.5
    for i in range(4): fx(tM + i * 0.12, S.strike(0.16), 0.09, 600 + i * 220)                                 # 가면이 벗겨지는 고무줄 마찰
    fx(T0('d13') + 0.3, S.ghost(1.2) * 0.4, 0.10, 960, 'hall')                                                 # 텅 빈 방
    fx(T0('d15') + 1.6, S.heart(), 0.08, 1100)                                                                 # 따뜻한 컵을 건넴
    # ---------- 심화 03 / 현실 ----------
    fx(At('d17', '데이터', 0.55) - 0.2, S.letters(10, 0.05, 900), 0.08, 960)
    fx(At('d17', '상상력', 0.75) - 0.1, S.question(), 0.08, 960)
    tCr = T1('d19') - 0.7; fx(tCr, crack(), 0.22, 960); fx(tCr + 0.35, crack(), 0.18, 1200)                    # 유리방에 금
    fx(T0('d20') - 0.15, shatter(1.4), 0.32, 960, 'hall')                                                      # 와장창 → 밤하늘과 바다
    M.amb('night', T0('d20'), T1('d21') + 0.4, rel_db=-14)
    fx(At('d21', '행운', 0.55), S.sparkle(6, 0.7), 0.08, 1300); fx(At('d21', '인연', 0.4), S.heart(), 0.06, 700)
    # ---------- 해결책 ----------
    fx(T0('s1') - 0.3, S.whoosh(0.5, 500, 5000), 0.12)                                                         # 메타 컷
    fx(T0('s2') + 0.35, S.pop(500), 0.10, 640); fx(T0('s2') + 0.55, S.pop(620), 0.10, 1280)
    tN = T0('s3') + 0.1; fx(tN, S.whoosh(0.35, 1200, 6000), 0.18, 700); fx(tN + 0.2, S.hurt(), 0.06, 960)    # 휙 · 빨간 X
    fx(At('s3', '의지력', 0.5) + 0.3, S.gauge(1.0, 0.0), 0.07, 960)
    tG = At('s4', '깨', 0.85) - 0.1; fx(tG, shatter(1.0, 9), 0.24, 960); fx(tG + 0.05, S.sparkle(8, 0.7), 0.08)   # 마술이 깨짐
    fx(At('s5', '카메라', 0.55) - 0.3, S.pop(700), 0.09, 1380); fx(At('s5', '카메라', 0.55), S.blip(1760), 0.06, 1380)
    fx(At('s6', '마이크', 0.7) - 0.3, S.boing(200, 420, 0.25), 0.07, 1020)
    for i in range(6): fx(At('s6', '스태프', 0.4) - 0.2 + i * 0.32, S.step(), 0.12, 300 + i * 260)
    fx(At('s6', '깨지', 0.9) - 0.1, crack(), 0.16, 1060)
    fx(T0('s8') + 0.2, S.blip(1900), 0.06, 160); fx(T0('s8') + 0.45, S.blip(1900), 0.06, 160)                 # REC 삑삑
    fx(At('s10', '마주', 0.3) + 0.2, S.bang(), 0.07, 900)                                                       # 화들짝
    fx(At('s10', '내려놓', 0.85), GM.clack(260) * 0.5, 0.22, 1000)                                             # 폰을 뒤집어 내려놓음
    for lid in ('s5', 's11', 's18'): fx(T0(lid) - 0.1, S.flip(), 0.11, 300)                                   # 해법 칩
    for i in range(14): fx(T0('s12') + 0.2 + i * (T1('s12') - T0('s12') - 0.2) / 14, S.tick(900 + i * 70), 0.10, 600 + i * 50)   # 별점 블록이 쌓임
    for key, x in (('별점', 560), ('리뷰', 1360), ('요약', 960)): fx(At('s13', key, 0.5) - 0.2, S.pop(720), 0.10, x)
    fx(T0('s14') + 0.2, S.coin(), 0.06, 1500)
    tSw = T0('s15') - 0.15 + 0.6; fx(tSw, S.whoosh(0.4, 900, 6000), 0.18, 600)                                 # 팝업을 허공에 휙
    tW = At('s15', '골목', 0.7) - 0.6
    for i in range(6): fx(tW + i * 0.33, S.step(), 0.13, 300 + i * 90)
    fx(At('s15', '열어', 0.4) - 0.2, GM.creak(0.5, 170), 0.18, 970)                                             # 끼익
    fx(At('s17', '깨우', 0.55) - 0.2, S.sparkle(7, 0.8), 0.08, 960); fx(T1('s17') + 0.1, S.ding(), 0.07)
    fx(At('s18', '이야기', 0.55) - 0.15, S.pop(780), 0.10, 1300)
    fx(T0('s19') + 0.3, S.flip(), 0.12, 1260); fx(T0('s20') - 0.4, S.flip(), 0.10, 960)
    fx(T0('s21') + 0.1, S.scribble(1.0), 0.16, 960); fx(T1('s21') + 0.05, S.question(), 0.07)
    fx(T0('s22') + 0.3, S.rustle(1.6) * 0.5, 0.05, 470)                                                        # 모래처럼 흩어짐
    fx(At('s23', '젖은', 0.3) - 0.3, S.rain(1.4), 0.14, 1260); fx(At('s23', '태워', 0.55) - 0.3, S.rustle(0.9), 0.12, 1580)
    fx(At('s23', '진짜', 0.9) - 0.3, S.coin(), 0.07, 1450)
    tO = At('s24', '이야기가', 0.5) - 0.3
    for i in range(10): fx(tO + i * 0.34, S.step(), 0.12, 620 + i * 76)
    fx(T1('s24') + 0.1, S.morning(), 0.07, 1300)
    # ---------- 클라이맥스: c1 끝 ~ c2 시작은 무음(효과음도 넣지 않는다) ----------
    fx(T0('c1') - 0.4, tone(98, 2.6, 1.4), 0.16)
    # ---------- 엔딩 ----------
    tOff = At('x1', '꺼보', 0.8) - 0.05; fx(tOff, GM.clack(1500) * 0.5, 0.22, 960); fx(tOff + 0.02, tone(440, 0.3, 0.08) * 0.3, 0.05)   # 화면이 탁 꺼짐
    M.amb('night', T0('x2') - 0.2, T1('x2') + 0.4, rel_db=-12)
    tWin = T0('x3') - 0.15 + 1.2; fx(tWin, GM.creak(0.6, 150), 0.16, 960); M.sfx2(GM.gust(2.2, True), tWin + 0.4, 0.20)   # 창문 열림 + 바람
    for i in range(5): fx(tWin + 1.2 + i * 1.7, GM.chirp(3000 + i * 180, 4100 + i * 150, 0.1), 0.05, 400 + i * 280)   # 멀리 새소리
if FULL:   # 최종 음성 인식에서 말이 흐려진 줄: 그 줄 동안만 배경음을 더 낮춘다
    for lid in ('s20', 's22', 'x4'): M.bed_gain(T0(lid) - 0.3, T1(lid) + 0.2, 0.55, 0.4)
pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.55, margin=11.0, max_cut=8.0)
print('mix', round(DUR, 1), 'peak', pk)
