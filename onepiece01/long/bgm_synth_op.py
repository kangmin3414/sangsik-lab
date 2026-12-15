"""원피스 편 배경음 — 임시판(직접 합성). GCP 키가 없어 Lyria를 못 돌린 세션에서 샘플용으로 만든다. 키가 들어오면 Lyria 곡으로 바꾼다.
남의 곡은 쓰지 않는다(가락 · 화성은 여기서 새로 지은 것).
war  : E단조 116bpm. 큰북(톰) + 현악 8분음 반복 + 금관 같은 짧은 화음(톱니파를 깎은 것). 밝은 낮의 큰 전투, 서사적으로.
pup  : D단조 3/4박 150bpm. 뜯는 현(피치카토) + 낮은 목관 같은 베이스. 장난스럽고 음흉한 악당의 왈츠(수배지 · 연설).
think: C장조 88bpm. 피아노 + 부드러운 패드 + 가벼운 실로폰. 밝은 방 · 대리석 홀, 궁금하고 가볍게.
결과: /home/claude/work/op/bgm/<이름>.wav(44.1k 스테레오) + bgm_opus/<이름>.opus. 끝에 노래 목소리 검사(VAD 음성 구간 0)."""
import os, sys, numpy as np, soundfile as sf, subprocess
from scipy.signal import lfilter, butter
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, f'{HERE}/../../zw'); import gfx_mix as GM
SR = 44100; B = '/home/claude/work/op/bgm'; os.makedirs(B, exist_ok=True); os.makedirs(f'{HERE}/bgm_opus', exist_ok=True)
rng = np.random.default_rng(23)
def hz(n): return 440.0 * 2 ** ((n - 69) / 12)
def lp(x, f, o=2): b, a = butter(o, min(0.99, f / (SR / 2))); return lfilter(b, a, x)
def hp(x, f, o=2): b, a = butter(o, f / (SR / 2), 'high'); return lfilter(b, a, x)
def bp(x, lo, hi): b, a = butter(2, [lo / (SR / 2), min(0.99, hi / (SR / 2))], 'band'); return lfilter(b, a, x)
def env(n, a, r, sus=1.0):
    e = np.ones(n) * sus; na, nr = int(a * SR), int(r * SR)
    if na: e[:na] = np.linspace(0, sus, na)
    if nr: e[-nr:] *= np.linspace(1, 0, nr)
    return e
def saw(f, d, det=(-0.08, 0.0, 0.07)):
    t = np.arange(int(d * SR)) / SR; out = np.zeros(len(t))
    for c in det: ph = f * 2 ** (c / 12) * t + rng.random(); out += 2 * (ph % 1) - 1
    return out / len(det)
def put(buf, x, t, g=1.0, pan=0.0):
    i = int(t * SR); x = x[:max(0, buf.shape[1] - i)]
    if i < 0 or not len(x): return
    buf[0, i:i + len(x)] += x * g * (1 - max(0, pan)); buf[1, i:i + len(x)] += x * g * (1 + min(0, pan))
def finish(buf, name, room='hall', wet=0.3, peak=0.45):
    out = np.stack([buf[c] * (1 - wet) + GM.reverb(buf[c], room)[:buf.shape[1], c] * wet * 3 for c in range(2)])
    out = out / (np.abs(out).max() + 1e-9) * peak; n = int(1.5 * SR); out[:, -n:] *= np.linspace(1, 0, n)
    sf.write(f'{B}/{name}.wav', out.T.astype(np.float32), SR)
    subprocess.run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-i', f'{B}/{name}.wav', '-c:a', 'libopus', '-b:a', '96k', f'{HERE}/bgm_opus/{name}.opus'], check=True); print(name, 'ok', round(out.shape[1] / SR, 1), 's')
def pno(f, d, dec=1.2):
    t = np.arange(int(d * SR)) / SR
    return sum(np.sin(2 * np.pi * f * r * t) * a for r, a in ((1, 1), (2, 0.42), (3, 0.18), (4, 0.08))) * np.exp(-t / dec) * (1 - np.exp(-t / 0.004))
