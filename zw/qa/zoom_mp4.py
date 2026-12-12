"""완성 mp4에서 고른 시각을 크게 뽑는다(물건이 옮겨지는 순간은 0.2초 간격으로).
python3 zw/qa/zoom_mp4.py <mp4> <out.jpg> t1,t2,… [칸 너비=853] [칸 높이=480] [열=3] [crop w:h:x:y]"""
import subprocess, sys, math, os
from PIL import Image, ImageDraw, ImageFont
MP4, OUT = sys.argv[1], sys.argv[2]; ts = [float(x) for x in sys.argv[3].split(',')]
W, H, C = int(sys.argv[4]) if len(sys.argv) > 4 else 853, int(sys.argv[5]) if len(sys.argv) > 5 else 480, int(sys.argv[6]) if len(sys.argv) > 6 else 3
crop = sys.argv[7] if len(sys.argv) > 7 else None   # w:h:x:y
ZP = os.environ.get('TMPDIR', '/tmp') + '/_zoom.jpg'
font = ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc', 22)
sh = Image.new('RGB', (W * C, H * math.ceil(len(ts) / C)), (20, 20, 20))
for j, t in enumerate(ts):
    vf = (f'crop={crop},' if crop else '') + f'scale={W}:{H}'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', str(t), '-i', MP4, '-frames:v', '1', '-vf', vf, '-q:v', '2', ZP], check=True)
    im = Image.open(ZP).convert('RGB'); d = ImageDraw.Draw(im); d.rectangle([0, H - 28, 90, H], fill=(0, 0, 0)); d.text((4, H - 28), f'{t}', fill=(255, 255, 0), font=font)
    sh.paste(im, (W * (j % C), H * (j // C)))
sh.save(OUT, quality=85)
