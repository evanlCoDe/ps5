import { execFileSync } from "node:child_process";
import {
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { extname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("../../", import.meta.url)));
const output = resolve(process.argv[2] ?? join(root, "out"));
const textExtensions = new Set([".css", ".html", ".js", ".json", ".svg", ".txt", ".webmanifest"]);
const mediaThreshold = 20 * 1024 * 1024;
const pageBudget = 900 * 1024 * 1024;
const stradaDataDirectories = ["models", "plates", "sound", "surface"];
const sourceBuild = readFileSync(join(root, "scripts/strada/build.mjs"), "utf8");
const stradaRevision = sourceBuild.match(/Leonxlnx\/Strada ([a-f0-9]{40})/)?.[1];

if (!stradaRevision) throw new Error("Could not determine the pinned STRADA revision");

function gitOutput(args) {
  return execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();
}

function githubRepository() {
  const configured = process.env.GITHUB_REPOSITORY;
  if (configured) return configured;

  const remote = gitOutput(["remote", "get-url", "origin"]);
  const match = remote.match(/github\.com[:/]([^/]+\/[^/]+?)(?:\.git)?$/);
  if (!match) throw new Error(`Could not determine GitHub repository from origin: ${remote}`);
  return match[1];
}

function githubRevision() {
  const configured = process.env.GITHUB_SHA;
  const revision = configured || gitOutput(["rev-parse", "HEAD"]);
  if (!/^[a-f0-9]{40}$/i.test(revision)) {
    throw new Error(`Expected a full Git commit SHA, received: ${revision}`);
  }
  return revision;
}

function listFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? listFiles(path) : [path];
  });
}

function externalizeStradaAssets() {
  const game = join(output, "strada");
  const assetDirectory = join(game, "assets");
  const bundles = readdirSync(assetDirectory).filter((file) => /^index-.*\.js$/.test(file));
  if (bundles.length !== 1) throw new Error("Expected one STRADA JavaScript bundle");

  const base = `https://raw.githubusercontent.com/Leonxlnx/Strada/${stradaRevision}/public/`;
  const bundlePath = join(assetDirectory, bundles[0]);
  let bundle = readFileSync(bundlePath, "utf8");

  for (const directory of stradaDataDirectories) {
    const localPath = `./${directory}/`;
    if (!bundle.includes(localPath)) {
      throw new Error(`STRADA bundle no longer contains the expected ${localPath} asset path`);
    }
    bundle = bundle.replaceAll(localPath, `${base}${directory}/`);
  }

  writeFileSync(bundlePath, bundle);
  const htmlPath = join(game, "index.html");
  const html = readFileSync(htmlPath, "utf8").replace(
    /((?:href|src)=["'])\.\/(models|plates|sound|surface)\/([^"']+)(["'])/g,
    (match, prefix, directory, file, suffix) => {
      if (directory === "models" && /^set-.*\.bin$/.test(file)) return match;
      return `${prefix}${base}${directory}/${file}${suffix}`;
    },
  );
  writeFileSync(htmlPath, html);

  for (const directory of stradaDataDirectories) {
    const dataDirectory = join(game, directory);
    for (const file of readdirSync(dataDirectory)) {
      if (directory === "models" && /^set-.*\.bin$/.test(file)) continue;
      rmSync(join(dataDirectory, file), { recursive: true });
    }
  }
  return base;
}

function externalizeLargeVideos() {
  const publicDirectory = join(root, "public");
  const sourceRepository = githubRepository();
  const sourceRevision = githubRevision();
  const base = `https://raw.githubusercontent.com/${sourceRepository}/${sourceRevision}/public/`;
  const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");
  const videos = listFiles(publicDirectory)
    .filter((file) => extname(file).toLowerCase() === ".mp4")
    .map((file) => ({ file, bytes: statSync(file).size, path: relative(publicDirectory, file).split(sep).join("/") }))
    .filter((video) => video.bytes > mediaThreshold);
  const textFiles = listFiles(output).filter((file) => textExtensions.has(extname(file).toLowerCase()));
  let totalExternalBytes = 0;

  for (const video of videos) {
    const outputFile = join(output, video.path);
    if (!statSync(outputFile).isFile()) throw new Error(`Expected exported video: ${video.path}`);
    const target = `${base}${video.path}`;
    const candidates = [
      basePath ? `${basePath}/${video.path}` : null,
      `../${video.path}`,
      `./${video.path}`,
      `/${video.path}`,
    ].filter(Boolean).sort((a, b) => b.length - a.length);
    const barePath = new RegExp(`(?<![\\/])${video.path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "g");
    const marker = `__PAGES_EXTERNAL_VIDEO_${videos.indexOf(video)}__`;
    let references = 0;

    for (const textFile of textFiles) {
      let text = readFileSync(textFile, "utf8");
      for (const candidate of candidates) {
        const count = text.split(candidate).length - 1;
        if (count > 0) {
          text = text.replaceAll(candidate, marker);
          references += count;
        }
      }
      const bareReferences = text.match(barePath)?.length ?? 0;
      if (bareReferences > 0) {
        text = text.replace(barePath, marker);
        references += bareReferences;
      }
      if (text.includes(marker)) {
        writeFileSync(textFile, text.replaceAll(marker, target));
      }
    }

    unlinkSync(outputFile);
    totalExternalBytes += video.bytes;
    console.log(`Externalized ${video.path} (${(video.bytes / 1024 / 1024).toFixed(1)} MiB, ${references} references)`);
  }

  return totalExternalBytes;
}

function outputSize(directory) {
  return listFiles(directory).reduce((total, file) => total + statSync(file).size, 0);
}

if (!statSync(output).isDirectory()) throw new Error(`Pages output directory does not exist: ${output}`);

const stradaBase = externalizeStradaAssets();
const videoBytes = externalizeLargeVideos();
const size = outputSize(output);
console.log(`STRADA data hosted at ${stradaBase}`);
console.log(`Pages artifact size: ${(size / 1024 / 1024).toFixed(1)} MiB`);
console.log(`Externalized video data: ${(videoBytes / 1024 / 1024).toFixed(1)} MiB`);
if (size > pageBudget) {
  throw new Error(`Pages artifact exceeds the 900 MiB budget: ${(size / 1024 / 1024).toFixed(1)} MiB`);
}
