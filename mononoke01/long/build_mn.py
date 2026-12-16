"""모노노케 히메 편 1막 샘플(도입 + 1장): 목소리 + 효과음(모두 직접 합성) + 배경음(Lyria, bgm_mn.py) → /home/claude/work/mn/mix.wav
소리 설계(연출 시트): 처음 10초는 음악 없이 새벽 바람 + 발소리, 그 뒤 낮은 첼로(mist). '악당이 한 명도 없다' 뒤 1.2초는 바람만(음악 끊음).
헤겔 등장에 낮은 피아노 화음 한 번, 타타라바는 풀무 숨 · 장작 튀는 소리, 숲은 잎 스치는 소리. 낱말 위의 소리는 짧고 작게, 가락은 말이 끝난 뒤에.
인용(Charon)은 -1 dB(channel/VOICE_CAST.md)."""
import json, os, sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE); sys.path.insert(0, '../../zw')
import gf_sfx as S, gfx_mix as GM
SR = 44100; O = '/home/claude/work/mn/'; B = O + 'bgm/'
TL = json.load(open('timeline_mn.json')); L = {l['id']: l for l in TL['lines']}; DUR = TL['duration']
def At(lid, keys, fb=0.5):      # 장면 코드의 dzAt과 같은 규칙(후보 낱말 가운데 처음 찾은 것)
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
    if l['v'] == 'Q': M.voice(w * 10 ** (-1 / 20), l['t0'], x=960, room='hall', wet=0.10)      # 인용 카드: 낮게, 조금 넓게
    else: M.voice(w, l['t0'])
fx = lambda t, w, g=1.0, x=960, room=None: M.sfx(w, t, g, x, room)
_t = lambda d: np.arange(int(d * SR)) / SR
rng = np.random.default_rng
def wind(d, seed=1, lo=180, hi=900):      # 새벽 산바람: 천천히 부풀었다 가라앉는 걸러진 잡음
    n = GM._bp(rng(seed).standard_normal(int(d * SR)), lo, hi); t = _t(d); env = 0.55 + 0.45 * np.sin(2 * np.pi * t / 6.5 + seed) * np.sin(2 * np.pi * t / 2.9)
    return n * env * np.minimum(1, t / 1.5) * np.minimum(1, (d - t) / 1.5)
def crackle(d, seed=3, rate=9):           # 장작 타닥
    out = np.zeros(int(d * SR)); z = rng(seed)
    for s in z.uniform(0, d - 0.05, int(d * rate)): i = int(s * SR); k = GM._bp(z.standard_normal(int(0.02 * SR)), 1500, 7000) * np.exp(-_t(0.02) / 0.004) * z.uniform(0.3, 1); out[i:i + len(k)] += k
    return out
def bellows(d, per=2.6, seed=4):          # 풀무 숨(후우 — 하아)
    t = _t(d); n = GM._bp(rng(seed).standard_normal(len(t)), 120, 700); return n * (0.5 + 0.5 * np.sin(2 * np.pi * t / per)) ** 2 * np.minimum(1, t / 0.8) * np.minimum(1, (d - t) / 0.8)
def leaves(d, seed=5):                    # 숲 잎 스침
    n = GM._bp(rng(seed).standard_normal(int(d * SR)), 2200, 8000); t = _t(d); return n * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * t / 4.1 + 0.3 * np.sin(t)))) * np.minimum(1, t / 1.2) * np.minimum(1, (d - t) / 1.2)
def piano(fs, d=2.6, dec=1.1):            # 낮은 피아노 화음 한 번(합성)
    t = _t(d); return sum(np.sin(2 * np.pi * f * t) * np.exp(-t / dec) + 0.35 * np.sin(4 * np.pi * f * t) * np.exp(-t / (dec * 0.5)) for f in fs) * np.minimum(1, t / 0.006) / len(fs)
