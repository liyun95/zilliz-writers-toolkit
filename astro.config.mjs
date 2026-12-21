import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLlmsTxt from 'starlight-llms-txt';

const SITE = 'https://liyun95.github.io';
const BASE = '/zilliz-writers-toolkit';

export default defineConfig({
  site: SITE,
  base: BASE,
  integrations: [
    starlight({
      title: "Zilliz Writers' Toolkit",
      description:
        'Practical authoring, workflow, and troubleshooting handbook for technical writers and AI agents maintaining Zilliz Cloud user guides and API and SDK references in zdoc.',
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
            'Authoritative handbook for technical writers and AI agents maintaining Zilliz Cloud user guides and API and SDK references in zdoc.',
          promote: [
            'index*',
            'get-started/routing-map',
            'get-started/branches-and-prs',
            'get-started/ai-agents',
            'workflows/shared-guides',
            'workflows/cloud-only-guides',
            'workflows/chinese-guides',
            'workflows/sidebar-navigation',
            'workflows/reference-overview',
            'workflows/sdk-references',
            'workflows/rest-reference',
            'workflows/cloud-tool-references',
            'workflows/release-channels',
            'workflows/troubleshooting',
            'write/markdown-and-links',
            'write/components-and-embeds',
            'write/reuse-and-config',
            'write/images-and-screenshots',
          ],
          customSets: [
            {
              label: 'Get started',
              description: 'Documentation architecture, repository relationships, routing map, and PR/AI collaboration rules.',
              paths: ['get-started/**'],
            },
            {
              label: 'User guide workflows',
              description:
                'End-to-end workflows for shared user guides, cloud-only user guides, Chinese user guides (zh-CN), sidebar navigation, release channels, and troubleshooting.',
              paths: [
                'workflows/shared-guides',
                'workflows/cloud-only-guides',
                'workflows/chinese-guides',
                'workflows/sidebar-navigation',
                'workflows/release-channels',
                'workflows/troubleshooting',
              ],
            },
            {
              label: 'API and SDK reference workflows',
              description:
                'Architecture, ownership, and review workflows for Milvus SDK references (shared-docs), REST API OpenAPI fragments, Zilliz CLI, Terraform provider, and Zilliz Cloud SDK (zilliz-sdk).',
              paths: [
                'workflows/reference-overview',
                'workflows/sdk-references',
                'workflows/rest-reference',
                'workflows/cloud-tool-references',
                'workflows/troubleshooting',
              ],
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
      sidebar: [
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
            {
              label: 'User guides',
              items: [
                { label: 'Shared user guides', slug: 'workflows/shared-guides' },
                { label: 'Cloud-only user guides', slug: 'workflows/cloud-only-guides' },
                { label: 'Chinese user guides (zh-CN)', slug: 'workflows/chinese-guides' },
                { label: 'Sidebar navigation', slug: 'workflows/sidebar-navigation' },
              ],
            },
            {
              label: 'API and SDK references',
              items: [
                { label: 'Reference overview', slug: 'workflows/reference-overview' },
                { label: 'Milvus SDK references', slug: 'workflows/sdk-references' },
                { label: 'REST API reference', slug: 'workflows/rest-reference' },
                { label: 'CLI, Terraform, and Cloud SDK references', slug: 'workflows/cloud-tool-references' },
              ],
            },
            {
              label: 'Publishing and support',
              items: [
                { label: 'Release channels and retirement', slug: 'workflows/release-channels' },
                { label: 'Troubleshooting', slug: 'workflows/troubleshooting' },
              ],
            },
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
      ],
    }),
  ],
});
