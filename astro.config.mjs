import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLlmsTxt from 'starlight-llms-txt';

const SITE = 'https://liyun95.github.io';
const BASE = '/zilliz-writers-toolkit';

const sidebar = [
  {
    label: 'Get started',
    items: [
      { label: 'Docs architecture and routing map', slug: 'get-started/routing-map' },
      { label: 'Branches, PRs, and automation', slug: 'get-started/branches-and-prs' },
      { label: 'Work with AI agents', slug: 'get-started/ai-agents' },
    ],
  },
  {
    label: 'Workflows',
    items: [
      { label: 'Shared user guides', slug: 'workflows/shared-guides' },
      { label: 'Cloud-only user guides', slug: 'workflows/cloud-only-guides' },
      { label: 'Chinese user guides (zh-CN)', slug: 'workflows/chinese-guides' },
      { label: 'Sidebar navigation', slug: 'workflows/sidebar-navigation' },
      { label: 'Release channels and retirement', slug: 'workflows/release-channels' },
      { label: 'Troubleshooting', slug: 'workflows/troubleshooting' },
    ],
  },
  {
    label: 'Write',
    items: [
      { label: 'Markdown, front matter, and links', slug: 'write/markdown-and-links' },
      { label: 'Components and embeds', slug: 'write/components-and-embeds' },
      { label: 'Reuse, variables, and page.yaml', slug: 'write/reuse-and-config' },
      { label: 'Images and screenshots', slug: 'write/images-and-screenshots' },
    ],
  },
];
const pages = sidebar.flatMap(({ items }) => items);

export default defineConfig({
  site: SITE,
  base: BASE,
  integrations: [
    {
      name: 'handbook-links',
      hooks: {
        'astro:config:setup'({ config }) {
          // Bundles lose each page's directory, so resolve links before combining pages.
          config.markdown.processor.options.mdastPlugins.push(({ fileURL }) => {
            const slug = fileURL?.pathname.split('/content/docs/')[1]?.replace(/\.mdx?$/, '');
            if (!slug) return;
            const page = new URL(BASE + '/' + (slug === 'index' ? '' : slug + '/'), SITE);
            return {
              name: 'handbook-links',
              link(node) {
                if (!/^(?:\.\.?\/|#)/.test(node.url)) return;
                const url = new URL(node.url, page);
                return { ...node, url: url.pathname + url.search + url.hash };
              },
            };
          });
        },
      },
    },
    starlight({
      title: "Zilliz Writers' Toolkit",
      description:
        'Practical authoring, workflow, and troubleshooting handbook for technical writers and AI agents maintaining Zilliz Cloud user guides in zdoc.',
      customCss: ['./src/styles/custom.css'],
      components: {
        Header: './src/components/Header.astro',
        PageTitle: './src/components/PageTitle.astro',
      },
      social: [
        {
          icon: 'github',
          label: 'zdoc repository',
          href: 'https://github.com/zilliztech/zdoc',
        },
      ],
      plugins: [
        starlightLlmsTxt({
          projectName: "Zilliz Writers' Toolkit",
          description:
            'Authoritative handbook for technical writers and AI agents maintaining Zilliz Cloud shared guides, cloud-only guides, and Chinese localized guides in zdoc.',
          promote: ['index*', ...pages.map(({ slug }) => slug)],
          details: pages.map(({ label, slug }) => `- [${label}](${SITE}${BASE}/${slug}.md)`).join('\n'),
          minify: { note: false, whitespace: false },
          customSelectors: { all: ['.sl-anchor-link'] },
          customSets: [
            {
              label: 'Get started',
              description: 'Routing, PR checks, automatic Guides publication, Jenkins UAT and production approval.',
              paths: ['get-started/**'],
            },
            {
              label: 'Workflows',
              description:
                'Add a guide and its Git TOC entry in one PR, move a sidebar item, check Chinese compatibility, stage NEXT or review a Shared pin.',
              paths: ['workflows/**'],
            },
            {
              label: 'Write',
              description:
                'Markdown, front matter, links, MDX components (Supademo, Procedures, FeatureNote, CloudRegions), page.yaml, reuse directives, variables, images, and screenshot rules.',
              paths: ['write/**'],
            },
          ],
        }),
      ],
      sidebar,
    }),
  ],
});
