"""베르세르크 편 1막: 목소리 + 효과음(모두 직접 합성) + 배경음(임시 합성: bgm_synth_bk.py의 noir · rain) → /home/claude/work/bk/mix.wav
소리 설계: 처음부터 끝까지 비(rain)가 깔리고, 낮은 첼로(noir)가 밑을 받친다. 디버프가 붙을 때마다 낮고 어긋난 종소리 한 번.
하늘의 손은 천둥 + 낮은 울림, 보스 막대는 말이 끝난 뒤 둥. 쇳덩이는 쇠 긁힘 · 휙 · 쾅(말 없는 박자 h10x에 가장 큰 소리).
h11에서 비가 잦아들고, '반항'에서 소리가 한 번 열린다. 제목 카드는 북 + 쇳소리. 낱말 위의 소리는 짧고 작게. 시각은 장면 코드(bkgf.js)와 같은 규칙.
끝나면 mask_bk.py · qa_bk.py."""
import json, os, sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE); sys.path.insert(0, '../../zw')
import gf_sfx as S, gfx_mix as GM
SR = 44100; O = '/home/claude/work/bk/'; B = O + 'bgm/'
TL = json.load(open('timeline_bk.json')); L = {l['id']: l for l in TL['lines']}; DUR = TL['duration']
T0 = lambda k: L[k]['t0']; T1 = lambda k: L[k]['t1']
def At(lid, keys, fb=0.5):      # 장면 코드의 dzAt(hgA)과 같은 규칙(후보 낱말 가운데 처음 찾은 것)
    l = L[lid]
    for key in ([keys] if isinstance(keys, str) else keys):
        m = [w for w in l.get('words', []) if key in w['w']]
        if m: return l['t0'] + m[0]['t']
    print('  낱말 못 찾음:', lid, keys); return l['t0'] + fb * (l['t1'] - l['t0'])
S0 = lambda sc: next(l['t0'] for l in TL['lines'] if l['scene'] == sc) - 0.15
for _f in ('stems.npz', 'mix_raw.wav'):
    if os.path.exists(O + _f): os.remove(O + _f)
M = GM.Mix(DUR)
def norm(w, target=0.085):
    a = np.abs(w); act = w[a > a.max() * 0.05]; r = float(np.sqrt(np.mean(act ** 2))) if len(act) else 0; return w * float(np.clip(target / (r + 1e-9), 0.5, 2.6))
for l in TL['lines']:
    if not l.get('v'): continue
    c = l['clip']; w, sr = sf.read(c['take'], dtype='float32'); w = (w.mean(1) if w.ndim > 1 else w)[c['a0']:c['a1']]; w = resample_poly(w, 441, 240) if sr == 24000 else w
    w = norm(w.astype(np.float64))
    if l['v'] == 'S': M.voice(w, l['t0'], x=1120, room='hall', wet=0.24)      # 해골 기사(전체 편): 넓게 울림
    elif l['v'] == 'Z': M.voice(w, l['t0'], x=800, wet=0.08)
    else: M.voice(w, l['t0'])
fx = lambda t, w, g=1.0, x=960, room=None: M.sfx(w, t, g, x, room)
_t = lambda d: np.arange(int(d * SR)) / SR
rng = np.random.default_rng
def tone(f, d, dec=0.6, a=0.02):
    t = _t(d); return np.sin(2 * np.pi * f * t) * np.minimum(1, t / a) * np.exp(-t / dec)
def boom(f=52, d=1.0, dec=0.35):      # 쿵
    t = _t(d); return np.sin(2 * np.pi * f * t * (1 - 0.35 * t / d)) * np.exp(-t / dec) + GM._bp(rng(4).standard_normal(len(t)), 60, 500) * np.exp(-t / 0.05) * 0.5
def glass(seed=2, d=0.7):             # 와장창
    t = _t(d); z = rng(seed); w = GM._bp(z.standard_normal(len(t)), 2500, 9000) * np.exp(-t / 0.12) * 0.8
    for i in range(9): s = z.random() * 0.35; f = 2200 + z.random() * 4200; w += np.where(t >= s, np.sin(2 * np.pi * f * (t - s)) * np.exp(-(t - s) / (0.04 + 0.08 * z.random())), 0) * 0.25
    return w
def clang(f=620, d=1.2):              # 쇳소리(챙): 어긋난 배음 여럿이 길게 운다
    t = _t(d); w = sum(np.sin(2 * np.pi * f * r * t) * np.exp(-t / (0.5 / r ** 0.5)) * a for r, a in ((1, 1), (2.76, 0.6), (5.4, 0.35), (8.9, 0.2)))
    return (w * np.minimum(1, t / 0.002) + GM._bp(rng(3).standard_normal(len(t)), 3000, 10000) * np.exp(-t / 0.02) * 0.6) * 0.5
