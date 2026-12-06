"""세한도 편 1막: 목소리 + 배경음 + 효과음 → /dev/shm/sh/mix.wav
소리 층은 zw/gfx_mix.py, 효과음은 zw/gf_sfx.py(모두 직접 합성). 사건 시각은 장면 코드(shgf.js)의 shAt과 같은 규칙으로 구한다.
낱말 위에 얹는 소리는 짧고 작게, 가락은 말이 끝난 뒤에. 조용한 줄(17번)에는 효과음을 얹지 않는다. 다 만든 뒤 qa_sh.py로 줄마다 음성 인식을 돌린다.
배경음은 이 샘플에서만 예전 편에서 만든 곡을 빌려 썼다(노래 목소리 검사를 거친 곡). 전체를 만들 때는 겨울 곡을 새로 만든다."""
import json, os, sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE); sys.path.insert(0, '../../zw')
import gf_sfx as S, gfx_mix as GM
SR = 44100; O = '/dev/shm/sh/'; B = O + 'bgm/'
TL = json.load(open('timeline_sh.json')); L = {l['id']: l for l in TL['lines']}; DUR = TL['duration']
T0 = lambda k: L[k]['t0']; T1 = lambda k: L[k]['t1']
def At(lid, key, fb=0.5):
    l = L[lid]; m = [w for w in l.get('words', []) if key in w['w']]
    return l['t0'] + (m[0]['t'] if m else fb * (l['t1'] - l['t0']))
M = GM.Mix(DUR)
POS = {'shmeet': ('room', 0.07, {'B': 700, 'Z': 1230}), 'shdown': ('hall', 0.08, {'Z': 960}), 'shhat': ('hall', 0.08, {'Z': 900}), 'shdesk': ('hall', 0.08, {'Z': 960}), 'shgyul': ('hall', 0.08, {'Z': 960})}
def norm(w, target=0.085):
    a = np.abs(w); act = w[a > a.max() * 0.05]; r = float(np.sqrt(np.mean(act ** 2))) if len(act) else 0; return w * float(np.clip(target / (r + 1e-9), 0.5, 2.6))
for l in TL['lines']:
    if not l.get('v'): continue
    c = l['clip']; w, sr = sf.read(c['take'], dtype='float32'); w = (w.mean(1) if w.ndim > 1 else w)[c['a0']:c['a1']]; w = resample_poly(w, 441, 240) if sr == 24000 else w
    w = norm(w.astype(np.float64)); room, wet, pos = POS.get(l['scene'], (None, 0, {}))
    if l['v'] == 'N' or room is None: M.voice(w, l['t0'])
    elif l['args'].get('inner'): M.voice(w, l['t0'], x=pos.get(l['v'], 960), room='hall', wet=0.16)      # 속으로 하는 말: 울림을 조금 더
    else: M.voice(w, l['t0'], x=pos.get(l['v'], 960), room=room, wet=wet)
