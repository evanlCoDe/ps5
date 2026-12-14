import sharp from "sharp";
import { mkdir, readdir, copyFile } from "node:fs/promises";

const root = "public/assets";
await copyFile(new URL("../../public/assets/times-square/logo.webp", import.meta.url), root + "/ui/times-square-title.webp");
// Original lettering and geometric artwork replace all six photographic textures.
const signs = {
  eighth: ["NIGHT LINE", "#371959", "#ff6170"],
  "forty-second": ["MIDTOWN", "#102448", "#48e3db"],
  awning: ["42ND STREET  •  BAKERY", "#691629", "#ffca73"],
  "bakery-glass": ["COFFEE   /   BREAD", "#3d221d", "#ffd68a"],
  concourse: ["BUS TERMINAL", "#152935", "#94afbf"],
  "tower-bay": ["", "#162028", "#455667"],
};
for (const [name, [label, bg, accent]] of Object.entries(signs)) {
  const billboard = ["eighth", "forty-second"].includes(name);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="512">
    <rect width="1024" height="512" fill="${bg}"/>
    ${billboard ? `<circle cx="740" cy="195" r="180" fill="${accent}"/>` : ""}
    ${Array.from({length:32}, (_, i) => {
      const h = billboard ? 40 + (i * 73) % 195 : 500;
      return `<rect x="${32*i}" y="${512-h}" width="28" height="${h}" fill="${billboard ? "#101227" : accent}" opacity="${billboard ? 1 : 0.35}"/>`;
    }).join("")}
    <text x="512" y="300" font-family="sans-serif" font-weight="bold" text-anchor="middle" font-size="${label.length > 13 ? 70 : 116}" fill="white" stroke="${bg}" stroke-width="2">${label}</text>
  </svg>`;
  await sharp(Buffer.from(svg)).webp().toFile(root + "/world/port-authority/" + name + ".webp");
}
for (const file of await readdir(root + "/materials", { recursive: true })) {
  if (!/\.(jpg|png|webp)$/i.test(file)) continue;
  const dest = root + "/lite/" + file;
  await mkdir(dest.slice(0, dest.lastIndexOf("/")), {recursive:true});
  await sharp(root + "/materials/" + file).resize(512,512,{fit:"inside",withoutEnlargement:true}).toFile(dest);
}
await copyFile("CREDITS.md", "public/CREDITS.md");
await copyFile("LICENSE", "public/LICENSE.txt");
await copyFile("node_modules/three/LICENSE", "public/three-LICENSE.txt");
