"""센 편 1막: 목소리 + 효과음(모두 직접 합성) + 배경음(Lyria, bgm_sn.py) → /home/claude/work/sn/mix.wav
소리 설계: 차가운 쪽(경고창)은 낮은 드론 + 삑 · 틱, 뜨거운 쪽은 달리는 록. 록은 '뚝'(레코드 긁는 소리)에서 끊기고, 소파 장면에선 같은 곡이 TV 스피커처럼 작게 새어 나온다.
책을 펼치는 순간 묵직한 한 방(합성 오케스트라 히트), 제목 카드는 북 두 번. 낱말 위의 소리는 짧고 작게, 큰 소리는 말 사이에. 끝나면 mask_sn.py · qa_sn.py · zw/qa/ear.py mix."""
import json, os, sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE); sys.path.insert(0, '../../zw')
import gf_sfx as S, gfx_mix as GM
SR = 44100; O = '/home/claude/work/sn/'; B = O + 'bgm/'
TL = json.load(open('timeline_sn.json')); L = {l['id']: l for l in TL['lines']}; DUR = TL['duration']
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

# ---------- 배경음: 오르골·피아노(동화) → 글자가 뜯기는 순간 낮은 첼로 ----------
tBook = S0('snbook'); tCon = S0('sncon'); tRead = S0('snread'); tHr = S0('snhr'); tWhy = S0('snwhy'); tMarx = S0('snmarx'); tTitle = S0('sntitle')
tTear = At('h5', ['뜯어', '뜯'], 0.62)
M.bed(B + 'dream.wav', 0.0, tTear + 0.02, g=0.50, fin=0.8, fout=0.04, off=2.0)
M.bed_gain(T0('h3') - 0.3, tTear, 0.62, 0.6)      # '그런데'부터 오르골을 낮춘다
M.bed(B + 'drone.wav', tTear + 0.05, tTitle + 0.4, g=0.50, fin=0.25, fout=0.8, off=8.0)

# ---------- h1~h2: 동화책 ----------
tTale = At('h2', ['환상', '동화'], 0.2); tPig = At('h2', '돼지', 0.38); tPar = At('h2', '부모', 0.5); tSave = At('h2', '구하', 0.6); tGirl = At('h2', '소녀', 0.68); tAdv = At('h2', '모험', 0.76); tMem = At('h2', '기억', 0.9)
fx(tBook + 0.2, S.flip(), 0.05, 1050); P(T0('h1') - 0.05, 620, 0.035, 960)
fx(tTale, S.sparkle(5, 0.4), 0.02, 840); P(tPig, 520, 0.035, 1250); P(tPig + 0.16, 640, 0.03, 1385); fx(tPar, S.blip(700), 0.018, 1318)
fx(tGirl + 0.15, S.strike(0.3), 0.02, 1080); fx(tGirl, S.boing(360, 760, 0.2), 0.025, 950); fx(tAdv, S.coin(), 0.022, 1330); fx(tMem, S.low(196, 1.0), 0.02)

# ---------- h3~h6: 계약서(글자가 뜯겨 나간다) ----------
tChill = At('h3', ['등골', '서늘'], 0.62); tDet = At('h3', ['디테일', '디테'], 0.8)
tYu = T0('h4') - 0.1; tNick = At('h4', '별명', 0.5); tNot = At('h4', ['아닙', '아닌', '아니'], 0.85)
tOgi = At('h5', ['오기노', '오기'], 0.22); tChi = At('h5', ['치히로', '치히'], 0.3); tOne = At('h5', '딱', 0.78)
tStamp = T0('h6') + 0.62 * (T1('h6') - T0('h6')) + 0.08
fx(tCon + 0.1, S.rustle(0.3), 0.04, 1010); fx(tCon + 0.2, S.whoosh(0.3, 300, 2000), 0.025, 1010)
fx(tChill, S.ghost(0.9), 0.03, 330); fx(tChill, tone(1760, 0.9, 0.3, 0.01), 0.007, 330); fx(tDet, S.ding(), 0.025, 1160)
fx(tYu, S.whoosh(0.35, 300, 1800), 0.035, 1700); fx(tYu + 0.3, S.land(), 0.05, 1610)
P(tNick, 880, 0.035, 620); fx(tNot, S.strike(0.22), 0.035, 620); fx(tNot + 0.05, S.strike(0.22), 0.035, 620); fx(tNot + 0.02, buzz(110, 0.14), 0.02, 620)
P(tOgi, 660, 0.03, 900); P(tChi, 740, 0.03, 900)
fx(tTear - 0.42, S.whoosh(0.4, 500, 3500), 0.03, 1600); fx(tTear - 0.12, S.sparkle(6, 0.5), 0.022, 1600)      # 도장이가 손도장을 든다(금빛)
for i in range(3):      # 글자 셋이 뜯겨 보관함으로
    tt = tTear + i * 0.16; fx(tt, S.strike(0.34), 0.04, 1160); fx(tt + 0.02, S.rustle(0.24), 0.045, 1160); fx(tt + 0.24, S.whoosh(0.5, 600, 4200), 0.028, 1300); fx(tt + 0.95, S.tick(700 - i * 80), 0.03, 1450)
