"""레베카 로치(형벌과 시간) 편 이미지 에셋: 배경 · 삽화. usage: python3 gen_ai.py key:v [key:v ...]
구글 gemini-nano-banana-2.1(vx.py, GCP 서비스 계정). 글자 · 로고 · 실존 인물 얼굴 없음. 손은 채널 그림처럼 손가락 없는 둥근 흰 손."""
import base64, io, os, sys, time
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE)
sys.path.insert(0, '/home/claude/sangsik-lab/gtts'); import vx
b64 = lambda p: base64.b64encode(open(p, 'rb').read()).decode()
STYLE = ('Clean 2D cartoon illustration with thick slightly wobbly black outlines and flat cel-shaded colors, the same drawing style as the reference picture, '
         'cinematic lighting, wide 16:9, edge to edge. Absolutely no text, letters, numbers, signs, clocks with numerals, or logos anywhere. No real people.')
MITT = ('Hands are drawn like the reference character: a simple round white mitten-like ball with a thick black outline and NO fingers at all. ')
J = {
 'bg_interrogation': (False, 'An empty interrogation room in a cold grey-blue palette: bare concrete walls, a single metal table in the center with two empty metal chairs facing each other, '
     'one bare light bulb hanging on a long cord casting a hard cone of light onto the table, a large dark one-way mirror on the left wall, a heavy steel door with a tiny window on the right. '
     'No people. The floor occupies the bottom fifth of the frame, the middle of the frame is open so characters can stand there. Oppressive, quiet, cold.'),
 'bg_courtroom': (False, 'An empty courtroom in a cold grey palette seen from the center aisle: a tall dark judge bench at the back under a single cold spotlight, a heavy gavel resting on it, '
     'empty wooden benches on both sides, tall dim windows with grey light, long shadows on the floor. No people, no flags, no emblems, no scales symbol. '
     'The floor occupies the bottom fifth of the frame and the center stays open for characters. Solemn, cold, silent.'),
 'bg_cell': (False, 'A pitch-black solitary confinement cell, almost total darkness: only the faint edges of rough concrete walls and floor are barely visible in deep navy shadow, '
     'a tiny barred window high on the back wall lets in one thin cold sliver of moonlight that falls on the empty floor, a faint thin line of light under a heavy door on the right. '
     'No people, no bed. 90 percent of the frame is black. Quiet, endless, suffocating.'),
 'il_syringe': (False, 'A single futuristic syringe floating in the center of a dark void, glowing from inside with eerie cyan light, the liquid shimmering with tiny swirling sparkles like stars '
     'and faint circular ripples like the inside of a watch (no numerals), a soft cyan glow halo around it, slight tilt, dramatic rim light. No hands, no blood, no people. Dark navy background.'),
 'il_button': (False, 'A big glossy red dome push button mounted on a dark grey metal console, glowing ominously from inside with red light that spills onto the console, '
     'a yellow-and-black hazard stripe ring around its base, centered, a dark smoky background with soft rim light. No hands, no people, no text.'),
 'il_shadow': (True, MITT + 'Low angle. A grey cartoon arm in a grey sleeve, ending in a round white mitten hand with no fingers, holds up a glowing cyan syringe in front of a bare grey concrete wall. '
     'A single lamp below throws a HUGE distorted shadow of that hand and syringe on the wall behind: in the shadow the hand becomes a monstrous claw with long crooked talons and the syringe a long spike, '
     'the shadow towering over the frame. Only the hand, arm and syringe are visible, no face, no body. Cold grey palette with the cyan glow as the only color. Creepy but not gory, no blood.'),
 'il_handstop': (True, MITT + 'Side-view close-up at table height. From the top right corner of the frame a thin black stick arm, like a stick figure\'s arm, reaches down diagonally; only a short piece of an orange t-shirt sleeve is visible at the very edge of the frame and the rest of the body is outside the frame. '
     'At the end of the stick arm a round white mitten hand with NO fingers is frozen in mid-air just above a big glossy glowing red dome push button on a dark grey metal console, with a clear gap between hand and button. '
     'Tiny trembling motion lines around the hand and one small sweat drop. The hand is not touching the button. Dark moody background, the red glow of the button lights the underside of the hand. No face, no head, no body visible.'),
 'bg_court_pov': (False, 'The view of a judge sitting behind a high judge bench, looking down into a dim empty courtroom in a cold grey palette. In the foreground the dark polished wooden desktop of the bench fills the bottom third of the frame, seen from just above; '
     'the center of the desktop is completely empty, and at the far left of the desktop a wooden gavel rests on a small round sound block. Beyond the desk, lower down, an empty floor with one round pool of cold light from a single ceiling spotlight exactly in the center where a defendant would stand, '
     'rows of empty dark wooden benches on both sides, tall dim windows, and a closed heavy double door at the far end of the aisle. No people, no flags, no emblems, no scales symbol. Solemn, cold, silent.'),
 'bg_pyre': (False, 'A medieval European town square at night in a dark cold palette: silhouettes of timber-framed houses and a stone tower around the square, cobblestone ground. In the center a tall bare wooden stake stands on a big neat pile of firewood, not burning. '
     'Two burning torches on poles at the left and right edges give flickering warm orange light and long shadows, thin smoke drifts across a dark blue sky with a pale moon. '
     'No people, no crosses, no religious symbols, no flags, no church. The ground occupies the bottom quarter of the frame. Grim, quiet, tense.'),
 'roache_desk': (False, 'Black and white ink illustration with thick black outlines and grey wash (monochrome, no color at all): a philosopher\'s desk at night seen from the front, '
     'an open notebook with blank pages, a fountain pen, a large hourglass with sand falling, a small stack of old books, a desk lamp casting a soft circle of light, '
     'a dark window behind. No people, no faces, no text on any page or book spine.'),
}
keys = sys.argv[1:]; vx.token()
for n, kk in enumerate(keys):
    k, v = kk.split(':'); useref, prompt = J[k]
    if n: time.sleep(8)
    parts = ([{"inlineData": {"mimeType": "image/png", "data": b64('zero_ref.png')}}] if True else []) + [{"text": (prompt + ' ' + STYLE)}]
    body = {"contents": [{"role": "user", "parts": parts}], "generationConfig": {"responseModalities": ["IMAGE"], "imageConfig": {"aspectRatio": "16:9", "imageSize": "2K"}}}
    for a in range(4):
        st, r = vx.generate('gemini-nano-banana-2.1', body)
        if st == 200: break
        print(kk, st, str(r)[:150], flush=True); time.sleep(40)
    imgs, _ = vx.inline_parts(r) if st == 200 else ([], '')
    if not imgs: print(kk, 'fail', flush=True); continue
    im = Image.open(io.BytesIO(imgs[-1][1])).convert('RGB'); im.save(f'ai/{k}_{v}_full.png'); im.resize((1920, 1080), Image.LANCZOS).save(f'ai/{k}_{v}.png'); print(kk, 'ok', im.size, flush=True)
