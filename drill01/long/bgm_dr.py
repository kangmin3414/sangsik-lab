"""드릴 편 배경음(Lyria 3 Pro, 모두 새로 만든 곡 — 작품의 음악은 쓰지 않는다). python3 bgm_dr.py [이름…]
결과: /home/claude/work/dr/bgm/<이름>.wav(44.1k) + bgm_opus/<이름>.opus(백업). 곡마다 노래 목소리 검사(VAD 음성 구간 0)를 통과해야 쓴다."""
import os, subprocess, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
sys.path.insert(0, '/home/claude/sangsik-lab/gtts'); sys.path.insert(0, '/home/claude/sangsik-lab/bgm'); import l3
HERE = os.path.dirname(os.path.abspath(__file__)); B = '/home/claude/work/dr/bgm'; os.makedirs(B, exist_ok=True); os.makedirs(f'{HERE}/bgm_opus', exist_ok=True)
NOV = 'Instrumental only. No vocals, no choir, no humming, no spoken words, no voice samples.'
TRACKS = {
    'cold': 'Cold, minimal dark ambient underscore for a serious documentary. A slow low synthesizer drone, sparse glassy digital pings, a faint steady pulse like a machine calculating. Clinical, tense, emotionless. Very slow. ' + NOV,
    'hot': 'Over-the-top heroic instrumental rock for an action climax. Starts immediately at full energy: driving distorted electric guitar riff, fast pounding drums, bold brass stabs. Triumphant, passionate, unstoppable, around 170 bpm. ' + NOV,
    'cave': 'Quiet underground cave ambience as music: a low earthy drone, slow hollow wooden percussion far away, sparse muted low piano notes, damp and enclosed, patient and a little sad. Very slow. ' + NOV,
    'office': 'Light, dry, slightly comic underscore for an everyday office scene: pizzicato strings, soft marimba and a muted clarinet, medium-slow tempo, tidy and a bit fussy, never loud. ' + NOV,
    'rise': 'An emotional build for a hero standing up again: begins with a lone quiet piano figure, strings join, then drums and electric guitar enter and it grows into a triumphant, soaring orchestral rock climax around 150 bpm and stays there. ' + NOV,
    'hope': 'Warm, hopeful ending music: gentle acoustic guitar and piano with soft strings, open and bright like sunlight coming into a dark place, calm medium tempo, a feeling of a first step. ' + NOV,
    'doc': 'Calm, dry documentary underscore. Soft felt piano and warm low strings, thoughtful and slightly mysterious, slow tempo, lots of space. It should sit quietly under a narrator. ' + NOV,
}
from faster_whisper import WhisperModel
asr = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=2)
def voiced(path):
    w, sr = sf.read(path, dtype='float32'); m = w.mean(1) if w.ndim > 1 else w; m16 = resample_poly(m, 160, 441).astype(np.float32)
    seg, _ = asr.transcribe(m16, vad_filter=True, beam_size=1, condition_on_previous_text=False); return [(round(s.start, 1), s.text.strip()[:40]) for s in seg]
for name in (sys.argv[1:] or list(TRACKS)):
    for k in range(3):
        fn = l3.gen(TRACKS[name], f'{B}/{name}_raw{k}')
        if not fn: continue
        wav = f'{B}/{name}.wav'; subprocess.run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-i', fn, '-ar', '44100', '-ac', '2', wav], check=True)
        v = voiced(wav); d = sf.info(wav).duration; print(name, k, round(d, 1), '초, 음성 구간', len(v), v[:3], flush=True)
        if not v:
            subprocess.run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-i', wav, '-c:a', 'libopus', '-b:a', '96k', f'{HERE}/bgm_opus/{name}.opus'], check=True); break
    else: print('!!', name, '목소리 없는 곡을 못 얻음')
print('bgm done')
