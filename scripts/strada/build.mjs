// From the extracted Leonxlnx/Strada 49c6e860c5370dbeac152e8b1a59f57cb88c219a
// run npm ci, npm run portable and npm run verify:portable before this script.
// Copy the resulting dist/ to public/strada/.
import { execFileSync } from "node:child_process";
import { copyFileSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const { buildPacks } = await import(pathToFileURL(resolve("tools/site-packs.mjs")).href);
const source = readFileSync("src/main.js", "utf8");
// Use upstream offline mode for private drives. Saved settings take precedence.
const solo = source.replace("new Duo(this,staging)", "new Duo(this,true)")
  .replace("frameLimit:0", 'frameLimit:new URLSearchParams(location.search).get("fps")==="30"?1:0');
if (!solo.includes("new Duo(this,true)") || !solo.includes('get("fps")')) {
  throw new Error("Unexpected STRADA source revision");
}
try {
  writeFileSync("src/main.js", solo);
  execFileSync("npm", ["run", "build"], { stdio: "inherit" });
} finally {
  writeFileSync("src/main.js", source);
}

const { manifest, content, markup } = await buildPacks("dist");
for (const [file, bytes] of content) writeFileSync("dist/" + file, bytes);
for (const file of Object.keys(manifest.files)) unlinkSync("dist/" + file);
const html = readFileSync("dist/index.html", "utf8");
writeFileSync("dist/index.html", html.replace("</head>", markup.join("\n") + "\n</head>"));
for (const file of ["LICENSE", "QR-LICENSE.txt", "THREE-LICENSE.txt"]) copyFileSync(file, "dist/" + file);
