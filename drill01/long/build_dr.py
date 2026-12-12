"""드릴 편 1막: 목소리 + 효과음(모두 직접 합성) + 배경음(Lyria, bgm_dr.py) → /home/claude/work/dr/mix.wav
소리 설계: 차가운 쪽(경고창)은 낮은 드론 + 삑 · 틱, 뜨거운 쪽은 달리는 록. 록은 '뚝'(레코드 긁는 소리)에서 끊기고, 소파 장면에선 같은 곡이 TV 스피커처럼 작게 새어 나온다.
책을 펼치는 순간 묵직한 한 방(합성 오케스트라 히트), 제목 카드는 북 두 번. 낱말 위의 소리는 짧고 작게, 큰 소리는 말 사이에. 끝나면 mask_dr.py · qa_dr.py · zw/qa/ear.py mix."""
import json, os, sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE); sys.path.insert(0, '../../zw')
import gf_sfx as S, gfx_mix as GM
SR = 44100; O = '/home/claude/work/dr/'; B = O + 'bgm/'
TL = json.load(open('timeline_dr.json')); L = {l['id']: l for l in TL['lines']}; DUR = TL['duration']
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

# ---------- 배경음 ----------
tHot = S0('dzhot'); tSofa = S0('dzsofa'); tBut = T0('h10'); tCards = S0('dzcards'); tTitle = S0('dztitle')
if not os.path.exists(B + 'hot_tv.wav'):      # TV 스피커에서 새어 나오는 소리(가운데 대역만)
    w, sr = sf.read(B + 'hot.wav', dtype='float64'); sf.write(B + 'hot_tv.wav', np.stack([GM._bp(w[:, 0], 500, 2800), GM._bp(w[:, 1], 500, 2800)], 1) * 0.9, sr)
M.bed(B + 'cold.wav', 0.0, tHot, g=0.52, fin=0.6, fout=0.04, off=6.0)
M.bed(B + 'hot.wav', tHot, tSofa - 0.02, g=0.40, fin=0.02, fout=0.03, off=0.3)
M.bed(B + 'hot_tv.wav', tSofa + 0.5, tBut + 0.05, g=0.075, fin=0.3, fout=0.05, off=0.3 + (tSofa - tHot) + 0.5)
M.bed_gain(T0('h6') + 2.4, T0('h6') + 4.6, 0.72, 0.3)      # '던지면서 영 퍼센트를' 구간은 반주를 조금 낮춘다
M.bed(B + 'doc.wav', tBut + 0.3, tTitle + 0.3, g=0.44, fin=1.5, fout=0.6, off=2.0)

# ---------- h1~h4: 우주의 경고창 · 선택지 · 상식선 ----------
tApp = At('h1', '나타나', 0.55); tCold = At('h1', '차갑게', 0.72); tProb = At('h2', '확률', 0.28); tZero = At('h2', ['0%', '영', '퍼센', '0'], 0.45); tDone = At('h2', '계산', 0.68)
tMenu = T0('h3') - 0.3; tPlan = At('h3', '작전', 0.45); tRet = At('h3', '퇴각', 0.78); tTitleW = At('h4', ['천원', '그렌', '천'], 0.1); tLine = At('h4', '선을', 0.6); tCross = At('h4', ['넘습', '넘'], 0.85); tLand = tCross + 0.42
fx(tApp - 0.2, S.whoosh(0.3, 200, 1400), 0.05, 1220); fx(tApp + 0.06, boom(50, 1.0, 0.3), 0.10, 1220); fx(tApp + 0.06, S.stamp(), 0.05, 1220); fx(tApp + 0.1, S.bang(), 0.03, 440)
fx(tCold, S.sparkle(7, 0.9), 0.022, 1220)
for i in range(int((tZero - tProb) / 0.09)): fx(tProb + i * 0.09, S.tick(1100 + 30 * (i % 5)), 0.012, 1220)
fx(tZero, boom(46, 0.8, 0.2), 0.045, 1220); fx(tZero, S.stamp(), 0.06, 1220); fx(tZero + 0.25, S.hurt(), 0.03, 440)
fx(tDone, S.letters(6, 0.07, 600), 0.02, 900); fx(T1('h2') + 0.12, S.blip(440), 0.03, 1220)
fx(tMenu - 0.1, S.whoosh(0.35, 400, 2500), 0.03, 1500); P(tMenu + 0.15, 620, 0.04, 1230); fx(tPlan - 0.12, S.blip(880), 0.035, 1100); fx(tRet - 0.06, S.blip(660), 0.035, 1100)
P(tTitleW - 0.1, 760, 0.035, 300); fx(tLine - 0.2, S.strike(0.3), 0.03, 640); P(tLine + 0.1, 880, 0.03, 640)
fx(tCross - 0.08, S.boing(), 0.05, 600); fx(tLand, S.land(), 0.07, 800); fx(tLand, S.stamp(), 0.03, 800); fx(tLand + 0.02, S.strike(0.22), 0.03, 1230); fx(tLand + 0.08, S.strike(0.22), 0.03, 1230)
fx(tLand + 0.2, S.whoosh(0.5, 300, 1500), 0.03, 1230); fx(tLand + 0.72, GM.clack(700), 0.04, 1230); fx(T1('h4') + 0.05, GM.rumble(0.5), 0.06)

