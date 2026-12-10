"""형벌편 1막: 목소리 + 배경음(Lyria 3, 노래 목소리 검사 0) + 효과음(모두 직접 합성) → /dev/shm/ro/mix.wav
연출 가이드: '현실의 10분'과 '머릿속 1,000년'의 대비를 소리로도 — 현실 = 또박또박 초침, 머릿속 = 점점 빨라져 윙 하고 이어지는 숫자 소리.
낱말 위의 소리는 짧고 작게, 큰 소리(의사봉 · 문 · 깨어남)는 말 사이에. 끝나면 qa_ro.py로 줄마다 음성 인식."""
import json, os, sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE); sys.path.insert(0, '../../zw')
import gf_sfx as S, gfx_mix as GM
SR = 44100; O = '/dev/shm/ro/'; B = O + 'bgm/'
TL = json.load(open('timeline_ro.json')); L = {l['id']: l for l in TL['lines']}; DUR = TL['duration']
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
    if l['args'].get('inner'): M.voice(w, l['t0'], x=1000, room='hall', wet=0.16)      # 속으로 하는 말
    else: M.voice(w, l['t0'])
# ---------- 배경음 ----------
FULL = 'd1' in L
tTitle = T0('h8'); tP = S0('rotempt')
M.bed(B + 'hook2.wav', 0.0, tP + 0.6, g=0.30, fin=1.2, fout=1.6)                     # 훅: 차가운 드론
if not FULL: M.bed(B + 'think.wav', tP - 0.3, DUR, g=0.24, fin=1.4, fout=2.8)          # 전개: 궁금하고 살짝 불안한 아르페지오
else:
    M.bed(B + 'think.wav', tP - 0.3, T0('d1i') + 0.5, g=0.24, fin=1.4, fout=2.2)
    M.bed(B + 'deep.wav', T0('d1i') - 0.3, T0('c1') + 0.4, g=0.27, fin=1.0, fout=2.6)      # 심화: 낮게 깔리다 함정 02에서 가장 커진다
    M.bed(B + 'solemn.wav', T0('c1') - 0.8, T0('x1') + 0.5, g=0.27, fin=1.6, fout=2.2)     # 클라이맥스: 조용히 시작해 '최고의 발명품' 즈음에 차오른다
    M.bed(B + 'verdict.wav', T0('x1') - 0.6, DUR, g=0.26, fin=1.4, fout=3.2)               # 엔딩
    M.bed_gain(T0('c1') - 0.8, T0('c3') + 2.0, 1.7, 1.5)                                   # solemn의 첫 16초는 아주 작다: 조금 올린다
    M.bed_gain(T1('c1') + 0.15, T0('c2') - 0.15, 0.06, 0.5)                                # 핵심 문장 앞 1.5초는 거의 무음
    M.bed_gain(T0('d9') - 1.0, T1('d12') + 0.5, 0.62, 2.0)                                 # deep이 가장 부푸는 대목(곡의 60~85초): 말이 묻히지 않게 낮춘다
M.bed_gain(S0('rocoffee') - 0.1, S0('rocell') + 0.2, 0.45, 0.4)                     # 환한 방에서는 드론을 낮춘다
fx = lambda t, w, g=1.0, x=960, room=None: M.sfx(w, t, g, x, room)
_t = lambda d: np.arange(int(d * SR)) / SR
def tone(f, d, dec=0.6, a=0.02):
    t = _t(d); e = np.minimum(1, t / a) * np.exp(-t / dec); return np.sin(2 * np.pi * f * t) * e
def knock(f=190):       # 나무 두드림(의사봉)
    t = _t(0.22); return (np.sin(2 * np.pi * f * t) + 0.6 * np.sin(2 * np.pi * f * 2.4 * t)) * np.exp(-t / 0.04) + GM._bp(np.random.default_rng(3).standard_normal(len(t)), 1200, 5000) * np.exp(-t / 0.008) * 0.6
def thump(f=58, d=0.28):   # 심장 박동 한 번
    t = _t(d); return np.sin(2 * np.pi * f * t * (1 - 0.6 * t)) * np.exp(-t / 0.07)
def buzz(d=0.12):       # 전등이 지직
    t = _t(d); saw = 2 * ((100 * t) % 1) - 1; return (GM._bp(saw, 200, 2400) * 0.6 + GM._bp(np.random.default_rng(5).standard_normal(len(t)), 2000, 7000) * 0.3) * np.minimum(1, t / 0.005) * np.minimum(1, (d - t) / 0.02)
def hiss(d=0.3):        # 칙(캔 따는 소리)
    t = _t(d); return GM._bp(np.random.default_rng(9).standard_normal(len(t)), 3500, 10000) * np.minimum(1, t / 0.004) * np.exp(-t / (d * 0.45))
def ticks(t0, t1, r0, r1, f0, f1, g, x=960, cap=0.03):
    """t0~t1 사이, 초당 r0 → r1번으로 빨라지는 틱. 음높이 f0 → f1."""
    t = t0
    while t < t1:
        k = (t - t0) / max(0.01, t1 - t0); fx(t, S.tick(f0 + (f1 - f0) * k), g, x); t += max(cap, 1.0 / (r0 + (r1 - r0) * k * k))
def inhale(d=0.4):      # 헉(들숨): 뒤로 갈수록 커지는 숨
    n = int(d * SR); return GM._bp(np.random.default_rng(11).standard_normal(n), 500, 3200) * np.linspace(0, 1, n) ** 2 * np.minimum(1, (d - _t(d)) / 0.02)[:n]

