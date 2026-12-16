"""1차 오디션: xAI 목소리 28개에 같은 두 줄을 읽혀 또렷함(CER) · 높이 · 높낮이 폭 · 말빠르기를 잰다."""
import sys, os, json, re, concurrent.futures as cf
sys.path.insert(0, '/home/claude/sangsik-lab/gtts')
import xai, requests
import numpy as np, soundfile as sf, librosa
OUT = '/home/claude/work/voicecast/p1'; os.makedirs(OUT, exist_ok=True)
LINES = {
    'hook': ('만화 역사상 가장 소름 돋는 연설을 꼽으라면, 저는 망설임 없이 원피스의 도플라밍고를 고릅니다.',
             '만화 역사상 가장 소름 돋는 연설을 꼽으라면 저는 망설임 없이 원피스의 도플라밍고를 고릅니다'),
    'philo': ('이천사백 년 전, 플라톤의 국가 일 권에서 트라시마코스는 이렇게 말합니다. [pause] 정의란, 강자의 이익이다.',
              '이천사백 년 전 플라톤의 국가 일 권에서 트라시마코스는 이렇게 말합니다 정의란 강자의 이익이다'),
}
vs = requests.get(xai.BASE + '/tts/voices', headers={'Authorization': 'Bearer ' + xai.key()}, timeout=30).json()['voices']
G = {v['voice_id']: v['gender'] for v in vs}
jobs = [(v, k) for v in G for k in LINES]
def rec(j):
    v, k = j; p = f'{OUT}/{v}_{k}.wav'
    if not os.path.exists(p): xai.tts(LINES[k][0], v, p)
    return p
with cf.ThreadPoolExecutor(6) as ex: list(ex.map(rec, jobs))
from faster_whisper import WhisperModel
m = WhisperModel('small', device='cpu', compute_type='int8')
def norm(s): return re.sub(r'[^가-힣]', '', s)
def cer(a, b):
    a, b = norm(a), norm(b); d = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        p, d[0] = d[0], i
        for j, cb in enumerate(b, 1): p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (ca != cb))
    return d[len(b)] / max(1, len(b))
res = {}
for v in G:
    r = {'g': G[v]}
    for k in LINES:
        y, sr = sf.read(f'{OUT}/{v}_{k}.wav'); y = y if y.ndim == 1 else y.mean(1)
        y16 = librosa.resample(y.astype(np.float32), orig_sr=sr, target_sr=16000)
        txt = ''.join(s.text for s in m.transcribe(y16, language='ko', beam_size=1)[0])
        f0, vo, _ = librosa.pyin(y16, fmin=60, fmax=400, sr=16000, frame_length=1024)
        f0 = f0[vo & ~np.isnan(f0)]
        nt = np.abs(y16) > 0.02; dur = (np.where(nt)[0][-1] - np.where(nt)[0][0]) / 16000
        r[k] = {'cer': round(cer(txt, LINES[k][1]), 3), 'asr': txt.strip(), 'f0': round(float(np.median(f0)), 1),
                'range_st': round(float(12 * np.log2(np.percentile(f0, 95) / np.percentile(f0, 5))), 1),
                'syl_s': round(len(norm(LINES[k][1])) / dur, 2), 'dur': round(dur, 2)}
    res[v] = r; print(v, r['g'], r['hook']['cer'], r['philo']['cer'], r['hook']['f0'], r['philo']['range_st'], r['hook']['syl_s'], flush=True)
json.dump(res, open('/home/claude/work/voicecast/pass1.json', 'w'), ensure_ascii=False, indent=1)