fx(tTear, boom(44, 1.2, 0.4), 0.05, 1160)
P(tOne, 980, 0.03, 1160)
fx(tStamp - 0.3, S.whoosh(0.28, 300, 1800), 0.03, 1500); fx(tStamp, S.stamp(), 0.07, 1160); fx(tStamp, boom(60, 0.6, 0.16), 0.04, 1160); fx(tStamp + 0.02, tone(1320, 0.5, 0.12, 0.004), 0.008, 1160)

# ---------- h7: 읽는 법 카드 ----------
tHun = At('h7', ['훈독', '훈'], 0.1); tEum = At('h7', ['음독', '의도', '음'], 0.55); tSenW = At('h7', '센', 0.68); tCall = At('h7', ['바꿔', '부릅', '바꾸'], 0.84)
P(tRead + 0.2, 520, 0.03, 960); P(tHun, 660, 0.035, 560); P(tEum, 760, 0.035, 1360); fx(tEum + 0.25, S.strike(0.3), 0.03, 560)
fx(tSenW + 0.02, S.blip(1320), 0.025, 1360); fx(tCall, S.flip(), 0.04, 1420); fx(tCall + 0.4, buzz(160, 0.1), 0.012, 1420)

# ---------- h8~h9: 인사 시스템(삐빅) ----------
tNot8 = At('h8', ['아닙', '아닌', '아니'], 0.88); tFlip = tNot8 + 0.3; tAe = At('h8', ['애칭', '다정'], 0.7)
tHist = At('h9', '역사', 0.1); tErase = At('h9', '지워', 0.26); tPool = At('h9', ['인력', '풀에', '풀'], 0.45); tReg = At('h9', '등록', 0.55); tPart = At('h9', ['노동', '부품'], 0.64); tNum = At('h9', '번이', 0.76) - 0.2; tCode = At('h9', ['관리', '코드'], 0.86)
P(tHr + 0.45, 700, 0.035, 1290); fx(tHr + 0.5, S.heart(), 0.02, 500); P(tAe, 820, 0.025, 1290)
fx(tNot8, S.stamp(), 0.05, 1290); fx(tNot8 + 0.02, buzz(110, 0.16), 0.022, 1290); fx(tFlip, S.flip(), 0.045, 900); fx(tFlip + 0.2, buzz(220, 0.07), 0.016, 500); fx(tFlip + 0.3, buzz(220, 0.07), 0.016, 500)
fx(T0('h9') - 0.25, S.whoosh(0.3, 400, 2500), 0.025, 1330)
for i in range(4):
    te = tHist + (3 if i == 0 else i - 1) * ((tErase + 0.3 - tHist) / 3.4); fx(te, S.strike(0.24), 0.028, 1330); fx(te + 0.22, S.tick(500), 0.02, 1330)
fx(tErase + 0.45, buzz(140, 0.12), 0.02, 300); fx(tErase + 0.6, buzz(140, 0.12), 0.02, 300)
P(tPool - 0.1, 620, 0.03, 1330); fx(tReg, S.whoosh(0.3, 500, 3000), 0.02, 1620); fx(tReg + 0.35, GM.clack(700), 0.04, 1620)
fx(tPart, S.stamp(), 0.05, 500); fx(tNum, buzz(220, 0.07), 0.016, 300); fx(tNum + 0.1, buzz(220, 0.07), 0.016, 300); fx(tCode, buzz(220, 0.07), 0.016, 300); fx(tCode + 0.1, buzz(180, 0.1), 0.016, 300)

# ---------- h10: 왜 이름부터 ----------
tWhyW = At('h10', ['도대체', '왜'], 0.05); tLife = At('h10', '목숨', 0.34); tInst = At('h10', '대신', 0.5); tNameW = At('h10', '이름', 0.7); tTake = At('h10', ['빼앗', '뺏'], 0.82)
P(tWhy + 0.35, 560, 0.03, 700); P(tWhy + 0.49, 680, 0.03, 1120); fx(tWhyW, drum(70, 0.9), 0.06, 910); fx(tWhyW + 0.2, S.question(), 0.03, 250)
fx(tLife - 0.15, S.blip(660), 0.03, 700); fx(tInst - 0.05, S.whoosh(0.3, 600, 3000), 0.02, 900); fx(tInst + 0.3, S.blip(880), 0.03, 1120)
fx(tNameW, S.ding(), 0.025, 1120); fx(tTake, S.whoosh(0.55, 400, 3500), 0.03, 1300); fx(tTake + 0.6, GM.clack(500), 0.05, 1500); fx(tTake + 0.6, boom(52, 0.7, 0.25), 0.04, 1500); fx(tTake + 0.5, S.question(), 0.03, 1090)