# ---------- h5~h6: 열혈 ----------
tKick = At('h5', ['걷어', '거더', '걷'], 0.12) + 0.3; tImp = At('h5', '불가능', 0.4); tPoss = At('h5', ['가능하게', '하게'], 0.56); tWay = At('h5', '방식', 0.86)
tGal = At('h6', '은하', 0.25); tShur = At('h6', '수리검', 0.38); tThrow = At('h6', ['던지', '집어'], 0.48); tHit = tThrow + 0.34; tZeroP = At('h6', ['0%', '영', '퍼센', '0'], 0.66); tDrill = At('h6', '드릴', 0.76); tGo = At('h6', ['뚫어', '뚫'], 0.86); tThru = tGo + 0.3; tNum = tThru + 0.55; tBoom = tThru + 1.05
fx(tHot, boom(55, 1.0, 0.4), 0.10); fx(tHot, S.whoosh(0.4, 300, 4000), 0.05)
fx(tKick - 0.14, S.whoosh(0.2, 300, 2500), 0.04, 700); fx(tKick + 0.03, S.stamp(), 0.07, 760); P(tKick + 0.03, 420, 0.05, 760); fx(tKick + 0.1, S.whistle(0.45), 0.035, 1500); fx(tKick + 0.63, S.ding(), 0.035, 1840)
fx(tImp - 0.1, S.stamp(), 0.05, 1340); fx(tPoss - 0.1, S.whoosh(0.2, 300, 2500), 0.04, 760); fx(tPoss + 0.14, S.stamp(), 0.06, 1170); fx(tPoss + 0.2, S.whistle(0.35), 0.025, 1400); fx(tPoss + 0.55, S.coin(), 0.04, 1340)
fx(tWay, boom(60, 0.8, 0.3), 0.07, 1340); fx(tWay, S.stamp(), 0.08, 1340)
P(T0('h6') + 0.05, 620, 0.035, 1480); fx(tGal - 0.35, S.sparkle(8, 0.6), 0.03, 1000); fx(tGal + 0.05, S.coin(), 0.04, 860)
for i in range(3): fx(tShur + i * 0.16, S.whoosh(0.16, 500 + i * 300, 3000 + i * 800), 0.03, 420)
fx(tThrow, S.whoosh(0.34, 300, 3500), 0.045, 1100); fx(tHit, glass(2, 0.4), 0.026, 1480); fx(tHit, S.stamp(), 0.028, 1480); fx(tZeroP, S.bang(), 0.016, 1350)      # '영 퍼센트' 바로 앞뒤라 작게(믹스에서 '정수리'로 들린 일이 있다)
fx(tDrill - 0.2, S.equip(), 0.04, 760); fx(tDrill - 0.05, whirr(max(0.3, tGo - tDrill + 0.05)), 0.035, 760); fx(tGo - 0.05, S.whoosh(0.4, 300, 4000), 0.07, 1000); fx(tGo - 0.05, whirr(0.4, 330, 520), 0.05, 1200)
fx(tThru, glass(3, 0.8), 0.09, 1480); fx(tThru, boom(50, 1.0, 0.35), 0.10, 1480); fx(tThru + 0.14, buzz(110), 0.045, 1480); fx(tThru + 0.34, buzz(98), 0.045, 1480)
fx(tNum, S.gauge(0.1, 1.0, 10), 0.04, 1480); fx(tNum + 0.4, S.coin(), 0.04, 1480); fx(tBoom, glass(5, 0.9), 0.08, 1480); fx(tBoom, boom(48, 0.9, 0.3), 0.08, 1480)

