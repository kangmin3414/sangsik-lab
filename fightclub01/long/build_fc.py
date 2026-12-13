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

# ======================= 전체 편: 장마다 배경음 + 효과음 =======================
tA0, tB0, tC0, tD0 = T0('a0'), T0('b0'), T0('c0'), T0('d0')
M.bed(B + 'gallery.wav', tA0 - 0.3, T0('b0') - 0.1, g=0.40, fin=1.2, fout=1.0, off=2.0)          # 제1장: 밝은 전시장 · 거리
M.bed(B + 'jung.wav', T0('b0') + 0.3, T1('b12') + 0.8, g=0.30, fin=1.2, fout=1.2, off=1.0)       # 제2장: 보라 · 청록 심리
M.bed_gain(T1('b1') - 0.1, T0('b2') + 0.2, 0.05, 0.25)                                            # 반전 앞 0.8초 정적(영사기 소리만)
M.bed(B + 'grit.wav', T0('c0') + 0.2, T1('c4') + 0.6, g=0.42, fin=0.8, fout=1.0, off=3.0)        # 제3장 앞: 거친 지하실
M.bed(B + 'march.wav', S0('fcmayhem'), T1('c10') + 0.8, g=0.40, fin=0.8, fout=1.2, off=0.0)       # 메이헴: 행진 비트
M.bed(B + 'guitar.wav', T0('d0') + 0.2, DUR, g=0.26, fin=1.5, fout=2.5, off=0.0)                 # 제4장 · 끝: 기타
for k in ('a0', 'b0', 'c0', 'd0'):      # 장 제목 카드: 북 + 도장
    fx(T0(k) + 0.08, drum(68, 1.1), 0.12); fx(T0(k) + 0.2, S.stamp(), 0.05)

# ---------- 제1장 ----------
tNot = At('a1', ['아니었', '아니'], 0.8); tB = At('a2', ['보드리야르', '보드리', '장'], 0.15); tBook = At('a2', ['소비의', '저서'], 0.35); tSign = At('a2', ['기호'], 0.6); tHall = At('a2', ['전시장', '전시'], 0.8)
fx(tNot - 0.1, S.whoosh(0.5, 300, 2600), 0.025); fx(tNot + 0.3, S.sparkle(6, 0.5), 0.015)
for i in range(3): P(tNot + 0.1 + i * 0.15, 640 + 80 * i, 0.02, 430 + 530 * i)
for i in range(4): fx(tB - 0.3 + i * 0.16, S.step(), 0.025, 100 + i * 30)
fx(tBook, S.flip(), 0.03, 400)
for i in range(3): fx(tSign + i * 0.18, S.blip(880 + 120 * i), 0.012, 430 + 530 * i)
fx(tHall - 0.1, S.stamp(), 0.03, 960)
tSharp = At('a3', ['날카'], 0.6); tHun = At('a4', ['배고', '배가'], 0.2); tCold = At('a4', ['추워'], 0.5); tNo4 = At('a4', ['사지', '않습'], 0.85); tBuy = At('a5', ['사서'], 0.7); tStick = At('a5', ['붙이'], 0.86); tCls = At('a5', ['계급'], 0.18)
fx(tSharp - 0.1, S.whoosh(0.3, 800, 5000), 0.02, 960); fx(tSharp + 0.15, S.sparkle(4, 0.3), 0.012, 1230)
P(tHun, 600, 0.02, 650); P(tCold, 680, 0.02, 1150); fx(tNo4 + 0.1, S.stamp(), 0.04, 900)
fx(tCls, S.gauge(0.2, 0.5), 0.012, 560); fx(tBuy, S.coin(), 0.02, 1520); fx(tStick, S.equip(), 0.025, 820); fx(T1('a5') + 0.1, S.gauge(0.5, 0.86), 0.015, 560)
tSofa = At('a6', ['명품'], 0.15); tTab = At('a6', ['북유럽', '테이블'], 0.25); tDish = At('a6', ['한정판', '그릇'], 0.36); tFull = At('a6', ['가득'], 0.45); tMan = At('a6', ['인간'], 0.72); tShell = At('a6', ['껍데기', '텅'], 0.88)
P(tSofa, 560, 0.02, 560); P(tTab, 640, 0.02, 1210); P(tDish, 760, 0.02, 1210); fx(tFull, S.rustle(0.6), 0.02)
fx(tMan - 0.1, S.ghost(1.2), 0.02, 900); fx(T1('a6') + 0.05, S.low(147, 1.2), 0.03, 900)
tPoke = At('a7', ['찌릅', '정확'], 0.8); tOwn = At('a8', ['소유한', '소유'], 0.25); tFlip = At('a8', ['너를'], 0.7)
fx(S0('fcown') + 0.3, S.ghost(0.8), 0.02, 1500); fx(tPoke - 0.1, S.whoosh(0.35, 600, 4000), 0.02, 1300); fx(tPoke + 0.15, S.strike(0.2), 0.015, 900)
for i in range(3): P(tOwn - 0.3 + i * 0.12, 700 + 60 * i, 0.015, 480 + 280 * i)
fx(tFlip, S.boing(500, 200, 0.3), 0.02, 760); fx(T1('a8') + 0.1, S.low(130, 1.0), 0.03, 760)
tCar = At('a10', ['차'], 0.25); tAptw = At('a10', ['아파트'], 0.6); tDev = At('a10', ['기기', '최신'], 0.9); tPayw = At('a11', ['할부금', '할부'], 0.45); tUp = At('a11', ['유지비'], 0.52); tCo = At('a11', ['회사'], 0.8); tLeash = At('a11', ['목줄'], 0.9)
fx(T0('a9') + 0.3, S.question(), 0.02, 760)
for tt, x in ((tCar, 360), (tAptw, 720), (tDev, 1080)):
    P(tt, 760, 0.02, x)
    for j in range(4): fx(tt + 0.3 + j * 0.12, S.blip(1200 + 90 * j), 0.006, x)
