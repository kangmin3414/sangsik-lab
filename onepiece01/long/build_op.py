"""원피스 편 1막: 목소리 + 효과음(모두 직접 합성) + 배경음(임시 합성: bgm_synth_op.py의 war · pup · think) → /home/claude/work/op/mix.wav
소리 설계: 정상결전은 큰북 + 현악(war), 수배지와 연설은 음흉한 왈츠(pup), 연설이 끝나면 0.8초 완전 정적 → 실 튕기는 소리 + 큰북 한 번(붓글씨), 팬의 방부터는 가벼운 피아노(think).
한 편을 꿰는 소리 = 실 튕기는 소리(핑). 규칙판이 바뀌는 순간과 '찔러버렸기'에서 울린다.
낱말 위의 소리는 짧고 작게, 가락은 말이 끝난 뒤에. 시각은 장면 코드(opgf.js)와 같은 규칙. 끝나면 mask_op.py · qa_op.py."""
import json, os, sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE); sys.path.insert(0, '../../zw')
import gf_sfx as S, gfx_mix as GM
SR = 44100; O = '/home/claude/work/op/'; B = O + 'bgm/'
TL = json.load(open('timeline_op.json')); L = {l['id']: l for l in TL['lines']}; DUR = TL['duration']
T0 = lambda k: L[k]['t0']; T1 = lambda k: L[k]['t1']
def At(lid, keys, fb=0.5):      # 장면 코드의 hgA(dzAt)와 같은 규칙(후보 낱말 가운데 처음 찾은 것)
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
    if l['v'] == 'D': M.voice(w, l['t0'], x=820, wet=0.12)      # 연설: 왼쪽 성벽 위, 조금 울리게
    else: M.voice(w, l['t0'])
fx = lambda t, w, g=1.0, x=960, room=None: M.sfx(w, t, g, x, room)
_t = lambda d: np.arange(int(d * SR)) / SR
rng = np.random.default_rng
def tone(f, d, dec=0.6, a=0.02):
    t = _t(d); return np.sin(2 * np.pi * f * t) * np.minimum(1, t / a) * np.exp(-t / dec)
def bell(f, d=2.6, dec=1.1):      # 낮은 종: 어긋난 배음
    t = _t(d); return sum(np.sin(2 * np.pi * f * r * t) * np.exp(-t / (dec / r ** 0.6)) * a for r, a in ((1, 1), (2.0, 0.5), (2.74, 0.35), (4.1, 0.15))) * np.minimum(1, t / 0.004) * 0.5
def thud(f=70, d=0.5):            # 돌이 놓이는 소리(툭)
    t = _t(d); return np.sin(2 * np.pi * f * t * (1 - 0.3 * t / d)) * np.exp(-t / 0.12) + GM._bp(rng(4).standard_normal(len(t)), 80, 700) * np.exp(-t / 0.03) * 0.6
def clock(f=1900):                # 초침(째깍): 짧은 나무 틱
    t = _t(0.035); return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.5 * t)) * np.exp(-t / 0.006) * 0.6
def shimmer(d=0.9, f0=2400):      # 별빛(유성)
    t = _t(d); w = sum(np.sin(2 * np.pi * (f0 * k + 5 * np.sin(2 * np.pi * (3 + k) * t)) * t) / k for k in (1, 1.5, 2.25))
    return w * np.sin(np.pi * np.minimum(1, t / d)) ** 2 * 0.2
def buzz(f=110, d=0.16):          # 삐빅(아님)
    t = _t(d); return np.where((f * t) % 1 < 0.5, 1.0, -1.0) * np.minimum(1, t / 0.004) * np.minimum(1, (d - t) / 0.02) * 0.5
def frost(d=1.0):                 # 서늘한 결정음
    t = _t(d); n = GM._bp(rng(12).standard_normal(len(t)), 4000, 11000) * (rng(13).random(len(t)) > 0.86) * np.minimum(1, t / 0.3)
    return n * 0.5 + shimmer(d, 2800) * 0.5
P = lambda t, f=700, g=0.035, x=960: fx(t, S.pop(f), g, x)

