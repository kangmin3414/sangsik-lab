"""베르세르크 편 배경음 — 임시판(직접 합성). noir: 훅(낮은 첼로 · 심장 북 · 쇠 울림), rain: 빗소리. 아래 law~climax는 강철 편에서 옮겨 온 것(이 편에서는 안 씀).
(강철 편 설명) GCP 키가 없어 Lyria(bgm_bk.py)를 못 돌린 세션에서 샘플용으로 만든다. 키가 들어오면 bgm_bk.py의 곡으로 바꾼다.
law  : 라 단조 대신 D 단조, 90bpm. 현악 패드(i–VI–iv–V) + 팀파니 + 넷째 마디부터 행진 스네어 + 여덟째 마디부터 금관 부풂.
white: 높은 현의 화성(Amaj9 ↔ F#m11)이 숨처럼 바뀌고, 가끔 유리 종소리. 박자 없음.
tense: 낮은 콘트라베이스 맥박(D) + 드문 약음 피아노 + 작은 시계 소리.
dry: 현실의 카페(마른 뜯는 소리 + 시계). piano: 데리다 · 선물. warm: 엔딩(뜯는 기타 + 패드). climax: 정답이다(장조 현악 + 금관 + 팀파니).
결과: /home/claude/work/bk/bgm/<이름>.wav(44.1k 스테레오) + bgm_opus/<이름>.opus. 끝에 노래 목소리 검사(VAD 음성 구간 0)."""
import os, sys, numpy as np, soundfile as sf, subprocess
from scipy.signal import lfilter, butter
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, f'{HERE}/../../zw'); import gfx_mix as GM
SR = 44100; B = '/home/claude/work/bk/bgm'; os.makedirs(B, exist_ok=True); os.makedirs(f'{HERE}/bgm_opus', exist_ok=True)
rng = np.random.default_rng(7)
def hz(n): return 440.0 * 2 ** ((n - 69) / 12)      # MIDI → Hz
def lp(x, f, o=2): b, a = butter(o, min(0.99, f / (SR / 2))); return lfilter(b, a, x)
def hp(x, f, o=2): b, a = butter(o, f / (SR / 2), 'high'); return lfilter(b, a, x)
def env(n, a, r, sus=1.0):
    e = np.ones(n) * sus; na, nr = int(a * SR), int(r * SR)
    if na: e[:na] = np.linspace(0, sus, na)
    if nr: e[-nr:] *= np.linspace(1, 0, nr)
    return e
def saw(f, d, det=(-0.12, 0.0, 0.11), vib=0.0):
    t = np.arange(int(d * SR)) / SR; out = np.zeros(len(t))
    for c in det:
        ff = f * 2 ** (c / 12) * (1 + vib * np.sin(2 * np.pi * 5.2 * t + rng.random() * 6))
        ph = np.cumsum(ff) / SR; out += 2 * (ph % 1) - 1
    return out / len(det)
def put(buf, x, t, g=1.0, pan=0.0):
    i = int(t * SR); x = x[:max(0, buf.shape[1] - i)]
    buf[0, i:i + len(x)] += x * g * (1 - max(0, pan)); buf[1, i:i + len(x)] += x * g * (1 + min(0, pan))
def finish(buf, name, room='hall', wet=0.25, peak=0.5):
    out = np.stack([buf[c] * (1 - wet) + GM.reverb(buf[c], room)[:buf.shape[1], c] * wet * 3 for c in range(2)])
    out = out / (np.abs(out).max() + 1e-9) * peak; n = int(1.5 * SR); out[:, -n:] *= np.linspace(1, 0, n)
    sf.write(f'{B}/{name}.wav', out.T.astype(np.float32), SR)
    subprocess.run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-i', f'{B}/{name}.wav', '-c:a', 'libopus', '-b:a', '96k', f'{HERE}/bgm_opus/{name}.opus'], check=True); print(name, 'ok', round(out.shape[1] / SR, 1), 's')

