import assert from 'node:assert/strict';
import { site } from './baseline.mjs';

const base = new URL(site).pathname;
const source = 'get-started/routing-map/';
const cloud = 'workflows/cloud-only-guides/';
const chinese = 'workflows/chinese-guides/';
const toc = 'workflows/sidebar-navigation/';
const templates = 'write/reuse-and-config/';
const status = 'workflows/release-status/';
const channels = 'workflows/release-channels/';
const features = 'workflows/feature-based-releases/';
const help = 'workflows/troubleshooting/';
const references = 'workflows/reference-overview/';
const sdk = 'workflows/sdk-references/';

export async function readerRoutes(page) {
  const body = page.locator('.sl-markdown-content');
  async function follow(path, root = body) {
    const href = base + path;
    const fragment = href.split('#')[1];
    const samePage = href.split('#')[0] === new URL(page.url()).pathname;
    const direct = `a[href="${href}"]:visible`;
    const link = root.locator(
      samePage && fragment ? `${direct},a[href="#${fragment}"]:visible` : direct,
    );
    await link.first().click();
    await page.waitForURL((url) => url.pathname + url.hash === href);
    if (fragment) await page.locator('#' + fragment).waitFor();
  }

  async function start(path) {
    await page.goto(base);
    await follow(path, page.locator('.zwt-hub-grid'));
  }

  // Create a guide in two manuals and check navigation separately.
  await start(source);
  await follow(source + '#choose-a-source-for-a-new-guide');
  await follow(cloud + '#add-a-cloud-only-guide');
  await follow('write/markdown-and-links/#set-page-metadata');
  assert.match(await body.innerText(), /description: Create a resource/);
  await page.goBack();
  await follow(templates + '#cloud-only-guide-template');
  const cloudPanel = body.locator('#cloud-only-guide-template');
  assert.match(await cloudPanel.innerText(), /manual: guides\b[\s\S]*guides-byoc/);
  await page.reload();
  await cloudPanel.waitFor();
  await body.locator('#cloud-only-guide-tab').press('End');
  await body.locator('#chinese-guide-template').waitFor();
  await body.locator('#chinese-guide-tab').press('Home');
  await body.locator('#shared-guide-template').waitFor();
  await body.locator('#shared-guide-tab').press('ArrowRight');
  await follow(cloud + '#add-a-cloud-only-guide');
  await follow(toc + '#add-pages-and-groups');
  await follow(toc + '#how-sidebar-defaults-work');
  await follow(status + '#prepare-your-changes');
  await body.locator('#preview-your-changes').scrollIntoViewIfNeeded();

  // Approve a first translation, then decide when it should become visible.
  await start(source);
  await follow(chinese + '#translate-an-english-guide');
  await follow(chinese + '#add-a-chinese-guide');
  await follow(templates + '#chinese-guide-template');
  await body.locator('#chinese-guide-template').waitFor();
  await follow(chinese + '#add-a-chinese-guide');
  await follow(chinese + '#review-a-translation-pr');
  await body.locator('#approve-the-translation').scrollIntoViewIfNeeded();
  await follow(chinese + '#set-translation-visibility');
  const plan = body.locator('table').filter({ hasText: 'Release plan' });
  assert.equal(await plan.locator('tbody tr').count(), 3);
  await follow(status + '#check-publication-status');
  await follow(help + '#published-check');
  const check = body.locator('#published-check');
  for (const field of ['ts-kind', 'ts-choice', 'ts-build']) {
    await check
      .locator('.' + field + ' input')
      .first()
      .check();
  }
  assert.match(await check.locator('[data-result]:visible').innerText(), /Check page access/);
  await follow(chinese + '#set-translation-visibility', check);
  await page.waitForFunction(() => {
    const top = document.getElementById('set-translation-visibility')?.getBoundingClientRect().top;
    return top >= 56 && top < 350;
  });

  // Preview both, release A alone, withdraw A, then verify the two other pairs.
  await start(features);
  await body.locator('#review-the-impact-before-release').scrollIntoViewIfNeeded();
  assert.match(await body.locator('.ft-report').innerText(), /source\.md[\s\S]*toc\/en/);
  const demo = body.locator('[data-feature-preview]');
  const choose = (index, value) =>
    demo.locator('fieldset').nth(index).locator('input').nth(value).check();
  for (const [a, b] of [
    [0, 0],
    [1, 0],
    [0, 0],
    [0, 1],
    [1, 1],
  ]) {
    await choose(0, a);
    await choose(1, b);
    for (const manual of [0, 1]) {
      await choose(2, manual);
      for (const view of [0, 1]) {
        const col = demo.locator('.ft-col').nth(view);
        assert.equal(await col.locator('[data-item=a]:visible').count(), view || a ? 2 : 0);
        assert.equal(await col.locator('[data-item=b]:visible').count(), !manual && (view || b) ? 1 : 0);
      }
    }
  }
  await follow(status + '#check-publication-status');

  // Release one page within a preview group, then explore a split and a redirect.
  await start(toc);
  await follow(toc + '#how-sidebar-defaults-work');
  await follow(channels + '#preview-and-publish-a-page-or-group');
  const rc = body.locator('.rc-tabs');
  for (const index of [1, 0]) {
    await rc.getByRole('tab').nth(index).click();
    const [preview, published] = await rc.getByRole('tabpanel').locator('pre').allInnerTexts();
    assert.match(preview, /channel: next/);
    assert.doesNotMatch(published, /channel: next/);
  }
  for (const [index, urls] of [
    ['Opens', 'Opens'],
    ['Opens', '404'],
    ['404', '404'],
  ].entries()) {
    await body.locator('input[name=split-stage]').nth(index).check();
    assert.deepEqual(await body.locator('.rc-url strong').allTextContents(), urls);
  }
  await follow(toc + '#move-or-reorder-a-page');
  await page.goBack();
  await follow(status + '#check-publication-status');

  // Find the generated SDK method, then follow the upstream change to UAT.
  async function findManual(index, path) {
    await start(references);
    await body.locator('.ref-control label span').nth(index).click();
    await follow(path, body.locator('.ref-panel:visible'));
  }
  await findManual(0, sdk + '#find-the-source-for-an-sdk-method');
  for (const choice of await body.locator('.ref-control label span').all()) {
    await choice.click();
    assert.match(
      await body.locator('.ref-panel:visible a').first().getAttribute('href'),
      /API_Reference\//,
    );
  }
  await body.locator('#edit-a-shared-method').scrollIntoViewIfNeeded();
  await follow(sdk + '#verify-an-upstream-update');
  assert.deepEqual(await body.locator('table').last().locator('th').allTextContents(), [
    'Stage',
    'current',
    'next',
  ]);
  await follow(references + '#follow-a-reference-update');
  await page.goBack();
  await follow(references + '#check-the-generated-result');

  // Each tool has its own source. The status instructions and return path are shared.
  for (const [i, id] of ['zilliz-cli', 'terraform-provider', 'zilliz-cloud-sdk'].entries()) {
    await findManual(i + 2, 'workflows/cloud-tool-references/#' + id);
    const note = body.locator('aside').filter({ hasText: 'After any CLI' });
    await follow(references + '#check-the-generated-result', note);
    const matrix = body.locator('table').filter({ hasText: 'Expected visibility' });
    assert.match(await matrix.innerText(), /Verified in preview[\s\S]*Live/);
    await follow(help + '#published-check');
    await check.locator('.ts-kind input').last().check();
    await follow(references + '#check-the-generated-result', check.locator('[data-result=reference]'));
  }

  await findManual(1, 'workflows/rest-reference/#locate-the-operation');
  await body.locator('#preserve-translations-and-stable-urls').scrollIntoViewIfNeeded();
  for (const choice of await body.locator('.ref-control label span').all()) {
    await choice.click();
    assert.match(await body.locator('.ref-panel:visible').innerText(), /displayMode/);
  }
  await start('workflows/shared-guides/');
  assert.deepEqual(await body.locator('.revision-flow .head span').allTextContents(), [
    'current',
    'next',
  ]);
  await follow('workflows/promote-shared-guides/#when-to-promote-a-shared-guide');
  await body.locator('#preview-the-promotion').scrollIntoViewIfNeeded();
  assert.match(await body.locator('.promotion-sample').innerText(), /preview-only/);
}
