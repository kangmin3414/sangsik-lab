"""철학자 도감 연기 릴의 소리: 빌린 배경음(세한도 샘플 study 곡) + 사람이 바뀔 때 톡 + 머리 위 기호마다 짧은 소리. → /dev/shm/zs/reel.wav"""
import os, sys, json, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import gf_sfx as S, gfx_mix as GM
R = json.load(open('/dev/shm/zs/reel.json')); DUR, T0, BEAT, N = R['dur'], R['t0'], R['beat'], R['n']
bed = '/dev/shm/zs/study.wav'
if not os.path.exists(bed): subprocess.run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-i', os.path.join(HERE, '../sehan01/long/bgm_opus/study.opus'), '-ar', '44100', '-ac', '2', bed], check=True)
M = GM.Mix(DUR); M.bed(bed, 0, DUR, g=0.32, fin=0.8, fout=1.5)
EMO = [k for row in R['emo'] for k in row]   # 사람 × 박자 순서의 머리 위 기호(sages_reel.py가 sages_act.js에서 읽어 둔다)
SND = {'q': lambda: S.question(), 'spark': lambda: S.sparkle(5, 0.45), 'zzz': lambda: S.blip(420), 'dots': lambda: S.tick(), 'shock': lambda: S.boing(300, 760, 0.2), 'idea': lambda: S.ding(),
       'vein': lambda: S.bang(), 'note': lambda: S.blip(880), 'gloom': lambda: S.low(147, 1.0), 'heart': lambda: S.heart(), 'sweat': lambda: S.pop(520)}
M.sfx(S.pop(), 0.15, 0.3)
for i in range(N):
    t0 = T0 + i * BEAT * 3; M.sfx(S.pop(620), t0 + 0.02, 0.32)
    for b in range(3):
        k = EMO[i * 3 + b]
        if k: M.sfx(SND[k](), t0 + b * BEAT + 0.14, 0.26)
        elif b: M.sfx(S.pop(700 + b * 80), t0 + b * BEAT + 0.02, 0.16)
pk = M.render('/dev/shm/zs/reel.wav', sfx_gain=0.7, duck=1.0, margin=0.0, max_cut=0.0); print('mix', DUR, pk)
