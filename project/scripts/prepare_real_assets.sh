#!/bin/bash
# v5: rebuild public/real/ from the asset inbox (the unzipped "The hidden economy Asset.zip").
# These files are NOT committed: the repo is public and the third-party licences are not yet verified.
# usage: bash scripts/prepare_real_assets.sh "<inbox dir>"
set -e
IN="$1"; cd "$(dirname "$0")/.."; R=public/real; mkdir -p $R/vid $R/img $R/docs
for f in 15188949_2560_1440_25fps 15665030_3840_2160_60fps 17560171_3840_2160_60fps 17648473_3840_2160_60fps 18092455-hd_1920_1080_30fps; do
  ffmpeg -nostdin -y -loglevel error -i "$IN/$f.mp4" -an -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=25,format=yuv420p" -c:v libx264 -preset medium -crf 20 -g 25 $R/vid/$f.mp4
done
for f in Cargo_Ship-ctg.jpg Chittagong-port.JPG Container_yard_in_Port_Of_Chittagong.JPG Working_conditions_of_Garment_workers_in_Bangladesh.jpg Nakshi_Kantha_craftswoman.jpg Market_in_Bangladesh.jpg; do
  ffmpeg -nostdin -y -loglevel error -i "$IN/$f" -vf "scale='min(1920,iw)':-2" -q:v 3 "$R/img/$(echo "${f%.*}" | tr 'A-Z' 'a-z').jpg"
done
cd $R/docs
pdftoppm -r 110 -png -f 1 -l 1 "$IN/der2024_en.PDF" der_cover
for p in 7 174 176; do pdftoppm -r 150 -png -f $p -l $p "$IN/der2024_en.PDF" der_p$p; done
for p in 1 31 35 37; do pdftoppm -r 150 -png -f $p -l $p "$IN/bangladesh-2025.PDF" br_p$p; done
echo done
