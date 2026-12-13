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
M.bed(B + 'rain.wav', 0.0, sTit + 1.5, g=0.34, fin=1.5, fout=1.2, off=0.0)
M.bed(B + 'noir.wav', 0.3, sTit + 0.1, g=0.5, fin=2.0, fout=0.1, off=0.0)
M.bed_gain(T0('h11') - 0.2, T0('h13'), 0.6, 1.0)      # 비가 잦아드는 질문
M.bed(B + 'noir.wav', sTit + 0.05, DUR, g=0.36, fin=0.05, fout=1.6, off=60.0)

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

pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.55, margin=12.0, max_cut=8.0, stems=O + 'stems.npz')
print('mix', round(DUR, 1), 'peak', round(pk, 3)); print('말 여유(시작 초, 여유 dB, 더 낮춘 dB):', [m for m in M.margin_log if m[2] > 0.05])
