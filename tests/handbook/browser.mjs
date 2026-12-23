import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { preview } from 'astro';
import { chromium } from 'playwright';

const base = '/zilliz-writers-toolkit/';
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

  await page.getByRole('button', { name: 'Present', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Writer walkthrough' });
  await dialog.waitFor();
  await page.keyboard.press('ArrowRight');
  await dialog.locator('[data-frame="1"][aria-current="step"]').waitFor();
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });

  await page.locator('site-search [data-open-modal]').click();
  await page.locator('site-search input').fill('Terraform');
  const tools = 'workflows/cloud-tool-references';
  await page.locator(`site-search a[href*="/${tools}/"]`).first().click();
  await page.waitForURL(`**/${tools}/**`);
  assert.match(await page.locator('h1').innerText(), /Terraform/);
}

async function run(browser, origin, width) {
  const context = await browser.newContext({ baseURL: origin, viewport: { width, height: 900 } });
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
    navigator.clipboard.writeText = async (text) => { window.copiedMarkdown = text; };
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
