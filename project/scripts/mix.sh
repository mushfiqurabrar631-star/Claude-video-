#!/bin/bash
# v4 final mix: voice (unchanged) + music + SFX + blueprint Foley/UI layer.
# The bed is sidechain-ducked under the voice, then the mix is loudness-normalised to -14 LUFS (two-pass).
set -e
cd "$(dirname "$0")/.."
python3 scripts/music.py
python3 scripts/sfx_blueprint.py
G='[1:a]volume=-5dB[m];[2:a]volume=-9dB[s];[3:a]volume=-7dB[b];[m][s][b]amix=inputs=3:normalize=0[bed];[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,apad=whole_dur=752,asplit[v][sc];[bed][sc]sidechaincompress=threshold=0.03:ratio=4:attack=20:release=350[duck];[v][duck]amix=inputs=2:normalize=0,atrim=0:752'
ffmpeg -v error -y -i ../audio/voiceover_riyad.mp3 -i audio/music.wav -i audio/sfx.wav -i audio/sfx_bp.wav -filter_complex "$G" -ar 48000 -c:a pcm_s24le audio/mix_raw.wav
J=$(ffmpeg -hide_banner -nostats -i audio/mix_raw.wav -af loudnorm=I=-14:TP=-1.5:LRA=7:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
gi() { echo "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i audio/mix_raw.wav -af "loudnorm=I=-14:TP=-1.5:LRA=7:measured_I=$(gi input_i):measured_TP=$(gi input_tp):measured_LRA=$(gi input_lra):measured_thresh=$(gi input_thresh):offset=$(gi target_offset):linear=true" -ar 48000 -c:a pcm_s16le audio/mix_final.wav
ffmpeg -hide_banner -nostats -i audio/mix_final.wav -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:|LRA:" | tail -3
