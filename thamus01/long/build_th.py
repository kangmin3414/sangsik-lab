"""플라톤 편(글자가 기억을 망친다고 한 왕) 전체: 목소리(줄마다 화면 위치 · 공간 울림) + 배경음(수리점 → 옛 이집트 → 사무실 → 실험 → 사무실 → 통화·엔딩, 덕킹) + 효과음 → /dev/shm/th/mix.wav (스테레오, -14 LUFS).
소리 층은 zw/gfx_mix.py, 효과음은 zw/gf_sfx.py(모두 직접 합성). 사건 시각은 장면 코드(thgf.js ~ thgf4.js)의 thAt · thW와 같은 규칙으로 구한다(낱말 시각 + 0.05초, 못 찾으면 줄 길이의 비율).
낱말 위에 얹는 소리는 짧고 작게(0.3 아래), 가락은 말이 끝난 뒤에. 다 만든 뒤 qa_th.py로 줄마다 음성 인식을 돌려 말을 덮는 곳이 없는지 본다.
전화번호 가락은 지어낸 음(실제 전화기의 버튼 소리가 아니다): 엄마 번호 = TUNE_M, 제로 번호 = TUNE_Z(앞의 '공일공' 세 음만 같다)."""
import json, os, sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly, butter, lfilter
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE); sys.path.insert(0, '../../zw')
import gf_sfx as S, gfx_mix as GM
SR = 44100; O = '/dev/shm/th/'; B = O + 'bgm/'
TL = json.load(open('timeline_th.json')); L = {l['id']: l for l in TL['lines']}; DUR = TL['duration']
T0 = lambda k: L[k]['t0']; T1 = lambda k: L[k]['t1']
def At(lid, key, fb=0.5, n=0):
    l = L[lid]; ks = key if isinstance(key, (list, tuple)) else [key]
    for k in ks:
        k = k.replace(' ', ''); m = [w for w in l.get('words', []) if k in w['w'].replace(' ', '')]
        if len(m) > n: return l['t0'] + m[n]['t'] + 0.05
    return l['t0'] + fb * (l['t1'] - l['t0'])
def W(lid, n, fb=0.5):
    l = L[lid]; w = l.get('words', []); return l['t0'] + w[n]['t'] + 0.05 if len(w) > n else l['t0'] + fb * (l['t1'] - l['t0'])
M = GM.Mix(DUR)
# ---------- 목소리: 줄마다 자리와 공간 ----------
SCENE = {'thshop': ('room', 0.06, {'Z': 1000, 'J': 1280}), 'thtitle': (None, 0, {}), 'thegypt': ('yard', 0.10, {'K': 600, 'Z': 960, 'U': 1380, 'J': 840}),
         'thoffice': ('hall', 0.07, {'Z': 900, 'B': 1452, 'J': 1110}), 'thstudy': ('room', 0.04, {'J': 660, 'Z': 300}), 'thcall': ('hall', 0.07, {'Z': 900, 'J': 1110, 'O': 1076}), 'thend': ('room', 0.06, {'Z': 1000, 'J': 1280})}
def phone(w):      # 수화기 너머 목소리(38번): 좁은 띠만 남긴다
    b, a = butter(2, [380 / (SR / 2), 3100 / (SR / 2)], 'band'); return lfilter(b, a, w) * 1.25
def norm(w, target=0.085):
    a = np.abs(w); act = w[a > a.max() * 0.05]; r = float(np.sqrt(np.mean(act ** 2))) if len(act) else 0; return w * float(np.clip(target / (r + 1e-9), 0.5, 2.6))
for l in TL['lines']:
    if not l.get('v'): continue
    c = l['clip']; w, sr = sf.read(c['take'], dtype='float32'); w = (w.mean(1) if w.ndim > 1 else w)[c['a0']:c['a1']]; w = resample_poly(w, 441, 240) if sr == 24000 else w
    w = norm(w.astype(np.float64)); room, wet, pos = SCENE[l['scene']]
    if l['v'] == 'N' or room is None: M.voice(w, l['t0'])
    elif l['id'] == 'c37': M.voice(w, l['t0'], x=1130, room='hall', wet=0.15)          # 회상 속의 엄마
    elif l['id'] == 'c38': M.voice(phone(w), l['t0'], x=520, room=None)               # 수화기 너머(작은 창)
    else: M.voice(w, l['t0'], x=pos.get(l['v'], 960), room=room, wet=wet)
