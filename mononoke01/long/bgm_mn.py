"""모노노케 히메 편 배경음(Lyria 3 Pro, 모두 새로 만든 곡 — 작품의 음악은 쓰지 않는다). python3 bgm_wl.py [이름…]
결과: /home/claude/work/mn/bgm/<이름>.wav(44.1k) + bgm_opus/<이름>.opus(백업). 곡마다 노래 목소리 검사(VAD 음성 구간 0)를 통과해야 쓴다."""
import os, subprocess, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
sys.path.insert(0, '/home/claude/sangsik-lab/gtts'); sys.path.insert(0, '/home/claude/sangsik-lab/bgm'); import l3
HERE = os.path.dirname(os.path.abspath(__file__)); B = '/home/claude/work/mn/bgm'; os.makedirs(B, exist_ok=True); os.makedirs(f'{HERE}/bgm_opus', exist_ok=True)
NOV = 'Instrumental only. No vocals, no choir, no humming, no spoken words, no voice samples.'
TRACKS = {      # 연출 시트의 소리 계획(도입 첼로 단선율 · 헤겔 피아노 · 숲과 마을)을 우리 곡으로. 작품 음악을 닮지 않게.
    'mist': 'Misty dawn underscore: a single low solo cello line, slow and lonely, entering softly over a very faint airy pad, sparse, contemplative, wide open space between phrases, no percussion, not resembling any existing film score, quiet enough for a narrator. ' + NOV,
    'thought': 'Contemplative philosophical underscore: soft felt piano chords with a slow, simple melody, warm low strings sustaining underneath, reflective and humane, gentle and steady, no percussion, not resembling any existing film score, quiet enough for a narrator. ' + NOV,
    'clash': 'Quiet tragic tension underscore: low sustained strings with a slow, aching two-note motif, a soft distant taiko-like heartbeat pulse, sorrowful rather than aggressive, restrained, slow, not resembling any existing film score, quiet enough for a narrator. ' + NOV,
    'ink': 'Uneasy dark-ink underscore: low string tremolo slowly drifting into gentle dissonance, a muffled deep heartbeat-like low drum every two seconds, sparse breathy low flute tones, tense but restrained, not horror, slow, not resembling any existing film score, quiet enough for a narrator. ' + NOV,
    'reveal': 'Emotional cinematic swell: begins with a single clear held violin note, then warm full strings rise into an aching, luminous, hopeful melody, gentle horns underneath, heartfelt but not bombastic, slow, not resembling any existing film score, quiet enough for a narrator. ' + NOV,
    'night': 'Tense night underscore: low pulsing frame drum, taut low strings with short urgent ostinato, a high sustained string note of suspense, restrained, mid tempo, not resembling any existing film score, quiet enough for a narrator. ' + NOV,
    'dawn': 'Dawn solo piano: soft, sparse, tender melody with long sustain and gentle reverb, quiet and bittersweet like morning light after a storm, slow, not resembling any existing film score, quiet enough for a narrator. ' + NOV,
    'outro': 'Warm reflective outro: gentle fingerpicked acoustic guitar with soft piano, a simple hopeful melody, intimate and calm, slow, not resembling any existing film score, quiet enough for a narrator. ' + NOV,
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
