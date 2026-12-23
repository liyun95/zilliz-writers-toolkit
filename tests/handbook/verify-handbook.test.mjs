import assert from 'node:assert/strict';
import test from 'node:test';
import { verifyHandbook } from '../../scripts/verify-handbook.mjs';
import { site } from './baseline.mjs';

const baseline = {
  topNav: ['write/guide'],
  articles: ['write/guide'],
  oldAnchors: { 'write/guide': ['example'] },
  topics: { write: ['write/guide'] },
};
const base = new URL(site).pathname;
const topNav = `<nav class="zwt-top-nav"><a href="${base}write/guide/">Write</a></nav>`;
const sidebar = `<nav id="starlight__sidebar"><a href="${base}write/guide/">Guide</a>
  <a href="https://github.com/zilliztech/zdoc">zdoc</a></nav>`;
const sample = '[Create a resource](./create-a-resource)';
const guide = `# Guide\n\n## **Example**\n\n### Use \`code\`\n\n\`\`\`md\n${sample}\n\`\`\`\n`;
const full = `# Toolkit\n\nRead the guide.\n\n${guide}`;

// Build the smallest complete handbook in memory. No test writes to the real dist.
function fixture() {
  return new Map([
    ['index.html', `${topNav}<main><h1>Toolkit</h1><a href="write/guide/#example">Guide</a></main>`],
    ['write/guide/index.html', `${topNav}${sidebar}<main><h1>Guide</h1><h2 id="example">Example</h2>
      <h3>Use   <code>code</code></h3>
      <button data-copy-md data-md-href="${base}write/guide.md">Copy page</button>
      <img src="${base}example.png"></main>`],
    ['example.png', ''],
    ['write/guide.md', guide],
    ['llms.txt', `[Guide](${site}write/guide.md)
[Small](${site}llms-small.txt)
[Full](${site}llms-full.txt)
[Write](${site}_llms-txt/write.txt)`],
    ['llms-small.txt', full],
    ['llms-full.txt', full],
    ['_llms-txt/write.txt', guide],
    ['sitemap-index.xml', `<sitemapindex><sitemap><loc>${site}sitemap-0.xml</loc></sitemap></sitemapindex>`],
    ['sitemap-0.xml', `<urlset><url><loc>${site}</loc></url><url><loc>${site}write/guide/</loc></url></urlset>`],
  ]);
}

test('fenced links stay literal in Markdown, full exports and topic bundles', () => {
  const files = fixture();
  assert.deepEqual(verifyHandbook(files, baseline), []);
  for (const name of ['write/guide.md', 'llms-full.txt', 'llms-small.txt', '_llms-txt/write.txt']) {
    assert.ok(files.get(name).includes(sample));
  }
});

function expectError(files, source, target) {
  const errors = verifyHandbook(files, baseline);
  assert.ok(errors.some((message) => message.includes(source) && message.includes(target)), errors.join('\n'));
}

test('a bad cross-page fragment names the referring page and the target', () => {
  const files = fixture();
  files.set('index.html', files.get('index.html').replace('#example', '#missing'));
  expectError(files, 'index.html', 'write/guide/#missing');
});

for (const [label, nav] of [['top navigation', topNav], ['sidebar', sidebar]]) {
  test(`a missing ${label} is reported even if all pages still exist`, () => {
    const files = fixture();
    const file = 'write/guide/index.html';
    files.set(file, files.get(file).replace(nav, ''));
    expectError(files, file + ' ' + label, site + 'write/guide/');
  });
}

test('a missing export identifies the page with a broken Copy page button', () => {
  const files = fixture();
  files.delete('write/guide.md');
  expectError(files, 'write/guide/index.html', base + 'write/guide.md');
});

test('an existing image outside the Pages base is still unreachable', () => {
  const files = fixture();
  const file = 'write/guide/index.html';
  files.set(file, files.get(file).replace(base + 'example.png', '/example.png'));
  expectError(files, file, '/example.png');
});

test('a broken second srcset candidate is caught without a space after the comma', () => {
  const files = fixture();
  files.set('index.html', files.get('index.html') + '<img srcset="example.png 1x,/missing.png 2x">');
  expectError(files, 'index.html', '/missing.png');
});

