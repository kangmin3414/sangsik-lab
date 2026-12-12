import json, subprocess, math, sys, os
from PIL import Image, ImageDraw, ImageFont
MP4 = sys.argv[1]; OUT = sys.argv[2]; STEP = float(sys.argv[3]) if len(sys.argv) > 3 else 1.8
ONLY = sys.argv[4].split(',') if len(sys.argv) > 4 else None
TL = json.load(open('timeline_fe.json'))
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
        p = f'/dev/shm/fe/chk/a/x.jpg'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', str(t), '-i', MP4, '-frames:v', '1', '-vf', f'scale={W}:{H}', '-q:v', '3', p], check=True)
        im = Image.open(p).convert('RGB'); d = ImageDraw.Draw(im); d.rectangle([W - 150, 0, W, 28], fill=(0, 0, 0)); d.text((W - 146, 0), f'{i} {t}', fill=(255, 255, 0), font=font)
        sh.paste(im, (W * (j % C), H * (j // C)))
    sh.save(f'{OUT}_{k // (C * R):02d}.jpg', quality=80)
print('sheets', math.ceil(len(pts) / (C * R)))
