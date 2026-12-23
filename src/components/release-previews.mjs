// The live examples and their static tables use the same visibility rules.
export const views = /** @type {const} */ (['current', 'next']);
export const manuals = ['SaaS', 'BYOC'];
export const features = [
  { key: 'a', id: 'saved-views', title: 'Saved views', manuals },
  { key: 'b', id: 'export-settings', title: 'Export settings', manuals: ['SaaS'] },
];
export const featureStages = ['next', 'current'];

export function visibleFeatures(stages, manual, view) {
  return features
    .filter((feature) => feature.manuals.includes(manual))
    .filter(({ key }) => view === 'next' || stages[key] === 'current')
    .map(({ key }) => key);
}

export function featureLabel(keys) {
  return keys.map((key) => key.toUpperCase()).join(' and ') || 'Neither';
}

export function featureTable() {
  const combinations = featureStages.flatMap((b) => featureStages.map((a) => ({ a, b })));
  const results = manuals.flatMap((manual) => views.map((view) => ({ manual, view })));
  return {
    columns: ['A stage', 'B stage', ...results.map(({ manual, view }) => `${manual} ${view}`)],
    rows: combinations.map((stages) => [
      stages.a,
      stages.b,
      ...results.map(({ manual, view }) => featureLabel(visibleFeatures(stages, manual, view))),
    ]),
  };
}

export const original = { pages: ['Manage settings'], oldUrl: 'Opens' };
export const replacements = { pages: ['Set defaults', 'Reset settings'], oldUrl: '404' };
export const redirectNotice = 'The old URL returns 404 after removal until the redirect goes live.';

export const splitStages = [
  {
    label: 'Before',
    current: original,
    next: original,
    notice: 'Both views show the original page.',
  },
  {
    label: 'Preview',
    current: original,
    next: replacements,
    notice: 'Only next shows the two new pages. Current still shows the original.',
  },
  {
    label: 'Published',
    current: replacements,
    next: replacements,
    notice: 'Both views show the new pages. The old URL returns 404 until the redirect goes live.',
  },
];

export function splitTable() {
  return {
    columns: ['Stage', 'Current sidebar', 'Next sidebar', 'Old URL in current', 'Old URL in next'],
    rows: splitStages.map(({ label, current, next }) => [
      label,
      current.pages.join(', '),
      next.pages.join(', '),
      current.oldUrl,
      next.oldUrl,
    ]),
  };
}
