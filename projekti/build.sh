# përdorimi: bash build.sh films/02-mos-e-prek.js
set -e; cd "$(dirname "$0")"
[ -d node_modules ] || npm i --silent
# filmi horizontal fillon me: // FORMAT 1920x1080
head -1 "$1" | sed -nE 's#^// FORMAT ([0-9]+)x([0-9]+).*#globalThis.FMT=[\1,\2];#p' > fmt.js
cat lib.js "$1" > main.js
npx esbuild main.js --bundle --outfile=app.js --format=iife --log-level=warning
F=node_modules/@fontsource/fredoka/files
echo "<!doctype html><meta charset=utf-8><style>$(for w in 600 700; do echo "@font-face{font-family:Fredoka;font-weight:$w;src:url($F/fredoka-latin-$w-normal.woff2)}";done)</style><body><script>$(cat fmt.js)</script><script src=app.js></script>">index.html
