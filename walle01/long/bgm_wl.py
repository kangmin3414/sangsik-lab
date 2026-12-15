"""월-E 편 배경음(Lyria 3 Pro, 모두 새로 만든 곡 — 작품의 음악은 쓰지 않는다). python3 bgm_wl.py [이름…]
결과: /home/claude/work/wl/bgm/<이름>.wav(44.1k) + bgm_opus/<이름>.opus(백업). 곡마다 노래 목소리 검사(VAD 음성 구간 0)를 통과해야 쓴다."""
import os, subprocess, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
sys.path.insert(0, '/home/claude/sangsik-lab/gtts'); sys.path.insert(0, '/home/claude/sangsik-lab/bgm'); import l3
HERE = os.path.dirname(os.path.abspath(__file__)); B = '/home/claude/work/wl/bgm'; os.makedirs(B, exist_ok=True); os.makedirs(f'{HERE}/bgm_opus', exist_ok=True)
NOV = 'Instrumental only. No vocals, no choir, no humming, no spoken words, no voice samples.'
TRACKS = {
    'gray': 'Cold, gray dystopian underscore: a slow low synth drone, distant heavy industrial thuds like machines in a factory, a faint metallic ticking, oppressive and colorless but not horror, slow, quiet enough for a narrator. ' + NOV,
    'lounge': 'Overly cheerful department-store elevator lounge music: bright bossa nova groove, soft vibraphone and electric piano, gentle brushed drums, smooth bass, glossy and pleasant to the point of being slightly uncanny, mid-tempo, quiet enough for a narrator. ' + NOV,
    'piano': 'Gentle solo piano: a slow, simple single-note melody with soft sustain, warm and a little sad, lots of space between notes, intimate and hopeful, quiet enough for a narrator. ' + NOV,
    'think': 'Curious, thoughtful underscore for a story about two old novels: light pizzicato strings and a soft celesta over a warm sustained pad, a gentle ticking rhythm like turning pages, slightly ironic and inquisitive, calm, mid-slow tempo, quiet enough for a narrator. ' + NOV,
    'hush': 'Hushed, eerie-beautiful ambient underscore: airy synth pad, slow glassy celesta notes, a faint shimmering high texture like distant stars, a sense of quiet discovery tinged with unease, very slow, sparse, quiet enough for a narrator. ' + NOV,
    'cello': 'Warm contemplative solo cello with soft piano chords: slow, reflective, philosophical, a gentle rising line that feels human and tender, lots of space, quiet enough for a narrator. ' + NOV,
    'cold': 'Cold clinical electronic underscore: sparse soft synth pulses, a steady low hum, clean digital blips far in the background, calm but emotionless like a machine computing, slow, minimal, quiet enough for a narrator. ' + NOV,
    'vhs': 'Nostalgic warm underscore with a tape-worn feel: soft strings and gentle fingerpicked guitar, a light music-box melody, warm and tender like an old home video, slightly lonely but loving, slow, quiet enough for a narrator. ' + NOV,
    'rise': 'Slowly building hopeful orchestral swell: starts with soft low strings and a single piano note, gradually adds horns and timpani rolls, rising to a warm, luminous, triumphant but gentle climax, then holds, cinematic, quiet enough for a narrator at the start. ' + NOV,
    'morning': 'Warm morning underscore: gentle acoustic guitar and soft piano, light and hopeful like sunlight through a window, simple tender melody, calm and comforting, slow, quiet enough for a narrator. ' + NOV,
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
