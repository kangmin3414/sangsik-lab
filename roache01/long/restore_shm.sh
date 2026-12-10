#!/bin/bash
# /dev/shm/ro가 비워졌을 때(대화가 멈추면 사라짐) 저장소의 백업에서 되살린다: 테이크(opus→wav 24k), 배경음.
cd "$(dirname "$0")"
mkdir -p /dev/shm/ro/takes /dev/shm/ro/bgm /dev/shm/ro/tmp /dev/shm/ro/fr /dev/shm/ro/chk
for f in takes_opus/*.opus; do b=$(basename "$f" .opus); [ -f /dev/shm/ro/takes/$b.wav ] || { ffmpeg -nostdin -y -loglevel error -i "$f" -ar 24000 -ac 1 /dev/shm/ro/takes/$b.wav && touch -r "$f" /dev/shm/ro/takes/$b.wav; }; done   # 시각을 백업과 같게(backup_takes.py가 되살린 것을 새 녹음으로 보고 다시 인코딩하지 않게)
for f in bgm_opus/*.opus; do b=$(basename "$f" .opus); [ -f /dev/shm/ro/bgm/$b.wav ] || ffmpeg -nostdin -y -loglevel error -i "$f" -ar 44100 -ac 2 /dev/shm/ro/bgm/$b.wav; done   # build_em.py는 wav를 읽는다
echo restored $(ls /dev/shm/ro/takes | wc -l) takes, $(ls /dev/shm/ro/bgm | wc -l) bgm
