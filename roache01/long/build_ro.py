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
M.bed(B + 'think.wav', tP - 0.3, DUR if not FULL else T0('d1') - 0.1, g=0.24, fin=1.4, fout=2.8)   # 전개: 궁금하고 살짝 불안한 아르페지오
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
fx(T1('p7') + 0.12, tone(55, 2.2, 1.1), 0.26); fx(T1('p7') + 0.12, GM.rumble(0.8, 40, 180), 0.15); fx(tPp + 0.2, S.bang(), 0.05, 300)
pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.55, margin=11.0, max_cut=8.0, stems=O + 'stems.npz')
print('mix', round(DUR, 1), 'peak', round(pk, 3)); print('말 여유(시작 초, 여유 dB, 더 낮춘 dB):', [m for m in M.margin_log if m[2] > 0.05])