def tap(f=380):                           # 한지에 낙관 찍는 톡(종이 + 나무)
    a = GM._bp(rng(7).standard_normal(int(0.08 * SR)), 300, 2400) * np.exp(-_t(0.08) / 0.012); return a + np.sin(2 * np.pi * f * _t(0.08)) * np.exp(-_t(0.08) / 0.02) * 0.6
def drop():                               # 먹 한 방울(퐁)
    t = _t(0.25); return np.sin(2 * np.pi * (900 - 2200 * t) * t) * np.exp(-t / 0.05)
def thud(f=60, d=0.8, dec=0.25):          # 낮은 쿵(땅 · 뿌리)
    t = _t(d); return np.sin(2 * np.pi * f * t * (1 - 0.3 * t / d)) * np.exp(-t / dec)
def bell(f=392, d=4.5):                   # 맑은 종(비화음 배음, 긴 꼬리)
    t = _t(d); return sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t / (dc * d)) for r, a, dc in [(1, 1, .45), (2.76, .45, .22), (5.4, .2, .12), (0.5, .3, .5)]) * np.minimum(1, t / 0.004) * 0.5
def heart(n=4, per=1.1):                  # 느린 심장(쿵-쿵)
    out = np.zeros(int((n * per + 0.6) * SR))
    for i in range(n):
        for dd, g in ((0, 1), (0.24, 0.6)): k = thud(52, 0.35, 0.07) * g; j = int((i * per + dd) * SR); out[j:j + len(k)] += k
    return out
def wave(d, seed=11):                     # 먹 물결이 밀려오는 쏴아(점점 커짐)
    t = _t(d); n = GM._bp(rng(seed).standard_normal(len(t)), 150, 1800); return n * (t / d) ** 1.6 * np.minimum(1, (d - t) / 0.4)
def birds(d, seed=12, rate=1.6):          # 새 지저귐(짧은 휘파람 음)
    out = np.zeros(int(d * SR)); z = rng(seed)
    for s0 in z.uniform(0, d - 0.4, int(d * rate)):
        f0 = z.uniform(2600, 4200); dd = z.uniform(0.06, 0.14); tt = _t(dd); k = np.sin(2 * np.pi * (f0 + z.uniform(-900, 900) * tt / dd) * tt) * np.sin(np.pi * tt / dd) ** 2
        for r in range(int(z.integers(1, 4))): j = int((s0 + r * dd * 1.3) * SR); out[j:j + len(k)] += k * z.uniform(0.4, 1)
    return out
def crickets(d, seed=13):                 # 밤 풀벌레
    t = _t(d); return np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 26 * t) > 0.6) * (0.5 + 0.5 * np.sin(2 * np.pi * t / 1.3)) ** 4 * np.minimum(1, t / 1) * np.minimum(1, (d - t) / 1)
def creak(d=1.2, seed=14):                # 나무 문이 열리는 끼익(낮게)
    t = _t(d); return GM._bp(rng(seed).standard_normal(len(t)), 300, 1100) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * t)) * np.sin(np.pi * t / d)
def hum(d, seed=15):                      # 도시의 낮은 웅웅
    t = _t(d); return GM._bp(rng(seed).standard_normal(len(t)), 60, 380) * np.minimum(1, t / 1.5) * np.minimum(1, (d - t) / 1.5)
def shimmer(d=0.9, f=2600):               # 칼날 빛(쇳소리가 아니라 옅은 반짝임)
    t = _t(d); return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.51 * t)) * np.exp(-t / 0.25) * np.minimum(1, t / 0.02) * 0.4

