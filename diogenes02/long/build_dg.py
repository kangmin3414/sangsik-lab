"""디오게네스 편 1막: 목소리 + 배경음 + 효과음 → /dev/shm/dg/mix.wav
소리 층은 zw/gfx_mix.py, 효과음은 zw/gf_sfx.py(모두 직접 합성). 사건 시각은 장면 코드(dggf.js)의 sgW·sgAt과 같은 규칙(줄 시작 + 낱말 시각)으로 구한다.
낱말 위에 얹는 소리는 짧고 작게, 가락은 말이 끝난 뒤에. 다 만든 뒤 qa_dg.py로 줄마다 음성 인식을 돌린다.
배경음은 이 샘플에서만 세한도 편 샘플의 곡(노래 목소리 검사를 거친 곡)을 빌려 썼다. 전체를 만들 때는 고대 그리스 · 사무실 곡을 Lyria로 새로 만든다."""
import json, os, sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE); sys.path.insert(0, '../../zw')
import gf_sfx as S, gfx_mix as GM
SR = 44100; O = '/dev/shm/dg/'; B = O + 'bgm/'
TL = json.load(open('timeline_dg.json')); L = {l['id']: l for l in TL['lines']}; DUR = TL['duration']
T0 = lambda k: L[k]['t0']; T1 = lambda k: L[k]['t1']
def At(lid, key, fb=0.5):
    l = L[lid]; m = [w for w in l.get('words', []) if key in w['w']]
    if not m: print('  낱말 못 찾음:', lid, key)
    return l['t0'] + (m[0]['t'] if m else fb * (l['t1'] - l['t0']))
