"""배 두 척 편 1막: 목소리 + 효과음(모두 직접 합성) + 배경음 → /dev/shm/fe/mix.wav
연출 표: 훅은 배경음 없음 — 파도 · 둔탁한 심장 박동 · 초침만. 전개 1은 보스 등장(쿠웅) → 주차장에서 잠깐 8비트 전투음 + 경적(빵) → 낮게 깔리는 소리.
심장 박동과 초침은 화면의 표시(feBPM · feHUD)와 같은 식으로 시각을 잡는다. 낱말 위의 소리는 짧고 작게, 큰 소리는 말 사이에. 끝나면 mask_fe.py · qa_fe.py."""
import json, os, sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE); sys.path.insert(0, '../../zw')
import gf_sfx as S, gfx_mix as GM
SR = 44100; O = '/dev/shm/fe/'; B = O + 'bgm/'; os.makedirs(B, exist_ok=True)
TL = json.load(open('timeline_fe.json')); L = {l['id']: l for l in TL['lines']}; DUR = TL['duration']
T0 = lambda k: L[k]['t0']; T1 = lambda k: L[k]['t1']
def At(lid, key, fb=0.5):
    l = L[lid]; m = [w for w in l.get('words', []) if key in w['w']]
    if not m: print('  낱말 못 찾음:', lid, key)
    return l['t0'] + (m[0]['t'] if m else fb * (l['t1'] - l['t0']))
S0 = lambda sc: next(l['t0'] for l in TL['lines'] if l['scene'] == sc) - 0.15
M = GM.Mix(DUR)
def norm(w, target=0.085):
    a = np.abs(w); act = w[a > a.max() * 0.05]; r = float(np.sqrt(np.mean(act ** 2))) if len(act) else 0; return w * float(np.clip(target / (r + 1e-9), 0.5, 2.6))
for l in TL['lines']:
    if not l.get('v'): continue
    c = l['clip']; w, sr = sf.read(c['take'], dtype='float32'); w = (w.mean(1) if w.ndim > 1 else w)[c['a0']:c['a1']]; w = resample_poly(w, 441, 240) if sr == 24000 else w
    w = norm(w.astype(np.float64))
    if l['id'] == 'h7':      # 안내 방송: 확성기 소리(가운데 대역만 조금 살리고 울림)
        w = norm(0.55 * w + 0.45 * GM._bp(w, 320, 3600) * 1.6); M.voice(w, l['t0'], x=760, room='hall', wet=0.2)
    elif l['id'] == 'p5': M.voice(w, l['t0'], x=960, room='hall', wet=0.2)      # 판을 짠 자의 명제: 넓게 울림
    elif l['id'] == 'p8': M.voice(w, l['t0'], x=1180, wet=0.0)                  # 귓가의 속삭임: 울림 없이 오른쪽 가까이
    else: M.voice(w, l['t0'])
fx = lambda t, w, g=1.0, x=960, room=None: M.sfx(w, t, g, x, room)
_t = lambda d: np.arange(int(d * SR)) / SR
rng = np.random.default_rng
ease = lambda k: 2 * k * k if k < 0.5 else 1 - (-2 * k + 2) ** 2 / 2
emE = lambda t, a, b: ease(min(1.0, max(0.0, (t - a) / max(0.01, b - a))))
lerp = lambda a, b, k: a + (b - a) * k
# ---------- 소리 만들기(모두 직접 합성) ----------
def tone(f, d, dec=0.6, a=0.02):
    t = _t(d); e = np.minimum(1, t / a) * np.exp(-t / dec); return np.sin(2 * np.pi * f * t) * e
def knock(f=190):
    t = _t(0.22); return (np.sin(2 * np.pi * f * t) + 0.6 * np.sin(2 * np.pi * f * 2.4 * t)) * np.exp(-t / 0.04) + GM._bp(rng(3).standard_normal(len(t)), 1200, 5000) * np.exp(-t / 0.008) * 0.6
def thump(f=58, d=0.28):   # 심장 박동 한 번
    t = _t(d); return np.sin(2 * np.pi * f * t * (1 - 0.6 * t)) * np.exp(-t / 0.07)