# ---------- 사건 시각(장면 코드와 같은 식) ----------
h1, h2, h3, h4, h5, h6, k0, h7 = (T0(k) for k in ('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'k0', 'h7'))
tStop = h1 - 0.3; tFace = At('h1', '하나도', 0.55) - 0.12; tNone = At('h1', '없네', 0.86); tForm2 = At('h2', '연락받을', 0.4) - 0.15; tTick = At('h2', '멈췄', 0.9)
tJ = h3 - 0.14; tCnt = At('h3', ['천', '개', '넘게'], 0.22); tAll = At('h3', '전부', 0.68); tIn = At('h3', ['안', '저'], 0.88) - 0.1
tNm = At('h5', '저장이', 0.18) + 0.1; tMem = At('h5', '기억할', 0.36) - 0.15; tBack = At('h5', '꼭', 0.84) - 0.12
tA = [tMem + 0.25, At('h5', ['바다다', '받아다', '얼른'], 0.62) - 0.25, At('h5', ['넣어', '폰에'], 0.72) - 0.2]
tSave = h6 + 0.05; tForget = At('h6', '잊어도', 0.5); tMorph = At('h7', ['2400', '이천', '년'], 0.56) - 0.25
e = {n: T0('e%d' % n) for n in range(8, 22)}
tOpen = At('e8', ['옛', '이집트'], 0.28) - 0.3; tNmU = At('e8', ['우트', '발명의'], 0.5) + 0.25; tItem = At('e8', ['새', '발명품'], 0.64); tNmK = At('e8', '왕을', 0.83) + 0.1
tAll9 = At('e9', '전부', 0.2); tTurn = At('e9', '어째선지', 0.56) - 0.05; tZn = At('e9', '제로', 0.8) + 0.1
tGl = At('e10', '글자', 0.14); tGi = At('e10', '기억도', 0.5); tFl = At('e10', '기억과', 0.78); tYak = At('e10', ['약이', '지혜의'], 0.92) + 0.1
tAn = At('e11', ['안', '외워'], 0.5); tSv = [W('e12', 0, 0.02), W('e12', 1, 0.36), W('e12', 2, 0.7)]
tAb = At('e13', '아버지', 0.44); tJa = At('e13', '자식', 0.57); tIj = At('e14', ['잊음', '이쯤', '이즘', '마음에'], 0.25); tMit = At('e14', '믿고', 0.6)
tZe = e[15] + 0.12; tSet = At('e16', '셋째', 0.29); tDul = At('e16', '둘째', 0.57)
tAni = At('e19', '아니', 0.5); tGwi = At('e19', ['귀띔', '귀뜸', '귀'], 0.75); tSlap = tGwi + 0.32
tKnow = At('e20', '아는', 0.55); tSeem = At('e20', '보일', 0.84); tFz = At('e21', '대답', 0.33) + 0.45; tCl = At('e21', ['나오지', '않습니다'], 0.8) + 0.25
# ---------- 배경음: 수리점 곡은 7번의 "2,400년 전"에서 옛 이집트 곡으로 넘어간다(종이가 파피루스로 바뀌는 자리) ----------
M.bed(B + 'shop.mp3', 0, tMorph + 1.3, g=0.27, fin=0.8, fout=1.7)
o22, o23, o24, o30, o31, o32, o33 = (T0('o%d' % n) for n in (22, 23, 24, 30, 31, 32, 33)); r = {n: T0('r%d' % n) for n in range(25, 30)}; c = {n: T0('c%d' % n) for n in range(34, 45)}; f = {n: T0('f%d' % n) for n in range(45, 52)}
M.bed(B + 'court.mp3', tMorph + 0.15, o22 + 0.7, g=0.27, fin=1.5, fout=2.2, off=3.0)                  # 곡 첫머리 3초는 건너뛴다(VAD 점검)
M.bed(B + 'office.mp3', o22 - 0.4, r[25] + 0.6, g=0.25, fin=1.0, fout=1.6, off=3.0)
M.bed(B + 'study.mp3', r[25] - 0.4, o30 + 0.7, g=0.25, fin=1.0, fout=1.8, off=6.0)
M.bed(B + 'office.mp3', o30 - 0.3, c[34] + 1.0, g=0.25, fin=1.2, fout=2.2, off=3.0 + (r[25] + 0.6 - (o22 - 0.4)))
M.bed(B + 'warm.mp3', c[34] - 0.2, DUR, g=0.26, fin=2.2, fout=3.0)
M.amb('office', 0.2, k0 - 0.3, rel_db=-14, seed=5); M.amb('yard', e[8] + 0.6, tFz + 0.4, rel_db=-14, seed=7)
M.amb('office', o22 + 0.3, r[25] - 0.3, rel_db=-14, seed=9); M.amb('office', o30 + 0.2, c[37] - 0.6, rel_db=-14, seed=9); M.amb('office', f[47] + 0.2, f[50] - 0.3, rel_db=-14, seed=5)
M.bed_gain(T0('h4') - 0.1, T1('h4') + 0.1, 0.5, ramp=0.4)                      # 4번(말 없음): 폰이 꺼지는 소리가 들리게
M.bed_gain(e[18] - 0.15, T1('e18') + 0.15, 0.16, ramp=0.3)                    # 18번(말 없음): 어색한 침묵. 바람만
M.bed_gain(o24 - 0.1, T1('o24') + 0.1, 0.45, ramp=0.3)                         # 24번(말 없음): 팀장의 눈빛
M.bed_gain(c[35] - 0.2, T1('c35') + 0.2, 0.3, ramp=0.4)                          # 35번(말 없음): 번호 가락이 또렷하게
M.bed_gain(c[38] - 1.7, c[38] - 0.1, 0.4, ramp=0.3)                              # 신호음
M.bed_gain(T1('c44') + 0.2, f[45] - 0.3, 0.45, ramp=0.3)                         # 제로가 번호를 불러 준다(가락)
M.bed_gain(f[47] - 0.1, T1('f47') + 0.1, 0.55, ramp=0.4)                         # 47번(말 없음)
M.bed_gain(T1('f51') + 0.15, T1('f51') + 2.9, 0.5, ramp=0.4)                     # 마지막 가락
def fx(t, w, g=1.0, x=960, room=None): M.sfx(w, t, g, x, room)
R = 'room'; Y = 'yard'
def buzz(d=0.25, f=34):      # 지직: 화면이 깨질 때(톱니 + 잡음을 빠르게 끊는다)
    t_ = np.arange(int(d * SR)) / SR; b, a = butter(2, [900 / (SR / 2), 5200 / (SR / 2)], 'band'); n = lfilter(b, a, np.random.default_rng(4).standard_normal(len(t_)))
    return (n * 0.6 + np.sign(np.sin(2 * np.pi * 180 * t_)) * 0.12) * (np.sin(2 * np.pi * f * t_) > 0.1) * np.minimum(1, (d - t_) / 0.03) * 0.5
# ---------- [훅] 수리점 ----------
for i in range(4): fx(0.25 + (tStop - 0.4) * i / 4, S.scribble(0.13), 0.9, 820 + i * 40)                     # 접수증에 010 - 를 쓴다
fx(tStop + 0.02, S.tick(620), 0.3, 990)                                                                    # 펜이 멈춘다
fx(tFace + 0.25, S.pop(700), 0.24, 1672)                                                                   # 머릿속 칸(텅 빔)
fx(tNone, S.blip(392), 0.13, 1672); fx(T1('h1') + 0.12, S.question(), 0.22, 1150)
fx(h2 + 0.1, S.pop(760), 0.24, 262)
for i in range(int(h2 + 0.6), int(tForm2)): fx(i + 0.5, S.tick(900 if i % 2 else 760), 0.045, 1500)         # 벽시계(가게 전체가 보이는 동안)
fx(tForm2 - 0.04, S.whoosh(0.3, 600, 3000), 0.13); fx(At('h2', '연락받을', 0.4), S.blip(660), 0.11, 700); fx(tTick, S.tick(520), 0.26, 1000)
fx(tJ, S.pop(880), 0.42, 1300, R); fx(tJ + 0.05, S.sparkle(3, 0.2), 0.18, 1300)                              # 저장이 등장(말 바로 앞)
fx(tCnt, S.blip(880), 0.12, 1700)                                                                           # 저장 2,148
fx(tAll - 0.05, S.boing(), 0.08, 1250, R); fx(tAll + 0.5, S.land(), 0.34, 1150, R)                           # 폰 쪽으로 폴짝
fx(tIn + 0.05, GM.clack(700), 0.14, 1700)                                                                   # 자물쇠
u4 = T0('h4')                                                                                               # 4번: 깨진 폰이 한 번 켜졌다가 꺼진다
fx(u4 + 0.3, S.blip(1046), 0.2, 960); fx(u4 + 0.48, S.coin(), 0.3, 960); fx(u4 + 1.45, buzz(0.25), 0.5, 960); fx(u4 + 1.7, S.iris_close(0.3), 0.5, 960); fx(u4 + 1.72, S.land(), 0.3, 960)
fx(u4 + 1.95, S.whoosh(0.28, 800, 5000), 0.22, 1500); fx(u4 + 1.98, S.rustle(0.22), 0.2, 1500); fx(u4 + 2.2, S.strike(0.32), 0.3, 1500)
fx(tNm, S.pop(760), 0.2, 1430); fx(tMem - 0.1, S.whoosh(0.32, 500, 3500), 0.15)
for i, t0 in enumerate(tA):                                                                                  # 회상: 쪽지 → 저장이 → 폰
    fx(t0, S.pop(700 + i * 90), 0.15, 1040); fx(t0 + 0.56, S.whoosh(0.28, 1200, 6000), 0.07, 1300); fx(t0 + 0.86, S.blip([1318.5, 1568, 1975.5][i]), 0.13, 1040)
fx(tBack - 0.05, S.whoosh(0.25, 500, 3500), 0.1)
fx(tSave, S.coin(), 0.2, 1400); fx(tForget + 0.05, S.iris_close(0.3), 0.1, 1150)                             # "저장!" 띠링 / "잊어도" 쪽지 자국이 스르르
# ---------- 제목 카드 ----------
fx(k0 - 0.6, S.whoosh(0.55, 900, 6000), 0.26); fx(k0 + 0.3, GM.slap(), 1.0); fx(k0 + 0.3, S.stamp(), 0.6); fx(k0 + 0.46, S.stage(), 0.42); fx(k0 + 0.52, S.boing(), 0.18, 1570)
# ---------- 7번: 빈칸 줄 → 파피루스 ----------
fx(h7 - 0.6, S.whoosh(0.55, 900, 6000), 0.2); fx(h7 + 0.1, S.rustle(0.25), 0.1, 1200)
fx(tMorph, S.whoosh(1.3, 200, 1600), 0.13); fx(tMorph + 0.2, S.sparkle(5, 0.7), 0.12)
fx(tMorph + 0.35, S.pop(700), 0.13, 238); fx(At('h7', '플라톤', 0.78), S.pop(760), 0.13, 326)                         # 시대 칩 둘: '2,400년 전', '플라톤 『파이드로스』'
# ---------- [옛이야기] 옛 이집트 ----------
fx(e[8] - 0.05, S.scribble(0.95), 0.5, 960)                                                                  # 먹그림이 그려진다
fx(tOpen, S.rustle(0.5), 0.26); fx(tOpen + 0.02, S.whoosh(0.85, 300, 2500), 0.2); fx(tOpen + 0.7, S.pop(760), 0.2, 222)
fx(tNmU, S.pop(700), 0.17, 1400, Y); fx(tNmK, S.pop(620), 0.17, 500, Y)
for i in range(5): fx(tItem + i * 0.28, S.blip(523.3 * 2 ** ([0, 2, 4, 7, 9][i] / 12)), 0.1, 1500 + i * 60)
rng = np.random.default_rng(3); tb = e[8] + 2.6
while tb < tFz - 1.0:                                                                                        # 멀리서 새(18번의 침묵은 비워 둔다)
    if not (e[18] - 0.6 < tb < T1('e18') + 0.4):
        for j in range(int(rng.integers(1, 4))): fx(tb + j * 0.17, GM.chirp(3000 + rng.random() * 900, 3900 + rng.random() * 900, 0.09 + rng.random() * 0.05), 0.09, float(rng.choice([200, 1700, 1500, 400])), Y)
    tb += 3.4 + rng.random() * 4.0
fx(tAll9 - 0.3, S.pop(700), 0.18, 1700)
for i in range(5): fx(tAll9 + i * 0.22, S.tick(1100 + i * 90), 0.14, 1570 + i * 66)                          # 머릿속 칸이 다섯 장으로 찬다
fx(tTurn + 0.1, S.question(), 0.17, 1100); fx(tZn, S.pop(820), 0.2, 1330); fx(T1('e9') + 0.12, S.sparkle(3, 0.25), 0.15, 1330)
fx(tGl - 0.02, S.whoosh(0.4, 500, 4000), 0.22, 1250, Y); fx(tGl + 0.3, S.sparkle(4, 0.3), 0.12, 1240)       # 덮개를 걷는다
for i in range(3): fx(tGi + 0.25 + i * 0.16, S.tick(700), 0.07, 760)                                        # 왕: …
fx(tFl, S.pop(900), 0.16, 1290, Y); fx(tFl + 0.08, S.slosh(0.3), 0.12, 1290, Y); fx(tYak, S.pop(660), 0.15, 1244); fx(T1('e10') + 0.1, S.sparkle(4, 0.3), 0.16, 1244)
fx(tAn, S.ding(), 0.12, 1080)
for i, t0 in enumerate(tSv):                                                                                 # "저장! 저장! 저장!" 쪽지가 두루마리가 된다
    fx(t0, S.blip([1318.5, 1568, 1975.5][i]), 0.12, 700); fx(t0 + 0.05, S.whoosh(0.3, 1200, 6000), 0.07, 800)
    td = t0 + (0.46 if i < 2 else 0.32); fx(td, GM.clack(300 + i * 40), 0.26, 1000, Y); fx(td, S.pop(520 + i * 60), 0.2, 1000)
fx(tAb + 0.1, S.rustle(0.25), 0.1, 1400, Y)                                                                  # 테우트가 두루마리를 끌어안는다
fx(tIj, S.low(174.6, 1.5), 0.12); fx(tIj + 0.32, S.boing(300, 620, 0.22), 0.13, 1100); fx(tIj + 0.55, S.pop(620), 0.12, 1250); fx(tMit, S.rustle(0.22), 0.08, 960, Y)      # 머릿속 가운데 칸에 싹
fx(tZe, S.bang(), 0.08, 1000)
fx(tSet, S.pop(760), 0.18, 1000); fx(tSet + 0.02, S.rustle(0.2), 0.1, 1000, Y); fx(tDul, S.blip(988), 0.12, 900); fx(T1('e16') + 0.08, S.coin(), 0.2, 900)
fx(e[17] - 0.14, S.pop(420), 0.12, 1000)
# 18번: 바람 + 굴러가는 마른 풀 + 딴청 휘파람
M.sfx2(GM.gust(2.0), e[18] + 0.1, 0.55)
for i in range(6): fx(e[18] + 0.35 + i * 0.3, S.rustle(0.12), 0.08, 1500 - i * 170, Y)
fx(e[18] + 0.8, S.whistle(0.26), 0.2, 1380, Y); fx(e[18] + 1.14, S.whistle(0.34), 0.17, 1380, Y)
# 19번: ✕ 도장 → '귀띔의 약' 꼬리표(말 위라 작게)
fx(tAni, S.strike(0.2), 0.2, 1244, Y); fx(tAni + 0.02, S.stamp(), 0.26, 1244)
fx(tSlap - 0.22, S.whoosh(0.22, 1200, 6000), 0.14, 1244); fx(tSlap, GM.slap(), 0.42, 1244, Y); fx(tSlap, S.pop(520), 0.16, 1244); fx(tSlap + 0.05, GM.flutter(0.7), 0.1, 1200, Y); fx(T1('e19') + 0.12, S.ding(), 0.2, 1244)
# 20번: 겉보기 / 머릿속 막대
fx(e[20] + 0.1, S.pop(700), 0.17, 1620)
for i in range(4): fx(e[20] + 0.05 + i * 0.08, S.tick(900 + i * 60), 0.08, 960)
for i in range(7): fx(tKnow - 0.1 + i * 0.14, S.blip(523.3 * 2 ** ([0, 2, 4, 5, 7, 9, 11][i] / 12)), 0.09, 1500 + i * 40)
fx(tSeem, S.tick(500), 0.12, 1620); fx(T1('e20') + 0.15, S.hurt(), 0.2, 1620)
# 21번: 그림으로 굳고 책이 덮인다
fx(tFz - 0.15, S.pop(600), 0.14, 1180); fx(tFz, GM.clack(260), 0.22); fx(tFz, S.whoosh(0.35, 300, 1500), 0.1)
fx(tCl, S.whoosh(0.6, 200, 1800), 0.11); fx(tCl + 0.6, S.stamp(), 0.6); fx(tCl + 0.6, S.land(), 0.5)
# ================= 22번부터 =================
H = 'hall'; N_ = S.N
TUNE = [0.4, 0.59, 0.78, 1.16, 1.35, 1.54, 1.73, 2.11, 2.3, 2.49, 2.68]                                     # thgf4.js의 TH_TUNE(3 · 4 · 4)
TUNE_M = [N_[k] for k in ('E5', 'G5', 'E5', 'A5', 'G5', 'E5', 'D5', 'E5', 'G5', 'A5', 'C6')]                 # 엄마 번호(지어낸 가락)
TUNE_Z = [N_[k] for k in ('E5', 'G5', 'E5', 'D5', 'E5', 'G5', 'A5', 'C6', 'A5', 'G5', 'E5')]                 # 제로 번호(앞 세 음만 같다)
def key(fq, d=0.2): return S.mix(S.note(fq, d, d * 0.55, 'sin') * 0.9, S.tick(1800) * 0.25)      # 번호 한 자리 = 한 음
def tone(fq, d, trem=0, g=0.3):      # 전화기 속의 긴 음(지어낸 높이)
    t_ = np.arange(int(d * SR)) / SR; w = np.sin(2 * np.pi * fq * t_) * (1 if not trem else 0.55 + 0.45 * np.sin(2 * np.pi * trem * t_)); return phone(w * np.minimum(1, t_ / 0.03) * np.minimum(1, (d - t_) / 0.05)) * g
def bubbles(t0, t1, x=1300, g=0.05, seed=2):      # 찌개 끓는 소리
    q = np.random.default_rng(seed); tt = t0
    while tt < t1: fx(tt, S.pop(210 + q.random() * 160), g * (0.6 + 0.8 * q.random()), x, R); tt += 0.09 + q.random() * 0.22
# ---------- [현대 1] 22~24번: 사무실 ----------
tYo = At('o22', '요점', 0.62); tAi = At('o23', ['AI', '에이'], 0.16); tGong = At('o23', '공유', 0.42); tChoi = At('o23', ['최종', '11월'], 0.78); tKing = o24 + 0.3
fx(o22 - 0.12, S.whoosh(0.5, 400, 3500), 0.18, 1300); fx(o22 + 0.4, S.pop(620), 0.06, 1420)                     # 덮인 책 → 팀장의 서류철
fx(o22 + 0.3, S.pop(760), 0.05, 262); fx(tYo + 0.02, GM.clack(480), 0.13, 1420, H)                              # 시각 칩 / 서류철을 톡
fx(o23 - 0.1, S.bang(), 0.09, 1050)
for i in range(3): fx(tAi + 0.15 + i * 0.15, S.tick(720), 0.06, 1050)
fx(tGong, S.pop(700), 0.13, 1190); fx(tChoi, S.blip(988), 0.1, 1090); fx(T1('o23') + 0.1, S.coin(), 0.18, 1090)    # 폴더 그림 → 위치 핀
for i in range(3): fx(o24 + 0.1 + i * 0.13, S.tick(640), 0.12, 1400)                                           # 팀장: …
fx(tKing, S.low(130.8, 1.55), 0.34); fx(tKing, S.whoosh(0.45, 150, 1200), 0.2, 1160); fx(tKing + 1.3, S.iris_close(0.3), 0.2, 1160)   # 벽의 그림자가 잠깐 왕이 된다
# ---------- [연구] 25~29번: 2011년 실험 ----------
tSci = At('r25', ['사이언스', '학술지'], 0.24) + 1.2; tPp = At('r25', '사람들', 0.49) - 0.2; tSen = At('r25', ['상식', '문장'], 0.61); tForty = At('r25', ['40', '마흔'], 0.75)
tSaveC = At('r26', '저장된다', 0.22); tErase = At('r26', '지워진다', 0.62)
tM1 = At('r27', '믿은', 0.32, 0); tSet3 = At('r27', ['세골', '셋', '세'], 0.47); tM2 = At('r27', '믿은', 0.7, 1); tDul2 = At('r27', ['둘골', '둘', '두골'], 0.86)
tMun = At('r29', '문장보다', 0.15); tNeo = At('r29', ['넣어', '문장을'], 0.5); tPol = At('r29', '폴더를', 0.62)
fx(r[25] - 0.6, S.whoosh(0.55, 900, 6000), 0.2); fx(r[25] + 0.05, S.pop(700), 0.14); fx(tSci, S.pop(760), 0.1, 436)
fx(tPp, S.pop(560), 0.12); fx(tPp + 0.06, S.land(), 0.14)
for i in range(0, 40, 3): fx(tSen + (tForty + 0.5 - tSen) * i / 39 + 0.34, S.tick(900 + i * 22), 0.055, 620 + (i % 8) * 86)   # 문장 카드가 모인다(자판 소리처럼)
fx(tForty + 0.84, S.blip(1318.5), 0.1, 1500)
fx(r[26] - 0.1, S.whoosh(0.5, 400, 3000), 0.08); fx(tSaveC, S.pop(760), 0.1, 510); fx(tSaveC + 0.04, S.blip(880), 0.09, 510); fx(tErase, S.pop(620), 0.1, 1410); fx(tErase + 0.05, S.strike(0.18), 0.08, 1410)
fx(tM1, S.tick(700), 0.07, 1410); fx(tM2, S.tick(700), 0.07, 510)
for k in range(3): fx(tSet3 + k * 0.14, S.blip(784 * 2 ** (k * 2 / 12)), 0.1, 1220 + k * 42)                  # 열에 셋
for k in range(2): fx(tDul2 + k * 0.14, S.blip(784 * 2 ** (k * 2 / 12)), 0.1, 320 + k * 42)                   # 열에 둘
fx(T1('r27') + 0.1, S.ding(), 0.14)
fx(r[28] - 0.12, S.pop(880), 0.3, 660, R); fx(r[28] - 0.07, S.sparkle(3, 0.2), 0.14, 660); fx(T1('r28') + 0.06, S.boing(240, 150, 0.2), 0.16, 230)   # 저장이 뿌듯 / 제로 째릿
fx(r[29] - 0.15, S.whoosh(0.35, 500, 3500), 0.09)
for i in range(5): fx(r[29] + 0.05 + i * 0.06, S.tick(820 + i * 70), 0.07, 300 + i * 152); fx(tNeo + i * 0.1 + 0.3, S.blip(659.3 * 2 ** (i * 2 / 12)), 0.07, 300 + i * 152)
fx(tMun - 0.25, S.pop(660), 0.1, 1410); fx(tPol + 0.5, S.blip(988), 0.09, 1310); fx(T1('r29') + 0.1, S.coin(), 0.17, 1310)
# ---------- [현대 2] 30~33번: 사무실(저장이의 대답) ----------
tMeo = At('o30', '머리에', 0.52); tKk = At('o31', '꽉', 0.72); tTeu = At('o32', ['테우트', '태우트'], 0.1); tSae = At('o32', ['맡겨', '새'], 0.52); tDeul = At('o32', '들어온', 0.78)
tYr = At('o33', ['2400', '이천'], 0.3); tGeon = At('o33', ['건너', '건넣'], 0.51); tGeul = At('o33', '글자로', 0.78); tLand = tGeon + 1.35
fx(o30 - 0.6, S.whoosh(0.55, 900, 6000), 0.18); fx(o30 - 0.1, S.pop(880), 0.24, 1110, H); fx(o30 + 0.1, S.pop(760), 0.09, 190)
fx(tMeo, S.blip(392), 0.1, 1700); fx(T1('o30') + 0.1, S.hurt(), 0.18, 900)
fx(tKk, S.letters(9, 0.045, 620), 0.1, 900); fx(tKk + 0.3, S.land(), 0.2, 900, H); fx(tKk + 0.4, S.pop(700), 0.1, 1100); fx(T1('o31') + 0.3, S.iris_close(0.28), 0.13, 900)   # 상상: 쪽지 탑
fx(tTeu, S.pop(620), 0.12, 300); fx(tTeu + 0.02, S.rustle(0.22), 0.08, 300); fx(tTeu + 0.9, S.blip(1318.5), 0.1, 200)                        # 21번의 그림 + 빈 말풍선에 저장이
fx(tSae - 0.1, S.pop(700), 0.11, 1580)
for i in range(3): fx(tSae + 0.35 + i * 0.22, S.tick(700 + i * 60), 0.06, 1560)
for i in range(6): fx(tDeul - 0.05 + i * 0.14, S.blip(523.3 * 2 ** ([0, 2, 4, 7, 9, 12][i] / 12)), 0.075, 1560 + i * 20)
fx(T1('o32') + 0.1, S.ding(), 0.14, 1580)
fx(tYr - 0.2, S.pop(700), 0.12, 780); fx(tGeon - 0.3, S.whoosh(tLand - tGeon, 300, 2400), 0.08, 780)
for i in range(5): fx(tGeon - 0.2 + (tLand - tGeon) * i / 5.6, S.tick(1300 if i % 2 else 900), 0.06, 340 + i * 215)                         # 해 · 달 · 해 · 달
fx(tLand, S.land(), 0.24, 906, H); fx(tLand + 0.02, S.pop(560), 0.14, 906); fx(tLand + 0.1, S.sparkle(3, 0.25), 0.1, 906)                   # 책상 위의 책
fx(tGeul, S.scribble(0.7), 0.3, 980); fx(T1('o33') + 0.1, S.coin(), 0.16, 1110)
# ---------- [감동] 34~44번: 책상 전화 ----------
tHa = At('c34', '하나도', 0.1); tSu = At('c34', ['수화기', '수학'], 0.77); tGw = At('c36', ['귀띔', '귀'], 0.21); tAnC = At('c36', ['안에', '적혀'], 0.72)
tR1 = c[38] - 1.5; tR2 = c[38] - 0.8; tMunC = At('c39', '문자', 0.76); tBap = At('c39', ['먹었어', '밥'], 0.89); tYong = At('c40', '용케', 0.64); tEom = At('c41', '엄마도', 0.59); tGil = At('c42', ['기르', '길', '내가'], 0.6); tO = At('c43', '오늘', 0.52)
fx(c[34] + 0.1, S.pop(760), 0.09, 190); fx(At('c34', '제로는', 0.45) - 0.28, S.question(), 0.16, 1050)
fx(tSu - 0.05, GM.clack(420), 0.14, 720, H); fx(tSu + 0.45, S.bang(), 0.07, 1200)
M.sfx(tone(392, max(0.3, c[35] + TUNE[0] - 0.12 - (tSu + 0.3)), g=0.05), tSu + 0.3, 1.0, 760)                                             # 뚜— (수화기를 든 동안)
for i, x in enumerate(TUNE): fx(c[35] + x, key(TUNE_M[i]), 0.5, 960)                                                                      # 35번: 손가락이 먼저 안다
fx(T1('c35') - 0.05, S.sparkle(3, 0.3), 0.1, 960)
fx(c[36] - 0.3, S.boing(), 0.1, 1080)
for i in range(2): fx(c[36] + 0.12 + i * 0.3, GM.creak(0.2), 0.08, 1000)                                                                  # 쪽지를 떼려는데 안 떼어진다
fx(tGw + 0.2, S.sparkle(4, 0.4), 0.11, 960); fx(tAnC, S.heart(), 0.09, 900); fx(T1('c36') + 0.1, S.ding(), 0.17, 900)
fx(c[37] - 0.5, S.whoosh(0.6, 300, 2600), 0.15); fx(c[37] - 0.45, S.arp(['E5', 'G5', 'B5'], 0.11, 0.42, 0.26), 0.12)                      # 회상이 열린다
fx(At('c37', ['번호', '이'], 0.5) - 0.45, S.pop(700), 0.1, 600); fx(T1('c37') + 0.5, S.whoosh(0.45, 300, 2200), 0.1)
for tr in (tR1, tR2): M.sfx(tone(494, 0.5, trem=22, g=0.22), tr, 1.0, 720)                                                                # 신호음 두 번
fx(c[38] - 0.25, GM.clack(620), 0.14, 720); fx(c[38] - 0.22, S.pop(760), 0.2, 250)                                                        # 받았다 + 작은 창
fx(tMunC, S.pop(700), 0.09, 262); fx(tBap, S.blip(1318.5), 0.08, 380); fx(T1('c39') + 0.05, S.coin(), 0.15, 380)
for n in (40, 42, 44): bubbles(c[n] - 0.1, (f[45] - 0.3 if n == 44 else c[n + 1] - 0.2), 1330, 0.045, n)
for i in range(3): fx(c[40] + 0.5 + i * 1.1, S.tick(2300), 0.05, 1330, R)                                                                 # 국자가 냄비에
fx(tYong + 0.1, S.blip(1175), 0.07, 1230)
fx(c[41] + 0.25, S.sparkle(3, 0.3), 0.09, 1000); fx(tEom + 0.3, S.heart(), 0.08, 1050)
for i in range(2): fx(tGil - 0.4 + i * 0.3, S.whoosh(0.2, 900, 5000), 0.07, 1250)                                                         # 국자로 손사래
fx(tO, S.step(), 0.14, 1000, H); fx(tO + 0.28, S.step(), 0.14, 1000, H)                                                                   # 빈 주머니를 톡톡
for i in range(3): fx(c[44] + (0.05, 0.4, 0.75)[i], key(TUNE_Z[i], 0.16), 0.13, 1260)                                                     # 엄마: 공 · 일 · 공
fx(T1('c44') + 0.05, S.question(), 0.13, 930)
for i in range(8): fx(T1('c44') + 0.35 + i * 0.26, key(TUNE_Z[3 + i]), 0.42, 1260)                                                        # 제로가 불러 준다 → 엄마 머릿속 칸
fx(T1('c44') + 0.35 + 7 * 0.26 + 0.12, S.sparkle(4, 0.35), 0.16, 1260)
# ---------- [여운] 45~51번 ----------
tGeulF = At('f45', '글자보다', 0.44); tMa = At('f45', ['마음에', '사람의'], 0.79)
fx(f[45] - 0.6, S.whoosh(0.55, 900, 6000), 0.16); fx(f[45] - 0.08, S.scribble(0.9), 0.4, 960); fx(f[45] + 0.3, S.pop(760), 0.09, 326)
fx(tGeulF, S.pop(660), 0.1, 1090); fx(tMa, S.sparkle(5, 0.9), 0.09, 1150); fx(tMa + 0.8, S.heart(), 0.09, 1250); fx(T1('f45') + 0.1, S.ding(), 0.14, 1250)
tAnF = At('f46', ['안에', '제로'], 0.3); tYeol = At('f46', ['11', '열한'], 0.74); t0d = tYeol + 0.35 - 2.3; tEnd = t0d + TUNE[10] + 0.25
fx(f[46] - 0.6, S.whoosh(0.55, 900, 6000), 0.14); fx(f[46] + 0.47, GM.clack(380), 0.15, 720, H); fx(tAnF, S.heart(), 0.08, 900)
_w46 = [(L['f46']['t0'] + w['t'] - 0.05, L['f46']['t0'] + (L['f46']['words'][j + 1]['t'] if j + 1 < len(L['f46']['words']) else L['f46']['t1'] - L['f46']['t0'])) for j, w in enumerate(L['f46']['words'])]; _w46 = [(a_, min(b_, a_ + 0.75)) for a_, b_ in _w46]
for i, x in enumerate(TUNE): tn = t0d + x - 0.4; fx(tn, key(TUNE_M[i], 0.16), 0.08 if any(a_ - 0.1 < tn < b_ for a_, b_ in _w46) else 0.24, 430)                                                            # 가슴 안의 열한 자리(말 위라 작게)
fx(tEnd, S.whoosh(0.4, 800, 5000), 0.08, 1300); fx(tEnd + 0.4, S.pop(820), 0.14, 1700); fx(tEnd + 0.45, S.coin(), 0.2, 1700)               # [기억 1]
tOn = f[47] + 0.35; tThud = f[47] + 1.05
fx(f[47] - 0.6, S.whoosh(0.55, 900, 6000), 0.14); fx(f[47] + 0.1, S.pop(760), 0.12, 262)
fx(tOn - 0.05, S.blip(1046), 0.2, 1000); fx(tOn + 0.12, S.coin(), 0.3, 1000)                                                              # 폰이 켜진다(4번과 같은 소리)
fx(tOn + 0.2, S.letters(14, 0.05, 900), 0.13, 1150); fx(tOn + 0.2, S.whoosh(0.7, 1200, 6000), 0.08, 1150)                                 # 쪽지가 바구니로
fx(tThud, S.land(), 0.42, 1250, R); fx(tThud, S.pop(520), 0.2, 1250); fx(tThud + 0.25, S.equip(), 0.24, 1840); fx(tThud + 0.6, S.sparkle(4, 0.3), 0.13, 1250)
for i in range(int(f[47] + 2), int(f[50] - 0.5)): fx(i + 0.5, S.tick(900 if i % 2 else 760), 0.035, 420)                                   # 벽시계
tJi = At('f48', '지워졌다', 0.05); tHaF = At('f49', '하나를', 0.28); tAp = At('f49', ['합니다', '압니다', '제로만'], 0.9)
fx(f[48] - 0.1, S.pop(700), 0.13, 1100); fx(tJi, S.flip(), 0.1, 1100); fx(T1('f48') + 0.08, S.blip(1175), 0.12, 1100)
for i in range(11): fx(tHaF + 2.6 * (i + 1) / 11, S.tick(1150 + i * 45), 0.07, 700 + i * 4)                                              # 둘째 칸에 새 점 열한 개(가락은 들려주지 않는다)
fx(tHaF + 2.95, S.whoosh(0.4, 800, 5000), 0.07, 1300); fx(tHaF + 3.4, S.pop(820), 0.1, 1700); fx(tHaF + 3.43, S.blip(1318.5), 0.09, 1700)      # 새 칸이 [머릿속]으로 → [기억 2]
fx(tAp, S.heart(), 0.09, 900); fx(T1('f49') + 0.12, S.ding(), 0.16, 1640)
fx(f[50] - 0.6, S.whoosh(0.55, 900, 6000), 0.14); fx(f[50] + 0.05, S.rustle(0.3), 0.14); fx(f[50] + 0.25, S.pop(700), 0.14, 900); fx(f[50] + 1.25, S.sparkle(4, 0.6), 0.09, 960)
for i, x in enumerate(TUNE): fx(T1('f51') + 0.1 + x * 0.95, key(TUNE_M[i], 0.26), 0.3, 960)                                               # 끝: 빈칸 아래 점 열한 개의 가락
MARGIN = float(os.environ.get('TH_MARGIN', 12)) or None      # 말 여유 지키기: 줄마다 말소리 띠에서 목소리가 배경음보다 12dB는 크게
pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.6, stems=O + 'stems.npz' if os.environ.get('TH_STEMS') else None, margin=MARGIN, max_cut=float(os.environ.get('TH_MAXCUT', 8)))
cut = [(t, m, c) for t, m, c in M.margin_log if c > 0.05]
print('dur', round(DUR, 2), 'peak raw', round(pk, 2), '| 말 여유 지키기: 배경음을 더 낮춘 줄', len(cut), [(next((l['id'] for l in TL['lines'] if abs(l['t0'] - t) < 0.3), t), m, -c) for t, m, c in cut])
