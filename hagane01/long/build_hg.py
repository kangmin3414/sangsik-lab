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
    return np.concatenate([GM.clack(900) * 0.9, np.zeros(int(0.03 * SR))])[:int(0.2 * SR)] + np.pad(GM.clack(520), (int(0.04 * SR), 0))[:int(0.2 * SR)] * 0.8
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

pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.55, margin=12.0, max_cut=8.0, stems=O + 'stems.npz')
print('mix', round(DUR, 1), 'peak', round(pk, 3)); print('말 여유(시작 초, 여유 dB, 더 낮춘 dB):', [m for m in M.margin_log if m[2] > 0.05])
