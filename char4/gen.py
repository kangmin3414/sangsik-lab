#!/usr/bin/env python3
"""제로 다시 디자인(2026-12-06) — 새 제로 후보 넷을 SVG로 그린다.

운영자 답: 완전히 새로 / 조용한 감정 연기 + 어른 직장인답게 / 사람 모습 / 지금 엔진으로 바로.
그래서 뼈대는 shorts/engine.js의 char()와 같게 둔다(어깨 148·252,286 / 엉덩이 180·220,412 / 목 200,280,
머리 로컬 중심 200,170). 바뀌는 것: 머리 크기(headSq), 살색 머리 + 귀 + 머리카락, 옷 색이 있는 굵은 팔다리(막대 위에
색 선 하나 더), 다리 18 길게.

쓰는 법:  python3 char4/gen.py preview   → char4/out/preview.svg (+ png)
          python3 char4/gen.py canvas <root>  → <root>/project/*.dc.html
"""
import os, sys, subprocess

INK = '#141414'
EY = '#1E1E26'
MO = '#5A1E2A'
BLUSH = '#F2939F'
FONT = "'Noto Sans KR', 'Noto Sans CJK KR', sans-serif"


def S(**k):
    return 'style="' + '; '.join(f'{a.replace("_", "-")}: {v}' for a, v in k.items()) + '"'


def P(d, **k):
    return f'<path d="{d}" {S(**k)}></path>'


def L(d, w=5, col=INK, **k):  # 선
    kk = dict(fill='none', stroke=col, stroke_width=w, stroke_linecap='round', stroke_linejoin='round'); kk.update(k)
    return P(d, **kk)


def F(d, fill, w=6, **k):  # 채운 모양 + 먹선
    kk = dict(fill=fill, stroke=INK, stroke_width=w, stroke_linejoin='round'); kk.update(k)
    return P(d, **kk)


def C(cx, cy, r, **k):
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" {S(**k)}></circle>'


def E(cx, cy, rx, ry, **k):
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" {S(**k)}></ellipse>'


def R(x, y, w, h, rx=0, **k):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" {S(**k)}></rect>'


def G(inner, tf=None, **k):
    a = f' transform="{tf}"' if tf else ''
    s = ' ' + S(**k) if k else ''
    return f'<g{a}{s}>{inner}</g>'


def T(x, y, txt, size=22, weight=700, fill=INK, anchor='middle'):
    return f'<text x="{x}" y="{y}" {S(font_family=FONT, font_size=f"{size}px", font_weight=weight, fill=fill, text_anchor=anchor)}>{txt}</text>'


def pts(q):
    return ' '.join(f'{x:g},{y:g}' for x, y in q)


def tube(q, col, win, wout):
    base = dict(fill='none', stroke_linecap='round', stroke_linejoin='round')
    return (f'<polyline points="{pts(q)}" {S(stroke=INK, stroke_width=wout, **base)}></polyline>'
            f'<polyline points="{pts(q)}" {S(stroke=col, stroke_width=win, **base)}></polyline>')


# ---------------------------------------------------------------- 자세
LEGS = dict(legL=[(180, 412), (177, 478), (174, 540)], legR=[(220, 412), (223, 478), (226, 540)], fL=(161, 552), fR=(239, 552))
POSE = {
    'stand': dict(aL=[(148, 286), (124, 346), (118, 400)], aR=[(252, 286), (276, 346), (282, 400)], tilt=0, hdy=0, bdy=0),
    'slump': dict(aL=[(150, 294), (136, 352), (134, 406)], aR=[(250, 294), (264, 352), (266, 406)], tilt=7, hdy=10, bdy=6),
    'hold':  dict(aL=[(148, 286), (126, 348), (176, 356)], aR=[(252, 286), (274, 348), (224, 356)], tilt=0, hdy=5, bdy=0),
    'card':  dict(aL=[(148, 286), (124, 346), (156, 362)], aR=[(252, 286), (276, 346), (282, 400)], tilt=0, hdy=0, bdy=0),
    'pocket': dict(aL=[(146, 288), (126, 346), (146, 392)], aR=[(254, 288), (274, 346), (254, 392)], tilt=0, hdy=0, bdy=0),
    'mug':   dict(aL=[(148, 288), (126, 352), (176, 364)], aR=[(252, 288), (274, 352), (224, 364)], tilt=0, hdy=0, bdy=0),
    'strap': dict(aL=[(148, 286), (124, 338), (186, 304)], aR=[(252, 286), (276, 346), (282, 400)], tilt=0, hdy=0, bdy=0),
    'push':  dict(aL=[(148, 286), (124, 346), (118, 400)], aR=[(252, 286), (296, 316), (268, 224)], tilt=0, hdy=0, bdy=0),
}


# ---------------------------------------------------------------- 얼굴
def hl(cx, cy, k=1.0):
    return C(cx + 4 * k, cy - 6 * k, 4.2 * k, fill='#fff') + C(cx - 3 * k, cy + 5 * k, 2 * k, fill='#fff')


def blush(op, r=1.0):
    return E(140, 222, 17 * r, 9 * r, fill=BLUSH, opacity=op) + E(260, 222, 17 * r, 9 * r, fill=BLUSH, opacity=op)


BLINES = L('M130 226 l7 -11 M141 228 l7 -11 M152 230 l7 -11 M248 230 l7 -11 M259 228 l7 -11 M270 226 l7 -11', 3.5, '#E8788A')
NOSE = L('M199 208 q5 7 -3 9', 4, INK, opacity=0.55)


def face_lid(x):  # 1번: 눈꺼풀로 연기
    if x == 'neutral':
        return (blush(0.22) + E(165, 193, 12, 15.5, fill=EY) + E(235, 193, 12, 15.5, fill=EY) + hl(165, 193, 1.15) + hl(235, 193, 1.15)
                + L('M148 180 Q165 169 182 181 M218 181 Q235 169 252 180', 5.5) + L('M148 155 Q165 148 182 153 M218 153 Q235 148 252 155', 6.5)
                + NOSE + L('M187 233 Q200 241 213 233', 5))
    if x in ('hold', 'read'):
        m = L('M188 236 Q200 233 212 236', 5) if x == 'hold' else L('M189 233 Q200 240 211 233', 5)
        return (blush(0.2) + E(165, 200, 10, 7.5, fill=EY) + E(235, 200, 10, 7.5, fill=EY)
                + L('M150 192 Q165 188 180 193 M220 193 Q235 188 250 192', 6.5) + L('M146 159 Q164 149 183 151 M217 151 Q236 149 254 159', 6) + NOSE + m)
    if x == 'moved':
        return (blush(0.5) + E(165, 194, 11, 14, fill=EY) + E(235, 194, 11, 14, fill=EY) + hl(165, 194, 1.25) + hl(235, 194, 1.25)
                + L('M150 182 Q165 172 180 183 M220 183 Q235 172 250 182', 5) + L('M154 207 Q165 212 176 207 M224 207 Q235 212 246 207', 3, INK, opacity=0.6)
                + L('M147 154 Q165 144 183 152 M217 152 Q235 144 253 154', 6) + NOSE + L('M188 232 Q200 242 212 232', 5)
                + C(250, 206, 3.6, fill='#BFE6FF', stroke=INK, stroke_width=1.6))
    # shy
    return (blush(0.45) + BLINES + E(171, 194, 10.5, 13, fill=EY) + E(241, 194, 10.5, 13, fill=EY) + hl(172, 194) + hl(242, 194)
            + L('M150 182 Q165 172 180 183 M220 183 Q235 172 250 182', 5) + L('M148 158 Q165 152 182 157 M218 150 Q236 142 254 152', 6)
            + NOSE + L('M186 235 q7 -6 14 0 q7 6 14 0', 5))


