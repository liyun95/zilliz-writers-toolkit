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

  await page.goto(base + '#work-with-your-ai-agent');
  await page.waitForURL('**/get-started/ai-agents/#work-with-an-ai-agent-optional');
  await page.goto(base + 'get-started/ai-agents/#work-across-repositories');
  await page.locator('#cross-repository-skill[open]').waitFor();
  await page.goto(base + 'get-started/writer-walkthrough/#where-does-the-content-come-from');
  await page.waitForURL('**/get-started/documentation-overview/#where-does-the-content-come-from');
  await page.goto(base + 'get-started/branches-and-prs/#image-offload-bot');
  await page.waitForURL('**/write/images-and-screenshots/#review-the-image-bots-changes');
  await page.goto(base + 'write/reuse-and-config/#block-level-channel-gating-nextchannel');
  await page.locator('#stage-edits-inside-a-live-page-nextchannel[open]').waitFor();
  for (const [path, target] of [
    ['write/components-and-embeds/', 'example-procedure-panel-existing'],
    ['write/images-and-screenshots/', 'example-carousel-panel-cards'],
    ['workflows/sdk-references/', 'sdk-5'],
  ]) {
    await page.goto(base + path + '#' + target);
    await page.waitForFunction((id) => {
      const panel = document.getElementById(id);
      const rect = panel.getBoundingClientRect();
      return !panel.inert && rect.width > 0 && rect.left >= 0 && rect.right <= window.innerWidth + 1;
    }, target);
    await page.emulateMedia({ media: 'print' });
    const panels = page.locator('[data-preview-tabs] .panel, .ref-panel');
    for (const panel of await panels.all()) {
      assert.ok(await panel.isVisible(), 'Print should show every alternative in ' + path);
    }
    if (target === 'example-carousel-panel-cards') {
      const slides = page.locator('[data-preview-tabs="carousel"] .panel');
      assert.equal(await page.locator('[data-preview-tabs="carousel"] .playback').isVisible(), false);
      const positions = await slides.evaluateAll((elements) => elements.map((slide) => {
        const bounds = slide.getBoundingClientRect();
        const view = slide.closest('.viewport').getBoundingClientRect();
        return {
          top: bounds.top, bottom: bounds.bottom,
          inside: bounds.left >= view.left - 1 && bounds.right <= view.right + 1,
        };
      }));
      assert.ok(positions.length >= 2);
      for (const [index, slide] of positions.entries()) {
        assert.ok(slide.inside, 'Printed slide should fit the carousel width');
        if (index > 0) assert.ok(slide.top >= positions[index - 1].bottom - 1,
          'Printed slides should stack vertically');
      }
    }
    await page.emulateMedia({ media: 'screen' });
  }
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

async function checkWithoutScripts(browser, origin) {
  const page = await browser.newPage({
    baseURL: origin, javaScriptEnabled: false, viewport: {width: 320, height: 800},
  });
  try {
    await page.route('**/*', route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
    await page.goto(base + 'get-started/writer-walkthrough/#global-and-china-sites');
    await page.locator('#global-and-china-sites a').click();
    await page.waitForURL('**/get-started/documentation-overview/#where-is-zilliz-cloud-documentation-published');
    await page.goto(base + 'workflows/cloud-only-guides/');
    await page.locator('.manual-example input[value="paas"]').check();
    assert.equal(await page.locator('.manual-example li:visible').count(), 2);
    const templates = base + 'write/reuse-and-config/';
    await page.goto(templates + '#cloud-only-english-guide');
    await page.locator('#cloud-only-english-guide a').click();
    await page.waitForURL(templates + '#cloud-only-guide-template');
    for (const kind of ['cloud-only', 'shared', 'chinese']) {
      await page.goto(templates + '#' + kind + '-guide-template');
      const panel = page.locator('#' + kind + '-guide-template');
      const box = await panel.boundingBox();
      assert.ok(box && box.y >= 0 && box.y < 800, 'Template link should reveal ' + kind);
    }
  } finally {
    await page.close();
  }
}

const server = await preview({ server: { host: '127.0.0.1', port: 0 }, logLevel: 'error' });
let browser;
try {
  browser = await chromium.launch({ chromiumSandbox: process.platform === 'darwin' });
  const origin = `http://127.0.0.1:${server.port}`;
  await checkWithoutScripts(browser, origin);
  for (const width of [1440, 375]) await run(browser, origin, width);
} finally {
  await browser?.close();
  await server.stop();
}
