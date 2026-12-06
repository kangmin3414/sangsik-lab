#!/bin/bash
# /dev/shm/sh가 비워졌을 때(대화가 멈추면 사라짐) 저장소의 백업에서 되살린다: 테이크(opus→wav 24k), 배경음.
cd "$(dirname "$0")"
mkdir -p /dev/shm/sh/takes /dev/shm/sh/bgm /dev/shm/sh/tmp /dev/shm/sh/fr /dev/shm/sh/chk
for f in takes_opus/*.opus; do b=$(basename "$f" .opus); [ -f /dev/shm/sh/takes/$b.wav ] || { ffmpeg -nostdin -y -loglevel error -i "$f" -ar 24000 -ac 1 /dev/shm/sh/takes/$b.wav && touch -r "$f" /dev/shm/sh/takes/$b.wav; }; done   # 시각을 백업과 같게(backup_takes.py가 되살린 것을 새 녹음으로 보고 다시 인코딩하지 않게)
for f in bgm_opus/*.opus; do b=$(basename "$f" .opus); [ -f /dev/shm/sh/bgm/$b.wav ] || ffmpeg -nostdin -y -loglevel error -i "$f" -ar 44100 -ac 2 /dev/shm/sh/bgm/$b.wav; done   # build_sh.py는 wav를 읽는다
echo restored $(ls /dev/shm/sh/takes | wc -l) takes, $(ls /dev/shm/sh/bgm | wc -l) bgm
