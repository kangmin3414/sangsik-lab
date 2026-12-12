"""완성 mp4에서 줄마다 여러 장을 뽑아 시트로(칸마다 줄 id · 시각). 보낼 파일을 본다 — 만든 html이 아니라.
python3 zw/qa/audit_mp4.py <mp4> <timeline.json> <시트 앞이름> [간격 초=1.8] [줄 id,…]  →  <앞이름>_00.jpg …  (16칸씩). 시트를 전부 본다."""
import json, subprocess, math, sys, os
from PIL import Image, ImageDraw, ImageFont
MP4, TLP, OUT = sys.argv[1], sys.argv[2], sys.argv[3]; STEP = float(sys.argv[4]) if len(sys.argv) > 4 else 1.8
ONLY = sys.argv[5].split(',') if len(sys.argv) > 5 else None
TL = json.load(open(TLP)); TMP = os.environ.get('TMPDIR', '/tmp')
font = ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc', 22)
pts = []
for l in TL['lines']:
    if ONLY and l['id'] not in ONLY: continue
    a, b = l['t0'] + 0.3, l['t1'] - 0.15
    n = max(2, round((b - a) / STEP) + 1)
    for i in range(n): pts.append((l['id'], round(a + (b - a) * i / (n - 1), 2)))
print(len(pts), 'frames')
W, H, C, R = 640, 360, 4, 4
for k in range(0, len(pts), C * R):
    part = pts[k:k + C * R]; sh = Image.new('RGB', (W * C, H * math.ceil(len(part) / C)), (20, 20, 20))
    for j, (i, t) in enumerate(part):
        p = f'{TMP}/_aud.jpg'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', str(t), '-i', MP4, '-frames:v', '1', '-vf', f'scale={W}:{H}', '-q:v', '3', p], check=True)
        im = Image.open(p).convert('RGB'); d = ImageDraw.Draw(im); d.rectangle([W - 150, 0, W, 28], fill=(0, 0, 0)); d.text((W - 146, 0), f'{i} {t}', fill=(255, 255, 0), font=font)
        sh.paste(im, (W * (j % C), H * (j // C)))
    sh.save(f'{OUT}_{k // (C * R):02d}.jpg', quality=80)
print('sheets', math.ceil(len(pts) / (C * R)))
