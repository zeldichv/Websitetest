// Usage: node screenshot.mjs <url> [label] [width]
// Full-page screenshot via Puppeteer. Width 390 or less is shot as a phone (touch, 2x pixels).
import puppeteer from 'puppeteer';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const [url = 'http://localhost:3000', label, w = '1440'] = process.argv.slice(2);
const width = Number(w);
const mobile = width <= 480;

const dir = path.join(root, 'temporary screenshots');
fs.mkdirSync(dir, { recursive: true });
let n = 1;
while (fs.readdirSync(dir).some(f => f.startsWith(`screenshot-${n}.`) || f.startsWith(`screenshot-${n}-`))) n++;
const out = path.join(dir, `screenshot-${n}${label ? '-' + label : ''}.png`);

const browser = await puppeteer.launch();
try {
  const page = await browser.newPage();
  await page.setViewport({ width, height: mobile ? 844 : 900, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile });
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
  await page.evaluate(() => document.fonts.ready);
  await new Promise(r => setTimeout(r, 2500)); // let load animations finish
  await page.screenshot({ path: out, fullPage: true });
} finally {
  await browser.close();
}
console.log(out);
