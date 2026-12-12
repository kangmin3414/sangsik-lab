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

pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.55, margin=11.0, max_cut=8.0, stems=O + 'stems.npz')
print('mix', round(DUR, 1), 'peak', round(pk, 3)); print('말 여유(시작 초, 여유 dB, 더 낮춘 dB):', [m for m in M.margin_log if m[2] > 0.05])
