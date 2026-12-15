import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright";

// Set HORIZON_STANDARD on a machine with a regular WebGL 2 GPU.
const chromebook = !!process.env.HORIZON_CHROMEOS;
const cap = !chromebook && process.env.HORIZON_STANDARD ? 60 : 30;
test(`Forza Horizon 6 launches on demand, drives, pauses and exits at the ${cap} FPS cap`, async (t) => {
  const browser = await chromium.launch({ channel: "chrome" });
  t.after(() => browser.close());
  const context = await browser.newContext({
    viewport: { width: 1366, height: 768 },
    userAgent: chromebook ? "Mozilla/5.0 (X11; CrOS x86_64 16000.0.0) AppleWebKit/537.36 Chrome/140.0.0.0 Safari/537.36" : undefined,
  });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  const requests = [], errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("request", r => {
    if (r.url().endsWith("/horizon-remade/loading.mp4") || (new URL(r.url()).pathname.includes("/horizon-remade/") && !r.url().includes("/assets/horizon-remade/"))) requests.push(r.url());
  });
  page.on("websocket", ws => errors.push(ws.url()));
  page.on("response", r => {
    if (r.status() >= 400 && r.url().includes("/horizon-remade/")) errors.push(r.url());
  });
  await page.addInitScript(memory => {
    sessionStorage.setItem("ps5-online-queue-seconds-ps5", "15");
    Object.defineProperty(navigator, "deviceMemory", {value: memory});
  }, cap === 30 && !chromebook ? 4 : 8);
  await page.clock.install();
  await page.goto(process.env.PLATFORM_TEST_URL || "http://127.0.0.1:4180/");
  // Advance the unrelated startup videos and console connection in this test only.
  await page.locator("video").first().dispatchEvent("ended");
  await page.getByRole("button", {name:/Continue/}).first().click();
  await page.clock.fastForward(16000);
  await page.locator('iframe[title="PS5 cloud console connection"]').waitFor();
  await page.evaluate(() => window.postMessage({type:"ps5-connection-complete"}, location.origin));
  await page.locator("video").first().dispatchEvent("ended");
  const tile = page.locator('[data-tile="horizon-remade"]');
  await page.getByRole("heading", {name:"Welcome", exact:true}).waitFor();
  assert.equal(await page.locator('[data-tile][aria-pressed="true"]').getAttribute("data-tile"), "welcome");
  assert.equal(await page.locator('iframe[title$=" gameplay"]').count(), 0);
  assert.deepEqual(requests, []);
  assert.deepEqual(await page.locator("[data-tile]").evaluateAll(nodes => nodes.slice(0,6).map(n => n.dataset.tile)),
    ["welcome","gta-times-square","gta6-free-trial","hillbomb-sf","horizon-remade","among-us"]);
  await page.getByText("Open library", {exact:true}).click();
  await page.getByLabel("Search library").fill("Forza Horizon 6");
  const card = page.locator("article").filter({hasText:"Forza Horizon 6"});
  await card.getByText("Add favorite").click();
  await card.getByText("Remove favorite").waitFor();
  await tile.click();
  await page.getByText("Media", {exact:true}).first().click();
  const shots = page.locator('[aria-label^="Open screenshot"]');
  await shots.first().waitFor();
  assert.equal(await shots.count(), 7);
  await shots.evaluateAll(nodes => Promise.all(nodes.map(node => node.querySelector("img").decode())));
  await tile.click();
  assert.deepEqual(requests, []);
  await page.getByRole("button", {name:"Play",exact:true}).click();
  const dialog = page.getByRole("dialog", {name:"GAME COMPATIBILITY"});
  assert.ok((await dialog.innerText()).includes(cap + " FPS cap"));
  assert.deepEqual(requests, []);
  // Optionally stall a required model to exercise a full loop without
  // delaying a normal launch. Only the test accelerates video playback.
  const model = Promise.withResolvers();
  if (process.env.HORIZON_LOOP) {
    await page.route("**/models/ferrari-458/ferrari.glb", async route => {
      await model.promise;
      await route.continue();
    });
  }
  await dialog.getByRole("button", {name:"Continue"}).click();
  const frame = page.locator('iframe[title="Forza Horizon 6 gameplay"]');
  await frame.waitFor();
  const game = await (await frame.elementHandle()).contentFrame();
  const film = await game.locator("#loading video").elementHandle();
  await game.waitForFunction(() => document.querySelector("#loading video")?.currentTime > 0.1);
  assert.ok(await film.evaluate(v => v.loop && !v.paused && !v.muted && v.volume > 0 && !v.controls && v.inert));
  await game.waitForFunction(() => Number(document.querySelector(".load-bar")?.getAttribute("aria-valuenow")) > 0);
  const started = Date.now();
  const task = game.locator(".load-task");
  const bar = game.locator(".load-bar");
  assert.match(await task.innerText(), /island terrain/);
  assert.ok((await task.boundingBox()).x > await bar.evaluate(el => el.getBoundingClientRect().right));
  assert.ok(Number(await bar.getAttribute("aria-valuenow")) < 10);
  if (process.env.HORIZON_LOOP) {
    await film.evaluate(v => { v.playbackRate = 12; });
    await game.waitForFunction(() => document.querySelector("video").currentTime > 100, null, {timeout: 45000});
    await game.waitForFunction(() => document.querySelector("video").currentTime < 10);
    assert.ok(await film.evaluate(v => !v.paused && !v.ended));
    await game.locator('.load-bar[aria-valuenow="64"]').waitFor({timeout: 120000});
    assert.match(await task.innerText(), /cars and traffic/);
    model.resolve();
  }
  if (process.env.LOADING_PREVIEW) await page.screenshot({path: process.env.LOADING_PREVIEW});
  await game.waitForFunction(() => window.__game?.frame > 2, null, {timeout:120000});
  const elapsed = (Date.now() - started) / 1000;
  t.diagnostic("Loading duration in seconds: " + elapsed);
  assert.ok(elapsed >= 43);
  assert.ok(await film.evaluate(v => !v.isConnected && v.paused && !v.hasAttribute("src")));
  assert.equal(await game.locator(".title-logo .logo-word").innerText(), "Forza Horizon 6");
  assert.match(await game.title(), /^Forza Horizon 6 —/);
  assert.ok(await game.locator(".title-logo .logo-word").evaluate(el =>
    el.getBoundingClientRect().right <= innerWidth && el.offsetHeight < 1.5 * parseFloat(getComputedStyle(el).lineHeight)));
  assert.doesNotMatch(await game.locator("body").innerText(), /remade|a fan-made festival racer/i);
  assert.doesNotMatch(await game.title(), /remade/i);
  assert.equal(new URL(game.url()).searchParams.get("fps"), String(cap));
  assert.ok(requests.some(url => url.endsWith("ferrari.glb")));
  assert.ok(requests.some(url => url.includes("environment/surfaces/")));
  await game.locator("#game-canvas").focus();
  await page.keyboard.press("Enter");
  await game.waitForFunction(() => document.activeElement?.classList.contains("name-input"));
  await game.getByText("LET'S GO", {exact:true}).click();
  await game.waitForFunction(() => window.__game.state === "freeroam");
  await page.keyboard.down("w");
  await game.waitForFunction(() => window.__game.player.physics.speed > 1);
  await page.keyboard.down("a");
  await game.waitForFunction(() => Math.abs(window.__game.player.physics.input.steer) > 0.1);
  await page.keyboard.up("a");
  await page.keyboard.up("w");
  await page.keyboard.press("m");
  await game.waitForFunction(() => window.__game.worldMap.open);
  await page.keyboard.press("m");
  await game.waitForFunction(() => !window.__game.worldMap.open);
  await page.keyboard.press("p");
  await game.locator(".menu-brand").waitFor();
  assert.equal(await game.locator(".menu-brand").innerText(), "Forza Horizon 6");
  await page.keyboard.press("Escape");
  await game.locator(".menu-brand").waitFor({state:"detached"});
  const paused = await game.evaluate(() => {
    Object.defineProperty(document, "hidden", {value:true, configurable:true});
    document.dispatchEvent(new Event("visibilitychange"));
    return window.__game.frame;
  });
  await page.waitForTimeout(400);
  assert.equal(await game.evaluate(() => window.__game.frame), paused);
  // Feed one second of 144 Hz timestamps through the actual session limiter.
  const draws = await game.evaluate(() => {
    const g = window.__game;
    const setLoop = g.renderer.setAnimationLoop;
    const loop = g.loop;
    let tick, count = 0;
    g.renderer.setAnimationLoop = fn => { tick = fn; };
    g.loop = () => { count++; };
    delete document.hidden;
    document.dispatchEvent(new Event("visibilitychange"));
    for (let i = 0; i < 144; i++) tick(i * 1000 / 144);
    g.renderer.setAnimationLoop = setLoop;
    g.loop = loop;
    return count;
  });
  assert.equal(draws, cap);
  await game.evaluate(() => {
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await game.waitForFunction(n => window.__game.frame > n, paused);
  assert.equal(await game.evaluate(() => window.__game.renderScale), 1);
  assert.equal(await game.evaluate(() => window.__game._errs?.size ?? 0), 0);
  await page.getByRole("button", {name:"Home",exact:true}).click();
  await frame.waitFor({state:"detached"});
  assert.equal(await page.evaluate(async () => (await navigator.locks.query()).held.some(l => l.name === "horizon-remade")), false);
  assert.equal(await tile.getAttribute("aria-pressed"),"true");
  assert.deepEqual(errors, []);
});
