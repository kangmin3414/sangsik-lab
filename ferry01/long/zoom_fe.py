import subprocess, sys, math
from PIL import Image, ImageDraw, ImageFont
MP4, OUT = sys.argv[1], sys.argv[2]; ts = [float(x) for x in sys.argv[3].split(',')]
W, H, C = int(sys.argv[4]) if len(sys.argv) > 4 else 853, int(sys.argv[5]) if len(sys.argv) > 5 else 480, int(sys.argv[6]) if len(sys.argv) > 6 else 3
crop = sys.argv[7] if len(sys.argv) > 7 else None   # w:h:x:y
font = ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc', 22)
sh = Image.new('RGB', (W * C, H * math.ceil(len(ts) / C)), (20, 20, 20))
for j, t in enumerate(ts):
    vf = (f'crop={crop},' if crop else '') + f'scale={W}:{H}'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', str(t), '-i', MP4, '-frames:v', '1', '-vf', vf, '-q:v', '2', '/dev/shm/fe/chk/a/z.jpg'], check=True)
    im = Image.open('/dev/shm/fe/chk/a/z.jpg').convert('RGB'); d = ImageDraw.Draw(im); d.rectangle([0, H - 28, 90, H], fill=(0, 0, 0)); d.text((4, H - 28), f'{t}', fill=(255, 255, 0), font=font)
    sh.paste(im, (W * (j % C), H * (j // C)))
sh.save(OUT, quality=85)