def crack(seed=6, d=0.35):            # 금 가는 소리(빠직)
    t = _t(d); z = rng(seed); w = np.zeros(len(t))
    for i in range(14): s = (i / 14) * d * 0.8 + z.random() * 0.01; w += np.where(t >= s, GM._bp(z.standard_normal(len(t)), 1500, 7000) * np.exp(-(t - s) / 0.006), 0) * (0.5 + 0.5 * z.random())
    return w * 0.6
def buzz(f=110, d=0.16):              # 삐빅(오류)
    t = _t(d); return np.where((f * t) % 1 < 0.5, 1.0, -1.0) * np.minimum(1, t / 0.004) * np.minimum(1, (d - t) / 0.02) * 0.5
def drum(f=64, d=1.4):                # 북(둥)
    t = _t(d); return np.sin(2 * np.pi * f * t * (1 - 0.25 * np.minimum(1, t / 0.2))) * np.exp(-t / 0.4) + GM._bp(rng(9).standard_normal(len(t)), 80, 900) * np.exp(-t / 0.03) * 0.8
def shimmer(d=1.2, f0=1800):          # 빛이 도는 소리(연성진 · 하얀 공간)
    t = _t(d); w = sum(np.sin(2 * np.pi * (f0 * k + 6 * np.sin(2 * np.pi * (3 + k) * t)) * t) / k for k in (1, 1.5, 2.25, 3))
    return w * np.sin(np.pi * np.minimum(1, t / d)) ** 2 * 0.25
def frost(d=0.9):                     # 서리가 끼는 소리(사각사각 + 높은 결정음)
    t = _t(d); n = GM._bp(rng(12).standard_normal(len(t)), 4000, 11000) * (rng(13).random(len(t)) > 0.85) * np.minimum(1, t / 0.3)
    return n * 0.6 + shimmer(d, 2600) * 0.4
def snap():                           # 덫이 닫히는 소리(철컥)
    n = int(0.25 * SR); a = np.zeros(n); c1 = GM.clack(900) * 0.9; c2 = GM.clack(520) * 0.8; o = int(0.04 * SR)
    a[:min(n, len(c1))] += c1[:n]; a[o:o + min(n - o, len(c2))] += c2[:n - o]; return a
P = lambda t, f=700, g=0.04, x=960: fx(t, S.pop(f), g, x)
def debuff(t, x=300):      # 디버프가 붙는 소리: 낮고 어긋난 종 두 개
    fx(t, tone(294, 0.5, 0.18) + tone(311, 0.5, 0.18) * 0.7, 0.035, x);      # 말 위에 얹히므로 짧고 높게(웅웅대지 않게) fx(t, GM._bp(np.random.default_rng(int(t * 10)).standard_normal(int(0.4 * SR)), 300, 1200) * np.linspace(1, 0, int(0.4 * SR)) * 0.4, 0.03, x)
def scrape(d=0.7, f0=900):      # 쇠 긁힘
    n = int(d * SR); w = GM._bp(np.random.default_rng(9).standard_normal(n), f0, f0 * 3) * np.hanning(n); tt = np.arange(n) / SR
    return w * (0.6 + 0.4 * np.sin(2 * np.pi * 37 * tt)) * 0.6
def rumbleL(d=1.6): return GM.rumble(d, 35, 160)

# ---------- 장면 코드와 같은 시각 ----------
sOpen = S0('bkopen'); tWork = At('h1', ['베르세르크', '베르'], 0.62); tNine = At('h1', '아홉', 0.5); tGuts = At('h1', ['가츠', '가치'], 0.86)
tTrag = At('h2', '비극', 0.3); tFriend = At('h2', '친구', 0.6); tBet = At('h2', '배신', 0.82)
sBrand = S0('bkbrand'); tNeck = At('h3', '목', 0.15); tBrand = At('h3', '낙인', 0.6); tAwful = At('h4', '끔찍', 0.6)
tNight = At('h5', ['밤마다', '밤'], 0.05); tGhost = At('h5', '악령', 0.18); tSleep = At('h5', ['잠을', '잠'], 0.7)
tLong = At('h6', '천수', 0.3); tDie = At('h6', '죽는', 0.5); tVort = At('h6', '소용돌이', 0.75); tSuck = At('h6', '빨려', 0.82)
sBoss = S0('bkboss'); tGod = At('h7', '신', 0.55); tName = At('h7', ['고드', '핸드'], 0.8); tZero = At('h8', ['0', '영', '퍼센트'], 0.2); tGame = At('h8', '게임', 0.55); tDesp = At('h8', '절망', 0.88)
sStand = S0('bkstand'); tNo = At('h9', ['않습니다', '않습'], 0.85); tKey = At('h10', '사람', 0.05); tIron = At('h10', ['쇳덩이', '쇳덩', '쇄덩', '쇠덩'], 0.25); tShoulder = At('h10', ['짊어지고', '짊어', '질머'], 0.5); tBlood = At('h10', ['피투성이', '피투'], 0.72); tSwing = At('h10', ['휘두르', '휘두'], 0.9)
tLift0 = tShoulder - 0.55; tSw0 = tSwing - 0.15; tSw1 = tSwing + 0.35; tUp = T0('h10x') + 0.05; tSlam = T0('h10x') + 0.45
sAsk = S0('bkask'); tFix = At('h12', ['정해진', '정해'], 0.25); tPan = At('h12', ['판에서', '판'], 0.32); tHold = At('h12', ['버티는', '버티'], 0.8)
tCamus = At('h13', ['카뮈', '까뮈', '카뮤'], 0.25); tSword = At('h13', '대검', 0.45); tRev = At('h13', '반항', 0.82)
sTit = S0('bktitle')

