import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright";

const url = process.env.PLATFORM_TEST_URL ?? "http://127.0.0.1:3000/";
const baseOptions = { viewport: { width: 1440, height: 900 } };

async function finishStartup(page) {
  await page.locator('video[aria-label="Website startup animation"]').waitFor();
  await page.locator("video").first().dispatchEvent("ended");
  await page.getByRole("heading", { name: "Select Your Cloud Console" }).waitFor();
  await page.getByRole("button", { name: /Continue/ }).first().click();
  await page.locator('iframe[title="PS5 cloud console connection"]').waitFor();
  await page.evaluate(() => window.postMessage({ type: "ps5-connection-complete" }, location.origin));
  await page.locator('video[aria-label="PS5 boot animation"]').waitFor();
  await page.locator("video").first().dispatchEvent("ended");
  await page.getByRole("heading", { name: "Welcome", exact: true }).waitFor();
}

async function browserPage(context, options = baseOptions, init, completeStartup = true) {
  const browser = await chromium.launch({ channel: process.env.PLATFORM_TEST_CHANNEL ?? "chrome" });
  context.after(() => browser.close());
  const page = await browser.newPage(options);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  context.after(() => assert.deepEqual(errors, []));
  await page.addInitScript(() => sessionStorage.setItem("ps5-online-queue-seconds-ps5", "15"));
  if (init) await page.addInitScript(init);
  await page.goto(url);
  if (completeStartup) await finishStartup(page);
  return page;
}

function tile(page, title) {
  return page.getByRole("region", { name: "Game selection" }).getByRole("button", { name: title, exact: true });
}

async function welcome(page) {
  await page.getByRole("heading", { name: "Welcome", exact: true }).waitFor();
  assert.equal(await tile(page, "Welcome").getAttribute("aria-pressed"), "true");
}

test("console startup finishes before exposing game navigation", async (context) => {
  const page = await browserPage(context, baseOptions, undefined, false);
  await page.locator('video[aria-label="Website startup animation"]').waitFor();
  assert.equal(await page.getByRole("region", { name: "Game selection" }).count(), 0);
  await finishStartup(page);
  assert.equal(await tile(page, "Welcome").getAttribute("aria-pressed"), "true");
  assert.equal(await tile(page, "STRADA - Passo Sera").count(), 1);
  assert.equal(await tile(page, "Highval").count(), 1);
});

test("Game Library contains the retained games", async (context) => {
  const page = await browserPage(context);
  await welcome(page);
  await tile(page, "Game Library").click();
  for (const title of [
    "STRADA - Passo Sera",
    "GTA Times Square",
    "GTA 6 Free Trial",
    "Hillbomb SF",
    "Forza Horizon 6",
    "Highval",
  ]) {
    await page.getByRole("article").filter({
      has: page.getByRole("heading", { name: title, exact: true }),
    }).waitFor();
  }
});

test("game tabs and welcome cards follow the requested order", async (context) => {
  const page = await browserPage(context);
  await welcome(page);
  const expectedTabs = [
    "STRADA - Passo Sera",
    "GTA Times Square",
    "GTA 6 Free Trial",
    "Hillbomb SF",
    "Forza Horizon 6",
    "Highval",
  ];
  const tabs = await page.getByRole("region", { name: "Game selection" })
    .getByRole("button")
    .allTextContents();
  assert.deepEqual(tabs.map((title) => title.trim()).filter((title) => expectedTabs.includes(title)), expectedTabs);
  const expectedCards = ["STRADA - Passo Sera", "GTA Times Square", "GTA 6 Free Trial", "Hillbomb SF", "Forza Horizon 6", "Highval"];
  const cards = (await page.locator("article h2").allTextContents())
    .map((title) => title.trim())
    .filter((title) => expectedCards.includes(title));
  assert.deepEqual(cards, expectedCards);
  const featuredCard = page.getByRole("article").filter({
    has: page.getByText("FEATURED GAME", { exact: true }),
  });
  await featuredCard.getByRole("heading", { name: "STRADA - Passo Sera", exact: true }).waitFor();
  for (const title of ["STRADA - Passo Sera", "GTA Times Square", "GTA 6 Free Trial"]) {
    const card = page.getByRole("article").filter({
      has: page.getByRole("heading", { name: title, exact: true }),
    });
    assert.equal(await card.locator('[class*="featureBadge"]').count(), 1, `${title} has a HOT badge`);
  }
  const freeTrialCard = page.getByRole("article").filter({
    has: page.getByRole("heading", { name: "GTA 6 Free Trial", exact: true }),
  });
  await freeTrialCard.getByText("Free Trial Version, Rockstar®", { exact: true }).waitFor();

  const highvalCard = page.getByRole("article").filter({
    has: page.getByRole("heading", { name: "Highval", exact: true }),
  });
  await highvalCard.getByRole("button", { name: "View game", exact: true }).click();
  assert.equal(await tile(page, "Highval").getAttribute("aria-pressed"), "true");
  await page.getByRole("button", { name: "Media", exact: true }).click();
  await page.getByRole("navigation", { name: "Game media" })
    .getByRole("button", { name: "Highval", exact: true }).click();
  await page.getByRole("button", { name: /Open screenshot 6:/ }).waitFor();
});

