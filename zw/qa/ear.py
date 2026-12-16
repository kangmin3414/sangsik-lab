"""다른 귀로 발음 확인. faster-whisper small은 뜻이 통하는 쪽으로 고쳐 적거나('조코' → '조커') 흔한 낱말로 바꿔 적는다('자정까지' → '자전거까지').
그래서 고른 테이크를 Gemini에 들려주고 '들리는 대로' 받아 적게 해서 대본과 한 글자도 다르지 않은지 본다(배 두 척 편 d5 '조코의' 사고).

모듈로:  import ear;  ok, heard, d = ear.check(wav_path, 자막, 읽는 글)      # voice_*.py가 테이크를 고를 때 쓴다
명령으로:
  python3 zw/qa/ear.py takes ferry01/long lines_fe            # takes.json에서 고른 테이크 전부
  python3 zw/qa/ear.py mix ferry01/long/timeline_fe.json /dev/shm/fe/mix.wav --lines ferry01/long:lines_fe [--ids t8,d5]      # 완성 소리에서 줄마다 잘라 듣기(효과음 · 배경음에 묻힌 말)
"""
import base64, json, os, re, subprocess, sys, time
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'gtts')); import vx

PROMPT = "이 오디오에서 들리는 한국어 말을 들리는 소리 그대로 받아 적어라. 문맥에 맞게 고치지 말고, 낱말이 이상하게 들리면 이상한 그대로 적어라. 받아 적은 문장만 출력하라."
def norm(s): return re.sub(r'[^가-힣0-9]', '', s).replace('뜨', '트').replace('의', '에')      # 같은 소리로 들리는 표기는 같게 본다(터뜨리다/터트리다, 의/에)
def dist(a, b):
    d = list(range(len(b) + 1))
    for x in a:
        p, d[0] = d[0], d[0] + 1
        for j, y in enumerate(b, 1): p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (x != y))
    return d[len(b)]
def hear(path):
    b = base64.b64encode(open(path, 'rb').read()).decode()
    for k in range(4):
        try: st, js = vx.generate('gemini-3.8-flash', {"contents": [{"role": "user", "parts": [{"inlineData": {"mimeType": "audio/wav", "data": b}}, {"text": PROMPT}]}], "generationConfig": {"temperature": 0}})
        except Exception as e: st, js = -1, None; print('  (연결 끊김, 다시 시도)', type(e).__name__, file=sys.stderr, flush=True)      # 프록시가 끊어도 전체가 멈추지 않게
        if st == 200: return vx.inline_parts(js)[1].strip()
        time.sleep(5 * (k + 1))
    return ''
def check(path, txt, sp=None):
    """(통과?, 들린 글, 다른 글자 수). 들린 글이 비면(받아쓰기 실패) 통과도 실패도 아닌 None."""
    h = hear(path)
    if not h: return None, '', -1
    d = min(dist(norm(h), norm(t)) for t in (txt, sp or txt)); return d == 0, h, d

def main():
    a = sys.argv[1:]; opt = dict(zip([x for x in a if x.startswith('--')], [a[i + 1] for i, x in enumerate(a) if x.startswith('--')])); ids = opt.get('--ids'); ids = ids.split(',') if ids else None; bad = []; unk = []
    if a[0] == 'takes':
        sys.path.insert(0, a[1]); LINES = __import__(a[2]).LINES; rep = json.load(open(os.path.join(a[1], 'takes.json')))
        for lid, scene, v, txt, sp, args in LINES:
            if txt is None or lid not in rep or (ids and lid not in ids): continue
            ok, h, d = check(rep[lid]['take'], txt, sp); print(lid, 'OK' if ok else ('??' if ok is None else f'다름 {d}'), '|', h[:90], flush=True)
            if ok is False: bad.append(lid)
            if ok is None: unk.append(lid)
    else:
        TL = json.load(open(a[1])); tmp = os.environ.get('TMPDIR', '/tmp'); SP = {}
        if '--lines' in opt:      # --lines <편>/long:lines_xx  → 숫자를 한글로 푼 '읽는 글'과도 견준다(받아쓰기가 '백 퍼센트'로 적을 때)
            d, m = opt['--lines'].split(':'); sys.path.insert(0, d); SP = {x[0]: x[4] for x in __import__(m).LINES if x[3]}
        for l in TL['lines']:
            if not l.get('sub') or (ids and l['id'] not in ids): continue
            p = f'{tmp}/_ear.wav'; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f"{max(0, l['t0'] - 0.15):.2f}", '-t', f"{l['t1'] - l['t0'] + 0.4:.2f}", '-i', a[2], '-ac', '1', '-ar', '24000', p], check=True)
            ok, h, d = check(p, l['sub'], SP.get(l['id']) or l.get('sp')); print(l['id'], 'OK' if ok else ('??' if ok is None else f'다름 {d}'), '|', h[:90], flush=True)
            if ok is False: bad.append(l['id'])
            if ok is None: unk.append(l['id'])
    print(f'\n대본과 다르게 들린 줄 {len(bad)}개 {bad} · 받아쓰기가 빈 줄 {len(unk)}개 {unk}'); sys.exit(1 if bad else 0)

if __name__ == '__main__': main()
