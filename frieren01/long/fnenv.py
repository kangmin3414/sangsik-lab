"""작업 폴더와 테이크 찾기 — 어느 컴퓨터에서나 같은 스크립트가 돌게 한다(2026-12-14, 안티그래비티 연습용).
작업 폴더(WORK): 환경변수 FN_WORK → 없으면 클라우드 작업 공간의 /home/claude/work/fn → 그것도 없으면 이 폴더의 work/(gitignore).
  녹음 테이크 · 배경음 wav · mix.wav · stems.npz처럼 크고 다시 만들 수 있는 것만 둔다.
take(경로): takes.json · timeline에 적힌 테이크 경로가 이 컴퓨터에 없을 때
  ① WORK/takes/<같은 이름> ② takes_opus/<같은 이름>.opus를 24kHz 모노 wav로 풀어 WORK/takes에 둔 것 을 돌려준다.
  takes_opus/는 gitignore라 저장소에 없다. 구글 드라이브 편 폴더의 소스/ 묶음을 이 폴더에 풀어 둔다."""
import os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
WORK = os.environ.get('FN_WORK') or ('/home/claude/work/fn' if os.path.isdir('/home/claude/work') else os.path.join(HERE, 'work'))
os.makedirs(WORK, exist_ok=True)
def P(*a): return os.path.join(WORK, *a)
def take(path):
    if os.path.exists(path): return path
    name = os.path.basename(path); q = P('takes', name)
    if os.path.exists(q): return q
    o = os.path.join(HERE, 'takes_opus', name.rsplit('.', 1)[0] + '.opus')
    if os.path.exists(o):
        os.makedirs(P('takes'), exist_ok=True)
        subprocess.run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-i', o, '-ar', '24000', '-ac', '1', q], check=True)
        return q
    raise FileNotFoundError(f'{name}: 테이크가 없다. 드라이브 편 폴더의 소스/ 묶음을 takes_opus/에 풀거나, 그 줄을 다시 녹음한다(voice_fn_xai.py)')
