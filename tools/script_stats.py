"""읽는 대본(대본_vN.md)의 길이를 센다. 줄 형식은 `N. **이름** 말` (gift01 · milinda01 · thamus01 형식).
usage: python3 tools/script_stats.py <편 폴더>/대본_vN.md [--rate 243] [--card 3] [--voices]
  - 말 글자 수 = 한글 · 숫자 · 영문만 센다(공백 · 문장부호 · 괄호 속 지시문 제외).
  - `(말 없음)` 줄은 끝에 적힌 'N초'를 말 없는 시간으로 더한다. `화면 카드` 줄과 `(제목 카드)` 줄은 --card 초(기본 3).
  - 예상 길이 = 글자 수 / rate × 60 + 말 없는 시간. rate 기본 243자/분(불교 편 1~32번 실측, 쉼 포함). 2~3분 형식은 --rate 255.
  - 구간(## 제목)마다 글자 수와 예상 초를, --voices를 주면 목소리별 비율도 보여 준다.
스킬 문서(zero-world-story)가 가리키는 `.claude/skills/.../script_stats.py`는 저장소에 없어서 2026-11-29에 새로 만들었다."""
import re, sys

LINE = re.compile(r'^(\d+)\.\s+\*\*(.+?)\*\*\s*(.*)$')
SEC = re.compile(r'(\d+(?:\.\d+)?)초\.?\s*$')


def spoken(text):
    text = re.sub(r'\([^)]*\)', '', text)                      # (옛 목소리) 같은 지시문
    return re.sub(r'[^0-9A-Za-z가-힣]', '', text)


def main():
    a = sys.argv[1:]
    path = next(x for x in a if not x.startswith('--') and not x.replace('.', '').isdigit())
    opt = lambda k, d: float(a[a.index(k) + 1]) if k in a else d
    rate, card = opt('--rate', 243), opt('--card', 3)
    sect, sects, voices, n, total, silent = '(머리)', [], {}, 0, 0, 0.0
    for raw in open(path, encoding='utf-8'):
        s = raw.rstrip('\n')
        if s.startswith('## '):
            sect = s[3:].strip(); continue
        if s.strip().startswith('(제목 카드'):
            silent += card; sects.append([sect + ' · 제목 카드', 0, card]); continue
        m = LINE.match(s)
        if not m or not sect.startswith('['): continue          # 대본 줄은 `## [구간] 이름` 아래에만 있다(머리말 · 메모의 번호 목록은 세지 않는다)
        who, text = m.group(2).strip(), m.group(3)
        if not sects or sects[-1][0] != sect: sects.append([sect, 0, 0.0])
        n += 1
        if who.startswith('(말 없음'):
            sec = float(SEC.search(text).group(1)) if SEC.search(text) else 2.0
            silent += sec; sects[-1][2] += sec; continue
        if who.startswith('화면 카드'):
            silent += card; sects[-1][2] += card; continue
        c = len(spoken(text)); total += c; sects[-1][1] += c; voices[who] = voices.get(who, 0) + c
    est = total / rate * 60 + silent
    print(f'{path}: {n}줄, 말 {total}자, 말 없는 시간 {silent:.0f}초, 예상 {int(est // 60)}분 {int(est % 60):02d}초 (분당 {rate:.0f}자)')
    t = 0.0
    for name, c, sil in sects:
        d = c / rate * 60 + sil
        print(f'  {int(t // 60)}:{int(t % 60):02d}  {name:<34s} {c:4d}자  {d:5.1f}초'); t += d
    if '--voices' in a:
        print('  목소리: ' + ' · '.join(f'{k} {v}자({v * 100 // max(total, 1)}%)' for k, v in sorted(voices.items(), key=lambda x: -x[1])))


if __name__ == '__main__':
    main()
