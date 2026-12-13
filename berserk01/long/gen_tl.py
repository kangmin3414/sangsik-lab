"""timeline_bk.json: 줄별 시각 + 낱말 시각 + 입 모양용 음량(24fps, 인물 목소리만) + 테이크 자른 위치. 목소리 합본은 /home/claude/work/bk/voice_bk.wav(점검용).
python3 gen_tl.py [sample]   (sample = 1막만)"""
import json, os, sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE)
from lines_bk import LINES, SAMPLE
takes = json.load(open('takes.json')); SR = 44100
# 줄 앞의 쉼(초): 화면에서 일이 벌어질 자리
GAP = {'h1': 1.2, 'h2': 0.6, 'h3': 0.9, 'h4': 0.5, 'h5': 0.6, 'h6': 0.7, 'h7': 1.0, 'h8': 0.6, 'h9': 1.0, 'h10': 0.5, 'h10x': 0.15, 'h11': 0.9, 'h12': 0.5, 'h13': 0.8, 'h14': 0.9,
       # 2~5막: 장 카드 · 장면 첫 줄은 길게, 물음 뒤 · 다른 목소리 앞은 조금 더
       'c1': 1.0, 'd1': 0.6, 'd4': 0.8, 'r1': 0.9, 'r3': 0.5, 'c2': 1.0, 'a1': 0.8, 'a3': 0.5, 'a4': 0.5, 'a5': 0.9, 'a8': 0.6, 'a9': 0.7, 'a11': 0.4,
       'a12': 0.8, 'a14x': 0.2, 'a14': 0.2, 'a15': 0.4, 'c3': 1.0, 'f1': 0.8, 'f4': 0.5, 'f5': 1.0, 'f9': 0.8, 'f11': 0.9, 'f12': 0.5, 'f13': 0.5,
       'e1': 1.2, 'e6': 0.9, 'e7': 0.5, 'e8': 1.0, 'e10': 0.8}
from faster_whisper import WhisperModel
asr = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=2)
words = json.load(open('words.json')) if os.path.exists('words.json') else {}
_prev = None
for _l in LINES:
    if _l[0] not in GAP: GAP[_l[0]] = 0.3 if _prev == _l[1] else 0.5
    _prev = _l[1]
t = 0.2; out = []; clips = []
ONLY = SAMPLE if 'sample' in sys.argv else None
for lid, scene, v, txt, sp, args in LINES:
    if ONLY and lid not in ONLY: continue
    t += GAP.get(lid, 0.4)
    if txt is None:
        d = args.get('dur', 2.4); out.append({'id': lid, 'scene': scene, 'v': None, 'args': args, 'sub': '', 't0': round(t, 3), 't1': round(t + d, 3)}); t += d; continue
    src = takes[lid]['take']; w, sr = sf.read(src, dtype='float32'); w = w.mean(1) if w.ndim > 1 else w
    a = np.abs(w); idx = np.where(a > a.max() * 0.02)[0]; a0 = max(0, idx[0] - int(0.03 * sr)); a1 = min(len(w), idx[-1] + int(0.08 * sr)); seg = w[a0:a1]; d = len(seg) / sr
    mt = round(os.path.getmtime(src), 1)
    if words.get(lid, {}).get('take') != src or words.get(lid, {}).get('mt') != mt:
        s16 = resample_poly(seg, 2, 3).astype(np.float32) if sr == 24000 else seg
        sg, _ = asr.transcribe(s16, language='ko', beam_size=5, word_timestamps=True, condition_on_previous_text=False)
        words[lid] = {'take': src, 'mt': mt, 'words': [{'w': x.word.strip(), 't': round(x.start, 3)} for s in sg for x in s.words]}
    clips.append((t, resample_poly(seg, 441, 240) if sr == 24000 else seg, v))
    out.append({'id': lid, 'scene': scene, 'v': v, 'args': args, 'sub': txt, 't0': round(t, 3), 't1': round(t + d, 3), 'words': words[lid]['words'], 'clip': {'take': src, 'a0': int(a0), 'a1': int(a1), 'sr': int(sr)},
                'segs': [{'v': v, 'text': txt, 't0': round(t, 3), 't1': round(t + d, 3)}]})
    t += d
json.dump(words, open('words.json', 'w'), ensure_ascii=False, indent=1)
DUR = t + (3.0 if ONLY else 1.8); N = int(DUR * SR); voice = np.zeros(N); chv = np.zeros(N)
for st, w, v in clips:
    i = int(st * SR); voice[i:i + len(w)] += w[:N - i]
    if v == 'Z': chv[i:i + len(w)] += w[:N - i]
FPS = 24; hop = SR // FPS; nfr = int(DUR * FPS) + 1
pad = np.pad(chv, (0, max(0, nfr * hop - len(chv)))); rms = np.sqrt(np.mean(pad[:nfr * hop].reshape(nfr, hop) ** 2, axis=1))
envv = np.clip(rms / (np.percentile(rms[rms > 1e-4], 90) + 1e-9), 0, 1) if (rms > 1e-4).any() else rms
json.dump({'duration': round(DUR, 3), 'lines': out, 'env': [round(float(x), 2) for x in envv]}, open('timeline_bk.json', 'w'), ensure_ascii=False, indent=1)
os.makedirs('/home/claude/work/bk', exist_ok=True); sf.write('/home/claude/work/bk/voice_bk.wav', voice, SR)
import backup_takes; backup_takes.sync(quiet=True)
print('duration', round(DUR, 1), 'lines', len(out))
for l in out: print(l['id'], l['t0'], l['t1'], ' '.join(f"{w['w']}@{w['t']}" for w in l.get('words', []))[:170])
