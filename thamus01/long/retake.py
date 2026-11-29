"""한 줄을 읽는 문장 · 말투를 바꿔 가며 더 녹음한다(고르는 것은 사람이 한다). 결과는 /dev/shm/th/takes/<id>_r<k>.wav, 음성 인식 결과를 같이 찍는다.
python3 retake.py <id> <개수> ["읽을 문장" ["덧붙일 말투"]]     → 고른 뒤: python3 retake.py --use <id> <파일 이름>"""
import json, os, re, sys, time
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE); sys.path.insert(0, '/home/claude/sangsik-lab/gtts'); sys.path.insert(0, HERE)
T = '/dev/shm/th/takes'
if sys.argv[1] == '--use':
    rep = json.load(open('takes.json')); lid, fn = sys.argv[2], sys.argv[3]; assert os.path.exists(f'{T}/{fn}'), fn
    rep[lid].update({'take': f'{T}/{fn}', 'note': '손으로 고름'}); json.dump(rep, open('takes.json', 'w'), ensure_ascii=False, indent=1)
    import backup_takes; backup_takes.sync(); sys.exit()
import numpy as np, requests, soundfile as sf, vx
from scipy.signal import resample_poly
from lines_th import LINES, VOICES, STYLES, LINE_STYLE
from faster_whisper import WhisperModel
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
lid, n = sys.argv[1], int(sys.argv[2]); L = next(l for l in LINES if l[0] == lid); sp = sys.argv[3] if len(sys.argv) > 3 else (L[4] or L[3]); extra = sys.argv[4] if len(sys.argv) > 4 else LINE_STYLE.get(lid, '')
asr = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=2); k0 = 1 + max([int(m.group(1)) for d in (T, os.path.join(HERE, 'takes_opus')) if os.path.isdir(d) for f in os.listdir(d) for m in [re.match(re.escape(lid) + r'_r(\d+)\.', f)] if m] or [-1])      # 번호는 지금까지(백업 포함) 가장 큰 번호 다음부터: 되살린 뒤 개수로 세면 고른 테이크를 덮어쓴다(2026-11-29 e19_r3 사고)
for k in range(k0, k0 + n):
    path = f'{T}/{lid}_r{k}.wav'; synth(sp, VOICES[L[2]], STYLES[L[2]] + ' ' + extra, path); w, sr = sf.read(path, dtype='float32')
    seg, _ = asr.transcribe(resample_poly(w, 2, 3).astype(np.float32), language='ko', beam_size=5, condition_on_previous_text=False)
    print(os.path.basename(path), round(len(w) / sr, 2), ''.join(s.text for s in seg).strip(), flush=True)
