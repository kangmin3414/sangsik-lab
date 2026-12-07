"""세이건 편 1막: 목소리 + 배경음 + 효과음 → /dev/shm/sg/mix.wav
소리 층은 zw/gfx_mix.py, 효과음은 zw/gf_sfx.py(모두 직접 합성). 사건 시각은 장면 코드(sggf.js)의 sgW·sgAt과 같은 규칙(줄 시작 + 낱말 시각)으로 구한다.
낱말 위에 얹는 소리는 짧고 작게, 가락은 말이 끝난 뒤에. 다 만든 뒤 qa_sg.py로 줄마다 음성 인식을 돌린다.
배경음은 이 샘플에서만 세한도 편 샘플의 곡(노래 목소리 검사를 거친 곡)을 빌려 썼다. 전체를 만들 때는 우주·사무실 곡을 새로 만든다."""
import json, os, sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE); sys.path.insert(0, '../../zw')
import gf_sfx as S, gfx_mix as GM
SR = 44100; O = '/dev/shm/sg/'; B = O + 'bgm/'
TL = json.load(open('timeline_sg.json')); L = {l['id']: l for l in TL['lines']}; DUR = TL['duration']
T0 = lambda k: L[k]['t0']; T1 = lambda k: L[k]['t1']
def At(lid, key, fb=0.5):
    l = L[lid]; m = [w for w in l.get('words', []) if key in w['w']]
    if not m: print('  낱말 못 찾음:', lid, key)
    return l['t0'] + (m[0]['t'] if m else fb * (l['t1'] - l['t0']))
M = GM.Mix(DUR)
# 장면별 방 울림과 인물 자리(가로 위치)
POS = {'sgoffice': ('room', 0.06, {'Z': 600, 'T': 1320}), 'sgmeet': ('room', 0.07, {'B': 480, 'T': 900, 'Z': 1320, 'S': 1690}),
       'sglunch': ('room', 0.06, {'Z': 700, 'S': 1220}), 'sgspace': ('room', 0.05, {'Z': 600, 'T': 1320}), 'sgscope': ('room', 0.05, {'Z': 960})}
def norm(w, target=0.085):
    a = np.abs(w); act = w[a > a.max() * 0.05]; r = float(np.sqrt(np.mean(act ** 2))) if len(act) else 0; return w * float(np.clip(target / (r + 1e-9), 0.5, 2.6))
for l in TL['lines']:
    if not l.get('v'): continue
    c = l['clip']; w, sr = sf.read(c['take'], dtype='float32'); w = (w.mean(1) if w.ndim > 1 else w)[c['a0']:c['a1']]; w = resample_poly(w, 441, 240) if sr == 24000 else w
    w = norm(w.astype(np.float64)); room, wet, pos = POS.get(l['scene'], (None, 0, {}))
    if l['v'] == 'N': M.voice(w, l['t0'])
    elif l['args'].get('inner'): M.voice(w, l['t0'], x=pos.get(l['v'], 960), room='hall', wet=0.16)      # 속으로 하는 말: 울림을 조금 더
    elif room is None: M.voice(w, l['t0'], x=960)
    else: M.voice(w, l['t0'], x=pos.get(l['v'], 960), room=room, wet=wet)
