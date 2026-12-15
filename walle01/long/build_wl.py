"""월-E 편 1막(훅): 목소리 + 효과음(모두 직접 합성) + 배경음(Lyria, bgm_wl.py) → /home/claude/work/wl/mix.wav
소리 설계(연출 가이드): 회색 세계는 낮은 드론 + 채찍 · 발소리 · 카메라 모터. 우주선은 지나치게 밝은 라운지 음악 + 디지털 알림음(띠링).
선장 대사 직전에 라운지 음악을 뚝 끊고, 대사 뒤 카드부터 피아노 한 줄. 낱말 위의 소리는 짧고 작게, 가락은 말이 끝난 뒤에."""
import json, os, sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE); sys.path.insert(0, '../../zw')
import gf_sfx as S, gfx_mix as GM
SR = 44100; O = '/home/claude/work/wl/'; B = O + 'bgm/'
TL = json.load(open('timeline_wl.json')); L = {l['id']: l for l in TL['lines']}; DUR = TL['duration']
T0 = lambda k: L[k]['t0']; T1 = lambda k: L[k]['t1']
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
    if l['v'] == 'K': M.voice(w, l['t0'], x=1220, room='hall', wet=0.22)      # 경고창의 선고: 넓게 울림
    elif l['v'] == 'Z': M.voice(w, l['t0'], x=800, wet=0.08)
    else: M.voice(w, l['t0'])
fx = lambda t, w, g=1.0, x=960, room=None: M.sfx(w, t, g, x, room)
_t = lambda d: np.arange(int(d * SR)) / SR
rng = np.random.default_rng
def tone(f, d, dec=0.6, a=0.02):
    t = _t(d); return np.sin(2 * np.pi * f * t) * np.minimum(1, t / a) * np.exp(-t / dec)
def boom(f=52, d=1.0, dec=0.35):      # 쿵
    t = _t(d); return np.sin(2 * np.pi * f * t * (1 - 0.35 * t / d)) * np.exp(-t / dec) + GM._bp(rng(4).standard_normal(len(t)), 60, 500) * np.exp(-t / 0.05) * 0.5
def crunch(seed=1):                   # 과자 와삭
    t = _t(0.34); z = rng(seed); e = sum(np.where(t >= s, np.exp(-(t - s) / 0.018), 0) * a for s, a in ((0, 1.0), (0.07, 0.7), (0.15, 0.85), (0.24, 0.5)))
    return GM._bp(z.standard_normal(len(t)), 1400, 7000) * e
def glass(seed=2, d=0.7):             # 유리 깨짐(와장창)
    t = _t(d); z = rng(seed); w = GM._bp(z.standard_normal(len(t)), 2500, 9000) * np.exp(-t / 0.12) * 0.8
    for i in range(9): s = z.random() * 0.35; f = 2200 + z.random() * 4200; w += np.where(t >= s, np.sin(2 * np.pi * f * (t - s)) * np.exp(-(t - s) / (0.04 + 0.08 * z.random())), 0) * 0.25
    return w
def scratch(d=0.42):                  # 레코드 긁는 소리(끼익): 높은 데서 낮은 데로 미끄러지는 거친 소리
    t = _t(d); f = 1500 * np.exp(-t / d * 3.2) + 90; ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sign(np.sin(ph)) * 0.35 + GM._bp(rng(8).standard_normal(len(t)), 500, 5000) * (0.5 + 0.5 * np.sin(ph * 0.5))) * np.minimum(1, t / 0.004) * np.minimum(1, (d - t) / 0.05)
def whirr(d, f0=170, f1=330):         # 전동 드릴
    t = _t(d); f = f0 + (f1 - f0) * np.minimum(1, t / (d * 0.6)); ph = 2 * np.pi * np.cumsum(f) / SR
    return (((ph / (2 * np.pi)) % 1) * 2 - 1) * 0.5 * (0.75 + 0.25 * np.sin(2 * np.pi * 31 * t)) * np.minimum(1, t / 0.05) * np.minimum(1, (d - t) / 0.06) + GM._bp(rng(6).standard_normal(len(t)), 1800, 5200) * 0.12
def buzz(f=110, d=0.16):              # 삐빅(오류)
    t = _t(d); return np.where((f * t) % 1 < 0.5, 1.0, -1.0) * np.minimum(1, t / 0.004) * np.minimum(1, (d - t) / 0.02) * 0.5