# ================= 훅 =================
# h0 · h1: 어둠 속 심장 박동 → 주사기가 드러남
fx(0.25, thump(), 0.5); fx(0.52, thump(52), 0.4)
tY = At('h1', '약이', 0.45)
fx(tY - 0.3, S.whoosh(0.7, 300, 2600), 0.09); fx(tY - 0.1, S.sparkle(6, 0.6), 0.08)
# h2: 콕 → 뇌 속 시계(틱 … 점점 빨라져 윙) → 현실 10분(또박또박) → 머릿속 1,000년(숫자가 미친 듯이) → 이중 시계로
tJab = At('h2', '한방', 0.05) + 0.12; tB = At('h2', '뇌', 0.14); tF = At('h2', '빨라', 0.37); tR = At('h2', '현실', 0.44); tM = At('h2', '머릿속', 0.68); tK = At('h2', '1000', 0.82); tE2 = T1('h2')
fx(tJab + 0.04, S.pop(980), 0.12, 420); fx(tJab + 0.06, S.tick(2400), 0.10, 420)
fx(tB - 0.2, S.pop(640), 0.09)
ticks(tB + 0.15, tF - 0.75, 3, 3, 1500, 1500, 0.06); ticks(tF - 0.75, tR - 0.45, 4, 30, 1500, 2600, 0.045)
fx(tR - 0.22, S.pop(720), 0.09, 560); fx(tR + 0.5, S.tick(1250), 0.10, 560); fx(tR + 1.5, S.tick(1650), 0.10, 560)
fx(tM - 0.22, S.pop(600), 0.09, 1360); ticks(tM + 0.25, tK + 0.45, 8, 30, 900, 2800, 0.04, 1360)
fx(tK + 0.45, S.ding(), 0.07, 1360); fx(tK + 0.6, S.pop(500), 0.07)
fx(tE2 + 0.08, S.whoosh(0.5, 600, 4200), 0.10, 1500); fx(tE2 + 0.58, S.equip(), 0.09, 1670)
# h3: 취조실 문 · 전등 지직 · 거울 속 사람들 · 얼굴 가까이
s3 = S0('rointerro')
fx(s3 + 0.02, GM.clack(360), 0.22, 1650, 'hall'); fx(s3 + 0.55, buzz(0.1), 0.10); fx(s3 + 0.8, buzz(0.16), 0.10)
tS = At('h3', '수십', 0.18); tRu = At('h3', '망쳐', 0.48); tW = At('h3', '흉악범', 0.76)
fx(tS - 0.15, S.letters(9, 0.055, 880), 0.05, 250); fx(tRu - 0.05, S.rustle(0.6) * 0.7, 0.07, 250); fx(tRu + 0.1, S.low(98, 0.9), 0.07, 250)
fx(tW - 0.5, tone(55, 1.6, 0.7), 0.17); fx(tW - 0.5, S.whoosh(0.3, 200, 1500), 0.06); fx(tW - 0.08, S.pop(520), 0.07, 1340)
# h4: 법정 — 카드 · 동전 · X · 주사 한 방 · 의사봉
s4 = S0('rocourt'); tJ = At('h4', '징역', 0.12); tTax = At('h4', '세금', 0.43); tBap = At('h4', '밥', 0.5); tSl = At('h4', '재워', 0.6); tIn = At('h4', '대신', 0.66); tSy = At('h4', '주사', 0.72); tBang = At('h4', '방을', 0.88) + 0.12
fx(s4 + 0.02, knock(170), 0.14, 960, 'hall')
fx(tJ - 0.22, S.pop(720), 0.10, 760); fx(tTax - 0.35, S.pop(560), 0.07, 1420)
for i in range(0, 9, 2): fx(tTax - 0.05 + i * 0.16 + 0.5, S.coin() * 0.7, 0.045, 760)
fx(tBap - 0.08, S.blip(880), 0.06, 680); fx(tSl - 0.08, S.blip(990), 0.06, 850)
fx(tIn - 0.04, S.stamp(), 0.16, 760); fx(tIn + 0.22, S.whoosh(0.4, 400, 3000), 0.06, 600)
fx(tSy - 0.12, S.whoosh(0.2, 300, 2200), 0.08, 1180); fx(tSy + 0.06, S.stamp(), 0.20, 1180); fx(tSy + 0.06, GM.rumble(0.5, 40, 160), 0.16, 1180)
fx(tBang, knock(210), 0.42, 1540, 'hall'); fx(tBang, tone(72, 0.7, 0.28), 0.22, 1540)
# h5: 환한 방 — 초침이 빨리 감기, 한 모금, 땡
s5 = S0('rocoffee'); tC = At('h5', '커피', 0.18); tSip = At('h5', '마시', 0.44); tD = At('h5', '딱', 0.56); tE5 = T1('h5') + 0.3
fx(s5 + 0.25, GM.chirp(3100, 4200, 0.1), 0.05, 1200); fx(s5 + 0.5, GM.chirp(3400, 4500, 0.09), 0.04, 1300)
ticks(tC - 0.1, tE5, 6, 6, 1700, 1700, 0.04, 600)
fx(tSip - 0.12, S.slosh(0.3), 0.07, 800); fx(tD + 0.25, S.pop(780), 0.06, 800); fx(tD + 0.3, S.coin() * 0.8, 0.045, 880)
fx(tE5, S.ding(), 0.09, 1670)
# h6: 되감기 → 이마 속으로 → 독방(문 쾅) → 벽을 긁는 소리 · 숫자 → 번쩍 · 헉
s6 = S0('rocell'); tDark = At('h6', '칸칸', 0.28); tAlone = At('h6', '혼자', 0.48); tLock = At('h6', '갖춰', 0.5) + 0.5; tK6 = At('h6', '천', 0.59); tWake = At('h6', '깨어', 0.91) + 0.1; tDive = tDark - 0.55; tFull = tWake - 0.3
fx(s6 + 0.3, S.gauge(0.9, 0.1), 0.05, 1670)
fx(s6 + 0.7, S.whoosh(max(0.6, tDive - s6 - 0.7), 120, 700), 0.10); fx(tDive - 0.05, tone(45, 1.6, 0.6), 0.16)
M.bed_gain(tDive - 0.3, tWake + 1.2, 0.6, 0.5)
fx(tLock, GM.clack(300), 0.22, 1650, 'hall'); fx(tLock + 0.01, S.stamp(), 0.18, 1650, 'hall')
t = tAlone + 0.4
while t < tFull:      # 벽에 금을 긋는 소리: 갈수록 촘촘하게
    k = (t - tAlone) / (tFull - tAlone); fx(t, S.strike(0.07) * 0.8, 0.035 + 0.02 * k, 700 + 520 * np.random.default_rng(int(t * 100)).random()); t += max(0.07, 0.5 * (1 - k) ** 1.6)