M = GM.Mix(DUR)
# 장면별 방 울림과 인물 자리(가로 위치)
POS = {'dgelev': ('room', 0.08, {'B': 980, 'Z': 1340, 'S': 640, 'T': 1640}), 'dglunch': (None, 0, {'B': 900, 'Z': 1180, 'S': 660, 'T': 420}),
       'dgchoice': (None, 0, {'Z': 1500}), 'dgalex': (None, 0, {'D': 1300}), 'dgnoodle': ('room', 0.05, {'Z': 960})}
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
M.bed(B + 'office.wav', 0, tq('d7') + 0.6, g=0.20, fin=0.6, fout=1.2)                 # 훅: 월요일 엘리베이터
M.bed(B + 'warm.wav', tq('d7') - 0.2, tq('t11') + 0.6, g=0.28, fin=1.0, fout=1.2)     # 고대 그리스 햇볕
M.bed(B + 'study.wav', tq('t11') - 0.1, tq('a15') + 0.5, g=0.24, fin=0.6, fout=1.2)   # 주제 · 연구
M.bed(B + 'warm.wav', tq('a15') - 0.2, tq('a17') + 0.6, g=0.26, fin=0.8, fout=1.2, off=10.0)   # 1일 차: 말의 자유
M.bed(B + 'office.wav', tq('a17') - 0.1, tq('a24') + 0.5, g=0.20, fin=0.6, fout=1.2, off=12.0)   # 월요일 점심 골목
M.bed(B + 'study.wav', tq('a24') - 0.1, tq('a25') + 0.5, g=0.24, fin=0.6, fout=1.2, off=6.0)    # 연구
M.bed(B + 'warm.wav', tq('a25') - 0.2, DUR, g=0.26, fin=0.8, fout=2.0, off=4.0)        # 칼국수
for a, b in ((0.3, tq('d7')), (tq('a17'), tq('a24')), (tq('a25'), DUR - 0.5)): M.amb('office', a, b, rel_db=-18)
fx = lambda t, w, g=1.0, x=960, room=None: M.sfx(w, t, g, x, room)
def iris(k): fx(tq(k) - 0.26, S.iris_close(), 0.24); fx(tq(k) + 0.03, S.iris_open(), 0.24)
def bands(k): fx(tq(k) - 0.35, S.bands(), 0.28)
# ---------- 효과음 ----------
fx(At('h1', '래', 0.7) + 0.05, S.tick(), 0.16, 360)                                         # [오늘의 농담] 칩
tL = T0('h2')
for i, (d, x) in enumerate(((0.05, 980), (0.15, 640), (0.2, 1340), (0.25, 1640), (0.35, 300))): fx(tL + d, S.pop(500 + i * 40), 0.12, x)   # 빈 "하하" 풍선(작게)
fx(T0('h4') + 0.1, S.pop(560), 0.14, 1340)                                                   # 빈 "푹 쉬었어요!"
fx(T0('h5') + 0.05, S.whoosh(0.4, 400, 1200), 0.14, 420); fx(T0('h5') + 1.0, S.pop(520), 0.12, 1380)
fx(T0('h6') - 0.05, S.tick(), 0.14, 330); fx(T1('h6') - 0.6, S.ding(), 0.22, 1835)           # 월 09:00 칩, 7층 띵(말 끝난 뒤)
bands('d7'); fx(tq('d7') + 0.2, S.tick(), 0.14, 260); fx(At('d7', '디오게네스', 0.85) + 0.05, S.pop(700), 0.18, 1260)
fx(T0('d8') + 0.3, S.whoosh(1.2, 150, 600), 0.14, 600)                                       # 왕과 병사들이 다가옴
fx(At('d8', '원하는', 0.4) + 0.1, S.question(), 0.14, 1700)
fx(At('d9', '햇빛', 0) + 0.0, S.pop(620), 0.14, 1110)                                         # 꽉 찬 풍선 "비켜 주시오"
fx(T1('d9') + 0.15, S.sparkle(6, 0.5), 0.2, 1300)                                             # 햇빛이 다시(말 끝난 뒤)
iris('d10'); fx(At('d10', '개', 0.25) + 0.05, S.pop(760), 0.16, 760); fx(At('d10', '미쳐', 0.6) + 0.05, S.pop(640), 0.16, 1500)
bands('t11')
iris('t12'); fx(T0('t12') + 0.1, S.tick(), 0.14, 960)
for i in range(3): fx(At('t12', '사흘', 0.6) - 0.1 + i * 0.18, S.pop(600 + i * 90), 0.16, 640 + i * 320)
fx(At('t12', '사흘', 0.6) + 0.8, S.pop(820), 0.14, 960)
tC = At('t13', '솔직', 0.15)
for i in range(3): fx(tC + i * 0.35, S.pop(580 + i * 70), 0.15, 520 + i * 440)
tP = At('t13', '고르게', 0.45)
for i in range(5): fx(tP + i * 0.28 + 0.2, S.blip(700 + i * 40), 0.1, 560 + i * 200)
fx(At('t13', '다섯', 0.6) + 0.05, S.pop(760), 0.14, 520); fx(At('t13', '동그라미', 0.85) - 0.2, S.flip(), 0.2, 1690)   # 채점판 등장
fx(T0('t14') - 0.4, S.whoosh(0.4, 300, 1400), 0.14, 1600); fx(T1('t14') - 0.3, S.pop(480), 0.1, 1540)
bands('a15'); fx(tq('a15') - 0.05, S.pop(), 0.14)
iris('a16'); fx(T0('a16') + 0.3, S.question(), 0.12, 1430)
tF = At('a16', '자유', 0.75) - 0.5; fx(tF, S.pop(620), 0.14, 1030); fx(T1('a16') + 0.1, S.sparkle(5, 0.45), 0.18, 1200)   # 꽉 찬 풍선, 반짝(말 끝난 뒤)
bands('a17'); fx(tq('a17') + 0.05, S.tick(), 0.14, 260)
fx(At('a18', '국밥', 0.6), S.pop(560), 0.12, 330)
fx(T0('a19') + 0.5, S.pop(480), 0.1, 1180)                                                   # 빈 "네"가 나오다 멈춤
fx(At('a20', '칼국수', 0.7) + 0.55, S.pop(680), 0.1, 1200); fx(T1('a20') + 0.05, S.item(), 0.18, 1200)   # 제로의 첫 꽉 찬 풍선(가락은 말 끝난 뒤)
for i, x in enumerate((420, 660, 900)): fx(T0('a21') + i * 0.12, S.blip(640), 0.1, x)
fx(T0('a22') + 0.1, S.sparkle(4, 0.35), 0.14, 660)
iris('a24'); wI = At('a24', '상상', 0.25); fx(wI - 0.2, S.pop(600), 0.15, 600); fx(At('a24', '즐거웠', 0.4) - 0.1, S.pop(720), 0.15, 1320)
fx(At('a24', '2주', 0.65) - 0.1, S.pop(660), 0.14, 960); fx(At('a24', '동그라미', 0.9) + 0.25, S.stamp(), 0.4, 1590)   # 월 칸 도장
iris('a25'); fx(At('a25', '내일', 0.5) - 0.1, S.pop(700), 0.14, 1210)
pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.6, margin=11.0, max_cut=8.0)      # 말 여유 11dB 지키기
print('mix', round(DUR, 1), 'peak', pk)
