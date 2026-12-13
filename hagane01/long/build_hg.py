"""강철의 연금술사 편 1막: 목소리 + 효과음(모두 직접 합성) + 배경음(Lyria, bgm_hg.py) → /home/claude/work/hg/mix.wav
소리 설계: 법칙의 세계(h1~h8)는 장엄한 현악 + 행진 스네어('law'), 법칙의 목소리(L)는 넓은 울림. 현실의 사무실은 같은 곡을 작게.
'그런데'(h9)에서 곡이 끊기고 낮은 'tense', 진리의 문(h10)은 하얀 공간의 'white'. 주먹이 저울을 치면 0.8초 완전히 조용 → 금 가는 소리 → RULE BROKEN 삐빅.
제목 카드는 북 + 쇳소리(챙). 낱말 위의 소리는 짧고 작게, 큰 소리는 말 사이에. 시각은 장면 코드(hggf.js)와 같은 규칙으로 구한다.
끝나면 mask_hg.py · qa_hg.py · zw/qa/ear.py mix."""
import json, os, sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE); sys.path.insert(0, '../../zw')
import gf_sfx as S, gfx_mix as GM
SR = 44100; O = '/home/claude/work/hg/'; B = O + 'bgm/'
TL = json.load(open('timeline_hg.json')); L = {l['id']: l for l in TL['lines']}; DUR = TL['duration']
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
    if l['v'] == 'L': M.voice(w, l['t0'], x=1120, room='hall', wet=0.24)      # 법칙의 목소리: 넓게 울림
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

# ---------- 장면 코드와 같은 시각 ----------
sQ = S0('hgquote'); tTitle = At('h1', ['강철', '연금'], 0.08); tQ = At('h1', ['명대사', '명대'], 0.78)
tSac = At('h2', '희생', 0.3); tNo = At('h2', ['없다', '없'], 0.86); tGet = At('h3', ['얻기', '얻'], 0.15); tPrice = At('h3', '대가', 0.7)
tPick = min(tGet, T0('h3') + 0.1); tLift = tPick + 0.42; tRel = max(tLift + 1.25, tPrice + 0.15); tReach = tRel - 0.4; tGlow = tRel + 0.25; tRes = tGlow + 0.45; tBack = tRes + 0.15
tSlam = T1('h4') + 0.1; tFly = tSlam + 0.85
tEp = At('h5', ['화부터', '일화', '화'], 0.2); tAbs = At('h5', '절대', 0.6); tLay = At('h5', '깔아', 0.85)
tFree = At('h6', '공짜', 0.05); tNone = At('h6', ['없고', '없'], 0.25); tEff = At('h6', '노력', 0.45); tRet = At('h6', '돌려', 0.75)
tClean = At('h7', '깔끔', 0.3); tFair = At('h7', '공정', 0.55)
sOff = S0('hgoffice'); tAd = At('h8', '어른', 0.05); tCap = At('h8', ['자본주의', '자본'], 0.4); tMax = At('h8', '명언', 0.85)
sEnd = S0('hgend'); t15 = At('h9', ['십오', '15', '년'], 0.2); tPerf = At('h9', '완벽', 0.5); tReal = At('h9', '진짜', 0.8)
tDoor = At('h10', '진리', 0.12); tEd = At('h10', ['에드워드', '에드'], 0.32); tDone = At('h10', '완성', 0.62); tNot = At('h10', ['아니라', '아니'], 0.72); tGive = At('h10', ['포기', '폭이'], 0.9)
tW = T0('h10x'); tHit = tW + 0.62
sWhy = S0('hgwhy'); tBro = At('h11', '형제', 0.25); tBreak = At('h11', ['깨부', '스스로'], 0.82)
tDer = At('h12', ['데리다', '데리', '대리'], 0.16); tEye = At('h12', '시선', 0.24); tFairW = At('h12', '공정', 0.58); tCold = At('h12', '차갑', 0.76); tTrap = At('h12', '함정', 0.86)
sTit = S0('hgtitle')

