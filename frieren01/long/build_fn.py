"""프리렌 편 1막: 목소리 + 효과음(모두 직접 합성) + 배경음(임시 합성: bgm_synth_fn.py의 road · night · still) → /home/claude/work/fn/mix.wav
소리 설계: 낮의 길은 피리 + 피아노(road), 유성우부터 세월까지는 느린 피아노(night), 묘비에서 음악이 끊기고 연표부터는 차가운 패드(still).
한 편을 꿰는 소리 = 시계 초침. 50년이 도는 동안 빨라지다가, 묘비가 놓이는 말 없는 박자(h8x)에서 뚝 멈춘다. 연표가 '사후'로 바뀔 때 낮은 종 한 번.
낱말 위의 소리는 짧고 작게, 가락은 말이 끝난 뒤에. 시각은 장면 코드(fngf.js)와 같은 규칙. 끝나면 mask_fn.py · qa_fn.py."""
import json, os, sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE); sys.path.insert(0, '../../zw')
import gf_sfx as S, gfx_mix as GM
sys.path.insert(0, HERE); import fnenv
SR = 44100; O = fnenv.WORK + '/'; B = O + 'bgm/'
TL = json.load(open('timeline_fn.json')); L = {l['id']: l for l in TL['lines']}; DUR = TL['duration']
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
    c = l['clip']; w, sr = sf.read(fnenv.take(c['take']), dtype='float32'); w = (w.mean(1) if w.ndim > 1 else w)[c['a0']:c['a1']]; w = resample_poly(w, 441, 240) if sr == 24000 else w
    w = norm(w.astype(np.float64))
    if l['v'] == 'Z': M.voice(w, l['t0'], x=800, wet=0.08)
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

# ---------- 장면 코드와 같은 시각 ----------
sOpen = S0('fnopen'); tHit = At('h1', ['쓰러', '쓸어'], 0.42) + 0.25; tCheer = At('h1', '환호', 0.62); tEnd = At('h1', ['끝납', '끝'], 0.9)
tWork = At('h2', ['장송', '프리', '후리'], 0.2); tNext = At('h2', '다음', 0.62); tStart = At('h2', '시작', 0.86)
sParty = S0('fnparty'); tTen = At('h3', ['십', '10'], 0.02); tParty = At('h3', '일행', 0.42); tElf = At('h3', ['프리', '후리', '마법사'], 0.58); tK = At('h3', '천', 0.74)
t10 = At('h4', ['십', '10'], 0.28); tHund = At('h4', ['백', '100'], 0.62)
sStar = S0('fnstar'); t50 = At('h5', ['오십', '50'], 0.12); tPlace = At('h5b', ['보이는', '곳'], 0.25); tAfter = At('h5b', ['오십', '50', '뒤에'], 0.82)
sSkip = S0('fnskip'); r0 = T0('h6') + 0.1; r1 = T0('h7') - 0.15; tA = r0 + (r1 - r0) * 0.42; tB = r0 + (r1 - r0) * 0.76
tSame = At('h7', '그대로', 0.3); tBent = At('h7', '허리', 0.58); tOld = At('h7', '노인', 0.78); tGone = At('h8', ['떠납', '떠나', '세상'], 0.82); tStone = T0('h8x') + 0.15
sCount = S0('fncount'); tDev = At('h9', '장치', 0.55); tChange = At('h10', ['바뀔', '장면'], 0.05); tCap = At('h10', '연표', 0.5); tDemon = At('h10', '마왕', 0.62); tNot = At('h10', '아니', 0.9)
tAlways = At('h11', '언제', 0.02); tHero = At('h11', '용사', 0.3); tPost = At('h11', '사후', 0.6)
tCal = At('h12', '달력', 0.25); tTen2 = At('h12', ['십', '10'], 0.42); tDeath = At('h12', '죽음', 0.68); tRe = At('h12', '다시', 0.84)
sAsk = S0('fnask'); tLong = At('h13', '긴', 0.1); tWhy = At('h13', '왜', 0.45); tShort = At('h13', ['짧았', '짧'], 0.58)
tHeid = At('h14', ['하이데', '마르틴', '마틴'], 0.1); tHeal = At('h14', ['힐링', '판타지'], 0.32); tTime = At('h14', '시간', 0.6); tDth = At('h14', '죽음', 0.68); tCold = At('h14', ['서늘', '선을'], 0.82)
sTit = S0('fntitle')

