"""파이트 클럽 편 1막(훅): 목소리 + 효과음(모두 직접 합성) + 배경음(Lyria, bgm_fc.py) → /home/claude/work/fc/mix.wav
소리 설계: 차가운 쪽(경고창)은 낮은 드론 + 삑 · 틱, 뜨거운 쪽은 달리는 록. 록은 '뚝'(레코드 긁는 소리)에서 끊기고, 소파 장면에선 같은 곡이 TV 스피커처럼 작게 새어 나온다.
책을 펼치는 순간 묵직한 한 방(합성 오케스트라 히트), 제목 카드는 북 두 번. 낱말 위의 소리는 짧고 작게, 큰 소리는 말 사이에. 끝나면 mask_sn.py · qa_sn.py · zw/qa/ear.py mix."""
import json, os, sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE); sys.path.insert(0, '../../zw')
import gf_sfx as S, gfx_mix as GM
SR = 44100; O = '/home/claude/work/fc/'; B = O + 'bgm/'
TL = json.load(open('timeline_fc.json')); L = {l['id']: l for l in TL['lines']}; DUR = TL['duration']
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

# ---------- 배경음: 매끈한 매장 음악(카탈로그) → 폭발에서 뚝 끊김 → 귀 울림 → 지하실의 낮은 박동 ----------
tMemo = S0('fcmemo'); tPay = S0('fcpay'); tQuote = S0('fcquote'); tNone = S0('fcnone'); tCatS = S0('fccat'); tApt = S0('fcapt'); tAshS = S0('fcash'); tWhyS = S0('fcwhy'); tPhil = S0('fcphil'); tTitle = S0('fctitle')
tBoom = At('h8', '폭발', 0.66); tGone = At('h8', '흔적', 0.78)
M.bed(B + 'cat.wav', 0.0, tBoom + 0.01, g=0.44, fin=0.8, fout=0.02, off=4.0)
M.bed_gain(T0('h3') - 0.4, T1('h3') + 0.3, 0.55, 0.4)      # 대사 줄은 낮게
M.bed_gain(tCatS, T1('h7') + 0.3, 0.7, 0.5)                 # 새벽 욕실은 조금 낮게
M.bed(B + 'pulse.wav', T0('h9') - 0.7, tTitle + 0.5, g=0.52, fin=0.8, fout=0.8, off=6.0)
fx(tBoom + 0.3, tone(3520, 2.6, 1.2, 0.3), 0.006)      # 폭발 뒤 귀 울림(삐—)

# ---------- h1: 흔한 기억 ----------
tAj = At('h1', '아저씨', 0.36); tBase = At('h1', '지하실', 0.5); tPunch = At('h1', ['주먹질', '주먹', '주목'], 0.62); tMem = At('h1', '기억', 0.86)
P(T0('h1') - 0.05, 620, 0.035, 960); fx(tMemo + 0.5, S.whoosh(0.4, 300, 2200), 0.022, 1180); fx(tMemo + 0.6, S.boing(300, 600, 0.25), 0.02, 1180)
P(tAj, 700, 0.03, 1180); fx(tBase, S.tick(600), 0.02, 900); fx(tBase + 0.1, tone(120, 0.8, 0.4, 0.05), 0.01, 1180)
fx(tPunch + 0.08, boom(90, 0.25, 0.05), 0.04, 1250); fx(tPunch + 0.08, S.strike(0.16), 0.02, 1250); fx(tMem, S.sparkle(5, 0.4), 0.018, 1180)

# ---------- h2: 월급날 알림 → 다시 튼 영화 → 꽂히는 대사 ----------
tPayW = At('h2', '월급', 0.2); tCard = At('h2', ['카드값', '카드'], 0.28); tOut = At('h2', '빠져', 0.36); tRe = At('h2', '다시', 0.56); tBone = At('h2', ['뼈가', '뼈'], 0.68); tHit = At('h2', ['꽂히', '꽂'], 0.84); tLine = At('h2', ['대사', '데서'], 0.92)
fx(tPayW - 0.3, S.whoosh(0.3, 400, 2400), 0.02, 1300); fx(tPayW, S.coin(), 0.022, 1300)
for i, tt in enumerate((tCard, tCard + 0.22, tOut, tOut + 0.2, tOut + 0.4)): fx(tt, S.blip(760 - i * 70), 0.018, 1300)
fx(tOut + 0.5, S.low(150, 0.8), 0.02, 1300)
for i in range(int(1.4 * 18)): fx(tRe + i / 18, S.tick(1400), 0.006, 1500)      # 영사기 도는 소리(타타타)
for i in range(3): fx(tRe + i * 0.45, tone(1000, 0.12, 0.05, 0.003), 0.008, 1300)
fx(tBone, S.ghost(0.8), 0.025, 520); fx(tBone + 0.05, tone(1760, 0.8, 0.3, 0.01), 0.006, 520)
fx(tHit - 0.25, S.whoosh(0.25, 600, 3500), 0.03, 900); fx(tHit, GM.clack(500), 0.04, 560); fx(tHit + 0.02, boom(70, 0.4, 0.1), 0.03, 560); fx(tLine, S.ding(), 0.02, 820)

