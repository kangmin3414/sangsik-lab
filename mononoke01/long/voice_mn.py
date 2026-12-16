"""모노노케 히메 편 녹음(Gemini TTS). 테이크는 /home/claude/work/mn/takes(세션이 끝나면 사라짐, takes_opus/에 백업), 고른 것은 takes.json.
속도는 말투 지시로만(늘이기 없음). 통과한 테이크 중 인식이 가장 또렷한 것(같으면 짧은 것)."""
import json, os, re, sys, time
import numpy as np, requests, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, '/home/claude/sangsik-lab/gtts'); sys.path.insert(0, HERE); import vx
sys.path.insert(0, '/home/claude/sangsik-lab/zw/qa'); import ear      # 다른 귀(Gemini 받아쓰기): 인식기가 고쳐 적는 발음 실수를 잡는다
from lines_mn import LINES, VOICES, STYLES, LINE_STYLE, SAMPLE, FULL
os.chdir(HERE); T = '/home/claude/work/mn/takes'; os.makedirs(T, exist_ok=True)
URL = f'https://aiplatform.googleapis.com/v1beta1/projects/{vx.PROJECT}/locations/global/publishers/google/models/gemini-3.8-flash-tts:generateContent'
def synth(text, voice, style, path):
    body = {"contents": [{"role": "user", "parts": [{"text": text, "speechMetadata": {"style": style}}]}],
            "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}, "languageCode": "ko-KR"}}}
    for k in range(7):
        try:
            r = requests.post(URL, headers={'Authorization': 'Bearer ' + vx.token(), 'Content-Type': 'application/json'}, data=json.dumps(body), timeout=300)
            if r.status_code == 200:
                parts, _ = vx.inline_parts(r.json())
                if parts: open(path, 'wb').write(parts[0][1]); return
            else: print('tts', r.status_code, r.text[:150], flush=True)
        except Exception as e: print('err', e, flush=True)
        time.sleep(6 * (k + 1))
    raise RuntimeError('tts failed')
H = lambda s: re.sub(r'[^가-힣]', '', s)
def cer(a, b):
    a, b = H(a), H(b); d = list(range(len(b) + 1))
    for x in a:
        p, d[0] = d[0], d[0] + 1
        for j, y in enumerate(b, 1): p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (x != y))
    return d[len(b)] / max(1, len(b))
from faster_whisper import WhisperModel
asr = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=2)
vx.token()
FAST = os.environ.get('MN_FAST') == '1'
TJ = os.environ.get('MN_TAKES', 'takes.json')      # 여러 개를 나눠 돌릴 때는 저마다 다른 파일에 적고 나중에 합친다
rep = json.load(open(TJ)) if os.path.exists(TJ) else {}
only = [x for x in sys.argv[1:] if x != 'full']; WANT = FULL if 'full' in sys.argv else SAMPLE      # 기본은 1막 샘플 줄만. python3 voice_em.py full 이면 전체
for lid, scene, v, txt, sp, args in LINES:
    if txt is None or lid not in WANT or (lid in rep and lid not in only) or (only and lid not in only): continue
    sp = sp or txt; style = STYLES[v] + (' ' + LINE_STYLE[lid] if lid in LINE_STYLE else ''); ok = 0.25 if re.search(r'[\dA-Za-z%]', txt) else 0.08; takes = []
    fast = None
    for k in range(4):
        path = f'{T}/{lid}_{k}.wav'; synth(sp, VOICES[v], style, path)
        w, sr = sf.read(path, dtype='float32')
        seg, _ = asr.transcribe(resample_poly(w, 2, 3).astype(np.float32), language='ko', beam_size=5, condition_on_previous_text=False)
        hyp = ''.join(s.text for s in seg).strip(); c = cer(hyp, sp)
        print(lid, k, round(c, 3), round(len(w) / sr, 2), hyp[:70], flush=True); takes.append((c, path, hyp, len(w) / sr))
        if sum(1 for x in takes if x[0] < ok) >= 2: break
        if FAST and ear.check(path, txt, sp)[0] is True: fast = takes[-1]; break      # 빠른 길: 다른 귀가 대본과 똑같이 들은 첫 테이크에서 멈춘다
    good = [x for x in takes if x[0] < ok]; cand = [fast] if fast else sorted(good, key=lambda x: (round(x[0], 2), x[3])) if good else sorted(takes)      # 통과한 것 중 가장 또렷한 것(같으면 짧은 것)부터
    best, heard, ear_ok = cand[0], '', None
    for c in cand:      # 다른 귀로 들어 대본과 한 글자도 다르지 않은 첫 테이크를 고른다(받아쓰기가 비면 판단 보류)
        e_ok, h, d = ear.check(c[1], txt, sp)
        if e_ok is not False: best, heard, ear_ok = c, h, e_ok; break
        print(lid, '다른 귀: 대본과 다르게 들림', d, '글자 |', h[:70], flush=True); heard, ear_ok = h, False
    rep[lid] = {'take': best[1], 'cer': round(best[0], 3), 'hyp': best[2], 'text': txt, 'ear': heard, 'ear_ok': ear_ok}
    json.dump(rep, open(TJ, 'w'), ensure_ascii=False, indent=1)
flag = [k for k, v in rep.items() if v.get('ear_ok') is False]
if flag: print('!! 다른 귀가 대본과 다르게 들은 줄(다시 녹음할 것: python3 voice_*.py full <id>):', flag)
if TJ == 'takes.json': import backup_takes; backup_takes.sync()      # 고른 테이크를 바로 takes_opus/에 백업(작업 공간이 꺼져도 남게)
print('done')
