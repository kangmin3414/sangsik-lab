"""형벌편 자막(.srt): long/timeline_ro.json의 줄을 화면 자막과 같은 자리(대사 목록의 br)에서 끊고, 그래도 긴 칸만 26자 안팎으로 다시 끊는다.
시간은 글자 수 비율로 나눈다. 말 없는 줄은 건너뛴다.
usage: python3 mk_srt.py  →  형벌편_자막.srt"""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__)); TL = json.load(open(f'{HERE}/long/timeline_ro.json')); N = 26
def chunks(s):
    toks = s.split(' '); out = []; cur = ''
    for i, w in enumerate(toks):
        nxt = (cur + ' ' + w).strip()
        if len(nxt) > N and cur: out.append(cur); cur = w
        else: cur = nxt
        if cur and cur[-1] in ',.?!' and len(cur) >= N * 0.55 and i < len(toks) - 1: out.append(cur); cur = ''     # 쉼표 · 마침표 뒤에서 넉넉히 찼으면 끊는다
    if cur: out.append(cur)
    if len(out) > 1 and len(out[-1]) <= 6 and len(out[-2]) + len(out[-1]) + 1 <= N + 8: tail = out.pop(); out[-1] += ' ' + tail   # 너무 짧은 꼬리는 앞 칸에
    return out
def split_br(s, brs):
    out = []; rest = s
    for b in brs or []:
        i = rest.find(b)
        if i < 0: continue
        out.append(rest[:i + len(b)].strip()); rest = rest[i + len(b):].strip()
    return out + ([rest] if rest else [])
def ts(t): ms = int(round(t * 1000)); return f'{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}'
cues = []
for l in TL['lines']:
    if not l.get('v') or not l.get('sub'): continue
    cs = [c2 for c in split_br(l['sub'], (l.get('args') or {}).get('br')) for c2 in (chunks(c) if len(c) > 32 else [c])]; tot = sum(len(c.replace(' ', '')) for c in cs); t = l['t0']
    for c in cs:
        d = (l['t1'] - l['t0']) * len(c.replace(' ', '')) / tot; cues.append((t, t + d, c)); t += d
open(f'{HERE}/형벌편_자막.srt', 'w').write('\n'.join(f'{i + 1}\n{ts(a)} --> {ts(b)}\n{c}\n' for i, (a, b, c) in enumerate(cues)))
print(len(cues), '칸 · 가장 긴 칸', max(len(c) for _, _, c in cues), '자 · 가장 짧은 시간', round(min(b - a for a, b, _ in cues), 2), '초')
