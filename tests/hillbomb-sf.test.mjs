import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright";

// Set HILLBOMB_STANDARD on a machine with a regular WebGL 2 GPU.
const cap = process.env.HILLBOMB_STANDARD ? 60 : 30;
test(`Hillbomb SF launches on demand, drives, pauses and exits at the ${cap} FPS cap`, async (t) => {
  const browser = await chromium.launch({ channel: "chrome" });
  t.after(() => browser.close());
  const context = await browser.newContext({ viewport: { width: 1366, height: 768 } });
  const page = await context.newPage();
  const url = process.env.PLATFORM_TEST_URL || "http://127.0.0.1:4180/";
  const localOrigin = new URL(url).origin;
  const requests = [], errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("request", r => {
    const requestUrl = new URL(r.url());
    if (requestUrl.origin === localOrigin && requestUrl.pathname.includes("/hillbomb-sf/") &&
        !requestUrl.pathname.includes("/assets/hillbomb-sf/")) requests.push(r.url());
  });
  page.on("requestfailed", r => {
    if (r.url().includes("raw.githubusercontent.com/Aarymanv/hillbomb-sf/")) errors.push(r.url());
  });
  page.on("response", r => {
    if (r.status() >= 400 && r.url().includes("/hillbomb-sf/")) errors.push(r.url());
  });
  await page.addInitScript(memory => {
    sessionStorage.setItem("ps5-online-queue-seconds-ps5", "15");
    Object.defineProperty(navigator, "deviceMemory", {value: memory});
  }, cap === 30 ? 4 : 8);
  await page.goto(url);
  // Advance the unrelated startup videos and console connection in this test only.
  await page.locator("video").first().dispatchEvent("ended");
  await page.getByRole("button", {name:/Continue/}).first().click();
  await page.locator('iframe[title="PS5 cloud console connection"]').waitFor();
  await page.evaluate(() => window.postMessage({type:"ps5-connection-complete"}, location.origin));
  await page.locator("video").first().dispatchEvent("ended");
  const tile = page.locator('[data-tile="hillbomb-sf"]');
  await page.getByRole("heading", {name:"Welcome", exact:true}).waitFor();
  assert.equal(await page.locator('[data-tile][aria-pressed="true"]').getAttribute("data-tile"), "welcome");
  assert.equal(await page.locator('iframe[title$=" gameplay"]').count(), 0);
  assert.deepEqual(requests, []);
  await tile.click();
  await page.getByText("Media", {exact:true}).first().click();
  const shots = page.locator('[aria-label^="Open screenshot"]');
  await shots.first().waitFor();
  assert.equal(await shots.count(), 7);
  await tile.click();
  assert.deepEqual(requests, []);
  const boot = page.waitForRequest(/hillbomb-sf\/index\.html/);
  await page.getByRole("button", {name:"Play",exact:true}).click();
  await boot;
  const dialog = page.getByRole("dialog", {name:"GAME COMPATIBILITY"});
  assert.ok((await dialog.innerText()).includes(cap + " FPS cap"));
  assert.equal(await page.locator('iframe[title="Hillbomb SF gameplay"]').count(), 0);
  await dialog.getByRole("button", {name:"Continue"}).click();
  const frame = page.locator('iframe[title="Hillbomb SF gameplay"]');
  await frame.waitFor();
  const game = await (await frame.elementHandle()).contentFrame();
  await game.waitForFunction(() => window.__G && !document.querySelector("#boot"), null, {timeout:120000});
  assert.equal(await game.evaluate(() => window.platformEmbeddedSession.fps), cap);
  await game.locator('[data-mode="explore"]').click();
  await game.waitForFunction(() => window.__G.state === "play");
  const start = await game.evaluate(() => window.__G.player.pos.z);
  await page.keyboard.down("w");
  await game.waitForFunction(z => Math.abs(window.__G.player.pos.z - z) > 0.5, start);
  await page.keyboard.up("w");
  const paused = await game.evaluate(() => {
    Object.defineProperty(document, "hidden", {value:true, configurable:true});
    document.dispatchEvent(new Event("visibilitychange"));
    return [window.__G.time, window.__renderer.info.render.frame];
  });
  await page.waitForTimeout(400);
  assert.deepEqual(await game.evaluate(() => [window.__G.time, window.__renderer.info.render.frame]), paused);
  await game.evaluate(() => {
    delete document.hidden;
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await game.waitForFunction(t => window.__G.time > t, paused[0]);
  await page.getByRole("button", {name:"Home", exact:true}).click();
  await frame.waitFor({state:"detached"});
  assert.equal(await tile.getAttribute("aria-pressed"), "true");
  assert.equal(await page.evaluate(async () => (await navigator.locks.query()).held.some(l => l.name === "hillbomb-sf")), false);
  assert.deepEqual(errors, []);
});