def law(D=80.0):
    buf = np.zeros((2, int(D * SR))); beat = 60 / 90; bar = 4 * beat
    prog = [(38, [62, 65, 69]), (34, [62, 65, 70]), (31, [62, 67, 70]), (33, [61, 64, 69])]      # Dm, Bb, Gm, A
    nb = int(D / bar)
    for b in range(0, nb, 2):
        root, ch = prog[(b // 2) % 4]; t0 = b * bar; d = 2 * bar + 0.6; k = min(1.0, 0.55 + b / 24)
        n = int(d * SR)
        put(buf, lp(saw(hz(root), d, vib=0.002), 600) * env(n, 0.5, 0.8) * 0.55 * k, t0, pan=-0.1)          # 첼로 · 베이스
        put(buf, lp(saw(hz(root + 12), d, vib=0.003), 900) * env(n, 0.6, 0.8) * 0.3 * k, t0, pan=-0.2)
        for j, m in enumerate(ch): put(buf, lp(saw(hz(m), d, vib=0.004), 1900 + 500 * k) * env(n, 0.7, 0.9) * 0.2 * k, t0, pan=(j - 1) * 0.45)
        if b >= 8:                                                                                         # 금관 부풂(뿌우)
            bd = 2 * bar; nn = int(bd * SR); sw = np.sin(np.linspace(0, np.pi, nn)) ** 1.6
            br = sum(saw(hz(m), bd, det=(-0.05, 0.05)) for m in (root + 12, root + 19)) * 0.5
            cut = 500 + 1500 * sw; y = np.zeros(nn); bb, aa = butter(2, 1200 / (SR / 2)); y = lfilter(bb, aa, br) * (0.6 + 0.4 * sw)
            put(buf, y * sw * 0.32, t0, pan=0.15)
    for b in range(nb):                                                                                    # 팀파니(마디 첫 박)
        root = prog[(b // 2) % 4][0]; tt = np.arange(int(1.6 * SR)) / SR
        tim = np.sin(2 * np.pi * hz(root + 0) * tt * (1 + 0.04 * np.exp(-tt * 20))) * np.exp(-tt / 0.45) + lp(rng.standard_normal(len(tt)), 300) * np.exp(-tt / 0.03) * 0.6
        put(buf, tim * (0.42 if b % 2 == 0 else 0.25), b * bar)
    pat = [0, 2, 2.5, 3, 3.25, 3.5, 3.75]; acc = [1, 0.7, 0.45, 0.7, 0.35, 0.45, 0.6]                       # 행진 스네어
    for b in range(4, nb):
        for p, a in zip(pat, acc):
            tt = np.arange(int(0.22 * SR)) / SR; sn = hp(rng.standard_normal(len(tt)), 1500) * np.exp(-tt / 0.06) * 0.8 + np.sin(2 * np.pi * 190 * tt) * np.exp(-tt / 0.04) * 0.5
            put(buf, sn * a * 0.11 * min(1.0, (b - 3) / 4), b * bar + p * beat, pan=0.25)
    finish(buf, 'law', 'hall', 0.28)

def white(D=60.0):
    buf = np.zeros((2, int(D * SR))); chords = [[81, 85, 88, 92, 95], [78, 81, 85, 88, 95]]                # Amaj9 · F#m11(높게)
    for i in range(int(D / 7) + 1):
        ch = chords[i % 2]; t0 = i * 7.0 - 1.0; d = 9.0; n = int(d * SR)
        for j, m in enumerate(ch):
            tt = np.arange(n) / SR; tone = np.sin(2 * np.pi * hz(m) * tt + 0.3 * np.sin(2 * np.pi * 4.6 * tt)) * 0.6 + lp(saw(hz(m), d, det=(-0.06, 0.06)), 2600) * 0.4
            put(buf, tone * np.sin(np.linspace(0, np.pi, n)) ** 2 * 0.09, max(0, t0), pan=(j - 2) * 0.3)
    for k in range(int(D / 2.6)):                                                                          # 유리 종
        t0 = 1.0 + k * 2.6 + rng.random() * 1.2; f = hz(int(rng.choice([93, 95, 97, 100, 102]))); tt = np.arange(int(3 * SR)) / SR
        bell = sum(np.sin(2 * np.pi * f * r * tt) * np.exp(-tt / (1.4 / r)) * a for r, a in ((1, 1), (2.76, 0.35), (5.4, 0.15)))
        put(buf, bell * 0.05, t0, pan=rng.random() * 1.4 - 0.7)
    finish(buf, 'white', 'hall', 0.45, 0.42)

def tense(D=70.0):
    buf = np.zeros((2, int(D * SR))); beat = 60 / 70; notes = [26, 26, 26, 27, 26, 26, 24, 26]
    for i in range(int(D / (beat / 2))):
        t0 = i * beat / 2; m = notes[(i // 4) % len(notes)]; d = beat * 0.48; n = int(d * SR); tt = np.arange(n) / SR
        x = lp(saw(hz(m + 12), d, det=(-0.08, 0.08)), 420) * (1 - np.exp(-tt / 0.03)) * np.exp(-tt / 0.25)
        put(buf, x * (0.5 if i % 2 == 0 else 0.3), t0)
    for k in range(int(D / 4.3)):                                                                          # 약음 피아노
        t0 = 2 + k * 4.3 + rng.random(); m = int(rng.choice([50, 53, 57, 62, 65, 56])); tt = np.arange(int(2.5 * SR)) / SR
        pn = sum(np.sin(2 * np.pi * hz(m) * r * tt) * a for r, a in ((1, 1), (2, 0.4), (3, 0.15))) * np.exp(-tt / 0.7) * (1 - np.exp(-tt / 0.004))
        put(buf, lp(pn, 2500) * 0.13, t0, pan=0.2)
    for i in range(int(D / beat)):                                                                         # 시계
        tt = np.arange(int(0.03 * SR)) / SR; put(buf, hp(rng.standard_normal(len(tt)), 3000) * np.exp(-tt / 0.004) * 0.05, i * beat, pan=-0.4)
    pad = lp(saw(hz(38), D, det=(-0.1, 0.1)), 300) * 0.14; put(buf, pad * np.minimum(1, np.arange(len(pad)) / SR / 4), 0.0)
    finish(buf, 'tense', 'room', 0.25, 0.45)

def ks(f, d, damp=0.996, bright=0.5):      # 뜯는 현(Karplus-Strong, lfilter로)
    n = int(d * SR); N = max(2, int(SR / f)); x = np.zeros(n); x[:N] = rng.standard_normal(N) * np.hanning(N)
    a = np.zeros(N + 2); a[0] = 1; a[N] = -damp * bright; a[N + 1] = -damp * (1 - bright)
    return lfilter([1.0], a, x)
def pno(f, d, dec=1.2):
    t = np.arange(int(d * SR)) / SR
    return sum(np.sin(2 * np.pi * f * r * t) * a for r, a in ((1, 1), (2, 0.42), (3, 0.18), (4, 0.08))) * np.exp(-t / dec) * (1 - np.exp(-t / 0.004))

def dry(D=75.0):      # 현실의 카페: 마른 뜯는 소리 + 작은 시계(건조한 회색)
    buf = np.zeros((2, int(D * SR))); beat = 60 / 96; prog = [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]]
    for i in range(int(D / beat)):
        ch = prog[(i // 8) % 4]; m = ch[[0, 2, 1, 2, 0, 2, 1, 2][i % 8]] + (12 if i % 8 in (2, 6) else 0)
        put(buf, ks(hz(m), 0.9, 0.994) * 0.32, i * beat, pan=(-0.3 if i % 2 else 0.3))
        if i % 4 == 0: put(buf, ks(hz(ch[0] - 24), 1.4, 0.996) * 0.4, i * beat)
        tt = np.arange(int(0.025 * SR)) / SR; put(buf, hp(rng.standard_normal(len(tt)), 4000) * np.exp(-tt / 0.003) * 0.04, i * beat + beat / 2, pan=-0.5)
    finish(buf, 'dry', 'room', 0.18, 0.42)

def piano(D=80.0):    # 데리다 · 선물: 느린 피아노(F장조), 여백
    buf = np.zeros((2, int(D * SR))); bar = 4 * 60 / 66; prog = [[53, 57, 60, 65], [50, 57, 62, 65], [46, 53, 58, 62], [48, 55, 60, 64]]
    for b in range(int(D / bar)):
        ch = prog[b % 4]; t0 = b * bar
        put(buf, lp(pno(hz(ch[0] - 12), bar + 1, 2.2), 1800) * 0.35, t0)
        for j, m in enumerate(ch[1:]): put(buf, lp(pno(hz(m), bar, 1.6), 2600) * 0.16, t0 + j * 0.06, pan=(j - 1) * 0.3)
        mel = [ch[3] + 12, ch[2] + 12, ch[3] + 12 + 2, ch[1] + 12]
        for k, m in enumerate(mel):
            if (b + k) % 3 == 2: continue
            put(buf, lp(pno(hz(m), 1.6, 0.9), 3200) * 0.12, t0 + (k + 0.5) * bar / 4, pan=0.2)
    finish(buf, 'piano', 'hall', 0.35, 0.42)

def warm(D=80.0):     # 엔딩: 따뜻한 뜯는 기타 아르페지오 + 부드러운 패드(G장조)
    buf = np.zeros((2, int(D * SR))); beat = 60 / 84; prog = [[43, 55, 59, 62, 67], [40, 52, 55, 59, 64], [36, 48, 55, 60, 64], [38, 50, 54, 57, 62]]
    for i in range(int(D / beat)):
        bar = i // 4; ch = prog[bar % 4]; pat = [0, 2, 3, 4, 3, 2]
        for h in range(2): put(buf, ks(hz(ch[pat[(i * 2 + h) % 6]] + 12), 1.6, 0.997, 0.55) * 0.26, i * beat + h * beat / 2, pan=0.25 * (1 if h else -1))
        if i % 4 == 0:
            put(buf, ks(hz(ch[0] + 12), 2.4, 0.998) * 0.36, i * beat)
            d = 4 * beat + 0.8; n = int(d * SR); put(buf, lp(saw(hz(ch[2] + 12), d, det=(-0.08, 0.08)), 900) * env(n, 1.0, 1.2) * 0.07, i * beat)
    finish(buf, 'warm', 'hall', 0.3, 0.45)

def climax(D=30.0):   # '정답이다': 1초 정적 뒤 터지는 장조 현악 + 금관 + 팀파니
    buf = np.zeros((2, int(D * SR))); beat = 60 / 80; bar = 4 * beat; prog = [(38, [62, 66, 69, 74]), (43, [62, 67, 71, 74]), (47, [62, 66, 71, 74]), (45, [61, 64, 69, 73])]
    for b in range(int(D / bar)):
        root, ch = prog[b % 4]; t0 = b * bar; d = bar + 0.8; n = int(d * SR); k = 1.0 if b < 4 else 0.8
        put(buf, lp(saw(hz(root), d, vib=0.002), 700) * env(n, 0.05 if b == 0 else 0.3, 0.8) * 0.6 * k, t0)
        for j, m in enumerate(ch): put(buf, lp(saw(hz(m), d, vib=0.004), 2600) * env(n, 0.05 if b == 0 else 0.4, 0.9) * 0.2 * k, t0, pan=(j - 1.5) * 0.35)
        br = sum(saw(hz(m), d, det=(-0.05, 0.05)) for m in (root + 24, root + 31)) * 0.5; put(buf, lp(br, 1600) * env(n, 0.08, 0.8) * 0.28 * k, t0, pan=0.1)
        tt = np.arange(int(1.4 * SR)) / SR; put(buf, (np.sin(2 * np.pi * hz(root) * tt) * np.exp(-tt / 0.5) + lp(rng.standard_normal(len(tt)), 300) * np.exp(-tt / 0.04) * 0.6) * 0.55, t0)
    finish(buf, 'climax', 'hall', 0.3, 0.55)

def noir(D=95.0):     # 베르세르크 훅: 낮은 첼로 둘(E 단조, 활을 길게) + 콘트라베이스 지속음 + 드문 낮은 북(심장) + 쇠 울림
    buf = np.zeros((2, int(D * SR))); bar = 4.0
    prog = [(28, [52, 55, 59]), (24, [52, 55, 60]), (26, [50, 54, 57]), (23, [51, 54, 59])]      # Em, C, D, B
    mel = [64, 62, 60, 59, 60, 62, 59, 57]
    for b in range(int(D / bar)):
        root, ch = prog[b % 4]; t0 = b * bar; d = bar + 1.2; n = int(d * SR); k = min(1.0, 0.5 + b / 10)
        put(buf, lp(saw(hz(root), d, det=(-0.06, 0.06), vib=0.002), 240) * env(n, 1.2, 1.4) * 0.55 * k, t0)
        for j, m in enumerate(ch): put(buf, lp(saw(hz(m - 12), d, vib=0.004), 700) * env(n, 1.4, 1.2) * 0.16 * k, t0, pan=(j - 1) * 0.4)
        if b >= 2:
            m = mel[b % 8]; dd = bar * 0.9; nn = int(dd * SR); put(buf, lp(saw(hz(m - 12), dd, det=(0.0,), vib=0.006), 1100) * env(nn, 0.5, 0.9) * 0.2, t0 + 0.4, pan=0.25)
        if b % 2 == 1:
            for h, a in ((0.0, 0.5), (0.32, 0.35)):
                tt = np.arange(int(0.9 * SR)) / SR; put(buf, np.sin(2 * np.pi * (52 - 14 * tt) * tt) * np.exp(-tt / 0.28) * a, t0 + 2.0 + h)
        if b % 4 == 3:
            tt = np.arange(int(3.0 * SR)) / SR; put(buf, sum(np.sin(2 * np.pi * f * tt) * a for f, a in ((233, 1), (367, 0.6), (521, 0.4), (743, 0.25))) * np.exp(-tt / 1.1) * 0.05, t0 + 3.0, pan=-0.3)
    finish(buf, 'noir', 'hall', 0.3, 0.5)

def rain(D=95.0):     # 비: 고르게 쏟아지는 빗소리(말소리 띠를 덜 덮게 높은 쪽 · 낮은 쪽만) + 드문 굵은 빗방울
    n = int(D * SR); w = rng.standard_normal((2, n))
    hiss = np.stack([hp(lp(w[c], 9000), 4200) * 0.5 + lp(w[c], 380) * 0.6 for c in range(2)])
    mod = 1 + 0.15 * np.sin(2 * np.pi * 0.13 * np.arange(n) / SR)
    buf = hiss * mod
    for i in range(int(D * 9)):
        t0 = rng.random() * D; tt = np.arange(int(0.03 * SR)) / SR; put(buf, hp(rng.standard_normal(len(tt)), 2500) * np.exp(-tt / 0.004) * 0.6, t0, pan=rng.random() * 1.6 - 0.8)
    finish(buf, 'rain', 'room', 0.15, 0.5)

if __name__ == '__main__':
    for name in (sys.argv[1:] or ['noir', 'rain']): globals()[name]()
    from faster_whisper import WhisperModel; from scipy.signal import resample_poly
    m = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=2)
    for name in (sys.argv[1:] or ['noir', 'rain']):
        w, sr = sf.read(f'{B}/{name}.wav', dtype='float32'); w = resample_poly(w.mean(1), 160, 441).astype(np.float32)
        segs, _ = m.transcribe(w, language='ko', vad_filter=True); segs = list(segs); print(name, '노래 목소리 검사: 음성 구간', len(segs), [s.text for s in segs][:3])
