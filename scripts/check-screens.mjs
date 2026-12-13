// Screen check for the built site in dist/. Run after `npm run build` and `npm run render:nginx`,
// usually on X1-255 through `scripts/x1-run screens`.
//
//   node scripts/check-screens.mjs [output-directory]
//
// Serves dist/ with `vite preview`, applies the production Content-Security-Policy from
// nginx.generated.conf to every document, and checks the home page plus representative model pages
// in dark desktop, light desktop, and 390 px mobile viewports. Also tests timeline view toggle,
// cross-family comparison jump, and verifies zero console/CSP errors or horizontal overflow.
import { preview } from 'vite';
import { checkHome } from './check-home.mjs';
import { mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';

const outDir = process.argv[2] ?? 'screens';
mkdirSync(outDir, { recursive: true });

const csp = readFileSync('nginx.generated.conf', 'utf8').match(/Content-Security-Policy "([^"]+)"/)?.[1];
if (!csp) throw new Error('No Content-Security-Policy in nginx.generated.conf. Run `npm run render:nginx` first.');

const server = await preview({ preview: { host: '127.0.0.1', port: 0, headers: { 'Content-Security-Policy': csp } } });
const origin = new URL(server.resolvedUrls.local[0]).origin;

const VIEWS = [
  { name: 'desktop-dark', width: 1600, height: 1000, theme: 'dark' },
  { name: 'desktop-light', width: 1600, height: 1000, theme: 'light' },
  { name: 'phone-dark', width: 390, height: 900, theme: 'dark' },
];
const PAGES = [
  { name: 'home', path: '/' },
  { name: 'opus-5-5', path: '/models/claude-opus-5-5/' },
  { name: 'gemini-4-neon', path: '/models/gemini-4-neon/' },
  { name: 'qwen4-35b-a3b', path: '/models/qwen4-35b-a3b/' },
  { name: 'gemini-4-argon', path: '/models/gemini-4-argon/#availability-heading' },
  { name: 'gpt-6-luna', path: '/models/gpt-6-luna/' },
  { name: 'gpt-4o', path: '/models/gpt-4o/#availability-heading' },
  { name: 'gpt-6-3-astra', path: '/models/gpt-6-3-astra/' },
];

const failures = [];
let browser;
try {
  browser = await chromium.launch();
  await checkHome(browser, origin, csp, outDir);
  for (const view of VIEWS) {
    const context = await browser.newContext({ viewport: { width: view.width, height: view.height } });
    await context.addInitScript((theme) => localStorage.setItem('bn.theme', theme), view.theme);
    for (const page of PAGES) {
      const tab = await context.newPage();
      const errors = [];
      tab.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
      tab.on('pageerror', (error) => errors.push(String(error)));
      await tab.goto(origin + page.path, { waitUntil: 'networkidle' });
      await tab.evaluate(async () => {
        const visibleImgs = [...document.querySelectorAll('img')].filter(
          (img) => getComputedStyle(img).display !== 'none',
        );
        await Promise.all(visibleImgs.map((img) => img.decode().catch(() => {})));
      });

      const file = join(outDir, `${page.name}-${view.name}.png`);
      await tab.screenshot({ path: file, fullPage: true });
      const overflow = await tab.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      const brokenImgs = await tab.evaluate(() =>
        [...document.querySelectorAll('img')]
          .filter((img) => getComputedStyle(img).display !== 'none' && (!img.complete || img.naturalWidth === 0))
          .map((img) => img.getAttribute('src')),
      );

      // Verify interactive timeline unified/swimlane switch on desktop dark home
      if (page.name === 'home' && view.name === 'desktop-dark') {
        await tab.locator('.home-nav [data-view=timeline]').click();
        await tab.locator('label:has([name="timeline-mode"][value="unified"])').click();
        await tab.locator('.tl-unified-axis').waitFor({ state: 'attached' });
        await tab.locator('#timeline').scrollIntoViewIfNeeded();
        await tab.screenshot({ path: join(outDir, 'home-unified-timeline-dark.png'), fullPage: false });
        await tab.locator('label:has([name="timeline-mode"][value="lanes"])').click();
      }
      const label = `${page.name} ${view.name}`;
      if (errors.length) failures.push(`${label}: ${errors.length} console or CSP error(s): ${errors[0]}`);
      if (overflow > 0) failures.push(`${label}: page scrolls sideways by ${overflow} px`);
      if (brokenImgs.length) failures.push(`${label}: broken visible images: ${brokenImgs.join(', ')}`);
      console.log(`${errors.length || overflow > 0 || brokenImgs.length ? 'FAIL' : 'ok  '} ${label} -> ${file}`);
      await tab.close();
    }
    await context.close();
  }
} finally {
  await browser?.close();
  server.httpServer.close();
}

if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log(`Checked ${PAGES.length * VIEWS.length} views with the production CSP.`);