# ---------- 배경음 ----------
tMist = 9.6
M.bed(B + 'mist.wav', tMist, L['h8']['t1'] + 0.15, g=0.30, fin=3.0, fout=0.35, off=0.0)           # 0:10부터 첼로, '없다는 것을' 뒤 끊음
M.bed(B + 'thought.wav', L['h9']['t0'] - 0.4, L['a12']['t1'] + 0.6, g=0.26, fin=1.2, fout=1.0, off=2.0)
FULL = 'd15' in L
M.bed(B + 'clash.wav', L['a13']['t0'] - 0.3, (L['a15']['t1'] + 1.0) if FULL else DUR, g=0.26, fin=0.8, fout=1.2 if FULL else 1.8, off=0.0)
if FULL:
    M.bed(B + 'ink.wav', L['b1']['t0'] - 0.9, L['b9c']['t1'] + 0.9, g=0.24, fin=1.5, fout=1.2, off=0.0)             # 2장: 먹 · 재앙신
    M.bed(B + 'mist.wav', L['c1']['t0'] - 0.9, L['c3']['t1'] + 0.05, g=0.24, fin=1.5, fout=0.35, off=40.0)          # 3장 머리: 외로움 → c3 끝에서 끊고 1초 정적
    M.bed(B + 'reveal.wav', L['c3b']['t0'] - 0.1, L['c7b']['t1'] + 0.7, g=0.24, fin=1.0, fout=1.2, off=0.0)
    M.bed(B + 'night.wav', L['c8']['t0'] - 0.5, L['c10b']['t1'] + 0.6, g=0.24, fin=0.8, fout=1.2, off=0.0)
    M.bed(B + 'thought.wav', L['c11']['t0'] - 0.5, L['d2']['t1'] + 0.7, g=0.22, fin=1.2, fout=1.2, off=70.0)
    M.bed(B + 'dawn.wav', L['d3']['t0'] - 0.6, L['d6c']['t1'] + 0.5, g=0.25, fin=1.5, fout=1.0, off=0.0)
    M.bed(B + 'outro.wav', L['d7']['t0'] - 0.5, DUR, g=0.25, fin=1.5, fout=2.5, off=0.0)
