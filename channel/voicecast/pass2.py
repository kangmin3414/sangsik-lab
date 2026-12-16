"""2차 오디션: 내레이터 후보에게 네 가지 말투(훅 · 위트 · 철학 · 엔딩)를 읽히고, 조연(제로 · 인용 · 게임 알림) 후보를 한 줄씩."""
import sys, os, json, re, concurrent.futures as cf
sys.path.insert(0, '/home/claude/sangsik-lab/gtts')
import xai
import numpy as np, soundfile as sf, librosa
OUT = '/home/claude/work/voicecast/p2'; os.makedirs(OUT, exist_ok=True)
N = {  # 모드: (읽을 글, 받아쓰기 정답, 속도)
 'hook':  ('솔직히 말하면, 저는 이 장면을 처음 봤을 때 소름이 돋아서, 한동안 다음 화를 못 눌렀습니다.',
           '솔직히 말하면 저는 이 장면을 처음 봤을 때 소름이 돋아서 한동안 다음 화를 못 눌렀습니다', 1.05),
 'wit':   ('네, 핑크색 털코트를 입은 악당 얘기 맞습니다. [pause] 진지하게 들어 주세요. 진짜 진지한 얘기니까요.',
           '네 핑크색 털코트를 입은 악당 얘기 맞습니다 진지하게 들어 주세요 진짜 진지한 얘기니까요', 1.0),
 'philo': ('이천사백 년 전, 플라톤의 국가 일 권에서, 트라시마코스는 이렇게 말합니다.',
           '이천사백 년 전 플라톤의 국가 일 권에서 트라시마코스는 이렇게 말합니다', 0.95),
 'end':   ('<slow><soft>그러니까 어쩌면, 우리가 끝까지 붙잡아야 하는 건 정답이 아니라, 그 질문 자체일지도 모릅니다.</soft></slow>',
           '그러니까 어쩌면 우리가 끝까지 붙잡아야 하는 건 정답이 아니라 그 질문 자체일지도 모릅니다', 0.92),
}
NARR = ['altair', 'orion', 'cosmo', 'rigel', 'zagan', 'kepler', 'liora']
SIDE = {
 'zero':  (['castor', 'lumen', 'helix', 'leo', 'sirius'], '어? 잠깐만. [pause] 그럼 이긴 쪽이 무조건 정의라는 거야?',
           '어 잠깐만 그럼 이긴 쪽이 무조건 정의라는 거야', 1.05),
 'quote': (['helios', 'perseus', 'atlas'], '<slow>정의란, 강자의 이익이다.</slow>', '정의란 강자의 이익이다', 0.9),
 'hud':   (['aurora', 'celeste', 'eve'], '스테이지 원. [pause] 정상결전.', '스테이지 원 정상결전', 1.0),
}
jobs = [(f'{OUT}/N_{v}_{k}.wav', t, v, s) for v in NARR for k, (t, _, s) in N.items()]
jobs += [(f'{OUT}/{r}_{v}.wav', t, v, s) for r, (vs, t, _, s) in SIDE.items() for v in vs]
def rec(j):
    p, t, v, s = j
    if not os.path.exists(p): xai.tts(t, v, p, speed=s)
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
def meas(p, ref):
    y, sr = sf.read(p); y = y if y.ndim == 1 else y.mean(1)
    y16 = librosa.resample(y.astype(np.float32), orig_sr=sr, target_sr=16000)
    txt = ''.join(s.text for s in m.transcribe(y16, language='ko', beam_size=1)[0]).strip()
    f0, vo, _ = librosa.pyin(y16, fmin=60, fmax=400, sr=16000, frame_length=1024); f0 = f0[vo & ~np.isnan(f0)]
    nz = np.where(np.abs(y16) > 0.02)[0]; dur = (nz[-1] - nz[0]) / 16000
    return {'cer': round(cer(txt, ref), 3), 'asr': txt, 'f0': round(float(np.median(f0)), 1),
            'range_st': round(float(12 * np.log2(np.percentile(f0, 95) / np.percentile(f0, 5))), 1),
            'syl_s': round(len(norm(ref)) / dur, 2), 'rms_db': round(float(20 * np.log10(np.sqrt(np.mean(y16 ** 2)) + 1e-9)), 1)}
res = {'N': {}, 'S': {}}
for v in NARR:
    res['N'][v] = {k: meas(f'{OUT}/N_{v}_{k}.wav', N[k][1]) for k in N}
    r = res['N'][v]; print(v, *[f"{k}:{r[k]['cer']}/{r[k]['f0']}/{r[k]['syl_s']}/{r[k]['rms_db']}" for k in N], flush=True)
for role, (vs, t, ref, s) in SIDE.items():
    for v in vs:
        res['S'][f'{role}_{v}'] = r = meas(f'{OUT}/{role}_{v}.wav', ref); print(role, v, r, flush=True)
json.dump(res, open('/home/claude/work/voicecast/pass2.json', 'w'), ensure_ascii=False, indent=1)