fx(tPayw - 0.2, S.item(), 0.02, 760)
for i in range(8): fx(tUp + i * 0.075, GM.clack(500 + 40 * (i % 3)), 0.02, 760 + 120 * i)
for i in range(6): fx(tCo - 0.3 + i * 0.22, S.step(), 0.025, 760 + 130 * i)
fx(tLeash + 0.1, S.stamp(), 0.035, 1500)
tC1 = At('a12', ['복사본'], 0.4); tTpl = At('a13', ['템플릿', '템플'], 0.65); tDup = At('a13', ['복제'], 0.8)
fx(S0('fccopy') + 0.2, whirr(1.4, 90, 140), 0.008, 440)
for i in range(3): fx(tC1 + i * 0.55, S.flip(), 0.02, 880 + 330 * i)
fx(tTpl - 0.15, S.stamp(), 0.03, 960)
for i in range(5): P(tDup + i * 0.24, 620 + 40 * i, 0.016, 300 + 330 * i)

# ---------- 제2장 ----------
tS = T0('bs'); fx(tS + 0.05, S.blip(660), 0.03); fx(tS + 0.2, S.blip(660), 0.03); fx(tS + 0.6, S.whoosh(0.4, 300, 2000), 0.02)
fx(S0('fcmirror') + 0.4, S.pop(1500), 0.012, 1310); fx(S0('fcmirror') + 1.6, S.pop(1600), 0.01, 1310)
tLove = At('b2', ['동경'], 0.06); tFact = At('b2', ['사실'], 0.55); tPers = At('b2', ['인격'], 0.9)
t = T1('b1') + 0.05
while t < T0('b2') - 0.02: fx(t, S.tick(1300), 0.006, 960); t += 1 / 16          # 정적 속 영사기
fx(tLove + 0.3, S.heart(), 0.012, 740); fx(tFact - 0.05, boom(46, 1.4, 0.4), 0.06, 1310); fx(tFact, S.ghost(1.2), 0.02, 1310); fx(tPers + 0.1, S.stamp(), 0.03, 1310)
tTr = At('b3', ['트릭', '정신분열'], 0.5); tNo3 = At('b3', ['아니라'], 0.6); tAn = At('b3', ['해부도', '심리'], 0.85)
for i in range(3): fx(S0('fcjung') + 0.1 + i * 0.16, S.step(), 0.02, 300 + 30 * i)
P(tTr, 620, 0.02, 1110); fx(tNo3, S.strike(0.22), 0.02, 1110); fx(tNo3 + 0.02, buzz(110, 0.12), 0.01, 1110); fx(tAn - 0.25, S.flip(), 0.03, 1110); fx(tAn + 0.1, S.sparkle(6, 0.5), 0.015, 1110)
tTwo = At('b4', ['두', '가지'], 0.45); tMask = At('b5', ['가면'], 0.62); tPer = At('b5', ['페르소나'], 0.75)
P(tTwo, 600, 0.02, 700); P(tTwo + 0.15, 520, 0.02, 1220); fx(tMask - 0.4, S.whoosh(0.5, 400, 2400), 0.02, 740); fx(tMask + 0.05, S.equip(), 0.025, 760)
for k in (['굽신', '상사'], ['넥타이'], ['규칙'], ['억누르', '감정']): fx(At('b6', k, 0.5) + 0.15, S.tick(1800), 0.02, 1560)
fx(At('b6', ['굽신', '상사'], 0.25) - 0.4, S.step(), 0.02, 1500); fx(At('b6', ['착한', '회사원'], 0.85) + 0.1, S.stamp(), 0.03, 760)
tUnc = At('b7', ['무의식'], 0.4); tShove = At('b7', ['처박', '억지로'], 0.58); tSh = At('b7', ['그림자'], 0.88)
fx(tUnc - 0.4, S.whoosh(0.9, 150, 900), 0.02); fx(tShove - 0.3, S.flip(), 0.02, 1120)
for k, fb in ((['욕망'], 0.66), (['분노'], 0.74)):
    tt = At('b7', k, fb); fx(tt, S.whoosh(0.5, 200, 900), 0.012, 1100); fx(tt + 1.0, boom(70, 0.4, 0.1), 0.025, 1340)
