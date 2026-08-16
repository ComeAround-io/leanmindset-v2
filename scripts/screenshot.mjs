import { chromium, devices } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1600, height: 1100 },
  deviceScaleFactor: 3,
});

await page.goto("http://localhost:5173", { waitUntil: "networkidle" });
await page.waitForSelector('[data-testid="iphone-screen"]');
await page.evaluate(() => {
  document.documentElement.style.setProperty("--iphone-scale", "1");
  return document.fonts.ready;
});
await page.getByRole("button", { name: "Train", exact: true }).click();
await page.waitForTimeout(300);
await page.getByRole("button", { name: "Start session" }).click();
await page.waitForTimeout(500);

const screen = page.locator('[data-testid="iphone-screen"]');
const box = await screen.boundingBox();
if (!box) throw new Error("Missing iPhone 15 screen");

await mkdir(path.join(root, "screenshots"), { recursive: true });
await screen.screenshot({
  path: path.join(root, "screenshots", "session-iphone-15.png"),
});
await page.screenshot({
  path: path.join(root, "screenshots", "session-device.png"),
});

console.log(
  `Screen logical: 393×852 | captured ${Math.round(box.width)}×${Math.round(box.height)} CSS px @3x = ${Math.round(box.width) * 3}×${Math.round(box.height) * 3} px`
);

const iphone = devices["iPhone 15"];
if (iphone) {
  const phonePage = await browser.newPage({
    ...iphone,
    viewport: { width: 393, height: 852 },
    deviceScaleFactor: 3,
  });
  await phonePage.goto("http://localhost:5173", { waitUntil: "networkidle" });
  await phonePage.evaluate(() => document.fonts.ready);
  await phonePage.getByRole("button", { name: "Train", exact: true }).click();
  await phonePage.getByRole("button", { name: "Start session" }).click();
  await phonePage.waitForTimeout(400);
  await phonePage.screenshot({
    path: path.join(root, "screenshots", "iphone-15-viewport.png"),
  });
}

await browser.close();
