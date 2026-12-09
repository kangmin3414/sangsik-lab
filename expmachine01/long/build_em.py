"""경험 기계 편 1막: 목소리 + 배경음(Lyria, 노래 목소리 검사 0) + 효과음(모두 직접 합성) → /dev/shm/em/mix.wav
가이드: 인트로 = 째깍거리는 초침 + 낮은 피아노 단음, 마지막 대사에 유리문이 '철컥' 잠김 / 전개 1 = 알림음 · 숏폼 전자음 · 게임 효과음이 웅웅거리며 몽환적으로 왜곡.
낱말 위의 소리는 짧고 작게, 가락은 말이 끝난 뒤에. 끝나면 qa_em.py로 줄마다 음성 인식."""
import json, os, sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE); sys.path.insert(0, '../../zw')
import gf_sfx as S, gfx_mix as GM
SR = 44100; O = '/dev/shm/em/'; B = O + 'bgm/'
TL = json.load(open('timeline_em.json')); L = {l['id']: l for l in TL['lines']}; DUR = TL['duration']
T0 = lambda k: L[k]['t0']; T1 = lambda k: L[k]['t1']
def At(lid, key, fb=0.5):
    l = L[lid]; m = [w for w in l.get('words', []) if key in w['w']]
    if not m: print('  낱말 못 찾음:', lid, key)
    return l['t0'] + (m[0]['t'] if m else fb * (l['t1'] - l['t0']))
M = GM.Mix(DUR)
def norm(w, target=0.085):
    a = np.abs(w); act = w[a > a.max() * 0.05]; r = float(np.sqrt(np.mean(act ** 2))) if len(act) else 0; return w * float(np.clip(target / (r + 1e-9), 0.5, 2.6))
for l in TL['lines']:
    if not l.get('v'): continue
    c = l['clip']; w, sr = sf.read(c['take'], dtype='float32'); w = (w.mean(1) if w.ndim > 1 else w)[c['a0']:c['a1']]; w = resample_poly(w, 441, 240) if sr == 24000 else w
    w = norm(w.astype(np.float64))
    if l['args'].get('inner'): M.voice(w, l['t0'], x=1000, room='hall', wet=0.16)      # 속으로 하는 말
    else: M.voice(w, l['t0'])
# ---------- 배경음 ----------
tE = T0('e13') - 0.15
M.bed(B + 'capsule.wav', 0.6, tE + 0.4, g=0.30, fin=2.5, fout=1.0)
M.bed(B + 'nightfeed.wav', tE - 0.2, DUR, g=0.26, fin=1.5, fout=2.5)
fx = lambda t, w, g=1.0, x=960, room=None: M.sfx(w, t, g, x, room)
_t = lambda d: np.arange(int(d * SR)) / SR
def wob(w, depth=0.02, rate=3.2):   # 웅웅거리는 왜곡: 시간축을 살짝 흔들어 음높이가 출렁이게(depth 0.02 ≈ ±0.003초)
    n = len(w); ti = np.arange(n); i = ti + depth * 0.15 * SR * np.sin(2 * np.pi * rate * ti / SR); return np.interp(np.clip(i, 0, n - 1), ti, w)
def tone(f, d, dec=0.6, a=0.02):
    t = _t(d); e = np.minimum(1, t / a) * np.exp(-t / dec); return np.sin(2 * np.pi * f * t) * e
# ---------- 인트로: 초침(째깍 · 째깍) — '철컥' 뒤에 멈춘다 ----------
tLock = T1('i12') - 0.05
k = 0; t = 1.0
while t < tLock:
    fx(t, S.tick(1650 if k % 2 == 0 else 1250) * 0.9, 0.10, 960); t += 1.0; k += 1
