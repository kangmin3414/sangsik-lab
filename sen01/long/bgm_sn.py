"""센 편 배경음(Lyria 3 Pro, 모두 새로 만든 곡 — 작품의 음악은 쓰지 않는다). python3 bgm_sn.py [이름…]
결과: /home/claude/work/sn/bgm/<이름>.wav(44.1k) + bgm_opus/<이름>.opus(백업). 곡마다 노래 목소리 검사(VAD 음성 구간 0)를 통과해야 쓴다."""
import os, subprocess, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
sys.path.insert(0, '/home/claude/sangsik-lab/gtts'); sys.path.insert(0, '/home/claude/sangsik-lab/bgm'); import l3
HERE = os.path.dirname(os.path.abspath(__file__)); B = '/home/claude/work/sn/bgm'; os.makedirs(B, exist_ok=True); os.makedirs(f'{HERE}/bgm_opus', exist_ok=True)
NOV = 'Instrumental only. No vocals, no choir, no humming, no spoken words, no voice samples.'
TRACKS = {
    'dream': 'A gentle, dreamy lullaby for a childhood fairy-tale memory: a delicate music box melody with soft felt piano underneath, slow and warm, nostalgic and slightly mysterious, lots of space. It should sit quietly under a narrator. ' + NOV,
    'drone': 'Cold, dark documentary underscore: a sustained low cello drone with slow bowed swells, a few sparse deep piano notes far apart, unsettling stillness, clinical and serious, very slow, no melody on top. ' + NOV,
    'work': 'Steady, mechanical documentary underscore for a busy workplace: a clockwork ostinato of wooden percussion and marimba with pizzicato double bass, minor key, slightly oppressive, medium-slow tempo, repetitive like a machine, no lead melody. ' + NOV,
    'cold': 'Cold, lonely underscore for an empty office at night: sparse felt piano notes over a thin sustained string pad, melancholic, very slow, lots of silence between notes, restrained. ' + NOV,
    'gold': 'Uneasy and seductive underscore: glittering celesta and harp figures over dark low strings, a slow hollow waltz that feels greedy and empty, mysterious, a little eerie, quiet enough for a narrator. ' + NOV,
    'piano': 'Plain, warm solo piano: single notes and simple chords with long sustain, quiet hope after sadness, understated and clean, slow, intimate room sound, nothing else playing. ' + NOV,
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