ticks(tK6 - 0.2, tFull, 8, 26, 800, 2600, 0.03, 960)
fx(tWake - 1.2, S.whoosh(1.2, 400, 6000) * np.linspace(0.2, 1, len(S.whoosh(1.2, 400, 6000))), 0.10)
fx(tWake - 0.02, GM.rumble(0.9, 40, 200), 0.24); fx(tWake - 0.02, GM.clack(1500) * 0.6, 0.14); fx(T1('h6') + 0.06, inhale(0.4), 0.24, 960, 'room')
# h7: 찬성 · 반대 버튼에 불이 번갈아
s7 = S0('rovote'); tYes = At('h7', '찬성', 0.4); tNo = At('h7', '반대', 0.7)
fx(s7 + 0.15, S.pop(600), 0.08, 470); fx(s7 + 0.3, S.pop(700), 0.08, 1450)
fx(tYes - 0.15, S.blip(660), 0.07, 470); fx(tNo - 0.15, S.blip(520), 0.07, 1450); fx(T1('h7') + 0.1, S.question(), 0.06)
# h8: 제목
fx(tTitle + 0.2, tone(73.4, 1.4, 0.7), 0.26); fx(tTitle + 0.62, tone(55, 2.2, 1.1), 0.28); fx(tTitle + 0.62, GM.rumble(1.0, 40, 180), 0.16); fx(tTitle + 0.66, tone(1174.7, 1.6, 0.7), 0.05)
# ================= 전개 =================
tPop = At('p1', '시원', 0.69) + 0.05
fx(tPop, hiss(0.32), 0.16, 430); fx(tPop, S.pop(1250), 0.07, 430); fx(tPop + 0.3, S.rustle(1.2) * 0.6, 0.05, 430); fx(tPop + 0.12, S.boing(), 0.06, 760); fx(tPop + 0.35, S.heart(), 0.05, 800)
fx(T0('p2') - 0.05, S.pop(520), 0.07, 1100); fx(T0('p2') + 0.03, S.pop(700), 0.07, 1250)
for i, (key, fb, f) in enumerate((('유지비', 0.3, 1047), ('10분', 0.4, 1175), ('값', 0.52, 1319), ('피해', 0.75, 1568))): fx(At('p2', key, fb) - 0.12, S.blip(f), 0.045, 1050)
tNow = At('p3', '당장', 0.24); tDo = At('p3', '도입', 0.44); tWs = At('p3', '싶었', 0.78)
fx(tNow - 0.05, S.whoosh(0.35, 500, 3500), 0.07, 900); fx(tDo + 0.08, S.pop(820), 0.07, 950)
fx(tWs - 0.05, S._sweep(620, 300, 0.4, 'tri') * np.sin(np.linspace(0, np.pi, int(0.4 * SR))) * 0.5, 0.07, 950); fx(tWs + 0.2, S.question(), 0.06, 700)
# p4 · p5: 흑백 책상
tYr = At('p4', '2014', 0.05); tOx = At('p4', '옥스', 0.3); tPh = At('p4', '철학', 0.43); tNm = At('p4', '레', 0.49); tTh = At('p4', '던졌', 0.92) - 0.1; tT = At('p5', '인지', 0.28)
fx(tYr - 0.12, GM.slap() * 0.7, 0.10, 240); fx(tOx - 0.12, GM.slap() * 0.7, 0.09, 410); fx(tPh - 0.12, S.whoosh(0.2, 600, 3600), 0.05, 300); fx(tNm - 0.08, S.pop(520), 0.07, 400)
fx(tTh, S.rustle(0.45), 0.10, 1000); fx(tTh + 0.1, S.whoosh(0.9, 800, 5200), 0.08, 1300)
fx(tT - 0.12, S.stamp(), 0.18); fx(tT + 0.5, S.strike(0.6), 0.04)
M.bed_gain(T0('p5') - 0.2, T1('p5') + 0.2, 0.7, 0.3)
# p6: 만화 칸(X) → 뇌과학 + 약물 → 게이지 → 갈림길
tCom = At('p6', '만화', 0.04); tBtn = At('p6', '버튼', 0.18); tNot = At('p6', '아니라', 0.29); tSci = At('p6', '뇌과학', 0.32); tDrug = At('p6', '약물', 0.45); tDev = At('p6', '발전', 0.52); tReal = At('p6', '실제로', 0.69); tEth = At('p6', '윤리', 0.81); tDil = At('p6', '딜레마', 0.89)
fx(tCom - 0.2, S.pop(660), 0.09); fx(tBtn - 0.1, S.blip(440), 0.05, 1020); fx(tNot - 0.04, S.stamp(), 0.16); fx(tNot + 0.1, S.whoosh(0.35, 300, 2200), 0.07)
fx(tSci + 0.12, S.pop(700), 0.08, 640); fx(tDrug - 0.15, S.pop(820), 0.08, 1280)
fx(tDev - 0.1, S.seq([(i * (tReal - (tDev - 0.1)) / 16, S.note(590 + 56 * i, 0.06, 0.03) * 0.7) for i in range(17)]), 0.05, 960); fx(tReal + 0.02, S.bang(), 0.06, 1500)
fx(tEth - 0.3, S.land(), 0.12, 800); fx(tEth - 0.25, S.pop(480), 0.06, 800)
fx(tDil + 0.3, S.seq([(0, S.low(146.8, 0.5)), (0.32, S.low(110, 0.9))]), 0.08)
# p7: 반짝이는 카드 → 돋보기 → 냉기 → 함정 카드 세 장
s7b = S0('rotraps'); tNear = At('p7', '가까이', 0.44); tCold = At('p7', '등', 0.66); t3 = At('p7', '세', 0.82); tPp = At('p7', '튀어', 0.92)
fx(s7b + 0.15, S.sparkle(6, 0.7), 0.06, 1010); fx(tNear - 0.2, S.pop(900), 0.06, 420)
M.sfx2(GM.gust(1.8, True), tCold - 0.35, 0.16); fx(tCold - 0.1, S.ghost(0.9), 0.045, 300)
for i in range(3): fx(t3 - 0.2 + i * 0.13, S.pop(500 + 70 * i), 0.08, 700 + i * 330)
for i in range(3): fx(tPp - 0.08 + i * 0.14, S.flip(), 0.09, 700 + i * 330); fx(tPp + 0.08 + i * 0.14, GM.clack(900 + 120 * i) * 0.6, 0.10, 700 + i * 330)
fx(tPp + 0.05 + 0.72, S.land(), 0.10, 580); fx(tPp + 0.05 + 0.72, GM.clack(1400) * 0.4, 0.07, 580)
if not FULL: fx(T1('p7') + 0.12, tone(55, 2.2, 1.1), 0.26); fx(T1('p7') + 0.12, GM.rumble(0.8, 40, 180), 0.15)
else: fx(T1('p7') + 0.1, tone(55, 0.9, 0.3), 0.14)
fx(tPp + 0.2, S.bang(), 0.05, 300)

