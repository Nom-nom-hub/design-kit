// Capture fresh Chromium previews of the four reviewed example builds.
// Run from examples/gallery: `node previews.mjs` (after `npm install`).
// Viewport screenshots only, clean default state, reduced motion on so no
// entrance animation is in flight. Output lands in previews/.

import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

const shots = [
  {
    name: "paper-spoon-1440.png",
    page: "../potluck/after/index.html",
    width: 1440,
    height: 900,
  },
  {
    name: "settle-1440.png",
    page: "../settle/index.html",
    width: 1440,
    height: 900,
  },
  {
    name: "updraft-1440.png",
    page: "../updraft/index.html",
    width: 1440,
    height: 900,
  },
  {
    name: "wren-390.png",
    page: "../wren/index.html",
    width: 390,
    height: 844,
  },
];

mkdirSync(resolve(here, "previews"), { recursive: true });
const browser = await chromium.launch({
  headless: true,
  args: ["--disable-gpu", "--disable-dev-shm-usage"],
});

for (const shot of shots) {
  const context = await browser.newContext({
    viewport: { width: shot.width, height: shot.height },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const url = pathToFileURL(resolve(here, shot.page)).href;
  await page.goto(url, { waitUntil: "load" });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(document.getAnimations().map((a) => a.finished.catch(() => {})));
    return true;
  });
  await page.waitForTimeout(500);
  const out = resolve(here, "previews", shot.name);
  await page.screenshot({ path: out, fullPage: false, animations: "disabled" });
  console.log(`previews/${shot.name} ${shot.width}x${shot.height}`);
  await context.close();
}

await browser.close();
