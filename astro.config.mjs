import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLlmsTxt from 'starlight-llms-txt';
import sitemap from '@astrojs/sitemap';
import { SITE, BASE, chapters, handbookPath, pages, topicSets } from './src/handbook/catalog.mjs';
import { checkBundles } from './src/handbook/bundles.mjs';
import { checkComponent, readerControls } from './src/handbook/components.mjs';
import { legacySlug } from './src/handbook/legacy-links.mjs';

export default defineConfig({
  site: SITE,
  base: BASE,
  integrations: [
    {
      name: 'handbook-links',
      hooks: {
        'astro:build:generated': checkBundles,
        'astro:config:setup'({ config }) {
          // Bundles lose each page's directory, so resolve links before combining pages.
          config.markdown.processor.options.mdastPlugins.push(({ fileURL }) => {
            const slug = fileURL?.pathname.split('/content/docs/')[1]?.replace(/\.mdx?$/, '');
            if (!slug) return;
            const page = new URL(BASE + '/' + (slug === 'index' ? '' : slug + '/'), SITE);
            return {
              name: 'handbook-links',
              mdxJsxFlowElement(node) {
                checkComponent(node, fileURL.pathname);
              },
              mdxJsxTextElement(node) {
                checkComponent(node, fileURL.pathname);
              },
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
    sitemap({
      filter: (page) => new URL(page).pathname.replace(/\/$/, '') !== handbookPath(legacySlug),
    }),
    starlight({
      title: "Zilliz Writers' Toolkit",
      description:
        'Practical authoring, workflow, and troubleshooting handbook for technical writers and AI agents maintaining Zilliz Cloud user guides and API and SDK references in zdoc.',
      customCss: [
        './src/styles/custom.css',
        './src/styles/publishing.css',
        './src/styles/troubleshooting.css',
        './src/styles/references.css',
      ],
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
          promote: ['index*', ...pages.map(({ slug }) => slug)],
          details: pages.map(({ label, slug }) => `- [${label}](${SITE}${BASE}/${slug}.md)`).join('\n'),
          minify: { note: false, details: false, whitespace: false },
          customSelectors: { all: readerControls, small: ['[data-extra-reading]'] },
          customSets: topicSets,
        }),
      ],
      sidebar: chapters.map(({ label, items }) => ({ label, items, collapsed: true })),
    }),
  ],
});
