#!/bin/bash
# /dev/shm/fe가 비워졌을 때(대화가 멈추면 사라짐) 저장소의 백업에서 되살린다: 테이크(opus→wav 24k), 배경음.
cd "$(dirname "$0")"
mkdir -p /dev/shm/fe/takes /dev/shm/fe/bgm /dev/shm/fe/tmp /dev/shm/fe/fr /dev/shm/fe/chk
for f in takes_opus/*.opus; do b=$(basename "$f" .opus); [ -f /dev/shm/fe/takes/$b.wav ] || { ffmpeg -nostdin -y -loglevel error -i "$f" -ar 24000 -ac 1 /dev/shm/fe/takes/$b.wav && touch -r "$f" /dev/shm/fe/takes/$b.wav; }; done   # 시각을 백업과 같게(backup_takes.py가 되살린 것을 새 녹음으로 보고 다시 인코딩하지 않게)
for f in bgm_opus/*.opus; do b=$(basename "$f" .opus); [ -f /dev/shm/fe/bgm/$b.wav ] || ffmpeg -nostdin -y -loglevel error -i "$f" -ar 44100 -ac 2 /dev/shm/fe/bgm/$b.wav; done   # build_em.py는 wav를 읽는다
echo restored $(ls /dev/shm/fe/takes | wc -l) takes, $(ls /dev/shm/fe/bgm | wc -l) bgm