def face_dot(x):  # 2번: 얼굴은 최소로
    b = L('M152 167 L178 164 M222 164 L248 167', 6)
    if x == 'neutral':
        return C(166, 194, 7.5, fill=EY) + C(234, 194, 7.5, fill=EY) + b + L('M192 232 Q200 236 208 232', 5)
    if x in ('hold', 'read'):
        m = L('M193 234 L207 234', 5) if x == 'hold' else L('M192 232 Q200 237 208 232', 5)
        return L('M157 196 Q166 203 175 196 M225 196 Q234 203 243 196', 5.5) + L('M151 170 Q165 163 179 165 M221 165 Q235 163 249 170', 6) + m
    if x == 'moved':
        return blush(0.5) + L('M157 199 Q166 189 175 199 M225 199 Q234 189 243 199', 5.5) + L('M152 166 Q165 160 178 164 M222 164 Q235 160 248 166', 6)
    return (blush(0.35) + C(173, 194, 7.5, fill=EY) + C(241, 194, 7.5, fill=EY) + L('M152 167 L178 165 M222 160 L248 158', 6)
            + L('M196 233 L210 231', 5))


def face_soft(x):  # 3번: 볼과 큰 눈
    if x == 'neutral':
        return (blush(0.45) + E(165, 194, 12, 16, fill=EY) + E(235, 194, 12, 16, fill=EY) + hl(165, 194, 1.2) + hl(235, 194, 1.2)
                + L('M150 161 Q165 154 180 159 M220 159 Q235 154 250 161', 7) + L('M189 232 Q200 242 211 232', 5))
    if x == 'hold':
        return (blush(0.35) + L('M152 196 Q165 206 178 196 M222 196 Q235 206 248 196', 6) + L('M148 163 Q164 153 182 155 M218 155 Q236 153 252 163', 7)
                + L('M191 236 q4.5 -3 9 0 q4.5 3 9 0', 5))
    if x == 'read':
        return (blush(0.45) + E(165, 200, 12, 9, fill=EY) + E(235, 200, 12, 9, fill=EY) + L('M151 192 Q165 187 179 192 M221 192 Q235 187 249 192', 6)
                + L('M150 162 Q165 155 180 160 M220 160 Q235 155 250 162', 7) + L('M189 233 Q200 241 211 233', 5))
    if x == 'moved':
        star = 'M0 -9 Q1.6 -1.6 9 0 Q1.6 1.6 0 9 Q-1.6 1.6 -9 0 Q-1.6 -1.6 0 -9 Z'
        return (blush(0.7) + E(165, 193, 13, 17, fill=EY) + E(235, 193, 13, 17, fill=EY) + hl(165, 193, 1.5) + hl(235, 193, 1.5)
                + G(P(star, fill='#fff'), 'translate(160 201) scale(0.5)') + G(P(star, fill='#fff'), 'translate(230 201) scale(0.5)')
                + L('M148 158 Q165 147 182 156 M218 156 Q235 147 252 158', 7) + P('M190 231 Q200 246 210 231 Z', fill=MO, stroke=INK, stroke_width=4, stroke_linejoin='round'))
    return (blush(0.65) + BLINES + L('M152 199 Q165 185 178 199 M222 199 Q235 185 248 199', 6) + L('M150 160 Q165 153 180 158 M220 158 Q235 153 250 160', 7)
            + L('M190 232 Q200 240 210 232', 5))


def glasses(dy=0, lens='rgba(255,255,255,0.3)', glint=False):
    g = (L('M138 188 L98 182 M262 188 L302 182', 5) + R(138, 171, 56, 44, 13, fill=lens, stroke=INK, stroke_width=5)
         + R(206, 171, 56, 44, 13, fill=lens, stroke=INK, stroke_width=5) + L('M194 190 Q200 184 206 190', 5))
    if glint:
        g += L('M150 204 L166 180 M160 206 L172 188 M218 204 L234 180 M228 206 L240 188', 4, '#FFFFFF')
    return G(g, f'translate(0 {dy})') if dy else g


def face_glasses(x):  # 4번: 안경으로 연기
    if x == 'neutral':
        return (blush(0.18) + C(166, 193, 6.5, fill=EY) + C(234, 193, 6.5, fill=EY) + L('M146 161 L184 159 M216 159 L254 161', 6) + NOSE
                + L('M189 234 Q200 240 211 234', 5) + glasses())
    if x == 'hold':  # 렌즈 반사로 눈을 가린다
        return L('M146 162 L184 162 M216 162 L254 162', 6) + NOSE + L('M190 236 L210 236', 5) + glasses(lens='#DCE9F6', glint=True)
    if x == 'read':
        return (blush(0.2) + C(166, 199, 6.5, fill=EY) + C(234, 199, 6.5, fill=EY) + L('M157 192 L175 192 M225 192 L243 192', 5)
                + L('M146 161 L184 159 M216 159 L254 161', 6) + NOSE + L('M189 234 Q200 241 211 234', 5) + glasses())
    if x == 'moved':  # 안경을 이마로 올리고 눈을 감는다
        return (blush(0.45) + L('M157 196 Q166 204 175 196 M225 196 Q234 204 243 196', 5.5) + L('M148 172 Q166 165 184 170 M216 170 Q234 165 252 172', 6)
                + NOSE + L('M189 233 Q200 241 211 233', 5) + glasses(dy=-66))
    return (blush(0.4) + BLINES + C(171, 193, 6.5, fill=EY) + C(239, 193, 6.5, fill=EY) + L('M146 161 L184 159 M216 153 L254 149', 6) + NOSE
            + L('M186 236 q7 -6 14 0 q7 6 14 0', 5) + glasses())