def static(d=0.3, seed=7):   # 확성기 지직
    n = int(d * SR); z = rng(seed); return GM._bp(z.standard_normal(n), 1500, 6500) * (z.random(n) > 0.55) * np.minimum(1, _t(d) / 0.004)[:n] * np.minimum(1, (d - _t(d)) / 0.03)[:n]
def sq(f, d, duty=0.5):
    t = _t(d); return np.where((f * t) % 1 < duty, 1.0, -1.0)
def chip(notes, step, duty=0.25, dec=0.5):   # 8비트 가락: notes = 주파수 목록(0은 쉼)
    out = np.zeros(int(len(notes) * step * SR) + 10)
    for i, f in enumerate(notes):
        if not f: continue
        w = sq(f, step * 0.92, duty) * np.exp(-_t(step * 0.92) / (step * dec * 4)); a = int(i * step * SR); out[a:a + len(w)] += w
    return GM._bp(out, 120, 6000)
def horn(d=0.34):          # 빵!
    t = _t(d); w = sum(((f * t) % 1 * 2 - 1) for f in (370, 466, 372.5)) / 3; return GM._bp(w, 250, 3200) * np.minimum(1, t / 0.012) * np.minimum(1, (d - t) / 0.04)
def zap(d=0.28, f0=2600, f1=320):   # 지잉(눈싸움 · 신호)
    t = _t(d); f = f0 * (f1 / f0) ** (t / d); return np.where(np.sin(2 * np.pi * np.cumsum(f) / SR) > 0, 1.0, -1.0) * np.exp(-t / (d * 0.5)) * 0.5
def boom(d=0.9, f=52):     # 펑(만화식: 낮은 한 방 + 흩어지는 소리)
    t = _t(d); return np.sin(2 * np.pi * f * t * (1 - 0.35 * t)) * np.exp(-t / 0.22) + GM._bp(rng(13).standard_normal(len(t)), 150, 2200) * np.exp(-t / 0.09) * 0.5
def bell(f=392, d=1.6):
    t = _t(d); return sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t / (0.7 / (1 + i * 0.5))) for i, (r, a) in enumerate([(1, 1), (2.0, 0.5), (2.76, 0.35), (5.4, 0.2)])) / 2
def growl(d=0.45, f=72):   # 으르렁
    t = _t(d); saw = 2 * ((f * t) % 1) - 1; return GM._bp(saw, 90, 900) * (0.6 + 0.4 * np.sin(2 * np.pi * 23 * t)) * np.sin(np.linspace(0, np.pi, len(t))) ** 0.7
def shiver(d=0.7):         # 소름
    t = _t(d); return GM._bp(rng(17).standard_normal(len(t)), 3200, 8000) * (0.5 + 0.5 * np.sin(2 * np.pi * 19 * t)) * np.sin(np.linspace(0, np.pi, len(t))) ** 1.5
def ticks(t0, t1, r0, r1, f0, f1, g, x=960, cap=0.03):
    t = t0
    while t < t1:
        k = (t - t0) / max(0.01, t1 - t0); fx(t, S.tick(f0 + (f1 - f0) * k), g, x); t += max(cap, 1.0 / (r0 + (r1 - r0) * k * k))
def waves_file(fn, dur):   # 파도: 낮게 거른 잡음이 7초쯤마다 밀려왔다 빠진다
    n = int(dur * SR); t = np.arange(n) / SR; out = []
    for ch, seed in enumerate((21, 22)):
        lo = GM._bp(rng(seed).standard_normal(n), 70, 650); hi = GM._bp(rng(seed + 10).standard_normal(n), 900, 4200)
        sw = 0.5 + 0.5 * np.sin(2 * np.pi * t / 7.3 + ch * 0.6 + 0.8 * np.sin(2 * np.pi * t / 19.0)); br = np.clip(np.sin(2 * np.pi * t / 7.3 + ch * 0.6 - 1.2), 0, 1) ** 3
        out.append(lo * (0.35 + 0.65 * sw) + hi * 0.3 * br)
    w = np.stack(out, 1); sf.write(fn, w / np.abs(w).max() * 0.6, SR)
