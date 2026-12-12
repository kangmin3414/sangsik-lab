import json, sys, base64, re, os, time
sys.path.insert(0, '/home/claude/sangsik-lab/gtts'); sys.path.insert(0, '.'); import vx
from lines_fe import LINES
rep = json.load(open('takes.json')); out = json.load(open('/dev/shm/fe/ear.json')) if os.path.exists('/dev/shm/fe/ear.json') else {}
H = lambda s: re.sub(r'[^가-힣0-9]', '', s)
def cer(a, b):
    a, b = H(a), H(b); d = list(range(len(b) + 1))
    for x in a:
        p, d[0] = d[0], d[0] + 1
        for j, y in enumerate(b, 1): p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (x != y))
    return d[len(b)] / max(1, len(b))
P = "이 오디오에서 들리는 한국어 말을 들리는 소리 그대로 받아 적어라. 문맥에 맞게 고치지 말고, 낱말이 이상하게 들리면 이상한 그대로 적어라. 받아 적은 문장만 출력하라."
only = sys.argv[1:]
for lid, scene, v, txt, sp, args in LINES:
    if txt is None or lid not in rep or (only and lid not in only) or (lid in out and not only): continue
    path = rep[lid]['take']
    b = base64.b64encode(open(path, 'rb').read()).decode()
    st, js = vx.generate('gemini-3.8-flash', {"contents": [{"role": "user", "parts": [{"inlineData": {"mimeType": "audio/wav", "data": b}}, {"text": P}]}], "generationConfig": {"temperature": 0}})
    _, t = vx.inline_parts(js) if st == 200 else ([], 'ERR ' + str(js)[:100])
    out[lid] = t.strip(); json.dump(out, open('/dev/shm/fe/ear.json', 'w'), ensure_ascii=False, indent=0)
    c = cer(t, sp or txt); print(lid, round(c, 3), '|', t.strip()[:90], flush=True)
