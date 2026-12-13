"""베르세르크 편 녹음 — 임시판(xAI TTS). GCP 키가 없는 세션에서 샘플을 먼저 만들 때만 쓴다. 키가 들어오면 takes.json을 지우고 voice_bk.py(Gemini TTS)로 다시 녹음한다.
목소리: 내레이터 orion(f0 약 115Hz), 법칙의 목소리 helios(약 95Hz, 가장 낮음). 2026-12-13 열두 목소리를 같은 두 문장으로 들어 보고(인식 오류율 · 높이) 고름.
다른 귀는 Gemini 대신 faster-whisper medium(받아쓰기가 대본과 한 글자도 다르지 않은 테이크를 고른다; 숫자 줄은 숫자를 한글로 바꿔 비교).
 테이크는 /home/claude/work/bk/takes(세션이 끝나면 사라짐, takes_opus/에 백업), 고른 것은 takes.json.
속도는 말투 지시로만(늘이기 없음). 통과한 테이크 중 인식이 가장 또렷한 것(같으면 짧은 것)."""
import json, os, re, sys, time
import numpy as np, requests, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, '/home/claude/sangsik-lab/gtts'); sys.path.insert(0, HERE); import xai
from lines_bk import LINES, VOICES, STYLES, LINE_STYLE, SAMPLE, FULL
os.chdir(HERE); T = '/home/claude/work/bk/takes'; os.makedirs(T, exist_ok=True)
XV = {'N': ('helios', 0.98), 'S': ('perseus', 0.88)}      # 내레이션 helios(약 105Hz, '가츠'가 가장 또렷), 해골 기사 대사(전체 편)는 perseus를 느리게
def synth(text, v, path):
    for k in range(5):
        try: xai.tts(text, XV[v][0], path, speed=XV[v][1]); return
        except Exception as e: print('err', e, flush=True); time.sleep(6 * (k + 1))
    raise RuntimeError('tts failed')
H = lambda s: re.sub(r'[^가-힣]', '', s)
def cer(a, b):
    a, b = H(a), H(b); d = list(range(len(b) + 1))
    for x in a:
        p, d[0] = d[0], d[0] + 1
        for j, y in enumerate(b, 1): p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (x != y))
    return d[len(b)] / max(1, len(b))
from faster_whisper import WhisperModel
asr = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=2); ear2 = WhisperModel('medium', device='cpu', compute_type='int8', cpu_threads=2)
NUM = {'0': '영', '1': '일', '10': '십', '20': '이십', '30': '삼십', '9': '구'}
def ear_check(path, txt, sp):      # 다른 귀(임시): medium으로 받아 적어 읽을 문장과 한 글자라도 다르면 False
    w, sr = sf.read(path, dtype='float32'); w = w.mean(1) if w.ndim > 1 else w; seg, _ = ear2.transcribe(resample_poly(w, 2, 3).astype(np.float32), language='ko', beam_size=5, condition_on_previous_text=False)
    h = ''.join(x.text for x in seg).strip(); hh = H(re.sub(r'\d+', lambda m: NUM.get(m.group(0), m.group(0)), h))
    return (hh == H(sp)), h, cer(hh, sp)
rep = json.load(open('takes.json')) if os.path.exists('takes.json') else {}
only = [x for x in sys.argv[1:] if x != 'full']; WANT = FULL if 'full' in sys.argv else SAMPLE      # 기본은 1막 샘플 줄만. python3 voice_em.py full 이면 전체
for lid, scene, v, txt, sp, args in LINES:
    if txt is None or lid not in WANT or (lid in rep and lid not in only) or (only and lid not in only): continue
    sp = sp or txt; style = STYLES[v] + (' ' + LINE_STYLE[lid] if lid in LINE_STYLE else ''); ok = 0.25 if re.search(r'[\dA-Za-z%]', txt) else 0.08; takes = []
    for k in range(6 if '갓츠' in sp else 4):
        path = f'{T}/x_{lid}_{k}.wav'; synth(sp, v, path)
        w, sr = sf.read(path, dtype='float32'); w = w.mean(1) if w.ndim > 1 else w
        seg, _ = asr.transcribe(resample_poly(w, 2, 3).astype(np.float32), language='ko', beam_size=5, condition_on_previous_text=False)
        hyp = ''.join(s.text for s in seg).strip(); c = cer(hyp, sp.replace('갓츠으가', '갓츠가')) + (0.1 if '갓츠' in sp and not re.search('갓츠|가츠', hyp) else 0)      # '가츠'가 '가치'로 들리면 탈락
        print(lid, k, round(c, 3), round(len(w) / sr, 2), hyp[:70], flush=True); takes.append((c, path, hyp, len(w) / sr))
        if sum(1 for x in takes if x[0] < ok) >= 2: break
    good = [x for x in takes if x[0] < ok]; cand = sorted(good, key=lambda x: (round(x[0], 2), x[3])) if good else sorted(takes)      # 통과한 것 중 가장 또렷한 것(같으면 짧은 것)부터
    best, heard, ear_ok = cand[0], '', None
    for c in cand:      # 다른 귀로 들어 대본과 한 글자도 다르지 않은 첫 테이크를 고른다(받아쓰기가 비면 판단 보류)
        e_ok, h, d = ear_check(c[1], txt, sp)
        if e_ok is not False: best, heard, ear_ok = c, h, e_ok; break
        print(lid, '다른 귀: 대본과 다르게 들림', d, '글자 |', h[:70], flush=True); heard, ear_ok = h, False
    rep[lid] = {'take': best[1], 'cer': round(best[0], 3), 'hyp': best[2], 'text': txt, 'ear': heard, 'ear_ok': ear_ok}
    json.dump(rep, open('takes.json', 'w'), ensure_ascii=False, indent=1)
flag = [k for k, v in rep.items() if v.get('ear_ok') is False]
if flag: print('!! 다른 귀가 대본과 다르게 들은 줄(다시 녹음할 것: python3 voice_*.py full <id>):', flag)
import backup_takes; backup_takes.sync()      # 고른 테이크를 바로 takes_opus/에 백업(작업 공간이 꺼져도 남게)
print('done')