# ---------- h3: 쳇바퀴 ----------
TQ = [At('h3', ['싫어하는', '싫어'], 0.12), At('h3', ['돈으로', '번'], 0.3), At('h3', ['필요도', '필요'], 0.46), At('h3', ['마음에', '마음'], 0.66)]; tShow = At('h3', ['보이려', '잘'], 0.9)
for i, tt in enumerate(TQ): P(tt, 560 + 110 * i, 0.03, 330 + 430 * i)
for i in range(1, 4): fx(TQ[i] - 0.15, S.whoosh(0.2, 600, 2800), 0.012, 330 + 430 * i)
fx(tShow + 0.1, S.whoosh(0.8, 300, 1600), 0.018, 975); fx(tShow + 0.6, S.boing(500, 300, 0.3), 0.015, 975)

# ---------- h4~h5: 형광등 사무실 ----------
tName = At('h4', '이름', 0.6); tNo = At('h4', ['나오지', '않습'], 0.85); tCo = At('h5', ['자동차', '대기업'], 0.22); tCalc = At('h5', ['보상금', '계산'], 0.45); tPlain = At('h5', '평범', 0.62); tWc = At('h5', ['화이트', '칼라'], 0.75)
t = tNone + 0.1
while t < T1('h5') + 0.3: fx(t, S.hum(0.6), 0.006, 960); t += 0.55      # 형광등 웅—
fx(T0('h4') + 0.1, S.pop(600), 0.03, 1390); fx(tName + 0.1, S.tick(800), 0.02, 1390); fx(tNo, S.stamp(), 0.05, 1450); fx(tNo + 0.02, buzz(110, 0.14), 0.018, 1450)
P(tCo, 640, 0.03, 1400); fx(tCo + 0.15, S.blip(900), 0.018, 1580)
for i in range(7): fx(tCalc + i * 0.08, S.tick(900 + 60 * i), 0.016, 1400)
fx(tPlain - 0.3, S.whoosh(0.6, 200, 1400), 0.025); P(tWc, 760, 0.03, 960)
fx(tWc + 0.5, scratch(0.14), 0.03, 960)      # 서브리미널 1: 필름 튀는 치직

# ---------- h6~h7: 새벽 욕실, 카탈로그 ----------
tIns = At('h6', ['불면증', '불면'], 0.1); tCat = At('h6', ['카탈로그', '이케아'], 0.45); tDish = At('h6', '식기', 0.58); tSofa = At('h6', '소파', 0.65); tOrd = At('h6', '주문', 0.75); tVoid = At('h6', ['공허', '공호'], 0.88)
tSet = At('h7', ['식기', '세트'], 0.25); tMe = At('h7', '나를', 0.5); tExp = At('h7', '표현', 0.7)
t = tCatS + 0.3
while t < T1('h7') + 0.3: fx(t, S.tick(1800), 0.006, 260); t += 1.0      # 시계 째깍
fx(tIns, S.pop(520), 0.025, 270); fx(tCat - 0.2, S.flip(), 0.04, 700); fx(tCat, S.whoosh(0.3, 500, 3000), 0.015, 1400)
P(tDish, 820, 0.025, 1600); P(tSofa, 760, 0.025, 1200)
for i in range(4): fx(tOrd + i * 0.22, S.ding(), 0.012, 1300 + (i % 2) * 400)
fx(tVoid, S.low(170, 1.0), 0.02, 320)
fx(T0('h7') - 0.1, S.boing(300, 600, 0.25), 0.02, 1380)
for i in range(3): P(tSet + i * 0.18, 700 + 90 * i, 0.025, 1110 + 270 * i)
fx(tExp + 0.1, scratch(0.14), 0.03, 960)      # 서브리미널 2

# ---------- h8: 완벽한 거실 → 폭발 ----------
tLove = At('h8', ['애지중지', '애지'], 0.32); tPerf = At('h8', '완벽', 0.52)
for f in (0.15, 0.3, 0.45, 0.6): P(tApt + 0.2 + (tPerf - tApt - 0.2) * f, 820, 0.018, 900)
P(tLove, 700, 0.025, 1560); fx(tPerf, S.stamp(), 0.04, 1080); fx(tPerf + 0.05, S.sparkle(5, 0.4), 0.015, 1080)
fx(tBoom, boom(38, 2.4, 0.7), 0.10, 900); fx(tBoom, GM._bp(rng(3).standard_normal(int(1.6 * SR)), 80, 2500) * np.exp(-_t(1.6) / 0.35), 0.03, 900); fx(tBoom + 0.05, glass(4, 0.9), 0.02, 1300)
fx(T1('h8') + 0.15, S.rustle(1.2), 0.04, 700); fx(T1('h8') + 0.4, S.pour(1.4), 0.015, 1200)      # 잔해가 가라앉는 소리(말 끝난 뒤)