def face_smile(x):  # 5번: 늘 웃는 눈. 웃음이 멈추고 눈이 떠지는 순간이 연기다
    teeth = P('M182 227 Q200 233 218 227 Q215 236 200 238 Q185 236 182 227 Z', fill='#FFFFFF')
    if x == 'neutral':
        return (blush(0.3) + L('M150 197 Q165 183 180 197 M220 197 Q235 183 250 197', 6) + L('M146 167 Q165 157 184 165 M216 165 Q235 157 254 167', 6)
                + NOSE + P('M178 226 Q200 256 222 226 Z', fill=MO, stroke=INK, stroke_width=4.5, stroke_linejoin='round') + teeth)
    if x in ('hold', 'read'):
        m = L('M189 236 Q200 233 211 236', 5) if x == 'hold' else L('M188 233 Q200 241 212 233', 5)
        return (blush(0.2) + E(165, 199, 9, 7, fill=EY) + E(235, 199, 9, 7, fill=EY) + L('M151 192 Q165 187 179 192 M221 192 Q235 187 249 192', 6)
                + L('M146 166 Q164 156 184 159 M216 159 Q236 156 254 166', 6) + NOSE + m)
    if x == 'moved':
        return (blush(0.55) + L('M150 199 Q165 187 180 199 M220 199 Q235 187 250 199', 6) + L('M146 164 Q165 153 184 162 M216 162 Q235 153 254 164', 6)
                + NOSE + L('M186 231 Q200 244 214 231', 5) + C(253, 205, 3.6, fill='#BFE6FF', stroke=INK, stroke_width=1.6))
    return (blush(0.5) + BLINES + L('M150 197 Q165 183 180 197 M220 197 Q235 183 250 197', 6) + L('M146 167 Q165 157 184 165 M216 160 Q236 151 254 161', 6)
            + NOSE + L('M186 235 q7 -6 14 0 q7 6 14 0', 5))


# ---------------------------------------------------------------- 머리카락 (머리 로컬 좌표)
SHINE = L('M130 86 Q166 64 206 64', 6, '#FFFFFF', opacity=0.22)
HAIR = {
    'part': lambda c: F('M88 178 Q78 54 200 46 Q322 54 312 178 Q308 152 294 138 Q252 98 198 124 L180 106 Q128 112 106 150 Q96 162 88 178 Z', c) + SHINE,
    'swept': lambda c: F('M214 48 Q230 22 254 30 Q238 38 238 56 Z', c) + F('M84 190 Q70 50 200 42 Q330 50 316 190 Q314 160 300 146 Q270 118 236 128 Q200 96 150 132 Q112 138 100 168 Q92 178 84 190 Z', c) + SHINE,
    'fluffy': lambda c: F('M88 156 Q66 98 110 84 Q116 44 160 50 Q186 20 224 42 Q264 28 282 68 Q326 78 314 156 Q298 130 276 136 Q262 110 238 128 Q220 106 200 126 Q180 106 162 128 Q140 110 124 136 Q104 130 88 156 Z', c) + SHINE,
    'neat': lambda c: F('M196 54 Q206 26 228 30 Q214 40 216 56 Z', c) + F('M92 172 Q84 58 200 52 Q316 58 308 172 Q300 128 270 110 Q230 94 196 100 Q160 102 132 116 Q104 132 92 172 Z', c) + SHINE,
}
BEANIE, CUFF = '#2B2D33', '#3F424B'


def beanie(hair, back=False):
    """5번의 모자. 앞: 구레나룻 + 둥근 윗부분 + 접은 단. 뒤: 목덜미 머리 + 모자."""
    if back:
        return (F('M94 150 Q92 226 140 240 Q200 250 260 240 Q308 226 306 150 Z', hair) + F('M90 132 Q82 38 200 32 Q318 38 310 132 Q200 160 90 132 Z', BEANIE)
                + F('M86 124 Q200 152 314 124 L312 160 Q200 188 88 160 Z', CUFF)
                + L('M112 132 l2 30 M140 140 l1 30 M170 145 l0 30 M200 147 l0 30 M230 145 l0 30 M260 140 l-1 30 M288 132 l-2 30', 3, INK, opacity=0.4))
    return (F('M92 150 Q90 176 99 190 L108 150 Z', hair, 4) + F('M308 150 Q310 176 301 190 L292 150 Z', hair, 4)
            + F('M90 128 Q82 38 200 32 Q318 38 310 128 Q200 94 90 128 Z', BEANIE)
            + F('M86 120 Q200 86 314 120 L312 154 Q200 120 88 154 Z', CUFF)
            + L('M112 116 l-2 30 M140 107 l-1 30 M170 102 l0 30 M200 100 l0 30 M230 102 l0 30 M260 107 l1 30 M288 116 l2 30', 3, INK, opacity=0.4)
            + L('M138 68 Q168 50 206 50', 6, '#FFFFFF', opacity=0.16))


HAIR_BEHIND = {'swept': lambda c: F('M92 176 Q82 252 122 270 L278 270 Q318 252 308 176 Z', c)}
HAIR_BACKVIEW = {
    'part': 'M88 196 Q80 56 200 48 Q320 56 312 196 Q302 236 262 250 Q200 262 138 250 Q98 236 88 196 Z',
    'swept': 'M84 200 Q72 50 200 42 Q328 50 316 200 Q312 250 270 266 Q200 280 130 266 Q88 250 84 200 Z',
    'fluffy': 'M88 196 Q64 98 110 84 Q116 44 160 50 Q186 20 224 42 Q264 28 282 68 Q336 98 312 196 Q304 238 262 252 Q200 264 138 252 Q96 238 88 196 Z',
    'neat': 'M90 196 Q80 56 200 50 Q320 56 310 196 Q300 234 260 246 Q200 256 140 246 Q100 234 90 196 Z',
}


