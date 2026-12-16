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
ALT = {'임펠다운': ['인펠다운'], '힘으로': ['김으로'], '거짓': ['거지'], '정석': ['정속'], '지옥': ['치욕'], '가치관': ['가치과'], '찍혀': ['지켜'], '모순': ['모습'], '소크라테스': ['소쿠라테스'], '깨부': ['부서'], '깨부숴': ['부서'], '이상국가': ['이상'], '세계정부': ['세계'], '정의': ['정이'], '정의란': ['정이란', '정일한'], '순응': ['수능'], '새장': ['세장', '세 장', '장을', '장'], '아카이누': ['아카인', '아카이노'], '기원전': ['기원'], '도플라밍고처럼': ['도플라민고처럼'], '도플라밍고': ['도플라민고'], '푸코': ['프코', '푸꼬'], '해부': ['해보'],
       '드레스로자': ['드레스로', '드레스'], '베게': ['100개', '백개', '베개', '100에'], '한 방': ['한방'], '9권': ['체카', '권을'], '씁쓸': ['습쓸', '습슬'], '힘 없는': ['힘'], '때려눕혔': ['때려'], '도게자': ['도계자', '도개자'], '박고': ['받고'], '옳은': ['오른'], '부릅뜨는': ['부릅']}      # opgf.js의 OP_ALT와 같은 표
def At(lid, keys, fb=0.5):      # 장면 코드의 hgA(dzAt)와 같은 규칙(후보 낱말 가운데 처음 찾은 것)
    l = L[lid]; ks = [keys] if isinstance(keys, str) else list(keys); ks = ks + [x for k in ks for x in ALT.get(k, [])]
    for key in ks:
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
# 게임 알림(Zephyr, v2): 줄 사이 빈 박자에 얹는다(자막 없음, 화면의 STAGE 카드 · RULE UPDATE 꼬리표가 글자를 대신한다)
from lines_op import HUD
_tk = json.load(open('takes.json'))
for _h, (_txt, _lid, _off) in HUD.items():
    if _h not in _tk or _lid not in L: continue
    w, sr = sf.read(_tk[_h]['take'], dtype='float32'); w = w.mean(1) if w.ndim > 1 else w
    a_ = np.abs(w); i_ = np.where(a_ > a_.max() * 0.02)[0]; w = w[max(0, i_[0] - 600): i_[-1] + 2400]; w = resample_poly(w, 441, 240) if sr == 24000 else w
    M.voice(norm(w.astype(np.float64)) * 0.8, T0(_lid) + _off, x=1180, width=0.3)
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
sWar = S0('opwar'); tTitle = (T0('h0') + 0.15) if 'h0' in L else At('h1', ['정상', '결전'], 0.1); tMag = At('h2', '마그마', 0.25); tWB = At('h2', '흰', 0.55); tRoar = At('h2', ['포효', '포요'], 0.75); tHell = At('h2', '지옥', 0.86)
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
FULL = 'c1' in L
M.bed(B + 'think.wav', sFan - 0.1, (T0('c1') - 0.2) if FULL else DUR, g=0.4, fin=1.2, fout=1.2 if FULL else 2.0, off=0.0)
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