# ---------- 배경음 ----------
M.bed(B + 'law.wav', 0.0, sEnd + 0.05, g=0.46, fin=1.2, fout=0.05, off=0.0)
M.bed_gain(sOff - 0.1, sEnd, 0.55, 0.3)                          # 사무실: 같은 곡을 작게
M.bed(B + 'tense.wav', sEnd + 0.6, T0('h10') - 0.1, g=0.42, fin=1.2, fout=0.1, off=0.0)
M.bed(B + 'white.wav', T0('h10') - 0.12, tHit - 0.02, g=0.5, fin=0.15, fout=0.02, off=0.0)
M.bed(B + 'tense.wav', tHit + 0.85, sTit + 0.2, g=0.42, fin=0.8, fout=0.4, off=20.0)

# ---------- h1~h4: 명대사 · 저울 · 연성진 · 돌판 ----------
for i in range(5): fx(sQ + 0.2 + i * 0.28, S.step(), 0.05, 300 + i * 40)
fx(T0('h1') + 0.4, shimmer(1.8, 1500), 0.02, 1120)                # 연성진이 그려진다
P(tTitle - 0.1, 760, 0.03, 200); fx(tQ - 0.05, S.flip(), 0.035, 720)
fx(T0('h2') - 0.3, S.whoosh(0.3, 200, 1500), 0.04, 1120); fx(T0('h2') - 0.05, S.land(), 0.06, 1120); fx(T0('h2') - 0.05, GM.clack(400), 0.03, 1120)
P(T0('h2') + 0.35, 640, 0.03, 860); P(T0('h2') + 0.45, 820, 0.03, 1380); fx(tSac, S.blip(990), 0.02, 860)
fx(tNo, S.stamp(), 0.035, 1380); fx(tNo + 0.05, buzz(120, 0.12), 0.015, 1380)
fx(tPick + 0.05, S.rustle(0.2), 0.03, 600); fx(tLift, S.pop(520), 0.03, 600)
for i in range(4): fx(tLift + 0.1 + i * 0.27, S.step(), 0.04, 520 + i * 50)
fx(tRel - 0.02, GM.clack(330), 0.04, 860); fx(tRel + 0.05, GM.creak(0.35, 170), 0.03, 1120)
fx(tGlow - 0.1, shimmer(1.3, 1900), 0.045, 1120); fx(tRes, S.coin(), 0.04, 1380); fx(tRes + 0.6, S.ding(), 0.03, 1120)
fx(tSlam - 0.55, S.whoosh(0.5, 150, 1200), 0.05); fx(tSlam, boom(46, 1.2, 0.4), 0.12); fx(tSlam, S.stamp(), 0.06); fx(tSlam + 0.05, GM.rumble(0.6), 0.06)
fx(tFly, S.whoosh(0.4, 600, 4000), 0.03, 400); P(tFly + 0.45, 880, 0.035, 280)

# ---------- h5~h7: 화 카드 · 공짜 · 노력과 보상 · 공정 ----------
fx(S0('hgfair') + 0.1, S.whoosh(0.5, 300, 2500), 0.025)
for i in range(8): fx(tLay + i * 0.1, S.stamp(), 0.012, 300 + i * 200)
P(tAbs - 0.05, 700, 0.03, 960)
P(tFree - 0.1, 760, 0.035, 1300); fx(tNone, S.stamp(), 0.04, 1300)
for i in range(10): fx(tEff + 0.1 + i * 0.09, S.tick(900 + i * 40), 0.015, 1300)
for i in range(10): fx(tRet + 0.25 + i * 0.07, S.coin(), 0.012, 1100 + i * 50)
fx(tClean - 0.1, S.sparkle(6, 0.6), 0.025, 1340); fx(tFair, S.stamp(), 0.045, 1650); fx(tFair + 0.05, S.ding(), 0.025, 1650)

# ---------- h8: 사무실 · 영수증 ----------
fx(sOff, GM.clack(300), 0.04); fx(tAd + 0.15, GM.printer(1.5), 0.05, 1190); P(tCap - 0.05, 700, 0.035, 1560)

