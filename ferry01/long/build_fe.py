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
for _f in ('stems.npz', 'mix_raw.wav'):      # 지난번 큰 파일(1.6GB)을 먼저 지운다: 프레임과 같이 /dev/shm에 있으면 메모리가 모자라 믹스가 조용히 죽는다
    if os.path.exists('/dev/shm/fe/' + _f): os.remove('/dev/shm/fe/' + _f)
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
    elif l['id'] == 't8': M.voice(w, l['t0'], x=640, room='hall', wet=0.1)           # 시민 배의 한 사람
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
FULLV = 't1' in L      # 전체판(전개 2 ~ 엔딩까지 있다)
drone_file(B + 'drone.wav', (T0('t1') if FULLV else DUR) - sHead + 4); M.bed(B + 'drone.wav', sHead - 0.6, T0('t1') + 0.6 if FULLV else DUR, g=0.3, fin=1.8, fout=2.4)      # 속삭임 · 머릿속: 낮게 깔리는 소리(직접 합성)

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
tHit = sBoss + 0.7; fx(sBoss + 0.05, GM.rumble(0.7), 0.12); fx(tHit, tone(45, 1.5, 0.7), 0.30); fx(tHit, boom(0.7, 42), 0.14); fx(tHit + 0.02, GM.slap(), 0.08); fx(tHit + 0.1, S.stamp(), 0.06)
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

