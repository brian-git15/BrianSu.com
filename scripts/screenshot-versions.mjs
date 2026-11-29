import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const base = process.env.BASE_URL || "http://127.0.0.1:4173";
const outDir = path.resolve("shots");

await mkdir(outDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
});

const pages = [
  { name: "v2-desktop", url: `${base}/`, clearStorage: true },
  { name: "v1-desktop", url: `${base}/v1`, clearStorage: true },
];

for (const pageDef of pages) {
  const page = await context.newPage();
  if (pageDef.clearStorage) {
    await page.addInitScript(() => localStorage.clear());
  }
  await page.goto(pageDef.url, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  const file = path.join(outDir, `${pageDef.name}.png`);
  await page.screenshot({ path: file, fullPage: false });
  console.log(`wrote ${file}`);
  await page.close();
}

// Mobile V2
const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
});
const page = await mobile.newPage();
await page.addInitScript(() => localStorage.clear());
await page.goto(`${base}/`, { waitUntil: "networkidle" });
await page.waitForTimeout(700);
const mobileFile = path.join(outDir, "v2-mobile.png");
await page.screenshot({ path: mobileFile, fullPage: false });
console.log(`wrote ${mobileFile}`);

await browser.close();
