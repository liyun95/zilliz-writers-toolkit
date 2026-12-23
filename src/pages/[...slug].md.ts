import mdxServer from '@astrojs/mdx/server.js';
import type { APIRoute } from 'astro';
import { getCollection, render } from 'astro:content';
import { experimental_AstroContainer } from 'astro/container';
import { handbookPath } from '../handbook/catalog.mjs';
import { renderMarkdown } from '../handbook/markdown.mjs';

const container = await experimental_AstroContainer.create({
  renderers: [{ name: 'astro:jsx', ssr: mdxServer }],
});

export async function getStaticPaths() {
  const docs = await getCollection('docs');
  return docs
    .filter((entry) => entry.id && entry.id !== 'index')
    .map((entry) => ({
      params: { slug: entry.id },
      props: { entry },
    }));
}

export const GET: APIRoute = async (context) => {
  const { entry } = context.props;
  const page = new URL(handbookPath(entry.id + '/'), context.site);
  const { Content } = await render(entry);
  const html = await container.renderToString(Content, context);
  const markdown = renderMarkdown(html, page);
  const header = ['# ' + entry.data.title];
  if (entry.data.description) header.push('> ' + entry.data.description);

  return new Response([...header, markdown].join('\n\n'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
