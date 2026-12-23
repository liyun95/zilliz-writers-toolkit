import assert from 'node:assert/strict';
import test from 'node:test';
import { featureTable, splitTable } from '../../src/components/release-previews.mjs';

test('releasing and withdrawing A or B respects both manuals and views', () => {
  const { columns, rows } = featureTable();
  assert.deepEqual(columns, [
    'A stage', 'B stage', 'SaaS current', 'SaaS next', 'BYOC current', 'BYOC next',
  ]);
  assert.deepEqual(rows, [
    ['next', 'next', 'Neither', 'A and B', 'Neither', 'A'],
    ['current', 'next', 'A', 'A and B', 'A', 'A'],
    ['next', 'current', 'B', 'A and B', 'Neither', 'A'],
    ['current', 'current', 'A and B', 'A and B', 'A', 'A'],
  ]);
});

test('each split stage keeps the sidebar and old URL in sync', () => {
  const { columns, rows } = splitTable();
  assert.deepEqual(columns, [
    'Stage', 'Current sidebar', 'Next sidebar', 'Old URL in current', 'Old URL in next',
  ]);
  assert.deepEqual(rows, [
    ['Before', 'Manage settings', 'Manage settings', 'Opens', 'Opens'],
    ['Preview', 'Manage settings', 'Set defaults, Reset settings', 'Opens', '404'],
    ['Published', 'Set defaults, Reset settings', 'Set defaults, Reset settings', '404', '404'],
  ]);
});
