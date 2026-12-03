"""플라톤 편(글자와 기억) 배경음(Lyria 3 Pro). 결과는 /dev/shm/th/bgm/, 백업은 bgm_opus/. python3 gen_bgm.py [이름…]
톤: 귀엽고 장난스러운 게임 느낌. 수리점(멋쩍고 궁금함) → 옛 이집트의 뜰(한낮, 수수께끼). 만든 뒤 check_bgm.py로 노래 목소리가 없는지 본다."""
import sys, os, subprocess
sys.path.insert(0, '/home/claude/sangsik-lab/bgm'); sys.path.insert(0, '/home/claude/sangsik-lab/gtts')
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = '/dev/shm/th/bgm'; os.makedirs(OUT, exist_ok=True); os.makedirs(f'{HERE}/bgm_opus', exist_ok=True)
import l3
NO = ' Instrumental only: no vocals, no choir, no humming, no chanting, no spoken words, no whistling. Background music under narration, steady and loopable.'
P = {
 'shop': 'Light everyday underscore for a cute game, at a small repair shop counter: soft muted electric piano stabs, bouncy plucked synth bass, tiny click and shaker percussion, a little awkward and curious, tidy and bright, 96 BPM, about 60 seconds.',
 'office': 'Light office underscore for a cute game, an ordinary weekday afternoon at a desk: soft marimba and pizzicato strings, small muted keyboard chords, tiny shaker, slightly sheepish and humorous, tidy, 100 BPM, about 60 seconds.',
 'study': 'Curious little research-lab theme for a cute puzzle game: soft mallet synth arpeggios, gentle plucked bass, light clicks like typing, tidy and thoughtful, a bit playful, neutral mood, 104 BPM, about 60 seconds.',
 'warm': 'Warm tender theme for the emotional ending of a cute game: gentle felt piano with a simple lullaby-like melody, soft music box sparkles, a warm string pad that slowly rises, hopeful and intimate, late afternoon sunlight, never sad, 76 BPM, about 110 seconds.',
 'court': 'Original sunny riverside courtyard puzzle theme for a cute adventure game: plucked lute and soft harp arpeggios, light frame drum and finger cymbal groove, a warm wooden flute melody, playful and curious with a small touch of ceremony, bright midday mood, not solemn, 92 BPM, about 100 seconds.',
}
for k in sys.argv[1:] or P:
    l3.gen(P[k] + NO, f'{OUT}/{k}')
    src = next((f'{OUT}/{k}{e}' for e in ('.mp3', '.wav') if os.path.exists(f'{OUT}/{k}{e}')), None)
    if src: subprocess.run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-i', src, '-c:a', 'libopus', '-b:a', '128k', f'{HERE}/bgm_opus/{k}.opus'], check=True); print('saved', src, flush=True)