# ================= 2~6장 =================
if FULL:
    def ch(k):      # 장 카드: 종이 넘김 + 큰북 + 핑(규칙 판의 소리)
        t = T0(k) - 0.15; fx(t + 0.02, S.flip(), 0.03); fx(t + 0.05, drum(60, 1.6), 0.09); fx(t + 0.3, ping(2400, 1.0), 0.03); fx(t + 0.6, S.sparkle(6, 0.5), 0.015)
    def upd(t):      # 규칙 판이 바뀌는 순간(장면의 opRuleList와 같은 시각)
        fx(t - 0.04, ping(2600, 1.0), 0.03, 360); fx(t + 0.02, S.stamp(), 0.015, 360)
    def bedpart(name, a, b, g=0.36, off=0.0, fin=1.2, fout=1.2): M.bed(B + name + '.wav', a, b, g=g, fin=fin, fout=fout, off=off)
    sGreek, sLaw, sWorld, sAka = S0('opgreek'), S0('oplaw'), S0('opworld'), S0('opakainu')
    sFou, sDress, sToys, sVoid = S0('opfoucault'), S0('opdress'), S0('optoys'), S0('opvoid')
    sKids, sFall, sSocra, sAsk, sPri, sLuf, sFuji = S0('opkids'), S0('opfall'), S0('opsocra'), S0('opask'), S0('opprison'), S0('opluffy'), S0('opfuji')
    sReal, sEnd, sAsk2 = S0('opreal'), S0('opend'), S0('opask2')
    tE18, tEX, tFX = T0('e18'), T0('e24x'), T0('f8x')
    # ---------- 배경음 ----------
    bedpart('greek', T0('c1') - 0.3, sAka + 0.4, 0.34)
    bedpart('war', sAka - 0.2, T0('c2') - 0.2, 0.26, off=8.0)
    bedpart('cold', T0('c2') - 0.1, sDress + 0.4, 0.34)
    bedpart('pup', sDress - 0.2, T0('c3') - 0.2, 0.34, off=4.0)
    bedpart('war', T0('c3') - 0.1, sFall + 0.4, 0.22, off=24.0)
    bedpart('cold', sFall - 0.2, sSocra + 0.4, 0.32, off=20.0)
    bedpart('greek', sSocra - 0.2, T0('c4') - 0.2, 0.3, off=16.0)
    bedpart('think', T0('c4') - 0.1, sPri + 0.4, 0.34, off=8.0)
    bedpart('dungeon', sPri - 0.2, sLuf + 0.4, 0.36)
    bedpart('think', sLuf - 0.2, tE18 + 0.2, 0.32, off=24.0)
    bedpart('hope', tE18 - 0.4, sFuji + 0.4, 0.34)
    bedpart('cold', sFuji - 0.2, tEX + 0.05, 0.3, off=32.0, fout=0.05)
    bedpart('hope', tEX + 0.5, T0('c5') - 0.2, 0.4, off=24.0, fin=0.8)      # 정적 1초 뒤 현이 차오른다
    M.bed_gain(tEX - 0.02, tEX + 0.5, 0.0, 0.02)
    bedpart('cold', T0('c5') - 0.1, sEnd + 0.4, 0.32, off=40.0)
    bedpart('hope', sEnd - 0.2, tFX + 0.05, 0.38, fout=0.05)
    M.bed_gain(tFX - 0.02, tFX + 0.6, 0.0, 0.02)      # 실이 끊어지는 정적
    bedpart('think', tFX + 0.6, DUR, 0.34, off=0.0, fin=0.6, fout=2.0)
    for k in ('c1', 'c2', 'c3', 'c4', 'c5'): ch(k)
    # ---------- 2장: 아테네 · 법전 · 세계 · 정의의 깃발 ----------
    tNot1 = At('a1', '아닙니다', 0.82); fx(tNot1, S.stamp(), 0.03)
    tBC = At('a2', '기원전', 0.04); fx(tBC - 0.1, S.whoosh(0.8, 300, 4000), 0.03); fx(At('a2', '국가', 0.3), S.flip(), 0.025, 1080); fx(At('a2', '펼치면', 0.4), S.sparkle(6, 0.5), 0.02, 1080)
    fx(At('a2', '끼어드는', 0.8), rumble(0.9, 60, 240), 0.05, 1600)
    fx(T0('a3') - 0.1, drum(70, 1.0), 0.07); fx(T0('a3'), S.stamp(), 0.025, 1180)
    tBeast = At('a4', '야수', 0.6); fx(tBeast - 0.1, S.whoosh(0.5, 300, 3000), 0.03, 1600); tFlipT = At('a4', '엎어', 0.9); fx(tFlipT, boom(70, 0.8), 0.06, 1100); fx(tFlipT + 0.05, clang(400, 0.6), 0.02, 1100)
    upd(At('a5', ['강자의', '강자'], 0.62))
    tCold2 = At('a6', '차갑', 0.7); fx(tCold2 - 0.2, frost(1.2), 0.05)
    fx(At('a7', '권력', 0.75), S.pop(800), 0.02, 960); fx(At('a8', '정의로운', 0.8), S.ding(), 0.02, 1320)
    fx(At('a9', '반역자', 0.45), S.stamp(), 0.03, 1330); fx(At('a9', '악', 0.62), S.stamp(), 0.025, 1600); fx(At('a9', '숙청', 0.82), S.whoosh(0.4, 200, 1200), 0.03, 1330); fx(At('a9', '숙청', 0.82) + 0.3, thud(60, 0.5), 0.05, 1330)
    fx(At('a10', '구조', 0.7), S.stamp(), 0.025, 1400)
    t20 = At('a11', ['20', '스무', '이십'], 0.14)
    for i in range(0, 20, 2): fx(t20 - 0.1 + i * 0.055, S.pop(900 + 20 * i), 0.008, 420 + (i % 10) * 120)
    fx(At('a11', '신의', 0.62), bell(330, 2.0, 0.9), 0.02, 400)
    tBad = At('a11', '악당', 0.92)
    for i in range(5): fx(tBad - 0.6 + i * 0.12, S.rustle(0.2), 0.02, 300 + i * 340)
    fx(T0('a12') - 0.1, S.whoosh(0.8, 300, 3000), 0.03)
    tMag2 = At('a13', '마그마', 0.82); fx(tMag2, rumble(1.4, 40, 200), 0.09, 1300); fx(tMag2 + 0.1, boom(44, 1.0), 0.05, 1300)
    fx(At('a14', '모순', 0.55), S.whoosh(0.3, 2000, 8000), 0.02, 520)
    tPrint = At('a15', '찍혀', 0.62)
    for k in range(4): fx(tPrint - 0.4 + k * 0.9 + 0.18, thud(90, 0.3), 0.03, 820)
    # ---------- 3장: 진실 공장 · 꼭두각시 왕국 ----------
    fx(At('b1', '무서운', 0.4), S.whoosh(0.6, 200, 900), 0.03, 960)
    fx(At('b2', '조작', 0.78), S.stamp(), 0.03, 1180); fx(At('b3', '해부', 0.85), S.whoosh(0.3, 1500, 6000), 0.025, 1180)
    upd(At('b4', '생산', 0.86))
    for tt in (At('b5', '상식', 0.12), At('b5', '교과서', 0.25), At('b5', '영웅', 0.42), At('b5', '역적', 0.5)): fx(tt, S.pop(760), 0.015, 1100)
    fx(At('b6', '소름', 0.65), zap(0.5), 0.015, 1500)
    fx(At('b7', '빼앗은', 0.55), S.whoosh(0.4, 800, 4000), 0.02, 800); fx(At('b8', '아닙니다', 0.8) - 0.1, S.stamp(), 0.025, 1440)
    fx(At('b9', '베게', 0.4), S.whoosh(0.35, 1500, 7000), 0.02, 1100); fx(At('b9', '짜고', 0.62), ping(2200, 0.9), 0.02, 760); fx(At('b9', '제압', 0.9), S.stamp(), 0.025, 1300)
    fx(At('b10', '폭군', 0.35), S.flip(), 0.02, 560); fx(At('b10', ['구국', '영웅'], 0.75), S.flip(), 0.02, 1360); fx(T1('b10') + 0.05, S.sparkle(6, 0.6), 0.015, 1360)
    fx(T0('b11') + 0.05, S.whoosh(0.5, 300, 1500), 0.025); fx(At('b11', '아닙니다', 0.6), rip(0.5), 0.04)
    fx(At('b12', '장난감', 0.7) - 0.1, S.sparkle(8, 0.7), 0.03, 960)
    fx(At('b13', '삭제', 0.85), S.whoosh(0.5, 3000, 9000), 0.015, 560)
    fx(At('b15', '공백', 0.3) - 0.4, S.rustle(0.6), 0.03, 1100); fx(At('b15', '오하라', 0.8) - 0.2, S.rustle(0.6), 0.03, 1220); fx(At('b15', '축소판', 0.93), S.stamp(), 0.025, 1360)
    for k, kw in enumerate(['법이자', '언론', '역사']): fx(At('b16', kw, 0.6 + 0.12 * k), S.pop(700 + 100 * k), 0.02, (420, 1500, 960)[k])
    # ---------- 4장: 천국과 지옥 · 논파 실패 ----------
    fx(T0('d1') - 0.1, S.whoosh(0.8, 300, 3000), 0.03)
    fx(At('d3', ['결정적'], 0.4), buzz(), 0.015, 1450); fx(At('d3', '지옥', 0.76) - 0.2, S.whoosh(0.6, 300, 2000), 0.025, 1300)
    tDown = At('d4', '지상', 0.42); fx(tDown, S.whoosh(0.9, 200, 2400), 0.04, 760); fx(At('d4', ['성난', '군중'], 0.55), rumble(1.6, 50, 220), 0.06)
    fx(At('d4', '지옥', 0.9), S.stamp(), 0.025)
    tMiss = At('d6', ['못했습니다', '논파'], 0.88); fx(At('d6', '한 방', 0.7) - 0.05, S.whoosh(0.3, 800, 5000), 0.02, 800); fx(tMiss, buzz(140, 0.2), 0.02, 1240)
    t9 = At('d7', ['9권', '구권', '아홉'], 0.35)
    for i in range(9): fx(T0('d7') + i * max(0.08, (t9 - T0('d7') + 0.6) / 9), S.pop(600 + 30 * i), 0.01, 640)
    fx(At('d8', ['99', '구십구'], 0.8) + 0.2, S.stamp(), 0.02, 1340)
    # ---------- 5장: 반론 · 감옥 · 새장 · 생중계 ----------
    fx(T0('e1') - 0.1, S.blip(900), 0.03); fx(At('e1', '날카로운', 0.4), buzz(220, 0.25), 0.02)
    fx(At('e2', '때려눕혔', 0.85), boom(70, 0.6), 0.03, 1100)
    upd_e3 = At('e3', '승자가', 0.35); fx(upd_e3, S.whoosh(0.4, 600, 3000), 0.015, 700)
    fx(At('e4', '갈립니다', 0.9) - 0.3, S.whoosh(0.6, 400, 2400), 0.02)
    tLv = At('e6', '레벨', 0.2)
    for i in range(5): fx(T0('e6') + i * max(0.1, (tLv - T0('e6') + 0.2) / 5), S.tick(1200), 0.015, 960)
    fx(At('e6', '쇠사슬', 0.35), clang(900, 0.5), 0.015, 1200)
    fx(At('e7', '신문', 0.4), S.rustle(0.4), 0.025, 960)
    fx(At('e8', '순응', 0.8), S.stamp(), 0.025, 1460)
    fx(At('e10', '아닙니다', 0.9) + 0.1, S.pop(900), 0.015, 1060)
    tPhys = At('e13', '물리적인', 0.75); fx(At('e13', ['힘 없는', '정의는'], 0.1), S.pop(600), 0.015, 500); fx(tPhys, clang(300, 0.8), 0.04, 1080); fx(tPhys + 0.02, boom(60, 0.6), 0.04, 1080)
    fx(At('e14', '정면', 0.7) + 0.1, S.stamp(), 0.025, 1170)
    fx(At('e17', '정신', 0.85), S.stamp(), 0.025, 420)
    for kw, fb in (('왕좌도', 0.4), ('타이틀도', 0.55), ('권력도', 0.72)): fx(At('e18', kw, fb), S.blip(700), 0.02, 1400)
    tHam = At('e19', '망치', 0.78); fx(tHam - 0.5, S.whoosh(0.45, 300, 2000), 0.03, 1200); fx(tHam, clang(260, 1.2), 0.06, 1060); fx(tHam + 0.02, boom(56, 1.0), 0.06, 1060); fx(tHam + 0.3, S.sparkle(8, 0.8), 0.02)
    upd(tHam + 0.0)
    fx(At('e20', '카운터', 0.55), boom(80, 0.5), 0.04, 1480)
    fx(At('e21', '도게자', 0.6), thud(70, 0.5), 0.05, 1100)
    fx(At('e22', '지우고', 0.52), S.rustle(0.6), 0.03, 760); fx(At('e22', '조작', 0.92), S.stamp(), 0.025, 700)
    tBow = At('e24', '박고', 0.7); fx(tBow, thud(66, 0.5), 0.05, 1160); fx(At('e24', '폭로', 0.92) + 0.2, S.stamp(), 0.025, 1080)
    tS = tEX + 0.15; fx(tS, S.tick(2400), 0.03); fx(tS + 0.02, S.whoosh(0.2, 4000, 9000), 0.015)      # 셔터 찰칵(정적 안에서 하나)
    upd(At('e25', ['깨부숴', '깨부'], 0.7))
    fx(At('e25', ['깨부숴', '깨부'], 0.7) + 0.05, rip(0.4), 0.03)
    # ---------- 6장: 현실 · 끝 장면 · 질문 ----------
    fx(At('f1', '덮고', 0.25), thud(160, 0.2), 0.03, 1340)
    fx(At('f2', '정석', 0.35), S.stamp(), 0.025, 750); fx(At('f2', '팩트', 0.88), S.stamp(), 0.03, 1440)
    fx(At('f3', '변명', 0.65), S.stamp(), 0.025, 410); fx(At('f3', '지워져', 0.85) - 0.3, S.rustle(0.6), 0.025, 410)
    fx(At('f5', '명확', 0.8) + 0.05, S.sparkle(6, 0.6), 0.02)
    tLive2 = At('f6', '생중계', 0.78); fx(At('f6', '거짓', 0.65), S.rustle(0.3), 0.02, 1000); fx(tLive2 + 0.1, S.ding(), 0.02, 400)
    fx(At('f8', '장난감', 0.8), S.tick(900), 0.02, 1600)
    fx(tFX + 0.38, ping(3200, 0.5), 0.06, 1000); fx(tFX + 0.42, clack(220), 0.05, 1000)      # 실이 끊어진다
    fx(tFX + 1.2, thud(80, 0.4), 0.05, 700); fx(tFX + 1.22, thud(70, 0.4), 0.05, 1300)      # 막대가 바닥에
    fx(tFX + 0.7, ping(2600, 1.2), 0.04, 360); fx(tFX + 0.72, S.stamp(), 0.02, 360)      # 규칙 판 '정의 = ?'
    for k, kw in enumerate(['루피', '도플라밍고', '후지토라']): fx(At('f10', kw, (0.25, 0.55, 0.9)[k]), S.pop(700 + 80 * k), 0.02, (480, 960, 1440)[k])
    fx(T0('f13') + 0.05, drum(56, 1.8), 0.07); fx(T0('f13') + 0.1, ping(2200, 1.4), 0.03)

pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.55, margin=12.0, max_cut=8.0, stems=O + 'stems.npz')
print('mix', round(DUR, 1), 'peak', round(pk, 3)); print('말 여유(시작 초, 여유 dB, 더 낮춘 dB):', [m for m in M.margin_log if m[2] > 0.05])
