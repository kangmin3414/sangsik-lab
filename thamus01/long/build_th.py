"""플라톤 편(글자가 기억을 망친다고 한 왕) 1막 샘플: 목소리(줄마다 화면 위치 · 공간 울림) + 배경음(수리점 → 옛 이집트, 덕킹) + 효과음 → /dev/shm/th/mix.wav (스테레오, -14 LUFS).
소리 층은 zw/gfx_mix.py, 효과음은 zw/gf_sfx.py(모두 직접 합성). 사건 시각은 장면 코드(thgf.js · thgf2.js)의 thAt · thW와 같은 규칙으로 구한다(낱말 시각 + 0.05초, 못 찾으면 줄 길이의 비율).
낱말 위에 얹는 소리는 짧고 작게(0.3 아래), 가락은 말이 끝난 뒤에. 다 만든 뒤 qa_th.py로 줄마다 음성 인식을 돌려 말을 덮는 곳이 없는지 본다."""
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
SCENE = {'thshop': ('room', 0.06, {'Z': 1000, 'J': 1280}), 'thtitle': (None, 0, {}), 'thegypt': ('yard', 0.10, {'K': 600, 'Z': 960, 'U': 1380, 'J': 840})}
def norm(w, target=0.085):
    a = np.abs(w); act = w[a > a.max() * 0.05]; r = float(np.sqrt(np.mean(act ** 2))) if len(act) else 0; return w * float(np.clip(target / (r + 1e-9), 0.5, 2.6))
for l in TL['lines']:
    if not l.get('v'): continue
    c = l['clip']; w, sr = sf.read(c['take'], dtype='float32'); w = (w.mean(1) if w.ndim > 1 else w)[c['a0']:c['a1']]; w = resample_poly(w, 441, 240) if sr == 24000 else w
    w = norm(w.astype(np.float64)); room, wet, pos = SCENE[l['scene']]
    if l['v'] == 'N' or room is None: M.voice(w, l['t0'])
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
M.bed(B + 'court.mp3', tMorph + 0.15, DUR, g=0.27, fin=1.5, fout=2.6)
M.amb('office', 0.2, k0 - 0.3, rel_db=-14, seed=5); M.amb('yard', e[8] + 0.6, tFz + 0.4, rel_db=-14, seed=7)
M.bed_gain(T0('h4') - 0.1, T1('h4') + 0.1, 0.5, ramp=0.4)                      # 4번(말 없음): 폰이 꺼지는 소리가 들리게
M.bed_gain(e[18] - 0.15, T1('e18') + 0.15, 0.16, ramp=0.3)                    # 18번(말 없음): 어색한 침묵. 바람만
M.bed_gain(tCl + 0.55, DUR, 0.55, ramp=0.5)                                    # 책이 덮인 뒤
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
MARGIN = float(os.environ.get('TH_MARGIN', 12)) or None      # 말 여유 지키기: 줄마다 말소리 띠에서 목소리가 배경음보다 12dB는 크게
pk = M.render(O + 'mix.wav', sfx_gain=0.6, duck=0.6, stems=O + 'stems.npz' if os.environ.get('TH_STEMS') else None, margin=MARGIN, max_cut=float(os.environ.get('TH_MAXCUT', 8)))
cut = [(t, m, c) for t, m, c in M.margin_log if c > 0.05]
print('dur', round(DUR, 2), 'peak raw', round(pk, 2), '| 말 여유 지키기: 배경음을 더 낮춘 줄', len(cut), [(next((l['id'] for l in TL['lines'] if abs(l['t0'] - t) < 0.3), t), m, -c) for t, m, c in cut])
