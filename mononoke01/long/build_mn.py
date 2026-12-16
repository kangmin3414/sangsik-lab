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
def shimmer(d=0.9, f=2600):               # 칼날 빛(쇳소리가 아니라 옅은 반짝임)
    t = _t(d); return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.51 * t)) * np.exp(-t / 0.25) * np.minimum(1, t / 0.02) * 0.4

# ---------- 배경음 ----------
tMist = 9.6
M.bed(B + 'mist.wav', tMist, L['h8']['t1'] + 0.15, g=0.30, fin=3.0, fout=0.35, off=0.0)           # 0:10부터 첼로, '없다는 것을' 뒤 끊음
M.bed(B + 'thought.wav', L['h9']['t0'] - 0.4, L['a12']['t1'] + 0.6, g=0.26, fin=1.2, fout=1.0, off=2.0)
M.bed(B + 'clash.wav', L['a13']['t0'] - 0.3, DUR, g=0.26, fin=0.8, fout=1.8, off=0.0)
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

pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.55, margin=11.0, max_cut=8.0, stems=O + 'stems.npz')
print('mix', round(DUR, 1), 'peak', round(pk, 3)); print('말 여유(시작 초, 여유 dB, 더 낮춘 dB):', [m for m in M.margin_log if m[2] > 0.05])