def orch(d=2.2):                      # 묵직한 한 방(합성): 단조 화음을 톱니파로 겹치고 낮은 북 + 심벌 같은 잡음
    t = _t(d); w = np.zeros(len(t))
    for f, a in ((73.4, 1.0), (110.0, 0.8), (146.8, 0.9), (174.6, 0.7), (220.0, 0.6), (293.7, 0.5), (440.0, 0.25)):
        for dt in (-0.6, 0.0, 0.7): w += (((f * (1 + dt / 100) * t) % 1) * 2 - 1) * a / 3
    w = GM._bp(w, 55, 3200) * np.minimum(1, t / 0.012) * np.exp(-t / 0.75)
    return w * 0.5 + boom(46, d, 0.3) * 0.45 + GM._bp(rng(5).standard_normal(len(t)), 3000, 11000) * np.exp(-t / 0.5) * 0.18
def drum(f=64, d=1.4):                # 북(둥)
    t = _t(d); return np.sin(2 * np.pi * f * t * (1 - 0.25 * np.minimum(1, t / 0.2))) * np.exp(-t / 0.4) + GM._bp(rng(9).standard_normal(len(t)), 80, 900) * np.exp(-t / 0.03) * 0.8
P = lambda t, f=700, g=0.04, x=960: fx(t, S.pop(f), g, x)


# ---------- 배경음: 회색 드론 → (전환) 라운지 → 선장 대사 직전 뚝 → 피아노 ----------
tGray0 = S0('wlgray'); tFlip = At('h3', ['월이', '워리', '월-'], 0.35); tCry = At('h9', ['외칩', '울부짖'], 0.92); tCard = L['h10x']['t0']
M.bed(B + 'gray.wav', 0.0, tFlip + 0.4, g=0.42, fin=0.6, fout=0.5, off=4.0)
M.bed(B + 'lounge.wav', tFlip - 0.2, L['h10']['t0'] - 0.25, g=0.30, fin=0.4, fout=0.03, off=2.0)
M.bed(B + 'piano.wav', tCard - 0.1, DUR, g=0.24, fin=0.8, fout=2.0, off=1.0)

# ---------- h1~h2: 회색 세계 ----------
fx(0.3, S.whoosh(1.2, 120, 500), 0.012)
fx(At('h1', ['디스토피아'], 0.3), S.pop(520), 0.018, 960)
tBoss = At('h2', ['독재자', '무자비'], 0.1); tWhip = At('h2', ['채찍'], 0.22); tGray = At('h2', ['회색'], 0.36); tCam = At('h2', ['감시', '감식', '카메라'], 0.7); tCtrl = At('h2', ['통제'], 0.9)
fx(tBoss - 0.2, boom(70, 0.3, 0.08), 0.02, 620)
fx(tWhip + 0.15, S.strike(0.12), 0.02, 880); fx(tWhip + 0.17, S.whoosh(0.18, 1500, 6000), 0.01, 880)
t = tGray
while t < L['h2']['t1'] + 0.4: fx(t, S.step(), 0.018, 600 + 300 * ((int(t * 4)) % 3)); t += 0.5
fx(tCam - 0.3, whirr(0.7, 120, 180), 0.006, 1540); fx(tCam + 0.6, whirr(0.5, 160, 120), 0.005, 1540)
fx(L['h2']['t1'] + 0.05, S.stamp(), 0.035, 960)

# ---------- h3: 회색 → 네온 화이트(밀려나는 소리 + 밝은 반짝) ----------
fx(tFlip - 0.35, S.whoosh(0.7, 300, 2600), 0.02); fx(tFlip + 0.35, S.sparkle(8, 0.6), 0.014)
fx(L['h3']['t1'] + 0.05, S.stamp(), 0.03, 960)

# ---------- h4: 우주 ----------
fx(S0('wlship') + 0.2, S.whoosh(2.4, 90, 300), 0.01)
fx(At('h4', ['칠백', '700'], 0.4) + 0.5, S.tick(1500), 0.012, 960)
fx(L['h4']['t1'] + 0.1, S.ding(), 0.02, 1100)

# ---------- h5: 없는 것 넷(지울 때 '삑') ----------
for k, fb in ((['독재자'], 0.15), (['가난'], 0.35), (['폭력'], 0.55), (['노동'], 0.85)):
    fx(At('h5', k, fb) + 0.2, S.blip(1100), 0.012, 960)