# ================= 심화 · 클라이맥스 · 엔딩(전체판) =================
def shatter(d=0.7, seed=21, hi=1.0):   # 산산조각: 높은 소리 알갱이 여럿 + 짧은 쉬익
    rng = np.random.default_rng(seed); n = int(d * SR); w = np.zeros(n)
    for i in range(22):
        t0 = rng.random() ** 1.8 * d * 0.6; f = rng.uniform(2200, 7200) * hi; dd = rng.uniform(0.03, 0.12); t = _t(dd); g = np.sin(2 * np.pi * f * t) * np.exp(-t / (dd * 0.3)) * rng.uniform(0.3, 1.0)
        i0 = int(t0 * SR); g = g[:n - i0]; w[i0:i0 + len(g)] += g
    return (w + GM._bp(rng.standard_normal(n), 3000, 11000) * np.exp(-_t(d)[:n] / 0.05) * 0.9) * 0.5
def crackle(d, seed=31):               # 장작불: 낮게 우르르 + 타닥
    rng = np.random.default_rng(seed); n = int(d * SR); w = GM._bp(rng.standard_normal(n), 120, 900) * 0.35 * (0.7 + 0.3 * np.sin(2 * np.pi * 0.7 * np.arange(n) / SR))
    for i in np.where(rng.random(n) > 0.99985)[0]:
        dd = int(rng.uniform(0.004, 0.02) * SR); g = GM._bp(rng.standard_normal(dd + 64), 1500, 8000)[:dd] * np.exp(-np.arange(dd) / (dd * 0.3)) * rng.uniform(0.4, 1.2); g = g[:n - i]; w[i:i + len(g)] += g
    return w
def bell(f=196, d=2.2):                # 멀리서 종 한 번
    t = _t(d); return sum(a * np.sin(2 * np.pi * f * m * t) * np.exp(-t / dc) for m, a, dc in ((1, 1, 0.9), (2.0, 0.6, 0.6), (2.76, 0.45, 0.45), (5.4, 0.25, 0.2))) * np.minimum(1, t / 0.004) * 0.4
def alarm(): return S.seq([(0, S.note(622, 0.14, 0.1)), (0.16, S.note(466, 0.3, 0.2))])    # 선을 넘음: 두 음 경고
def beats(t0, t1, bpm0, bpm1, g0, g1, x=960):    # 심장 소리(쿵-쿵): 빠르기 · 크기가 t0→t1 사이에 바뀐다
    t = t0
    while t < t1:
        k = (t - t0) / max(0.01, t1 - t0); g = g0 + (g1 - g0) * k; fx(t, thump(58), g, x); fx(t + 0.26, thump(50, 0.24), g * 0.72, x); t += 60.0 / (bpm0 + (bpm1 - bpm0) * k)