# ---------- 도입: 바람 · 발소리 · 먹 한 방울 ----------
fx(0.0, wind(L['h3']['t0'] + 0.5), 0.05, 960)
t = 0.6
while t < L['h2']['t1']: fx(t, S.step(), 0.006, 700 + 40 * t); t += 0.62
fx(L['h8x']['t0'] - 0.4, wind(3.2, 2), 0.045, 960)                                                  # 정적 1.2초: 음악 없이 바람만
tDrop = At('h2', ['먹먹'], 0.6); fx(tDrop - 0.05, drop(), 0.010, 1180)
fx(At('h1', ['엔딩'], 0.3) + 0.55, tap(), 0.010, 1560)
tArm = At('h3', ['오른'], 0.55); fx(L['h3']['t1'] + 0.05, S.low(110, 1.2), 0.012, 1100)
tGod = At('h4', ['재앙', '제양'], 0.12); tDown = At('h4', ['쓰러'], 0.3)
fx(L['h4']['t0'] - 0.3, thud(48, 1.4, 0.6), 0.012, 1500)
t = L['h4']['t0']
while t < tDown - 0.2: fx(t, thud(70, 0.2, 0.05), 0.010, 1500 - 120 * (t - L['h4']['t0'])); t += 0.32      # 짐승이 달려옴
fx(tDown - 0.35, S.whoosh(0.35, 300, 3000), 0.012, 1100); fx(L['h4']['t1'] + 0.05, S.low(90, 1.5), 0.012, 800)
t = L['h5']['t0'] + 0.3
while t < L['h5']['t1'] + 0.2: fx(t, S.step(), 0.008, 900 + 60 * (t - L['h5']['t0'])); t += 0.55
fx(At('h5', ['서쪽'], 0.85) - 0.35, tap(300), 0.010, 1560)
fx(S0('mnwest'), crackle(L['h8']['t1'] - S0('mnwest'), 3, 6), 0.012, 400)
tCut = At('h6', ['베어', '배어'], 0.4); fx(tCut + 0.55, thud(80, 0.5, 0.1), 0.012, 780)
t = L['h7']['t0']
while t < L['h7']['t1']: fx(t, S.step(), 0.008, 760 + 50 * (t - L['h7']['t0'])); t += 0.55
tHit = At('h10', ['부딪', '부리'], 0.3); fx(tHit - 0.25, thud(55, 0.9, 0.3), 0.014, 960)
fx(L['h10x']['t0'] + 0.15, piano([110, 165, 220], 3.0, 1.3), 0.03, 960)                          # 제목 카드: 낮은 화음
# ---------- 1장 ----------
fx(At('a1', ['헤겔', '해겔'], 0.3) - 0.35, piano([98, 147, 196]), 0.028, 420)
fx(L['a2']['t0'] - 0.45, S.whoosh(0.5, 300, 2500), 0.006, 1190)                                     # 두루마리 펼침
fx(At('a3', ['아니라'], 0.3) + 0.35, S.strike(), 0.010, 1190)
tE = At('a4', ['에보시'], 0.4); fx(tE - 0.3, S.pop(520), 0.008, 600); fx(At('a4', ['산을'], 0.62) - 0.3, S.pop(680), 0.008, 1330)
fx(S0('mntown'), crackle(L['a6']['t1'] - S0('mntown'), 6, 3), 0.006, 800)
fx(At('a6', ['침입자'], 0.8) + 0.75, tap(), 0.012, 1290)
fx(L['a7']['t0'] - 0.1, S.whoosh(0.7, 200, 1800), 0.008, 960)                                     # 담장 안으로 밀려 들어감
tIn = At('a7', ['담장'], 0.4) + 0.45
fx(tIn, bellows(L['a8']['t1'] + 0.5 - tIn, 2 * np.pi / 2.4), 0.05, 900); fx(tIn, crackle(L['a9']['t1'] - tIn, 8, 10), 0.014, 300)
tPat = At('a8', ['환자'], 0.62)
for i in range(int((L['a8']['t1'] - tPat) / 0.6)): fx(tPat + 0.2 + i * 0.6, S.tick(900 + 60 * (i % 2)), 0.004, 1560)
fx(At('a9', ['칼'], 0.68) - 0.3, S.low(80, 1.2), 0.010, 960); fx(L['a9']['t1'] + 0.05, S.low(196, 1.4), 0.008, 960)
fx(S0('mnforest'), leaves(L['a12']['t1'] - S0('mnforest') + 0.4), 0.035, 1200)
tSh = At('a11', ['작아', '차가'], 0.8); fx(tSh - 0.55, S.low(140, 0.5), 0.008, 1180); fx(L['a11']['t1'] + 0.08, S.low(120, 0.5), 0.008, 1180)      # 둘째 단계 소리는 말이 끝난 뒤('갑니다'를 덮지 않게)
fx(At('a12', ['가족'], 0.75) + 0.6, S.rustle(0.4), 0.01, 1400)
tLive = At('a13', ['생존'], 0.3); tExt = At('a13', ['멸종'], 0.7)
fx(tLive - 0.3, thud(90, 0.4, 0.08), 0.010, 480); fx(tExt + 0.5, thud(60, 0.7, 0.2), 0.010, 1440)
fx(At('a14', ['자비'], 0.3) + 0.45, tap(), 0.010, 260); fx(L['a14']['t1'] + 0.05, tap(330), 0.010, 1660)
tBl = At('a15', ['칼을'], 0.85); fx(tBl - 0.6, shimmer(), 0.010, 960); fx(L['a15']['t1'] + 0.1, thud(50, 1.6, 0.6), 0.012, 960)