def chip_file(fn, dur):    # 주차장 전투음(8비트): 마주침 가락 → 빠른 아르페지오
    A = {'A3': 220, 'C4': 261.6, 'E4': 329.6, 'G4': 392, 'A4': 440, 'B4': 493.9, 'C5': 523.3, 'D5': 587.3, 'E5': 659.3, 'G5': 784, 'A5': 880, 'Gs4': 415.3, 'Gs5': 830.6, 'F4': 349.2, 'F5': 698.5}
    st = 0.1; lead = ['A4', 'C5', 'E5', 'A5', 'E5', 'C5', 'A4', 'C5', 'Gs4', 'B4', 'E5', 'Gs5', 'E5', 'B4', 'Gs4', 'B4', 'F4', 'A4', 'C5', 'F5', 'C5', 'A4', 'F4', 'A4', 'G4', 'B4', 'D5', 'G5', 'D5', 'B4', 'G4', 'B4']
    n = int(dur / st) + 1; ld = chip([A[lead[i % len(lead)]] for i in range(n)], st, 0.25); bs = chip([[110, 0, 110, 0, 103.8, 0, 103.8, 0, 87.3, 0, 87.3, 0, 98, 0, 98, 0][i % 16] for i in range(n)], st, 0.5, 0.8)
    hat = np.zeros(len(ld)); z = rng(5)
    for i in range(n):
        if i % 2: w = GM._bp(z.standard_normal(int(0.03 * SR)), 5000, 11000) * np.exp(-_t(0.03) / 0.008); a = int(i * st * SR); hat[a:a + len(w)] += w[:len(hat) - a]
    w = ld * 0.5 + bs[:len(ld)] * 0.45 + hat * 0.25; w = w[:int(dur * SR)]; sf.write(fn, np.stack([w, w], 1) / np.abs(w).max() * 0.6, SR)
def drone_file(fn, dur):   # 낮게 깔리는 소리(직접 합성): 레 단조의 낮은 지속음 + 아주 느린 맥박 + 드문드문 높은 한 음
    n = int(dur * SR); t = np.arange(n) / SR; out = []
    for ch in (0, 1):
        w = sum(a * np.sin(2 * np.pi * f * (1 + 0.0015 * (ch * 2 - 1)) * t + ph) * (0.75 + 0.25 * np.sin(2 * np.pi * t / p + ph)) for f, a, p, ph in [(73.42, 1.0, 11.0, 0.0), (110.0, 0.5, 7.0, 1.0), (146.83, 0.35, 13.0, 2.0), (220.0, 0.12, 9.0, 0.5), (174.61, 0.10, 17.0, 1.7)])
        w = w + GM._bp(rng(31 + ch).standard_normal(n), 200, 900) * 0.05 * (0.5 + 0.5 * np.sin(2 * np.pi * t / 8.0 + ch))
        for k in range(int(dur / 1.0)):      # 맥박(1초에 한 번, 아주 작게)
            b = thump(46, 0.3) * 0.5; i = int((k + 0.5) * SR); w[i:i + len(b)] += b[:max(0, n - i)]
        for k, f in enumerate([1174.7, 1396.9, 880.0, 1318.5, 1174.7, 932.3]):      # 높은 한 음(4.5초마다)
            b = tone(f, 3.0, 1.1, 0.01) * 0.16; i = int((1.8 + k * 4.5 + ch * 0.012) * SR)
            if i < n: w[i:i + len(b)] += b[:max(0, n - i)]
        out.append(w)
    w = np.stack(out, 1); sf.write(fn, w / np.abs(w).max() * 0.6, SR)