fx(T0('i2') - 0.2, GM.rumble(3.5, 40, 180) * 0.6, 0.35); fx(T0('i2') + 0.3, S.whoosh(2.0, 200, 1400), 0.10)   # 캡슐이 드러남
fx(At('i3', '눕기', 0.35) - 0.2, S.sparkle(5, 0.6), 0.10, 900)                                                       # 안의 실루엣
for key, lid, x in (('없어', 'i4', 700), ('없고', 'i5', 1080), ('없죠', 'i5', 1300)): fx(At(lid, key, 0.8) + 0.12, S.pop(640), 0.10, x)   # 걱정 방울이 톡
for key, x in (('성공', 620), ('사랑', 960), ('기분', 1300)): fx(At('i6', key, 0.5), S.sparkle(4, 0.4), 0.09, x)
fx(T1('i6') + 0.25, S.morning() * 0.8, 0.12)                                                                           # 피어남(말 끝난 뒤)
fx(At('i7', '지워', 0.8) - 0.2, S.whoosh(0.8, 1500, 7000), 0.10, 660)                                                  # 지우개 빛
fx(T1('i8') + 0.1, S.ding(), 0.10, 660)                                                                                # '진짜 현실'
fx(T0('i10') + 0.1, tone(98, 2.4, 1.2) * 0.8, 0.22, 420); fx(T0('i11') + 0.1, tone(130.8, 2.4, 1.2) * 0.8, 0.20, 1500)   # 낮은 단음: 왼쪽 기계 · 오른쪽 문
fx(T0('i12') + 0.2, S.whoosh(max(1.0, tLock - T0('i12') - 0.4), 120, 900), 0.12)                                       # 덮개가 천천히 내려옴
fx(tLock, GM.clack(420) * 1.0, 0.55); fx(tLock + 0.03, S.stamp(), 0.35); fx(tLock + 0.06, GM.clack(980) * 0.6, 0.3)     # 철컥
fx(tLock + 0.1, tone(55, 3.0, 1.6), 0.3)                                                                                # 잠긴 뒤의 낮은 울림
# ---------- 전개 1 ----------
fx(T0('e13') - 0.4, S.whoosh(0.5, 300, 2000), 0.12)
fx(T0('e14') + 0.5, S.pop(560), 0.10, 1330)                                                                            # 생각 풍선
fx(T0('e15') + 0.15, S.boing(260, 520, 0.2), 0.08, 1000)                                                               # 주먹 불끈
fx(T0('e18') + 0.4, S.sparkle(6, 0.9), 0.10); fx(T0('e18') + 0.4, tone(880, 2.0, 0.9) * 0.4, 0.10)                    # 유리 껍데기가 드러남
fx(T0('e19') - 0.2, S.breath(0.9), 0.35, 880)                                                                          # 지친 한숨
fx(At('e20', '스마트폰', 0.5) - 0.1, wob(S.blip(1320), 0.02, 3.0), 0.12, 900)                                                    # 폰이 켜짐
# 피드가 0.95초마다 저절로 넘어감: 짧은 스침
s0 = T0('e21') - 0.15; t = s0
while t < T0('e22') - 0.2: fx(t + 0.05, S.whoosh(0.18, 1500, 6000), 0.05); t += 0.95
tP = At('e21', '쏟아', 0.75)
for i in range(9): fx(tP - 0.1 + i * 0.13, wob(S.blip(900 + (i % 4) * 220), 0.02, 2.4), 0.06, 400 + i * 140, 'hall')  # 쏟아지는 알림음(왜곡)
fx(At('e22', '나가는', 0.45) - 0.4, S.whoosh(0.3, 800, 4000), 0.07)
fx(At('e23', '레벨', 0.15) + 0.2, wob(S.stage(), 0.02, 2.0), 0.07, 700, 'hall')                                        # 레벨 업(멀리, 출렁)
fx(At('e23', '술', 0.4), wob(S.ding(), 0.03, 1.6), 0.05, 1100, 'hall')                                                 # 잔 부딪힘
for i in range(6): fx(T0('e23') + 0.8 + i * 1.4, wob(S.blip(700 + i * 90), 0.025, 2.8), 0.045, 500 + i * 160, 'hall')
tC = At('e24', '행복', 0.35) - 0.3
fx(tC, GM.rumble(2.6, 40, 200) * 0.5, 0.3); fx(tC + 0.3, S.sparkle(7, 1.2), 0.09); fx(tC + 0.3, tone(659, 2.5, 1.2) * 0.35, 0.08)   # 작은 유리 캡슐
pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.55, margin=11.0, max_cut=8.0)
print('mix', round(DUR, 1), 'peak', pk)