# ---------- h7~h10: 뚝 → 소파 → 책 ----------
fx(tSofa - 0.06, scratch(0.42), 0.10)
tSmirk = At('h7', '피식', 0.55); tSpirit = At('h8', ['기합', '기암', '기한', '만으로'], 0.32); tPhys = At('h8', '물리', 0.5); tChew = At('h8', '씹어', 0.64) + 0.15; tDumb = At('h8', '무식', 0.85)
tHype = At('h9', '뽕', 0.4); tRobot = At('h9', '로봇', 0.6); tOnly = At('h9', '생각', 0.84)
tNie = At('h10', '니체', 0.32); tBook = At('h10', '책을', 0.37); tOpen = At('h10', '펼쳐', 0.4) + 0.42; tBinge = At('h10', '정주행', 0.64); tChill = At('h10', ['등골', '등꼬', '등'], 0.75)
fx(tSofa + 0.8, crunch(1), 0.035, 800); fx(tSmirk, S.breath(0.22), 0.05, 800)
P(tSpirit, 520, 0.035, 470); fx(tSpirit + 0.03, S.bang(), 0.025, 470); P(tPhys, 700, 0.035, 1090); fx(tChew, crunch(2), 0.05, 1000); fx(tChew + 0.32, crunch(3), 0.045, 1100); fx(tDumb, S.question(), 0.04, 800)
fx(tHype, S.sparkle(6, 0.5), 0.03, 800); fx(tHype + 0.05, S.boing(360, 820, 0.2), 0.03, 800); P(tRobot - 0.1, 660, 0.035, 1130)
for i in range(5): fx(tRobot + 0.15 + i * 0.09, S.tick(900 + 60 * i), 0.012, 1130)
fx(tOnly, S.stamp(), 0.03, 1130)
fx(tBut - 0.02, GM.clack(300), 0.06, 200); fx(tNie, S.ding(), 0.03, 630); fx(tBook - 0.05, S.rustle(0.3), 0.035, 700); fx(tOpen - 0.14, S.flip(), 0.045, 760)
fx(tOpen, orch(2.2), 0.085, 760, 'hall'); fx(tBinge, S.sparkle(7, 0.9), 0.022, 760); fx(tChill, S.ghost(0.9), 0.035, 760); fx(tChill, tone(1760, 0.9, 0.3, 0.01), 0.008, 760)

# ---------- h11~h12: 카드 두 장 · 붓글씨 제목 ----------
tDumbC = At('h11', '무식', 0.06); tLaugh = At('h11', '웃어', 0.2); tNieC = At('h11', '니체', 0.48); tPerf = At('h11', '완벽', 0.82); tFilm = At('h11', '영상화', 0.9)
P(tDumbC, 620, 0.04, 500)
for i in range(3): fx(tLaugh + i * 0.22, S.blip(760 - i * 60), 0.022, 400 + i * 150)
P(tNieC, 700, 0.04, 1420); fx(tPerf, S.ding(), 0.04); fx(tPerf, S.stamp(), 0.04); fx(tFilm, S.stamp(), 0.07); fx(tFilm, boom(58, 0.7, 0.25), 0.06)
fx(tTitle + 0.35, drum(66, 1.3), 0.14); fx(tTitle + 1.0, drum(58, 1.6), 0.17); fx(tTitle + 1.0, S.whoosh(0.3, 300, 2500), 0.03); fx(tTitle + 1.7, S.stamp(), 0.06, 1500)