if FULL:
    E1 = lambda lid: L[lid]['t1']
    for cid in ('b1', 'c1', 'd1'): fx(L[cid]['t0'] - 1.0, piano([110, 165, 220], 2.6, 1.1), 0.022, 960)        # 장 제목 띠: 낮은 화음
    # ---------- 2장 ----------
    fx(At('b1b', ['인간중심', '인간'], 0.3) + 0.5, S.whoosh(0.45, 300, 2400), 0.006, 760); fx(At('b1b', ['생태중심', '생태'], 0.85) + 0.5, S.whoosh(0.45, 300, 2400), 0.006, 1160)
    fx(E1('b2') + 0.05, drop(), 0.012, 960)
    fx(S0('mnnago'), wind(E1('b4') - S0('mnnago') + 0.5, 21, 150, 700), 0.04, 960)
    tShot = At('b4', ['쇠구슬', '쏜'], 0.3); fx(tShot - 0.45, S.whoosh(0.4, 200, 2200), 0.008, 700); fx(At('b4', ['박힌'], 0.5) + 0.45, thud(70, 0.5, 0.12), 0.010, 1100)
    fx(E1('b4') + 0.05, S.low(60, 1.8), 0.012, 1100)
    fx(At('b6', ['약자'], 0.08) + 0.5, tap(), 0.008, 520); fx(At('b6', ['괴물로'], 0.42) + 0.6, S.low(80, 0.8), 0.008, 1600); fx(E1('b6') + 0.05, tap(300), 0.009, 1500)
    fx(At('b7', ['악마'], 0.7) + 0.5, S.pop(560), 0.006, 640); fx(At('b7', ['악마'], 0.7) + 0.7, S.pop(640), 0.006, 1280)
    fx(L['b7b']['t0'] + 0.1, shimmer(1.2, 1900), 0.010, 1300); fx(E1('b7b') + 0.05, S.low(70, 1.4), 0.012, 1300)
    fx(L['b8']['t0'] - 0.2, wave(E1('b8') - L['b8']['t0'] + 0.6), 0.035, 960)
    fx(L['b9']['t0'] + 0.1, drop(), 0.010, 960); fx(L['b9b']['t0'] + 0.2, heart(int((E1('b9c') - L['b9b']['t0']) / 1.1)), 0.012, 960)
    # ---------- 3장 ----------
    fx(L['c1']['t0'] - 0.5, wind(E1('c2') - L['c1']['t0'] + 0.8, 31), 0.04, 960)
    for k, fb in ((['고향'], 0.05), (['타타라', '타탈'], 0.35), (['숲에서', '수페'], 0.7)): fx(At('c2', k, fb) - 0.45, S.whoosh(0.3, 400, 2600), 0.005, 960)
    fx(L['c3']['t0'], S.low(55, E1('c3') - L['c3']['t0'] + 0.2), 0.008, 960)
    fx(L['c3b']['t0'] - 0.75, bell(523, 5.0), 0.016, 960)                                                    # 1초 정적 끝에 종 한 번
    fx(At('c5', ['갈라'], 0.45) + 0.45, thud(65, 0.6, 0.15), 0.010, 960); fx(At('c5b', ['악당'], 0.2) + 0.5, tap(300), 0.010, 1280)
    tC = L['c6']['t0'] - 0.1
    for i in range(6): fx(tC + 0.2 + i * 0.45, S.step(), 0.007, 300 + 110 * i)
    fx(At('c6', ['거부'], 0.75) + 0.5, S.whoosh(0.5, 400, 3000), 0.007, 1280)
    tIn2 = L['c7']['t0'] - 0.2; fx(tIn2, bellows(E1('c7') - tIn2 + 0.3, 2 * np.pi / 2.4), 0.045, 900); fx(tIn2, crackle(E1('c7') - tIn2 + 0.3, 18, 8), 0.010, 300)
    fx(L['c7b']['t0'] - 0.2, leaves(E1('c7b') - L['c7b']['t0'] + 0.6, 19), 0.028, 1100)
    fx(L['c8']['t0'] - 0.4, crickets(E1('c9') - L['c8']['t0'] + 0.8), 0.006, 1500)
    fx(At('c8', ['뛰어든'], 0.25) - 0.45, S.whoosh(0.45, 300, 3200), 0.009, 1500)
    tB = At('c8', ['사이에'], 0.68)
    for i in range(4): fx(tB - 0.5 + i * 0.22, thud(90, 0.15, 0.04), 0.008, 400 + 150 * i)
    fx(At('c8', ['멈춰'], 0.88) + 0.45, thud(60, 0.5, 0.12), 0.010, 960)
    fx(At('c9', ['똑같은'], 0.35) + 0.5, S.low(50, 1.6), 0.010, 960)
    t = L['c10']['t0']
    while t < E1('c10b') - 0.2: fx(t, S.step(), 0.007, 500 + 120 * (t - L['c10']['t0'])); t += 0.6
    fx(E1('c10') + 0.05, thud(75, 0.4, 0.08), 0.010, 900); fx(At('c10b', ['나섭니다', '문을'], 0.8) - 0.6, creak(), 0.010, 1510); fx(E1('c10b') + 0.05, shimmer(1.2, 2100), 0.010, 1510)
    fx(At('c12', ['연대'], 0.88) + 0.55, tap(), 0.010, 960); fx(E1('c12') + 0.1, piano([131, 196, 262], 2.6, 1.1), 0.02, 960)
    # ---------- 4장 ----------
    fx(At('d2', ['하지만'], 0.05) + 1.2, tap(340), 0.008, 1190)
    fx(L['d3']['t0'], leaves(E1('d3b') - L['d3']['t0'] + 0.5, 23), 0.02, 960); fx(At('d3', ['풀이'], 0.75) + 0.5, shimmer(1.4, 1700), 0.008, 960)
    tG = At('d4', ['좋은'], 0.7)
    for i in range(3): fx(tG + 0.45 + i * 0.35, tap(260 + 30 * i), 0.009, 1200 + 230 * i)
    fx(L['d5']['t0'] - 0.3, wind(E1('d6x') - L['d5']['t0'] + 0.6, 41, 200, 800), 0.03, 960)
    fx(L['d6c']['t0'], birds(E1('d6x') - L['d6c']['t0'] + 0.4), 0.010, 1100)
    fx(L['d7']['t0'] - 0.3, hum(E1('d9') - L['d7']['t0'] + 0.8), 0.03, 960)
    t = L['d7']['t0']
    while t < E1('d8') - 0.5: fx(t, S.step(), 0.006, 600 + 30 * (t - L['d7']['t0'])); t += 0.55
    fx(L['d9']['t0'] + 0.25, thud(60, 0.4, 0.1), 0.008, 960)
    fx(E1('d10b') + 0.05, piano([196, 247, 294], 2.4, 1.0), 0.016, 960); fx(L['d11']['t0'] + 1.3, shimmer(1.4, 1600), 0.009, 960)
    fx(At('d12', ['적이라고'], 0.35) + 0.6, tap(300), 0.009, 1340)
    tS = At('d13', ['한', '걸음'], 0.6)
    fx(tS + 0.5, S.step(), 0.009, 800); fx(tS + 0.75, S.step(), 0.009, 1120); fx(tS + 1.0, shimmer(1.2, 1800), 0.008, 960)
    fx(L['d14']['t0'] + 0.3, piano([131, 196, 262], 2.4, 1.1), 0.026, 960); fx(L['d14']['t0'] + 1.3, piano([165, 220, 330], 2.8, 1.3), 0.026, 960)
    fx(At('d15b', ['댓글'], 0.5) + 0.6, tap(), 0.009, 960)

pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.55, margin=11.0, max_cut=8.0, stems=O + 'stems.npz')
print('mix', round(DUR, 1), 'peak', round(pk, 3)); print('말 여유(시작 초, 여유 dB, 더 낮춘 dB):', [m for m in M.margin_log if m[2] > 0.05])
