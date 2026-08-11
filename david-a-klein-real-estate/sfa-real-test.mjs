import { chromium } from 'playwright';
const SHOTS = '/tmp/claude-1000/-workspaces-web-design/5a3d04c0-ffc5-4aeb-9af6-c1ea072758ef/scratchpad';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
await page.goto('http://localhost:8123/index.html');
await page.waitForSelector('#loader.is-hidden', { timeout: 30000 });
console.log('real frames: loader hidden after preload -> OK');

await page.mouse.wheel(0, 800);
await page.waitForTimeout(300);
await page.screenshot({ path: `${SHOTS}/real-enter.png` });

await page.mouse.wheel(0, 1500);
await page.waitForTimeout(300);
await page.screenshot({ path: `${SHOTS}/real-mid.png` });

await page.mouse.wheel(0, 2000);
await page.waitForTimeout(300);
await page.screenshot({ path: `${SHOTS}/real-late.png` });

const sectionTop = await page.evaluate(() => document.getElementById('frame-section').getBoundingClientRect().top);
console.log('section top after deep scroll:', sectionTop);

await browser.close();