# ---------- 배경음 ----------
tC6, tT8, tA11, tA13, tA15, tA17 = (T0(k) - 0.15 for k in ('c6', 't8', 'a11', 'a13', 'a15', 'a17'))
M.bed(B + 'cold.wav', 0, tC6 + 0.6, g=0.30, fin=0.8, fout=1.6)
M.bed(B + 'lamp.wav', tC6 - 0.2, tT8 + 0.5, g=0.30, fin=1.0, fout=1.2)
M.bed(B + 'office.wav', tT8 - 0.1, tA11 + 0.5, g=0.24, fin=0.5, fout=1.2)
M.bed(B + 'lamp.wav', tA11 - 0.1, tA13 + 0.6, g=0.24, fin=0.8, fout=1.4, off=6.0)
M.bed(B + 'pad.wav', tA13 - 0.2, tA15 + 0.6, g=0.30, fin=1.0, fout=1.4)
M.bed(B + 'study.wav', tA15 - 0.1, tA17 + 0.6, g=0.24, fin=0.6, fout=1.4)
M.bed(B + 'warm.wav', tA17 - 0.2, DUR, g=0.30, fin=1.2, fout=2.0)
for a, b in ((T0('h3') + 1.6, tC6), (T0('t9') - 0.15, tA11), (tA13, tA15), (tA17, DUR - 0.5)): M.amb('office', a, b, rel_db=-12)      # 지하 문서고의 환기 소리
fx = lambda t, w, g=1.0, x=960, room=None: M.sfx(w, t, g, x, room)
# ---------- 효과음 ----------
fx(At('h1', '지하', 0.45) + 0.25, S.gauge(0.62, 0.30), 0.32, 200)                           # 온도계가 뚝
fx(At('h1', '지하', 0.45) + 0.27, S.hurt(), 0.2, 1230)
for i in range(3): fx(T0('h2') - 0.15 + 0.9 + i * 0.5, S.blip(660 + i * 110), 0.22, 1440)   # 생각 풍선: B1 · B2 · ?
fx(T0('h3') - 0.5, S.bands(), 0.3)
fx(T0('h3') - 0.05, S.ding(), 0.28, 960)                                                    # 승강기
tMon = At('h3', '월요일', 0.2)
fx(tMon - 0.05, S.whoosh(0.7, 180, 1400), 0.3)                                              # 문이 열린다
for i in range(6): fx(tMon + 0.7 + i * 0.34, S.step(), 0.3, 500 + i * 60, 'hall')           # 걸어 들어온다
fx(tMon + 2.75, S.land(), 0.3, 760, 'hall')
fx(At('h4', '조용', 0.6) + 0.2, S.gauge(0.30, 0.20), 0.28, 200)
fx(tC6 - 0.26, S.iris_close(), 0.26); fx(tC6 + 0.03, S.iris_open(), 0.26)
fx(At('c6', '추사', 0.33) + 0.5, S.pop(), 0.22, 960); fx(At('c6', '높은', 0.5) + 0.25, S.pop(660), 0.2, 520); fx(At('c6', '이름', 0.55) + 0.25, S.pop(780), 0.2, 1400)
fx(At('c6', '쉰', 0.72) + 0.3, S.slosh(0.5), 0.22, 500); fx(At('c6', '제주', 0.82) + 0.25, S.pop(), 0.2, 1470)
tTh = At('c7', '가시', 0.2)
for i in range(5): fx(tTh + 0.15 + i * 0.3, S.scribble(0.4), 0.22, 700 + i * 180)           # 가시 울타리가 쳐진다
fx(tT8 - 0.35, S.bands(), 0.3); fx(tT8 + 0.5, S.pop(), 0.25); fx(At('t8', '추사', 0.25) + 0.05, S.pop(820), 0.22)
tT9 = T0('t9') - 0.15
fx(tT9 - 0.26, S.iris_close(), 0.26); fx(tT9 + 0.03, S.iris_open(), 0.26)
tHat = At('t9', '갓', 0.06) + 0.5
fx(tHat, S.pop(520), 0.3, 900); fx(tHat + 0.04, S.boing(360, 820, 0.22), 0.26, 900)         # 갓을 쓴다(뿅)
fx(At('t9', '하루에', 0.52) - 0.4, S.flip(), 0.28, 1650)                                    # 채점판
fx(At('t10', '추워', 0.35) + 0.3, S.breath(0.7), 0.2, 940)
fx(tA11 - 0.55, S.bands(), 0.26); fx(tA11 - 0.2, S.pop(), 0.24)      # 장 카드: 가락(S.stage)은 말과 겹쳐서 뺐다. 톡 소리만
tA12 = T0('a12') - 0.15
fx(tA12 - 0.26, S.iris_close(), 0.26); fx(tA12 + 0.03, S.iris_open(), 0.26)
fx(At('a12', '편지', 0.33) + 0.15, S.pop(660), 0.2, 300); fx(At('a12', '시를', 0.46) + 0.15, S.pop(740), 0.2, 560); fx(At('a12', '글씨', 0.56) + 0.15, S.pop(820), 0.2, 830)
fx(tA13 - 0.26, S.iris_close(), 0.26); fx(tA13 + 0.03, S.iris_open(), 0.26)
tUk, tNae, tSs, tNat = At('a14', '억울', 0.44), At('a14', '내가', 0.57), At('a14', '쓰니까', 0.87), At('a14', '낫네', 0.95)
fx(tUk + 0.05, S.scribble(0.9), 0.2, 800); fx(tNae - 0.35, S.whoosh(0.22, 900, 3600), 0.16, 900); fx(tNae + 0.05, S.scribble(1.5), 0.2, 1000)   # 적고, 줄 긋고, 다시 적는다
fx(tSs - 0.35, S.breath(0.8), 0.24, 960)                                                    # 날숨
fx(tNat + 0.25, S.gauge(0.20, 0.34), 0.3, 200)
fx(tA15 - 0.5, S.bands(), 0.3)
tWr, tFast = At('a15', '글로', 0.62) + 0.15, At('a15', '빨리', 0.8) + 0.15
fx(tWr, S.rustle(0.3), 0.2, 700)
for i in range(8): fx(tFast + i * 0.3, S.blip(880 + i * 40), 0.15, 330 + i * 140)           # 글로 쓴 쪽의 '새 일'이 먼저 켜진다
for i in range(5):
    if tFast + 1.4 + i * 1.6 < T1('a16'): fx(tFast + 1.4 + i * 1.6, S.blip(520), 0.1, 330 + i * 140)
fx(At('a16', '풀이', 0.9) + 0.45, S.stamp(), 0.45, 1500)                                    # 월요일 도장 ○
tA17q = T0('a17') - 0.15
fx(tA17q - 0.26, S.iris_close(), 0.26); fx(tA17q + 0.03, S.iris_open(), 0.26)
fx(T1('a18') + 0.2, S.question(), 0.26, 1090); fx(At('a18', '갔지', 0.6) + 0.75, S.gauge(0.34, 0.40), 0.24, 200)
pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.6, margin=11.0, max_cut=8.0)      # 말 여유 11dB 지키기
print('mix', round(DUR, 1), 'peak', pk)