def pluck(f, d, dec=0.18):      # 뜯는 현
    t = np.arange(int(d * SR)) / SR
    return lp(sum(np.sin(2 * np.pi * f * r * t) * a for r, a in ((1, 1), (2, 0.5), (3, 0.25))) * np.exp(-t / dec) * (1 - np.exp(-t / 0.002)), 2600)
def tom(f0=110, d=0.6):      # 큰북: 음이 내려가는 사인 + 짧은 잡음
    n = int(d * SR); t = np.arange(n) / SR; f = f0 * (0.55 + 0.45 * np.exp(-t / 0.08)); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t / 0.22) + lp(rng.standard_normal(n), 1800) * np.exp(-t / 0.02) * 0.4
def snare(d=0.25):
    n = int(d * SR); t = np.arange(n) / SR; return bp(rng.standard_normal(n), 1200, 7000) * np.exp(-t / 0.06) * 0.6 + np.sin(2 * np.pi * 190 * t) * np.exp(-t / 0.05) * 0.4
def brass(notes, d, g=0.12):      # 금관 같은 화음: 톱니파를 깎고 소리를 천천히 연다
    n = int(d * SR); x = sum(saw(hz(m), d) for m in notes) / len(notes); t = np.arange(n) / SR
    cut = 600 + 2200 * np.minimum(1, t / 0.12); y = np.zeros(n); seg = 2048
    for i in range(0, n, seg): y[i:i + seg] = lp(x[i:i + seg], float(cut[i]))
    return y * env(n, 0.03, min(0.25, d * 0.5)) * g
def pad(notes, d, g=0.06, cut=900):
    n = int(d * SR); return lp(sum(saw(hz(m), d) for m in notes) / len(notes), cut) * env(n, min(1.5, d * 0.3), min(2.0, d * 0.4)) * g
def bell(f, d=1.2):      # 실로폰 같은 맑은 음
    t = np.arange(int(d * SR)) / SR; return (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * f * 3.98 * t)) * np.exp(-t / 0.35) * (1 - np.exp(-t / 0.002))

def war(D=64.0):
    buf = np.zeros((2, int(D * SR))); beat = 60 / 116; bar = 4 * beat
    prog = [[40, 47, 52, 55, 59], [36, 43, 48, 52, 55], [38, 45, 50, 54, 57], [35, 42, 47, 51, 54]]      # Em · C · D · B
    for b in range(int(D / bar)):
        ch = prog[b % 4]; t0 = b * bar
        for i in range(8): put(buf, lp(saw(hz(ch[[2, 3, 4, 3][i % 4]]), beat / 2 * 0.9), 2400) * env(int(beat / 2 * 0.9 * SR), 0.01, 0.05) * 0.07, t0 + i * beat / 2, pan=0.3 * (1 if i % 2 else -1))      # 현악 8분음
        put(buf, lp(saw(hz(ch[0] - 12), bar), 300) * env(int(bar * SR), 0.02, 0.3) * 0.16, t0)      # 낮은 현
        for k, (bt, f0, g) in enumerate([(0, 96, 0.42), (1.5, 120, 0.3), (2, 96, 0.38), (3, 140, 0.24), (3.5, 120, 0.24)]): put(buf, tom(f0, 0.6), t0 + bt * beat, g, pan=(-0.2, 0.2)[k % 2])
        put(buf, snare(), t0 + 1 * beat, 0.12); put(buf, snare(), t0 + 3 * beat, 0.14)
        if b % 2 == 1: put(buf, brass([ch[1] + 12, ch[2] + 12, ch[3] + 12], beat * 1.5, 0.16), t0 + 2.5 * beat)
        if b % 4 == 3: put(buf, brass([ch[2] + 12, ch[3] + 12, ch[4] + 12], beat * 0.5, 0.14), t0 + 3.5 * beat)
    finish(buf, 'war', 'hall', 0.26, 0.46)