fx(tSh, S.ghost(1.0), 0.025, 1340); fx(T0('b8') + 0.1, boom(44, 1.2, 0.4), 0.05, 1340)
for k, fb in ((['욕설'], 0.27), (['사표'], 0.46), (['체면'], 0.68), (['야성'], 0.9)):
    tt = At('b9', k, fb); fx(tt, S.whoosh(0.4, 250, 900), 0.012, 900); fx(tt + 1.0, boom(66, 0.4, 0.1), 0.022, 1340)
fx(T1('b9') + 0.1, S.low(110, 1.0), 0.03, 1340)
t = S0('fcseesaw') + 0.3
while t < T1('b11'): fx(t, S.rustle(0.2), 0.008, 860); t += 0.9
tMon = At('b11', ['괴물'], 0.81); tFer = At('b11', ['흉포'], 0.71)
fx(T0('b10') + 0.3, S.bang(), 0.02, 330); fx(At('b11', ['완벽'], 0.08), S.gauge(0.5, 0.95), 0.012, 1660); fx(At('b11', ['지하실'], 0.32), S.gauge(0.4, 0.99), 0.012, 1830)
fx(tFer, boom(40, 1.6, 0.6), 0.04, 1220); fx(T1('b11') + 0.05, buzz(880, 0.12), 0.012, 1830); fx(T1('b11') + 0.25, buzz(880, 0.12), 0.012, 1830)
for i in range(int(T1('b12') - S0('fcnight'))): fx(S0('fcnight') + i + 0.2, S.tick(1100), 0.008, 320)
tDim = At('b12', ['흐려'], 0.18); tSteal = At('b12', ['빼앗'], 0.59); tBoomN = At('b12', ['폭파'], 0.76); tBuilt = At('b12', ['세워'], 0.93)
fx(tDim, S.low(196, 1.6), 0.02, 700); fx(At('b12', ['그림자'], 0.37) - 0.3, S.ghost(1.0), 0.02, 1060); fx(tSteal, S.whoosh(0.5, 300, 1800), 0.02, 900)
fx(tBoomN, boom(80, 0.35, 0.08), 0.03, 1600); fx(tBuilt, S.stamp(), 0.03, 1600)