def head(sp, expr, view, tilt, hdy):
    hs = sp['hs']
    tf = f'translate(0 {hdy - 9}) rotate({tilt} 200 280) translate(200 280) scale({hs}) translate(-200 -280)'
    sk = sp['skin']
    h = ''
    if view == 'front' and sp['hair'] in HAIR_BEHIND:
        h += HAIR_BEHIND[sp['hair']](sp['hairc'])
    h += C(90, 190, 17, fill=sk, stroke=INK, stroke_width=6) + C(310, 190, 17, fill=sk, stroke=INK, stroke_width=6)
    h += E(200, 170, 110, 110, fill=sk, stroke=INK, stroke_width=8)
    if view == 'front':
        h += sp['face'](expr)
        if sp['hair'] == 'beanie':  # 멋쩍을 때는 모자를 눌러쓴다
            h += G(beanie(sp['hairc']), f'translate(0 {22 if expr == "shy" else 0})')
        else:
            h += HAIR[sp['hair']](sp['hairc'])
        if sp['face'] is face_glasses and expr == 'moved':
            h += glasses(dy=-66)  # 올린 안경은 앞머리 위에
        if sp.get('cowlick'):
            h += sp['cowlick']
    elif sp['hair'] == 'beanie':
        h += beanie(sp['hairc'], back=True)
    else:
        h += F(HAIR_BACKVIEW[sp['hair']], sp['hairc'])
        if sp['hair'] in ('swept', 'neat'):
            h += F('M214 48 Q230 22 254 30 Q238 38 238 56 Z' if sp['hair'] == 'swept' else 'M196 54 Q206 26 228 30 Q214 40 216 56 Z', sp['hairc'])
        if sp['face'] is face_glasses:
            h += L('M98 184 L88 188 M302 184 L312 188', 5)
    return G(h, tf)


# ---------------------------------------------------------------- 몸
TORSO = 'M136 264 Q200 250 264 264 L262 412 Q200 422 138 412 Z'
NECK = lambda sk: R(186, 246, 28, 30, 6, fill=sk, stroke=INK, stroke_width=6)


def hips(col):
    return F('M138 398 L262 398 L266 432 Q200 442 134 432 Z', col, 7)


def shoes(col, big=False, sole=None):
    rx, ry = (30, 15) if big else (27, 13)
    s = ''
    for (x, y) in (LEGS['fL'], LEGS['fR']):
        s += E(x, y, rx, ry, fill=col, stroke=INK, stroke_width=6)
        if sole:
            s += L(f'M{x - rx + 6} {y + 6} Q{x} {y + ry + 1} {x + rx - 6} {y + 6}', 4, sole)
    return s


def body_shirt(sp, p, view, prop):  # 1번
    c, cd = '{{c}}', '{{cd}}'
    h = tube(LEGS['legL'], sp['pants'], 18, 26) + tube(LEGS['legR'], sp['pants'], 18, 26) + shoes('#5B4334')
    b = hips(sp['pants']) + NECK(sp['skin']) + F(TORSO, c, 8) + L('M139 404 Q200 413 261 404', 5)
    if view == 'front':
        b += F('M170 256 L200 294 L184 304 L160 270 Z', '#F2F7FC', 5) + F('M230 256 L200 294 L216 304 L240 270 Z', '#F2F7FC', 5)
        b += L('M200 296 L200 402', 3, INK, opacity=0.45) + C(200, 322, 3.2, fill=INK) + C(200, 352, 3.2, fill=INK) + C(200, 382, 3.2, fill=INK)
        b += L('M224 318 h26 v24 h-26 Z', 3, INK, opacity=0.5)
        # 사원증 줄
        cx, cy = (172, 342) if prop == 'card' else (170, 344)
        b += L(f'M178 258 Q166 300 {cx - 6} {cy - 22} M222 258 Q212 300 {cx + 6} {cy - 22}', 5, sp['accent'])
    else:
        b += L('M166 258 Q200 270 234 258', 6) + L('M148 300 Q200 290 252 300', 3, INK, opacity=0.45) + L('M176 258 Q200 272 224 258', 5, sp['accent'])
    arms = ''
    for a in (p['aL'], p['aR']):
        arms += tube(a, sp['skin'], 14, 22) + tube(a[:2], c, 16, 24) + C(a[1][0], a[1][1], 10.5, fill='#F2F7FC', stroke=INK, stroke_width=4)
    hands = ''.join(C(a[2][0], a[2][1] + 6, 15, fill=sp['skin'], stroke=INK, stroke_width=6) for a in (p['aL'], p['aR']))
    card = ''
    if view == 'front':
        cx, cy = (172, 342) if prop == 'card' else (170, 344)
        card = (R(cx - 17, cy - 22, 34, 46, 5, fill='#FFFFFF', stroke=INK, stroke_width=4) + R(cx - 10, cy - 15, 13, 15, 2, fill='#BFD7F0')
                + L(f'M{cx - 10} {cy + 8} h20 M{cx - 10} {cy + 15} h14', 2.5, '#9AA3B2'))
    if prop == 'card':  # 손이 카드를 쥔다(카드가 먼저, 손이 위)
        return h, b + arms + card + hands
    return h, b + card + arms + hands


def body_coat(sp, p, view, prop, scarf_up=False):  # 2번
    c, cd = '{{c}}', '{{cd}}'
    h = tube(LEGS['legL'], sp['pants'], 18, 26) + tube(LEGS['legR'], sp['pants'], 18, 26) + shoes('#4A362B', big=True)
    coat = 'M134 262 Q200 246 266 262 L282 456 Q200 474 118 456 Z'
    b = NECK(sp['skin']) + F(coat, c, 8)
    if view == 'front':
        b += F('M174 256 L200 322 L188 334 L158 278 Z', cd, 5) + F('M226 256 L200 322 L212 334 L242 278 Z', cd, 5)
        b += L('M200 326 L200 466', 4, INK, opacity=0.5) + C(213, 362, 5, fill=cd, stroke=INK, stroke_width=3) + C(213, 404, 5, fill=cd, stroke=INK, stroke_width=3)
        b += L('M252 264 L140 428', 13) + L('M252 264 L140 428', 7, sp['strap'])
        b += R(104, 414, 50, 42, 10, fill=sp['strap'], stroke=INK, stroke_width=6) + L('M112 428 h34', 3, INK, opacity=0.45)
    else:
        b += L('M200 270 L200 466', 4, INK, opacity=0.45) + L('M148 264 L260 428', 13) + L('M148 264 L260 428', 7, sp['strap'])
        b += R(246, 414, 50, 42, 10, fill=sp['strap'], stroke=INK, stroke_width=6) + L('M176 372 h48', 5, INK, opacity=0.35)
    arms = ''
    for a in (p['aL'], p['aR']):
        arms += tube(a, c, 18, 26)
    if prop == 'pocket':
        post = (F('M130 384 L166 376 L170 404 L134 412 Z', cd, 5) + F('M270 384 L234 376 L230 404 L266 412 Z', cd, 5)) if view == 'front' else ''
    else:
        post = ''.join(C(a[2][0], a[2][1] + 6, 15, fill=sp['skin'], stroke=INK, stroke_width=6) for a in (p['aL'], p['aR']))
    return h, b + arms + post


