# përdorimi: bash build.sh films/02-mos-e-prek.js
set -e; cd "$(dirname "$0")"
[ -d node_modules ] || npm i --silent
cat lib.js "$1" > main.js
npx esbuild main.js --bundle --outfile=app.js --format=iife --log-level=warning
F=node_modules/@fontsource/fredoka/files
echo "<!doctype html><meta charset=utf-8><style>$(for w in 600 700; do echo "@font-face{font-family:Fredoka;font-weight:$w;src:url($F/fredoka-latin-$w-normal.woff2)}";done)</style><body><script src=app.js></script>">index.html
