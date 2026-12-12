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

pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.55, margin=11.0, max_cut=8.0, stems=O + 'stems.npz')
print('mix', round(DUR, 1), 'peak', round(pk, 3)); print('말 여유(시작 초, 여유 dB, 더 낮춘 dB):', [m for m in M.margin_log if m[2] > 0.05])