def pup(D=64.0):
    buf = np.zeros((2, int(D * SR))); beat = 60 / 150; bar = 3 * beat
    prog = [[38, 50, 53, 57], [43, 50, 55, 58], [45, 49, 52, 55], [38, 50, 53, 57], [34, 50, 53, 58], [43, 50, 55, 58], [45, 49, 52, 57], [45, 49, 52, 55]]      # Dm · Gm · A7 · Dm · B♭ · Gm · A · A7
    mel = [74, 77, 76, 74, 73, 74, 70, 69, 74, 77, 81, 79, 77, 76, 73, 69]
    for b in range(int(D / bar)):
        ch = prog[b % 8]; t0 = b * bar
        put(buf, lp(saw(hz(ch[0]), beat * 0.9), 500) * env(int(beat * 0.9 * SR), 0.01, 0.1) * 0.18, t0, pan=-0.1)      # 쿵
        for i in (1, 2): put(buf, sum(pluck(hz(m), beat * 0.8) for m in ch[1:]) * 0.07, t0 + i * beat, pan=0.25)      # 짝짝
        if b >= 2: m = mel[(b - 2) % 16]; put(buf, pluck(hz(m), beat * 1.5, 0.3) * 0.16, t0, pan=-0.25); put(buf, pluck(hz(m - 12 + 7), beat, 0.2) * 0.08, t0 + 2 * beat, pan=0.2)
    finish(buf, 'pup', 'room', 0.22, 0.44)

def think(D=64.0):
    buf = np.zeros((2, int(D * SR))); beat = 60 / 88; bar = 4 * beat
    prog = [[48, 55, 60, 64, 67], [45, 52, 57, 60, 64], [41, 48, 53, 57, 60], [43, 50, 55, 59, 62]]      # C · Am · F · G
    mel = [[(76, 1), (74, 1), (72, 2)], [(72, 1), (74, 1), (76, 2)], [(77, 1.5), (76, 0.5), (74, 2)], [(74, 3), (None, 1)]]
    for b in range(int(D / bar)):
        ch = prog[b % 4]; t0 = b * bar
        put(buf, pad([ch[0] + 12, ch[2] + 12, ch[3] + 12], bar + 1.0, 0.045, 1200), t0)
        for i, k in enumerate([1, 3, 2, 4]): put(buf, lp(pno(hz(ch[k]), 1.6, 1.0), 3200) * 0.16, t0 + i * beat, pan=0.2 * (1 if i % 2 else -1))
        if b >= 2:
            tt = t0
            for m, k in mel[(b - 2) % 4]:
                if m is not None: put(buf, bell(hz(m + 12), 1.0) * 0.06, tt, pan=0.3)
                tt += k * beat
    finish(buf, 'think', 'hall', 0.3, 0.42)

def greek(D=64.0):      # D 도리안 100bpm: 리라처럼 뜯는 현 + 낮은 드론 + 가벼운 북(아테네 · 법전 · 세계)
    buf = np.zeros((2, int(D * SR))); beat = 60 / 100; bar = 4 * beat
    prog = [[50, 57, 62, 65], [48, 55, 60, 64], [50, 57, 62, 65], [55, 62, 67, 71]]      # Dm · C · Dm · G
    arp = [0, 2, 1, 3, 2, 1, 3, 2]
    for b in range(int(D / bar)):
        ch = prog[b % 4]; t0 = b * bar
        put(buf, pad([ch[0] - 12, ch[1] - 12], bar + 0.5, 0.05, 500), t0)
        for i in range(8): put(buf, pluck(hz(ch[arp[i]] + 12), beat, 0.25) * 0.12, t0 + i * beat / 2, pan=0.3 * (1 if i % 2 else -1))
        put(buf, tom(150, 0.4), t0, 0.16); put(buf, tom(190, 0.3), t0 + 2.5 * beat, 0.1)
        if b % 2 == 1: put(buf, bell(hz(ch[3] + 12), 1.2) * 0.05, t0 + 3 * beat, pan=0.2)
    finish(buf, 'greek', 'hall', 0.28, 0.42)