# ---------- h6~h8: 쿠션 · 버튼 · 배달 · 홀로그램(띠링, 띠링) ----------
tBtn = At('h7', ['버튼'], 0.12); tCup = At('h7', ['컵'], 0.2); tDeliv = At('h7', ['배달'], 0.38); tHolo = At('h7', ['홀로그램'], 0.66); tLaugh = At('h7', ['웃음'], 0.9); tHeaven = At('h8', ['천국'], 0.8)
fx(S0('wlchair') + 0.3, S.boing(300, 220, 0.25), 0.012, 820)
fx(tBtn + 0.05, S.blip(1600), 0.014, 960)
fx(tCup - 0.6, whirr(1.2, 260, 300), 0.004, 1400); fx(tDeliv + 0.5, S.pop(900), 0.014, 900)
for i in range(2): fx(tHolo - 0.15 + i * 0.32, S.ding(), 0.006, 1060)
fx(L['h7']['t1'] + 0.05, S.heart(), 0.012, 1100)
fx(L['h8']['t1'] + 0.05, S.stamp(), 0.03, 960); fx(L['h8']['t1'] + 0.25, S.sparkle(8, 0.7), 0.014)

# ---------- h9~h10: 선장실 · 외침(외치기 직전 라운지 음악이 뚝 끊긴다) ----------
tPhoto = At('h9', ['사진'], 0.5); tAuto = At('h9', ['자동항법', '자동'], 0.72)
fx(S0('wlbridge') + 0.2, S.low(220, 1.0), 0.01, 1480)
for i in range(3): fx(tPhoto - 0.2 + i * 0.15, S.flip(), 0.012, 840 + 130 * i)
fx(tAuto - 0.1, buzz(240, 0.12), 0.008, 1480)
fx(L['h10']['t0'] - 0.25, scratch(0.3), 0.02, 960)          # 음악이 뚝(레코드 멈춤)
fx(At('h10', ['살고'], 0.75) - 0.15, boom(60, 0.6, 0.15), 0.02, 860)
fx(L['h10']['t1'] + 0.05, buzz(180, 0.14), 0.01, 1480)

# ---------- h10x: 카드(정적 뒤 피아노) ----------
fx(tCard + 0.25, S.whoosh(0.5, 400, 1800), 0.01, 560); fx(tCard + 0.7, S.whoosh(0.5, 400, 1800), 0.01, 1360)

# ---------- h11: 금 · 먼지 · 물음표 ----------
fx(At('h11', ['부수'], 0.55) + 0.05, glass(5, 0.5), 0.008, 800)
fx(L['h11']['t1'] + 0.05, S.question(), 0.02, 960)

# ---------- h12~h13: 카드 둘 · 깡통이가 굴러온다 · 화분을 내려놓는다 ----------
tHux = At('h12', ['작가', '헉슬리', '올더스'], 0.1); tAre = At('h12', ['아렌트', '한나'], 0.5); tWarm = At('h12', ['따뜻한', '로봇'], 0.8)
fx(tHux - 0.15, S.flip(), 0.02, 420); fx(tAre - 0.15, S.flip(), 0.02, 1500)
t = tWarm - 0.7
while t < tWarm + 0.3: fx(t, S.tick(700), 0.006, 1200); t += 0.12
fx(L['h12']['t1'] + 0.05, S.heart(), 0.012, 1000)
tNot = At('h13', ['아니라'], 0.22); tQuiet = At('h13', ['조용'], 0.68); tComfort = At('h13', ['위로'], 0.8)
fx(tNot + 0.1, S.stamp(), 0.02, 760)
t = tQuiet - 1.2
while t < tQuiet + 0.2: fx(t, S.tick(700), 0.005, 400); t += 0.12
fx(L['h13']['t1'] + 0.1, S.sparkle(6, 0.8), 0.01, 420)

# ---------- h14: 제목 ----------
fx(S0('wltitle') + 0.2, S.item(), 0.02)

pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.55, margin=11.0, max_cut=8.0, stems=O + 'stems.npz')
print('mix', round(DUR, 1), 'peak', round(pk, 3)); print('말 여유(시작 초, 여유 dB, 더 낮춘 dB):', [m for m in M.margin_log if m[2] > 0.05])