test("standalone game logos share rounded corners", async (context) => {
  const page = await browserPage(context);
  await welcome(page);
  const closeNotice = page.getByRole("button", { name: "Close notification" });
  if (await closeNotice.isVisible()) await closeNotice.click();

  const logos = ["STRADA - Passo Sera", "GTA Times Square", "Hillbomb SF", "Forza Horizon 6"];
  const radii = [];
  for (const title of logos) {
    await tile(page, title).click();
    const logo = page.getByRole("region", { name: title, exact: true })
      .locator('div[aria-hidden="true"]').first();
    await logo.waitFor({ state: "visible" });
    const radius = await logo.evaluate((element) => getComputedStyle(element).borderTopLeftRadius);
    assert.ok(Number.parseFloat(radius) > 0, `${title} has rounded artwork`);
    radii.push(radius);
  }
  assert.equal(new Set(radii).size, 1);
});

test("platform navigation, search, settings, library and media keep one top-level URL", async (context) => {
  const page = await browserPage(context);
  await welcome(page);
  assert.equal(await page.locator("iframe").count(), 0);
  const initialUrl = page.url();
  let navigations = 0;
  page.on("framenavigated", (frame) => { if (frame === page.mainFrame()) navigations++; });
  await tile(page, "Welcome").focus();
  await page.keyboard.press("ArrowRight");
  await page.getByRole("heading", { name: "STRADA - Passo Sera", exact: true }).waitFor();
  assert.equal(await tile(page, "STRADA - Passo Sera").getAttribute("aria-pressed"), "true");
  await page.keyboard.press("ArrowRight");
  await page.getByRole("heading", { name: "GTA Times Square", exact: true }).waitFor();
  await page.keyboard.press("ArrowRight");
  await page.getByRole("region", { name: "GTA 6 Free Trial home screen" }).getByRole("button", { name: "Play", exact: true }).waitFor();
  await page.keyboard.press("ArrowRight");
  await page.getByRole("heading", { name: "Hillbomb SF", exact: true }).waitFor();
  await page.keyboard.press("ArrowRight");
  await page.getByRole("heading", { name: "Forza Horizon 6", exact: true }).waitFor();
  await page.keyboard.press("ArrowRight");
  await page.getByRole("heading", { name: "Game Library", exact: true }).waitFor();
  const gtaCard = page.getByRole("article").filter({ has: page.getByRole("heading", { name: "GTA 6 Free Trial", exact: true }) });
  await gtaCard.getByRole("button", { name: "Add favorite" }).click();
  await page.getByRole("combobox", { name: "Filter library" }).selectOption("favorites");
  await page.getByRole("button", { name: "Remove favorite" }).waitFor();
  await page.getByRole("textbox", { name: "Search library" }).fill("unknown");
  await page.getByText("No games match this view.").waitFor();
  await page.getByRole("button", { name: "Search games" }).click();
  const search = page.getByRole("textbox", { name: "Search your games" });
  await search.fill("GTA 6");
  await search.press("ArrowDown");
  await page.keyboard.press("Enter");
  assert.equal(await tile(page, "GTA 6 Free Trial").getAttribute("aria-pressed"), "true");
  await page.getByRole("button", { name: "Settings", exact: true }).click();
  await page.getByRole("combobox", { name: "Animations" }).selectOption("reduce");
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Media", exact: true }).click();
  await page.getByRole("heading", { name: "GTA 6 Free Trial", exact: true }).waitFor();
  await page.getByRole("button", { name: /Open screenshot 1/ }).waitFor();

  await page.evaluate(() => {
    for (const id of ["welcome", "gta6-free-trial", "library", "welcome"]) {
      document.querySelector(`[data-tile="${id}"]`).click();
    }
  });
  await welcome(page);
  assert.equal(await page.locator("[data-active] img[src*='console-jason']").count(), 0);
  assert.match(await page.locator("header time").first().innerText(), /\d/);
  assert.equal(page.url(), initialUrl);
  assert.equal(navigations, 0);
  assert.equal(page.context().pages().length, 1);
});

