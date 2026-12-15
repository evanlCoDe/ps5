// Keep the Pages export below 1 GB. Only public, unchanged data files come
// from the same revision as build.sh. All executable code stays on Pages.
import { readFileSync, readdirSync, writeFileSync, renameSync } from "node:fs";
import { join } from "node:path";
const [game, archive] = process.argv.slice(2);
const assets = join(game, "assets");
const revision = readFileSync(new URL("./build.sh", import.meta.url), "utf8")
  .match(/hillbomb-sf\.git ([a-f0-9]{40})/)[1];
const base = `https://raw.githubusercontent.com/Aarymanv/hillbomb-sf/${revision}/public/assets/`;
const bundles = readdirSync(assets).filter(name => /^main-.*\.js$/.test(name));
if (bundles.length !== 1) throw Error("Expected a single Hillbomb main bundle");
const bundle = join(assets, bundles[0]);
let code = readFileSync(bundle, "utf8");
function replace(pattern, count, replacement) {
  if (Array.from(code.matchAll(pattern)).length !== count) {
    throw Error("Review changed upstream asset references for " + pattern);
  }
  code = code.replace(pattern, replacement);
}
replace(/"\.\/assets\/(?=landmarks\/|peds\/|tex\/)/g, 9, '"' + base);
// The car model folder is chosen at runtime. Material and sky texture
// paths are template strings sharing a base with the local manifest.
replace(/"\.\/assets\/"(?=\+\(typeof location)/g, 1, JSON.stringify(base));
replace(/\b\w+\+(?=`(?:tex|hdri)\/)/g, 3, JSON.stringify(base) + "+");
writeFileSync(bundle, code);
for (const dir of ["cars", "landmarks", "peds", "tex", "hdri"]) {
  renameSync(join(assets, dir), join(archive, dir));
}
