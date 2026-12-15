#!/bin/sh
set -eu
cd "$(dirname "$0")/../.."
root=$PWD
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
git init -q "$work"
cd "$work"
git fetch -q --depth=1 https://github.com/Aarymanv/hillbomb-sf.git 937d362243a56fd7aed001e36dc5051e1959a04d
git checkout -q --detach FETCH_HEAD
git apply "$root/scripts/hillbomb-sf/platform.patch"
cp "$root/scripts/hillbomb-sf/session.js" src/
npm ci --ignore-scripts --no-audit --no-fund
npm run build
sh "$root/scripts/hillbomb-sf/notices.sh"
mkdir large-assets
node "$root/scripts/hillbomb-sf/pages.mjs" dist large-assets
mkdir -p "$root/public/hillbomb-sf"
rsync -a --delete dist/ "$root/public/hillbomb-sf/"
node "$root/scripts/install-framegen.mjs" hillbomb-sf