# ---------- h9~h10x: 트로피 · 순백 · 박살 ----------
fx(sEnd - 0.02, GM.clack(240), 0.05); fx(sEnd + 0.05, boom(40, 1.4, 0.6), 0.05)
for i in range(5): fx(tPerf + 0.1 + i * 0.09, S.blip(880 + i * 110), 0.015, 800 + i * 80)
fx(t15, S.flip(), 0.035, 1530); fx(tReal - 0.3, S.whoosh(0.3, 300, 2500), 0.03, 420); fx(tReal, S.land(), 0.06, 420)
fx(T0('h10') - 0.12, S.whoosh(0.4, 1500, 9000), 0.05); fx(T0('h10') - 0.05, shimmer(1.6, 2400), 0.04)
P(tDone - 0.1, 700, 0.035, 690); fx(tNot - 0.05, S.strike(0.25), 0.03, 690); P(tGive - 0.1, 880, 0.03, 1010); fx(tGive + 0.3, S.sparkle(5, 0.5), 0.02, 1010)
fx(tW + 0.05, S.whoosh(0.35, 200, 1500), 0.04, 620); fx(tW + 0.38, S.whoosh(0.25, 400, 5000), 0.06, 800)
fx(tHit, glass(4, 1.2), 0.12, 960); fx(tHit, clang(520, 1.0), 0.07, 960); fx(tHit, boom(44, 1.0, 0.3), 0.12, 960)
for i in range(6): fx(tHit + 0.45 + i * 0.09, S.tick(2400 + 300 * (i % 3)), 0.02, 800 + i * 70)      # 조각이 바닥에 떨어짐
fx(tHit + 0.15, crack(6, 0.35), 0.06, 280); fx(tHit + 0.55, buzz(110, 0.16), 0.04, 280); fx(tHit + 0.75, buzz(98, 0.16), 0.04, 280)

# ---------- h11~h12: 형제 · 데리다 · 덫 ----------
P(tBro - 0.15, 620, 0.04, 360); fx(tBreak - 0.1, S.question(), 0.03, 560); fx(tBreak, S.question(), 0.025, 360)
fx(tDer - 0.1, S.flip(), 0.04, 1560); fx(tEye - 0.1, S.whoosh(0.4, 300, 2000), 0.025, 1200)
fx(tFairW - 0.55, shimmer(0.6, 2000), 0.03, 1000); P(tFairW - 0.05, 760, 0.03, 840)
fx(tCold - 0.05, frost(0.9), 0.05, 1000)
fx(tTrap - 0.5, GM.creak(0.4, 140), 0.03, 1000); fx(tTrap, snap(), 0.08, 1000); fx(tTrap + 0.02, S.bang(), 0.02, 500); fx(tTrap + 0.25, S.stamp(), 0.05, 1150)

# ---------- h13: 제목 카드 ----------
fx(sTit + 0.1, drum(62, 1.4), 0.14); fx(sTit + 0.1, clang(760, 1.4), 0.05); fx(sTit + 0.75, drum(56, 1.6), 0.16); fx(sTit + 0.75, S.stamp(), 0.04)