def trap(lid, f):                      # 함정 카드: 톡 → 팔랑 뒤집힘 → 낮은 한 음(말이 시작되기 전에 끝난다) → 목차로 휙
    t0 = T0(lid) - 0.15; d = T1(lid) - T0(lid) + 0.15
    fx(t0 + 0.02, S.pop(420), 0.10); fx(t0 + 0.4, S.flip(), 0.12); fx(t0 + 0.6, tone(f, 0.75, 0.22), 0.2); fx(t0 + 0.6, GM.clack(1300) * 0.5, 0.09); fx(t0 + d - 0.22, S.whoosh(0.45, 500, 3800), 0.07, 500)
if FULL:
    # ---- 함정 01: 같은 사람일까 ----
    trap('d1i', 110)
    tEq = At('d1', '과연', 0.47); tThen = At('d1', '아직', 0.62); tQ = At('d1', '흉악범', 0.84) + 0.55
    fx(T0('d1') + 0.3, S.pop(640), 0.07, 500); fx(tEq - 0.05, S.blip(660), 0.05); fx(tThen - 0.25, S.pop(520), 0.07, 1420); fx(tThen - 0.05, S.low(98, 0.7), 0.05, 1420); fx(tQ, S.question(), 0.06)
    tS = At('d2', '소리', 0.14); t1y = At('d2', '1년', 0.41); tBr = At('d2', '무너', 0.83); t10 = At('d3', '10년', 0.12); tNo = At('d3', '아니고', 0.47); t1000 = At('d3', '1000', 0.54); tHit = t1000 + 0.55
    fx(T0('d2') - 0.13, GM.clack(300), 0.16, 1650, 'hall')
    fx(tS - 0.1, S.iris_close(), 0.07, 640); M.bed_gain(tS - 0.1, T1('d2') + 0.2, 0.35, 0.4)      # '아무 소리도 안 들리는': 배경음을 낮춘다
    fx(t1y - 0.2, S.pop(600), 0.07); fx(T0('d2') + 0.4, S.gauge(1.0, 0.12), 0.035, 880)
    fx(tBr, S.strike(0.14), 0.07); fx(tBr + 0.04, GM.clack(1800) * 0.4, 0.07)
    fx(t10 - 0.08, S.pop(660), 0.07); fx(tNo - 0.05, S.strike(0.2), 0.07)
    ticks(t1000 - 0.08, tHit, 10, 34, 900, 2800, 0.035)
    fx(tHit, shatter(0.7), 0.12); fx(tHit, GM.rumble(0.7, 40, 200), 0.14); fx(tHit + 0.02, S.stamp(), 0.10)
    # d4 · d5: 의자에서 깨어난 그 — 기억이 차례로 바스러지고, 영혼이 산산조각
    d4 = T0('d4'); tNm = At('d4', '이름', 0.27) + 0.35; tWhy = At('d4', '왜', 0.36) + 0.7; tSin = At('d4', '죄를', 0.5) + 0.55; tAll = At('d4', '전부', 0.61); tSoul = At('d4', '영혼', 0.79); tSh = At('d4', '산산', 0.89) + 0.1
    fx(S0('roq1wake') + 0.1, S.ding(), 0.07, 1670)                                              # 10분이 끝났다
    for i, f in enumerate((700, 790, 880)): fx(d4 + 2.2 + i * 0.2, S.pop(f), 0.05, (596, 1324, 1330)[i])
    for i, (tt, x) in enumerate(((tNm, 596), (tWhy, 1324), (tSin, 1330))): fx(tt, shatter(0.4, 40 + i, 0.8), 0.07, x)
    fx(tAll, S.low(82, 0.9), 0.06); M.bed_gain(tAll, tSh + 0.3, 0.6, 0.5)
    fx(tSoul - 0.25, S.ghost(1.0), 0.05, 600); fx(tSh, shatter(0.9, 7), 0.13, 600); fx(tSh, GM.rumble(0.6, 40, 180), 0.10, 600)
    tShell = At('d5', '빈', 0.3); tPain = At('d5', '고통', 0.42); tWant = At('d5', '우리가', 0.65); tRe = At('d5', '반성', 0.79); tVal = At('d5', '값', 0.9)
    fx(tShell - 0.1, S.pop(560), 0.06, 430); fx(tPain, buzz(0.12), 0.05, 700); fx(tPain + 0.55, buzz(0.14), 0.05, 700)
    fx(tWant - 0.3, S.flip(), 0.08, 1320); fx(tRe, S.blip(660), 0.05, 1150); fx(tVal, S.blip(550), 0.05, 1150); fx(T1('d5') + 0.08, S.question(), 0.06, 1300)
    # ---- 함정 02: 선을 넘으면 우리도 괴물 ----
    trap('d6i', 98)
    tMid = At('d6', '중세', 0.29); tBurn = At('d6', '시키지', 0.79); tWhyQ = At('d6', '않을', 0.9); tPity = At('d7', '불쌍', 0.32); tNot7 = At('d7', '아닙', 0.7)
    tLine = At('d8', '선을', 0.27); tOver = At('d8', '넘어', 0.3) + 0.2; tSoc = At('d8', '사회', 0.54); tCrim = At('d8', '흉악범', 0.65); tSame = At('d8', '똑같', 0.73); tMon = At('d8', '괴물', 0.83)
    fx(tMid - 0.15, bell(196), 0.07, 1300, 'hall'); fx(tMid - 0.12, S.pop(560), 0.05); M.bed_gain(tBurn - 1.0, T1('d6') + 0.1, 0.7, 0.4)      # '산 채로 화형': 음악을 조금 더 낮춘다
    c0 = tMid + 0.5; cw = crackle(T1('d8') + 0.6 - c0); tt = c0 + np.arange(len(cw)) / SR          # 장작불: 화면의 불길 크기를 따라간다
    fx(c0, cw * np.interp(tt, [c0, tBurn - 0.3, T1('d6'), T1('d6') + 0.3, T0('d7'), tOver, tOver + 0.3, tSoc - 0.2, tSoc + 0.2, T1('d8'), T1('d8') + 0.6], [0, 0.25, 0.25, 0.6, 0.45, 0.45, 0.8, 0.8, 0.4, 0.4, 0]), 0.036)      # 말 아래에서는 작게('화형' · '흉악범'이 묻히지 않게)
    fx(tMid + 0.9, S.whoosh(0.9, 200, 1800), 0.07); fx(T1('d6') + 0.06, S.question(), 0.06)      # 불길이 솟는 소리는 '화형'이라는 말 앞에
    fx(tPity - 0.25, S.flip(), 0.08); fx(tNot7 - 0.05, S.stamp(), 0.16); fx(tNot7 + 0.08, S.whoosh(0.3, 300, 2200), 0.06)
    fx(T0('d8') - 0.1, S.pop(520), 0.06, 240); fx(T0('d8') + 0.3, S.gauge(0.22, 0.6), 0.035, 240)
    fx(tOver - 0.2, S.gauge(0.6, 1.0), 0.04, 240); fx(tOver, alarm(), 0.09, 300); fx(tOver, GM.rumble(0.6, 40, 200), 0.13)
    fx(tSoc - 0.15, S.pop(620), 0.06, 735); fx(tCrim - 0.5, S.pop(440), 0.04, 1640); fx(tSame - 0.05, S.blip(587), 0.05, 1430); fx(tSame + 0.07, S.blip(587), 0.05, 1430)
    fx(tMon - 0.15, S._sweep(180, 70, 0.5, 'tri') * np.sin(np.linspace(0, np.pi, int(0.5 * SR))) * 0.6, 0.09); fx(tMon - 0.05, S.stamp(), 0.17); fx(tMon - 0.05, GM.rumble(0.5, 40, 160), 0.12)
    # d9 · d10: 깔끔한 방 → 불이 꺼지고 괴물 그림자
    s9 = S0('roq2shadow'); tSy = At('d9', '주사', 0.13); tTen = At('d9', '10분', 0.2); tBut = At('d9', '보이지만', 0.28); tIt = At('d9', '그건', 0.44); tMind = At('d9', '정신적', 0.85); tTor2 = At('d10', '고문', 0.4)
    tCl = At('d9', '깔끔', 0.07); fx(s9 + 0.25, GM.chirp(3100, 4200, 0.1), 0.045, 1200); fx(tCl - 0.1, S.pop(820), 0.06, 900); fx(tCl + 0.05, S.sparkle(6, 0.6), 0.06, 900)
    fx(tTen - 0.15, S.pop(700), 0.05, 1200); ticks(tTen, tBut + 0.5, 6, 30, 1500, 2600, 0.03, 1670); fx(tBut + 0.5, S.ding(), 0.07, 1670)
    fx(tIt - 0.5, GM.clack(700), 0.16, 960, 'hall'); M.bed_gain(tIt - 0.5, tIt + 0.4, 0.4, 0.3)
    fx(tIt - 0.25, tone(49, 1.8, 0.8), 0.10); fx(tIt - 0.2, S.ghost(1.3), 0.05, 700)
    fx(tMind - 0.05, S.stamp(), 0.17, 440); fx(tTor2 - 0.05, S.stamp(), 0.085, 760); fx(tTor2 - 0.05, GM.slap() * 0.7, 0.11, 760)      # 이 줄은 목소리가 낮다: 도장 소리의 낮은 쪽을 줄이고 종이 치는 소리로
    # ---- 함정 03: 되돌릴 수 없다 ----
    trap('d11i', 87.3)
    tG = At('d11', '소름', 0.58); M.sfx2(GM.gust(1.6, True), tG - 0.45, 0.13); fx(tG - 0.05, S.ghost(0.8), 0.04, 620)
    t = tG + 0.25
    while t < T1('d11') + 0.1: fx(t, S.tick(820 + 120 * np.random.default_rng(int(t * 100)).random()), 0.03); t += 0.065        # 이가 딱딱
    tNext = At('d12', '다음', 0.35); tReal = At('d12', '진범', 0.45); tSep = At('d12', '따로', 0.7)
    fx(tNext - 0.15, S.rustle(0.4), 0.10); fx(tNext + 0.05, S.flip(), 0.07, 1100)
    fx(tReal - 0.2, GM.clack(420), 0.13, 1450, 'hall')
    for i in range(4): fx(tReal - 0.15 + i * 0.17, S.step(), 0.07, 1900 - i * 130)
    fx(tReal + 0.4, S.pop(520), 0.06, 1450); fx(tSep + 0.12, S.iris_close(0.4), 0.06, 470); fx(tSep + 0.6, S.land(), 0.08, 470); fx(tSep + 0.25, S.bang(), 0.06, 1010)
    fx(T1('d12') + 0.1, tone(55, 1.0, 0.35), 0.15)
    tY = At('d13', '1년', 0.19); tClr = At('d13', '밝혀', 0.48); tFree = At('d13', '풀어', 0.59); tPay = At('d13', '보상', 0.73); tCan = At('d13', '해줄', 0.85)
    tMo = At('d14', '순간', 0.53); tNev = At('d14', '절대', 0.58); tUn = At('d14', '되돌릴', 0.76)
    fx(T0('d13'), S.pop(640), 0.07); fx(tY - 0.12, S.blip(880), 0.05, 1150); fx(tClr - 0.12, S.sparkle(4, 0.35), 0.05, 770)
    fx(tFree - 0.1, GM.creak(0.35, 210), 0.08); fx(tFree + 0.3, GM.clack(620), 0.08)
    for i in range(3): fx(tPay - 0.1 + i * 0.11, S.coin() * 0.7, 0.045, 1150)
    fx(tCan - 0.1, S.ding(), 0.07); fx(tCan - 0.05, S.sparkle(5, 0.4), 0.05)
    fx(T0('d14') - 0.25, S.whoosh(0.45, 400, 3000), 0.06, 700); fx(T0('d14') - 0.1, S.pop(700), 0.07, 1420)
    ticks(T0('d14') + 0.3, tMo, 5, 26, 1500, 2600, 0.03, 1420); fx(tMo, S.ding(), 0.07, 1420)
    fx(tNev - 0.05, GM.clack(300), 0.18, 1420); fx(tNev - 0.03, S.stamp(), 0.13, 1420); fx(tNev + 0.14, buzz(0.14), 0.07, 1420)
    fx(tUn - 0.05, S.stamp(), 0.19, 1420); fx(tUn - 0.05, GM.rumble(0.5, 40, 170), 0.12, 1420)
    # d15: 단 한 번의 오심 → 죄 없는 사람의 1,000년
    tMis = At('d15', '오심', 0.11) + 0.3; tInn = At('d15', '죄', 0.37);      # 의사봉은 '오심'이라는 말이 끝난 자리에(음성 인식이 '오십'으로 들었다)
    tK15 = At('d15', '천', 0.57); tLock15 = At('d15', '가둬', 0.74) + 0.25; tBrk = At('d15', '부서', 0.87); cut = tInn - 0.3
    fx(T0('d15') + 0.1, S.pop(500), 0.06, 1010)
    fx(tMis, knock(210), 0.28, 870, 'hall'); fx(tMis, tone(72, 0.6, 0.22), 0.12, 870); fx(tMis + 0.12, S.strike(0.3), 0.05, 870)
    fx(cut, GM.clack(300), 0.15, 1650, 'hall'); fx(tInn - 0.05, S.pop(700), 0.06, 1250)
    ticks(tK15 - 0.1, tBrk - 0.15, 8, 30, 800, 2800, 0.03, 1670)
    t = tK15
    while t < tBrk - 0.15:
        k = (t - tK15) / (tBrk - 0.15 - tK15); fx(t, S.strike(0.07) * 0.8, 0.03 + 0.02 * k, 700 + 520 * np.random.default_rng(int(t * 100)).random()); t += max(0.06, 0.4 * (1 - k) ** 1.6)
    fx(tLock15, GM.clack(300), 0.18, 1650, 'hall'); fx(tLock15 + 0.01, S.stamp(), 0.14, 1650, 'hall')
    fx(tBrk, shatter(1.0, 5), 0.14); fx(tBrk, GM.rumble(0.9, 40, 200), 0.16)
    # ---- 클라이맥스 ----
    tQc = At('c1', '질문', 0.68); tOne = At('c1', '하나', 0.84)
    fx(S0('roclimax') + 0.35, S.pop(520), 0.05, 400); fx(tQc - 0.2, S.rustle(0.5), 0.07, 1400); fx(tQc + 0.85, S.land(), 0.07); fx(tQc + 0.87, S.sparkle(5, 0.5), 0.05); fx(tOne - 0.1, S.pop(660), 0.05, 1420)
    tFix = At('c3', '고쳐', 0.43); tSoc3 = At('c3', '사회', 0.59); tPain4 = At('c4', '당한', 0.19); tHun = At('c4', '100', 0.48); tWorse = At('c4', '끔찍', 0.57); tRev4 = At('c4', '복수', 0.77)
    fx(T0('c3') - 0.35, S.pop(640), 0.07, 500); fx(tFix - 0.1, S.sparkle(6, 0.5), 0.05, 400); fx(tFix + 0.2, S.heart(), 0.05, 400)
    fx(tSoc3 - 0.2, GM.creak(0.3, 240), 0.06, 620); fx(tSoc3 + 0.15, S.morning(), 0.035, 620); fx(T1('c3') + 0.03, S.question(), 0.05, 800)
    fx(T0('c4') - 0.2, S.pop(520), 0.07, 1420); fx(tPain4 - 0.15, S.land(), 0.07, 1250)
    for i in range(6): fx(tHun - 0.15 + i * 0.05, thump(120, 0.1), 0.07, 1590)
    fx(tHun + 0.15, GM.clack(520), 0.11, 1420); fx(tHun - 0.05, S.bang(), 0.05, 1560)
    cw4 = crackle(T1('c4') + 0.5 - (tWorse - 0.1), 33); i4 = np.arange(len(cw4))
    fx(tWorse - 0.1, cw4 * np.minimum(1, i4 / (0.4 * SR)) * np.minimum(1, (len(cw4) - i4) / (0.5 * SR)), 0.045, 1590); fx(tWorse - 0.1, S.whoosh(0.6, 200, 1600), 0.07, 1590)
    fx(tRev4 - 0.05, S.stamp(), 0.17, 1420); fx(tRev4 - 0.05, GM.rumble(0.5, 40, 170), 0.11, 1420); fx(T1('c4') + 0.05, S.question(), 0.06, 1700)
    # c5 · c6: 최고의 발명품 → 마지막 선 → 멈춘 손
    sB = S0('robutton'); tJ5 = At('c5', '정의', 0.04); tRev5 = At('c5', '복수', 0.26); tTen5 = At('c5', '10분', 0.35); tBest = At('c5', '최고', 0.72)
    fx(sB + 0.02, tone(55, 1.2, 0.45), 0.12); fx(tJ5 - 0.1, S.pop(600), 0.06, 300); fx(tRev5 - 0.08, S.blip(520), 0.05, 420)
    fx(tTen5 - 0.2, S.equip(), 0.07, 1670); ticks(tTen5, tTen5 + 0.9, 12, 34, 900, 2800, 0.028, 1670)
    fx(tBest - 0.05, S.stage(), 0.06, 1490); fx(tBest + 0.3, S.sparkle(6, 0.5), 0.05, 1490)
    tBut6 = T0('c6'); tLast = At('c6', '마지막', 0.27); tLn = At('c6', '선을', 0.32); tWe = At('c6', '우리는', 0.57); tHand = At('c6', '손을', 0.77); tStop = At('c6', '멈출', 0.84)
    fx(tBut6 + 0.1, S.strike(0.4), 0.05, 400); fx(tBut6 + 0.08, S.iris_close(0.7), 0.06, 1500)
    fx(tLast - 0.15, S.pop(700), 0.06, 400); fx(tLn - 0.05, S.whoosh(0.6, 1500, 6000), 0.05); fx(tLn + 0.55, tone(1318.5, 0.9, 0.35), 0.035)
    fx(tWe - 0.1, tone(49, 2.0, 0.9), 0.09); beats(tHand - 0.5, tStop + 0.3, 84, 84, 0.10, 0.12)
    # ---- 엔딩 ----
    sJ = S0('rojudge'); tYou = At('x1', '당신', 0.21); tSeat = At('x1', '판사', 0.45); tSit = At('x1', '앉아', 0.64)
    fx(sJ + 0.05, knock(170), 0.10, 960, 'hall'); fx(tYou - 0.05, S.pop(700), 0.06); fx(tSeat - 0.1, S.whoosh(0.5, 500, 3000), 0.045); fx(tSit, S.land(), 0.07); fx(tSit + 0.05, S.blip(660), 0.045)
    tVic = At('x2', '수십', 0.06); tCr = At('x2', '흉악범', 0.26); tDesk = At('x2', '책상', 0.36); tRe = At('x2', '현실', 0.51); tBt = At('x2', '버튼', 0.78)
    fx(tVic - 0.15, S.letters(16, 0.035, 520), 0.04, 700); fx(tVic + 0.5, S.low(98, 0.9), 0.05, 700)
    fx(tCr - 0.45, GM.clack(420), 0.09, 960, 'hall'); fx(tCr - 0.43, tone(55, 1.0, 0.4), 0.08); fx(tCr + 0.05, S.pop(520), 0.05, 1110)
    fx(tDesk - 0.55, S.whoosh(0.5, 300, 2400), 0.03); fx(tRe - 0.25, S.land(), 0.10, 800); fx(tRe - 0.23, GM.clack(520), 0.09, 800); fx(tBt - 0.1, tone(65, 1.3, 0.6), 0.065, 800); fx(tBt - 0.08, S.blip(440), 0.045, 800)
    tNotX = At('x4', '누르지', 0.49)                                                             # x3 · x4: 멈춘 손 — 심장 소리. '누르지 않으시겠습니까'에서 느려지고 잦아든다
    beats(T0('x3') - 0.1, tNotX, 76, 88, 0.10, 0.13); beats(tNotX + 0.1, T0('x5') - 0.4, 80, 56, 0.10, 0.05)
    fx(tNotX - 0.05, S.whoosh(0.6, 1500, 6000), 0.045); fx(tNotX + 0.55, tone(1318.5, 0.9, 0.35), 0.035)
    tCh = At('x5', '선택', 0.17); tWhyX = At('x5', '이유', 0.38); tCm = At('x5', '댓글', 0.54)
    fx(tCh - 0.25, S.pop(600), 0.07, 540); fx(tCh - 0.1, S.pop(700), 0.07, 1340); fx(tWhyX - 0.15, S.blip(660), 0.045, 700); fx(tCm - 0.1, S.pop(900), 0.06, 1540)
    t6 = T0('x6'); fx(t6 - 0.1, tone(55, 2.4, 1.1), 0.22); fx(t6 + 0.5, thump(58), 0.20); fx(t6 + 0.76, thump(50, 0.24), 0.14); fx(t6 + 1.7, thump(58), 0.12); fx(t6 + 1.96, thump(50, 0.24), 0.08)    # 말 없는 3초
pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.55, margin=11.0, max_cut=8.0, stems=O + 'stems.npz')
print('mix', round(DUR, 1), 'peak', round(pk, 3)); print('말 여유(시작 초, 여유 dB, 더 낮춘 dB):', [m for m in M.margin_log if m[2] > 0.05])
