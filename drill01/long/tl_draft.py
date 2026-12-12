"""녹음이 끝나기 전에 장면을 미리 보려고 만드는 임시 타임라인(글자 수로 길이를 어림). python3 tl_draft.py → /home/claude/work/dr/tl_draft.json. 줄 id → 시작 시각을 찍는다."""
import json, sys
from lines_dr import LINES
t = 0.2; out = []; prev = None
for lid, scene, v, txt, sp, args in LINES:
    t += 0.3 if prev == scene else 0.5; prev = scene; d = args.get('dur', 2.4) if txt is None else max(1.6, len(txt) / 6.0)
    out.append({'id': lid, 'scene': scene, 'v': v, 'args': args, 'sub': txt or '', 't0': round(t, 3), 't1': round(t + d, 3), 'words': []}); t += d
json.dump({'duration': round(t + 2, 3), 'lines': out, 'env': []}, open('/home/claude/work/dr/tl_draft.json', 'w'), ensure_ascii=False)
print(' '.join(f"{l['id']}@{l['t0']:.0f}" for l in out))