# ================= 2~5막(전체판) =================
FULL = 'c1' in L
if FULL:
    def card(t0): fx(t0 + 0.05, drum(62, 1.3), 0.1); fx(t0 + 0.3, clang(820, 1.2), 0.035); fx(t0 + 0.5, S.stamp(), 0.03)
    # 배경음 배치(장마다)
    M.bed(B + 'law.wav', S0('hgrecipe'), T1('d4') + 0.05, g=0.34, fin=1.0, fout=0.1, off=30.0)
    M.bed(B + 'tense.wav', T1('d4') + 1.0, S0('hgpunch'), g=0.4, fin=1.0, fout=0.4, off=8.0)
    M.bed(B + 'dry.wav', S0('hgpunch') + 0.3, S0('hgvillain'), g=0.3, fin=0.6, fout=0.6, off=0.0)
    M.bed(B + 'tense.wav', S0('hgvillain'), S0('hgcity') - 0.05, g=0.44, fin=1.0, fout=0.1, off=30.0)
    M.bed(B + 'dry.wav', S0('hgcity'), S0('hgch2'), g=0.36, fin=0.4, fout=1.0, off=12.0)
    M.bed_gain(At('r10', ['끝나'], 0.92), S0('hgch2'), 0.5, 0.6)
    M.bed(B + 'piano.wav', S0('hggift'), S0('hgplus'), g=0.42, fin=1.0, fout=1.0, off=0.0)
    M.bed(B + 'warm.wav', S0('hgplus'), S0('hgch3'), g=0.34, fin=1.0, fout=1.0, off=0.0)
    tAnsG = T0('g18'); M.bed(B + 'white.wav', S0('hggate'), T0('g17x'), g=0.46, fin=0.6, fout=0.15, off=12.0)
    M.bed(B + 'climax.wav', tAnsG - 0.04, S0('hgwork'), g=0.5, fin=0.05, fout=1.6, off=0.0)
    M.bed(B + 'dry.wav', S0('hgwork'), S0('hgpush') + 0.2, g=0.28, fin=0.6, fout=0.6, off=40.0)
    M.bed(B + 'piano.wav', S0('hgpush'), S0('hgplatform') + 0.3, g=0.36, fin=0.8, fout=0.8, off=30.0)
    M.bed(B + 'warm.wav', S0('hgplatform'), DUR, g=0.42, fin=1.2, fout=3.0, off=20.0)
    # 장 카드
    card(S0('hgch1')); card(S0('hgch2')); card(S0('hgch3'))
    # d1~d3 레시피
    tBel = At('d1', ['진심', '믿었'], 0.6); tMom = At('d2', '어머니', 0.05); tW = At('d2', '물', 0.3); tC = At('d2', '탄소', 0.42); tA = At('d2', '암모니아', 0.55); tPerfR = At('d3', '완벽', 0.6)
    fx(S0('hgrecipe') + 0.1, shimmer(1.4, 1300), 0.02, 780); P(T0('d1') + 0.2, 700, 0.03, 1480); fx(tBel, S.heart(), 0.02, 360)
    fx(tMom - 0.1, S.heart(), 0.025, 780)
    for tt in (tW, tC, tA): fx(tt + 0.05, S.whoosh(0.4, 600, 3500), 0.02, 1100); fx(tt + 0.62, S.land(), 0.025, 780); fx(tt, S.blip(1100), 0.015, 1600)
    fx(tPerfR, S.stamp(), 0.03, 1600); fx(T1('d3') + 0.05, S.ding(), 0.03, 1480)
    # d4~d6 실패
    tBadF = T1('d4') + 0.05; tLeg = At('d5', '다리', 0.25); tBody = At('d5', ['육체', '전부'], 0.6); tSoul = At('d6', '영혼', 0.15); tCost = At('d6', ['재료비', '재료'], 0.45); tNotS = At('d6', ['아니었', '아니'], 0.8)
    fx(T0('d4'), shimmer(T1('d4') - T0('d4'), 1700), 0.03, 780); fx(At('d4', ['끔찍'], 0.55), buzz(150, 0.2), 0.018, 1480)
    fx(tBadF, boom(42, 1.4, 0.45), 0.14); fx(tBadF, glass(8, 0.9), 0.06); fx(tBadF, buzz(90, 0.5), 0.05); fx(tBadF + 0.1, GM.rumble(1.0), 0.07)
    fx(tLeg - 0.3, S.pop(520), 0.03, 700); fx(tLeg + 0.15, S.hurt(), 0.02, 700); fx(tBody - 0.3, S.pop(480), 0.03, 1220); fx(tBody + 0.2, S.hurt(), 0.02, 1220)
    fx(tSoul - 0.2, shimmer(1.2, 2200), 0.03, 780); fx(tCost - 0.1, S.whoosh(0.3, 500, 3000), 0.02, 1300); fx(tCost + 0.35, S.boing(400, 200, 0.2), 0.02, 900); fx(tNotS, S.stamp(), 0.03, 1040)
    # d7~d8 펀치
    tAuth = At('d7', '작가', 0.1); tPu = At('d7', '펀치', 0.75); tHitP = T1('d7') + 0.08; tThing = At('d8', '물건', 0.45); tPerf8 = At('d8', '완벽한', 0.55); tHum = At('d8', ['인간과', '인간'], 0.68); tMon = At('d8', '괴물', 0.9)
    fx(S0('hgpunch'), GM.clack(260), 0.04); P(tAuth - 0.05, 760, 0.03, 560); fx(tPu, S.boing(300, 900, 0.22), 0.02, 960)
    fx(tHitP, GM.slap(), 0.08); fx(tHitP, boom(70, 0.6, 0.15), 0.08); fx(tHitP + 0.02, S.bang(), 0.03)
    fx(tThing - 0.2, S.land(), 0.02, 480); fx(tThing, S.land(), 0.02, 480); fx(tPerf8, S.stamp(), 0.025, 480)
    fx(tHum, S.heart(), 0.02, 1440); fx(tMon - 0.2, GM.rumble(0.8, 40, 200), 0.05, 1440); fx(T1('d8') + 0.05, S.stamp(), 0.05, 1700); fx(T1('d8') + 0.05, snap(), 0.04, 1440)
    # d9~d13 빌런
    tTk = At('d10', ['쇼우', '터커'], 0.85); tMix = At('d10', '합성', 0.6); tFa = At('d11', '아버지', 0.9); tSoulV = At('d11', '영혼', 0.4); tStone = At('d11', '현자의', 0.62); tNotV = At('d12', ['아닙니다', '아닙'], 0.85); tCon = At('d13', '양심', 0.62); tResV = At('d13', ['결과물', '결과'], 0.92)
    fx(T0('d9') + 0.1, S.whoosh(0.5, 200, 1500), 0.03); fx(T0('d9') + 0.1, boom(40, 1.2, 0.5), 0.05)
    fx(tTk - 0.6, S.flip(), 0.035, 560); fx(tTk - 0.3, S.tick(3200), 0.02, 560); fx(tMix, glass(5, 0.4), 0.03, 560)
    fx(tFa - 0.6, S.flip(), 0.035, 1360); fx(tSoulV, S.whoosh(1.2, 300, 2500), 0.025, 1360); fx(tStone, GM.rumble(0.8, 50, 300), 0.04, 1360)
    fx(T0('d12') - 0.1, S.pop(600), 0.03); fx(tNotV + 0.05, S.stamp(), 0.03)
    for i in range(10): fx(T0('d13') + 0.1 + i * 0.32, S.tick(1500 + 120 * (i % 3)), 0.012)
    fx(tCon + 0.15, S.strike(0.25), 0.03); fx(tResV, buzz(120, 0.22), 0.025); fx(T1('d13') + 0.05, boom(46, 1.0, 0.4), 0.06)
    # r1~r2 도시
    tHuge = At('r2', ['거대한', '거대'], 0.6); tWorld = At('r2', '세계', 0.85)
    for i in range(14): fx(S0('hgcity') + 0.2 + i * 0.36, S.step(), 0.02, 200 + (i % 7) * 240)
    fx(tHuge - 0.3, S.whoosh(0.9, 200, 1600), 0.03, 1300); fx(tHuge, shimmer(1.6, 1600), 0.03, 1300); P(tWorld - 0.1, 700, 0.03, 1240)
    # r3~r7 카페
    tFav = At('r3', '호의', 0.25); tCalc = At('r3', '계산기', 0.7); tBack = At('r4', '돌려', 0.8); tLoss = At('r5', '손해', 0.75); tHelp = At('r6', '도움', 0.6); tRat = At('r7', '합리적', 0.3); tNo7 = At('r7', ['손해', '손에'], 0.5); tSmart = At('r7', ['똑똑한', '똑똑'], 0.7)
    fx(tFav, GM._bp(np.random.default_rng(3).standard_normal(int(0.5 * SR)), 300, 2000) * np.hanning(int(0.5 * SR)), 0.02, 950)
    fx(tCalc - 0.1, S.pop(680), 0.03, 440)
    for i in range(int((T1('r6') - tCalc) / 0.22)): fx(tCalc + 0.2 + i * 0.22, S.tick(1800 + 200 * (i % 2)), 0.006, 440)
    for k in ('r4', 'r5'): P(T0(k) - 0.1, 820, 0.03, 1010)
    fx(tBack, S.coin(), 0.015, 1200); fx(tLoss, buzz(140, 0.12), 0.012, 1200); fx(T0('r6') - 0.1, S.blip(1500), 0.02, 1280)
    for tt in (tRat, tNo7, tSmart): fx(tt, S.blip(1200), 0.015, 960)
    # r8~r11 정산
    tSc = At('r8', ['저울', '저후'], 0.45); tGive9 = At('r9', ['10을', '십을', '줬는데'], 0.2); tEight = At('r9', ['8', '팔밖에', '밖에'], 0.45); tUnf = At('r9', '억울', 0.7); tBrk9 = At('r9', ['깨집니다', '깨집'], 0.9)
    tRev = At('r10', '반대로', 0.05); tG2 = At('r10', '줬는데', 0.18); tPay = At('r10', '갚아', 0.38); tClr = At('r10', '청산', 0.6); tEnd10 = At('r10', '끝나', 0.92); tDeal = At('r11', ['거래만', '거래'], 0.55); tRel = At('r11', ['관계는', '관계'], 0.75)
    fx(tSc - 0.1, S.pop(640), 0.03, 960); fx(tSc + 0.1, S.flip(), 0.02, 960)
    fx(tGive9, S.coin(), 0.015, 800); fx(tEight, S.coin(), 0.015, 1120); fx(tEight + 0.05, GM.creak(0.3, 170), 0.02, 960); fx(tUnf, S.hurt(), 0.015, 640)
    fx(T1('r9') + 0.05, S.strike(0.3), 0.04, 960); fx(T1('r9') + 0.05, S.pop(420), 0.03, 960)
    fx(tRev - 0.15, S.iris_close(0.3), 0.04); fx(tRev + 0.15, S.iris_open(0.3), 0.04)
    fx(tG2, S.coin(), 0.015, 1120); fx(tPay, S.coin(), 0.015, 800); fx(tClr, S.stamp(), 0.025, 1180); fx(tEnd10, S.stamp(), 0.025, 1180); fx(T1('r10') + 0.05, S.ghost(0.8), 0.02, 1280)
    P(tDeal, 760, 0.025, 760); fx(tRel, S.blip(400), 0.02, 1180)
    # g1~g5 데리다의 선물
    tPoke = At('g1', '찔렀', 0.85); tBook = At('g2', '주어진', 0.25); tGiftW = At('g2', '증여', 0.55); tSharp = At('g3', '날카', 0.6)
    tGive4 = At('g4', '주면서', 0.12); tB1 = At('g4', '나중에', 0.2); tB2 = At('g4', ['고맙다는', '고맙다'], 0.38); tPct = At('g4', ['퍼센트', '0.1', '영', '%라도', '.1'], 0.55); tFall = At('g4', ['경제적', '타락'], 0.88)
    tLoop = At('g5', ['순환', '순한'], 0.3); tCut = At('g5', ['끊어지는', '끊어'], 0.42); tOut = At('g5', ['내어주는', '내어'], 0.72)
    P(T0('g1') + 0.2, 720, 0.03, 420); fx(tPoke - 0.2, S.whoosh(0.25, 1000, 6000), 0.03, 1300); fx(tPoke, S.tick(2600), 0.03, 1150)
    fx(tBook - 0.1, S.land(), 0.03, 980); fx(tGiftW - 0.1, S.sparkle(5, 0.5), 0.02, 1440); fx(tSharp - 0.15, S.whoosh(0.3, 3000, 9000), 0.04, 1400)
    fx(tGive4, S.rustle(0.3), 0.025, 700); P(tB1 - 0.05, 820, 0.025, 520); P(tB2 - 0.05, 860, 0.025, 520); fx(tPct - 0.2, S.blip(1600), 0.015, 1040); fx(tFall - 0.15, S.flip(), 0.03, 900); fx(T1('g4') + 0.05, S.stamp(), 0.04, 900)
    P(T0('g5') - 0.2, 600, 0.03, 930); fx(tCut, S.strike(0.25), 0.03, 930); fx(tCut + 0.02, S.pop(380), 0.02, 930); fx(tOut - 0.3, S.whoosh(1.0, 800, 5000), 0.02, 1300); fx(T1('g5') + 0.05, S.item(), 0.03, 1500)
    # g6~g9 +1
    tAns6 = At('g6', ['답이', '답'], 0.75); tNew = At('g7', '새로운', 0.55); tGet8 = At('g8', '받으면', 0.35); tMine8 = At('g8', ['더해서', '더해'], 0.55); tEl8 = At('g8', ['11로', '십일로', '십일', '10일로'], 0.68); tPass8 = At('g8', ['넘겨주는', '넘겨'], 0.88)
    tCalc9 = At('g9', ['계산기', '계산'], 0.2); tBrk = At('g9', ['부수고', '부수'], 0.3); tPlus = At('g9', ['잉여', '인여'], 0.5); tFwd = At('g9', '앞으로', 0.85)
    for i in range(10): fx(S0('hgplus') + 0.2 + i * 0.3, S.step(), 0.02, 500 + i * 20)
    fx(tAns6, S.ding(), 0.02, 520); P(tNew - 0.1, 760, 0.025, 960)
    fx(tGet8 - 0.3, S.whoosh(0.4, 800, 4000), 0.02, 650); fx(tMine8 - 0.3, S.sparkle(4, 0.4), 0.02, 700); fx(tEl8, S.coin(), 0.02, 780); fx(tPass8, S.whoosh(0.5, 800, 4000), 0.02, 1100); fx(T1('g8') + 0.05, S.item(), 0.03, 1300)
    P(tCalc9 - 0.3, 640, 0.025, 960); fx(tBrk, glass(9, 0.7), 0.04, 960); fx(tPlus, S.sparkle(8, 1.0), 0.02, 1200); fx(tFwd - 0.1, S.whoosh(1.2, 300, 3000), 0.03, 1400)
    # g10~g18 진리의 문
    tStoneG = At('g11', ['현자의', '현자'], 0.62); tNoG = At('g11', '거부', 0.88); tMineG = At('g12', ['진리의', '진리'], 0.45); tToll = At('g12', '통행료', 0.8); tSur = At('g13', ['놀라며', '놀라'], 0.65); tGrin = At('g15', ['씨익', '씩'], 0.3); tAll = At('g16', ['모두가', '모두'], 0.6); tSmile = At('g17', ['환하게', '환하'], 0.4)
    fx(S0('hggate'), S.whoosh(0.5, 1500, 9000), 0.04); fx(S0('hggate') + 0.1, shimmer(1.5, 2400), 0.03)
    fx(tStoneG - 0.2, S.pop(560), 0.03, 900); fx(tNoG - 0.2, S.whoosh(0.3, 400, 3000), 0.03, 900); fx(T1('g11') + 0.02, S.stamp(), 0.035, 1000)
    P(tMineG - 0.05, 700, 0.025, 1520); fx(tToll, S.stamp(), 0.025, 1520)
    fx(T0('g13') - 0.2, shimmer(1.2, 1200), 0.03, 1000); fx(T0('g13') - 0.2, GM.rumble(0.8, 50, 220), 0.03, 1000); fx(tSur, S.bang(), 0.02, 1100)
    fx(tGrin, S.blip(900), 0.015, 640)
    for i in range(5): fx(tAll - 0.3 + i * 0.08, S.pop(700 + i * 80), 0.018, 400 + i * 120)
    fx(tSmile, S.sparkle(5, 0.5), 0.02, 1000)
    fx(tAnsG, drum(58, 1.6), 0.16); fx(tAnsG, clang(700, 1.6), 0.05); fx(tAnsG + 0.05, S.clear(), 0.04)
    fx(tAnsG + 0.1, GM._bp(np.random.default_rng(21).standard_normal(int(1.4 * SR)), 2000, 8000) * np.linspace(1, 0, int(1.4 * SR)) * 0.5, 0.03, 1520)
    fx(T1('g18') + 0.05, S.pop(520), 0.03, 1360); fx(T1('g18') + 0.4, S.pop(620), 0.03, 1360)
    # g19~g20
    tRuin = At('g19', '파멸', 0.85); tLink = At('g20', '연결', 0.6)
    fx(S0('hgfather'), GM.rumble(1.4, 40, 200), 0.05, 400); fx(T1('g19') + 0.02, glass(11, 1.0), 0.05, 560); fx(T1('g19') + 0.02, boom(40, 1.0, 0.35), 0.08, 560); fx(T1('g19') + 0.2, S.stamp(), 0.03, 480)
    fx(tLink, shimmer(1.4, 1800), 0.03, 1440); fx(T1('g20') + 0.05, S.stamp(), 0.035, 1720); fx(T1('g20') + 0.1, S.clear(), 0.04, 1440)
    # e1~e2
    tHogu = At('e1', '호구', 0.7); tKnife = At('e2', '칼', 0.6)
    for i in range(6): fx(T0('e1') + 0.3 + i * 0.35, S.pop(600 + i * 40), 0.015, 600 + i * 100)
    fx(T1('e1') + 0.05, S.stamp(), 0.03, 560); fx(T1('e1') + 0.1, S.boing(500, 250, 0.25), 0.02, 560)
    P(T0('e2') - 0.3, 700, 0.03, 1320); fx(tKnife, S.whoosh(0.25, 3000, 9000), 0.03, 1320)
    # e3~e4
    tPush = At('e3', ['치워볼', '치워'], 0.8); tMineE = At('e4', '내', 0.82)
    fx(tPush - 0.1, S.whoosh(0.5, 400, 4000), 0.04, 1400); fx(tPush + 0.3, S.sparkle(6, 0.8), 0.02, 960)
    P(T0('e4') - 0.2, 640, 0.03, 960)
    for i in range(12): fx(T0('e4') + 0.2 + i * 0.12, S.tick(1400), 0.008, 800)
    fx(T1('e4') + 0.05, S.blip(380), 0.02, 1110)
    # e5~e6
    tGetE = At('e5', ['받았을', '받았'], 0.18); tQuiet = At('e5', '조용히', 0.55); tMineE5 = At('e5', '얹어', 0.68); tElE = At('e5', ['11로', '십일로', '십일'], 0.75); tBackE = At('e5', ['돌려주는', '돌려'], 0.85); tCold = At('e6', '차가운', 0.12); tOnly = At('e6', '유일한', 0.45); tHeart = At('e6', '마음', 0.92)
    fx(tGetE - 0.3, S.rustle(0.3), 0.02, 500); fx(tQuiet, S.pop(500), 0.015, 920); fx(tMineE5 - 0.4, S.sparkle(4, 0.5), 0.02, 760); fx(tElE, S.coin(), 0.02, 760); fx(tBackE, S.whoosh(0.4, 800, 4000), 0.02, 1000); fx(T1('e5') + 0.05, S.item(), 0.035, 1200)
    P(tCold, 700, 0.025, 1440); P(tOnly, 800, 0.025, 1440); fx(T1('e6') + 0.05, S.heart(), 0.03, 960)
    # e7~e8
    tEqE = At('e7', ['등가교환', '등가'], 0.3); tPlusE = At('e7', ['플러스', '얹어주는'], 0.7)
    P(tEqE - 0.1, 640, 0.03, 560); P(tPlusE - 0.1, 820, 0.03, 1360); fx(T0('e8') - 0.1, S.morning(), 0.03)

pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.55, margin=12.0, max_cut=8.0, stems=O + 'stems.npz')
print('mix', round(DUR, 1), 'peak', round(pk, 3)); print('말 여유(시작 초, 여유 dB, 더 낮춘 dB):', [m for m in M.margin_log if m[2] > 0.05])