# ---------- 배경음 ----------
tq = lambda k: T0(k) - 0.15
M.bed(B + 'office.wav', 0, tq('c7') + 0.6, g=0.24, fin=0.8, fout=1.4)                 # 훅: 월요일 사무실
M.bed(B + 'pad.wav', tq('c7') - 0.2, tq('t11') + 0.6, g=0.30, fin=1.2, fout=1.4)      # 보이저·창백한 푸른 점
M.bed(B + 'study.wav', tq('t11') - 0.1, tq('a14') + 0.5, g=0.24, fin=0.6, fout=1.2)   # 주제·채점판
M.bed(B + 'pad.wav', tq('a14') - 0.2, tq('a16') + 0.6, g=0.28, fin=1.0, fout=1.4, off=8.0)   # 1일 차: 행성 한 귀퉁이
M.bed(B + 'office.wav', tq('a16') - 0.1, tq('a21') + 0.5, g=0.20, fin=0.6, fout=1.2, off=10.0)   # 월요일 점심
M.bed(B + 'study.wav', tq('a21') - 0.1, tq('a23') + 0.5, g=0.24, fin=0.6, fout=1.2, off=6.0)    # 연구
M.bed(B + 'lamp.wav', tq('a23') - 0.2, tq('a24') + 0.6, g=0.26, fin=1.0, fout=1.4)    # 회의록 망원경
M.bed(B + 'warm.wav', tq('a24') - 0.2, DUR, g=0.30, fin=1.0, fout=2.0)                 # 도장
for a, b in ((T0('h2') - 0.2, tq('c7')), (tq('t13'), tq('a14')), (tq('a16'), tq('a21')), (tq('a24'), DUR - 0.5)): M.amb('office', a, b, rel_db=-13)
fx = lambda t, w, g=1.0, x=960, room=None: M.sfx(w, t, g, x, room)
def iris(k): fx(tq(k) - 0.26, S.iris_close(), 0.24); fx(tq(k) + 0.03, S.iris_open(), 0.24)
def bands(k): fx(tq(k) - 0.35, S.bands(), 0.28)
# ---------- 효과음 ----------
t0 = T0('h1') - 0.15                                                                       # 1번: 말 없는 메신저(받은 말 띵, 보낸 말 톡)
fx(t0 + 0.35, S.blip(740), 0.24, 700); fx(t0 + 0.95, S.pop(560), 0.22, 1250)
fx(t0 + 1.75, S.blip(740), 0.24, 700); fx(t0 + 2.4, S.pop(560), 0.22, 1250)
iris('h2'); fx(tq('h2') + 0.1, S.tick(), 0.18, 300)                                        # 시각 칩
tM = At('h2', '메신', 0.3); fx(tM + 0.05, S.pop(620), 0.2, 1280); fx(tM + 0.75, S.pop(560), 0.2, 640)   # 넵 · 넵
fx(At('h2', '글자만', 0.75) - 0.1, S.strike(), 0.16, 960)                                  # 두 책상 사이에 금
iris('h3'); fx(At('h3', '항목', 0.2) + 0.1, S.flip(), 0.2, 480)                             # 팀장 손의 보고서
fx(At('h4', '제로', 0.3) + 0.2, S.bang(), 0.2, 1320)                                       # 제로에게 화살
fx(T0('h4') + 0.3, S.question(), 0.14, 900)
fx(At('h5', '놓친', 0.8) + 0.45, S.low(147, 1.6), 0.26, 1320)                               # 고민 구름이 생긴다
iris('h6'); fx(At('h6', '통째로', 0.7) + 0.2, S.low(110, 2.0), 0.3, 600)                     # 구름이 커진다
fx(At('h6', '보고서', 0.05) + 0.2, S.pop(700), 0.18, 1300)
bands('c7'); fx(tq('c7') + 0.2, S.tick(), 0.16, 260)                                       # 날짜 칩
tTurn = At('c7', '돌려', 0.6); fx(tTurn - 0.4, S.whoosh(0.9, 200, 900), 0.22, 1300)          # 보이저가 고개를 돌린다
fx(At('c7', '가족', 0.8) + 0.3, S.sparkle(5, 0.5), 0.16, 1100)
tDot = At('c8', '점', 0.55); fx(tDot + 0.05, S.sparkle(4, 0.4), 0.16, 1250)                  # 한 픽셀의 점
iris('c9'); fx(At('c9', '세이건', 0.3) + 0.1, S.pop(), 0.18, 420); fx(At('c9', '고장', 0.55) + 0.4, S.question(), 0.18, 1230)
fx(At('c9', '10년', 0.8) - 0.05, S.flip(), 0.2, 1680)                                       # 달력
iris('c10'); fx(At('c10', '꺼졌고', 0.25) + 0.1, S.low(98, 1.2), 0.22, 1300)                 # 카메라가 꺼진다
fx(At('c10', '책에', 0.45) + 0.05, S.flip(), 0.2, 700); fx(At('c10', '다시', 0.55) + 0.1, S.pop(660), 0.18, 960)
bands('t11'); fx(At('t11', '세이건', 0.25) + 0.05, S.pop(700), 0.2); fx(At('t11', '멀리서', 0.6) + 0.05, S.pop(820), 0.2)
iris('t12'); fx(At('t12', '하루에', 0.45) - 0.3, S.flip(), 0.24, 1690)                       # 채점판(월 화 수)
tSet = At('t12', '셋', 0.35)
for i in range(3): fx(tSet + 0.1 + i * 0.22, S.pop(600 + i * 90), 0.18, 560 + i * 400)     # 생각 카드 셋
fx(At('t12', '동그라미', 0.82) + 0.1, S.blip(980), 0.16, 1690)
tSp = At('t13', '자리', 0.45); fx(tSp - 0.3, S.whoosh(1.1, 140, 700), 0.26, 960)             # 두 책상 사이가 우주로 벌어진다
fx(At('t13', '벌써', 0.75) + 0.1, S.pop(760), 0.18, 960)
bands('a14'); fx(tq('a14') + 0.2, S.pop(), 0.24)                                           # 1일 차 카드(가락 없이 톡)
iris('a15'); fx(At('a15', '귀퉁이', 0.25) - 0.1, S.whoosh(1.0, 160, 700), 0.2, 980)          # 행성이 커진다
fx(At('a15', '장군', 0.7) + 0.1, S.pop(440), 0.18, 900); fx(At('a15', '장군', 0.7) + 0.35, S.pop(520), 0.18, 1060)
fx(At('a15', '장군', 0.7) + 1.0, S.rustle(0.3), 0.16, 1120)                              # 회의록 한 줄 쪽지
iris('a16'); fx(At('a16', '점심', 0.5) + 0.1, S.tick(), 0.16, 700)                           # 그릇 놓는 소리
fx(T0('a17') + 0.25, S.blip(620), 0.12, 1220)                                              # 서윤 머리 위 …
fx(At('a18', '다음', 0.55) + 0.1, S.question(), 0.16, 700)
fx(T1('a19') + 0.1, S.sparkle(5, 0.45), 0.2, 700)                                           # 현자 반짝(말 끝난 뒤)
bands('a21'); u0 = tq('a21')
fx(u0 + 0.4, S.pop(620), 0.18, 430); fx(u0 + 1.0, S.pop(700), 0.18, 860); fx(u0 + 1.3, S.flip(), 0.18, 560)   # 연구 칩 · 카드
fx(At('a21', '친구', 0.2) - 0.1, S.flip(), 0.18, 1360)
for i, k in enumerate(('모를', '입장', '타협')): fx(At('a21', k, 0.5 + i * 0.15) + 0.15, S.blip(760 + i * 90), 0.14, 1360)
fx(At('a22', '이름', 0.4) + 0.1, S.flip(), 0.2, 560)                                        # 내 일 → 제로의 일
fx(At('a22', '제3자', 0.3) + 0.1, S.pop(780), 0.16, 560)
tGone = At('a22', '사라', 0.85); fx(T1('a22') + 0.15, S.item(), 0.24, 560)                  # 셋 다 켜짐(가락은 말 끝난 뒤)
iris('a23'); fx(tq('a23') + 0.3, S.rustle(0.4), 0.2, 620)                                   # 회의록을 말아 망원경으로
fx(At('a23', '팀장님', 0.66) - 0.2, S.whoosh(0.5, 300, 1600), 0.18, 960)                     # 회의 장면이 보인다
fx(At('a23', '급했', 0.88) + 0.45, S.pop(400), 0.2, 970)                                     # 구름이 퐁 줄어든다
tC = At('a24', '동그라미', 0.18); fx(tC + 0.25, S.stamp(), 0.42, 1690)                       # 월요일 도장 ○
fx(At('a24', '그래도', 0.4) + 0.5, S.gauge(0.34, 0.40), 0.2, 1090)
pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.6, margin=11.0, max_cut=8.0)      # 말 여유 11dB 지키기
print('mix', round(DUR, 1), 'peak', pk)