def scarf(sp, view, up=False):
    s = sp['accent']
    if view != 'front':
        return (F('M150 262 Q200 292 250 262 Q258 284 248 298 Q200 318 152 298 Q142 284 150 262 Z', s) + F('M214 292 L236 350 Q224 360 208 354 L196 298 Z', s)
                + L('M210 352 l-3 12 M220 354 l-1 12 M230 352 l2 12', 4))
    band = ('M140 250 Q200 224 260 250 Q270 288 250 302 Q200 324 150 302 Q130 288 140 250 Z' if up
            else 'M150 262 Q200 290 250 262 Q258 284 248 298 Q200 318 152 298 Q142 284 150 262 Z')
    return (F('M166 296 L158 372 Q172 382 188 374 L192 300 Z', s) + L('M162 372 l-2 13 M172 376 l0 13 M183 374 l2 13', 4) + F(band, s)
            + L('M156 288 Q200 306 244 288', 3, INK, opacity=0.35))


def body_knit(sp, p, view, prop):  # 3번
    c, cd = '{{c}}', '{{cd}}'
    h = tube(LEGS['legL'], sp['pants'], 18, 26) + tube(LEGS['legR'], sp['pants'], 18, 26) + shoes('#FFFFFF', sole=sp['accent'])
    b = hips(sp['pants']) + NECK(sp['skin']) + F('M132 262 Q200 246 268 262 L272 408 Q200 424 128 408 Z', c, 8)
    b += F('M129 392 Q200 408 271 392 L272 410 Q200 426 128 410 Z', cd, 6)
    b += L('M150 398 v12 M170 402 v12 M190 404 v12 M210 404 v12 M230 402 v12 M250 398 v12', 3, INK, opacity=0.35)
    if view == 'front':
        b += L('M166 258 Q200 286 234 258', 17) + L('M166 258 Q200 286 234 258', 10, cd)
        b += L('M156 312 l8 8 l8 -8 M192 318 l8 8 l8 -8 M228 312 l8 8 l8 -8 M174 350 l8 8 l8 -8 M210 350 l8 8 l8 -8', 3.5, '#FFFFFF', opacity=0.28)
    else:
        b += L('M166 258 Q200 272 234 258', 15) + L('M166 258 Q200 272 234 258', 8, cd)
    arms = ''
    for a in (p['aL'], p['aR']):
        arms += tube(a, c, 20, 28) + C(a[2][0], a[2][1], 12.5, fill=cd, stroke=INK, stroke_width=5)
    mug = ''
    if prop == 'mug' and view == 'front':
        mug = (L('M220 318 q22 2 20 17 q-2 13 -20 11', 6) + R(179, 304, 42, 54, 8, fill='#F6EFE2', stroke=INK, stroke_width=6) + L('M187 316 h26', 3, '#E0703A')
               + L('M192 294 q-6 -8 0 -16 M208 292 q-6 -8 0 -16', 4, '#FFFFFF', opacity=0.85))
    hands = ''.join(C(a[2][0], a[2][1] + 7, 17, fill=sp['skin'], stroke=INK, stroke_width=6) for a in (p['aL'], p['aR']))
    return h, b + arms + mug + hands


def body_tie(sp, p, view, prop):  # 4번
    c, cd = '{{c}}', '{{cd}}'
    sh = '#F7F9FC'
    h = tube(LEGS['legL'], sp['pants'], 18, 26) + tube(LEGS['legR'], sp['pants'], 18, 26) + shoes('#23252B')
    b = hips(sp['pants']) + NECK(sp['skin']) + F(TORSO, sh, 8) + R(138, 398, 124, 14, 4, fill='#23252B', stroke=INK, stroke_width=4) + R(192, 396, 16, 18, 3, fill='#C9CED8', stroke=INK, stroke_width=3)
    b += P('M238 262 L262 268 L260 396 L242 396 Z', fill='#DCE4EE', opacity=0.7)
    if view == 'front':
        b += P('M184 258 L200 286 L216 258 Z', fill=sp['skin'], stroke=INK, stroke_width=4, stroke_linejoin='round')
        b += F('M191 284 L209 284 L213 299 L205 305 L211 368 L200 386 L189 368 L195 305 L187 299 Z', c, 4)
        b += L('M190 297 L210 297', 3, INK, opacity=0.4)
        b += F('M168 254 L186 262 L192 290 L164 276 Z', sh, 5) + F('M232 254 L214 262 L208 290 L236 276 Z', sh, 5)
        b += L('M226 322 h24 v22 h-24 Z', 3, INK, opacity=0.4)
    else:
        b += L('M166 258 Q200 270 234 258', 6) + L('M148 302 Q200 292 252 302', 3, INK, opacity=0.4) + L('M200 302 L200 396', 3, INK, opacity=0.3)
    arms = hands = front = ''
    for i, a in enumerate((p['aL'], p['aR'])):
        seg = tube(a, sh, 16, 24)
        k = 0.82
        cx, cy = a[1][0] + (a[2][0] - a[1][0]) * k, a[1][1] + (a[2][1] - a[1][1]) * k
        seg += C(round(cx), round(cy), 10.5, fill=sh, stroke=INK, stroke_width=4)
        hd = C(a[2][0], a[2][1] + (6 if a[2][1] > 300 else -4), 15, fill=sp['skin'], stroke=INK, stroke_width=6)
        if prop == 'push' and i == 1 and view == 'front':
            front = seg + hd
        else:
            arms += seg; hands += hd
    return h, b + arms + hands, front


def body_zip(sp, p, view, prop):  # 5번
    c, cd = '{{c}}', '{{cd}}'
    bag = '#26272D'
    h = tube(LEGS['legL'], sp['pants'], 18, 26) + tube(LEGS['legR'], sp['pants'], 18, 26) + shoes('#F4F4F2', sole='#8A8F99')
    b = hips(sp['pants']) + NECK(sp['skin']) + F(TORSO, c, 8)
    b += F('M138 394 Q200 407 262 394 L262 412 Q200 422 138 412 Z', cd, 6)
    b += L('M152 398 v11 M172 401 v11 M192 403 v11 M212 403 v11 M232 401 v11 M250 398 v11', 3, INK, opacity=0.35)
    if view == 'front':
        b += L('M200 262 L200 396', 4) + R(195, 276, 10, 16, 3, fill='#C9CED8', stroke=INK, stroke_width=3)
        b += L('M150 264 L238 350', 13) + L('M150 264 L238 350', 7, bag)
        b += F('M174 344 Q226 314 270 342 Q270 394 216 400 Q176 396 174 344 Z', bag)
        b += L('M190 352 Q226 333 258 348', 3.5, '#5A5D66') + L('M196 374 Q226 359 256 368', 5, sp['accent'])
    else:
        b += L('M250 264 L160 352', 13) + L('M250 264 L160 352', 7, bag) + F('M130 352 Q148 336 164 352 Q166 386 146 392 Q128 386 130 352 Z', bag)
    arms = ''
    for a in (p['aL'], p['aR']):
        arms += tube(a, c, 18, 26) + C(a[2][0], a[2][1], 12, fill=cd, stroke=INK, stroke_width=5)
    hands = ''.join(C(a[2][0], a[2][1] + (6 if a[2][1] > 330 else -2), 15, fill=sp['skin'], stroke=INK, stroke_width=6) for a in (p['aL'], p['aR']))
    return h, b + arms + hands