# ---------- 배경음 ----------
M.bed(B + 'rain.wav', 0.0, sTit + 1.5, g=0.34, fin=1.5, fout=1.2, off=0.0)      # 비(훅). 전체판은 아래에서 장마다 다시 깐다
M.bed(B + 'noir.wav', 0.3, sTit + 0.1, g=0.5, fin=2.0, fout=0.1, off=0.0)
M.bed_gain(T0('h11') - 0.2, T0('h13'), 0.6, 1.0)      # 비가 잦아드는 질문
FULL = 'c1' in L
M.bed(B + 'noir.wav', sTit + 0.05, S0('bkch1') + 0.1 if FULL else DUR, g=0.36, fin=0.05, fout=0.6 if FULL else 1.6, off=60.0)

# ---------- h1~h2: 비 오는 밤 · 투표 · 인생 카드 ----------
fx(sOpen + 0.1, rumbleL(2.2), 0.05, 1400)
for i in range(4): fx(sOpen + 0.25 + i * 0.4, S.step(), 0.04, 300 + i * 60)
P(tWork - 0.1, 700, 0.03, 200); P(T0('h1') + 0.6, 620, 0.03, 1380)
for i in range(9): fx(tNine - 0.35 + i * 0.05, S.tick(1500 + 60 * i), 0.008, 1300 + (i % 5) * 50)
P(tGuts, 820, 0.025, 560)
fx(tTrag - 0.2, S.flip(), 0.03, 1170); fx(tFriend - 0.2, S.flip(), 0.03, 1590)
fx(tBet + 0.05, S.flip(), 0.03, 1590); fx(tBet + 0.12, crack(6, 0.35), 0.05, 1590); fx(T1('h2') + 0.05, boom(44, 1.0, 0.4), 0.07, 1590)

# ---------- h3~h6: 표식 · 디버프 · 악령 · 소용돌이 ----------
fx(tNeck - 0.15, S.whoosh(0.35, 400, 3000), 0.04, 1300)
fx(tBrand - 0.2, GM._bp(np.random.default_rng(4).standard_normal(int(0.9 * SR)), 1200, 5000) * np.linspace(0, 1, int(0.9 * SR)) ** 2 * 0.4, 0.025, 1300)      # 표식이 타오름(지글)
fx(T1('h3') + 0.02, drum(48, 1.0), 0.06, 1300); debuff(At('h3', '낙인', 0.6) + 0.1)
P(tAwful - 0.2, 560, 0.03, 1340)
fx(T0('h5') - 0.3, rumbleL(1.2), 0.04, 960)
for i, (x, d) in enumerate(((200, 0.0), (1700, 0.5), (300, 1.0), (1800, 1.4))): fx(tGhost - 0.2 + d, GM._bp(np.random.default_rng(20 + i).standard_normal(int(1.2 * SR)), 180, 700) * np.hanning(int(1.2 * SR)) * 0.5, 0.025, x)
P(tNight + 0.4, 900, 0.02, 940); fx(tSleep, S.strike(0.25), 0.02, 940); debuff(tSleep)
for i in range(8): fx(T0('h6') + 0.2 + i * (tLong + 0.1 - T0('h6')) / 8, S.blip(500 + 80 * i), 0.008, 1180)
fx(tDie, S.whoosh(1.0, 600, 2000), 0.03, 1000); fx(tVort - 0.5, rumbleL(2.0), 0.06, 1330); fx(tSuck, S.whoosh(0.7, 200, 1500), 0.03, 1330); debuff(tSuck)

