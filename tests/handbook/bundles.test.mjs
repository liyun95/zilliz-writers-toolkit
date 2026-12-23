import assert from 'node:assert/strict';
import test from 'node:test';
import { examples, preserveExamples } from '../../src/handbook/bundles.mjs';

const page = '````mdx\n<Feature>\n\n```js\nf()\n```\n\n</Feature>\n````\n';
const bundle = '# Page\n\n' + page + '\nKeep two blank lines.\n\n\nEnd.\n';

test('restore only duplicated blank lines within matching fences, including nested examples', () => {
  const doubled = bundle.replaceAll('>\n\n', '>\n\n\n').replace('```\n\n', '```\n\n\n');
  assert.equal(preserveExamples(doubled, examples(page), 'full'), bundle);
  assert.equal(preserveExamples(bundle, examples(page), 'full'), bundle);
});

test('missing examples, different languages and edited snippets fail the build', () => {
  for (const mutated of ['', page.replace('mdx', 'js'), page.replace('f()', 'g()')]) {
    assert.throws(() => preserveExamples(mutated, examples(page), 'bundle.txt'), /bundle\.txt/);
  }
});

test('samples nested in a procedure are checked too', () => {
  const instruction = '1. Run the example.\n\n   ```python\n   print(123)\n   ```\n';
  assert.equal(examples(instruction).length,1);
  assert.throws(() => preserveExamples(instruction.replace('123','456'),examples(instruction),'topic.txt'),/topic\.txt/);
});
