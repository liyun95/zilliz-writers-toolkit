// A new teaching component needs readable output in the page export and the
// Starlight bundles. The MDX visitor only sees real elements, never code samples.
const supported = new Set([
  'HandbookIndex',
  'LegacyLinks',
  'GuideFlow',
  'ReleaseMap',
  'FeatureVisibility',
  'ClusterImpact',
  'SharedUpdateFlow',
  'ConsoleTransform',
  'GuideSources',
  'ChineseGuideFlow',
  'SidebarExample',
  'CodePreview',
  'Sample',
  'Templates',
  'ManualExample',
  'TransformExample',
  'CaptureSample',
  'ImageDemo',
  'ImageFlow',
  'FeatureTabs',
  'FeatureReport',
  'FeaturePreview',
  'ChannelTabs',
  'SplitPreview',
  'RedirectFlow',
  'QuickLookup',
  'PageCheck',
  'SourceFinder',
  'ReferenceRoute',
  'SdkLookup',
  'RestVisibility',
]);

export function checkComponent(node, path) {
  if (node.name && /^[A-Z]/.test(node.name) && !supported.has(node.name)) {
    throw new Error(`${path} uses <${node.name}> without a reviewed Markdown representation.`);
  }
}

export const readerControls = ['.sl-anchor-link', '[data-reader-only]', '[data-legacy-links]'];