# ---------- 제3장 ----------
tFist = At('c1', ['주먹'], 0.74); tWhy = At('c1', ['했을까'], 0.9); tNoC = At('c2', ['아닙니'], 0.72)
fx(S0('fcwhyfist') + 0.2, S.rustle(1.0), 0.012)
t = tFist
while t < T1('c2') + 0.3: fx(t + 0.38, S.strike(0.12), 0.008, 900 + 200 * ((int(t * 10)) % 2)); t += 0.77
fx(tWhy + 0.2, S.question(), 0.02); fx(tNoC + 0.05, S.stamp(), 0.035)
tTrap = At('c3', ['갇혀'], 0.19); tNumb = At('c3', ['마비'], 0.35); tNose = At('c3', ['코뼈', '콧'], 0.41); tPain = At('c3', ['고통'], 0.6); tReal = At('c3', ['가짜가'], 0.8); tLive = At('c3', ['살아있', '살아 있'], 0.86)
for k, fb, x in ((['미소'], 0.03, 520), (['카탈로그'], 0.07, 960), (['모니터'], 0.12, 1400)): P(At('c3', k, fb), 700, 0.015, x)
for i in range(6): fx(tTrap + i * 0.06, GM.clack(420), 0.018, 760 + 80 * i)
fx(tNumb, S.low(160, 1.2), 0.02, 1560); fx(tNose - 0.6, S.whoosh(0.5, 500, 2500), 0.015, 900)
fx(tNose + 0.1, boom(90, 0.3, 0.06), 0.04, 830); fx(tNose + 0.11, S.strike(0.2), 0.02, 830); fx(tNose + 0.5, S.land(), 0.025, 700)
fx(tPain, S.gauge(0.03, 1.0), 0.015, 1150); fx(tReal - 0.1, S.item(), 0.015, 1150)
for i in range(4): fx(tLive + i * 0.7, boom(55, 0.25, 0.06), 0.03, 640); fx(tLive + i * 0.7 + 0.18, boom(55, 0.2, 0.05), 0.02, 640)
tHero = At('c4', ['영웅'], 0.65); tNotH = At('c4', ['않았'], 0.82)
fx(tHero, S.sparkle(6, 0.5), 0.015); fx(tNotH, glass(6, 0.4), 0.012, 960); fx(tNotH + 0.05, S.stamp(), 0.03, 1390)
tPm = At('c5', ['프로젝트'], 0.4); tRot = At('c5', ['변질'], 0.85); tLook = At('c6', ['유심히'], 0.45)
fx(tPm, S.flip(), 0.03, 960); fx(tRot, glass(7, 0.35), 0.01, 960); fx(tRot + 0.1, S.stamp(), 0.025, 1400); fx(tLook - 0.4, S.whoosh(0.5, 300, 1500), 0.015, 1200)
tGath = At('c7', ['모인', '남자'], 0.2); tShave = At('c7', ['머리'], 0.36); tBlack = At('c7', ['검은'], 0.5); tName = At('c7', ['이름'], 0.59); tObey = At('c7', ['기계', '복종'], 0.88)
t = tGath
while t < T1('c7') + 0.2: fx(t, S.step(), 0.016, 960); t += 0.5
fx(tShave, S.scribble(0.4), 0.01); fx(tBlack, S.rustle(0.4), 0.012)
for i in range(6): fx(tName + i * 0.07, S.tick(1600), 0.01, 300 + 230 * i)
fx(At('c7', ['명령'], 0.81) - 0.2, S.ghost(0.8), 0.015, 960); fx(tObey + 0.3, drum(70, 0.7), 0.04); fx(T1('c7') + 0.05, S.stamp(), 0.03, 1560)
tEnd = At('c9', ['결국'], 0.35); tTot = At('c9', ['전체주의'], 0.65); tPart = At('c9', ['부품'], 0.79)
fx(T0('c8') + 0.2, S.ghost(0.9), 0.02); fx(At('c9', ['뛰쳐'], 0.22), S.gauge(0.0, 0.92), 0.012, 960); fx(tEnd - 0.2, S.whoosh(1.0, 200, 1200), 0.015)
fx(tTot, buzz(180, 0.16), 0.014, 960); fx(tTot + 0.25, buzz(180, 0.16), 0.014, 960); fx(tPart, GM.clack(300), 0.03, 1560)
tFail = At('c10', ['못하고'], 0.3); tHand = At('c10', ['넘겨'], 0.55); tMad = At('c10', ['광기'], 0.86); tSlave = At('c10', ['노예'], 0.9)
fx(At('c10', ['통합'], 0.26), S.whoosh(0.4, 300, 1200), 0.012); fx(tFail, S.boing(400, 160, 0.3), 0.025); fx(tHand, S.whoosh(0.5, 400, 1800), 0.02, 960)
for i in range(8): fx(tMad + i * 0.08, GM.clack(480 + 40 * (i % 3)), 0.02, 700 + 70 * i)
fx(tSlave + 0.3, S.stamp(), 0.03)