# ================= 배경음 =================
tTitle = T0('h11'); sP = S0('fenolan'); sBoss = S0('feboss'); sPark = T0('p7') - 0.15; sHead = S0('fehead')
waves_file(B + 'waves.wav', tTitle + 6); M.bed(B + 'waves.wav', 0.0, T1('h11') + 0.8, g=0.34, fin=3.0, fout=2.2)      # 훅: 파도만(음악 없음)
M.bed_gain(0.0, T1('h1') + 0.1, 0.35, 0.8)                                                 # 첫 줄(검은 화면)은 파도를 아주 작게
M.bed_gain(S0('fefilm') - 0.2, S0('feboats') + 0.2, 0.4, 0.4); M.bed_gain(S0('ferule') - 0.2, S0('fedeck') + 0.4, 0.5, 0.5)      # 영화 설명 · 규칙 설명은 배 밖: 파도를 낮춘다
tCo = At('p7', '회사', 0.54); tOf = tCo - 0.12
if os.path.exists(B + 'scheme.wav'):      # 전개 1: 슬금슬금 긴장되는 반주(Lyria, 말소리 검사 0인 8초 뒤부터 쓴다)
    M.bed(B + 'scheme.wav', sP - 0.5, sHead + 0.8, g=0.26, fin=1.6, fout=2.2, off=8.0)
    M.bed_gain(sBoss - 0.1, sBoss + 1.5, 0.25, 0.3)                                        # 보스가 솟을 때는 쿠웅만
    M.bed_gain(T0('p6') - 0.3, T1('p6') + 0.2, 0.72, 0.5)                                  # 거리 장면: 말이 또렷하게 반주를 조금 낮춘다
    M.bed_gain(sPark - 0.1, tOf + 0.1, 0.0, 0.25)                                          # 주차장: 8비트 전투음으로 바꿔 낀다
chip_file(B + 'chip.wav', tOf - sPark + 0.6); M.bed(B + 'chip.wav', sPark + 0.25, tOf + 0.12, g=0.2, fin=0.05, fout=0.12)
drone_file(B + 'drone.wav', DUR - sHead + 3); M.bed(B + 'drone.wav', sHead - 0.6, DUR, g=0.3, fin=1.8, fout=3.0)      # 속삭임 · 머릿속: 낮게 깔리는 소리(직접 합성)

# ================= 훅: 초침 · 심장 =================
tCount = T1('h1') + 0.25      # 화면의 초읽기가 줄어들기 시작하는 때(feSec)
def tick_gain(t):
    if t < S0('fefilm'): return 0.075
    if t < T0('h7') + 4.4: return 0.03          # 필름 · 두 배 · 규칙(초읽기 표시가 꺼져 있다)
    if t < T0('h10') - 0.15: return 0.07
    return 0.11
n = int(np.floor(0.2 - tCount)) + 1
while tCount + n < tTitle - 0.2:
    t = tCount + n; fx(t, S.tick(1900 if n % 2 == 0 else 1500), tick_gain(t), 1650); n += 1
def beats(t0, t1, bpm_fn, g0, g1):      # 화면(feBPM)과 같은 식: 위상 = t × bpm / 60, 뾰족한 곳 = 0.125
    t = t0; prev = None
    while t < t1:
        bpm = bpm_fn(t); ph = (t * bpm / 60 - 0.125) % 1
        if prev is not None and ph < prev - 0.5: g = lerp(g0, g1, (t - t0) / max(0.01, t1 - t0)); fx(t, thump(58), g, 620); fx(t + 9.6 / bpm, thump(50, 0.24), g * 0.65, 620)
        prev = ph; t += 1 / 480
sV = S0('fepov'); sD = S0('fedeck'); t10 = T0('h10'); tQ1 = At('h10', '누르실', 0.28)
beats(sV + 0.3, S0('fefilm') - 0.1, lambda t: lerp(92, 104, emE(t, sV, sV + 6)), 0.10, 0.12)
beats(sD + 0.1, t10 - 0.15, lambda t: lerp(104, 118, emE(t, sD, t10)), 0.10, 0.13)
beats(t10 - 0.15, tTitle - 0.25, lambda t: lerp(118, 128, emE(t, t10, tQ1 + 0.4)), 0.17, 0.21)

