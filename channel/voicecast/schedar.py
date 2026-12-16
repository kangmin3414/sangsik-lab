"""Schedar 오디션: 캐스팅 시트 v2의 대목별 말투 지시로 같은 네 줄 + 조연(Gemini) 한 줄씩. 줄마다 두 테이크, 받아쓰기로 고름."""
import sys, os, json, re, time, concurrent.futures as cf
sys.path.insert(0, '/home/claude/sangsik-lab/gtts'); import vx
import requests, numpy as np, soundfile as sf, librosa
OUT = os.environ.get('VC_OUT', '/home/claude/work/voicecast/sc'); os.makedirs(OUT, exist_ok=True)
URL = f'https://aiplatform.googleapis.com/v1beta1/projects/{vx.PROJECT}/locations/global/publishers/google/models/gemini-3.8-flash-tts:generateContent'
BASE_N = ('명작 애니와 영화를 열 번 넘게 돌려 본 삼십 대 철학 덕후가, 옆자리 친구에게 "이거 봐 봐" 하고 들려주듯 말하는 리뷰 내레이터. '
          '합니다체, 문장 끝은 단정하게. 과몰입은 감탄사가 아니라 속도와 힘으로. 연기하지 말고 진심으로.')
LINES = [  # id, 목소리, 읽을 글, 말투, 받아쓰기 정답
 ('hud', 'Zephyr', '스테이지 원. 정상결전.', '게임 화면의 짧은 안내 음성. 밝고 또렷하게, 담백하게.', '스테이지원정상결전'),
 ('hook', 'Schedar', '솔직히 말하면, 저는 이 장면을 처음 봤을 때 소름이 돋아서, 한동안 다음 화를 못 눌렀습니다.',
  BASE_N + ' 영상을 여는 첫 문장. 자신 있고 조금 빠르게, 힘은 있되 들뜨지 않게.', '솔직히말하면저는이장면을처음봤을때소름이돋아서한동안다음화를못눌렀습니다'),
 ('wit', 'Schedar', '네, 핑크색 털코트를 입은 악당 얘기 맞습니다. 진지하게 들어 주세요. 진짜 진지한 얘기니까요.',
  BASE_N + ' "네,"로 가볍게 받고, "진지하게 들어 주세요" 앞에서 한 박자 쉰 뒤 표정 없이 건조하게. 웃음기는 아주 살짝.', '네핑크색털코트를입은악당얘기맞습니다진지하게들어주세요진짜진지한얘기니까요'),
 ('zero', 'Puck', '어? 잠깐만. 그럼 이긴 쪽이 무조건 정의라는 거야?', '삼십 대 남자의 혼잣말 리액션. 놀라서 되묻듯, 반말로, 과장하지 말고.', '어잠깐만그럼이긴쪽이무조건정의라는거야'),
 ('philo', 'Schedar', '이천사백 년 전, 플라톤의 국가 일 권에서, 트라시마코스는 이렇게 말합니다.',
  BASE_N + ' 차분하고 또박또박, 친구에게 설명하듯. "트라시마코스"를 또렷하게.', '이천사백년전플라톤의국가일권에서트라시마코스는이렇게말합니다'),
 ('quote', 'Charon', '정의란, 강자의 이익이다.', '인용이다. 인물을 흉내 내지 말고 낮고 평평하게, 천천히 한 마디씩 내려놓듯.', '정의란강자의이익이다'),
 ('end', 'Schedar', '그러니까 어쩌면, 우리가 끝까지 붙잡아야 하는 건 정답이 아니라, 그 질문 자체일지도 모릅니다.',
  BASE_N + ' 영상의 마지막 문장. 따뜻하고 낮게, 가까이서 말하듯 천천히. "정답이 아니라" 뒤에 반 박자 쉰다.', '그러니까어쩌면우리가끝까지붙잡아야하는건정답이아니라그질문자체일지도모릅니다'),
]
def synth(text, voice, style, path):
    body = {"contents": [{"role": "user", "parts": [{"text": text, "speechMetadata": {"style": style}}]}],
            "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}, "languageCode": "ko-KR"}}}
    for k in range(5):
        r = requests.post(URL, headers={'Authorization': 'Bearer ' + vx.token(), 'Content-Type': 'application/json'}, data=json.dumps(body), timeout=300)
        if r.status_code == 200:
            parts, _ = vx.inline_parts(r.json())
            if parts: open(path, 'wb').write(parts[0][1]); return parts[0][0]
        print('tts', voice, r.status_code, r.text[:300], flush=True)
        if r.status_code in (400, 403, 404): raise SystemExit('stop')
        time.sleep(6 * (k + 1))
    raise RuntimeError('tts failed')
vx.token()
jobs = [(lid, v, t, st, k) for lid, v, t, st, _ in LINES for k in range(2)]
def go(j):
    lid, v, t, st, k = j; p = f'{OUT}/{lid}_{k}.wav'
    if not os.path.exists(p): return synth(t, v, st, p)
with cf.ThreadPoolExecutor(4) as ex: print(set(ex.map(go, jobs)))
from faster_whisper import WhisperModel
m = WhisperModel('medium', device='cpu', compute_type='int8')
def H(s): return re.sub(r'[^가-힣]', '', s)
def cer(a, b):
    a, b = H(a), H(b); d = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        p, d[0] = d[0], i
        for j, cb in enumerate(b, 1): p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (ca != cb))
    return d[len(b)] / max(1, len(b))
pick = {}
for lid, v, t, st, ref in LINES:
    best = None
    for k in range(2):
        y, sr = sf.read(f'{OUT}/{lid}_{k}.wav', dtype='float32'); y = y if y.ndim == 1 else y.mean(1)
        y16 = librosa.resample(y, orig_sr=sr, target_sr=16000)
        txt = ''.join(s.text for s in m.transcribe(y16, language='ko', beam_size=5)[0]).strip()
        f0, vo, _ = librosa.pyin(y16, fmin=60, fmax=400, sr=16000, frame_length=1024); f0 = f0[vo & ~np.isnan(f0)]
        c = cer(txt.replace('1', '원'), ref); dur = len(y) / sr
        print(lid, k, v, f'cer={c:.3f} f0={np.median(f0):.0f} dur={dur:.1f}', txt, flush=True)
        if best is None or (c, dur) < (best[1], best[2]): best = (k, c, dur, txt, float(np.median(f0)), sr)
    pick[lid] = best
json.dump(pick, open('/home/claude/work/voicecast/schedar_pick.json', 'w'), ensure_ascii=False, indent=1)