def collar(sp, view):  # 턱 밑까지 올라오는 높은 깃(머리보다 앞)
    c = '{{c}}'
    s = F('M162 248 Q200 264 238 248 L242 274 Q200 290 158 274 Z', c)
    if view == 'front':
        s += L('M200 257 L200 284', 4) + L('M172 255 v9 M184 259 v9 M216 259 v9 M228 255 v9', 3, INK, opacity=0.35)
    return s


# ---------------------------------------------------------------- 후보
SPEC = {
    1: dict(name='셔츠와 사원증', hs=0.78, skin='#F7DCC3', hair='part', hairc='#23242C', face=face_lid, pants='#34405E', accent='#F08A2C',
            c='#BCD8F2', copts=['#BCD8F2', '#F4F1EA', '#C9E2C6', '#F3D2C4'], sig='card'),
    2: dict(name='긴 코트와 목도리', hs=0.74, skin='#F7DCC3', hair='swept', hairc='#3A2A22', face=face_dot, pants='#3A3F4B', accent='#2F7F86', strap='#6B4A36',
            c='#C9A26B', copts=['#C9A26B', '#5F6B7F', '#7C8B6E', '#8A5A4A'], sig='pocket'),
    3: dict(name='니트와 머그컵', hs=0.86, skin='#F9E0C8', hair='fluffy', hairc='#6B4630', face=face_soft, pants='#D9C6A3', accent='#E0703A',
            c='#7C9A6B', copts=['#7C9A6B', '#C7774E', '#6F8FB5', '#D9A441'], sig='mug'),
    4: dict(name='안경과 넥타이', hs=0.78, skin='#F7DCC3', hair='neat', hairc='#1F2026', face=face_glasses, pants='#3A3F4B', accent='#C2543C',
            c='#C2543C', copts=['#C2543C', '#2F5D8A', '#3E7A5E', '#6B5B95'], sig='push'),
    5: dict(name='회색 점퍼와 슬링백', hs=0.80, skin='#F6D8BE', hair='beanie', hairc='#2A2420', face=face_smile, pants='#4F7FB8', accent='#C8392F',
            c='#8E9299', copts=['#8E9299', '#5E6B7A', '#7D8A70', '#A0785A'], sig='strap'),
}


def darker(hexc, k=0.8):
    n = int(hexc[1:], 16)
    r, g, b = [max(0, min(255, round(v * k))) for v in ((n >> 16) & 255, (n >> 8) & 255, n & 255)]
    return f'#{r:02x}{g:02x}{b:02x}'


def figure(n, pose='sig', expr='neutral', view='front', shadow=True, scarf_up=False):
    sp = SPEC[n]
    pn = sp['sig'] if pose == 'sig' else pose
    prop = pn if pn in ('card', 'pocket', 'mug', 'push', 'strap') else None
    p = POSE[pn]
    front = held = ''
    if n == 1:
        low, up = body_shirt(sp, p, view, prop)
    elif n == 2:
        low, up = body_coat(sp, p, view, prop)
    elif n == 3:
        low, up = body_knit(sp, p, view, prop)
    elif n == 4:
        low, up, front = body_tie(sp, p, view, prop)
    else:
        low, up = body_zip(sp, p, view, prop)
    if pn == 'hold' and view == 'front':  # 두 손으로 쪽지를 든다
        note = G(R(-25, -30, 50, 40, 3, fill='#FFFDF4', stroke=INK, stroke_width=4) + L('M-15 -18 h30 M-15 -9 h22 M-15 0 h26', 2.5, '#9AA3B2'), 'translate(200 352) rotate(-4)')
        hands = ''.join(C(a[2][0], a[2][1] + 6, 17 if n == 3 else 15, fill=sp['skin'], stroke=INK, stroke_width=6) for a in (p['aL'], p['aR']))
        held = note + hands
    hd = head(sp, expr, view, p['tilt'], p['hdy'])
    sc = ''
    if n == 2:
        sc = G(scarf(sp, view, scarf_up), f'translate(0 {p["hdy"] * 0.5:g})')
    if n == 5:
        sc = G(collar(sp, view), f'translate(0 {p["hdy"] * 0.5:g})')
    s = E(200, 568, 100, 9, fill='rgba(20,20,20,0.13)') if shadow else ''
    return s + low + G(up + hd + sc + held + front, f'translate(0 {p["bdy"]})')


def fill(svg, c):
    return svg.replace('{{c}}', c).replace('{{cd}}', darker(c))


EXPRS = [('neutral', '기본'), ('hold', '꾹 참음'), ('moved', '뭉클'), ('shy', '멋쩍음')]


def bust(n, expr):
    return figure(n, 'stand', expr, shadow=False, scarf_up=(n == 2 and expr == 'moved')) if not (n == 2 and expr == 'hold') else figure(n, 'slump', expr, shadow=False)


