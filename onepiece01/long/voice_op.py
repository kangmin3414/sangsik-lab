"""원피스 편 녹음 v2 — 「명작과 철학리뷰」 배역(Gemini TTS, 2026-12-16 운영자 결정, channel/VOICE_CAST.md).
목소리: 내레이터 Schedar · 연설 · 트라시마코스 · 푸코 인용 Charon · 제로(반론) Puck · 게임 알림 Zephyr(HUD, 믹스에 얹음).
줄마다 두 테이크를 먼저 녹음하고(병렬), 받아쓰기(faster-whisper small)로 대본과 가까운 것을 추린 뒤 다른 귀(zw/qa/ear.py, Gemini가 들리는 대로 받아 적음)로
한 글자도 다르지 않은 첫 테이크를 고른다. 통과가 없으면 두 테이크를 더 녹음한다. 속도는 말투 지시로만(늘이기 없음).
테이크는 /home/claude/work/op/gtakes(작업 공간이 꺼지면 사라짐 → takes_opus/에 백업), 고른 것은 takes.json.
   python3 voice_op.py            # 1막(SAMPLE) + 알림
   python3 voice_op.py full       # 전체
   python3 voice_op.py full a5 b4 # 그 줄만 다시"""
import json, os, re, sys, time, concurrent.futures as cf
import numpy as np, requests, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, '/home/claude/sangsik-lab/gtts'); sys.path.insert(0, '/home/claude/sangsik-lab/zw/qa'); sys.path.insert(0, HERE)
import vx, ear
from lines_op import LINES, VOICES, STYLES, LINE_STYLE, SAMPLE, FULL, HUD
os.chdir(HERE); T = '/home/claude/work/op/ftakes'; os.makedirs(T, exist_ok=True)
URL = f'https://aiplatform.googleapis.com/v1beta1/projects/{vx.PROJECT}/locations/global/publishers/google/models/gemini-3.8-flash-tts:generateContent'
vx.token()      # 스레드보다 먼저 한 번(동시에 처음 받으면 None이 섞인다)
def synth(text, voice, style, path):
    body = {"contents": [{"role": "user", "parts": [{"text": text, "speechMetadata": {"style": style}}]}],
            "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}, "languageCode": "ko-KR"}}}
    for k in range(7):
        try:
            r = requests.post(URL, headers={'Authorization': 'Bearer ' + vx.token(), 'Content-Type': 'application/json'}, data=json.dumps(body), timeout=300)
            if r.status_code == 200:
                parts, _ = vx.inline_parts(r.json())
                if parts: open(path, 'wb').write(parts[0][1]); return path
            else: print('tts', r.status_code, r.text[:160], flush=True)
        except Exception as e: print('err', e, flush=True)
        time.sleep(6 * (k + 1))
    raise RuntimeError('tts failed')
from voice_alias import ALIAS
def H(s):
    s = re.sub(r'[^가-힣]', '', s)
    for a, b in ALIAS: s = s.replace(a, b)
    return s
def cer(a, b):
    a, b = H(a), H(b); d = list(range(len(b) + 1))
    for x in a:
        p, d[0] = d[0], d[0] + 1
        for j, y in enumerate(b, 1): p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (x != y))
    return d[len(b)] / max(1, len(b))
NUM = {'0': '영', '1': '일', '4': '사', '6': '육', '9': '구', '10': '십', '15': '십오', '20': '이십', '99': '구십구', '100': '백', '800': '팔백', '2400': '이천사백', '2,400': '이천사백'}
from faster_whisper import WhisperModel
asr = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=2)
def heard(path):
    w, sr = sf.read(path, dtype='float32'); w = w.mean(1) if w.ndim > 1 else w
    seg, _ = asr.transcribe(resample_poly(w, 2, 3).astype(np.float32) if sr == 24000 else w, language='ko', beam_size=5, condition_on_previous_text=False)
    return ''.join(s.text for s in seg).strip(), len(w) / sr
rep = json.load(open('takes.json')) if os.path.exists('takes.json') else {}
rep = {k: v for k, v in rep.items() if '/ftakes/' in v.get('take', '')}      # xAI 임시 테이크는 버린다(드라이브 '원피스편_소스_전체v1.zip'에 남아 있음)
only = [x for x in sys.argv[1:] if x != 'full']; WANT = FULL if 'full' in sys.argv else SAMPLE
todo = []
for lid, scene, v, txt, sp, args in LINES:
    if txt is None or lid not in WANT or (lid in rep and lid not in only) or (only and lid not in only): continue
    todo.append((lid, VOICES[v], sp or txt, STYLES[v] + (' ' + LINE_STYLE[lid] if lid in LINE_STYLE else ''), txt))
for hid, (txt, _, _) in HUD.items():
    if (hid not in rep and not only) or hid in only: todo.append((hid, VOICES['H'], txt, STYLES['H'], txt))
print('녹음할 줄', len(todo), flush=True)
def rec(job, k):
    lid, voice, sp, style, _ = job; p = f'{T}/g_{lid}_{k}.wav'
    return p if os.path.exists(p) else synth(sp, voice, style, p)
for j in todo:      # 다시 녹음할 줄은 옛 테이크를 먼저 지운다(스레드보다 앞에서)
    if j[0] in only:
        for kk in range(4):
            q = f'{T}/g_{j[0]}_{kk}.wav'
            if os.path.exists(q): os.remove(q)
with cf.ThreadPoolExecutor(4) as ex: list(ex.map(lambda a: rec(*a), [(j, k) for j in todo for k in range(2)]))
for job in todo:
    lid, voice, sp, style, txt = job; ok = 0.25 if re.search(r'[\dA-Za-z%]', txt) else 0.08; takes = []
    for k in range(4):
        if k >= 2:
            if sum(1 for x in takes if x[0] < ok) >= 1: break
            rec(job, k)
        p = f'{T}/g_{lid}_{k}.wav'; h, dur = heard(p); c = cer(re.sub(r'[\d,]+', lambda m: NUM.get(m.group(0), m.group(0)), h), sp)
        print(lid, voice, k, round(c, 3), round(dur, 2), h[:70], flush=True); takes.append((c, p, h, dur))
    good = [x for x in takes if x[0] < ok]; cand = sorted(good, key=lambda x: (x[3], x[0])) if good else sorted(takes)      # v3: 통과한 테이크 중 짧은(빠른) 것부터
    best, e_h, e_ok = cand[0], '', None
    for c in cand:
        o, h, d = ear.check(c[1], txt, sp)
        if o is not False: best, e_h, e_ok = c, h, o; break
        print(lid, '다른 귀: 대본과 다르게 들림', d, '|', h[:70], flush=True); e_h, e_ok = h, False
    rep[lid] = {'take': best[1], 'cer': round(best[0], 3), 'hyp': best[2], 'text': txt, 'voice': voice, 'ear': e_h, 'ear_ok': e_ok}
    json.dump(rep, open('takes.json', 'w'), ensure_ascii=False, indent=1)
flag = [k for k, v in rep.items() if v.get('ear_ok') is False]
if flag: print('!! 다른 귀가 대본과 다르게 들은 줄(다시: python3 voice_op.py full <id>):', flag)
import backup_takes; backup_takes.sync()
print('done', flush=True)