# ---------- 배경음 ----------
M.bed(B + 'road.wav', 0.2, sStar + 0.4, g=0.5, fin=1.2, fout=1.6, off=0.0)
M.bed(B + 'night.wav', sStar - 0.6, tStone + 0.1, g=0.52, fin=1.8, fout=0.25, off=0.0)      # 묘비에서 음악이 끊긴다
M.bed(B + 'still.wav', sCount + 0.2, DUR, g=0.5, fin=2.5, fout=1.8, off=0.0)
M.bed_gain(T0('h11') - 0.25, T1('h11') + 0.05, 0.6, 0.3)      # 이 편에서 가장 중요한 말('용사 힘멜 사후'): 피아노 한 음이 '사후'와 겹쳐 첫 테이크가 받아쓰기에 '4호'로 들렸다 → 테이크를 바꾸고 이 줄만 배경음을 조금 더 낮춘다

# ---------- h1~h2: 엔딩 화면 → 다음 날 ----------
fx(sOpen + 0.5, S.pop(520), 0.03, 960)
fx(tHit, S.stamp(), 0.05, 1500); fx(tHit + 0.02, GM.rumble(0.7, 50, 300), 0.04, 1500)
for i in range(6): fx(tHit + 0.05 + i * 0.07, S.tick(1400 - 120 * i), 0.012, 960)
for i, x in enumerate((430, 660, 1130)): fx(tCheer + i * 0.12, S.boing(), 0.018, x)
fx(tEnd - 0.15, S.pop(820), 0.03, 960)
fx(T1('h1') + 0.08, S.stage(), 0.05, 960)                      # 말이 끝난 뒤 짧은 가락
fx(tWork - 0.1, S.pop(700), 0.03, 200)
fx(tNext - 0.1, S.flip(), 0.035, 960); fx(tNext + 0.25, S.sparkle(4, 0.3), 0.02, 960)
for i in range(4): fx(tStart + 0.1 + i * 0.3, S.step(), 0.035, 500 + i * 150)

# ---------- h3~h4: 10년의 길 · 100분의 1 ----------
for i in range(int((T1('h3') + 0.2 - sParty) / 0.32)): fx(sParty + 0.1 + i * 0.32, S.step(), 0.022, 400 + (i % 4) * 150)
pipT = lambda i: tTen + 0.15 + i * max(0.12, (tParty - tTen) / 11)
fx(tTen - 0.1, S.pop(660), 0.03, 1180)
for i in range(10): fx(pipT(i), S.tick(1000 + 90 * i), 0.012, 950 + i * 48)
P(tElf, 860, 0.025, 760)
fx(tK - 0.2, S.gauge(0.1, 1.0), 0.015, 1180)
fx(t10, S.blip(1200), 0.015, 1400); P(tHund - 0.1, 620, 0.03, 1560)

# ---------- h5~h5b: 유성우 · 약속 ----------
for i, (dt, x) in enumerate(((0.3, 500), (1.5, 1500), (5.2, 900), (6.3, 1700), (9.6, 400))): fx(sStar + dt, shimmer(0.8, 2200 + 200 * i), 0.012, x)
fx(sStar + 0.4, S.pop(700), 0.03, 200)
P(t50, 900, 0.025, 1540); P(tPlace - 0.1, 760, 0.03, 1090)
fx(tAfter + 0.05, S.land(), 0.03, 1500); fx(T1('h5b') + 0.1, S.coin(), 0.04, 1500)      # 약속 카드(말이 끝난 뒤 띠링)
fx(tAfter + 0.5, S.boing(280, 620, 0.2), 0.015, 660)

# ---------- h6~h8x: 50년 — 초침이 빨라지다가 묘비에서 멈춘다 ----------
tt = r0; iv = 0.42
while tt < r1:                                                # 빨라지는 초침
    fx(tt, clock(1900), 0.03, 960); iv = max(0.07, iv * 0.9); tt += iv