# ---------------------------------------------------------------- 장면: 밤 사무실, 누가 두고 간 귤과 쪽지
def scene(n):
    s = R(0, 0, 880, 495, fill='#25355A')
    s += R(0, 300, 880, 195, fill='#1D2A49')
    # 창
    s += R(566, 54, 256, 186, 10, fill='#121C33', stroke='#3D4F78', stroke_width=7)
    for (x, y, w, hh, o) in [(590, 150, 34, 90, .9), (634, 120, 40, 120, .8), (686, 166, 30, 74, .9), (726, 134, 44, 106, .75), (778, 176, 26, 64, .85)]:
        s += R(x, y, w, hh, fill='#1B2A4A')
        for i in range(3):
            for j in range(max(2, hh // 26)):
                if (i + j + x) % 3:
                    s += R(x + 5 + i * 9, y + 8 + j * 22, 5, 8, fill='#F6D98B', opacity=o)
    s += L('M694 54 V240 M566 147 H822', 6, '#3D4F78')
    s += C(604, 92, 15, fill='#F6E7B0') + C(611, 87, 13, fill='#121C33')
    # 모니터 뒷면
    s += R(96, 232, 176, 118, 10, fill='#33415F', stroke=INK, stroke_width=6) + R(170, 350, 28, 34, fill='#33415F', stroke=INK, stroke_width=6) + E(184, 388, 46, 9, fill='#33415F', stroke=INK, stroke_width=6)
    s += C(184, 292, 9, fill='#4A5A7C')
    s += E(300, 300, 150, 120, fill='#9CC7FF', opacity=0.07)
    # 인물
    s += G(fill(figure(n, 'hold', 'read', shadow=False), SPEC[n]['c']), 'translate(440 398) scale(1.06) translate(-200 -404)')
    # 책상
    s += R(-6, 392, 892, 110, fill='#7B5D46', stroke=INK, stroke_width=6) + L('M0 402 H880', 5, '#A07E60')
    # 스탠드
    s += P('M640 392 L668 250 L742 250 L790 392 Z', fill='#FFE6A6', opacity=0.16)
    s += L('M764 392 L744 300 L712 262', 8) + L('M764 392 L744 300 L712 262', 3.5, '#C9CED8')
    s += F('M668 246 L742 246 L726 214 L690 214 Z', '#E8B04B', 6) + E(764, 394, 34, 8, fill='#C9CED8', stroke=INK, stroke_width=5)
    s += E(700, 400, 120, 10, fill='#FFE6A6', opacity=0.25)
    # 귤
    s += C(586, 384, 17, fill='#F28C28', stroke=INK, stroke_width=5) + P('M586 369 q10 -10 18 -4 q-8 8 -18 4 Z', fill='#5E8F4A', stroke=INK, stroke_width=3, stroke_linejoin='round') + C(580, 378, 4, fill='#FFC06B')
    # 시각 칩
    s += R(28, 24, 156, 46, 14, fill='#FFFFFF') + C(56, 47, 10, fill='#E8B04B') + C(61, 43, 8.5, fill='#FFFFFF') + T(112, 55, '밤 10:40', 22, 700)
    # 자막 상자
    s += R(170, 420, 540, 56, 16, fill='rgba(14,20,34,0.9)', stroke='rgba(255,255,255,0.18)', stroke_width=2)
    s += R(192, 404, 66, 30, 9, fill='#FFFFFF', stroke=INK, stroke_width=3) + T(225, 425, '제로', 17, 700)
    s += T(440, 457, '…누가 두고 갔지.', 25, 700, '#FFFFFF')
    return s


# ---------------------------------------------------------------- 미리 보기(후보 그림만)
def preview(out, only=None):
    ids = only or sorted(SPEC)
    W, H = 2000, 520 * len(ids)
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><rect width="{W}" height="{H}" fill="#E9EDF4"/>'
    for k, i in enumerate(ids):
        c = SPEC[i]['c']
        y = k * 520
        s += f'<g transform="translate(10 {y}) scale(0.82)">{fill(figure(i), c)}</g>'
        s += f'<g transform="translate(320 {y + 120}) scale(0.6)">{fill(figure(i, "slump", "hold"), c)}</g>'
        s += f'<g transform="translate(540 {y + 120}) scale(0.6)">{fill(figure(i, "stand", view="back"), c)}</g>'
        for j, (e, lab) in enumerate(EXPRS):
            s += f'<svg x="{800 + j * 170}" y="{y + 20}" width="160" height="154" viewBox="70 44 260 250">{fill(bust(i, e), c)}</svg>'
        s += f'<svg x="800" y="{y + 190}" width="560" height="315" viewBox="0 0 880 495">{scene(i)}</svg>'
        s += f'<g transform="translate(1400 {y}) scale(0.82)" style="filter: brightness(0)">{fill(figure(i, shadow=False), c)}</g>'
    s += '</svg>'
    open(out, 'w').write(s)


# ---------------------------------------------------------------- 캔버스 아트보드(.dc.html)
VB = '20 36 360 548'
TXT = {
    1: ('셔츠와 사원증', '소매 걷은 3년 차 대리. 눈꺼풀이 내려가고 올라가는 것으로 말해요.', ['눈꺼풀', '사원증을 만지작', '하늘색 셔츠']),
    2: ('긴 코트와 목도리', '얼굴은 점 두 개. 어깨와 목도리, 뒷모습으로 말해요.', ['어깨와 뒷모습', '목도리에 턱 묻기', '긴 코트 실루엣']),
    3: ('니트와 머그컵', '포근한 쪽. 두 손과 볼로 말해요.', ['두 손', '볼', '초록 니트']),
    4: ('안경과 넥타이', '단정한 쪽. 안경이 마음을 가리고, 올리면 드러나요.', ['안경 올리기', '풀린 넥타이', '흑백에 색 하나']),
    5: ('회색 점퍼와 슬링백', '보내 주신 그림에서 온 사람. 늘 웃던 눈이 떠지는 순간으로 말해요.', ['웃던 눈이 떠질 때', '모자를 눌러쓸 때', '가방 끈을 쥔 손']),
}
FILES = {0: 'Zero2-Lineup.dc.html', 1: 'Zero2-1-Shirt.dc.html', 2: 'Zero2-2-Coat.dc.html', 3: 'Zero2-3-Knit.dc.html', 4: 'Zero2-4-Glasses.dc.html', 5: 'Zero2-5-Jumper.dc.html'}
HEAD = """<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<title>%s</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700;900&amp;display=swap">
<style>
body{margin:0}
a{color:#141414}a:hover{color:#4A5263}
</style>
</helmet>
"""
SANS = "font-family: 'Noto Sans KR', 'Noto Sans CJK KR', sans-serif"


def svg(inner, vb, w, h, label=None, extra=''):
    a = f'role="img" aria-label="{label}"' if label else 'aria-hidden="true"'
    return f'<svg viewBox="{vb}" style="width: {w}px; height: {h}px; flex-shrink: 0; display: block{extra}" {a}>{inner}</svg>'


def board(n):
    name, line, _ = TXT[n]
    sp = SPEC[n]
    o = HEAD % f'{n} {name}'
    o += f'<div style="width: 1600px; height: 900px; box-sizing: border-box; padding: 44px 48px; overflow: hidden; background: #E9EDF4; {SANS}; color: #141414; display: flex; flex-direction: column; gap: 22px">\n'
    o += '<div style="display: flex; align-items: baseline; gap: 24px">\n'
    o += f'<h1 style="margin: 0; font-size: 54px; font-weight: 900; line-height: 1.1">{n} · {name}</h1>\n'
    o += f'<p style="margin: 0; font-size: 22px; color: #4A5263">{line}</p>\n</div>\n'
    o += '<div style="display: flex; gap: 28px; flex-grow: 1">\n'
    # 왼쪽: 전신 + 작은 자세 둘
    o += '<div style="width: 596px; box-sizing: border-box; padding: 22px 20px 18px; border-radius: 24px; background: #F8FAFD; display: flex; align-items: flex-end; gap: 14px">\n'
    o += svg(figure(n), VB, 372, 566, f'새 제로 {n}번 전신: {name}') + '\n'
    o += '<div style="display: flex; flex-direction: column; gap: 12px">\n'
    for pose, expr, view, lab in (('slump', 'hold', 'front', '어깨가 처질 때'), ('stand', 'neutral', 'back', '뒷모습')):
        o += '<div style="display: flex; flex-direction: column; align-items: center; gap: 4px">\n'
        o += svg(figure(n, pose, expr, view), VB, 170, 259, f'{lab} 자세') + '\n'
        o += f'<span style="font-size: 18px; color: #4A5263">{lab}</span>\n</div>\n'
    o += '</div>\n</div>\n'
    # 오른쪽: 장면 + 표정 넷
    o += '<div style="width: 880px; display: flex; flex-direction: column; gap: 18px">\n'
    o += '<div style="width: 880px; height: 495px; border-radius: 20px; overflow: hidden">\n'
    sc = scene(n).replace(fill(figure(n, 'hold', 'read', shadow=False), sp['c']), figure(n, 'hold', 'read', shadow=False))
    o += svg(sc, '0 0 880 495', 880, 495, '장면 예시: 밤 사무실, 누가 두고 간 귤 옆에서 쪽지를 읽는 제로') + '\n</div>\n'
    o += '<div style="display: flex; gap: 16px; flex-grow: 1">\n'
    for e, lab in EXPRS:
        o += '<div style="flex: 1 1 0; box-sizing: border-box; padding: 10px 8px 8px; border-radius: 18px; background: #F8FAFD; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 4px">\n'
        o += svg(bust(n, e), '70 44 260 250', 164, 158, f'{lab} 표정') + '\n'
        o += f'<span style="font-size: 20px; font-weight: 700">{lab}</span>\n</div>\n'
    o += '</div>\n</div>\n</div>\n</div>\n</x-dc>\n'
    props = '{"c":{"editor":"color","default":"%s","options":[%s]},"$preview":{"width":1600,"height":900}}' % (sp['c'], ','.join(f'"{x}"' for x in sp['copts']))
    o += f"""<script type="text/x-dc" data-dc-script data-props='{props}'>
class Component extends DCLogic {{
  renderVals() {{
    const c = this.props.c ?? '{sp['c']}';
    const n = parseInt(c.replace('#', ''), 16);
    const d = (v) => Math.max(0, Math.min(255, Math.round(v * 0.8)));
    const r = d((n >> 16) & 255), g = d((n >> 8) & 255), b = d(n & 255);
    const cd = '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    return {{ c, cd }};
  }}
}}
</script>
</body>
</html>
"""
    return o


def lineup():
    ids = sorted(SPEC)
    five = len(ids) >= 5
    fw, fh, h2, pp, tt, sw, sh2, gap, pad = (340, 518, 31, 19, 20, 112, 171, 24, 20) if five else (400, 609, 38, 21, 22, 132, 201, 28, 24)
    title = '새 제로 후보 다섯' if five else '새 제로 후보 넷'
    o = HEAD % title
    o += f'<div style="width: 3280px; height: 900px; box-sizing: border-box; padding: 48px 56px; overflow: hidden; background: #E9EDF4; {SANS}; color: #141414; display: flex; flex-direction: column; gap: 24px">\n'
    o += '<div style="display: flex; align-items: baseline; gap: 28px">\n<h1 style="margin: 0; font-size: 64px; font-weight: 900; line-height: 1.1">' + title + '</h1>\n'
    o += '<p style="margin: 0; font-size: 24px; color: #4A5263">어른 직장인, 사람 모습, 조용한 감정 연기. 뼈대는 지금 엔진 그대로예요.</p>\n</div>\n'
    o += f'<div style="display: flex; gap: {gap}px; flex-grow: 1">\n'
    for n in ids:
        name, line, tools = TXT[n]
        c = SPEC[n]['c']
        o += f'<div style="flex: 1 1 0; box-sizing: border-box; padding: {pad}px; border-radius: 28px; background: #F8FAFD; display: flex; gap: 16px">\n'
        o += svg(fill(figure(n), c), VB, fw, fh, f'새 제로 {n}번: {name}') + '\n'
        o += '<div style="display: flex; flex-direction: column; gap: 12px; flex-grow: 1">\n'
        o += f'<h2 style="margin: 0; font-size: {h2}px; font-weight: 900; line-height: 1.2">{n} · {name}</h2>\n'
        o += f'<p style="margin: 0; font-size: {pp}px; line-height: 1.45; color: #4A5263">{line}</p>\n'
        o += '<p style="margin: 10px 0 0; font-size: 17px; font-weight: 700; color: #4A5263">연기 도구</p>\n'
        o += '<div style="display: flex; flex-direction: column; gap: 6px">\n' + ''.join(f'<span style="font-size: {tt}px; font-weight: 700">{t}</span>\n' for t in tools) + '</div>\n'
        o += '<div style="margin-top: auto; display: flex; align-items: flex-end; gap: 10px">\n'
        o += svg(fill(figure(n, shadow=False), c), VB, sw, sh2, f'{n}번 실루엣', '; filter: brightness(0)') + '\n'
        o += '<span style="font-size: 17px; color: #4A5263; padding-bottom: 6px">실루엣</span>\n</div>\n'
        o += '</div>\n</div>\n'
    o += '</div>\n</div>\n</x-dc>\n'
    o += """<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":3280,"height":900}}'>
class Component extends DCLogic {
  renderVals() {
    return {};
  }
}
</script>
</body>
</html>
"""
    return o


def canvas(root):
    d = os.path.join(root, 'project')
    os.makedirs(d, exist_ok=True)
    open(os.path.join(d, FILES[0]), 'w').write(lineup())
    for n in sorted(SPEC):
        open(os.path.join(d, FILES[n]), 'w').write(board(n))
    for f in FILES.values():
        t = open(os.path.join(d, f)).read()
        print(f, len(t), 'holes:', t.count('{{c}}'), t.count('{{cd}}'))


if __name__ == '__main__':
    here = os.path.dirname(os.path.abspath(__file__))
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'preview'
    if cmd == 'preview':
        os.makedirs(os.path.join(here, 'out'), exist_ok=True)
        o = os.path.join(here, 'out', 'preview.svg')
        preview(o, [int(x) for x in sys.argv[2:]] or None)
        subprocess.run(['rsvg-convert', '-w', '2000', o, '-o', o.replace('.svg', '.png')], check=True)
        print(o.replace('.svg', '.png'))
    elif cmd == 'canvas':
        canvas(sys.argv[2])
