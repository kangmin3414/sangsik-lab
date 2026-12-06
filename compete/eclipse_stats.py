"""python3 compete/eclipse_stats.py — 이클립스 롱폼 목록에서 뽑은 숫자(받은 시각 2026-12-06 기준)."""
import statistics as st, datetime as dt
from eclipse_data import ECLIPSE, ZERO
NOW = dt.date(2026, 12, 6)
med = lambda xs: int(st.median(xs)) if xs else None
man = lambda n: f'{n/10000:.1f}만'
rows = [dict(id=a, title=b, date=dt.date.fromisoformat(c), views=d, sec=e, src=f, fmt=g, topic=h) for a, b, c, d, e, f, g, h in ECLIPSE]
valid = [r for r in rows if r['views'] is not None and r['id'] != 'klLgHbx4eEc']
print('롱폼', len(rows), '/ 조회수 0으로 돌아온 편', sum(r['views'] is None for r in rows), '/ 통계에 쓴 편', len(valid))
print('전체 중앙값', man(med([r['views'] for r in valid])), '· 합', man(sum(r['views'] for r in valid)))
print('100만 이상', [r['title'] for r in valid if r['views'] >= 1_000_000])
print('\n[조회수 위 12]')
for r in sorted(valid, key=lambda r: -r['views'])[:12]: print(' ', man(r['views']), r['date'], r['fmt'], r['topic'], r['title'])
print('\n[제목 꼴별]')
for k, name in [('A', "모든 X N분 정리"), ('B', '질문·명제 | 사상가·개념'), ('C', '한 문장')]:
    g = [r for r in valid if r['fmt'] == k]; print(' ', k, name, 'n', len(g), '중앙값', man(med([r['views'] for r in g])), '30만 이상', sum(r['views'] >= 300000 for r in g))
print('\n[B꼴, 공개 3주 넘은 편만]')
g = [r for r in valid if r['fmt'] == 'B' and (NOW - r['date']).days >= 21]; print('  n', len(g), '중앙값', man(med([r['views'] for r in g])))
print('\n[주제별(손 분류)]')
for k in ['big', 'mind', 'love', 'tool', 'soc', 'sci', 'myth']:
    g = [r for r in valid if r['topic'] == k]; print(' ', k, 'n', len(g), '중앙값', man(med([r['views'] for r in g])), '최고', man(max(r['views'] for r in g)))
print('\n[2026-09 이후 편: 주제별]')
new = [r for r in valid if r['date'] >= dt.date(2026, 9, 1)]
print('  n', len(new), '중앙값', man(med([r['views'] for r in new])))
for k in ['big', 'mind', 'love']:
    g = [r for r in new if r['topic'] == k]; print(' ', k, 'n', len(g), '중앙값', man(med([r['views'] for r in g])))
print("\n[2026-09 이후 B꼴 안에서 제목 왼쪽의 말투]")
def kind(t):
    L = t.split('|')[0]
    if ' vs ' in t: return 'vs'
    if '법' in L or 'How' in L: return '~하는 법'
    if '최후' in L or '사람들' in L or 'End of' in L: return '~하는 사람들/최후'
    return '물음·명제'
for kk in ['vs', '~하는 법', '~하는 사람들/최후', '물음·명제']:
    g = [r for r in new if r['fmt'] == 'B' and kind(r['title']) == kk]
    print(' ', kk, 'n', len(g), [(man(r['views']), (NOW - r['date']).days) for r in g])
print('\n[길이]')
secs = [r['sec'] for r in rows]; print('  중앙값', med(secs) // 60, '분', med(secs) % 60, '초 / 8~13분', sum(480 <= s < 780 for s in secs), '편 /', len(secs))
i = [r['id'] for r in rows].index('P-BsBOkZ_yQ'); days = (NOW - dt.date(2026, 10, 11)).days
print('\n[올리는 속도] 2026-10-11부터', days, '일 동안', i + 1, '편 → 주', round((i + 1) / days * 7, 1), '편')
print('  2025년 3월', sum(r['date'].year == 2025 and r['date'].month == 3 for r in rows), '편 / 2025-04~2026-08', sum(dt.date(2025, 4, 1) <= r['date'] < dt.date(2026, 9, 1) for r in rows), '편(17달)')
han = [r for r in rows if r['src'] == 'v']
print('\n[제목 글자 수(공백 포함), 한글 제목 50편] 중앙값', med([len(r['title']) for r in han]), '/ 막대 왼쪽만', med([len(r['title'].split('|')[0].strip()) for r in han if '|' in r['title']]))
print('\n[제로의 세계 14편]')
print('  제목 글자 수 중앙값', med([len(t) for _, t, _, _, _ in ZERO]), '/ 조회수 중앙값', med([v for *_, v, _ in ZERO]), '/ 합', sum(v for *_, v, _ in ZERO))
for a, t, d, v, s in sorted(ZERO, key=lambda z: -z[3]): print('  ', v, d, f'{s//60}:{s%60:02d}', t)
