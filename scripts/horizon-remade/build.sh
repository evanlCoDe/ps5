#!/bin/sh
set -eu
cd "$(dirname "$0")/../.."
root=$PWD
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
git init -q "$work"
cd "$work"
git fetch -q --depth=1 https://github.com/Henry-fan88/horizon-remade.git ec4ce49a8f781329d51ee14ea7fa8d4d2a42b5d4
git checkout -q --detach FETCH_HEAD
git apply "$root/scripts/horizon-remade/platform.patch"
npm ci --ignore-scripts --no-audit --no-fund
npm run build -- --base ./
cp LICENSE dist/
sed 's|(public/|(|g' THIRD_PARTY_NOTICES.md > dist/THIRD_PARTY_NOTICES.md
mkdir -p "$root/public/horizon-remade"
rsync -a --delete dist/ "$root/public/horizon-remade/"
node "$root/scripts/install-framegen.mjs" horizon-remade
