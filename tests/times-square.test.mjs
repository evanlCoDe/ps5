import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright";

test("Times Square launches on demand, pauses, recovers and exits", async (t) => {
  const browser = await chromium.launch({ channel: "chrome" });
  t.after(() => browser.close());
  const context = await browser.newContext({ viewport: { width: 1366, height: 768 } });
  const page = await context.newPage();
  const requests = [], errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("request", r => {
    if (new URL(r.url()).pathname.includes("/times-square/") && !r.url().includes("/assets/times-square/")) requests.push(r.url());
  });
  page.on("response", r => {
    if (r.status() >= 400 && r.url().includes("/times-square/")) errors.push(r.url());
  });
  await page.addInitScript(() => {
    sessionStorage.setItem("ps5-online-queue-seconds-ps5", "15");
    Object.defineProperty(navigator, "deviceMemory", {value: 4});
  });
  await page.goto(process.env.PLATFORM_TEST_URL || "http://127.0.0.1:4180/");
  // Advance the unrelated startup videos and console connection in this test only.
  await page.locator("video").first().dispatchEvent("ended");
  await page.getByRole("button", {name:/Continue/}).first().click();
  await page.locator('iframe[title="PS5 cloud console connection"]').waitFor();
  await page.evaluate(() => window.postMessage({type:"ps5-connection-complete"}, location.origin));
  await page.locator("video").first().dispatchEvent("ended");
  const tile = page.locator('[data-tile="gta-times-square"]');
  await page.getByRole("heading", {name:"Welcome", exact:true}).waitFor();
  assert.equal(await page.locator('[data-tile][aria-pressed="true"]').getAttribute("data-tile"), "welcome");
  assert.equal(await page.locator('iframe[title$=" gameplay"]').count(), 0);
  assert.deepEqual(requests, []);
  assert.equal(await tile.locator('[class*="featureBadge"]').count(), 0);
  assert.deepEqual((await page.locator("[data-tile]").evaluateAll(nodes => nodes.map(n => n.dataset.tile))).slice(1,3), ["gta-times-square","gta6-free-trial"]);
  if (process.env.PREVIEW) await page.screenshot({path: process.env.PREVIEW});
  const cards = page.locator('article').filter({hasText: "View game"});
  await cards.first().waitFor();
  assert.equal(await cards.count(), 12);
  assert.equal(await cards.first().locator("h2").innerText(), "GTA Times Square");
  assert.equal(await cards.nth(1).locator("h2").innerText(), "GTA 6 Free Trial");
  for (const card of [cards.first(), cards.nth(1)]) {
    assert.equal(await card.locator('[class*="featureBadge"]').count(), 1);
  }
  if (process.env.DASHBOARD) {
    await page.waitForTimeout(650);
    await page.screenshot({path: process.env.DASHBOARD});
  }
  await cards.first().getByRole("button").click();
  assert.equal(await tile.getAttribute("aria-pressed"), "true");
  await page.getByText("Media", {exact:true}).first().click();
  await page.locator('[aria-label^="Open screenshot"]').first().waitFor();
  assert.equal(await page.locator('[aria-label^="Open screenshot"]').count(), 3);
  await tile.click();
  assert.deepEqual(requests, []);
  const play = page.getByRole("button", {name:"Play",exact:true});
  await play.click();
  const dialog = page.getByRole("dialog", {name:"GAME COMPATIBILITY"});
  await dialog.waitFor();
  assert.match(await dialog.innerText(), /30 FPS cap/);
  await dialog.getByRole("button", {name:"Close game compatibility"}).click();
  await play.click();
  assert.deepEqual(requests, []);
  await dialog.getByRole("button", {name:"Continue"}).click();
  const frame = page.locator('iframe[title="GTA Times Square gameplay"]');
  await frame.waitFor();
  const game = await (await frame.elementHandle()).contentFrame();
  await game.waitForFunction(() => window.__ready && window.__frames > 5, null, {timeout:90000});
  const info = await game.evaluate(() => window.__stats());
  assert.equal(info.state.phase, "roam");
  assert.equal(info.cap, 30);
  assert.equal(info.errors, 0);
  assert.ok(requests.some(url => url.includes("/assets/materials/")));
  assert.ok(!requests.some(url => url.includes("/assets/lite/")));
  await game.evaluate(() => {
    Object.defineProperty(document, "hidden", {value:true, configurable:true});
    document.dispatchEvent(new Event("visibilitychange"));
  });
  const paused = await game.evaluate(() => window.__frames);
  await page.waitForTimeout(350);
  assert.equal(await game.evaluate(() => window.__frames), paused);
  await game.evaluate(() => {
    delete document.hidden;
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await game.waitForFunction(n => window.__frames > n, paused);
  const other = await page.context().newPage();
  await other.goto(game.url());
  await other.waitForFunction(() => window.__fatal);
  assert.match(await other.evaluate(() => window.__fatal), /already open/);
  await other.close();
  await page.bringToFront();
  await game.evaluate(() => window.__G.renderer.forceContextLoss());
  await page.getByRole("button",{name:"Retry in Performance Mode"}).click();
  await frame.waitFor();
  const retry = await (await frame.elementHandle()).contentFrame();
  await retry.waitForFunction(() => window.__ready && window.__frames > 5, null, {timeout:90000});
  await retry.locator("#game").click();
  await retry.waitForFunction(() => document.pointerLockElement);
  await page.getByRole("button", {name:"Home",exact:true}).evaluate(button => button.click());
  await frame.waitFor({state:"detached"});
  assert.equal(await page.evaluate(() => document.pointerLockElement), null);
  assert.equal(await tile.getAttribute("aria-pressed"),"true");
  await page.locator('[data-tile="gta6-free-trial"]').click();
  assert.equal(await page.locator('[data-tile="gta6-free-trial"]').getAttribute("aria-pressed"),"true");
  assert.deepEqual(errors, []);
});
