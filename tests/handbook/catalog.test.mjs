import assert from 'node:assert/strict';
import test from 'node:test';
import { chapterFor, chapters, pages, topicSets } from '../../src/handbook/catalog.mjs';
import { articles, topics, topNav } from './baseline.mjs';

test('one article per slot in reading order, with stable public paths', () => {
  assert.deepEqual(
    chapters.map(({ items }) => items.length),
    [2, 5, 5, 5, 4],
  );
  assert.deepEqual(
    chapters.map(({ items }) => items[0].slug),
    topNav,
  );
  assert.deepEqual(
    pages.map(({ slug }) => slug),
    articles,
  );
  assert.equal(new Set(pages.map(({ slug }) => slug)).size, pages.length);
  assert.equal(chapterFor(''), undefined);
  assert.equal(chapterFor('get-started/branches-and-prs'), undefined);
});

test('chapter follows the task even when several chapters share a path prefix', () => {
  assert.equal(chapterFor('get-started/routing-map')?.label, 'Maintain user guides');
  assert.equal(chapterFor('workflows/release-status')?.label, 'Review and publish');
  assert.equal(chapterFor('workflows/reference-overview')?.label, 'Maintain API references');
});

test('topic bundles follow reading order and share the troubleshooting article', () => {
  for (const { label, paths } of topicSets) {
    assert.deepEqual(paths, topics[label.toLowerCase().replaceAll(' ', '-')]);
  }
  assert.equal(topicSets.length, Object.keys(topics).length);
});