# ---------- h7~h8: 하늘의 손 · 보스 막대 · 성립 불가 ----------
fx(T0('h7') - 0.75, boom(38, 1.4, 0.45), 0.09); fx(T0('h7') - 0.7, rumbleL(1.0), 0.06)      # 천둥은 말 앞 쉼에서 끝낸다
_dh = max(0.4, tName - 0.15 - (tGod - 0.35)); fx(tGod - 0.35, GM._bp(np.random.default_rng(5).standard_normal(int(_dh * SR)), 60, 260) * np.sin(np.linspace(0, np.pi, int(_dh * SR))), 0.03, 960)      # 손이 내려오는 낮은 울림: '고드' 앞에서 끝낸다
fx(T1('h7') + 0.03, drum(40, 1.6), 0.1); fx(T1('h7') + 0.03, clang(300, 1.8), 0.04)
debuff(tZero); P(tGame - 0.25, 600, 0.03, 1300); fx(tGame + 0.1, GM.clack(180), 0.03, 1300); fx(tGame + 0.35, buzz(110, 0.22), 0.025, 1300)
fx(tDesp, rumbleL(1.8), 0.05); fx(T1('h8') + 0.05, tone(98, 2.4, 1.4) + tone(147, 2.4, 1.2) * 0.5, 0.06)

# ---------- h9~h10x: 포기 창 · 쇳덩이 · 휘두르기 · 내려찍기 ----------
fx(T0('h9') + 0.15, tone(392, 1.0, 0.5) * 0.6, 0.02, 1240); fx(tNo, S.tick(1800), 0.03, 1240); fx(T1('h9') + 0.05, tone(196, 1.2, 0.7), 0.03, 1240)
fx(T0('h9') + 0.3, S.rustle(0.5), 0.03, 640)
fx(tKey - 0.4, scrape(0.5, 700), 0.025, 900); fx(tKey + 0.1, S.tick(2200), 0.01, 1010); P(tIron, 760, 0.02, 920)
fx(tLift0 + 0.3, scrape(0.8, 500), 0.04, 800); fx(tLift0 + 0.6, GM.clack(220), 0.03, 700)
fx(tBlood + 0.05, S.whoosh(0.15, 4000, 8000), 0.015, 640)
fx(tSw0, S.whoosh(0.5, 300, 2500), 0.06, 1000); fx(tSw1 - 0.05, S.bang(), 0.03, 1500); fx(tSw1, GM.slap(), 0.03, 1600)
fx(tUp, S.whoosh(0.4, 200, 1200), 0.04, 900)
fx(tSlam - 0.02, boom(36, 1.8, 0.6), 0.16, 900); fx(tSlam, clang(260, 2.0), 0.06, 900); fx(tSlam, crack(11, 0.5), 0.06, 900); fx(tSlam + 0.05, rumbleL(1.4), 0.08, 900)

# ---------- h11~h13: 질문 · 정해진 판 · 카뮈 · 반항 ----------
fx(tPan - 0.35, S.land(), 0.03, 1320); fx(tFix + 0.1, S.stamp(), 0.025, 1545)
fx(tHold - 0.05, tone(220, 1.4, 0.8) * 0.6, 0.02)
fx(tCamus - 0.2, S.flip(), 0.03, 1440); fx(tSword - 0.1, S.blip(1300), 0.012, 1250)
fx(tRev - 0.1, GM._bp(np.random.default_rng(31).standard_normal(int(1.0 * SR)), 2000, 7000) * np.linspace(0, 1, int(1.0 * SR)) ** 2 * 0.3, 0.02)
fx(T1('h13') + 0.05, tone(165, 2.6, 1.6) + tone(247, 2.6, 1.4) * 0.6 + tone(330, 2.6, 1.2) * 0.4, 0.06)

# ---------- h14: 제목 카드 ----------
fx(sTit + 0.1, drum(46, 1.6), 0.12); fx(sTit + 0.12, clang(520, 1.6), 0.04); fx(sTit + 0.3, GM._bp(np.random.default_rng(8).standard_normal(int(0.8 * SR)), 1200, 5000) * np.linspace(1, 0, int(0.8 * SR)) * 0.3, 0.02)


