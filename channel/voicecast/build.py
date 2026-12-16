"""오디션 파일: 내레이터 후보 넷(네 가지 말투 + 인용 목소리 한 줄)과 추천 조합 장면 하나."""
import numpy as np, soundfile as sf, subprocess, os
P = '/home/claude/work/voicecast/p2'; O = '/home/claude/work/voicecast/out'; os.makedirs(O, exist_ok=True)
SR = 24000
def clip(p):
    y, sr = sf.read(p); y = y if y.ndim == 1 else y.mean(1); assert sr == SR
    nz = np.where(np.abs(y) > 0.01)[0]; y = y[max(0, nz[0] - 1200): nz[-1] + 2400]
    return y / (np.sqrt(np.mean(y ** 2)) + 1e-9) * 0.1          # 줄마다 같은 크기(-20 dBFS RMS)
def sil(s): return np.zeros(int(s * SR))
def save(parts, name):
    y = np.concatenate([sil(0.4)] + parts + [sil(0.8)]); w = f'{O}/{name}.wav'
    sf.write(w, y, SR)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '44100',
                    '-c:a', 'libmp3lame', '-b:a', '160k', f'{O}/{name}.mp3'], check=True)
    print(name, round(len(y) / SR, 1), 's')
Q = clip(f'{P}/quote_helios.wav')
for tag, v in [('A', 'altair'), ('B', 'orion'), ('C', 'cosmo'), ('D', 'liora')]:
    n = {k: clip(f'{P}/N_{v}_{k}.wav') for k in ('hook', 'wit', 'philo', 'end')}
    save([n['hook'], sil(0.7), n['wit'], sil(0.7), n['philo'], sil(0.35), Q, sil(0.9), n['end']], f'성우오디션_내레이터{tag}_{v}')
n = {k: clip(f'{P}/N_altair_{k}.wav') for k in ('hook', 'wit', 'philo', 'end')}
save([clip(f'{P}/hud_celeste.wav') * 0.8, sil(0.6), n['hook'], sil(0.6), n['wit'], sil(0.45), clip(f'{P}/zero_castor.wav'),
      sil(0.6), n['philo'], sil(0.35), Q, sil(1.0), n['end']], '성우오디션_추천조합_장면')
