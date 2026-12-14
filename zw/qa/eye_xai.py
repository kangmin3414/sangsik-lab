"""[xAI 판] eye.py와 같은 일을 Grok(grok-4.3, 그림 입력)으로 한다. GCP 키가 없는 세션에서 다른 눈 대신 쓴다(2026-12-13 강철의 연금술사 편).
다른 눈(만든 사람이 아닌 검수자)으로 완성 화면 보기. 줄마다 화면 몇 장과 그 줄의 내레이션을 Gemini에 보여 주고 '오류'만 적게 한다.
만든 사람은 자기 그림의 뜻을 알고 보기 때문에 겹침 · 떠 있는 물건 · 상황과 안 맞는 표정을 놓친다(배 두 척 편 v1). 그래서 보내기 전에 꼭 돌린다.

쓰는 법
  python3 zw/qa/eye.py ferry01/long/out/영상.mp4 ferry01/long/timeline_fe.json [--ids t7,d15] [--n 4] [--note "이 편의 약속"]
  결과: 줄마다 지적 목록(확실함 2 이상만 출력), 전체는 $TMPDIR/eye.json
  지적은 '후보'다. 하나씩 그 시각의 화면을 직접 보고 맞으면 고치고, 아니면 왜 아닌지 적는다(검수자가 틀릴 수도 있다).

--note: 이 편에서 일부러 그렇게 한 것(예: "판을 짠 인물은 얼굴 없는 그림자다", "버튼은 누르지 않고 손이 위에 뜬다")을 적어 헛지적을 줄인다.
"""
import base64, json, os, subprocess, sys, time
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'gtts')); import xai, requests
MODEL = os.environ.get('XAI_EYE_MODEL', 'grok-4.3')
def ask(imgs, text):
    body = {'model': MODEL, 'temperature': 0, 'response_format': {'type': 'json_object'}, 'messages': [{'role': 'user', 'content': [{'type': 'image_url', 'image_url': {'url': 'data:image/jpeg;base64,' + b, 'detail': 'high'}} for b in imgs] + [{'type': 'text', 'text': text}]}]}
    r = requests.post(xai.BASE + '/chat/completions', headers={'Authorization': 'Bearer ' + xai.key(), 'Content-Type': 'application/json'}, data=json.dumps(body), timeout=300)
    return r.status_code, (r.json()['choices'][0]['message']['content'] if r.status_code == 200 else r.text[:300])

P = """너는 2D 스틱맨 설명 영상의 검수자다. 아래는 한 대사 줄이 나오는 동안의 화면 {n}장(시간순)과 그 줄의 내레이션이다.
화면 아래쪽 가운데의 자막(내레이션과 같은 글)은 정상이다. 다음 종류의 오류만 찾아라. 없으면 빈 배열.
- 겹침: 글자 · 표 · UI가 서로 겹치거나, 인물 얼굴이나 자막에 가려서 읽기 어렵다. 들고 있는 물건이 얼굴을 가린다.
- 잘림: 글자나 중요한 물건이 화면 밖으로 잘렸다.
- 물리: 물건이 받침 없이 공중에 떠 있다 / 손이 닿지 않았는데 물건이 옮겨졌다(앞 화면과 비교) / 막힌 곳(창살 · 벽)을 통과한다 / 잡거나 맞잡는 장면인데 손과 떨어져 있다 / 손이 물건 뒤에 그려졌다.
- 표정: 인물의 표정이 내레이션의 상황과 반대다(위험 · 고통 · 분노 장면에서 웃는 얼굴 등).
- 논리: 보이는 것의 수 · 위치 · 시점이 내레이션과 모순된다(예: 배 위에서 내다보는 장면인데 배가 두 척 보인다, '아무도 못 눌렀다'는데 손이 버튼을 누르고 있다).
- 안 보임: 어두워서 인물의 몸 · 팔다리나 중요한 물건이 배경에 묻혀 안 보인다. 뜻을 알 수 없는 고리 · 조각이 떠 있다.
취향이나 '더 좋게 만들 제안'은 쓰지 마라. 화면에서 실제로 보이는 것만, 확실한 것만.
{note}
내레이션: "{sub}"
먼저 화면을 관찰해 적고(판단하기 전에), 그다음 오류를 적어라. JSON만 출력하라:
{{"see": [{{"frame": 1, "faces": "보이는 인물마다 표정 한 낱말(웃음 · 찡그림 · 겁먹음 · 무표정 …)", "hands": "손이 무엇에 닿아 있는지 / 떨어져 있는지", "things": "중요한 물건이 어디에 놓였는지(무엇 위 / 공중 / 손안)와 화면 위쪽 모서리 UI 글자가 다 읽히는지"}}, …],
 "errors": [{{"frame": 화면 번호(1~{n}), "kind": "겹침|잘림|물리|표정|논리|안 보임", "what": "무엇이 어떻게 잘못됐는지 한 문장", "sure": 1~3}}]}}"""

