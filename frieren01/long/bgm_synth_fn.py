"""프리렌 편 배경음 — 임시판(직접 합성). GCP 키가 없어 Lyria를 못 돌린 세션에서 샘플용으로 만든다. 키가 들어오면 Lyria 곡으로 바꾼다.
남의 곡은 쓰지 않는다(가이드의 'OST 감성'은 악기 편성만 참고: 피리 + 피아노 아르페지오. 가락 · 화성은 여기서 새로 지은 것).
road : D장조 72bpm. 피아노 아르페지오(D–A–Bm–G) + 피리 가락(5음 음계) + 낮은 패드. 길을 걷는 느낌, 따뜻하고 조금 쓸쓸하게.
night: 같은 화성을 절반 빠르기로, 피리 없이 피아노 높은 음 + 패드(유성우 · 세월).
still: B단조, 박자 없음. 긴 패드 위에 드문 피아노 한 음씩(연표 · 질문). 차갑고 고요하게.
결과: /home/claude/work/fn/bgm/<이름>.wav(44.1k 스테레오) + bgm_opus/<이름>.opus. 끝에 노래 목소리 검사(VAD 음성 구간 0)."""
import os, sys, numpy as np, soundfile as sf, subprocess
from scipy.signal import lfilter, butter
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, f'{HERE}/../../zw'); import gfx_mix as GM
sys.path.insert(0, HERE); import fnenv
SR = 44100; B = fnenv.P('bgm'); os.makedirs(B, exist_ok=True); os.makedirs(f'{HERE}/bgm_opus', exist_ok=True)
rng = np.random.default_rng(11)
def hz(n): return 440.0 * 2 ** ((n - 69) / 12)
def lp(x, f, o=2): b, a = butter(o, min(0.99, f / (SR / 2))); return lfilter(b, a, x)
def hp(x, f, o=2): b, a = butter(o, f / (SR / 2), 'high'); return lfilter(b, a, x)
def bp(x, lo, hi): b, a = butter(2, [lo / (SR / 2), min(0.99, hi / (SR / 2))], 'band'); return lfilter(b, a, x)
def env(n, a, r, sus=1.0):
    e = np.ones(n) * sus; na, nr = int(a * SR), int(r * SR)
    if na: e[:na] = np.linspace(0, sus, na)
    if nr: e[-nr:] *= np.linspace(1, 0, nr)
    return e
def saw(f, d, det=(-0.1, 0.0, 0.09)):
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
def flute(f, d):      # 피리: 사인 + 약한 배음 + 숨소리, 0.2초 뒤부터 떨림
    n = int(d * SR); t = np.arange(n) / SR; vib = 1 + 0.004 * np.sin(2 * np.pi * 5.1 * t) * np.minimum(1, np.maximum(0, t - 0.2) / 0.3)
    ph = 2 * np.pi * np.cumsum(f * vib) / SR; w = np.sin(ph) + 0.22 * np.sin(2 * ph) + 0.06 * np.sin(3 * ph)
    br = bp(rng.standard_normal(n), f * 1.5, f * 4) * 0.05
    return (w + br) * env(n, 0.07, min(0.25, d * 0.4)) * (0.85 + 0.15 * np.sin(np.pi * t / d))
def pad(notes, d, g=0.06, cut=900):
    n = int(d * SR); return lp(sum(saw(hz(m), d) for m in notes) / len(notes), cut) * env(n, min(1.5, d * 0.3), min(2.0, d * 0.4)) * g
PROG = [[50, 57, 62, 66, 69], [45, 52, 57, 61, 64], [47, 54, 59, 62, 66], [43, 50, 55, 59, 62]]      # D · A · Bm · G
MEL = [[(69, 1.5), (71, 0.5), (74, 2)], [(76, 1.5), (74, 0.5), (71, 2)], [(74, 1), (71, 1), (69, 1), (66, 1)], [(69, 3), (None, 1)],
       [(78, 1.5), (76, 0.5), (74, 2)], [(76, 1), (78, 1), (81, 2)], [(71, 1.5), (74, 0.5), (76, 2)], [(74, 3), (None, 1)]]

def road(D=70.0):
    buf = np.zeros((2, int(D * SR))); beat = 60 / 72; bar = 4 * beat
    for b in range(int(D / bar)):
        ch = PROG[b % 4]; t0 = b * bar; pat = [0, 1, 2, 3, 4, 3, 2, 1]
        for i in range(8): put(buf, lp(pno(hz(ch[pat[i]]), 1.4, 0.9), 3000) * (0.2 if i else 0.3), t0 + i * beat / 2, pan=0.25 * (1 if i % 2 else -1))
        put(buf, pad([ch[0] + 12, ch[2] + 12], bar + 1.0, 0.05), t0)
        if b >= 2:      # 피리는 셋째 마디부터
            tt = t0
            for m, k in MEL[(b - 2) % 8]:
                if m is not None: put(buf, flute(hz(m), k * beat * 0.98) * 0.16, tt, pan=-0.1)
                tt += k * beat
    finish(buf, 'road', 'hall', 0.32, 0.45)

def night(D=60.0):
    buf = np.zeros((2, int(D * SR))); beat = 60 / 54; bar = 4 * beat
    for b in range(int(D / bar)):
        ch = PROG[b % 4]; t0 = b * bar
        put(buf, pad([ch[0], ch[1], ch[3]], bar + 1.5, 0.07, 700), t0)
        for i, k in enumerate([4, 3, 2, 3]): put(buf, lp(pno(hz(ch[k] + 12), 2.4, 1.6), 3600) * 0.2, t0 + i * beat, pan=0.3 * (1 if i % 2 else -1))
        if b % 2 == 1: put(buf, lp(pno(hz(ch[4] + 24), 2.6, 1.8), 4200) * 0.1, t0 + 2.5 * beat, pan=0.4)
    finish(buf, 'night', 'hall', 0.38, 0.42)

def still(D=60.0):
    buf = np.zeros((2, int(D * SR))); seg = 8.0; prog = [[47, 54, 59, 62], [43, 50, 55, 59], [50, 57, 62, 66], [45, 52, 57, 61]]      # Bm · G · D · A
    for b in range(int(D / seg) + 1):
        ch = prog[b % 4]; t0 = b * seg
        put(buf, pad([ch[0], ch[1] + 12, ch[3] + 12], seg + 2.5, 0.08, 600), t0)
        for i, (off, k, oc) in enumerate([(1.0, 3, 12), (3.6, 2, 24), (6.2, 1, 24)]): put(buf, lp(pno(hz(ch[k] + oc), 3.2, 2.2), 3200) * 0.16, t0 + off, pan=(-0.3, 0.3, 0.0)[i])
    finish(buf, 'still', 'hall', 0.42, 0.4)

if __name__ == '__main__':
    names = sys.argv[1:] or ['road', 'night', 'still']
    for name in names: globals()[name]()
    from faster_whisper import WhisperModel; from scipy.signal import resample_poly
    m = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=2)
    for name in names:
        w, sr = sf.read(f'{B}/{name}.wav', dtype='float32'); w = resample_poly(w.mean(1), 160, 441).astype(np.float32)
        segs, _ = m.transcribe(w, language='ko', vad_filter=True); segs = list(segs); print(name, '노래 목소리 검사: 음성 구간', len(segs), [s.text for s in segs][:3])