# ---------- h1 · h2 ----------
fx(0.08, tone(55, 2.0, 0.9), 0.20); fx(0.1, S.blip(660), 0.05)
tK = At('h1', '딱', 0.5); fx(tK + 0.5, tone(110, 0.5, 0.2), 0.10, 960); fx(tK + 0.5, S.tick(900), 0.08)
tOpen = T1('h1') + 0.1; fx(tOpen, S.whoosh(0.7, 300, 2400), 0.06, 1500)
tYou = At('h2', '당신', 0); tB = At('h2', '폭탄', 0.45); tLk = At('h2', '갇혀', 0.82)
fx(tYou + 0.05, S.pop(880), 0.05, 1290); fx(tB - 0.1, tone(65, 1.2, 0.5), 0.065, 900); fx(tB + 0.05, S.pop(520), 0.06, 600)
for i in range(4): fx(tB + 0.25 + i * 0.25, S.blip(1400), 0.018, 700 + i * 120)
fx(tLk - 0.05, GM.clack(300), 0.07, 960, 'hall'); fx(tLk - 0.03, tone(98, 0.8, 0.3), 0.05)
# ---------- h3: 제로 시점 ----------
tOth = At('h3', '다른', 0.47); tBm3 = At('h3', '터뜨릴', 0.6); tDet = At('h3', '기폭', 0.73)
fx(sV + 0.05, S.whoosh(0.55, 250, 1600), 0.05); fx(tOth - 0.05, S.blip(1200), 0.035, 1250); fx(tOth + 0.05, S.blip(1500), 0.035, 1250)
for i in range(6): fx(tBm3 - 0.1 + i * 0.085, S.tick(1300 + i * 180), 0.03, 880 + i * 60)
fx(tDet, S.pop(700), 0.06, 420); fx(tDet + 0.02, tone(70, 1.0, 0.5), 0.05)
# ---------- h4: 필름 ----------
sF = S0('fefilm'); tN = At('h4', '다크', 0.1); tC = At('h4', '소름', 0.55)
fx(sF, S.whoosh(0.45, 500, 3000), 0.07); ticks(sF + 0.05, sF + 0.6, 20, 20, 700, 700, 0.018); fx(tN - 0.1, GM.clack(620), 0.05); fx(tC, shiver(), 0.045); fx(tC + 0.02, tone(1976, 0.7, 0.25), 0.012)
# ---------- h5: 두 배 ----------
tA = At('h5', '이쪽', 0); tCv = At('h5', '시민', 0.21); tBb = At('h5', '저쪽', 0.3); tCn = At('h5', '흉악범', 0.75)
fx(tA, S.ding(), 0.04, 500); fx(tCv - 0.05, S.pop(760), 0.06, 500)
for i in range(5): fx(tCv + i * 0.07, S.tick(1100 + i * 90), 0.025, 400 + i * 50)
fx(tBb, tone(110, 0.6, 0.25), 0.06, 1420); fx(tBb, S.pop(420), 0.045, 1420); fx(tCn - 0.05, S.pop(520), 0.06, 1420); fx(tCn + 0.12, GM.clack(900), 0.04, 1420)
# ---------- h6 · h7: 규칙 ----------
sR = S0('ferule'); tRl = At('h6', '규칙', 0.3); tOne = At('h6', '딱', 0.55) + 0.3; t7 = T0('h7')
fx(sR + 0.05, static(0.35), 0.05, 200); fx(sR + 0.3, S.pop(600), 0.04, 200); fx(tRl - 0.1, S.land(), 0.08); fx(tRl - 0.08, S.pop(500), 0.05); fx(tOne, S.stamp(), 0.06, 1200); fx(tOne + 0.05, S.sparkle(4, 0.3), 0.03, 1200)
fx(t7 - 0.32, static(0.22, 9), 0.05, 200); fx(t7 - 0.12, S.blip(520), 0.04)
tX = At('h7', '상대', 0.08); tF = At('h7', '먼저', 0.2); tBm = At('h7', '터뜨리는', 0.25); tLive = At('h7', '살려', 0.37); tBoth = At('h7', '둘', 0.56); tNo = At('h7', '누르면', 0.65); tMid = At('h7', '자정에', 0.69); tAll = At('h7', '터뜨린다', 0.92)
fx(tX - 0.1, S.whoosh(0.5, 800, 2600), 0.03); fx(tX + 0.1, S.pop(700), 0.04); fx(tF, S.pop(900), 0.045, 420)
fx(tBm - 0.05, zap(0.3), 0.03, 800); fx(tBm + 0.28, boom(0.7), 0.06, 1330); fx(tBm + 0.3, S.pop(400), 0.04, 1330)
fx(tLive + 0.25, S.stamp(), 0.06, 590); fx(tLive + 0.38, S.ding(), 0.03, 590); fx(tLive + 0.5, S.pop(700), 0.04); fx(tLive + 0.6, S.whoosh(0.3, 600, 3000), 0.025, 1650); fx(tLive + 1.12, S.blip(1320), 0.045, 1650)
fx(tBoth - 0.45, S.iris_close(0.3), 0.04); fx(tBoth + 0.1, S.pop(500), 0.04, 520); fx(tBoth + 0.35, S.pop(500), 0.04, 1400); fx(tNo + 0.1, S.pop(640), 0.04)
ticks(tMid - 0.1, tMid + 0.85, 5, 14, 1500, 2100, 0.03); fx(tMid + 0.9, bell(392, 1.4), 0.06)
fx(tAll + 0.1, boom(0.7), 0.042, 590); fx(tAll + 0.22, boom(0.7, 46), 0.042, 1330); fx(tAll + 0.55, S.pop(560), 0.04, 1260)
# ---------- h8 ~ h10: 갑판 ----------
tIm = At('h8', '상상', 0.45); t9 = T0('h9'); tDk = At('h9', '판', 0.6); tQ2 = At('h10', '못', 0.75)
fx(sD, S.whoosh(0.6, 400, 1800), 0.035); fx(tIm - 0.1, S.pop(700), 0.05, 560); fx(tIm, S.sparkle(4, 0.35), 0.03, 560)
M.sfx2(GM.gust(1.4), t9 - 0.35, 0.07); fx(t9 + 0.15, GM.creak(0.35, 150), 0.05, 400); fx(At('h9', '시민', 0.47), S.pop(640), 0.04); fx(tDk + 0.15, tone(73, 1.4, 0.7), 0.035)
M.bed_gain(t9 - 0.3, tTitle, 1.35, 0.6)      # 갑판 위: 파도가 가까워진다
fx(t10 - 0.15, tone(49, 1.5, 0.7), 0.06); fx(tQ1 + 0.15, S.pop(520), 0.045, 330); fx(tQ1 + 0.17, tone(196, 0.4, 0.15), 0.03, 330); fx(tQ2 + 0.2, S.pop(780), 0.045, 1590); fx(tQ2 + 0.22, tone(392, 0.4, 0.15), 0.03, 1590)
# ---------- h11: 제목 ----------
sT = S0('fetitle'); fx(sT + 0.12, tone(55, 2.6, 1.1), 0.22); fx(sT + 0.2, S.stamp(), 0.07); fx(sT + 0.6, S.stamp(), 0.10); fx(sT + 0.85, boom(0.8, 48), 0.12); fx(sT + 0.87, GM.slap(), 0.07); fx(sT + 1.0, S.strike(0.5), 0.03)