# =====================================================================
# 전개 2 ~ 엔딩 (전체판)
# =====================================================================
if FULLV:
    P = lambda t, f=700, g=0.045, x=960: fx(t, S.pop(f), g, x)
    def buzz(t, g=0.04, x=960): fx(t, sq(196, 0.1) * 0.5, g, x); fx(t + 0.12, sq(156, 0.16) * 0.5, g, x)
    def slam(t, g=1.0, x=960): fx(t - 0.16, S.whoosh(0.16, 300, 3000), 0.05 * g, x); fx(t, GM.slap(), 0.08 * g, x); fx(t, tone(62, 0.9, 0.4), 0.12 * g, x)
    def shatter(d=0.7, seed=41):      # 유리 깨짐
        t = _t(d); z = rng(seed); w = GM._bp(z.standard_normal(len(t)), 2500, 9000) * np.exp(-t / 0.05)
        for i in range(9): a = int(z.uniform(0.03, d * 0.8) * SR); b = tone(z.uniform(2200, 5200), 0.12, 0.03, 0.002) * 0.5; w[a:a + len(b)] += b[:len(w) - a]
        return w
    def splash(d=1.3):               # 풍덩
        t = _t(d); z = rng(51); n = z.standard_normal(len(t)); return GM._bp(n, 180, 1400) * np.exp(-t / 0.16) * 1.2 + GM._bp(n, 1500, 7000) * np.minimum(1, t / 0.03) * np.exp(-t / 0.35) * 0.6 + np.sin(2 * np.pi * 70 * t * (1 - 0.3 * t)) * np.exp(-t / 0.12) * 0.9
    def sting(d=0.34):               # 0.3초의 얼굴
        t = _t(d); return (sum(np.sin(2 * np.pi * f * t) for f in (311, 329.6, 466.2, 622)) / 4 + GM._bp(rng(61).standard_normal(len(t)), 800, 5000) * 0.5) * np.minimum(1, t / 0.005) * np.minimum(1, (d - t) / 0.04)
    def roll(t0, t1, g=0.028, x=960):   # 드럼롤(점점 빠르게)
        t = t0; z = rng(71)
        while t < t1:
            k = (t - t0) / max(0.01, t1 - t0); w = GM._bp(z.standard_normal(int(0.05 * SR)), 300, 3000) * np.exp(-_t(0.05) / 0.012); fx(t, w, g * (0.6 + 0.6 * k), x); t += 1.0 / (14 + 22 * k)
    def clock(times, g):            # 초침(화면의 초읽기와 같은 시각)
        for i, t in enumerate(times): fx(t, S.tick(1900 if i % 2 == 0 else 1500), g, 1650)
    # ---------- 배경음 ----------
    sH = S0('fehobbes'); sV2 = S0('fevote'); sF2 = S0('fefake'); LS0 = T0('d2s'); tFlash = LS0 + 0.9; tSpl = LS0 + 2.45
    M.bed(B + 'scheme.wav', sH - 0.8, tFlash + 0.05, g=0.21, fin=1.8, fout=0.06, off=64.0)                  # 전개 2: 같은 반주의 뒷부분
    M.bed_gain(T0('d1') - 0.2, T0('d2') - 0.1, 0.55, 0.3)
    M.bed(B + 'piano.wav', tSpl + 0.9, T1('d21') + 1.6, g=0.19, fin=2.5, fout=2.6, off=2.0)                 # 풍덩 뒤: 서정적인 피아노
    sR1 = S0('febook'); sStop = S0('festop'); sC1 = S0('femid')
    M.bed(B + 'daily.wav', sR1 - 0.4, sStop + 0.6, g=0.2, fin=1.2, fout=2.0, off=2.0)                      # 현실 연결: 가벼운 일상 반주
    M.bed(B + 'piano.wav', sStop - 0.5, sC1 + 1.0, g=0.18, fin=2.0, fout=2.4, off=92.0)                     # 멈추는 이유 ~ 3초: 다시 피아노
    M.bed(B + 'hope.wav', sC1 - 0.3, DUR, g=0.22, fin=2.2, fout=3.6, off=0.0)                               # 클라이맥스 · 엔딩
    # ---------- t1 ~ t5: 홉스 ----------
    tPh = At('t1', '철학', 0.35); tYr = At('t1', '370', 0.62); tOv = At('t1', '겹쳐', 0.9); tNm = At('t2', '토마스', 0.55); tGood = At('t3', '착한', 0.45); tNot3 = At('t3', '아니라고', 0.68)
    fx(tPh - 0.35, S.whoosh(0.5, 500, 2200), 0.035, 1200); P(tPh, 760, 0.04, 830); ticks(tYr - 0.2, tYr + 0.9, 16, 24, 1000, 520, 0.016, 1420); P(tYr + 0.9, 600, 0.04, 1420); fx(tOv - 0.4, S.rustle(0.6), 0.05, 1100); fx(tOv + 0.2, S.ding(), 0.035, 700)
    fx(tNm - 0.42, S.whoosh(0.18, 300, 3200), 0.05); fx(tNm - 0.25, GM.slap(), 0.07); fx(tNm - 0.25, boom(0.5), 0.07); P(tGood - 0.2, 700, 0.04, 600); fx(tNot3, S.stamp(), 0.05, 600); buzz(tNot3 + 0.05, 0.025, 600)
    tLaw = At('t4', '법과', 0); tPol = At('t4', '경찰', 0.06); tSys = At('t4', '시스템', 0.14); tSnap = At('t4', '풀려', 0.3); tNat = At('t4', '자연', 0.36); tStomp = At('t4', '밟는', 0.72); tWar = At('t5', '만인의', 0.3)
    for i, tp in enumerate((tLaw, tPol, tSys)): P(tp, 640 + i * 90, 0.035, 390 + i * 210)
    for i in range(3): fx(tSnap + i * 0.05, GM.clack(1200 + i * 200), 0.045, 390 + i * 210)
    fx(tSnap, S.whoosh(0.25, 600, 2400)[::-1], 0.03); P(tNat, 480, 0.045, 330); fx(tNat + 0.2, growl(0.45), 0.035, 600); fx(tStomp + 0.2, thump(70, 0.3), 0.11, 830); fx(tStomp + 0.21, S.land(), 0.05, 830)
    slam(tWar - 0.12, 0.5)
    for i, d in enumerate((0.0, 0.25, 0.45, 0.6)): fx(tWar - 0.2 + d, GM.slap(), 0.035, 420 + i * 200); P(tWar + 0.5 + d, 520 + i * 60, 0.025, 500 + i * 150)
    # ---------- t6 ~ t11: 투표 ----------
    L7 = L['t7']; L9 = L['t9']; tHit6 = At('t6', '적중', 0.7); tStop7 = At('t7', '멈추', 0.1); tPanic = At('t7', '사람들', 0.3) + 0.55; tCause = At('t7', '명분', 0.75); tCr8 = At('t8', '범죄자', 0.45); tJust = At('t8', '정당', 0.85)
    P(sV2 + 0.3, 600, 0.035, 520); P(sV2 + 0.4, 640, 0.035, 1400); fx(tHit6, S.stamp(), 0.045, 760); fx(tHit6 + 0.18, S.stamp(), 0.045, 1640)
    fx(tStop7, GM.chirp(130, 48, 0.7), 0.09); fx(tStop7 + 0.02, GM.clack(300), 0.07); P(tStop7, 480, 0.04)
    for j in range(4): P(tPanic - 0.1 + j * 0.12, 900 + j * 80, 0.025, 400 + j * 300)
    P(tCause, 620, 0.045, 780); fx(tCause + 0.02, S.land(), 0.04, 780); P(tCr8 + 0.5, 760, 0.035, 1130); P(tJust - 0.2, 820, 0.035, 1400); P(tCr8, 520, 0.03, 1550)
    tVote = At('t9', '투표', 0.15); tYes = At('t9', '압도', 0.7); tMaj = At('t10', '다수결', 0.3); tThat = At('t10', '저쪽', 0.55); tAgree = At('t10', '합의', 0.85); tSmile = At('t11', '웃으며', 0.3); tSure11 = At('t11', '확신', 0.6)
    fx(tVote - 0.25, S.land(), 0.06, 915); ticks(tVote + 0.15, tYes + 0.2, 9, 13, 1700, 2300, 0.014, 915); roll(tVote + 0.3, tYes + 0.25, 0.022)
    fx(tYes + 0.3, S.stamp(), 0.08, 1160); fx(tYes + 0.3, boom(0.5), 0.05, 1160)
    tJ = L9['t1'] + 0.35; fx(tJ - 0.05, S.whoosh(0.25, 800, 3200), 0.04, 1650); fx(tJ, S.blip(1320), 0.05, 1650); fx(tJ + 0.08, S.blip(1760), 0.05, 1650)
    clock([sV2 + n for n in range(1, 60) if L7['t0'] <= sV2 + n < tJ - 0.3], 0.05); clock([tJ + n for n in range(1, 40) if tJ + n < sF2 - 0.1], 0.10)      # 시계가 훅 뛴 뒤로 초침이 두 배
    fx(tMaj - 0.3, S.whoosh(0.22, 300, 2600), 0.05); fx(tMaj - 0.02, GM.slap(), 0.07); fx(tMaj - 0.02, tone(70, 0.8, 0.35), 0.09); fx(tThat, S.blip(1200), 0.035, 1550); fx(tThat + 0.09, S.blip(1500), 0.035, 1550); fx(tAgree, S.stamp(), 0.06, 1700)
    fx(T0('t11') - 0.15, tone(49, 2.6, 1.2), 0.09); P(tSmile - 0.15, 380, 0.04); fx(tSure11, S.ding(), 0.035); fx(tSure11, S.stamp(), 0.05)
    # ---------- d1 · d2 · d2s: 반전 ----------
    tFl = At('d1', '뒤집는', 0.5); tRv = At('d1', '반전', 0.7); L2d = L['d2']; tBox = At('d2', '결정', 0.25); tHand = At('d2', '손에', 0.5); tCant = At('d2', '못한', 0.9)
    fx(tFl - 0.1, S.whoosh(0.45, 400, 2600), 0.045); fx(tRv - 0.02, GM.chirp(2600, 500, 0.22), 0.03); fx(tRv, boom(0.4), 0.06); fx(tRv + 0.05, S.sparkle(5, 0.4), 0.035)
    P(L2d['t0'], 640, 0.04); fx(tBox, S.stamp(), 0.05, 1250); fx(tHand - 0.6, S.whoosh(0.55, 250, 1600), 0.045); P(tCant - 0.15, 700, 0.04)
    beats(tHand - 0.3, LS0, lambda t: 132, 0.13, 0.17); beats(LS0, tFlash, lambda t: 140, 0.2, 0.24)
    clock([L2d['t0'] + (9.99 - k) / (9.99 - 4.2) * (L2d['t1'] - L2d['t0']) for k in (9, 8, 7, 6, 5)], 0.11); clock([LS0, LS0 + 0.79], 0.15)
    tt = _t(0.85); fx(LS0 + 0.05, np.sin(2 * np.pi * np.cumsum(220 * (4.0 ** (tt / 0.85))) / SR) * (0.5 + 0.5 * np.sin(2 * np.pi * 17 * tt)) * np.minimum(1, tt / 0.3), 0.045)      # 조여드는 소리
    fx(tFlash, GM._bp(rng(81).standard_normal(int(0.12 * SR)), 2000, 9000) * np.exp(-_t(0.12) / 0.02), 0.12); fx(tFlash, tone(2093, 0.5, 0.12, 0.002), 0.04)                        # 번쩍
    fx(tSpl, splash(), 0.22); fx(tSpl + 0.5, S.pop(300), 0.03, 900); fx(tSpl + 0.72, S.pop(360), 0.025, 1040); fx(tSpl + 0.95, S.pop(420), 0.02, 980)                               # 풍덩 · 물방울
    fx(tSpl + 0.45, sq(392, 0.1) * 0.5, 0.035); fx(tSpl + 0.58, sq(330, 0.1) * 0.5, 0.035); fx(tSpl + 0.71, sq(262, 0.18) * 0.5, 0.035)                                             # 오류 알림
    # ---------- d3 · d4 · d5 ----------
    tBig = At('d3', '덩치', 0.33); tGv = At('d3', '건네', 0.62); tThrow = At('d3', '던져', 0.9); tPass = At('d4', '지나고', 0.2); tNo4 = At('d4', '터지지', 0.42); tLose = At('d4', '패배', 0.85)
    fx(tBig - 0.2, thump(80, 0.2), 0.05, 1200); fx(tBig + 0.15, thump(80, 0.2), 0.05, 1100); P(tGv, 520, 0.035, 800); fx(tThrow - 0.15, S.whoosh(0.5, 400, 2400), 0.05, 960); fx(tThrow + 0.4, splash(0.7), 0.05, 960)
    for i in range(3): P(tThrow + 0.25 + i * 0.08, 900 + i * 60, 0.025, 200 + i * 700)
    clock([tPass - k - 0.01 for k in (2, 1, 0) if tPass - k - 0.01 > T0('d4') - 0.1], 0.11); fx(tPass + 0.05, bell(196, 2.2), 0.07); fx(tNo4, S.stamp(), 0.045, 500); fx(tNo4 + 0.2, S.stamp(), 0.045, 1420)
    fx(tLose - 0.5, S.whoosh(0.3, 400, 2000), 0.035); fx(tLose, static(0.12, 5), 0.04); fx(tLose + 0.02, S.stamp(), 0.06, 1250)
    tWhy = At('d5', '왜', 0.05); tCalc = At('d5', '계산', 0.5); tMiss = At('d5', '빠진', 0.68); tThree = At('d5', '가지', 0.75)
    fx(tWhy, S.question(), 0.045, 400); fx(S0('fewhy') + 0.35, S.land(), 0.04, 1160)
    for i, d in enumerate((-0.3, -0.1, 0.1)): fx(tCalc + d, S.letters(5, 0.04, 1500), 0.014, 1000)
    for i in range(3): P(tMiss + i * 0.14, 420 + i * 40, 0.04, 910 + i * 250)
    P(tThree, 760, 0.045, 1160); fx(tThree + 0.05, S.ding(), 0.03, 1160)
    # ---------- d6 ~ d11: 변수 01 ----------
    tRo = At('d6', '루소', 0.4); tOpp = At('d7', '반대', 0.08); tLaw7 = At('d7', '법이나', 0.42); tIn = At('d7', '연민', 0.68); tCarve = At('d7', '새겨', 0.82); tPain = At('d8', '고통', 0.35); tCant8 = At('d8', '못', 0.72) - 0.5
    P(S0('ferous') + 0.25, 600, 0.04); fx(tRo - 0.05, shatter(), 0.07); fx(tRo - 0.05, GM.slap(), 0.06); fx(tRo - 0.05, tone(65, 0.8, 0.35), 0.08); fx(tRo + 0.3, S.sparkle(5, 0.45), 0.03)
    P(tOpp - 0.2, 560, 0.04, 330); fx(tOpp + 0.1, GM.clack(500), 0.05); fx(tOpp + 0.1, tone(110, 0.4, 0.15), 0.05); P(tLaw7 - 0.2, 640, 0.035); P(tLaw7, 700, 0.03)
    fx(tIn - 0.05, thump(60, 0.26), 0.07); fx(tIn + 0.2, thump(52, 0.24), 0.05); fx(tIn, tone(523, 1.4, 0.6), 0.02); fx(tIn + 0.02, S.ding(), 0.025); P(tCarve, 760, 0.04, 1210)
    P(tPain - 0.15, 380, 0.04, 1200); fx(tPain, S.sparkle(3, 0.3), 0.02, 1300); fx(tCant8, zap(0.2, 1800, 500), 0.014); fx(tCant8 + 0.05, thump(60, 0.26), 0.07, 800); fx(tCant8 + 0.3, thump(52, 0.24), 0.05, 800)
    L10 = L['d10']; L11 = L['d11']; tCalc9 = At('d9', '계산', 0.2); tLive9 = At('d9', '삽니다', 0.85); tNotC = At('d10', '계산기', 0.45); tBr = At('d10', '브레이크', 0.72); tLock = At('d10', '걸려', 0.88); tThere = At('d11', '저', 0); tSame = At('d11', '똑같이', 0.2); tFreeze = At('d11', '얼려', 0.88)
    P(tCalc9 - 0.2, 700, 0.04, 1280)
    for i in range(3): fx(tCalc9 + 0.1 + i * 0.16, S.blip(1400 + i * 200), 0.022, 1280)
    fx(tLive9, S.coin(), 0.04, 1280); P(tLive9 + 0.1, 640, 0.035, 1280)
    beats(L10['t0'] - 0.1, L11['t1'], lambda t: 126, 0.06, 0.08)
    buzz(tNotC + 0.3, 0.03, 1560); P(tBr - 0.25, 520, 0.04, 350); fx(tLock - 0.15, GM.chirp(2400, 1700, 0.3), 0.03, 350); fx(tLock + 0.1, GM.clack(400), 0.055, 350); fx(tLock + 0.1, tone(73, 0.7, 0.3), 0.03)
    P(tThere + 0.15, 620, 0.04, 1000); fx(tThere + 0.6, S.breath(0.5), 0.03, 1050); fx(tSame, thump(64, 0.24), 0.06, 660); fx(tSame, thump(64, 0.24), 0.06, 1330); fx(tFreeze - 0.2, S.sparkle(6, 0.6), 0.035, 1070); fx(tFreeze - 0.15, tone(2637, 0.9, 0.35, 0.01), 0.01, 1070); P(tFreeze + 0.2, 880, 0.035)
    # ---------- d12 ~ d16: 변수 02 ----------
    tA12 = At('d12', '익명', 0.2); tB12 = At('d12', '손', 0.5); tDiff = At('d12', '다르기', 0.8); L13 = L['d13']; tHide = At('d13', '숨으면', 0.36); tWe = At('d13', '우리가', 0.55); tResp = At('d13', '책임', 0.78); tShare = At('d13', '나눠', 0.85)
    fx(tA12 - 0.2, S.land(), 0.055, 520); fx(tB12 - 0.2, S.land(), 0.055, 1400); fx(tDiff - 0.1, boom(0.4), 0.05); fx(tDiff - 0.08, S.sparkle(4, 0.3), 0.03)
    ticks(L13['t0'] + 0.2, L13['t0'] + 2.0, 8, 10, 1700, 2200, 0.012, 915); fx(tHide - 0.36, S.whoosh(0.22, 300, 2600), 0.045); fx(tHide + 0.1, GM.slap(), 0.06); fx(tHide + 0.1, tone(70, 0.7, 0.3), 0.07); P(tWe - 0.2, 760, 0.035, 760)
    fx(tResp + 0.1, thump(60, 0.3), 0.10, 1430); fx(tResp + 0.11, GM.clack(300), 0.05, 1430)
    for i in range(8): fx(tShare + 0.15 + i * 0.05, knock(700 + i * 40), 0.016, 300 + i * 170)
    P(tShare + 0.35, 640, 0.035, 1430)
    tAlone = At('d14', '혼자', 0.42); tCrowd = At('d14', '군중', 0.75); tGone = At('d14', '사라', 0.86)
    for i in range(8): P(tAlone - 0.1 + i * 0.09, 640 - i * 30, 0.025, 300 + i * 180)
    fx(tAlone + 0.25, GM.clack(500), 0.06); fx(tAlone + 0.25, tone(55, 1.6, 0.8), 0.06); fx(tCrowd + 0.2, thump(55, 0.34), 0.13, 1330); fx(tCrowd + 0.21, GM.clack(260), 0.05, 1330); P(tGone, 700, 0.04)
    tBlow = At('d15', '날려', 0.25); tGive = At('d15', '쥐어', 0.62); tShake = At('d15', '떨려', 0.8); tDown = At('d15', '내려', 0.88)
    P(tBlow - 0.25, 820, 0.04, 1150); fx(tGive - 0.25, S.whoosh(0.35, 500, 2400), 0.04, 970); fx(tGive + 0.05, shatter(0.8, 43), 0.08, 820); fx(tGive + 0.12, sq(330, 0.1) * 0.5, 0.03, 1330); fx(tGive + 0.25, sq(262, 0.16) * 0.5, 0.03, 1330)
    ticks(tShake - 0.3, tShake + 0.5, 20, 20, 900, 900, 0.012, 970); fx(tDown + 0.5, S.land(), 0.05, 1050)
    tCr16 = At('d16', '군중', 0.08); tCruel = At('d16', '잔인', 0.25); tCon16 = At('d16', '양심', 0.5); tFace16 = At('d16', '마주', 0.6); tMon16 = At('d16', '괴물', 0.82); tNot16 = At('d16', '못합니다', 0.92)
    P(tCr16, 520, 0.04, 480); fx(tCruel - 0.2, GM.rumble(0.8), 0.05, 480); fx(tCruel + 0.3, growl(0.5), 0.04, 480); fx(tCruel + 0.4, S.stamp(), 0.05, 480); P(tCon16, 700, 0.04, 1615); P(tFace16, 640, 0.035, 1440); fx(tMon16 - 0.2, growl(0.4, 60), 0.025, 1615)
    buzz(tNot16, 0.03, 1615); fx(tNot16 + 0.2, S.stamp(), 0.05, 1250); fx(tNot16 + 0.25, S.ding(), 0.03, 1250)
    # ---------- d17 ~ d21: 변수 03 ----------
    tCr17 = At('d17', '잔인', 0.3); tPr17 = At('d17', '자존심', 0.8); tStick = At('d18', '붙였', 0.3); tAlso = At('d18', '역시', 0.5); tSec = At('d18', '초', 0.66)
    P(tCr17 - 0.3, 600, 0.04, 1500); ticks(tCr17 - 0.2, tCr17 + 0.5, 12, 12, 900, 1500, 0.014, 1500); fx(tPr17 - 0.1, S.ding(), 0.04); fx(tPr17 - 0.05, S.sparkle(5, 0.45), 0.03)
    for i in range(4): fx(tStick - 0.25 + i * 0.13, GM.slap(), 0.04, 470 + i * 290)
    P(tAlso - 0.1, 560, 0.04, 1460); ticks(tAlso + 0.1, tSec + 0.3, 8, 8, 1900, 1900, 0.016, 1330); fx(tSec, S.blip(990), 0.035, 1460)
    tKnow = At('d19', '알고', 0.75); tNow = At('d20', '지금', 0.22); tPress20 = At('d20', '누르는', 0.32); tMon20 = At('d20', '괴물', 0.68); tProve = At('d20', '증명', 0.88)
    P(tKnow, 420, 0.03, 740); P(tNow - 0.3, 660, 0.04, 1400); fx(tPress20, S.blip(880), 0.03, 1400); fx(tMon20 - 0.25, S.whoosh(0.25, 400, 2000)[::-1], 0.035, 1400); fx(tMon20, S.stamp(), 0.065, 1400); fx(tMon20, tone(65, 0.6, 0.25), 0.05)
    P(tProve, 600, 0.035, 1400); fx(tProve + 0.5, S.whoosh(0.35, 400, 2400), 0.04, 1400); fx(tProve + 0.7, S.stamp(), 0.06, 1400); fx(tProve + 0.78, S.ding(), 0.035, 1400)
    tBot = At('d21', '밑바닥', 0.12); tLine = At('d21', '마지막', 0.7); tKeep = At('d21', '지켜', 0.88)
    P(tBot, 420, 0.035, 1560); fx(tLine - 0.3, S.whoosh(0.8, 500, 3000), 0.025); fx(tLine - 0.2, tone(523.3, 1.8, 0.8), 0.02); fx(tLine - 0.2, tone(784, 1.8, 0.8), 0.012); P(tLine + 0.2, 700, 0.04); fx(tKeep + 0.2, S.stamp(), 0.055, 1500); fx(tKeep + 0.3, S.ding(), 0.035, 1500)
    # ---------- r1 ~ r6: 현실 ----------
    tGoodR = At('r1', '착하게', 0.3); tNoR = At('r1', '아닙니다', 0.88); tReal = At('r2', '현실', 0.25); tMovie = At('r2', '영화', 0.5); tMean = At('r2', '치사', 0.8)
    fx(tGoodR - 0.35, S.whoosh(0.35, 300, 1800)[::-1], 0.04, 1040); fx(tGoodR, thump(70, 0.3), 0.10, 1040); fx(tGoodR + 0.01, S.land(), 0.06, 1040)
    fx(tNoR - 0.05, boom(0.3, 95), 0.09, 900); fx(tNoR - 0.05, GM.slap(), 0.08, 900); fx(tNoR, S.whoosh(0.5, 500, 3200), 0.045, 1500)
    P(tReal - 0.3, 640, 0.04, 1260); fx(tMovie, S.blip(660), 0.03, 1130); ticks(tMean - 0.4, tMean + 0.3, 14, 26, 700, 1700, 0.016, 1390); fx(tMean + 0.3, S.ding(), 0.035, 1390)
    tSmall = At('r3', '작은', 0.5); tEvery = At('r3', '매일', 0.72); tMis = At('r4', '실수', 0.2); tJr = At('r4', '후배', 0.35); tPassR = At('r4', '떠넘기면', 0.5); tSafe = At('r4', '무사히', 0.75)
    for i, d in enumerate((0, 0.22, 0.44)): P(tSmall - 0.15 + d, 900 + i * 90, 0.04, 640 + i * 210); fx(tSmall - 0.1 + d, S.blip(1500 + i * 150), 0.02, 640 + i * 210)
    for i in range(4): fx(tEvery + i * 0.17, S.flip(), 0.03, 1500)
    P(tMis - 0.2, 600, 0.04, 700); P(tJr, 680, 0.035, 1400); fx(tPassR - 0.6, S.blip(660), 0.035); fx(tPassR - 0.52, S.blip(880), 0.035); fx(tPassR - 0.2, S.blip(520), 0.04); fx(tPassR - 0.1, S.rustle(0.5), 0.045, 1000); fx(tSafe, S.sparkle(4, 0.35), 0.03, 560); P(tSafe, 760, 0.035, 560)
    sCm = S0('fecmt'); tBite = At('r5', '물어', 0.45); tRelief = At('r5', '스트레스', 0.7); tEye = T1('r5') + 0.12      # 말이 끝난 뒤의 말 없는 박자: 화면 너머의 눈
    ticks(sCm + 0.2, tBite - 0.1, 9, 12, 2200, 2600, 0.012, 900); P(At('r5', '익명', 0) + 0.1, 600, 0.04, 250); fx(tBite, knock(300), 0.05, 1180); fx(tBite + 0.3, knock(260), 0.05, 860)
    for i in range(4): fx(tRelief + i * 0.16, S.blip(1100 - i * 150), 0.025, 1670)
    fx(tEye, tone(49, 1.4, 0.7), 0.08); fx(tEye, tone(1976, 0.6, 0.25, 0.01), 0.012); fx(tEye + 0.5, S.land(), 0.04, 250)
    tFirst = At('r6', '먼저', 0.2); tSafe6 = At('r6', '탈', 0.38); tProm = At('r6', '승진', 0.48); tUnfair = At('r6', '억울', 0.86); tSway = At('r6', '흔들', 0.93)
    P(tFirst, 640, 0.04, 1040)
    for i, k in enumerate((0.42, 0.62, 0.98)): fx(tSafe6 - 0.2 + (tProm + 0.5 - tSafe6) * k, S.pop(600 + i * 150), 0.035, 1200 + i * 120)
    fx(tSafe6 + 0.2, S.stamp(), 0.045, 1300); fx(tProm + 0.3, S.ding(), 0.045, 1480); fx(tProm + 0.35, S.sparkle(6, 0.5), 0.035, 1480); P(tUnfair - 0.2, 420, 0.035, 620); ticks(tSway, tSway + 0.7, 9, 9, 700, 700, 0.014, 520)
    # ---------- r7 ~ r12 ----------
    tBtn7 = At('r7', '버튼', 0.2); tStop7r = At('r7', '멈추는', 0.45); tHo = At('r7', '호구', 0.66); tBa = At('r7', '바보', 0.8); tNot7 = At('r7', '아닙니다', 0.92); tGain = At('r8', '이득', 0.2); tMon8 = At('r8', '괴물', 0.6)
    fx(tBtn7 - 0.4, S.whoosh(0.5, 300, 1500), 0.035, 1290); P(tStop7r, 520, 0.04, 1290); fx(tStop7r, tone(98, 0.6, 0.25), 0.04); P(tHo, 700, 0.04, 520); P(tBa, 760, 0.04, 1400); fx(tNot7, S.stamp(), 0.045, 520); fx(tNot7 + 0.12, S.stamp(), 0.045, 1400)
    fx(tGain, S.coin(), 0.04, 1500); fx(tMon8, sting(), 0.09); fx(tMon8 + 0.3, tone(49, 1.6, 0.8), 0.06)
    tTog = At('r9', '같이', 0.12); tAfter = At('r9', '누른', 0.3); tLife = At('r9', '평생', 0.42); tBlob = At('r9', '찝찝', 0.52); tAlone9 = At('r9', '혼자', 0.9)
    P(tTog, 640, 0.04)
    for i in range(6): P(tAfter - 0.2 + i * 0.07, 600 - i * 30, 0.022, 330 + i * 250)
    ticks(tLife, tLife + 1.6, 7, 7, 1500, 1500, 0.01, 640); fx(tBlob - 0.1, GM.chirp(300, 110, 0.22), 0.04, 1060); P(tBlob - 0.1, 300, 0.04, 1060); P(tAlone9, 700, 0.04); fx(tAlone9, tone(55, 1.4, 0.7), 0.028)
    L11r = L['r11']; tStep = At('r10', '밟고', 0.15); tTempt = At('r10', '유혹', 0.42); tThree10 = At('r10', '3', 0.7); tEyes = At('r11', '눈을', 0.15)
    P(tStep - 0.2, 660, 0.04, 1220); fx(tStep + 0.3, thump(70, 0.25), 0.06, 1220); P(tTempt, 520, 0.035, 1220); P(tThree10 - 0.1, 760, 0.045, 1260); fx(tThree10 - 0.05, S.blip(880), 0.035, 1260)
    for k, f in enumerate((660, 550, 440)): fx(L11r['t0'] + k * (L11r['t1'] - L11r['t0']) / 3 + (0.0 if k else 0.05), S.blip(f), 0.04)
    fx(L11r['t1'] + 0.05, S.ding(), 0.035); fx(tEyes, S.sparkle(3, 0.3), 0.02)
    tAnon12 = At('r12', '익명', 0.12); tOne12 = At('r12', '한', 0.38); tLose12 = At('r12', '잃습니다', 0.92)
    fx(tAnon12 + 0.1, S.whoosh(0.5, 400, 1800)[::-1], 0.03, 1340); fx(tAnon12 + 0.8, S.land(), 0.04, 1400); P(tOne12, 760, 0.04, 1360); fx(tOne12 + 0.05, S.ding(), 0.03, 1360)
    fx(tLose12 - 0.5, GM.clack(1400), 0.05, 580); fx(tLose12 - 0.42, GM.clack(1500), 0.05, 1340); fx(tLose12 + 0.3, S.land(), 0.045, 580); fx(tLose12 + 0.45, S.land(), 0.045, 1340); fx(tLose12, S.stamp(), 0.06); fx(tLose12 + 0.1, S.ding(), 0.04)
    # ---------- c1 ~ c9: 클라이맥스 · 엔딩 ----------
    tDownC = At('c1', '무너뜨린', 0.55); tFist = At('c1', '배트맨', 0.72) + 0.55; tNotC1 = At('c1', '아니었', 0.9); L2c = L['c2']; tHoldC = At('c2', '버텨', 0.3); tCivC = At('c2', '시민', 0.6); tConC = At('c2', '죄수', 0.72); tSil = At('c2', '침묵', 0.85)
    P(tDownC - 0.2, 640, 0.04, 1340); fx(tFist - 0.35, S.whoosh(0.35, 300, 3000), 0.05, 500); fx(tNotC1, S.stamp(), 0.05, 700); buzz(tNotC1 + 0.03, 0.022, 700)
    fx(tHoldC - 0.2, tone(220, 1.8, 0.9, 0.3), 0.02); fx(tHoldC + 0.3, S.sparkle(6, 0.7), 0.028, 500); fx(tHoldC + 0.6, S.sparkle(6, 0.7), 0.028, 1420); P(tCivC, 660, 0.035, 500); P(tConC, 560, 0.035, 1420); fx(tCivC + 0.25, S.stamp(), 0.04, 500); fx(tConC + 0.25, S.stamp(), 0.04, 1420)
    M.bed_gain(tSil - 0.1, L2c['t1'] + 0.9, 0.3, 0.5)                                       # 침묵: 반주를 낮춘다
    tSelf = At('c3', '이기적', 0.45); tWeak = At('c3', '나약', 0.75); tMoment = At('c4', '결정적', 0.25); tEach = At('c4', '서로를', 0.48); tCantC = At('c4', '버리지', 0.62); tOdd = At('c4', '묘한', 0.8)
    fx(tSelf, S.stamp(), 0.04, 770); fx(tWeak, S.stamp(), 0.04, 1160); fx(tMoment + 0.1, S.whoosh(0.3, 500, 2000), 0.03, 1220); fx(tEach + 0.4, S.ding(), 0.04, 990); fx(tEach + 0.42, S.sparkle(5, 0.5), 0.03, 990); P(tCantC + 0.2, 760, 0.04, 980); P(tOdd, 700, 0.03, 980)
    L6c = L['c6']; tTemptC = At('c5', '작은', 0.68) + 0.35; tStopC = At('c5', '멈춰', 0.88); tWin = At('c6', '이기지', 0.45)
    fx(tTemptC - 0.6, S.whoosh(0.5, 300, 1500), 0.03, 1290); P(tStopC, 520, 0.04, 1290); fx(tStopC + 0.5, GM.creak(0.35, 200), 0.04, 1500); fx(tStopC + 0.55, S.whoosh(0.3, 300, 1200), 0.03, 1500); E5 = T1('c5'); fx(E5 + 0.3, S.whoosh(0.5, 300, 900), 0.025, 1400); fx(E5 + 1.0, S.land(), 0.04, 1650); fx(E5 + 1.35, S.whoosh(0.35, 250, 900)[::-1], 0.03, 1650)      # 옮김 · 내려놓음 · 서랍 밀기
    fx(E5 + 1.72, GM.clack(260), 0.10, 1650); fx(E5 + 1.72, thump(80, 0.2), 0.07, 1650)      # 서랍 닫힘: 말이 시작되기 전에
    for i, f in enumerate((523.3, 659.3, 784.0, 1046.5)): fx(L6c['t1'] + 0.08 + i * 0.11, tone(f, 0.9, 0.35, 0.005), 0.035)      # 결과창 가락: 말이 끝난 뒤에
    fx(L6c['t1'] + 0.1, S.sparkle(7, 0.8), 0.03); P(tWin - 0.3, 660, 0.03)
    P(At('c7', '버틸', 0.75), 640, 0.04, 520); P(At('c8', '버튼을', 0.2) + 0.45, 560, 0.04, 1400); P(At('c8', '댓글', 0.8) - 0.1, 760, 0.04); fx(T0('c9') - 0.05, S.whoosh(0.5, 400, 2000), 0.025); fx(T0('c9') + 0.3, S.ding(), 0.03)
    M.bed(B + 'waves.wav', S0('feask') - 0.3, DUR, g=0.14, fin=1.5, fout=3.0, off=3.0)      # 마지막 질문: 잔잔한 파도를 살짝

pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.55, margin=11.0, max_cut=8.0, stems=O + 'stems.npz')
print('mix', round(DUR, 1), 'peak', round(pk, 3)); print('말 여유(시작 초, 여유 dB, 더 낮춘 dB):', [m for m in M.margin_log if m[2] > 0.05])