def ping(f=2600, d=0.9):          # 실 튕기는 소리(핑—): 높은 음이 살짝 내려가며 길게 운다
    t = _t(d); ph = 2 * np.pi * np.cumsum(f * (1 - 0.04 * np.minimum(1, t / 0.3))) / SR
    return (np.sin(ph) + 0.35 * np.sin(2.01 * ph) + 0.12 * np.sin(3.02 * ph)) * np.exp(-t / 0.28) * np.minimum(1, t / 0.002) * 0.6
def drum(f0=58, d=1.6):           # 큰북(둥)
    t = _t(d); f = f0 * (0.7 + 0.3 * np.exp(-t / 0.12)); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t / 0.45) + GM._bp(rng(31).standard_normal(len(t)), 60, 900) * np.exp(-t / 0.05) * 0.5
def rip(d=0.5):                   # 종이 찢기
    t = _t(d); n = rng(32).standard_normal(len(t)) * (rng(33).random(len(t)) > 0.55); return GM._bp(n, 1500, 8000) * np.minimum(1, t / 0.02) * np.exp(-t / 0.22) * 0.9
def clang(f=520, d=1.0):          # 쇠 부딪힘(창 · 방패)
    t = _t(d); return sum(np.sin(2 * np.pi * f * r * t) * np.exp(-t / (0.35 / r)) * a for r, a in ((1, 1), (2.76, 0.5), (5.4, 0.3))) * np.minimum(1, t / 0.002) * 0.5
def rumble(d=1.4, lo=40, hi=180):  # 낮은 우르릉(말소리 띠 아래)
    t = _t(d); return GM._bp(rng(34).standard_normal(len(t)), lo, hi) * np.sin(np.pi * np.minimum(1, t / d)) ** 2
def boom(f=48, d=1.0):            # 착탄(쿵)
    t = _t(d); return np.sin(2 * np.pi * f * t * (1 - 0.35 * t / d)) * np.exp(-t / 0.3) + GM._bp(rng(35).standard_normal(len(t)), 80, 1200) * np.exp(-t / 0.08) * 0.6
def clack(f=180):                 # 레버(철컥)
    t = _t(0.18); return (np.sin(2 * np.pi * f * t) + GM._bp(rng(36).standard_normal(len(t)), 1500, 6000) * 0.6) * np.exp(-t / 0.03)
def zap(d=0.5):                   # 전율(찌릿)
    t = _t(d); return np.where((300 + 900 * t) * t % 1 < 0.5, 1.0, -1.0) * (rng(37).random(len(t)) > 0.3) * np.exp(-t / 0.15) * 0.25

# ---------- 장면 코드와 같은 시각 ----------
sWar = S0('opwar'); tTitle = At('h1', ['정상', '결전'], 0.1); tMag = At('h2', '마그마', 0.25); tWB = At('h2', '흰', 0.55); tRoar = At('h2', ['포효', '포요'], 0.75); tHell = At('h2', '지옥', 0.86)
tMid = At('h3', '한복판', 0.2); tFun = At('h3', '즐거워', 0.5); tMad = At('h3', '미친', 0.75)
sWant = S0('opwanted'); tCoat = At('h4', ['코트', '깃털', '기털'], 0.45); tGlass = At('h4', '선글라스', 0.85)
tHut = At('h5', ['훗훗', '훈훈', '후후'], 0.25); tGiant = At('h5', '거인', 0.5); tCut = At('h5', '잘라', 0.62) + 0.15; tName = At('h5', ['돈키', '동키'], 0.8)
sSp = S0('opspeech'); t30 = At('h6', ['30', '삼십'], 0.7); tBoom = At('h6', '터뜨', 0.9)
tFlip = At('q1', ['뒤집혀', '뒤집'], 0.7); tPeace = At('q2', '평화', 0.05); tWar = At('q2', '전쟁', 0.45); tVal = At('q2', ['가치관', '가치'], 0.75)
tTop = At('q3', '정점', 0.05); tRev = At('q3', '뒤집는', 0.4); tNeu = At('q3', '중립', 0.85); tWin = At('q4', ['승리한', '승리'], 0.25); tSure = At('q4', '당연', 0.55); tOnly = At('q4', ['승자만', '승자'], 0.78)
tX = T0('q4x'); tHit = tX + 0.8
sFan = S0('opfan'); tThr = At('h7', '전율', 0.6); tYear = At('h8', ['15', '십오'], 0.15); tTalk = At('h8', '회자', 0.4); tChar = At('h8', '카리스마', 0.75); tNot = At('h8', ['아닙니다', '아닙'], 0.92)
tCold = At('h9', '냉정', 0.05); tEnd = At('h9', '끝까지', 0.3); tNone = At('h9', ['한', '명도'], 0.8)
sThink = S0('opthink'); tVil = At('h10', '악당', 0.18); tYrs = At('h10', ['2', '이천'], 0.28); tPla = At('h10', '플라톤', 0.4); tFou = At('h10', '푸코', 0.55); tFace = At('h10', '민낯', 0.72); t30b = At('h10', ['30', '삼십'], 0.82); tStab = At('h10', '찔러', 0.9)
sTitle = S0('optitle')