# ================= 전개 1 =================
# ---------- p1 · p2 ----------
tNm = At('p1', '크리스', 0.05); tDs = At('p1', '설계', 0.37); tGm = At('p1', '게임', 0.56); tPd = At('p1', '죄수', 0.8)
fx(sP + 0.6, GM.clack(700), 0.09, 760); fx(tNm - 0.05, S.pop(640), 0.05, 440); fx(tNm, S.letters(7, 0.05, 900), 0.025, 440); fx(tDs - 0.2, S.rustle(0.7), 0.06, 1290); fx(tGm, S.pop(880), 0.05, 1560); fx(tGm + 0.05, S.sparkle(4, 0.3), 0.03, 1560)
fx(tPd - 0.12, S.whoosh(0.16, 300, 3000), 0.06); fx(tPd + 0.04, GM.slap(), 0.09); fx(tPd + 0.04, tone(62, 0.9, 0.4), 0.14)
t2 = T0('p2'); tCt = At('p2', '연락', 0.03); tGr = At('p2', '집단', 0.14); tEx = At('p2', '극한', 0.19); tBe = At('p2', '배신', 0.47); tOr = At('p2', '아니면', 0.63); tTr = At('p2', '믿고', 0.7); tTe = At('p2', '테스트', 0.86)
fx(t2 - 0.12, S.blip(520), 0.04); fx(tCt - 0.25, S.whoosh(0.25, 800, 3000), 0.025, 800); fx(tCt + 0.0, knock(240), 0.05, 940); fx(tCt + 0.1, sq(196, 0.12) * 0.5, 0.03); fx(tCt + 0.24, sq(165, 0.16) * 0.5, 0.03)
fx(tGr - 0.1, S.pop(600), 0.04, 590); fx(tGr, S.pop(520), 0.04, 1330); fx(tEx - 0.1, GM.creak(0.6, 120), 0.05); fx(tEx - 0.1, tone(82, 1.2, 0.6), 0.07); fx(tEx + 0.15, S.pop(480), 0.04)
fx(tBe - 0.25, S.pop(700), 0.05); fx(tBe, S.blip(660), 0.04); fx(tTr - 0.25, S.pop(760), 0.05); fx(tOr, S.blip(880), 0.045); fx(tTe - 0.05, S.blip(1320), 0.035, 1500); fx(tTe + 0.07, S.blip(1760), 0.035, 1500)
# ---------- p3i ~ p5: 판을 짠 자 ----------
tHit = sBoss + 0.7; fx(sBoss + 0.05, GM.rumble(0.75), 0.12); fx(tHit, tone(45, 2.4, 1.0), 0.32); fx(tHit, boom(1.0, 42), 0.16); fx(tHit + 0.02, GM.slap(), 0.08); fx(tHit + 0.1, S.stamp(), 0.06)
t100 = At('p3', '100', 0.2); t1k = At('p3', '1000', 0.44); tSure = At('p3', '확신', 0.85)
ticks(t100 - 0.15, t100 + 0.45, 14, 22, 600, 1200, 0.022, 960); fx(t100 + 0.45, S.ding(), 0.035, 1300)
fx(t1k - 0.05, static(0.12, 4), 0.04, 1380); ticks(t1k, t1k + 0.45, 20, 34, 1200, 2600, 0.022, 1500); fx(t1k + 0.45, S.bang(), 0.05, 1620); fx(t1k + 0.47, S.sparkle(5, 0.4), 0.035, 1620); fx(tSure - 0.1, tone(49, 1.4, 0.7), 0.055)
tPv = At('p4', '증명', 0.33); tPr = At('p4', '명', 0.58); tOne4 = At('p4', '하나', 0.78)
fx(tPv - 0.25, S.whoosh(0.5, 500, 2000), 0.035, 1100); fx(tPv + 0.35, S.land(), 0.06); fx(tPr, S.pop(620), 0.045); fx(tOne4, GM.clack(500), 0.05); fx(tOne4 + 0.03, S.ding(), 0.035)
t5 = T0('p5'); tCu = At('p5', '교양', 0.1); tNi = At('p5', '착한', 0.31); tCo5 = At('p5', '궁지', 0.53); tPu = At('p5', '몰리면', 0.58); tCv5 = At('p5', '문명', 0.63); tEa = At('p5', '서로를', 0.8); tBi = At('p5', '잡아', 0.9); tEnd = At('p5', '먹는다', 0.92)
fx(t5 - 0.2, S.whoosh(0.35, 400, 2200), 0.035); fx(tCu, S.pop(700), 0.045, 670); fx(tCu + 0.12, S.tick(2600), 0.03, 620); fx(tNi, S.pop(800), 0.045, 1250); fx(tNi + 0.1, S.sparkle(3, 0.25), 0.03, 1250)
fx(tCo5 - 0.1, GM.rumble(tPu + 0.35 - tCo5 + 0.1), 0.045); fx(tCo5 + 0.05, S.pop(480), 0.045); fx(tCo5 + 0.2, GM.creak(0.5, 110), 0.04, 420); fx(tPu + 0.25, GM.creak(0.5, 95), 0.04, 1500)
for i in range(4): fx(tCv5 + 0.38 + i * 0.09, knock(520 - i * 30), 0.016, 760 + i * 130)
fx(tEa - 0.1, S.whoosh(0.3, 500, 2500), 0.025); fx(tBi - 0.1, growl(0.5), 0.05, 800); fx(tBi + 0.05, growl(0.45, 84), 0.05, 1120)
fx(tEnd + 0.2, boom(0.6), 0.05); fx(tEnd + 0.32, GM.slap(), 0.05, 860); fx(tEnd + 0.47, GM.slap(), 0.05, 1060); fx(tEnd + 0.62, S.pop(600), 0.04, 960); fx(tEnd + 0.75, GM.slap(), 0.04, 900)
# ---------- p6: 거리 ----------
tW = At('p6', '세상', 0.22); tSee = At('p6', '보면', 0.38); tJk = At('p6', '말이', 0.62); tNot = At('p6', '틀리지', 0.65)
fx(tW - 0.1, S.pop(700), 0.05, 1160); fx(tW + 0.45, S.pop(800), 0.05, 1590); fx(tSee - 0.15, S.pop(900), 0.05, 1290); fx(tJk - 0.12, S.blip(520), 0.03, 1300); ticks(tNot, tNot + 0.8, 9, 9, 1000, 1500, 0.018, 1300); fx(tNot + 0.7, S.blip(990), 0.035, 300)
# ---------- p7: 주차장 → 사무실 ----------
tLife = At('p7', '목숨', 0); tNo7 = At('p7', '아닌데', 0.17); tPk = At('p7', '주차장', 0.35); tEm = At('p7', '빈', 0.44); tPm = At('p7', '승진', 0.63); tTh = At('p7', '서로', 0.8) + 0.16; tShow = At('p7', '드러내', 0.88)
fx(tLife + 0.05, S.pop(600), 0.04); fx(tNo7, S.stamp(), 0.05, 1250); fx(tPk - 0.3, GM.chirp(1900, 1500, 0.16), 0.03, 600); fx(tPk - 0.22, GM.chirp(1800, 1400, 0.16), 0.03, 1320)
fx(tPk + 0.05, S.blip(660), 0.04); fx(tPk + 0.13, S.blip(880), 0.04); fx(tPk + 0.21, S.blip(1320), 0.04)
for i in range(3): fx(tPk + 0.35 + i * 0.3, zap(0.2, 2400 - i * 200, 500), 0.02, 960)
fx(tEm + 0.15, horn(), 0.07, 1360)
fx(tOf, GM.clack(500), 0.06); fx(tOf + 0.1, S.sparkle(5, 0.5), 0.035); fx(tPm - 0.05, S.pop(700), 0.05)
fx(tTh - 0.1, growl(0.5), 0.055, 620); fx(tTh, growl(0.5, 84), 0.055, 1300); fx(tTh + 0.2, zap(0.25), 0.025); fx(tTh + 0.5, S.blip(1180), 0.04, 300)
# ---------- p8 · p9: 속삭임 · 머릿속 ----------
tJg = At('p8', '정글', 0.24); tSt = At('p8', '밟으면', 0.63); tMe = At('p8', '내가', 0.7); tHd = At('p9', '머릿속', 0.16); tSm = At('p9', '작은', 0.5); tLv = At('p9', '살고', 0.75)
fx(sHead + 0.35, S.pop(420), 0.05, 1050); fx(sHead + 0.4, S.breath(0.4), 0.04, 1050)
fx(tJg - 0.15, S.rustle(0.9), 0.06, 300); fx(tJg + 0.1, S.rustle(0.8), 0.05, 1600); fx(tJg - 0.1, tone(65, 2.0, 1.0), 0.04)
fx(tSt - 0.15, S.whoosh(0.3, 300, 1500), 0.03, 1400); fx(tSt + 0.15, thump(70, 0.3), 0.14, 1400); fx(tSt + 0.16, S.land(), 0.06, 1400)
fx(tMe - 0.1, S.whoosh(0.5, 250, 1200), 0.045); fx(tMe + 0.1, tone(49, 1.6, 0.8), 0.055)
fx(T0('p9') - 0.15, S.rustle(0.7), 0.035); fx(tHd - 0.05, S.pop(660), 0.05, 1400); fx(tHd + 0.25, S.pop(820), 0.035, 1400); fx(tLv, S.blip(1400), 0.03, 1400); fx(tLv + 0.02, S.blip(990), 0.03, 300)

pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.55, margin=11.0, max_cut=8.0, stems=O + 'stems.npz')
print('mix', round(DUR, 1), 'peak', round(pk, 3)); print('말 여유(시작 초, 여유 dB, 더 낮춘 dB):', [m for m in M.margin_log if m[2] > 0.05])