# ---------- 제4장(총 · 총소리 없음: 당기는 순간은 배경음만 잠시 비우고 맑은 소리 하나) ----------
tStop = At('d1', ['멈추'], 0.4); tPull = At('d1', ['당깁', '당기'], 0.92); tGone = At('d2', ['소멸'], 0.86)
fx(tStop, S.low(98, 2.4), 0.02, 960); M.bed_gain(tPull - 0.1, T0('d2') + 0.3, 0.12, 0.3)
fx(tPull + 0.05, tone(1320, 1.6, 0.7, 0.01) * 0.6 + tone(1980, 1.6, 0.5, 0.01) * 0.3, 0.01, 960)
fx(T0('d2') + 0.3, S.sparkle(10, 1.6), 0.012, 1200); fx(tGone + 0.2, S.whoosh(1.2, 300, 2000), 0.012, 1200)
tNoD = At('d3', ['아닙니'], 0.88); tCut = At('d4', ['않고'], 0.3); tWh = At('d4', ['운전'], 0.65)
P(At('d3', ['야성'], 0.2), 560, 0.02, 620); P(At('d3', ['착한'], 0.52), 620, 0.02, 1300); fx(tNoD + 0.05, S.strike(0.2), 0.025, 960)
fx(tCut, S.strike(0.16), 0.02, 760); fx(tCut + 0.05, S.strike(0.16), 0.02, 1160); fx(tCut + 0.1, S.sparkle(5, 0.4), 0.012)
fx(tWh, S.item(), 0.02); fx(T1('d4') + 0.1, S.clear(), 0.03)
fx(S0('fcrope') + 0.2, S.whoosh(3.0, 120, 500), 0.01); fx(At('d6', ['말라'], 0.41), S.low(150, 1.2), 0.02, 560)
fx(At('d6', ['폭발'], 0.7), boom(70, 0.5, 0.15), 0.03, 1700); fx(At('d6', ['부서', '부숴'], 0.83), glass(8, 0.4), 0.01, 1760)
t = S0('fccity') + 0.2
while t < T1('d7'): fx(t, S.tick(1300), 0.005); t += 1 / 16
tFall = At('d7', ['무너져'], 0.18)
for i in range(5): fx(tFall + i * 0.12 + 0.4, GM.clack(360 + 30 * i), 0.016, 600 + 90 * i)
fx(T1('d7') + 0.05, S.stamp(), 0.03, 1300)
fx(At('d8', ['둘러'], 0.88) - 0.3, S.whoosh(1.6, 300, 3000), 0.012)
for i in range(3): P(At('d8', ['둘러'], 0.88) + 0.2 + i * 0.5, 820, 0.012, 360 + 430 * i)
fx(At('d9', ['아니면'], 0.44), S.question(), 0.012, 1560)
fx(At('d10', ['지하실', '치아실'], 0.12), S.whoosh(2.4, 90, 260), 0.012, 960); fx(At('d10', ['얼굴'], 0.8), S.question(), 0.015, 960)
fx(T0('d11') + 0.05, S.pop(700), 0.02, 1520)
for i in range(6): fx(T0('d11') + 0.6 + i * 0.13, S.tick(2000), 0.006, 1520)
fx(S0('fcdawn') + 0.2, S.morning(), 0.025)

pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.55, margin=11.0, max_cut=8.0, stems=O + 'stems.npz')
print('mix', round(DUR, 1), 'peak', round(pk, 3)); print('말 여유(시작 초, 여유 dB, 더 낮춘 dB):', [m for m in M.margin_log if m[2] > 0.05])
