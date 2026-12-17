#!/bin/bash
# sheet.sh video out.png t1 t2 ... (9 or 12 times)
v=$1; o=$2; shift 2; d=$(mktemp -d); a=""; n=0
for t in "$@"; do ffmpeg -v error -y -ss $t -i $v -frames:v 1 $d/$n.png; a="$a -i $d/$n.png"; n=$((n+1)); done
cols=3; lay=""; for ((i=0;i<n;i++)); do x=$((i%cols)); y=$((i/cols)); lx=""; ly=""; for ((k=0;k<x;k++)); do lx="${lx}w0+"; done; for ((k=0;k<y;k++)); do ly="${ly}h0+"; done; lay="$lay|${lx}0_${ly}0"; done
ffmpeg -v error -y $a -filter_complex "xstack=inputs=$n:layout=${lay:1}" $o
