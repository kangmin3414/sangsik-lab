"""점검 시트에 시각 · 줄 id를 찍는 글꼴. 환경변수 ZW_FONT → 리눅스의 Noto → 맥의 Noto · 기본 한글 글꼴 → Pillow 기본 순서로 찾는다.
(시트의 딱지 글꼴일 뿐이다. 영상 속 글자는 페이지의 'Noto Sans CJK KR' · 'Noto Serif CJK KR'로 그리니, 그 글꼴은 컴퓨터에 따로 깔려 있어야 한다.)"""
import os
from PIL import ImageFont
CAND = ['/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc', os.path.expanduser('~/Library/Fonts/NotoSansCJKkr-Bold.otf'), '/Library/Fonts/NotoSansCJKkr-Bold.otf',
        os.path.expanduser('~/Library/Fonts/NotoSansCJK-Bold.ttc'), '/Library/Fonts/NotoSansCJK-Bold.ttc', '/System/Library/Fonts/AppleSDGothicNeo.ttc', '/System/Library/Fonts/Supplemental/AppleGothic.ttf']
def kfont(size):
    for c in [os.environ.get('ZW_FONT')] + CAND:
        if c and os.path.exists(c):
            try: return ImageFont.truetype(c, size)
            except Exception: pass
    return ImageFont.load_default()