def frames(mp4, ts, tmp, tag=''):
    out = []
    for i, t in enumerate(ts):
        p = f'{tmp}/_eye{tag}_{i}.jpg'; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{t:.2f}', '-i', mp4, '-frames:v', '1', '-vf', 'scale=960:540', '-q:v', '4', p], check=True); out.append(base64.b64encode(open(p, 'rb').read()).decode())
    return out

def main():
    a = sys.argv[1:]; mp4, tlp = a[0], a[1]; opt = dict(zip(a[2::2], a[3::2])); n = int(opt.get('--n', 4)); ids = opt.get('--ids'); ids = ids.split(',') if ids else None; note = opt.get('--note', '')
    TL = json.load(open(tlp)); tmp = os.environ.get('TMPDIR', '/tmp'); res = {}; L = TL['lines']
    def one(k):
        l = L[k]
        t1 = (L[k + 1]['t0'] - 0.1) if k + 1 < len(L) and L[k + 1]['t0'] - l['t1'] > 1.0 else l['t1']      # 말 뒤의 말 없는 박자(연출이 들어가는 곳)도 같이 본다
        ts = [l['t0'] + (t1 - l['t0']) * f for f in ([0.5] if n == 1 else [0.12 + 0.8 * i / (n - 1) for i in range(n)])]
        imgs = frames(mp4, ts, tmp, l['id']); text = P.format(n=n, sub=l.get('sub') or '(말 없음)', note=('이 편의 약속(오류가 아님): ' + note) if note else '')
        for _ in range(3):
            st, txt = ask(imgs, text)
            if st == 200: break
            print('xai', st, txt[:120], flush=True); time.sleep(5)
        txt = txt if st == 200 else '[]'
        try: f = json.loads(txt); f = f.get('errors', []) if isinstance(f, dict) else (f if isinstance(f, list) else [])
        except Exception: f = [{"frame": 0, "kind": "?", "what": '응답을 읽지 못함: ' + txt[:80], "sure": 1}]
        for x in f: x['t'] = round(ts[min(n, max(1, int(x.get('frame') or 1))) - 1], 1)
        return l['id'], f
    from concurrent.futures import ThreadPoolExecutor
    with ThreadPoolExecutor(4) as ex:
        for lid, f in ex.map(one, [k for k, l in enumerate(L) if not ids or l['id'] in ids]):
            res[lid] = f; json.dump(res, open(f'{tmp}/eye_xai.json', 'w'), ensure_ascii=False, indent=1)
            for x in f:
                if int(x.get('sure') or 0) >= 2: print(f"{lid:<5} {int(x['t'] // 60):02d}:{x['t'] % 60:04.1f} [{x.get('kind')}] {x.get('what')}", flush=True)
    tot = sum(1 for f in res.values() for x in f if int(x.get('sure') or 0) >= 2); print(f'\n본 줄 {len(res)}개, 지적(확실함 2 이상) {tot}건 → 하나씩 화면을 보고 판단할 것. 전체: {tmp}/eye_xai.json')

if __name__ == '__main__': main()
