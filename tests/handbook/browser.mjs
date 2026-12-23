import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { preview } from 'astro';
import { chromium } from 'playwright';
import { readerRoutes } from './reader-routes.mjs';
import { site } from './baseline.mjs';

const base = new URL(site).pathname;
const walkthrough = 'get-started/writer-walkthrough';

async function checkReader(page) {
  await page.goto(base);
  await page.locator(`main a[href="${base}${walkthrough}/"]`).first().click();
  await page.waitForURL(`**/${walkthrough}/`);
  const button = page.locator('[data-copy-md]');
  await button.click();
  await page.waitForFunction(() => window.copiedMarkdown);
  assert.equal(
    await page.evaluate(() => window.copiedMarkdown),
    await readFile(`dist/${walkthrough}.md`, 'utf8'),
    'Copy page should return the Markdown served for this guide',
  );

  // Follow the actual Pagefind results, including the new page and setup guide.
  for (const [query, slug] of [
    ['Promote shared guides', 'workflows/promote-shared-guides'],
    ['Terraform', 'workflows/cloud-tool-references'],
    ['zdoc-guides-writer', 'get-started/ai-agents'],
  ]) {
    await page.locator('site-search [data-open-modal]').click();
    await page.locator('site-search input').fill(query);
    await page.locator(`site-search a[href*="/${slug}/"]`).first().click();
    await page.waitForURL(`**/${slug}/**`);
    assert.equal(new URL(page.url()).pathname, base + slug + '/');
  }

  await page.goto(base + 'write/code-examples/');
  const example = page.locator('.switch-code');
  for (const block of await example.all()) {
    const first = block.getByRole('tab').first();
    await first.press('End');
    const code = await block.getByRole('tabpanel').locator('code').textContent();
    await block.locator('.copy-snippet').click();
    await page.waitForFunction((expected) => window.copiedMarkdown === expected, code);
  }
  await page.goto(base + 'write/images-and-screenshots/');
  const carousel = page.locator('[data-preview-tabs=carousel]');
  await carousel.getByRole('tab').last().click();
  const open = carousel.getByRole('button', { name: /Enlarge image/ });
  await open.click();
  await carousel.getByRole('dialog').waitFor();
  assert.ok(
    await carousel
      .getByRole('dialog')
      .locator('img')
      .evaluate((image) => image.naturalWidth > 0),
  );
  await page.keyboard.press('Escape');
  await carousel.getByRole('dialog').waitFor({ state: 'hidden' });
  assert.ok(await open.evaluate((button) => document.activeElement === button));

  await page.goto(base + 'workflows/troubleshooting/#api-and-sdk-references');
  await page.locator('#api-and-sdk-references[open]').waitFor();
  const input = page.locator('.ts-find input');
  await input.fill('TOC_TARGET_EXCEEDS_PAGE');
  await input.press('Enter');
  assert.match(await page.locator('.ts-match').innerText(), /TOC_TARGET_EXCEEDS_PAGE/);

  await page.goto(base + 'get-started/branches-and-prs/#image-offload-bot');
  await page.waitForURL('**/write/images-and-screenshots/#review-the-image-bots-changes');
  await page.goto(base + 'write/reuse-and-config/#block-level-channel-gating-nextchannel');
  await page.locator('#stage-edits-inside-a-live-page-nextchannel[open]').waitFor();
  await readerRoutes(page);
}

async function run(browser, origin, width) {
  const context = await browser.newContext({
    baseURL: origin,
    reducedMotion: 'reduce',
    colorScheme: width === 375 ? 'dark' : 'light',
    viewport: { width, height: 900 },
  });
  const page = await context.newPage();
  page.setDefaultTimeout(10_000);
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('response', (res) => {
    if (res.status() >= 400) errors.push(`${res.status()} ${res.url()}`);
  });
  // Keep CI independent of font servers and preserve the developer's clipboard.
  await context.route('**/*', (route) =>
    new URL(route.request().url()).origin === origin ? route.continue() : route.abort(),
  );
  await page.addInitScript(() => {
    navigator.clipboard.writeText = async (text) => {
      window.copiedMarkdown = text;
    };
  });

  try {
    await checkReader(page);
    assert.deepEqual(errors, []);
    console.log(`Reader checks passed at ${width}px`);
  } catch (error) {
    console.error(`${width}px at ${page.url()}`, errors);
    await page.screenshot({ path: `test-results/reader-${width}.png` });
    throw error;
  } finally {
    await context.close();
  }
}

const server = await preview({ server: { host: '127.0.0.1', port: 0 }, logLevel: 'error' });
let browser;
try {
  browser = await chromium.launch({ chromiumSandbox: process.platform === 'darwin' });
  for (const width of [1440, 375]) await run(browser, `http://127.0.0.1:${server.port}`, width);
} finally {
  await browser?.close();
  await server.stop();
}