# ================= 전체 편(2장 ~ 엔딩) =================
if 'r13' in L:
    KIND = {'pop': lambda t, g, x: fx(t, S.pop(660), 0.04 * g, x), 'pop2': lambda t, g, x: fx(t, S.pop(880), 0.035 * g, x), 'stamp': lambda t, g, x: fx(t, S.stamp(), 0.055 * g, x), 'ding': lambda t, g, x: fx(t, S.ding(), 0.035 * g, x),
            'boom': lambda t, g, x: fx(t, boom(52, 0.9, 0.3), 0.07 * g, x), 'whoosh': lambda t, g, x: fx(t, S.whoosh(0.32, 300, 3000), 0.04 * g, x), 'coin': lambda t, g, x: fx(t, S.coin(), 0.04 * g, x), 'blip': lambda t, g, x: fx(t, S.blip(880), 0.03 * g, x),
            'bang': lambda t, g, x: fx(t, S.bang(), 0.03 * g, x), 'q': lambda t, g, x: fx(t, S.question(), 0.04 * g, x), 'land': lambda t, g, x: fx(t, S.land(), 0.06 * g, x), 'sparkle': lambda t, g, x: fx(t, S.sparkle(6, 0.6), 0.026 * g, x),
            'strike': lambda t, g, x: fx(t, S.strike(0.25), 0.03 * g, x), 'glass': lambda t, g, x: fx(t, glass(int(t * 7) % 9 + 1, 0.7), 0.07 * g, x), 'crunch': lambda t, g, x: fx(t, crunch(int(t * 5) % 7), 0.04 * g, x), 'drum': lambda t, g, x: fx(t, drum(62, 1.3), 0.15 * g, x),
            'hurt': lambda t, g, x: fx(t, S.hurt(), 0.035 * g, x), 'flip': lambda t, g, x: fx(t, S.flip(), 0.045 * g, x), 'equip': lambda t, g, x: fx(t, S.equip(), 0.04 * g, x), 'boing': lambda t, g, x: fx(t, S.boing(), 0.045 * g, x), 'ghost': lambda t, g, x: fx(t, S.ghost(0.9), 0.03 * g, x),
            'buzz': lambda t, g, x: fx(t, buzz(110), 0.04 * g, x), 'item': lambda t, g, x: fx(t, S.item(), 0.04 * g, x), 'clack': lambda t, g, x: fx(t, GM.clack(420), 0.05 * g, x), 'dig': lambda t, g, x: fx(t, S.rustle(0.18), 0.03 * g, x), 'rumble': lambda t, g, x: fx(t, GM.rumble(0.9), 0.07 * g, x),
            'whirr': lambda t, g, x: fx(t, whirr(0.7), 0.035 * g, x), 'scratch': lambda t, g, x: fx(t, scratch(0.42), 0.09 * g, x), 'breath': lambda t, g, x: fx(t, S.breath(0.4), 0.05 * g, x)}
    def ev(lid, keys, fb, kind, g=1.0, x=960, dt=0.0):      # keys가 None이면 줄 시작에서 fb초 뒤
        KIND[kind]((T0(lid) + fb if keys is None else At(lid, keys, fb)) + dt, g, x)
    for cid in ('p0', 'w0', 's0'): ev(cid, None, 0.0, 'drum')
    EV = [  # 지하 마을
        ('p2', '지하', 0.42, 'pop', 1, 250), ('p2', '평생', 0.66, 'pop2', 1, 1600), ('p3', '천장', 0.15, 'strike', 1, 1180), ('p3', '위험', 0.34, 'bang', 1, 1330), ('p3', '절대', 0.5, 'pop', 1, 1380), ('p3', '겁을', 0.84, 'hurt', 1, 900),
        # 계산이의 보고
        ('p5', None, -0.2, 'whoosh', 0.8, 400), ('p5', '똑같은', 0.7, 'pop', 1, 1100), ('p6', ['멸망', '별망', '망한'], 0.82, 'boom', 0.8, 1500), ('p6', ['멸망', '별망', '망한'], 0.82, 'buzz', 0.8, 1500, 0.1), ('p7', '억누르', 0.5, 'strike', 1, 1200), ('p7', '가축', 0.75, 'clack', 0.8, 1230, -0.15), ('p7', '안전', 0.62, 'pop2', 1, 1470, 0.2), ('p8', '악당', 0.42, 'strike', 1.2, 1060, 0.25), ('p8', ['현실'], 0.8, 'stamp', 1, 1240, -0.1),
        # 책상 위 경고창
        ('p9', None, 0.4, 'q', 0.8, 1010), ('p10', '시작', 0.3, 'ding', 1, 1010), ('p10', '계산기', 0.85, 'pop', 1, 1300, -0.1), ('p11', None, 0.1, 'bang', 1, 470), ('p12', '레드', 0.3, 'bang', 1, 1010, -0.15), ('p12', ['1%', '1', '일', '퍼센', '확률'], 0.62, 'buzz', 1, 480, -0.1), 
        # 최후의 인간
        ('p13', '차라', 0.12, 'flip', 1, 640, -0.1), ('p13', '경멸', 0.82, 'hurt', 0.8, 1320), ('p14', '상처', 0.02, 'pop', 0.8, 470), ('p14', '실패', 0.22, 'pop', 0.8, 430), ('p14', '별을', 0.52, 'sparkle', 1, 1420, -0.15), ('p14', '포기', 0.82, 'whoosh', 0.8, 1500), ('p14', '포기', 0.82, 'clack', 0.7, 1640, 0.7),
        ('p15', '행복', 0.28, 'pop', 0.8, 640, -0.1), ('p15', '최후', 0.78, 'item', 0.7, 960, -0.1), ('p16', '멸망', 0.45, 'strike', 1, 330, 0.35), ('p16', ['말인', '마린'], 0.82, 'stamp', 1.2, 960), ('p16', ['말인', '마린'], 0.82, 'clack', 1, 960, 0.05),
        # 힘에의 의지
        ('w1', '오해', 0.42, 'pop', 1, 960), ('w2', None, 0.05, 'flip', 1.2, 960), ('w2', None, 0.35, 'drum', 0.7, 960), ('w2', None, 0.4, 'sparkle', 1.2, 960), ('w3', ['짓밟', '밟고', '집'], 0.38, 'land', 1.2, 1270), ('w3', ['지배', '집에', '하려는'], 0.52, 'coin', 0.8, 1270, -0.1), ('w3', '권력', 0.8, 'pop', 1, 1270),
        ('w4', None, 0.12, 'stamp', 1.4, 1270), ('w4', None, 0.12, 'buzz', 1, 1270, 0.02), ('w4', None, 0.5, 'whoosh', 1, 1270), ('w4', '한계', 0.56, 'pop', 1, 1270), ('w4', ['뚫고', '뚫'], 0.62, 'glass', 0.7, 1270), ('w4', ['커지', '더'], 0.74, 'boing', 0.8, 1270), ('w4', '생명', 0.86, 'sparkle', 0.8, 1440),
        ('w5', '번역', 0.3, 'pop', 1, 690), ('w5', ['나선'], 0.75, 'ding', 1.1, 1280), ('w5', ['나선'], 0.75, 'stamp', 0.7, 1280),
        # 원과 나선
        ('w6', None, -0.68, 'whirr', 0.8, 960), ('w7', None, -0.1, 'pop', 1, 490), ('w7', '제자리', 0.7, 'hurt', 0.8, 490), ('w8', None, -0.1, 'pop', 1, 1430), ('w8', '앞으로', 0.68, 'pop2', 1, 1430), ('w8', ['뚫고', '나갑'], 0.8, 'glass', 0.6, 1770), ('w8', ['뚫고', '나갑'], 0.8, 'ding', 1, 1770, 0.05),
        # 과거의 기록과 한계선
        ('w9', ['걷어', '거더'], 0.24, 'pop', 1, 470, -0.2), ('w9', '뇌를', 0.52, 'pop', 1, 1340, -0.3), ('w9', '들이박', 0.72, 'land', 1.2, 1540), ('w9', '아닙니다', 0.92, 'stamp', 1.2, 1340, -0.05), ('w10', None, -0.15, 'whoosh', 0.8, 960), ('w10', '미래', 0.72, 'strike', 0.8, 1300),
        ('w11', '실패', 0.22, 'blip', 1, 600), ('w11', '남들', 0.4, 'blip', 1, 600), ('w11', ['0%', '영', '퍼센', '0', '내일'], 0.7, 'stamp', 1.1, 1400, -0.05), ('w12', '지성', 0.25, 'ding', 0.8, 800, -0.1), ('w12', '한계선', 0.86, 'pop', 1, 1340, -0.1),
        # 성장 궤적 · 낙타
        ('s1', '인생작', 0.25, 'coin', 0.9, 480), ('s1', '소름', 0.6, 'ghost', 0.8, 480), ('s1', '성장', 0.86, 'strike', 0.8, 960, -0.2), ('s2', '낙타', 0.3, 'pop', 1, 500), ('s2', '사자', 0.38, 'pop', 1, 970), ('s2', '아이', 0.46, 'pop', 1, 1480), ('s2', '맞물려', 0.86, 'clack', 0.8, 500), ('s2', '맞물려', 0.86, 'clack', 0.8, 970, 0.25), ('s2', '맞물려', 0.86, 'clack', 0.8, 1480, 0.5),
        ('s3', '낙타', 0.75, 'pop', 1, 300, -0.2), ('s4', '지진', 0.02, 'rumble', 0.9, 960), ('s4', '시키는', 0.36, 'pop', 0.8, 430, -0.1), ('s4', '굴을', 0.5, 'pop2', 1, 1330, -0.1), ('s4', '운명', 0.72, 'whoosh', 0.8, 900), ('s4', '운명', 0.72, 'land', 1.3, 900, 0.3), ('s5', '규칙', 0.3, 'ding', 0.8, 900, -0.1), ('s5', '따르는', 0.62, 'blip', 1, 1490, -0.3), ('s5', '따르는', 0.62, 'blip', 1, 1490, 0.0), ('s5', '따르는', 0.62, 'blip', 1, 1490, 0.3),
        # 사자
        ('s6', None, 0.35, 'land', 1.3, 700), ('s6', '사자', 0.78, 'boom', 0.3, 700, 0.5), ('s7', '누군', 0.36, 'bang', 1, 990), ('s7', ['박살', '천장'], 0.8, 'boom', 1.2, 700, 0.2), ('s7', ['박살', '천장'], 0.8, 'glass', 0.9, 700, 0.2), ('s8', '해야', 0.2, 'stamp', 0.8, 1230, -0.05), ('s8', '불가능', 0.36, 'stamp', 0.8, 1290, -0.05), ('s8', ['용', '거대'], 0.52, 'rumble', 0.6, 1560, -0.3),
        ('s8', ['아니오', '안이오', '아니'], 0.76, 'boom', 1.2, 1100), ('s8', ['아니오', '안이오', '아니'], 0.76, 'glass', 0.8, 1330, 0.25), ('s8', ['아니오', '안이오', '아니'], 0.76, 'whoosh', 1, 1700, 0.4), ('s9', '새로운', 0.5, 'pop', 1, 1440, -0.1), ('s9', ['없다', '창조'], 0.78, 'stamp', 1, 1440), ('s10', '부수는', 0.3, 'coin', 0.8, 1440), ('s10', '짓는', 0.68, 'buzz', 0.8, 1440),
        # 8화 · 아이
        ('s12', '무너져', 0.7, 'land', 1, 620, 0.35), ('s12', '무너져', 0.7, 'breath', 1, 620, 0.6), ('s13', ['뚫고', '바닥'], 0.32, 'boom', 0.8, 620), ('s13', ['일어선', '다시'], 0.44, 'sparkle', 1.2, 620), ('s13', ['일어선', '다시'], 0.44, 'equip', 1, 700, 0.5), ('s13', '아이', 0.7, 'pop', 1, 300, -0.2), ('s13', '초인', 0.86, 'ding', 1, 300),
        ('s14', None, 0.2, 'boom', 0.7, 960), ('s14', None, 0.2, 'stamp', 1.0, 1250), ('s15', '규칙', 0.06, 'land', 0.8, 330, -0.1), ('s15', '복제', 0.56, 'buzz', 0.7, 900), ('s15', ['자기만의', '드릴'], 0.72, 'whirr', 1.2, 1300, 0.6), ('s15', '새로운', 0.84, 'ding', 1.1, 1640), ('s16', '그림자', 0.3, 'whoosh', 0.7, 900, -0.1), ('s16', '창조', 0.76, 'strike', 0.9, 1500, 0.15), ('s16', ['초인이', '초인'], 0.88, 'stamp', 1.3, 960),
        # 현실
        ('r1', None, 0.2, 'pop', 0.8, 200), ('r2', ['기합', '귀압', '기압'], 0.1, 'bang', 1, 770), ('r2', '돌려', 0.3, 'whirr', 1, 1100), ('r2', ['안 될', '안'], 0.46, 'clack', 1.3, 1090), ('r2', ['안 될', '안'], 0.46, 'breath', 0.9, 1000, 0.5), ('r2', ['깨질', '깨집'], 0.76, 'land', 0.9, 980, 0.45), ('r2', ['깨질', '깨집'], 0.76, 'clack', 0.9, 980, 0.47),
        ('r3', '근성', 0.4, 'pop', 1, 760, -0.2), ('r3', '비웃', 0.62, 'blip', 0.8, 1400), ('r3', ['안 되는', '되는'], 0.76, 'stamp', 1.1, 1130, -0.05), ('r3', '이유', 0.86, 'ding', 0.9, 760), ('r4', None, 0.2, 'pop', 1, 470), ('r4', '계산기', 0.26, 'pop', 1, 1450, -0.1), ('r4', '시도', 0.42, 'blip', 1, 1500), ('r4', '확정', 0.62, 'stamp', 1.1, 1560, -0.05), ('r4', '다른', 0.82, 'ding', 1, 960),
        # 책상
        ('r5', '해봤자', 0.2, 'bang', 1, 440, -0.15), ('r5', '시간', 0.34, 'blip', 0.8, 440), ('r5', '논리', 0.68, 'whoosh', 0.6, 800), ('r5', '논리', 0.68, 'buzz', 0.7, 700, 0.45), ('r5', '논리', 0.68, 'buzz', 0.7, 700, 1.0), ('r5', '소용', 0.9, 'hurt', 0.8, 1010), ('r6', None, 0.1, 'ghost', 0.8, 900), ('r6', '계산', 0.4, 'pop', 0.8, 1260), ('r6', '절대', 0.6, 'stamp', 0.8, 1010),
        ('r7', None, 0.05, 'whoosh', 1.3, 600), ('r7', '선글라스', 0.2, 'clack', 0.6, 1265, -0.4), ('r7', ['올려', '쓰고'], 0.3, 'equip', 1.2, 1010, 0.2), ('r7', ['올려', '쓰고'], 0.3, 'sparkle', 1, 1140, 0.22), ('r7', '확률', 0.52, 'pop', 1, 440, -0.1), ('r7', ['드릴', '드리'], 0.68, 'equip', 0.8, 1100, -0.2), ('r7', ['바퀴', '한'], 0.8, 'whirr', 1.1, 1100), ('r7', ['바퀴', '한'], 0.8, 'clack', 1.2, 1100, 0.7), ('r7', ['바퀴', '한'], 0.8, 'coin', 1, 440, 0.75),
        ('r8', '보여서', 0.12, 'q', 0.7, 430), ('r8', '뚫기', 0.48, 'whirr', 1.2, 760), ('r8', ['열리는', '앞이'], 0.78, 'sparkle', 1.3, 1300), ('r8', ['열리는', '앞이'], 0.78, 'ding', 1, 430),
        # 밧줄 · 하늘
        ('r9', '인간', 0.2, 'pop', 1, 900), ('r9', '짐승', 0.34, 'pop', 0.8, 330, -0.1), ('r9', '초인', 0.5, 'pop', 0.8, 1590, -0.1), ('r9', ['밧줄', '바줄'], 0.72, 'ding', 0.9, 960), ('r10', '하늘', 0.56, 'pop', 1, 430, -0.1), ('r11', '천장', 0.3, 'bang', 1, 960, -0.15), ('r11', ['안티', '무엇'], 0.6, 'q', 0.9, 960),
        ('r12', ['깨부수', '계산기'], 0.16, 'whoosh', 1.4, 960, 0.3), ('r12', ['깨부수', '계산기'], 0.16, 'glass', 1.2, 960, 0.6), ('r12', ['깨부수', '계산기'], 0.16, 'boom', 1.2, 960, 0.6), ('r13', None, 0.2, 'drum', 0.9, 960), ('r13', None, 1.0, 'pop', 1, 960)]
    for e in EV: ev(*e)
    P(T1('p12') + 0.15, 620, 0.04, 1530)      # '추천: 그냥 누워 계세요' 창
    for lid in ('p2', 'p4', 'r10'):      # 삽질 소리(1.5회/초)
        k = int(T0(lid) * 1.5) + 1
        while k / 1.5 < T1(lid): fx(k / 1.5 + 0.33, S.rustle(0.16), 0.022, 1100); k += 1
    # ---------- 배경음 ----------
    Sc = S0; tCave = Sc('dzcave'); tBoss = Sc('dzboss'); tDesk = Sc('dzdesk'); tLast = Sc('dzlast'); tW0 = T0('w0') - 0.15; tWill = Sc('dzwill'); tSpi = Sc('dzspiral'); tS0 = T0('s0') - 0.15; tTree = Sc('dztree'); tCamel = Sc('dzcamel'); tLion = Sc('dzlion'); tGone = Sc('dzgone')
    t8 = At('s11', ['8', '팔', '불과'], 0.42); tChild = Sc('dzchild'); tToy = Sc('dztoy'); tZeroS = Sc('dzzero'); tOff = Sc('dzoffice'); tSky = Sc('dzsky'); tOn = At('r7', ['올려', '쓰고'], 0.3) + 0.2; tP0 = T0('p0') - 0.15
    M.bed(B + 'cave.wav', tCave, tBoss, g=0.55, fin=1.0, fout=0.6, off=4.0)
    M.bed(B + 'cold.wav', tBoss - 0.2, tDesk, g=0.5, fin=0.6, fout=0.5, off=40.0)
    M.bed(B + 'office.wav', tDesk - 0.2, tLast + 0.2, g=0.46, fin=0.5, fout=0.6, off=3.0)
    M.bed(B + 'doc.wav', tLast, tW0, g=0.44, fin=1.0, fout=0.5, off=30.0)
    M.bed(B + 'doc.wav', tWill, tSpi, g=0.44, fin=0.8, fout=0.6, off=62.0)
    M.bed(B + 'office.wav', tSpi - 0.2, T1('w12') + 0.1, g=0.46, fin=0.6, fout=0.1, off=40.0)
    tGo = max(At('w12', '한계선', 0.86) + 0.55, T1('w12') + 0.05)      # 한계 돌파: 록이 잠깐 터진다
    M.bed(B + 'hot.wav', tGo + 0.15, tS0 - 0.1, g=0.42, fin=0.02, fout=0.25, off=31.0); fx(tGo, S.whoosh(0.4, 300, 4000), 0.07, 900); fx(tGo + 0.22, glass(4, 0.8), 0.09, 1340); fx(tGo + 0.22, boom(50, 1.0, 0.35), 0.10, 1340)
    M.bed(B + 'doc.wav', tTree, tCamel, g=0.44, fin=0.8, fout=0.6, off=95.0)
    M.bed(B + 'cave.wav', tCamel - 0.2, tLion, g=0.55, fin=0.6, fout=0.3, off=50.0)
    M.bed(B + 'hot.wav', tLion, t8, g=0.38, fin=0.05, fout=0.03, off=31.0); M.bed_gain(T0('s9') - 0.3, T1('s10') + 0.2, 0.6, 0.5); M.bed_gain(T0('s6') + 1.0, T1('s6') + 0.1, 0.7, 0.3)
    # 8화: 음악이 뚝 끊기고 바람만
    dW = (tChild + 3.0) - t8; tt = _t(dW); wind = GM._bp(rng(11).standard_normal(len(tt)), 250, 1100) * (0.55 + 0.45 * np.sin(2 * np.pi * 0.23 * tt + 1) * np.sin(2 * np.pi * 0.11 * tt)) * np.minimum(1, tt / 0.4) * np.minimum(1, (dW - tt) / 2.5)
    fx(t8, wind, 0.06); fx(t8, GM.clack(240), 0.07); fx(t8 + 0.02, S.land(), 0.05, 900)
    # 다시 일어선다: 조용한 피아노에서 차오르다가 '나는 나다'에서 터진다(곡에서 커지는 곳 = 69초 언저리)
    L13, L14 = L['s13'], L['s14']; M.bed(B + 'rise.wav', L13['t0'], tToy - 0.02, g=0.40, fin=1.2, fout=0.03, off=max(0.0, 69.0 - (L14['t0'] + 0.2 - L13['t0'])))
    fx(tToy - 0.06, scratch(0.42), 0.09)
    M.bed(B + 'office.wav', tToy + 0.9, tOff, g=0.38, fin=1.0, fout=0.6, off=70.0)
    M.bed(B + 'cold.wav', tOff - 0.2, tOn, g=0.5, fin=0.6, fout=0.05, off=70.0)
    M.bed(B + 'rise.wav', tOn, tSky + 0.3, g=0.34, fin=0.05, fout=1.2, off=70.0)
    M.bed(B + 'hope.wav', tSky - 0.3, DUR, g=0.48, fin=1.5, fout=3.0, off=2.0)
    M.bed_gain(tP0 - 0.3, tP0 + 0.1, 0.0, 0.2)

pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.55, margin=11.0, max_cut=8.0, stems=O + 'stems.npz')
print('mix', round(DUR, 1), 'peak', round(pk, 3)); print('말 여유(시작 초, 여유 dB, 더 낮춘 dB):', [m for m in M.margin_log if m[2] > 0.05])