# ---------- h11: 마르크스의 돋보기 ----------
tMx = At('h11', ['칼', '마르', '철학'], 0.1); tGaze = At('h11', '시선', 0.2); tLook = At('h11', ['들여다', '들여'], 0.32); tMiya = At('h11', ['미야자키', '미아', '미야'], 0.4); tYear = At('h11', ['2001', '이천', '2천'], 0.5)
tBub = At('h11', '거품', 0.56); tBurst = At('h11', '붕괴', 0.63); tSat = At('h11', '풍자', 0.86); tRev = At('h11', ['드러', '그대로'], 0.93)
for i in range(4): fx(tMx - 0.2 + i * 0.16, S.step(), 0.035, 100 + i * 120)
P(tMx + 0.25, 600, 0.03, 520); fx(tGaze - 0.1, S.whoosh(0.3, 500, 2800), 0.02, 620); fx(tGaze + 0.2, S.ding(), 0.02, 700); fx(tLook, S.whoosh(0.5, 300, 2200), 0.022, 1100); fx(tLook + 0.5, tone(880, 0.6, 0.2, 0.01), 0.006, 1420)
P(tMiya, 700, 0.03, 760); P(tYear, 820, 0.03, 760); fx(tBub, S.boing(300, 640, 0.3), 0.022, 930); P(tBurst, 1400, 0.05, 930); fx(tBurst + 0.05, S.hurt(), 0.022, 930)
fx(tSat, drum(62, 1.2), 0.07, 960); fx(tSat, S.stamp(), 0.035, 960); fx(tRev - 0.1, S.whoosh(0.7, 200, 1800), 0.035, 1420); fx(T1('h11') + 0.1, boom(42, 1.2, 0.4), 0.06, 1420)      # 낮은 쿵은 말이 끝난 뒤에

# ---------- h12: 붓글씨 제목 ----------
fx(tTitle + 0.35, drum(66, 1.3), 0.14); fx(tTitle + 0.95, drum(58, 1.6), 0.17); fx(tTitle + 0.95, S.whoosh(0.3, 300, 2500), 0.03); fx(tTitle + 1.9, S.stamp(), 0.06, 1500)


