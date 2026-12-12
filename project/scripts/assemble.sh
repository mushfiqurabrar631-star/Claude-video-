#!/bin/bash
set -e
cd "$(dirname "$0")/.."
D=deliver
# clean master: video stream copied, mixed audio AAC 48k stereo
ffmpeg -v error -y -i out/master_video_silent.mp4 -i audio/mix_final.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -ar 48000 -ac 2 -movflags +faststart $D/TheHiddenEconomy_master_clean_1080p25.mp4
# burned-in Bengali subtitles (complex shaping for conjuncts)
ffmpeg -v error -y -i out/master_video_silent.mp4 -i audio/mix_final.wav -vf "ass=out/TheHiddenEconomy_bn.ass:fontsdir=subfonts:shaping=complex" -map 0:v -map 1:a -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -r 25 -c:a aac -b:a 256k -ar 48000 -ac 2 -movflags +faststart $D/TheHiddenEconomy_master_bnsubs_1080p25.mp4
# proof of look (first 30 s, with subtitles)
ffmpeg -v error -y -ss 44 -i $D/TheHiddenEconomy_master_bnsubs_1080p25.mp4 -t 34 -c:v libx264 -crf 18 -c:a aac -b:a 256k $D/TheHiddenEconomy_proof_of_look_30s.mp4
cp out/TheHiddenEconomy_bn.srt out/TheHiddenEconomy_bn.ass out/shot_list.csv $D/
cp audio/mix_final.wav $D/TheHiddenEconomy_mix_48k.wav
echo assembled
