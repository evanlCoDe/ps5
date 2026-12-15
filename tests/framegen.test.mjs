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