# ================= 2~5막(전체판) =================
if FULL:
    def card(t0): fx(t0 + 0.1, drum(50, 1.4), 0.1); fx(t0 + 0.15, clang(420, 1.4), 0.035)
    def ticks(t0, t1, step=0.5, g=0.006, x=960):
        tt = t0
        while tt < t1: fx(tt, S.tick(1400), g, x); tt += step
    def splash(t, x=960): fx(t, GM._bp(np.random.default_rng(int(t * 7)).standard_normal(int(0.5 * SR)), 800, 6000) * np.exp(-np.arange(int(0.5 * SR)) / SR / 0.12), 0.05, x)
    def crackle(t0, t1, x=1000):
        rr = np.random.default_rng(3); tt = t0
        while tt < t1: fx(tt, GM._bp(rr.standard_normal(int(0.02 * SR)), 1500, 6000) * np.hanning(int(0.02 * SR)), 0.012 + 0.01 * rr.random(), x); tt += 0.05 + 0.25 * rr.random()
    sC1, sCause, sEcl, sCrowd, sC2, sSkull, sSisy, sAbs, sRev, sC3, sBeast, sCamp, sAmor, sFish, sDawn, sMorn, sAsk2 = [S0(x) for x in ('bkch1', 'bkcause', 'bkeclipse', 'bkcrowd', 'bkch2', 'bkskull', 'bksisy', 'bkabsurd', 'bkrevolt', 'bkch3', 'bkbeast', 'bkcamp', 'bkamor', 'bkfish', 'bkdawn', 'bkmorning', 'bkask2')]
    # ---------- 배경음 ----------
    M.bed(B + 'rain.wav', sC1, sCrowd, g=0.2, fin=1.0, fout=1.0, off=20.0)
    M.bed(B + 'noir.wav', sCause - 0.1, sCrowd + 0.3, g=0.42, fin=1.2, fout=0.8, off=30.0)
    M.bed(B + 'tense.wav', sCrowd, sC2 + 0.1, g=0.38, fin=1.0, fout=0.4, off=0.0)
    M.bed(B + 'rain.wav', sSkull, sC3, g=0.18, fin=1.0, fout=1.0, off=40.0)
    M.bed(B + 'tense.wav', sSkull - 0.1, T0('a14x') + 0.05, g=0.38, fin=1.0, fout=0.05, off=30.0)
    M.bed(B + 'noir.wav', T1('a14x') - 0.1, sC3 + 0.1, g=0.5, fin=0.6, fout=0.4, off=0.0)
    M.bed(B + 'noir.wav', sBeast - 0.1, sCamp, g=0.46, fin=1.0, fout=0.1, off=70.0)
    M.bed(B + 'warm.wav', sCamp + 0.05, sDawn + 0.2, g=0.4, fin=1.6, fout=1.0, off=0.0)
    M.bed(B + 'white.wav', sFish, sDawn, g=0.22, fin=1.5, fout=1.0, off=0.0)
    M.bed(B + 'piano.wav', sDawn - 0.1, sMorn + 0.3, g=0.34, fin=1.0, fout=0.8, off=0.0)
    M.bed(B + 'warm.wav', sMorn, DUR, g=0.4, fin=1.6, fout=3.0, off=60.0)
    # ---------- 장 카드 ----------
    card(sC1); card(sC2); card(sC3)
    # ---------- d1~d3: 인과율 ----------
    ticks(sCause + 0.2, T1('d3'), 0.5, 0.008, 960)
    tRule = At('d1', '절대', 0.7); tLaw = At('d2', ['인과율', '인과'], 0.4); tKing = At('d3', '왕이', 0.35); tSac = At('d3', ['제물이', '제물', '재물'], 0.48); tHand = At('d3', ['신의', '손에'], 0.66); tScen = At('d3', '시나리오', 0.8)
    fx(tRule - 0.2, tone(523, 0.6, 0.3) * 0.6, 0.015, 1440); fx(T1('d2') + 0.05, boom(46, 1.2, 0.45), 0.08)
    for i in range(5): fx(T0('d1') + 0.5 + i * 0.12, S.land(), 0.012, 640 + i * 210)
    P(tKing, 820, 0.02, 860); P(tSac, 620, 0.02, 1280); fx(tHand - 0.5, S.whoosh(0.6, 200, 1200), 0.03, 1080); fx(tHand + 1.35, S.land(), 0.03, 1180)
    fx(tScen - 0.1, S.rustle(0.7), 0.025, 1500)
    # ---------- d4~d7: 일식 · 갈라지는 길 · 관리자 권한 ----------
    tEcl = At('d4', ['일식', '일십', '1,'], 0.3); tSplit = At('d4', ['갈립니다', '갈립'], 0.88); tKneel = At('d5', ['무릎을', '무릎'], 0.85); tSys = At('d5', '시스템', 0.6)
    tSac6 = At('d6', ['제물로', '제물', '재물'], 0.3); tGive = At('d6', ['포기한', '포기'], 0.55); tRuler = At('d6', '지배자', 0.7); tRoute = At('d7', ['루트를', '루트'], 0.85); tComp = At('d7', ['타협해서', '타협'], 0.45)
    fx(tEcl - 0.3, rumbleL(2.0), 0.06); fx(T1('d4') + 0.05, GM._bp(np.random.default_rng(12).standard_normal(int(1.0 * SR)), 80, 500) * np.hanning(int(1.0 * SR)), 0.05, 960)
    fx(tSys - 0.3, GM.clack(150), 0.02, 1700); fx(tKneel + 0.05, S.land(), 0.03, 1360)
    for i in range(5): fx(tSac6 + i * 0.1, S.whoosh(0.5, 300, 2500), 0.012, 1200 + i * 100)
    fx(tGive, GM._bp(np.random.default_rng(13).standard_normal(int(1.2 * SR)), 60, 300) * np.linspace(0, 1, int(1.2 * SR)), 0.04, 1360); fx(T1('d6') + 0.05, tone(392, 1.2, 0.6) + tone(587, 1.2, 0.5) * 0.5, 0.03, 560)
    fx(tRuler, shimmer(1.2, 2200), 0.02, 1360); P(tComp, 600, 0.02, 1360)
    for i in range(6): fx(tRoute - 0.6 + i * 0.16, S.blip(700 + 120 * i), 0.008, 1400 + i * 60)
    fx(T1('d7') + 0.05, S.ding(), 0.03, 1760)
    # ---------- r1~r4: 현실의 벽 ----------
    for i in range(10): fx(sCrowd + 0.3 + i * 0.6, S.step(), 0.015, 300 + (i % 7) * 200)
    tWall = At('r1', ['벽을', '벽'], 0.55); fx(T1('r1') + 0.03, boom(52, 0.9, 0.35), 0.06, 960)
    for k in (['태어난', '환경'], ['자본의', '격차'], ['구조적', '불공정']): fx(At('r2', k, 0.5) + 0.1, S.land(), 0.03, 960)
    tTwo = At('r3', '두', 0.7); P(tTwo - 0.2, 640, 0.025, 960)
    tSit = At('r4', ['주저앉아', '주저'], 0.3); tPart = At('r4', ['부품으로', '부품'], 0.85); fx(tSit + 0.15, S.land(), 0.025, 620); ticks(tPart - 0.6, tPart + 0.6, 0.12, 0.01, 1300)
    # ---------- a1~a4: 찢기 · 해골 기사의 호칭 ----------
    tRip = At('a1', ['찢어버립니다', '찢어'], 0.85); tKnight = At('a2', '해골', 0.35); tPoor = At('a4', ['초라하고', '초라'], 0.4)
    fx(tRip - 0.25, S.whoosh(0.4, 300, 2500), 0.05, 800); fx(tRip - 0.02, GM._bp(np.random.default_rng(14).standard_normal(int(0.45 * SR)), 1500, 7000) * np.linspace(1, 0, int(0.45 * SR)), 0.03, 1180)
    P(tKnight, 560, 0.02, 1560); fx(T0('a3') - 0.15, tone(110, 2.4, 1.4) + tone(165, 2.4, 1.2) * 0.5, 0.05, 1280); fx(tPoor, S.blip(500), 0.01, 640)
    # ---------- a5~a8: 카뮈 · 시지프스 ----------
    tCamus = At('a5', ['카뮈는', '카뮈', '카뮤'], 0.25); tBook = At('a5', ['시지프스', '신화'], 0.4); tStr = At('a5', ['발버둥을', '발버둥'], 0.6); tPeak = At('a5', ['정점으로', '정점'], 0.82)
    fx(tCamus - 0.2, S.flip(), 0.03, 470); fx(tBook - 0.2, S.land(), 0.025, 900); fx(tStr, S.sparkle(5, 0.6), 0.015, 1460); fx(T1('a5') + 0.05, S.ding(), 0.03, 1460)
    tPush = At('a6', '밀어', 0.8); tPun = At('a6', ['형벌을', '형벌'], 0.4); tTop = At('a7', ['정상까지', '정상'], 0.2); tFall = At('a8', ['굴러떨어집니다', '굴러'], 0.3)
    fx(tPush - 0.6, GM._bp(np.random.default_rng(15).standard_normal(int((tTop + 0.3 - tPush + 0.6) * SR)), 120, 600) * 0.6, 0.02, 1000); fx(tPun + 0.05, S.stamp(), 0.02, 560)
    fx(T1('a7') + 0.05, tone(659, 0.8, 0.4), 0.02, 1600)
    fx(tFall - 0.15, rumbleL(1.3), 0.05, 900)
    for i in range(4): fx(tFall + 0.1 + i * 0.27, boom(70, 0.3, 0.1), 0.03, 1400 - i * 260)
    # ---------- a9~a11: 부조리 ----------
    tSil = At('a10', ['침묵하고', '침묵'], 0.6); tPun10 = At('a10', ['형벌만', '형벌'], 0.8); tHell = At('a11', '지옥', 0.8)
    fx(T1('a9') + 0.05, boom(44, 1.2, 0.5), 0.06); P(At('a10', ['의미와', '의미'], 0.15), 760, 0.02, 1000); P(At('a10', ['구원을', '구원'], 0.25), 820, 0.02, 1240)
    fx(tPun10, crack(21, 0.3), 0.03, 1100); fx(T1('a10') + 0.03, boom(40, 1.4, 0.5), 0.09, 1100); debuff(tHell - 0.1)
    # ---------- a12~a15: 반항 · 1초 정적 · 일어선다 ----------
    tFlee = At('a12', ['도피도', '도피'], 0.6); tHope = At('a12', ['희망도', '희망'], 0.72); tRev = At('a12', ['반항이라고', '반항'], 0.85)
    fx(tFlee + 0.05, S.stamp(), 0.02, 480); fx(tHope + 0.05, S.stamp(), 0.02, 960); fx(tRev, S.blip(900), 0.006, 1440); fx(T1('a12') + 0.03, tone(523, 1.4, 0.8) + tone(784, 1.4, 0.6) * 0.5, 0.025, 1440)
    tShoulder = At('a13', ['어깨를', '어깨'], 0.85)
    for i in range(6): fx(T0('a13') + 0.4 + i * 0.4, S.step(), 0.02, 1300 - i * 150)
    fx(tShoulder - 0.15, S.land(), 0.03, 400)
    M.bed_gain(T0('a14x'), T1('a14x') - 0.1, 0.0, 0.15)      # 1초 정적
    fx(T0('a14x') + 0.45, scrape(1.0, 400), 0.07, 760); fx(T1('a14x') - 0.05, boom(40, 1.4, 0.5), 0.1, 760); fx(T1('a14x'), clang(240, 1.8), 0.05, 760)
    tNot = At('a14', ['아닙니다', '아닙'], 0.9); P(T0('a14') - 0.2, 600, 0.03, 1360); fx(tNot + 0.05, S.stamp(), 0.02, 1360)
    tSlave = At('a15', ['노예가', '노예'], 0.72); tHuman = At('a15', ['인간임을', '인간'], 0.82)
    fx(tSlave + 0.2, S.strike(0.25), 0.02, 1180); fx(tHuman, shimmer(1.2, 2000), 0.02, 1460); fx(T1('a15') + 0.05, tone(147, 2.8, 1.6) + tone(220, 2.8, 1.4) * 0.6 + tone(294, 2.8, 1.2) * 0.4, 0.07)
    # ---------- f1~f4: 변곡점 · 검은 검사 · 어둠의 짐승 ----------
    tTurn = At('f1', ['변곡점', '병곡점', '곡점'], 0.85); tRage = At('f2', ['분노와', '분노'], 0.6); tHate = At('f2', ['증오만으로', '증오'], 0.75); tBeast = At('f4', ['짐승이', '어둠의'], 0.25); tEat = At('f4', ['먹혀버립니다', '먹혀'], 0.9)
    for i in range(10): fx(T0('f1') + 0.4 + i * 0.25, S.blip(400 + 60 * i), 0.006, 1320)
    fx(tTurn, S.ding(), 0.015, 1320)
    fx(tRage, buzz(90, 0.5), 0.012, 1320); fx(tHate, buzz(80, 0.5), 0.012, 1320)
    fx(tBeast - 0.6, GM._bp(np.random.default_rng(16).standard_normal(int(2.0 * SR)), 50, 220) * np.linspace(0, 1, int(2.0 * SR)), 0.07, 800); fx(T1('f4') + 0.03, boom(36, 1.6, 0.6), 0.12, 800); fx(T1('f4') + 0.05, GM.slap(), 0.04, 800)
    # ---------- f5~f8: 모닥불 ----------
    crackle(sCamp, sAmor + 0.2, 1000)
    tRevg = At('f5', ['복수심이', '복수심'], 0.6); tGrip = At('f6', ['쥐기', '주기'], 0.78); tFriends = At('f6', ['동료들을', '동료'], 0.55); tMark = At('f7', ['낙인을', '낙인'], 0.65); tWalk = At('f8', ['걸어가죠', '걸어'], 0.85)
    fx(tRevg + 0.35, S.stamp(), 0.02, 640)
    for i in range(3): P(tFriends - 0.3 + i * 0.12, 700 + i * 80, 0.015, 1460 + i * 100)
    fx(tGrip - 0.1, scrape(0.5, 600), 0.03, 820); fx(tMark - 0.2, GM._bp(np.random.default_rng(17).standard_normal(int(0.7 * SR)), 1200, 5000) * np.linspace(0, 1, int(0.7 * SR)) ** 2 * 0.4, 0.02, 640)
    for i in range(6): fx(tWalk - 0.4 + i * 0.4, S.step(), 0.02, 700 + i * 160)
    # ---------- f9~f10: 운명애 · 벽을 뚫는다 ----------
    tAmor = At('f9', ['운명애', '아모르'], 0.7); tPain = At('f10', ['고통마저', '고통'], 0.55); tBreak = At('f10', '뚫고', 0.85)
    fx(At('f9', ['니체는', '니체'], 0.25) - 0.2, S.flip(), 0.03, 560); fx(tAmor - 0.3, tone(523, 2.0, 1.2) + tone(659, 2.0, 1.0) * 0.6 + tone(784, 2.0, 0.9) * 0.4, 0.035, 1320)
    for i in range(12): fx(tPain - 0.3 + i * 0.03, S.land(), 0.006, 1060)
    fx(tBreak, glass(23, 0.8), 0.03, 1060); fx(T1('f10') + 0.03, boom(48, 1.0, 0.4), 0.07, 1060)
    # ---------- f11~f14: 강 · 물고기 · 파문 · 균열 ----------
    _n = int((sDawn - sFish) * SR); fx(sFish, GM._bp(np.random.default_rng(18).standard_normal(_n), 80, 450) * (0.8 + 0.2 * np.sin(np.arange(_n) / SR * 1.3)) * 0.5, 0.011, 960)      # 강물(말소리 띠 아래로만)
    tLeap = At('f12', ['뛰어오르는', '뛰어'], 0.55); tRip2 = At('f12', ['파문을', '파문'], 0.85); tCrack = At('f14', ['균열을', '균열'], 0.6)
    for t0 in (tLeap - 0.2, T0('f13') + 1.0, T0('f13') + 2.6): splash(t0, 700); splash(t0 + 1.3, 1220); fx(t0 + 0.65, shimmer(0.8, 2600), 0.012, 960)
    fx(tLeap, buzz(160, 0.18), 0.012, 1420); fx(tRip2, S.ding(), 0.012, 1420); fx(tCrack, crack(25, 0.5), 0.04, 1420); fx(T1('f14') + 0.05, tone(196, 2.4, 1.4) + tone(294, 2.4, 1.2) * 0.5, 0.05)
    # ---------- e1~e5: 새벽의 방 ----------
    ticks(sDawn + 0.2, T1('e5'), 1.0, 0.012, 1000)
    tBad = At('e2', ['불운', '불은'], 0.3); tRock = At('e2', '바위', 0.75)
    for tt in (tBad - 0.4, tRock - 0.5, tRock - 0.1): fx(tt, rumbleL(1.0), 0.03, 1500)
    fx(T0('e3') - 0.1, buzz(220, 0.3), 0.012, 1260); fx(At('e3', '아무도', 0.85) + 0.05, S.stamp(), 0.02, 1260)
    fx(At('e4', ['30년', '삼십', '30'], 0.2) - 0.3, S.land(), 0.025, 1260); fx(At('e4', ['거짓된', '거짓'], 0.8) + 0.35, S.stamp(), 0.02, 1260)
    for k, x in ((['세상은', '세상'], 1000), (['밤은', '밤'], 1290), (['상처는', '상처'], 1580)): P(At('e5', k, 0.5) - 0.1, 700, 0.015, x)
    # ---------- e6~e7: 거울 · 가방 · 문 · 손 ----------
    tMk = At('e6', ['낙인에서', '낙인'], 0.25); tBag = At('e6', ['쇳덩이를', '쇳덩', '쇄덩', '쇠덩'], 0.62); tOut = At('e6', '걸어', 0.88)
    fx(tMk - 0.1, shimmer(0.8, 1600), 0.015, 360); fx(tBag, S.rustle(0.4), 0.025, 900); fx(tOut - 0.1, GM.creak(0.6, 220), 0.03, 1720)
    for i in range(3): fx(tOut + 0.3 + i * 0.35, tone(2600 + 300 * i, 0.12, 0.05) * 0.5, 0.006, 1600)
    tHold = At('e7', ['버티는', '버티'], 0.35); tWin = At('e7', ['승리라는', '승리'], 0.6)
    for i in range(4): fx(T0('e7') - 0.6 + i * 0.35, S.step(), 0.02, 400 + i * 130)
    fx(tHold - 0.2, S.flip(), 0.025, 330); fx(tWin + 0.4, S.item(), 0.03, 1170)
    # ---------- e8~e10: 질문 · 끝 카드 ----------
    P(T0('e8') - 0.1, 600, 0.02); P(T0('e9') + 0.1, 660, 0.02); fx(T0('e10') + 0.1, tone(196, 3.6, 2.0) + tone(294, 3.6, 1.8) * 0.5 + tone(392, 3.6, 1.6) * 0.3, 0.06)

pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.55, margin=12.0, max_cut=8.0, stems=O + 'stems.npz')
print('mix', round(DUR, 1), 'peak', round(pk, 3)); print('말 여유(시작 초, 여유 dB, 더 낮춘 dB):', [m for m in M.margin_log if m[2] > 0.05])
