"""연출 비평(다른 눈의 두 번째 쓰임). eye.py가 '틀린 것'만 찾는다면, 이 도구는 '약한 것'을 찾는다:
화면이 내레이션과 따로 노는 곳, 화면 글자가 자막을 되풀이하는 곳, 한참 변화가 없는 곳, 누가 누구인지 헷갈리는 곳, 어색한 연결.
운영자 요청(2026-12-16, 월-E 편 v1을 보고): "중복이 되는 말과 내용은 되도록 자제 … 연출에 오류가 있는 부분과 향상시킬 수 있는 부분을 향상시켜줘."

쓰는 법
  python3 zw/qa/critic.py 편/long/out/영상.mp4 편/long/timeline_xx.json [--ids a1,b2] [--n 4] [--note "이 편의 약속"]
  결과: 줄마다 지적 + 가장 작은 고칠 방법(확실함 2 이상만 출력), 전체는 $TMPDIR/critic.json
  지적은 제안이다. 하나씩 화면을 보고, 이야기와 맞으면 고치고 아니면 까닭을 적는다.
"""
import json, os, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from eye import frames, vx

P = """너는 유튜브 애니메이션 해설 영상(스틱맨 · 게임풍)의 연출 감독이다. 아래는 한 대사 줄이 나오는 동안의 화면 {n}장(시간순)과 그 줄의 내레이션이다.
화면 아래쪽 가운데의 자막은 정상이다. 시청자가 지루해하거나 헷갈릴 곳만 찾아라. 없으면 빈 배열.
- 따로 놂: 화면이 내레이션이 말하는 것을 보여 주지 않는다(말과 그림이 다른 이야기를 한다).
- 되풀이: 화면 위 글자(칩 · 카드)가 자막과 같은 말을 그대로 되풀이한다.
- 멈춤: 이 줄 동안 화면에 거의 아무 변화가 없다.
- 헷갈림: 누가 누구인지, 그림이 무엇을 나타내는지 알기 어렵다.
- 어색함: 인물의 크기 · 위치 · 시선 · 몸짓이 상황과 안 맞거나, 화면 구성이 비어 보이거나 한쪽으로 쏠렸다.
지적마다 가장 작은 고칠 방법 하나를 붙여라(예: '칩을 빼고 인물이 고개를 든다', '카메라를 인물 얼굴로 당긴다'). 확실한 것만.
{note}
내레이션: "{sub}"
JSON만 출력하라: {{"notes": [{{"frame": 화면 번호(1~{n}), "kind": "따로 놂|되풀이|멈춤|헷갈림|어색함", "what": "무엇이 약한지 한 문장", "fix": "가장 작은 고칠 방법 한 문장", "sure": 1~3}}]}}"""

def main():
    a = sys.argv[1:]; mp4, tlp = a[0], a[1]; opt = dict(zip(a[2::2], a[3::2])); n = int(opt.get('--n', 4)); ids = opt.get('--ids'); ids = ids.split(',') if ids else None; note = opt.get('--note', '')
    L = json.load(open(tlp))['lines']; tmp = os.environ.get('TMPDIR', '/tmp'); res = {}
    def one(k):
        l = L[k]; t1 = (L[k + 1]['t0'] - 0.1) if k + 1 < len(L) else l['t1']
        ts = [l['t0'] + (t1 - l['t0']) * (0.1 + 0.8 * i / max(1, n - 1)) for i in range(n)]
        parts = [{"inlineData": {"mimeType": "image/jpeg", "data": b}} for b in frames(mp4, ts, tmp, 'c' + l['id'])] + [{"text": P.format(n=n, sub=l.get('sub') or '(말 없음)', note=('이 편의 약속(지적하지 말 것): ' + note) if note else '')}]
        st, js = 0, {}
        for _ in range(3):
            st, js = vx.generate('gemini-3.8-flash', {"contents": [{"role": "user", "parts": parts}], "generationConfig": {"temperature": 0, "responseMimeType": "application/json"}})
            if st == 200: break
            time.sleep(4)
        txt = vx.inline_parts(js)[1] if st == 200 else '{}'
        try: f = json.loads(txt); f = f.get('notes', []) if isinstance(f, dict) else (f if isinstance(f, list) else [])
        except Exception: f = []
        for x in f: x['t'] = round(ts[min(n, max(1, int(x.get('frame') or 1))) - 1], 1)
        return l['id'], f
    from concurrent.futures import ThreadPoolExecutor
    with ThreadPoolExecutor(3) as ex:
        for lid, f in ex.map(one, [k for k, l in enumerate(L) if not ids or l['id'] in ids]):
            res[lid] = f; json.dump(res, open(f'{tmp}/critic.json', 'w'), ensure_ascii=False, indent=1)
            for x in f:
                if int(x.get('sure') or 0) >= 2: print(f"{lid:<5} {int(x['t'] // 60):02d}:{x['t'] % 60:04.1f} [{x.get('kind')}] {x.get('what')} → {x.get('fix')}", flush=True)
    tot = sum(1 for f in res.values() for x in f if int(x.get('sure') or 0) >= 2); print(f'\n본 줄 {len(res)}개, 제안(확실함 2 이상) {tot}건. 전체: {tmp}/critic.json')

if __name__ == '__main__': main()
