"""배경음에 노래 목소리가 섞였는지 본다: faster-whisper를 VAD를 켜고 돌려 음성 구간이 0개여야 한다(VAD 없이 돌리면 아무 곡에서나 엉터리 글자가 나온다).
python3 check_bgm.py [파일…]   (기본: /dev/shm/th/bgm/*.mp3)"""
import sys, glob, numpy as np, soundfile as sf, subprocess, io
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
asr = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=2)
for f in sys.argv[1:] or sorted(glob.glob('/dev/shm/th/bgm/*.mp3')):
    raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    w = np.frombuffer(raw, dtype=np.float32)
    seg, info = asr.transcribe(w, vad_filter=True, beam_size=5, condition_on_previous_text=False)
    segs = [(round(s.start, 1), round(s.end, 1), s.text.strip()) for s in seg]
    print(f, 'dur', round(len(w) / 16000, 1), 'voice segments', len(segs), segs[:6], flush=True)
