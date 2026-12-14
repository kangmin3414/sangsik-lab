"""완성 소리(/home/claude/work/fn/mix.wav)를 줄마다 음성 인식해서 대본과 견준다(효과음 · 배경음이 말을 덮는 곳 찾기). python3 qa_em.py"""
import json, os, re, numpy as np, soundfile as sf
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE)
from lines_fn import LINES
import fnenv
SP = {l[0]: (l[4] or l[3]) for l in LINES if l[3]}
TL = json.load(open('timeline_fn.json')); w, sr = sf.read(fnenv.P('mix.wav'), dtype='float32'); m = w.mean(1) if w.ndim > 1 else w
H = lambda s: re.sub(r'[^가-힣]', '', s)
def cer(a, b):
    a, b = H(a), H(b); d = list(range(len(b) + 1))
    for x in a:
        p, d[0] = d[0], d[0] + 1
        for j, y in enumerate(b, 1): p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (x != y))
    return d[len(b)] / max(1, len(b))
asr = WhisperModel(os.environ.get('FN_ASR', 'small'), device='cpu', compute_type='int8', cpu_threads=2); takes = json.load(open('takes.json')); bad = 0
for l in TL['lines']:
    if not l.get('v'): continue
    seg = m[int((l['t0'] - 0.1) * sr):int((l['t1'] + 0.25) * sr)]; s16 = resample_poly(seg, 160, 441).astype(np.float32)
    sg, _ = asr.transcribe(s16, language='ko', beam_size=5, condition_on_previous_text=False); hyp = ''.join(s.text for s in sg).strip()
    c = cer(hyp, SP[l['id']]); c0 = takes[l['id']]['cer']; flag = '  <-- 확인' if c > c0 + 0.08 else ''; bad += bool(flag)
    print(l['id'], '믹스', round(c, 3), '테이크', c0, hyp[:60] + flag)
print('말이 덮였을 수 있는 줄:', bad)