# ================= 2~5장(전체 편) =================
if 'd12' in L:
    def steps(t0, n, dt=0.3, g=0.03, x0=400, dx=60):
        for i in range(n): fx(t0 + i * dt, S.step(), g, x0 + i * dx)
    def coins(t0, n, dt=0.22, g=0.016, x=1200):
        for i in range(n): fx(t0 + i * dt, S.coin(), g, x)
    def bb(t, x=300, f=220): fx(t, buzz(f, 0.07), 0.016, x); fx(t + 0.1, buzz(f, 0.07), 0.016, x)      # 삐빅(알림)
    def xx(t, x=960): fx(t, S.strike(0.22), 0.035, x); fx(t + 0.05, S.strike(0.22), 0.035, x); fx(t + 0.02, buzz(110, 0.14), 0.02, x)      # X
    def chap(lid): fx(T0(lid) + 0.14, drum(64, 1.2), 0.13); fx(T0(lid) + 0.14, S.stamp(), 0.04)
    for c in ('a0', 'b0', 'c0', 'd0'): chap(c)
    # ---- 배경음 ----
    tA0, tB0, tC0, tD0, tEnd = T0('a0'), T0('b0'), T0('c0'), T0('d0'), T1('d12')
    tCrack = At('c9', ['깨부', '잔인'], 0.7); tPk = At('d3', ['송별', '카드'], 0.32); tMirNo = At('b15', ['기억'], 0.9)
    M.bed(B + 'work.wav', tA0 + 0.2, tB0 + 0.1, g=0.46, fin=0.6, fout=0.8, off=3.0)
    M.bed(B + 'cold.wav', tB0 + 0.3, tC0 + 0.1, g=0.50, fin=0.8, fout=0.8, off=4.0)
    M.bed_gain(tMirNo + 0.6, T0('b16') - 0.1, 0.15, 0.3)      # 거울 컷: 거의 무음(형광등 소리만)
    M.bed(B + 'gold.wav', tC0 + 0.3, tCrack + 0.05, g=0.48, fin=0.8, fout=0.05, off=3.0)
    M.bed(B + 'drone.wav', tCrack + 0.1, tPk + 0.3, g=0.46, fin=0.3, fout=1.2, off=30.0)
    M.bed(B + 'piano.wav', tPk - 0.2, tEnd, g=0.34, fin=1.0, fout=2.0, off=2.0)

    # ---- 제1장: 수직 단면 ----
    tNot = At('a2', ['아닙', '아닌'], 0.3); tPyr = At('a2', ['피라미드', '피라', '자본주의'], 0.82)
    fx(T0('a1') - 0.1, S.whoosh(0.5, 300, 2000), 0.025); fx(tNot - 0.3, S.whoosh(1.0, 400, 3200), 0.03); fx(tNot - 0.2, tone(660, 1.0, 0.5, 0.3), 0.006)
    for i in range(3): P(tPyr - 0.1 + i * 0.13, 520 + 130 * i, 0.03, 1700)
    for lid, f in (('a3', 196), ('a6', 262), ('a7', 330)): fx(T0(lid) - 0.35, S.whoosh(0.7, 300, 2200), 0.03); fx(T0(lid) + 0.55, S.ding(), 0.02, 200); fx(T0(lid) + 0.5, boom(54, 0.5, 0.18), 0.03)
    t = T0('a3') + 0.6
    while t < T0('a6') - 0.5: fx(t, S.rustle(0.4), 0.014, 400); fx(t + 0.17, S.step(), 0.012, 900); fx(t + 0.34, S.step(), 0.012, 1200); t += 0.5      # 화덕 타는 소리 + 발소리
    tSun = At('a4', ['햇빛', '해빛'], 0.03); tArm = At('a4', ['가마', '팔이'], 0.3); tSoot = At('a4', ['숯', '까만'], 0.52); tBody = At('a5', '육체', 0.3)
    P(tSun, 500, 0.03, 1560); xx(tSun + 0.25, 1560); P(tArm - 0.15, 620, 0.03, 985); P(tArm, 700, 0.025, 985); P(tSoot, 780, 0.025, 985); bb(tBody, 200)
    tWash = At('a6', ['씻어', '오물'], 0.38); tMood = At('a6', '비위', 0.52); tEmo = At('a6', '감정', 0.68)
    for i in range(6): fx(tWash + i * 0.24, S.strike(0.18), 0.018, 700); 
    fx(tWash, S.slosh(0.4), 0.02, 960); fx(tMood, S.land(), 0.03, 1350); P(tEmo, 880, 0.03, 1290); P(tEmo + 0.14, 980, 0.03, 1410); bb(tEmo + 0.3, 200)
    tChan = At('a8', ['샹들', '서양'], 0.22); tGold = At('a8', ['금은', '보화', '그문'], 0.42); tPent = At('a8', '펜트', 0.58); tCap = At('a8', ['자본가', '자본과'], 0.74)
    fx(tChan - 0.1, S.sparkle(6, 0.5), 0.022, 960); coins(tGold, 3, 0.14, 0.02, 1290); fx(tPent - 0.1, S.land(), 0.03, 960); bb(tCap, 200); fx(tCap, S.ding(), 0.02, 1215)
    # 규칙
    tGive = At('a9', ['건넨', '건낸'], 0.45); tWork = At('a10', '일하지', 0.2); tAni = At('a10', '동물', 0.62); tUse = At('a12', '쓸모', 0.28); tProve = At('a12', ['증명', '못하면'], 0.42); tHuman = At('a12', '인간', 0.62)
    fx(tGive - 0.3, S.whoosh(0.4, 400, 2600), 0.03, 1500); fx(tGive + 0.3, S.flip(), 0.04, 1010); P(At('a9', ['단', '하나'], 0.86), 700, 0.03, 1010); P(tWork - 0.1, 600, 0.03, 840)
    fx(tAni, S.ghost(0.9), 0.03, 1470); fx(T1('a10') + 0.05, boom(46, 1.0, 0.3), 0.05, 1470); bb(tAni + 0.35, 300, 180)
    fx(T0('a11') - 0.1, S.whoosh(0.6, 300, 2600), 0.03); fx(T0('a11') + 0.35, S.flip(), 0.04, 1010); fx(T0('a11') + 0.3, S.question(), 0.03, 420)
    for i in range(3): P(tUse - 0.2 + i * 0.12, 600 + 90 * i, 0.03, 920 + i * 330)
    fx(tProve, S.gauge(0.5, 0.0), 0.02, 1580); fx(tHuman, S.stamp(), 0.06, 1580); fx(tHuman + 0.02, buzz(110, 0.16), 0.022, 1580)
    # 일하게 해 주세요
    tBeg = At('a13', ['일하게', '여기서'], 0.38); tBow = At('a13', ['빌고', '필고', '빌'], 0.58); tPrice = At('a13', '대가', 0.68); tName = At('a13', '이름', 0.78); tHand = At('a13', ['넘깁', '넘겨', '계약서'], 0.9)
    steps(S0('snbeg') + 0.3, 5, 0.3, 0.03, 100, 100); P(tBeg, 700, 0.03, 680); fx(tBow, S.land(), 0.03, 560); fx(tPrice - 0.25, S.rustle(0.3), 0.04, 1200); fx(tPrice, S.whoosh(0.3, 400, 2400), 0.02, 1100); P(tName - 0.2, 880, 0.03, 680)
    fx(tHand, S.whoosh(0.5, 500, 3200), 0.025, 850); fx(tHand + 0.6, S.stamp(), 0.06, 1010); fx(T1('a13') + 0.05, boom(52, 0.7, 0.22), 0.045, 1010)

    # ---- 제2장: 노동 소외 ----
    tYear = At('b1', ['1844', '천팔백', '1천'], 0.16); tBook = At('b1', ['경제학', '수고'], 0.26); tSys = At('b1', ['자본주의', '시스템'], 0.42); tBreak = At('b1', '망가', 0.56); tAli = At('b1', ['노동', '소외'], 0.78)
    P(S0('snali') + 0.45, 560, 0.03, 430); P(tYear, 760, 0.03, 900); fx(tBook - 0.1, S.flip(), 0.04, 900)
    for i in range(6): fx(tSys + i * 0.12, S.tick(700), 0.012, 1420)
    fx(tBreak, S.hurt(), 0.022, 1460); fx(tAli, drum(62, 1.2), 0.07, 1340); fx(tAli, S.stamp(), 0.035, 1340)
    tWorkB = At('b3', ['일을', '인간이'], 0.06); tReal = At('b3', '실현', 0.2); tNotB = At('b3', '아니라', 0.3); tMach = At('b3', ['거대한', '기계'], 0.4); tSwap = At('b3', '대체', 0.5); tPart = At('b3', ['부속', '부소'], 0.6); tSelf = At('b3', ['자기', '자신'], 0.76); tCut = At('b3', '단절', 0.86)
    fx(T0('b3') - 0.3, S.whoosh(0.4, 400, 2600), 0.025); P(tWorkB - 0.1, 620, 0.03, 700); fx(tReal, S.coin(), 0.02, 790); xx(tNotB, 700); P(tMach - 0.15, 560, 0.03, 1450)
    for i in range(8): fx(tMach + i * 0.14, S.tick(600), 0.011, 1450)
    fx(tSwap, GM.clack(600), 0.04, 1450); fx(tPart, GM.clack(480), 0.04, 1450); fx(tPart + 0.3, S.blip(990), 0.025, 1450); P(tSelf - 0.1, 700, 0.025, 1130); fx(tCut, S.strike(0.2), 0.04, 1150); fx(tCut + 0.03, buzz(140, 0.12), 0.02, 1150)
    # 메커니즘
    tTake = At('b4', ['이름', '빼앗'], 0.2); tEq = At('b4', ['바로', '노동'], 0.52); tMeta = At('b4', ['은유', '완벽'], 0.86)
    P(tTake - 0.15, 600, 0.03, 560); P(tEq, 740, 0.03, 960); P(tEq + 0.15, 840, 0.03, 1360); fx(tMeta, S.stamp(), 0.05, 960)
    tRealN = At('b5', ['진짜', '이름'], 0.14); tOut = At('b5', ['일', '밖의'], 0.3); tRem = At('b5', '기억', 0.46); tLeave = At('b5', '떠나', 0.86)
    fx(T0('b5') - 0.3, S.whoosh(0.4, 400, 2400), 0.025); fx(tRealN - 0.1, S.sparkle(5, 0.4), 0.02, 620); P(tOut - 0.1, 640, 0.03, 900); fx(tRem, S.ding(), 0.025, 1625); steps(tLeave - 0.1, 4, 0.28, 0.02, 700, 180)
    tForget = At('b6', '잊고', 0.12); tCode = At('b6', ['직무', '코드'], 0.3); tSysB = At('b6', '시스템', 0.56); tPerm = At('b6', ['영구', '연구'], 0.72)
    fx(tForget, S.low(160, 1.0), 0.025, 620); bb(tCode + 0.2, 300); fx(tSysB + 0.15, boom(60, 0.5, 0.18), 0.05, 1625); fx(tSysB + 0.15, GM.clack(300), 0.05, 1625); fx(tSysB + 0.42, GM.clack(900), 0.035, 1625); fx(tPerm, S.stamp(), 0.06, 1625); bb(tPerm + 0.15, 300, 180)
    # 강의 주인 → 관리자
    tHaku = At('b7', ['하쿠', '완성'], 0.6); tGod = At('b8', ['강을', '다스'], 0.3); tNm = At('b8', ['니기', '코하쿠'], 0.6)
    fx(tHaku, S.low(196, 1.0), 0.02, 620); fx(T0('b8') - 0.35, S.whoosh(0.6, 300, 3000), 0.03); fx(T0('b8') - 0.1, S.slosh(0.5), 0.02, 960); fx(T0('b8') + 0.9, S.slosh(0.5), 0.014, 1300); fx(tGod, S.ding(), 0.022, 620); fx(tNm - 0.15, S.pop(620), 0.03, 1180)
    tFill = At('b9', ['메워', '매워'], 0.22); tLost = At('b9', ['갈', '잃자'], 0.36); tIn = At('b9', ['밑으로', '들어'], 0.58); tFg = At('b9', '잊어', 0.88)
    for i, d in enumerate((0, 0.18, 0.34, 0.5)): fx(tFill + d + 0.28, boom(50, 0.6, 0.2), 0.042, [330, 760, 1250, 1660][i]); fx(tFill + d + 0.28, S.land(), 0.03, [330, 760, 1250, 1660][i])
    fx(tFill - 0.05, S.whoosh(0.5, 300, 1800), 0.025); steps(tIn, 5, 0.26, 0.022, 700, 220); fx(tFg, S.strike(0.4), 0.03, 1180); fx(tFg + 0.5, buzz(140, 0.12), 0.02, 1180)
    tMid = At('b11', ['중간', '관리자'], 0.3); tErr = At('b11', ['더러운', '심부름'], 0.52); tDog = At('b11', '충견', 0.8)
    fx(T0('b10') - 0.3, S.whoosh(0.4, 300, 2200), 0.025); P(T0('b10') + 0.15, 560, 0.03, 1380); bb(T0('b10') + 0.4, 1380, 180); fx(T0('b10') + 0.3, S.question(), 0.03, 770)
    bb(tMid, 1380); steps(tErr, 6, 0.16, 0.022, 560, 20); fx(tErr, S.rustle(0.4), 0.03, 620); bb(tErr + 0.4, 1380, 180); fx(tDog - 0.1, S.whoosh(0.25, 600, 3500), 0.03, 800); fx(tDog + 0.12, GM.clack(400), 0.04, 700); fx(tDog + 0.32, S.stamp(), 0.06, 1380)
    # 명함
    tCard = At('b12', ['명함', '명암'], 0.5); tK = [At('b13', '김', 0.02), At('b13', '박', 0.38), At('b13', ['이', '팀장'], 0.72)]; tNat = At('b14', '자연', 0.72)
    fx(min(tCard, tK[0]) - 0.05, S.flip(), 0.04, 880)
    for i in range(3): fx(tK[i], S.flip(), 0.04, 880 + i * 350); P(tK[i] + 0.05, 620 + 100 * i, 0.025, 880 + i * 350)
    fx(tNat, S.stamp(), 0.05, 1230); fx(tNat + 0.3, S.ding(), 0.02, 1230)
    # 거울
    tHome = At('b15', ['퇴근', '집에'], 0.14); tWk = At('b15', '주말', 0.34); tOff = At('b15', ['떼어', '직급'], 0.5); tWho = At('b15', '누구', 0.7); tLike = At('b15', '좋아', 0.8)
    fx(S0('snmir') + 0.15, GM.clack(300), 0.04, 100); steps(S0('snmir') + 0.4, 5, 0.3, 0.026, 100, 100); fx(tWk, S.flip(), 0.04, 640); fx(tOff - 0.25, S.rustle(0.4), 0.04, 600); fx(tOff + 0.35, GM.clack(700), 0.03, 925)
    fx(tWho - 0.1, S.ghost(1.2), 0.03, 1420); fx(tLike - 0.1, S.question(), 0.022, 800)
    t = tMirNo + 0.3
    while t < T0('b16') - 0.2: fx(t, S.hum(0.5), 0.012, 960); fx(t + 0.23, buzz(100, 0.05), 0.006, 960); t += 0.45      # 형광등 지직
    fx(T1('b15') + 0.15, boom(44, 1.1, 0.35), 0.04, 1420)
    tSign = At('b16', ['사인', '계약서'], 0.4); tFgB = At('b16', '잊어', 0.62)
    fx(tSign - 0.5, S.rustle(0.3), 0.035, 980); fx(tSign - 0.1, S.scribble(0.8), 0.03, 980); bb(tFgB - 0.15, 520); fx(tFgB, S.gauge(0.62, 0.3), 0.018, 520)

    # ---- 제3장: 얼굴 없는 손님 ----
    tBe = At('c1', ['존재', '기괴'], 0.5); fx(S0('snbl') + 0.3, S.ghost(1.5), 0.03, 1080); fx(tBe, S.low(140, 1.2), 0.022, 1080)
    fx(T0('c2') - 0.2, S.pop(560), 0.03, 1560)
    for k, fb in ((['얼굴'], 0.26), (['이름도', '이름'], 0.52), (['정체성', '정체'], 0.64), (['목소리'], 0.84)): tt = At('c2', k, fb); fx(tt, buzz(180, 0.08), 0.016, 1560); fx(tt + 0.08, S.strike(0.16), 0.02, 1560)
    tStaff = At('c3', '직원', 0.3); tEat = At('c3', ['삼켜', '집어'], 0.52); tBor = At('c3', '빌려', 0.8)
    P(tStaff - 0.2, 700, 0.03, 560); P(tStaff, 820, 0.03, 700); fx(tEat, S.whoosh(0.6, 300, 3000), 0.035, 800); fx(tEat + 0.12, S.whoosh(0.6, 300, 3000), 0.03, 900); fx(tEat + 0.6, boom(54, 0.5, 0.18), 0.04, 1080); fx(tBor + 0.1, S.pop(600), 0.03, 780)
    tAtt = At('c4', '관심', 0.3); tPalm = At('c4', '손바닥', 0.56); tGoldC = At('c4', ['사금', '쏟아'], 0.7)
    fx(tAtt, S.question(), 0.022, 1190); fx(tPalm - 0.2, S.whoosh(0.3, 500, 3000), 0.02, 1400); fx(tPalm, S.sparkle(6, 0.5), 0.022, 1400); coins(tGoldC, 9, 0.24, 0.015, 1250)
    for i in range(3): P(T0('c5') - 0.2 + i * 0.1, 560 + 80 * i, 0.028, 640 + i * 130)
    tSmell = At('c6', '냄새', 0.1); tIgn = At('c6', '무시', 0.22); tThrow = At('c6', ['금을', '뿌리'], 0.46); tBowC = At('c6', ['엎드려', '바닥'], 0.62); tFlat = At('c6', '아부', 0.76); tFood = At('c6', ['음식', '바칩'], 0.88)
    fx(tSmell, S.low(140, 0.6), 0.02, 250); fx(tIgn, buzz(110, 0.14), 0.016, 770); fx(tThrow - 0.1, S.whoosh(0.4, 500, 3500), 0.025, 1300); coins(tThrow, 8, 0.15, 0.016, 1150); steps(tThrow, 6, 0.13, 0.02, 650, 60)
    for i in range(3): fx(tBowC + i * 0.1, S.land(), 0.03, 800 + i * 180); P(tFood + i * 0.12, 880 + 90 * i, 0.025, 900 + i * 180)
    P(tFlat, 700, 0.025, 1080)
    tFet = At('c7', ['화폐', '물신'], 0.5); fx(tFet, S.flip(), 0.035); fx(tFet + 0.25, S.sparkle(6, 0.6), 0.02, 1100); fx(T1('c7') + 0.08, drum(62, 1.2), 0.07); fx(T1('c7') + 0.08, S.stamp(), 0.035)      # 쿵은 말이 끝난 뒤에(말 위에서 웅웅댐)
    fx(T0('c8') - 0.3, S.whoosh(0.4, 300, 2200), 0.025); fx(At('c8', '비어', 0.26), S.low(150, 1.0), 0.02, 820)
    for k, fb, f in (('돈', 0.4, 700), ('스펙', 0.47, 820), ('인정', 0.58, 940)): tt = At('c8', [k + '과', k] if k == '돈' else k, fb); P(tt, f, 0.028, 600); fx(tt + 0.35, S.coin(), 0.015, 820)
    P(At('c8', '공허', 0.84) - 0.2, 560, 0.03, 1450); bb(At('c8', '채우', 0.92), 1450, 160)
    # 흙먼지
    fx(tCrack, glass(3, 0.7), 0.06, 560); fx(T1('c9') + 0.05, boom(46, 1.0, 0.3), 0.045, 560); fx(T0('c10') - 0.2, S.whoosh(0.6, 300, 2400), 0.028)
    tMad = At('c10', ['미치게', '모두'], 0.2); tOutC = At('c10', ['밖으로', '시스템'], 0.56); tDirt = At('c10', ['흙먼지', '한', '흙'], 0.8)
    coins(tMad - 0.2, 4, 0.2, 0.014, 560); steps(tOutC - 0.6, 5, 0.3, 0.022, 800, 150); fx(tOutC, S.whoosh(0.8, 200, 1500), 0.025, 1300); fx(tDirt, S.rustle(0.9), 0.05, 1450); fx(tDirt + 0.2, S.pour(1.2), 0.02, 1450)
    tOnly = At('c11', ['돈으로', '오직'], 0.3); tMir = At('c11', ['신기루', '허무'], 0.6); tCutC = At('c11', ['컷', '단'], 0.8)
    coins(tOnly - 0.2, 3, 0.15, 0.014, 800); fx(tMir - 0.2, S.rustle(0.9), 0.04, 700); fx(tMir + 0.3, S.stamp(), 0.045, 560); fx(tCutC, GM.clack(800), 0.03); fx(tCutC + 0.12, GM.clack(700), 0.03)

    # ---- 제4장: 주머니 속의 이름 ----
    tHk = At('d1', ['하쿠', '학후'], 0.2); tEaten = At('d1', '먹히', 0.34); tGao = At('d1', ['가오', '가우', '가온'], 0.46); tMon = At('d1', '괴물', 0.58); tOutD = At('d1', ['빠져', '온천장'], 0.8)
    P(tHk - 0.15, 520, 0.03, 360); fx(tEaten, buzz(140, 0.12), 0.016, 360); P(tGao - 0.15, 440, 0.03, 1560); fx(tMon, S.ghost(0.6), 0.022, 1560); fx(tOutD - 0.2, S.ding(), 0.03, 960); fx(tOutD, S.sparkle(6, 0.6), 0.02, 960); steps(tOutD - 0.2, 4, 0.3, 0.02, 960, 0)
    tMagic = At('d2', '마법', 0.3); tPower = At('d2', '초능력', 0.5); tNotD = At('d2', ['아닙', '아닌'], 0.88)
    fx(tMagic - 0.1, S.flip(), 0.04, 560); fx(tMagic, S.sparkle(5, 0.4), 0.02, 560); fx(tPower - 0.1, S.flip(), 0.04, 1360); fx(tPower, S.blip(1200), 0.022, 1360); xx(tNotD, 960)
    tOld = At('d3', ['옛날', '옷'], 0.16); tPocket = At('d3', '주머니', 0.24); tFriends = At('d3', '친구', 0.46); tText = At('d3', ['치히로', '치희로', '잘'], 0.58); tNever = At('d3', '잊지', 0.88)
    fx(tOld - 0.2, S.rustle(0.4), 0.04, 520); P(tPocket, 760, 0.028, 605); fx(tPk - 0.2, S.whoosh(0.6, 400, 2800), 0.022, 900); fx(tPk + 0.5, S.ding(), 0.028, 1250); fx(tPk + 0.6, S.sparkle(6, 0.6), 0.018, 1250)
    P(tFriends, 880, 0.022, 1250); fx(tText - 0.1, tone(880, 1.0, 0.3, 0.01), 0.008, 1250); fx(tNever, glass(5, 0.4), 0.03, 200); fx(T1('d3') + 0.1, S.item(), 0.035, 300)
    tQuit = At('d4', ['때려', '회사를'], 0.34); tIrr = At('d4', '무책임', 0.68); tNot4 = At('d4', ['아닙', '아닌'], 0.92)
    fx(tQuit - 0.3, S.pop(520), 0.03, 1500); fx(tQuit, buzz(300, 0.25), 0.014, 1500); P(tQuit + 0.05, 700, 0.025, 1040); fx(tIrr, S.stamp(), 0.05, 1040); xx(tNot4, 1040)
    tTmr = At('d5', '내일', 0.2); tGo = At('d5', '출근', 0.42); tCoal = At('d5', '석탄', 0.62); tEatD = At('d5', '먹고', 0.84)
    fx(T0('d5') - 0.3, S.whoosh(0.5, 300, 2600), 0.025)
    for i in range(4): fx(tTmr + i * 0.14, tone(1760, 0.08, 0.05, 0.004), 0.008, 520)
    steps(tGo - 0.2, 7, 0.3, 0.022, 560, 70); fx(tCoal - 0.1, S.land(), 0.03, 800); fx(tEatD, S.coin(), 0.02, 950); fx(tEatD + 0.25, S.ding(), 0.02, 950)
    tCloth = At('d6', ['옷을', '직급'], 0.14); tWear = At('d6', '입고', 0.3); tSkin = At('d6', '피부', 0.56); tStick = At('d6', ['달라붙', '달라'], 0.66); tDiff = At('d6', ['완전히', '다른'], 0.86)
    P(tCloth - 0.1, 600, 0.03, 380); P(tWear - 0.1, 700, 0.03, 500); fx(tWear + 0.5, S.rustle(0.4), 0.045, 500); fx(tWear + 0.95, GM.clack(700), 0.03, 640); P(tSkin - 0.2, 560, 0.03, 1420); fx(tStick, S.strike(0.5), 0.03, 1420); fx(tStick + 0.4, S.strike(0.5), 0.03, 1420); fx(tStick + 0.1, buzz(140, 0.12), 0.016, 1420)
    fx(tDiff, S.stamp(), 0.055); fx(tDiff, drum(66, 0.9), 0.05)
    tCon = At('d7', ['계약서', '내밀'], 0.2); tNoRef = At('d7', '거부', 0.42); tMop = At('d7', ['바닥', '성실'], 0.66); tWashD = At('d7', ['씻겨', '오물'], 0.84)
    fx(tCon - 0.2, S.rustle(0.3), 0.04, 1180); P(tNoRef, 760, 0.028, 620)
    for i in range(5): fx(tMop + i * 0.24, S.strike(0.2), 0.02, 700)
    fx(tWashD, S.slosh(0.5), 0.022, 1050); fx(tWashD + 0.6, S.sparkle(5, 0.5), 0.018, 1050)
    tSay = At('d8', '나는', 0.3); tChi = At('d8', ['치히로', '치의'], 0.5); tLine = At('d8', ['마지막', '선만'], 0.66); tKeep = At('d8', '넘겨', 0.88)
    P(tSay, 600, 0.03, 700); fx(tChi - 0.2, S.ding(), 0.022, 540); fx(tLine - 0.2, S.whoosh(0.4, 300, 1800), 0.022, 1010); fx(tLine, tone(220, 1.2, 0.4, 0.02), 0.014, 1010); xx(tKeep, 1400); fx(T1('d8') + 0.1, boom(48, 0.9, 0.28), 0.045, 1010)
    for i, (k, fb) in enumerate(((['직장'], 0.02), (['직급'], 0.14), (['연봉'], 0.26), (['부모'], 0.5), (['배우자', '배우'], 0.6))): P(At('d9', k, fb), 520 + 60 * i, 0.028, 700 if i % 2 == 0 else 1230)
    tOutW = At('d9', ['괄호', '밖으로'], 0.8); fx(tOutW - 0.1, S.whoosh(0.6, 300, 2500), 0.028); fx(tOutW + 0.5, GM.clack(500), 0.03)
    tPocketD = At('d10', '주머니', 0.16); tCardD = At('d10', '카드', 0.72); fx(tPocketD, S.sparkle(5, 0.5), 0.018, 1020); fx(tCardD - 0.2, S.whoosh(0.5, 400, 2600), 0.02, 1200); fx(tCardD + 0.5, S.ding(), 0.024, 1420)
    tToday = At('d11', '오늘', 0.02); tNameD = At('d11', ['이름으로', '이름'], 0.32); tOr = At('d11', '아니면', 0.5); tSenD = At('d11', ['센으로', '센'], 0.8)
    P(tToday, 620, 0.025, 960); fx(tNameD - 0.2, S.flip(), 0.035, 1080); fx(tOr, S.question(), 0.022, 1330); fx(tSenD - 0.2, S.flip(), 0.035, 1560); bb(tSenD, 1560)
    fx(T0('d12') + 0.5, drum(70, 1.0), 0.05); fx(T0('d12') + 1.3, S.flip(), 0.03, 520); steps(T0('d12') + 0.3, 8, 0.5, 0.012, 900, 30)

pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.55, margin=11.0, max_cut=8.0, stems=O + 'stems.npz')
print('mix', round(DUR, 1), 'peak', round(pk, 3)); print('말 여유(시작 초, 여유 dB, 더 낮춘 dB):', [m for m in M.margin_log if m[2] > 0.05])