fx(r0, S.pop(660), 0.03, 1400); fx(tA, S.pop(520), 0.03, 700); fx(tB, S.pop(420), 0.035, 700); fx(tB + 0.05, GM.clack(300), 0.02, 760)
fx(r1, S.ding(), 0.035, 960)                                  # 50에서 멈춤(말 앞 쉼)
tt = T0('h7') + 0.3
while tt < tStone - 0.2:                                      # 다시 느린 초침(1초에 한 번)
    fx(tt, clock(1700), 0.014, 1400); tt += 1.0
fx(tSame, S.sparkle(4, 0.3), 0.018, 1130); P(tBent, 620, 0.025, 660); P(tOld, 540, 0.025, 450)
fx(T0('h8') - 0.4, shimmer(1.0, 2000), 0.014, 1200); fx(T0('h8') + 1.6, shimmer(0.8, 2500), 0.01, 500)
fx(tGone, S.whoosh(0.9, 900, 5000), 0.022, 700); fx(tGone + 0.2, tone(880, 1.4, 0.6) * 0.5 + tone(1320, 1.4, 0.5) * 0.3, 0.018, 700)
fx(tStone, thud(64, 0.5), 0.09, 700)                          # 묘비: 툭. 초침도 음악도 여기서 끝

# ---------- h9~h12: 연표 ----------
fx(sCount + 0.4, S.morning(), 0.03, 1500); P(tDev, 700, 0.025, 960)      # 새벽: 해가 뜬다
for x in (tChange, tChange + 1.0, tDemon + 0.75, tAlways + 0.1, tPost + 0.5): fx(x, S.whoosh(0.28, 700, 4000), 0.012 if x >= tAlways else 0.016, 960)      # '사후' 위에는 소리를 얹지 않는다(믹스 받아쓰기가 '4호'로 들음)
fx(tCap - 0.2, S.blip(1100), 0.014, 320); fx(tCap - 0.1, S.pop(760), 0.022, 920)
fx(tNot, S.strike(0.22), 0.02, 320); fx(tNot + 0.1, S.stamp(), 0.03, 700); fx(tNot + 0.12, buzz(120, 0.14), 0.012, 700)
fx(tHero, S.letters(9, 0.07, 500), 0.01, 320)
fx(T1('h11') + 0.08, bell(147, 3.0, 1.3), 0.09, 960); fx(T1('h11') + 0.08, bell(220, 2.6, 1.0), 0.04, 960)      # 연표만 남는다: 낮은 종
fx(tCal - 0.3, S.whoosh(0.4, 300, 1800), 0.02, 960)
fx(tTen2, S.sparkle(3, 0.25), 0.014, 1500)
fx(tDeath - 0.35, S.whoosh(0.5, 400, 2600), 0.018, 900); fx(tDeath + 0.25, S.land(), 0.03, 1576); fx(T1('h12') + 0.05, bell(196, 2.2, 0.9), 0.045, 1576)

# ---------- h13~h14: 질문 · 하이데거 ----------
fx(tLong - 0.15, S.whoosh(0.35, 300, 1500), 0.018, 960)
fx(tShort - 0.15, S.sparkle(5, 0.4), 0.018, 960); fx(tWhy, S.question(), 0.025, 480)
fx(tHeid - 0.15, S.flip(), 0.03, 1500); P(tHeal, 760, 0.025, 760); P(tTime, 680, 0.025, 610); P(tDth, 520, 0.025, 910)
fx(tCold - 0.1, frost(1.1), 0.02, 960)
fx(T1('h14') + 0.05, tone(147, 2.6, 1.5) + tone(220, 2.6, 1.3) * 0.6 + tone(330, 2.6, 1.1) * 0.35, 0.05)

# ---------- h15: 제목 카드 ----------
fx(sTit + 0.1, bell(196, 3.0, 1.4), 0.09); fx(sTit + 0.4, S.sparkle(5, 0.5), 0.02, 960); fx(sTit + 0.8, tone(392, 2.0, 1.0) * 0.5 + tone(587, 2.0, 0.9) * 0.3, 0.04)

pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.55, margin=12.0, max_cut=8.0, stems=O + 'stems.npz')
print('mix', round(DUR, 1), 'peak', round(pk, 3)); print('말 여유(시작 초, 여유 dB, 더 낮춘 dB):', [m for m in M.margin_log if m[2] > 0.05])