test('Markdown links outside examples must resolve', () => {
  const files = fixture();
  files.set('write/guide.md', guide + '\n' + sample);
  expectError(files, 'write/guide.md', './create-a-resource');
});

test('an unlinked old section still has to work', () => {
  const files = fixture();
  files.set('index.html', topNav + '<main><h1>Toolkit</h1></main>');
  const file = 'write/guide/index.html';
  files.set(file, files.get(file).replace('id="example"', 'id="renamed"'));
  expectError(files, file, '#example');
});

test('duplicate fragment IDs are ambiguous', () => {
  const files = fixture();
  const file = 'write/guide/index.html';
  files.set(file, files.get(file) + '<div id="example"></div>');
  expectError(files, file, 'duplicate id="example"');
});

test('a topic bundle cannot silently include the wrong page', () => {
  const files = fixture();
  files.set('_llms-txt/write.txt', full);
  expectError(files, '_llms-txt/write.txt', 'Toolkit');
});

test('a correct title alone cannot replace an article body', () => {
  const files = fixture();
  files.set('write/guide.md', '# Guide\n');
  expectError(files, 'write/guide.md', 'empty article');
});

for (const file of ['write/guide.md', 'llms-full.txt', 'llms-small.txt', '_llms-txt/write.txt']) {
  test(`${file} cannot lose sections after the introduction`, () => {
    const files = fixture();
    files.set(file, files.get(file).replace(guide, '# Guide\n\nAn introduction.\n'));
    expectError(files, file, 'h2 Example');
  });
}

test('third-level sections are required even when the parent heading survives', () => {
  const files = fixture();
  files.set('write/guide.md', guide.replace('### Use `code`', 'Use code'));
  expectError(files, 'write/guide.md', 'h3 Use code');
});

test('an omitted index entry identifies the missing Markdown URL', () => {
  const files = fixture();
  files.set('llms.txt', files.get('llms.txt').split('\n').slice(1).join('\n'));
  expectError(files, 'llms.txt', 'write/guide.md');
});

test('a missing sitemap is reported by name', () => {
  const files = fixture();
  files.delete('sitemap-0.xml');
  expectError(files, 'sitemap-0.xml', 'missing file');
});

test('matching every heading without exporting the article text still fails', () => {
  const files = fixture();
  const outline = guide.split('\n').filter((line) => line.startsWith('#')).join('\n\n');
  files.set('write/guide.md', outline);
  files.set('llms-full.txt', full.replace(guide, outline));
  for (const file of ['write/guide.md', 'llms-full.txt']) expectError(files, file, 'empty article');
});

test('a retired article needs a destination and must stay out of search', () => {
  const files = fixture();
  const model = { ...baseline, retired: ['old'], oldAnchors: { ...baseline.oldAnchors, old: [] } };
  files.set('old/index.html','<meta name="robots" content="noindex"><main><h1>Old</h1></main>');
  files.set('old.md', '# Old\n\n[Guide](' + site + 'write/guide/)\n');
  assert.deepEqual(verifyHandbook(files,model),[]);
  files.set('old/index.html','<main data-pagefind-body><h1>Old</h1></main>');
  files.set('old.md','# Old\n\nSee elsewhere.\n');
  const errors = verifyHandbook(files,model).join('\n');
  assert.match(errors,/old\.md missing/);
  assert.match(errors,/old\/index\.html.*search/);
});

test('missing an instructional example or exposing an interactive control must fail', () => {
  const files = fixture();
  const model = { ...baseline, requiredText: {'write/guide':[sample]} };
  assert.deepEqual(verifyHandbook(files,model),[]);
  files.set('llms-full.txt', full.replace(sample,'Click to select'));
  assert.match(verifyHandbook(files,model).join('\n'),/llms-full\.txt.*Create a resource/);
  files.set('write/guide.md',guide + '\n<LegacyLinks slug="guide" />');
  assert.match(verifyHandbook(files,model).join('\n'),/write\/guide\.md.*component/);
});

test('a quick link in a compilation must point to the actual article', () => {
  const files = fixture();
  files.set('llms-small.txt',full + '\n[Find my issue](#example)\n');
  expectError(files,'llms-small.txt','fragment needs an article URL');
});
