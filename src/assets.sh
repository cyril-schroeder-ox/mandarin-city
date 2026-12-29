#!/bin/sh
# Rebuild the subset fonts and icons in assets/ (needs: pip install fonttools brotli, and the reader checked out next to this repository;
# Noto Sans SC is fetched from the google/fonts repository).
set -e
cd "$(dirname "$0")"
A=../../mandarin-reader/src/assets/fonts
cat js/*.js data/about.txt data/dict.json data/dict2.json data/chars2.json data/pedia.json data/cards.json data/games.json data/radicals.json | python3 -c "import sys;print(''.join(sorted({c for c in sys.stdin.read() if ord(c)>0x2000 and not 0x1f000<ord(c)<0x20000}|set('‹，。！？：“”·–×−…—♥'))))" > /tmp/city-chars.txt
N=/tmp/city-noto.ttf
[ -f $N ] || curl -sSfL -o $N 'https://raw.githubusercontent.com/google/fonts/main/ofl/notosanssc/NotoSansSC%5Bwght%5D.ttf'
pyftsubset $N --text-file=/tmp/city-chars.txt --unicodes=U+0020-007E --output-file=/tmp/city-sub.ttf
fonttools varLib.instancer -q /tmp/city-sub.ttf wght=400:700 -o /tmp/city-lim.ttf
fonttools ttLib.woff2 compress -o assets/city.woff2 /tmp/city-lim.ttf
# Lettering of the street signs and handwritten notes: only the characters that need it.
python3 - <<'PY' > /tmp/city-signs.txt
import json
P=json.load(open('data/pedia.json'));print(''.join(sorted({c for s in P['signs'] for x in s[2] for c in ''.join(x[:1]+x[2:]) if ord(c)>0x2000}|set(P.get('hand','')))))
PY
for f in neon=zcoolqingkehuangyou/ZCOOLQingKeHuangYou plaque=mashanzheng/MaShanZheng cute=zcoolkuaile/ZCOOLKuaiLe serif=zcoolxiaowei/ZCOOLXiaoWei cloth=zhimangxing/ZhiMangXing; do
 n=${f%%=*};F=/tmp/city-$n.ttf;[ -f $F ] || curl -sSfL -o $F "https://raw.githubusercontent.com/google/fonts/main/ofl/${f#*=}-Regular.ttf"
 pyftsubset $F --text-file=/tmp/city-signs.txt --unicodes=U+0020-007E --flavor=woff2 --output-file=assets/$n.woff2;done
# Handwriting: also everything in the box of letters.
K=/tmp/city-kai.ttf;[ -f $K ] || curl -sSfL -o $K https://github.com/lxgw/LxgwWenKai/releases/download/v1.501/LXGWWenKai-Regular.ttf
cat /tmp/city-signs.txt js/49-letters.js > /tmp/city-hand.txt
pyftsubset $K --text-file=/tmp/city-hand.txt --unicodes=U+0020-007E --flavor=woff2 --output-file=assets/paper.woff2
pyftsubset $A/xing.woff2 --text=面馆福 --flavor=woff2 --output-file=assets/brush.woff2
node icons.mjs
