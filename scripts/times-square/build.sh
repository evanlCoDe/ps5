#!/bin/sh
set -eu
cd "$(dirname "$0")/../.."
root=$PWD
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
git init -q "$work"
cd "$work"
git fetch -q --depth=1 https://github.com/pattssun/GTA-Times-Square.git 46247fd70c84b1059c1e2bbf3e3291f36e0c8fdb
git checkout -q --detach FETCH_HEAD
git apply "$root/scripts/times-square/platform.patch"
cp "$root/scripts/times-square/package-lock.json" .
npm ci --ignore-scripts --no-audit --no-fund
node "$root/scripts/times-square/assets.mjs"
npm run build -- --base ./
mkdir -p "$root/public/times-square"
rsync -a --delete dist/ "$root/public/times-square/"
node "$root/scripts/install-framegen.mjs" times-square
