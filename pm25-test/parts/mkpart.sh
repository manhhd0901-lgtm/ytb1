#!/bin/bash
# tạo thư mục phần N: bản sao studio + giọng đọc đã sửa
n=$1; d=p0$n; mkdir -p $d && cd $d
for f in Studio.html coastlines.js eclipse.js end.js films.js main.js mix.cjs package.json render.cjs review.cjs room.js sound.cjs timeline.js voice.cjs world.js; do cp ../../$f .; done
[ -e node_modules ] || ln -s ../../node_modules node_modules
cp ../narr/part$n.txt script.txt
[ -e voice.wav ] || node voice.cjs ../narr/part$n.mp3 | tail -1
