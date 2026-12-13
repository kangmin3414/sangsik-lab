"""파이트 클럽 편 배경음(Lyria 3 Pro, 모두 새로 만든 곡 — 작품의 음악은 쓰지 않는다). python3 bgm_fc.py [이름…]
결과: /home/claude/work/fc/bgm/<이름>.wav(44.1k) + bgm_opus/<이름>.opus(백업). 곡마다 노래 목소리 검사(VAD 음성 구간 0)를 통과해야 쓴다."""
import os, subprocess, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
sys.path.insert(0, '/home/claude/sangsik-lab/gtts'); sys.path.insert(0, '/home/claude/sangsik-lab/bgm'); import l3
HERE = os.path.dirname(os.path.abspath(__file__)); B = '/home/claude/work/fc/bgm'; os.makedirs(B, exist_ok=True); os.makedirs(f'{HERE}/bgm_opus', exist_ok=True)
NOV = 'Instrumental only. No vocals, no choir, no humming, no spoken words, no voice samples.'
TRACKS = {
    'cat': 'Bland, glossy showroom background music for a furniture catalog: soft lounge electric piano chords, light brushed drums, a gentle walking bass, smooth and sterile, pleasant but emotionally empty, mid-tempo, polished like a store commercial. It should sit quietly under a narrator. ' + NOV,
    'gallery': 'Cool, minimal electronic underscore for a luxury showroom: soft synth arpeggios, glassy plucked notes, a clean light beat, sterile and elegant but hollow and slightly ironic, mid-tempo, bright tone. It should sit quietly under a narrator. ' + NOV,
    'jung': 'Mysterious psychological underscore: warm low strings, a slow heartbeat-like bass pulse, sparse glassy celesta notes, uncanny and thoughtful but not horror, slow, quiet enough for a narrator. ' + NOV,
    'grit': 'Raw industrial rock underscore: a heavy distorted drum loop, a gritty repeating bass riff, mechanical clanks, driving and tense, no lead melody, quiet enough for a narrator. ' + NOV,
    'march': 'Cold mechanical underscore: a steady snare drum march pattern, low droning synth bass, metallic ticking, oppressive and robotic, perfectly regular, no melody. ' + NOV,
    'guitar': 'Bittersweet late-night underscore: a clean electric guitar playing a slow, simple single-note melody with reverb and soft tremolo, warm bass notes underneath, sparse and hopeful after sadness, slow. ' + NOV,
    'pulse': 'Dark gritty underscore for a basement at night: a slow heavy electronic drum loop, a low distorted bass pulse, metallic clanks and hiss, tense and raw, industrial, no melody, steady and ominous, quiet enough for a narrator. ' + NOV,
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
