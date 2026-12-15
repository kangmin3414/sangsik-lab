# 장면 코드(dzAt)와 믹스(At)가 같은 낱말 시각을 쓰는지 본다: 믹스 신호 가운데 장면 쪽에 같은 시각이 없는 것을 적는다
import re, json, glob, ast
TL = json.load(open('timeline_wl.json')); L = {l['id']: l for l in TL['lines']}
def res(lid, keys, fb):
    l = L.get(lid)
    if not l: return None, None
    for k in ([keys] if isinstance(keys, str) else keys):
        m = [w for w in l.get('words', []) if k in w['w']]
        if m: return l['t0'] + m[0]['t'], k
    return l['t0'] + fb * (l['t1'] - l['t0']), None
pat = r"\(\s*'([a-z]\d+)'\s*,\s*(\[[^\]]*\]|'[^']*')\s*,\s*([\d.]+)\s*\)"
sc = {}
for f in sorted(glob.glob('wlgf*.js')):
    for lid, keys, fb in re.findall(r'(?:dzAt|wlA)' + pat, open(f, encoding='utf-8').read()):
        t, k = res(lid, ast.literal_eval(keys), float(fb)); sc.setdefault(lid, []).append((t, k, keys))
bad = miss = n = 0
for lid, keys, fb in re.findall(r'\bAt' + pat, open('build_wl.py', encoding='utf-8').read()):
    t, k = res(lid, ast.literal_eval(keys), float(fb))
    if t is None: continue
    n += 1
    if k is None: miss += 1; print('  낱말 못 찾음(비율 사용):', lid, keys)
    d = min((abs(t - x[0]) for x in sc.get(lid, [])), default=9)
    if d > 0.05: bad += 1; print(f'  장면에 같은 시각 없음: {lid} {keys} → {t - L[lid]["t0"]:.2f}s (가장 가까운 장면 신호와 {d:.2f}s)')
for lid, v in sc.items():
    for t, k, keys in v:
        if k is None: print('  장면: 낱말 못 찾음(비율 사용):', lid, keys)
print(f'믹스 신호 {n}개, 장면과 다른 것 {bad}개, 낱말 못 찾은 것 {miss}개')