test("full HOT badge overlaps the card at phone size and the layout fits", async (context) => {
  const page = await browserPage(context, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await welcome(page);
  const card = page.locator("article").filter({ has: page.getByText("FEATURED GAME", { exact: true }) });
  const geometry = await card.evaluate((element) => {
    const cardBox = element.getBoundingClientRect();
    const badge = element.querySelector("[class*='featureBadge']");
    const box = badge.getBoundingClientRect();
    return {
      overlap: (cardBox.top - box.top) / box.height,
      width: box.width,
      overflow: getComputedStyle(element).overflow,
      fits: document.documentElement.scrollWidth <= window.innerWidth,
    };
  });
  assert.ok(geometry.overlap >= 0.4 && geometry.overlap <= 0.65);
  assert.ok(geometry.width >= 72 && geometry.width <= 92);
  assert.equal(geometry.overflow, "visible");
  assert.ok(geometry.fits);
});

test("Play has no time limit and Home returns to the game selection", async (context) => {
  const page = await browserPage(context);
  await welcome(page);
  const initialUrl = page.url();
  await tile(page, "GTA 6 Free Trial").click();
  const gameHome = page.getByRole("region", { name: "GTA 6 Free Trial home screen" });
  assert.ok(await gameHome.getByText(/Pre-Installed/i).count());
  assert.equal(await gameHome.getByText(/5 Hour/i).count(), 0);
  assert.equal(await gameHome.getByText("Affiliation", { exact: true }).count(), 0);
  assert.equal(await gameHome.getByText("ESRB Mature 17+", { exact: true }).count(), 0);
  const play = gameHome.getByRole("button", { name: "Play", exact: true });
  const session = page.locator("iframe[title='GTA 6 Free Trial gameplay']");
  const runtime = session.contentFrame();

  async function launch() {
    await play.click();
    const compatibility = page.getByRole("dialog", { name: "GAME COMPATIBILITY" });
    await compatibility.getByRole("button", { name: "Continue", exact: true }).click();
    await runtime.getByRole("button", { name: "Home", exact: true }).waitFor();
    assert.equal(await session.count(), 1);
    assert.equal(page.url(), initialUrl);
  }

  await launch();
  assert.equal(await runtime.getByLabel("Free Trial Time Remaining").count(), 0);
  assert.equal(await page.evaluate(() => "__gtgtaFreeTrial" in window), false);
  assert.equal(await runtime.getByRole("dialog", { name: "Free Trial Ended" }).count(), 0);
  await runtime.locator("#game").waitFor();
  await runtime.getByRole("button", { name: "Home", exact: true }).click();
  await session.waitFor({ state: "detached" });
  assert.equal(await tile(page, "GTA 6 Free Trial").getAttribute("aria-pressed"), "true");
  assert.equal(page.url(), initialUrl);
});

test("Palmera Bay opens in a new tab without loading the local GTA mini-game", async (context) => {
  const page = await browserPage(context);
  await welcome(page);
  await tile(page, "GTA 6 Free Trial").click();
  await page.getByRole("region", { name: "GTA 6 Free Trial home screen" })
    .getByRole("button", { name: "Play", exact: true }).click();
  await page.getByRole("dialog", { name: "GAME COMPATIBILITY" })
    .getByRole("button", { name: "Continue", exact: true }).click();

  const session = page.locator("iframe[title='GTA 6 Free Trial gameplay']");
  const runtime = session.contentFrame();
  await runtime.locator("#game").waitFor();
  assert.equal(await runtime.getByLabel("Free Trial Time Remaining").count(), 0);
  assert.equal(await page.evaluate(() => "__gtgtaFreeTrial" in window), false);
  await runtime.getByRole("button", { name: "Home", exact: true }).waitFor();
  assert.equal(await runtime.locator("#stillwater, iframe").count(), 0);

  await runtime.locator("html").evaluate(() => {
    clearTimeout(loadingTimer);
    scene = "loading";
    downloadReady = true;
    launchReady = true;
    launchProgress = 100;
    returningFromIntro = true;
    downloadHud.setAttribute("data-resuming", "");
    downloadHud.setAttribute("data-complete", "");
    const start = downloadHud.querySelector(".download-start");
    start.hidden = false;
    start.querySelector(".button-label").textContent = "Continue";
  });
  const popupPromise = page.waitForEvent("popup");
  await runtime.locator(".download-start").click();
  const popup = await popupPromise;
  await popup.waitForURL("https://palmerabay.blametheprompt.com/stage-4/");
  assert.equal(await popup.evaluate(() => window.opener), null);
  assert.equal(await runtime.locator("#download-detail").innerText(), "GTA 6 Free Trial has been opened.");
});

test("a blocked Palmera Bay tab shows the existing retry message", async (context) => {
  const page = await browserPage(context);
  await page.goto(new URL("play/", page.url()).href);
  await page.locator("#game").waitFor();
  await page.evaluate(() => {
    clearTimeout(loadingTimer);
    scene = "loading";
    downloadReady = true;
    launchReady = true;
    launchProgress = 100;
    returningFromIntro = true;
    downloadHud.setAttribute("data-resuming", "");
    downloadHud.setAttribute("data-complete", "");
    downloadHud.querySelector(".download-start").hidden = false;
    window.open = () => null;
  });
  await page.locator(".download-start").click();
  await page.locator("#download-detail").getByText("Your browser blocked the new tab.", { exact: false }).waitFor();
  assert.equal((await page.locator(".download-start .button-label").innerText()).toLowerCase(), "retry");
});