# ---------- 배경음 ----------
M.bed(B + 'war.wav', 0.2, sWant + 0.4, g=0.42, fin=0.8, fout=0.8, off=0.0)
M.bed(B + 'pup.wav', sWant - 0.2, tX + 0.02, g=0.44, fin=1.0, fout=0.05, off=0.0)      # 연설 끝에서 뚝 끊긴다 → 0.8초 완전 정적
M.bed(B + 'war.wav', tHit, sFan + 0.3, g=0.32, fin=0.02, fout=0.9, off=16.0)          # 붓글씨: 큰 전투음이 한 번 터졌다가 가라앉음
M.bed(B + 'think.wav', sFan - 0.1, DUR, g=0.4, fin=1.2, fout=2.0, off=0.0)
M.bed_gain(tX - 0.02, tHit - 0.02, 0.0, 0.02)

# ---------- h1~h3: 전장 ----------
fx(tTitle - 0.05, drum(62, 1.6), 0.1); fx(tTitle, clang(660, 1.2), 0.03)
for i, tt in enumerate(np.arange(sWar + 0.5, tMid, 0.9)): fx(tt + (i % 3) * 0.17, clang(900 + 140 * (i % 4), 0.4), 0.006, 500 + (i * 237) % 900)      # 먼 칼 부딪힘(작게)
fx(sWar, rumble(tMid - sWar, 40, 160), 0.05)
for k in range(4): fx(tMag - 0.5 + k * 0.9, S.whoosh(0.5, 300, 1800), 0.025, 1500 - k * 200); fx(tMag + 0.1 + k * 0.9, boom(46, 0.9), 0.05, 1000 - k * 120)
fx(tRoar - 0.1, rumble(1.6, 35, 140), 0.12, 1640)      # 포효: 말소리 띠 아래 낮은 울림만
fx(tHell + 0.05, boom(40, 1.2), 0.06)
fx(tMid - 0.3, S.whoosh(0.6, 200, 2400), 0.03); P(tMid + 0.1, 760, 0.02, 960)
fx(tFun + 0.1, S.pop(1100), 0.015, 1070); fx(tMad, S.pop(880), 0.02, 850)
# ---------- h4~h5: 수배지 ----------
fx(sWant + 0.05, S.rustle(0.4), 0.03); P(tCoat, 820, 0.022, 1560); P(tGlass, 920, 0.022, 1560)
for i in range(5): P(tHut + i * 0.12, 600 + 90 * i, 0.02, (640, 1290, 700, 1250, 960)[i])
for k in range(2): fx(tGiant - 0.4 + k * 0.45, drum(42, 0.8), 0.05, 330)
fx(tCut - 0.05, ping(3200, 0.7), 0.03, 330); fx(tCut, S.whoosh(0.25, 2000, 9000), 0.02, 330)
fx(tCut + 0.35, boom(38, 1.4), 0.09, 330); fx(tCut + 0.4, rumble(1.0, 60, 260), 0.05, 330)
fx(tName - 0.15, rip(0.55), 0.05); fx(tName + 0.1, S.sparkle(6, 0.5), 0.02); fx(tName + 0.25, drum(70, 1.2), 0.06)
# ---------- h6 · q1~q4: 연설 ----------
fx(sSp, S.whoosh(0.5, 300, 3000), 0.03); fx(t30 - 0.05, S.blip(1400), 0.012, 1760); fx(T1('h6') + 0.05, drum(60, 1.4), 0.07)
q0, q1 = T0('q1'), T1('q4')
for i, tt in enumerate(np.arange(q0, q1, (q1 - q0) / 30)): fx(tt, S.tick(1800 if i % 2 else 1500), 0.006, 1760)      # 30초가 줄어드는 초침
for tt in (tFlip, tFlip + 0.6): fx(tt - 0.05, S.flip(), 0.03, 1370)
P(tPeace, 700, 0.02, 560); P(tWar, 760, 0.02, 1360); fx(T1('q2') + 0.02, S.ding(), 0.02)
P(tTop - 0.1, 820, 0.02, 1380); fx(tRev + 0.05, clack(170), 0.04, 1380); fx(tRev + 0.1, ping(2400, 0.6), 0.015, 1100)
fx(tNeu - 0.1, S.whoosh(0.6, 400, 3000), 0.025); fx(tNeu + 0.15, S.stamp(), 0.025, 1500)
P(tWin - 0.1, 700, 0.02, 1250); fx(tOnly - 0.15, S.flip(), 0.025, 1250)
# ---------- q4x: 0.8초 완전 정적 → 핑 + 둥 ----------
fx(tHit - 0.06, ping(2600, 1.1), 0.08); fx(tHit, drum(52, 2.2), 0.16); fx(tHit + 0.02, boom(36, 1.6), 0.08); fx(tHit + 0.3, S.stamp(), 0.03, 1520)
# ---------- h7~h9: 팬의 방 ----------
fx(sFan + 0.1, S.flip(), 0.02, 840); fx(tThr - 0.05, zap(0.5), 0.02, 840); fx(T1('h7') + 0.05, S.ding(), 0.02, 1100)
for i in range(8): fx(tYear + i * 0.12, S.tick(1600), 0.01, 1460)
for i in range(3): P(tTalk + i * 0.25, 700 + 60 * i, 0.018, (1080, 1150, 1080)[i])
fx(tChar, S.whoosh(0.4, 600, 3000), 0.02, 960); fx(tNot + 0.05, S.stamp(), 0.025, 1290)
for th in (tCold + 0.5, tEnd + 0.3, tEnd + 1.1): fx(th, S.whoosh(0.35, 800, 5000), 0.02, 1000); fx(th + 0.4, clang(760, 0.6), 0.02, 1250)
fx(tNone + 0.05, drum(64, 0.9), 0.05, 1420)
# ---------- h10: 2,400년 · 찌른다 ----------
fx(tVil, S.pop(900), 0.018, 1190); fx(tYrs - 0.1, S.strike(0.5), 0.02); fx(tPla - 0.1, S.flip(), 0.02, 300); fx(tFou - 0.1, S.flip(), 0.02, 1620); P(tFace - 0.2, 760, 0.02)
fx(t30b, S.blip(1300), 0.012, 730); fx(tStab - 0.1, ping(3000, 0.8), 0.05); fx(tStab + 0.15, boom(60, 0.6), 0.05); fx(tStab + 0.25, S.stamp(), 0.03)
# ---------- h11: 제목 ----------
fx(sTitle + 0.1, drum(56, 1.8), 0.1); fx(sTitle + 0.12, ping(2200, 1.2), 0.03); fx(sTitle + 0.9, S.sparkle(6, 0.6), 0.02)

pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.55, margin=12.0, max_cut=8.0, stems=O + 'stems.npz')
print('mix', round(DUR, 1), 'peak', round(pk, 3)); print('말 여유(시작 초, 여유 dB, 더 낮춘 dB):', [m for m in M.margin_log if m[2] > 0.05])
