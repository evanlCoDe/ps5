import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../public/framegen/session.js", import.meta.url), "utf8")
  .replace(/import \{ createRT \} from .*;/, "")
  .replace("export function start", "function start")
  .replace("import.meta.url", "'https://localhost/'");

test("unsupported adapters fall back before downloading the model", async () => {
  const canvas = { width: 1366, height: 768 };
  const start = runInNewContext(source + "\nstart", {
    window: { addEventListener() {}, removeEventListener() {} },
    document: { createElement: () => ({ remove() {} }) },
    navigator: { gpu: { requestAdapter: async () => ({ features: new Set() }) } },
    AbortController,
  });
  const session = start(canvas);
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(session.stats.status, "unsupported");
  assert.equal(session.present(), false);
  session.stop();
  assert.deepEqual(canvas, { width: 1366, height: 768 });
});

async function simulate(interval, copyCost = 0) {
  let now = 1, allocations = 0;
  const gpu = {
    lost: new Promise(() => {}), destroy() {}, createTexture: () => ({}),
    createCommandEncoder: () => ({ copyTextureToTexture() {}, finish() {} }),
    queue: {
      copyExternalImageToTexture() { now += copyCost; },
      submit() {}, onSubmittedWorkDone: async () => {},
    },
  };
  const adapter = {
    features: new Set(["shader-f16"]),
    async requestDevice() { allocations++; return gpu; },
  };
  const start = runInNewContext(source + "\nstart", {
    window: { addEventListener() {}, removeEventListener() {} },
    document: { createElement: () => ({
      style: {}, remove() {},
      getContext: () => ({ configure() {}, unconfigure() {}, getCurrentTexture() {} }),
    }) },
    navigator: { gpu: { requestAdapter: async () => adapter } },
    performance: { now: () => now }, AbortController, URL, GPUTextureUsage: {},
    getComputedStyle: () => ({ zIndex: "0" }),
    fetch: async () => ({ ok: true, arrayBuffer() {}, json() {} }),
    createRT: async () => ({ prepPair() {}, runT() {} }),
  });
  const session = start({ width: 1366, height: 768, after() {} });
  const flush = () => new Promise(resolve => setImmediate(resolve));
  await flush();
  async function tick(ms) {
    now += ms;
    if (!session.present()) session.capture();
    await flush();
  }
  for (let i = 0; i < 25; i++) await tick(interval);
  return { tick, stats: session.stats, allocations };
}

test("native pacing avoids GPU allocations at 30 FPS and below 15 FPS", async () => {
  for (const interval of [1000 / 30, 80]) {
    const result = await simulate(interval);
    assert.equal(result.stats.status, "native pacing");
    assert.equal(result.allocations, 0);
  }
});

test("a slow canvas copy counts against the GPU budget", async () => {
  const { tick, stats } = await simulate(45, 36);
  await tick(45);
  await tick(45);
  assert.equal(stats.status, "GPU budget");
});

test("interpolation shuts down when presentation slows", async () => {
  const { tick, stats } = await simulate(45);
  for (let i = 0; i < 13; i++) await tick(50);
  assert.ok(stats.generated > 0);
  assert.equal(stats.status, "slower");
});
