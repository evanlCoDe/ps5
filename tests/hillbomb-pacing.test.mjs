import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../scripts/hillbomb-sf/session.js", import.meta.url), "utf8");

for (const refresh of [60, 120, 144]) {
  test(`Hillbomb SF at ${refresh} Hz keeps identical simulation ticks at both caps`, () => {
    function drive(fps) {
      let tick, visibility;
      const document = { hidden: false, addEventListener: (_, fn) => { visibility = fn; } };
      const window = {};
      runInNewContext(source, {
        window, document, URLSearchParams, location: { search: "?fps=" + fps },
        navigator: { locks: { request: () => Promise.resolve() } },
        parent: { postMessage() {} }, addEventListener() {},
      });
      const session = window.platformEmbeddedSession;
      session.attachRenderer({
        domElement: { addEventListener() {} },
        setAnimationLoop(fn) { tick = fn; },
      });
      let draws = 0;
      const ticks = [];
      session.start((dt, draw) => {
        ticks.push(dt);
        if (draw) draws++;
      });
      for (let i = 0; i < refresh * 5; i++) tick(i * 1000 / refresh);
      assert.equal(draws, fps * 5);
      document.hidden = true;
      visibility();
      assert.equal(tick, null);
      document.hidden = false;
      visibility();
      tick(60000);
      assert.equal(ticks.at(-1), 0);
      return ticks;
    }
    assert.deepEqual(drive(30), drive(60));
  });
}