# ---------- h9: 잿더미 앞, 그림자가 일어선다 ----------
tAsh = At('h9', ['잿더미', '제덤', '잿'], 0.18); tLife = At('h9', '인생', 0.42); tFlip = At('h9', ['뒤집어', '뒤집'], 0.56); tMan = At('h9', '남자', 0.66); tCome = At('h9', '등장', 0.92)
fx(tAshS + 0.2, S.rustle(1.6), 0.015, 900); fx(tAsh + 0.1, S.pop(500), 0.02, 430)
P(tLife - 0.1, 640, 0.025, 470); fx(tFlip, S.flip(), 0.04, 470); fx(tFlip + 0.25, tone(220, 0.8, 0.3, 0.02), 0.012, 470)
fx(tMan - 0.3, S.ghost(1.4), 0.03, 1430); fx(tMan - 0.2, S.whoosh(1.0, 120, 900), 0.02, 1430); fx(tCome, S.whoosh(0.4, 400, 2400), 0.02, 1430); fx(T1('h9') + 0.1, boom(44, 1.2, 0.4), 0.06, 1430)

# ---------- h10: 필름 띠 ----------
tWhyW = At('h10', ['도대체', '왜'], 0.05); tDir = At('h10', ['핀처', '감독'], 0.28); tVio = At('h10', '폭력', 0.6); tDes = At('h10', '파괴', 0.7); tFill = At('h10', '채워', 0.82)
t = tWhyS + 0.2
while t < T1('h10') + 0.4: fx(t, S.tick(1300), 0.005, 960); t += 1 / 16      # 영사기
fx(tWhyW, drum(70, 0.9), 0.06, 860); P(tDir, 640, 0.025, 960)
fx(tVio, boom(90, 0.25, 0.05), 0.035, 330); fx(tVio + 0.02, S.strike(0.16), 0.02, 330); fx(tDes, boom(60, 0.5, 0.12), 0.04, 750); fx(tDes + 0.02, S.hurt(), 0.012, 750)
P(tFill, 700, 0.025, 1170); P(tFill + 0.25, 780, 0.025, 1590); fx(T1('h10') - 0.2, S.question(), 0.025, 1060)

# ---------- h11: 머릿속 해부 ----------
tB = At('h11', ['보드리야르', '보드리', '장'], 0.08); tJ = At('h11', '융', 0.2); tCut = At('h11', ['해부', '해보'], 0.36); tMad = At('h11', ['폭력광', '미친'], 0.52); tNot = At('h11', '아니라', 0.58); tSup = At('h11', ['억눌려', '억눌'], 0.74); tDang = At('h11', '위험', 0.84); tNat = At('h11', '본성', 0.9)
for i in range(4): fx(tB - 0.25 + i * 0.15, S.step(), 0.03, 120 + i * 40)
for i in range(4): fx(tJ - 0.25 + i * 0.15, S.step(), 0.03, 1800 - i * 40)
P(tB + 0.1, 600, 0.025, 250); P(tJ + 0.1, 680, 0.025, 1670)
fx(tCut - 0.2, S.whoosh(0.5, 400, 3000), 0.025, 960); fx(tCut + 0.2, S.strike(0.3), 0.02, 960)
fx(tMad, S.stamp(), 0.045, 1000); fx(tNot, S.strike(0.22), 0.03, 1000); fx(tNot + 0.02, buzz(110, 0.14), 0.016, 1000)
for i in range(3): fx(tSup + i * 0.16, GM.clack(300 + 60 * i), 0.03, 960)
fx(tDang, S.ghost(0.8), 0.02, 960); P(tNat - 0.1, 600, 0.025, 960); fx(T1('h11') + 0.1, boom(42, 1.2, 0.4), 0.06, 960)

# ---------- h12: 붓글씨 제목 ----------
fx(tTitle + 0.3, drum(66, 1.3), 0.14); fx(tTitle + 0.85, drum(58, 1.6), 0.17); fx(tTitle + 0.85, S.whoosh(0.3, 300, 2500), 0.03); fx(tTitle + 1.85, S.stamp(), 0.06, 1500)
for i in range(3): fx(tTitle + 0.1 + i * 0.7, scratch(0.08), 0.008, 960)

pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.55, margin=11.0, max_cut=8.0, stems=O + 'stems.npz')
print('mix', round(DUR, 1), 'peak', round(pk, 3)); print('말 여유(시작 초, 여유 dB, 더 낮춘 dB):', [m for m in M.margin_log if m[2] > 0.05])
