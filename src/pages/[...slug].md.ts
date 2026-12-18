import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export async function getStaticPaths() {
  const docs = await getCollection('docs');
  return docs
    .filter((entry) => entry.id && entry.id !== 'index')
    .map((entry) => ({
      params: { slug: entry.id },
      props: { entry },
    }));
}

export const GET: APIRoute = ({ props, site }) => {
  const { entry } = props;
  const header = [
    `# ${entry.data.title}`,
    entry.data.description ? `\n> ${entry.data.description}` : '',
    '',
  ].join('\n');

  // Copy page also works outside the handbook. Keep example links like
  // ./faq-cluster intact and resolve sibling pages and section anchors.
  const page = new URL(`${import.meta.env.BASE_URL.replace(/\/$/, '')}/${entry.id}/`, site);
  const body: string = entry.body ?? '';
  const markdown = body
    .replace(/^import\s+.+?from\s+['"][^'"]+['"];?\s*\n?/gm, '')
    .replace(/<[A-Z][A-Za-z0-9]*Diagram\s*\/>/g, '')
    .replace(/\]\(((?:\.\.\/|#)[^\s)]+)\)/g, (_, href) => `](${new URL(href, page)})`)
    .trim();
  const content = `${header}\n${markdown}\n`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
};
