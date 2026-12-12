#!/bin/bash
# v5: mux the silent master with the final mix, burn Bengali subtitles, run QC. usage: finish_v5.sh <OUTPUT dir>
set -e
cd "$(dirname "$0")/.."; O="$1"; mkdir -p "$O" deliver
V=out/master_v5_silent.mp4
ffmpeg -v error -y -i $V -i audio/mix_final.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -ar 48000 -ac 2 -shortest -movflags +faststart deliver/THE_HIDDEN_ECONOMY_FINAL_REVISION_1080P_clean.mp4
ffmpeg -v error -y -i deliver/THE_HIDDEN_ECONOMY_FINAL_REVISION_1080P_clean.mp4 -vf "ass=../deliverables/TheHiddenEconomy_bn.ass:fontsdir=subfonts:shaping=complex" -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -r 25 -c:a copy -movflags +faststart "$O/THE_HIDDEN_ECONOMY_FINAL_REVISION_1080P.mp4"
F="$O/THE_HIDDEN_ECONOMY_FINAL_REVISION_1080P.mp4"
{
echo "== streams"; ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,avg_frame_rate,sample_rate,channels,bit_rate:format=duration,bit_rate,size -of default=nw=1 "$F"
echo "== frames"; ffprobe -v error -count_packets -select_streams v:0 -show_entries stream=nb_read_packets -of csv=p=0 "$F"
echo "== decode errors"; ffmpeg -v error -i "$F" -f null - 2>&1 | head -5; echo "(end)"
echo "== black (d>=0.4)"; ffmpeg -hide_banner -nostats -i "$F" -vf blackdetect=d=0.4:pix_th=0.08 -an -f null - 2>&1 | grep black_start || true
echo "== freeze (>=4s)"; ffmpeg -hide_banner -nostats -i "$F" -vf freezedetect=n=0.003:d=4 -an -f null - 2>&1 | grep freeze_ || echo none
echo "== loudness"; ffmpeg -hide_banner -nostats -i "$F" -vn -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:|LRA:" | tail -3
} | tee out/qc_v5.txt
