# përdorimi: bash sound.sh sound/02.py  -> a.wav
set -e; cd "$(dirname "$0")"; python3 "$1"
ffmpeg -y -loglevel error -i raw.wav -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 a.wav
