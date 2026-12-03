"""timeline_th.json: 줄별 시각 + 낱말 시각(줄 시작부터의 초) + 입 모양용 음량(24fps, 인물 목소리만) + 줄별 테이크 자른 위치(스테레오 믹스용). 목소리 모노 합본은 /dev/shm/th/voice_th.wav(점검용).
python3 gen_tl.py sample   (1막 샘플: 1~21번) / python3 gen_tl.py (전체)"""
import json, os, sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE)
from lines_th import LINES, SAMPLE
takes = json.load(open('takes.json')); SR = 44100
# 줄 앞의 쉼(초): 화면에서 일이 벌어질 자리(펜이 멈추고, 폰이 꺼지고, 쪽지가 날아가고, 전환이 지나갈 시간)
GAP = {'h1': 1.0, 'h2': 0.6, 'h3': 0.55, 'h4': 0.3, 'h5': 0.5, 'h6': 0.5, 'k0': 0.95, 'h7': 0.6,
       'e8': 1.2, 'e9': 0.65, 'e10': 0.75, 'e11': 0.5, 'e12': 0.4, 'e13': 1.0, 'e14': 0.6, 'e15': 0.85, 'e16': 0.4, 'e17': 0.75, 'e18': 0.2, 'e19': 0.55, 'e20': 0.75, 'e21': 1.0,
       'o22': 1.6, 'o23': 0.45, 'o24': 0.25, 'r25': 1.0, 'r26': 0.5, 'r27': 0.6, 'r28': 0.45, 'r29': 0.7, 'o30': 1.1, 'o31': 0.6, 'o32': 0.8, 'o33': 0.6,
       'c34': 1.2, 'c35': 0.3, 'c36': 0.5, 'c37': 0.9, 'c38': 1.9, 'c39': 0.6, 'c40': 0.5, 'c41': 0.55, 'c42': 0.5, 'c43': 0.5, 'c44': 0.6,
       'f45': 3.1, 'f46': 0.8, 'f47': 1.3, 'f48': 0.4, 'f49': 0.7, 'f50': 0.9, 'f51': 0.3}
# o22 앞 1.6초: 덮인 책이 잠깐 머문 뒤 팀장의 서류철로 줄어든다. c38 앞 1.9초: 회상이 닫히고 신호음이 두 번 간다
# h1 앞 1.0초: 펜이 '010 -'까지 쓰고 멈추는 것이 먼저 보인다. e13 앞 1.0초: 쪽지 다섯 장이 두루마리로 다 날아간 다음에 왕이 입을 연다
from faster_whisper import WhisperModel
asr = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=2)
words = json.load(open('words.json')) if os.path.exists('words.json') else {}
t = 0.4; out = []; clips = []
ONLY = SAMPLE if 'sample' in sys.argv else None
for lid, scene, v, txt, sp, args in LINES:
    if ONLY and lid not in ONLY: continue
    t += GAP.get(lid, 0.4)
    if txt is None:
        d = args.get('dur', 2.4); out.append({'id': lid, 'scene': scene, 'v': None, 'args': args, 'sub': '', 't0': round(t, 3), 't1': round(t + d, 3)}); t += d; continue
    src = takes[lid]['take']; w, sr = sf.read(src, dtype='float32'); w = w.mean(1) if w.ndim > 1 else w
    a = np.abs(w); idx = np.where(a > a.max() * 0.02)[0]; a0 = max(0, idx[0] - int(0.03 * sr)); a1 = min(len(w), idx[-1] + int(0.08 * sr)); seg = w[a0:a1]; d = len(seg) / sr
    if words.get(lid, {}).get('take') != src:
        s16 = resample_poly(seg, 2, 3).astype(np.float32) if sr == 24000 else seg
        sg, _ = asr.transcribe(s16, language='ko', beam_size=5, word_timestamps=True, condition_on_previous_text=False)
        words[lid] = {'take': src, 'words': [{'w': x.word.strip(), 't': round(x.start, 3)} for s in sg for x in s.words]}
    clips.append((t, resample_poly(seg, 441, 240) if sr == 24000 else seg, v))
    out.append({'id': lid, 'scene': scene, 'v': v, 'args': args, 'sub': txt, 't0': round(t, 3), 't1': round(t + d, 3), 'words': words[lid]['words'], 'clip': {'take': src, 'a0': int(a0), 'a1': int(a1), 'sr': int(sr)},
                'segs': [{'v': v, 'text': txt, 't0': round(t, 3), 't1': round(t + d, 3)}]})
    t += d
json.dump(words, open('words.json', 'w'), ensure_ascii=False, indent=1)
DUR = t + 3.0; N = int(DUR * SR); voice = np.zeros(N); chv = np.zeros(N)
for st, w, v in clips:
    i = int(st * SR); voice[i:i + len(w)] += w[:N - i]
    if v != 'N': chv[i:i + len(w)] += w[:N - i]
FPS = 24; hop = SR // FPS; nfr = int(DUR * FPS) + 1
pad = np.pad(chv, (0, max(0, nfr * hop - len(chv)))); rms = np.sqrt(np.mean(pad[:nfr * hop].reshape(nfr, hop) ** 2, axis=1))
envv = np.clip(rms / (np.percentile(rms[rms > 1e-4], 90) + 1e-9), 0, 1) if (rms > 1e-4).any() else rms
json.dump({'duration': round(DUR, 3), 'lines': out, 'env': [round(float(x), 2) for x in envv]}, open('timeline_th.json', 'w'), ensure_ascii=False, indent=1)
os.makedirs('/dev/shm/th', exist_ok=True); sf.write('/dev/shm/th/voice_th.wav', voice, SR)
import backup_takes; backup_takes.sync(quiet=True)
print('duration', round(DUR, 1), 'lines', len(out))
for l in out: print(l['id'], l['t0'], l['t1'], ' '.join(f"{w['w']}@{w['t']}" for w in l.get('words', []))[:170])
