export const SITE = 'https://liyun95.github.io';
export const BASE = '/zilliz-writers-toolkit';

export const chapters = [
  {
    label: 'Get started',
    description: 'Learn how the sites work and get ready for your first edit.',
    items: [
      { label: 'Understand Zilliz Cloud documentation', slug: 'get-started/documentation-overview' },
      { label: 'From source to publication', slug: 'get-started/writer-walkthrough' },
      { label: 'Prepare your workspace', slug: 'get-started/ai-agents' },
    ],
  },
  {
    label: 'Maintain user guides',
    description: 'Locate the source, change a guide, or update the sidebar.',
    items: [
      { label: 'Find the source files for a page', slug: 'get-started/routing-map' },
      { label: 'Maintain guides shared with Milvus', slug: 'workflows/shared-guides' },
      { label: 'Maintain Cloud-only guides', slug: 'workflows/cloud-only-guides' },
      { label: 'Chinese guides (zh-CN)', slug: 'workflows/chinese-guides' },
      { label: 'Organize pages in the sidebar', slug: 'workflows/sidebar-navigation' },
    ],
  },
  {
    label: 'Format and reuse content',
    description: 'Look up a component, a code example, or a reusable passage.',
    items: [
      { label: 'Markdown in Zilliz Cloud guides', slug: 'write/markdown-and-links' },
      { label: 'Add code examples', slug: 'write/code-examples' },
      { label: 'Add components and embeds', slug: 'write/components-and-embeds' },
      { label: 'Reuse content across pages and manuals', slug: 'write/reuse-and-config' },
      { label: 'Add images and screenshots', slug: 'write/images-and-screenshots' },
    ],
  },
  {
    label: 'Review and publish',
    description: 'Preview a guide, submit it for review, and verify the release.',
    items: [
      { label: 'Open a PR and track publication', slug: 'workflows/release-status' },
      { label: 'Promote shared guides', slug: 'workflows/promote-shared-guides' },
      { label: 'Release docs by feature', slug: 'workflows/feature-based-releases' },
      { label: 'Publish and retire pages', slug: 'workflows/release-channels' },
      { label: 'Troubleshooting', slug: 'workflows/troubleshooting' },
    ],
  },
  {
    label: 'Maintain API references',
    description: 'Trace an entry to its source and check the generated manual.',
    items: [
      { label: 'How reference docs are generated', slug: 'workflows/reference-overview' },
      { label: 'Milvus SDK references', slug: 'workflows/sdk-references' },
      { label: 'REST API reference', slug: 'workflows/rest-reference' },
      { label: 'CLI, Terraform, and Cloud SDK references', slug: 'workflows/cloud-tool-references' },
    ],
  },
];

export const pages = chapters.flatMap(({ items }) => items);

export function chapterFor(slug) {
  return chapters.find(({ items }) => items.some((page) => page.slug === slug));
}

export function handbookPath(path = '') {
  return `${BASE}/${path}`;
}

// Keep the public bundle names stable. Troubleshooting serves both kinds of updates.
const [start, guides, write, publish, references] = chapters;
const slugs = (chapter) => chapter.items.map(({ slug }) => slug);
export const topicSets = [
  { label: 'Get started', description: start.description, paths: slugs(start) },
  {
    label: 'User guide workflows',
    description: 'Locate the source, update guides and navigation, review a PR, and verify publication.',
    paths: [...slugs(guides), ...slugs(publish)],
  },
  {
    label: 'API and SDK reference workflows',
    description:
      'Trace SDK, REST, CLI, Terraform, and Cloud SDK updates from source through publication.',
    paths: ['workflows/troubleshooting', ...slugs(references)],
  },
  { label: 'Write', description: write.description, paths: slugs(write) },
];
