import test from 'node:test';
import assert from 'node:assert/strict';
import { renderMarkdown } from '../../src/handbook/markdown.mjs';
import { checkComponent } from '../../src/handbook/components.mjs';
import { site } from './baseline.mjs';

const page = new URL('write/code-examples/', site);

test('copy all panels, skip controls, and resolve links outside code only', () => {
  const text = renderMarkdown(
    `
    <div data-reader-only><button>Switch</button></div>
    <section><a href="../reuse-and-config/#cloud-only-guide-template">Configure</a></section>
    <section><pre><code class="language-mdx">&lt;UI&gt;Run&lt;/UI&gt;
[Create a resource](./create-a-resource)</code></pre></section>
    <div class="export-only"><strong>Current and next</strong></div>`,
    page,
  );
  assert.ok(text.includes('[Configure](' + site + 'write/reuse-and-config/#cloud-only-guide-template)'));
  assert.ok(text.includes('```mdx\n<UI>Run</UI>\n[Create a resource](./create-a-resource)\n```'));
  assert.ok(text.includes('Current and next'));
  assert.ok(!text.includes('Switch'));
});

test('rebuild code fences from highlighted lines, preserving indentation and blank lines', () => {
  const html = `<div class="expressive-code"><pre data-language="yaml"><code>
    <div class="ec-line"><div class="code"><span>publish:</span></div></div>
    <div class="ec-line"><div class="code">\n</div></div>
    <div class="ec-line"><div class="code"><span>  </span>- manual: guides</div></div>
    </code></pre><button>Copy</button></div>`;
  assert.equal(renderMarkdown(html, page).trim(), '```yaml\npublish:\n\n  - manual: guides\n```');
});

test('unknown article components are reported with the source path', () => {
  const file = '/docs/write/code-examples.mdx';
  assert.doesNotThrow(() => checkComponent({ name: 'CodePreview' }, file));
  assert.doesNotThrow(() => checkComponent({ name: 'details' }, file));
  assert.throws(() => checkComponent({ name: 'NewDemo' }, file), /code-examples\.mdx.*NewDemo/);
});

test('Copy page preserves a titled prompt', () => {
  const html = '<div class="expressive-code"><figcaption><span class="title">Check your setup</span></figcaption><pre data-language="text"><code>Check</code></pre></div>';
  assert.match(renderMarkdown(html, page), /```text title="Check your setup"\nCheck\n```/);
});
