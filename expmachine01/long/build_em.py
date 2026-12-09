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
    # ---------- 전개 2 (v2 연출에 맞춤) ----------
    def steps(t0, t1, x0, dx, g=0.13, gap=0.35):
        k = 0; t = t0
        while t < t1: fx(t, S.step(), g, x0 + k * dx); t += gap; k += 1
    fx(T0('n1') - 0.4, S.whoosh(0.5, 300, 2200), 0.12); fx(T0('n1') + 0.2, S.scribble(0.7), 0.16, 400)
    tN = At('n1', '로버트', 0.42); steps(T0('n1') + 0.3, tN, 1700, -60, 0.15)
    fx(tN + 0.1, S.scribble(0.6), 0.14, 1150); fx(At('n1', '질문', 0.8) - 0.1, S.question(), 0.08, 1150)
    fx(At('n2', '경험', 0.45) - 0.25, S.scribble(0.7), 0.16, 760); fx(At('n2', '경험', 0.45) + 0.5, S.sparkle(4, 0.4), 0.07, 900)
    fx(T0('n4') + 0.1, S.pop(620), 0.08, 800); fx(At('n4', '줄이', 0.4) - 0.1, S.gauge(0.8, 0.1), 0.06, 600); fx(At('n4', '늘리', 0.62) - 0.1, S.gauge(0.3, 0.95), 0.06, 850); fx(T1('n4') + 0.05, S.coin(), 0.06, 1200)
    tS = At('n6', '찬물', 0.55); steps(T0('n6'), tS - 0.8, 1850, -90, 0.14, 0.34)
    fx(tS - 0.2, S.whoosh(0.3, 400, 3000), 0.10); fx(tS + 0.3, S.slosh(0.5), 0.32); fx(tS + 0.4, S.rain(0.9) * 0.6, 0.12)
    fx(At('n7', '뛰어', 0.8), S.boing(300, 700, 0.3), 0.06, 960); fx(At('n7', '뛰어', 0.8) + 0.5, S.sparkle(4, 0.4), 0.07, 1000)
    fx(At('n8', '하나도', 0.35) - 0.6, S.gauge(0.6, 0.0), 0.06, 1440); fx(At('n8', '100', 0.72) - 0.9, S.gauge(0.4, 1.0), 0.06, 1440); fx(T1('n8') + 0.05, S.ding(), 0.06, 1440)
    fx(At('n10', '찝찝', 0.55) - 0.1, tone(73.4, 2.6, 1.4), 0.26)
    t3 = At('n12', '세', 0.62)
    for i in range(3): fx(t3 - 0.2 + i * 0.22, S.pop(560 + i * 120), 0.09, 1190 + i * 200)
    # ---------- 심화 01 / 과정 ----------
    for lid in ('d1', 'd8', 'd16'): fx(T0(lid) - 0.1, S.flip(), 0.12, 300)
    for lid, key in (('d1', '힘으로'), ('d8', '진짜')): fx(At(lid, '아니라', 0.45) - 0.05, S.strike(0.2), 0.10, 540); fx(At(lid, key, 0.55) - 0.2, S.pop(780), 0.10, 1380)
    fx(At('d2', '무적', 0.5) - 0.05, S.equip(), 0.09, 960)
    tK = At('d3', '쓰러', 0.5); fx(tK - 0.1, S.whoosh(0.4, 200, 1800), 0.10); fx(tK, GM.rumble(0.9, 40, 260) * 0.6, 0.22); fx(tK + 0.1, S.sparkle(6, 0.6), 0.05)
    fx(T1('d3') + 0.1, S.clear(), 0.07)
    t5 = At('d4', '5분', 0.35)
    for i in range(8): fx(t5 - 0.2 + i * 0.11, S.tick(1700), 0.10, 960)
    fx(At('d4', '허무', 0.6), S.breath(0.9), 0.3, 960)
    fx(At('d4', '끄고', 0.82) - 0.05, GM.clack(900) * 0.6, 0.3, 300); fx(At('d4', '끄고', 0.82), tone(110, 1.4, 0.6), 0.12)
    fx(At('d5', '택시', 0.3) - 0.5, S.whoosh(0.9, 120, 1400), 0.14, 400)
    tM = At('d5', '1등', 0.75); fx(tM + 0.25, S.coin(), 0.07, 1500); fx(tM + 0.5, clap(10, 1.0, 4), 0.10, 960, 'room')
    fx(At('d6', '아니', 0.8) - 0.1, S.whoosh(0.4, 600, 4000), 0.10, 1000)
    steps(T0('d7'), At('d7', '넘어지', 0.28) - 0.45, 640, 90, 0.13, 0.22)
    fx(At('d7', '넘어지', 0.28) + 0.25, S.land(), 0.30, 950); fx(At('d7', '진짜', 0.42) - 0.1, S.hurt(), 0.06, 950)
    fx(T1('d7') + 0.1, S.item(), 0.07, 1280)
    # ---------- 심화 02 / 존재 ----------
    fx(At('d10', '웃고', 0.3) - 0.4, clap(16, 1.8), 0.14, 1400, 'room'); fx(At('d10', '고마워', 0.72) + 0.6, clap(10, 1.2, 5), 0.12, 960, 'room')
    fx(T0('d11') + 0.3, S.heart(), 0.07, 960)
    tB = At('d12', '알고', 0.25) - 0.2; fx(tB, tone(65.4, 2.0, 1.0), 0.28); fx(tB + 0.02, GM.clack(300) * 0.5, 0.25)
    tM2 = At('d12', '연기자', 0.6) - 0.5
    for i in range(4): fx(tM2 + i * 0.12, S.strike(0.16), 0.09, 600 + i * 220)                               # 가면이 벗겨지는 마찰음
    fx(At('d13', '평생', 0.45) - 0.4, S.pop(520), 0.08, 1130); fx(At('d13', '지금', 0.72) - 0.3, S.whoosh(0.4, 500, 3000), 0.07, 1100)
    fx(At('d14', '섬뜩', 0.6) - 0.1, S.ghost(1.0) * 0.4, 0.10, 960, 'hall')
    steps(T0('d15') + 0.3, At('d15', '움직', 0.55) - 0.8, 400, 130, 0.10, 0.36)
    fx(At('d15', '움직', 0.55) + 0.1, S.heart(), 0.08, 1150)
    # ---------- 심화 03 / 현실 ----------
    tW = At('d16', '누군가', 0.45)
    for i in range(12): fx(tW - 0.1 + i * 0.12, S.tick(700 + (i % 3) * 120), 0.10, 500 + i * 80)             # 연필이 울타리를 그림
    fx(At('d16', '가두', 0.85) - 0.1, S.bang(), 0.06, 960)
    fx(At('d17', '데이터', 0.5) - 0.2, S.letters(10, 0.05, 900), 0.08, 640); fx(At('d17', '상상력', 0.72) - 0.3, S.sparkle(5, 0.5), 0.07, 1400); fx(At('d17', '섞어', 0.82) - 0.1, S.slosh(0.5), 0.14, 960)
    for i in range(5): fx(At('d19', '좋아', 0.12) - 0.1 + i * 0.22, S.pop(700 + i * 60), 0.05, 600 + (i % 2) * 720)
    tCr = T1('d19') - 0.5; fx(tCr, crack(), 0.22, 960); fx(tCr + 0.3, crack(), 0.18, 1200)
    fx(T0('d20') - 0.15, shatter(1.4), 0.32, 960, 'hall')                                                      # 와장창 → 밤하늘과 바다
    M.amb('night', T0('d20'), T1('d21') + 0.4, rel_db=-14)
    fx(At('d21', '힘든', 0.12) - 0.05, GM.rumble(1.6, 30, 160) * 0.8, 0.26, 1500)                              # 먼 천둥
    steps(At('d21', '인연', 0.48) - 0.8, At('d21', '인연', 0.48) + 0.9, 100, 90, 0.09, 0.36)
    fx(At('d21', '행운', 0.6) - 0.25, S.sparkle(4, 0.3), 0.05, 700)
    tJ = At('d21', '벅찬', 0.72)
    for i, dt in enumerate((0.55, 1.0, 1.5, 2.0, 2.5)): fx(tJ + dt, GM.rumble(0.25, 80, 600) * 0.7, 0.06, 1200 + i * 90); fx(tJ + dt + 0.12, S.sparkle(5, 0.5), 0.04, 1200 + i * 90)   # 불꽃
    # ---------- 해결책 ----------
    fx(T0('s1') - 0.3, S.whoosh(0.5, 500, 5000), 0.12)
    fx(At('s2', '흑백', 0.45) - 0.25, S.pop(500), 0.09, 1090); fx(At('s2', '침대', 0.7) - 0.25, S.pop(620), 0.09, 1440)
    tN2 = T0('s3') + 0.1; fx(tN2, S.whoosh(0.35, 1200, 6000), 0.18, 900); fx(tN2 + 0.2, S.hurt(), 0.06, 1200)   # 휙 · 빨간 X
    for i, (key, fb, d) in enumerate((('의지력', 0.5, 0.2), ('참는', 0.66, 0.25), ('못', 0.85, 0.4))): fx(At('s3', key, fb) - d, S.pop(700 - i * 120), 0.09, 1090 + i * 255)
    tCut = At('s4', '끊는', 0.56); fx(tCut - 0.05, GM.clack(1800) * 0.6, 0.22, 1000); fx(tCut + 0.5, S.blip(660), 0.07, 1000); fx(tCut + 0.56, S.blip(880), 0.07, 1000)
    fx(At('s4', '마수', 0.82) - 0.5, S.sparkle(6, 0.7), 0.07, 1400)
    tG = At('s4', '깨', 0.9); fx(tG, shatter(1.0, 9), 0.24, 1400); fx(tG + 0.05, S.sparkle(8, 0.7), 0.08)       # 마술이 깨짐
    fx(At('s5', '카메라', 0.55) - 0.3, S.pop(700), 0.09, 1340); fx(At('s5', '상상', 0.85) + 0.1, S.blip(1760), 0.06, 1340)
    fx(At('s6', '마이크', 0.6) - 0.3, S.boing(200, 420, 0.25), 0.07, 1080)
    for i in range(6): fx(At('s6', '스태프', 0.42) - 0.3 + i * 0.32, S.step(), 0.10, 1400 - i * 200)
    fx(At('s6', '깨지', 0.88) - 0.1, crack(), 0.16, 1080)
    tO = At('s8', '바깥', 0.68); fx(tO - 0.15, S.whoosh(0.6, 300, 3000), 0.12); fx(tO + 0.45, S.blip(1900), 0.06, 1500); fx(tO + 0.7, S.blip(1900), 0.06, 1500)   # 시점 전환 + REC
    fx(At('s8', '3초', 0.5) - 0.25, S.pop(800), 0.07, 1100)
    for key, fb in (('구부정', 0.2), ('푸른', 0.42), ('엄지', 0.68)): fx(At('s9', key, fb) - 0.2, S.blip(1320), 0.06, 1540)
    fx(At('s10', '마주', 0.17) + 0.15, S.bang(), 0.07, 900); fx(At('s10', '가짜', 0.3) - 0.3, S.pop(520), 0.07, 1270); fx(At('s10', '마법', 0.42), S.sparkle(8, 0.8), 0.07, 900)
    tD = At('s10', '내려놓', 0.86) - 0.4; fx(tD + 0.45, GM.clack(260) * 0.5, 0.22, 1500); fx(tD + 0.75, S.tick(900), 0.14, 1470)
    for lid in ('s5', 's11', 's18'): fx(T0(lid) - 0.1, S.flip(), 0.11, 300)
    tWk = At('s11', '일주일', 0.2)
    for i in range(7): fx(tWk - 0.2 + i * 0.09, S.tick(900 + i * 60), 0.09, 950 + i * 115)
    fx(At('s11', '실패', 0.52) - 0.2, S.flip(), 0.10, 1520); fx(At('s11', '실패', 0.52) + 0.3, S.sparkle(5, 0.5), 0.07, 1520)
    tSf = At('s12', '스스로', 0.62) - 0.4
    for i in range(14): fx(tSf + i * (T1('s12') - 0.3 - tSf) / 14, S.tick(900 + i * 70), 0.09, 600 + i * 50)   # 별점 조각이 덮개로
    for key, x in (('별점', 1320), ('리뷰', 1650), ('요약', 1150)): fx(At('s13', key, 0.5) - 0.25, S.pop(720), 0.09, x)
    for key, fb in (('실패', 0.2), ('실망', 0.42), ('보장', 0.62)): fx(At('s14', key, fb) + 0.3, S.pop(520), 0.09, 820)
    fx(At('s14', '보장', 0.62) + 0.45, S.stamp(), 0.14, 820); fx(At('s14', '소비', 0.85), S.hurt(), 0.05, 1620)
    tRv = At('s15', '리뷰', 0.1); fx(tRv - 0.1, S.whoosh(0.4, 900, 6000), 0.16, 500); fx(tRv + 0.1, S.sparkle(6, 0.5), 0.06, 430)
    tDo = At('s15', '열어', 0.42) - 0.3; fx(tDo, GM.creak(0.5, 170), 0.16, 970); fx(tDo + 0.3, S.ding(), 0.07, 1130)
    fx(At('s15', '끄고', 0.63) - 0.1, S.gauge(0.8, 0.1), 0.06, 1570)
    steps(At('s15', '골목', 0.75) - 0.2, T1('s15') + 0.3, 300, 110, 0.12, 0.33)
    fx(T0('s16') + 1.2, S.hurt(), 0.05, 960)
    fx(At('s17', '뇌', 0.45) - 0.2, S.sparkle(7, 0.8), 0.08, 960); fx(T1('s17') + 0.1, S.ding(), 0.07)
    fx(At('s18', '기분', 0.45) + 0.4, S.strike(0.2), 0.10, 540); fx(At('s18', '이야기', 0.7) - 0.2, S.pop(780), 0.10, 1380)
    fx(At('s19', '최고', 0.4), S.coin(), 0.06, 520); fx(At('s19', '줄도', 0.8) - 0.2, S.flip(), 0.12, 1340)
    fx(T0('s20') + 0.2, S.question(), 0.06, 800)
    fx(T0('s21') + 0.1, S.scribble(1.0), 0.14, 700); fx(At('s21', '들려줄', 0.62) - 0.15, S.scribble(1.2), 0.14, 800); fx(At('s21', '들려줄', 0.62) - 0.3, S.pop(600), 0.08, 1540)
    t3h = At('s22', '3시간', 0.3)
    for i in range(10): fx(t3h - 0.3 + i * 0.12, S.tick(1500), 0.08, 480)
    fx(At('s22', '증발', 0.78) - 0.2, S.rustle(1.4) * 0.5, 0.05, 470)                                           # 모래처럼 흩어짐
    tRn = At('s23', '비', 0.08) - 0.2; fx(tRn, S.pop(620), 0.08, 1440); fx(tRn + 0.3, S.rain(1.6), 0.10, 1440)
    tCk = At('s23', '요리', 0.42) - 0.3; fx(tCk - 0.45, GM.clack(2200) * 0.5, 0.18, 1440); fx(tCk, S.pop(620), 0.08, 1440); fx(tCk + 0.4, S.rustle(0.9), 0.08, 1500)   # 찰칵 → 다음 사진
    fx(At('s23', '짜증', 0.7) - 0.75, GM.clack(2200) * 0.5, 0.18, 1440); fx(At('s23', '진짜', 0.88) - 0.2, S.coin(), 0.07, 1440)
    fx(At('s24', '들어가', 0.32) + 0.1, GM.clack(420), 0.30, 380); fx(At('s24', '들어가', 0.32) + 0.13, S.stamp(), 0.18, 380)
    steps(At('s24', '이야기가', 0.5) - 0.2, T1('s24'), 980, 55, 0.11, 0.34)
    fx(T1('s24') + 0.1, S.morning(), 0.07, 1300)
    # ---------- 클라이맥스: c1 끝 ~ c2 시작은 무음(효과음도 넣지 않는다) ----------
    fx(T0('c1') - 0.4, tone(98, 2.6, 1.4), 0.16)
    # ---------- 엔딩 ----------
    tOff = At('x1', '꺼보', 0.8) - 0.05; fx(tOff, GM.clack(1500) * 0.5, 0.22, 960); fx(tOff + 0.02, tone(440, 0.3, 0.08) * 0.3, 0.05)   # 화면이 탁 꺼짐
    M.amb('night', T0('x2') - 0.2, T1('x2') + 0.4, rel_db=-12)
    fx(At('x2', '숨', 0.4), S.breath(1.2), 0.30, 900)
    tH = At('x3', '여기', 0.3); steps(T0('x3') + 0.2, tH - 0.5, 600, 80, 0.10, 0.4)
    fx(tH - 0.3, S.rustle(0.8), 0.12, 960); M.sfx2(GM.gust(2.2, True), tH + 0.2, 0.18)                          # 커튼 · 바람
    for i in range(5): fx(tH + 1.2 + i * 1.7, GM.chirp(3000 + i * 180, 4100 + i * 150, 0.1), 0.05, 400 + i * 280)   # 멀리 새소리
if FULL:   # 최종 음성 인식에서 말이 흐려진 줄: 그 줄 동안만 배경음을 더 낮춘다
    for lid in ('s20', 's22', 'x4'): M.bed_gain(T0(lid) - 0.3, T1(lid) + 0.2, 0.55, 0.4)
pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.55, margin=11.0, max_cut=8.0)
print('mix', round(DUR, 1), 'peak', pk)
