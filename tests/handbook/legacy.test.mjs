import assert from 'node:assert/strict';
import { test } from 'node:test';
import { legacyLinksFor, legacySlug, branchGuide } from '../../src/handbook/legacy-links.mjs';
import { articles, oldAnchors, site } from './baseline.mjs';

const base = new URL(site).pathname;
const retained = new Set([
  '#explore-the-toolkit',
  'workflows/reference-overview#hand-authored-landing-pages',
  'workflows/sdk-references#configure-manualyaml',
  'workflows/troubleshooting#api-and-sdk-references',
  'workflows/release-channels#stage-edits-inside-a-live-page-nextchannel',
]);
const aliases = Object.keys(oldAnchors).flatMap((slug) =>
  legacyLinksFor(slug, base).map((entry) => ({ ...entry, slug })),
);

test('each published fragment still has exactly one owner', () => {
  const published = Object.entries(oldAnchors).flatMap(([slug, ids]) => ids.map((id) => slug + '#' + id));
  const fallbacks = aliases.map(({ slug, id }) => slug + '#' + id);
  assert.equal(published.length, 140);
  assert.deepEqual([...retained, ...fallbacks].sort(), published.sort());
  assert.deepEqual(legacyLinksFor('constructor', base), []);
  assert.deepEqual(legacyLinksFor('write/code-examples', base), []);
  assert.deepEqual(legacyLinksFor('workflows/promote-shared-guides', base), []);
});

test('automatic links go directly to a final handbook location under the configured base', () => {
  const slugs = new Set(['', ...articles]);
  slugs.delete(legacySlug);
  const sources = new Set(aliases.map(({ slug, id }) => slug + '#' + id));
  let local = 0;
  let crossPage = 0;
  for (const { slug, href, label } of aliases.filter((entry) => entry.href)) {
    assert.ok(label.trim());
    assert.ok(href.startsWith(base), href);
    const url = new URL(href, site);
    const targetSlug = url.pathname.slice(base.length).replace(/\/$/, '');
    assert.ok(slugs.has(targetSlug), href);
    assert.equal(url.search, '', href);
    assert.ok(!sources.has(targetSlug + url.hash), `Redirect chain at ${href}`);
    if (slug === targetSlug) local++;
    else crossPage++;
  }
  assert.deepEqual({ local, crossPage }, { local: 98, crossPage: 28 });
});

test('related tasks resolve by page, including when hosted on another base', () => {
  const targets = [
    [
      'workflows/shared-guides',
      'sync-upstream-milvus-updates-and-promote-to-production',
      '/docs/workflows/promote-shared-guides/#when-to-promote-a-shared-guide',
    ],
    [
      'workflows/sdk-references',
      'sync-upstream-updates-and-promote-to-production',
      '/docs/workflows/sdk-references/#verify-an-upstream-update',
    ],
    ['', 'use-with-your-ai-agent', '/docs/get-started/ai-agents/#work-with-an-ai-agent-optional'],
    ['get-started/writer-walkthrough', 'saas-and-byoc-manuals', '/docs/get-started/documentation-overview/#how-is-the-documentation-organized'],
    ['write/components-and-embeds', 'component-quick-reference', '/docs/write/components-and-embeds/'],
    [
      'write/reuse-and-config',
      'cloud-only-english-guide',
      '/docs/write/reuse-and-config/#cloud-only-guide-template',
    ],
    [
      'write/reuse-and-config',
      'block-level-channel-gating-nextchannel',
      '/docs/workflows/release-channels/#stage-edits-inside-a-live-page-nextchannel',
    ],
    ['write/reuse-and-config', 'unknown', undefined],
  ];
  for (const [slug, id, expected] of targets) {
    const entry = legacyLinksFor(slug, '/docs').find((link) => link.id === id);
    assert.equal(entry?.href, expected, slug + '#' + id);
  }
});

test('split and retired topics give readers explicit choices without redirecting', () => {
  const choices = aliases.filter((entry) => !entry.href);
  assert.deepEqual(choices.map(({ id }) => id).sort(), [
    'automated-bots-you-will-encounter',
    'check-navigation-locally',
    'extra-sidebars',
    'inspect-the-source-locally',
    'know-when-to-stop',
    'product-names-and-forbidden-terms',
    'ship-before-milvus-merges-temporary-variant-snapshot',
    'trace-one-everyday-edit',
    'what-changed-for-writers',
  ]);
  for (const { message, links } of choices) {
    assert.ok(message.trim());
    assert.ok(links.length >= 2, message);
    for (const { href, label } of links) {
      assert.ok(label.trim());
      assert.ok(href.startsWith(base) || href.startsWith('https://github.com/zilliztech/zdoc/'), href);
    }
  }
  const names = choices.find(({ id }) => id === 'product-names-and-forbidden-terms');
  assert.ok(names.links.some(({ href }) =>
    href === 'https://github.com/zilliztech/zdoc/blob/master/config/guides/en/product-names.yaml',
  ));
});

test('the retired page points to publication and all four bot workflows', () => {
  assert.equal(legacySlug, 'get-started/branches-and-prs');
  assert.equal(legacyLinksFor(legacySlug, base).filter((link) => link.href).length, 9);
  const { primary, reviews } = branchGuide(base);
  assert.equal(primary.href, base + 'workflows/release-status/');
  assert.deepEqual(reviews.map(({ href }) => href), [
    base + 'workflows/shared-guides/#how-updates-from-milvus-reach-zilliz-cloud',
    base + 'write/images-and-screenshots/#review-the-image-bots-changes',
    base + 'workflows/chinese-guides/#review-a-translation-pr',
    base + 'workflows/reference-overview/#follow-a-reference-update',
  ]);
});