def cold(D=64.0):      # A 단조 76bpm: 성긴 피아노 + 높은 결정음 + 낮은 현(차가운 현실 · 진실 공장)
    buf = np.zeros((2, int(D * SR))); beat = 60 / 76; bar = 4 * beat
    prog = [[45, 52, 57, 60, 64], [41, 48, 53, 57, 60], [43, 50, 55, 59, 62], [40, 47, 52, 56, 59]]      # Am · F · G · E
    for b in range(int(D / bar)):
        ch = prog[b % 4]; t0 = b * bar
        put(buf, pad([ch[0], ch[2], ch[3]], bar + 1.0, 0.05, 700), t0)
        for i, k in enumerate([2, 4, 3, 4]): put(buf, lp(pno(hz(ch[k] + 12), 2.0, 1.4), 2600) * 0.12, t0 + i * beat, pan=0.25 * (1 if i % 2 else -1))
        if b % 2 == 0: put(buf, bell(hz(ch[4] + 24), 1.6) * 0.035, t0 + 1.5 * beat, pan=0.4)
    finish(buf, 'cold', 'hall', 0.34, 0.4)

def dungeon(D=64.0):      # B 단조 70bpm: 물방울 같은 뜯는 음 + 낮은 드론 + 쇠사슬 같은 금속 울림(밝은 지하 감옥)
    buf = np.zeros((2, int(D * SR))); beat = 60 / 70; bar = 4 * beat
    prog = [[47, 54, 59, 62], [43, 50, 55, 59], [45, 52, 57, 61], [42, 49, 54, 58]]      # Bm · G · A · F#
    for b in range(int(D / bar)):
        ch = prog[b % 4]; t0 = b * bar
        put(buf, pad([ch[0] - 12, ch[0]], bar + 0.8, 0.07, 380), t0)
        for i, k in enumerate([3, 2, 1, 2]): put(buf, pluck(hz(ch[k] + 12), beat * 1.4, 0.35) * 0.1, t0 + i * beat, pan=0.3 * (1 if i % 2 else -1))
        if b % 2 == 1: t = np.arange(int(1.2 * SR)) / SR; put(buf, sum(np.sin(2 * np.pi * 380 * r * t) * np.exp(-t / (0.5 / r)) * a for r, a in ((1, 1), (2.7, 0.4), (5.1, 0.2))) * 0.03, t0 + 2.5 * beat, pan=-0.3)
    finish(buf, 'dungeon', 'hall', 0.36, 0.4)

def hope(D=64.0):      # C 장조 84bpm: 현악 같은 패드가 차오르고 피아노 + 높은 종(새장을 부순 뒤 · 생중계 · 끝 장면)
    buf = np.zeros((2, int(D * SR))); beat = 60 / 84; bar = 4 * beat
    prog = [[48, 55, 60, 64, 67], [43, 50, 55, 59, 62], [45, 52, 57, 60, 64], [41, 48, 53, 57, 60]]      # C · G · Am · F
    mel = [[(76, 2), (79, 2)], [(79, 1), (77, 1), (74, 2)], [(76, 2), (72, 2)], [(72, 1), (74, 1), (77, 2)]]
    for b in range(int(D / bar)):
        ch = prog[b % 4]; t0 = b * bar; sw = min(1.0, 0.45 + b * 0.08)
        put(buf, lp(sum(saw(hz(m), bar + 0.6) for m in (ch[0], ch[2], ch[3], ch[4])) / 4, 1400) * env(int((bar + 0.6) * SR), 0.6, 0.8) * 0.08 * sw, t0)
        for i, k in enumerate([2, 3, 4, 3]): put(buf, lp(pno(hz(ch[k] + 12), 1.6, 1.1), 3400) * 0.12, t0 + i * beat, pan=0.2 * (1 if i % 2 else -1))
        tt = t0
        for m, k in mel[b % 4]: put(buf, bell(hz(m + 12), 1.4) * 0.05 * sw, tt, pan=0.3); tt += k * beat
    finish(buf, 'hope', 'hall', 0.32, 0.44)

if __name__ == '__main__':
    names = sys.argv[1:] or ['war', 'pup', 'think']
    for name in names: globals()[name]()
    from faster_whisper import WhisperModel; from scipy.signal import resample_poly
    m = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=2)
    for name in names:
        w, sr = sf.read(f'{B}/{name}.wav', dtype='float32'); w = resample_poly(w.mean(1), 160, 441).astype(np.float32)
        segs, _ = m.transcribe(w, language='ko', vad_filter=True); segs = list(segs); print(name, '노래 목소리 검사: 음성 구간', len(segs), [s.text for s in segs][:3])
