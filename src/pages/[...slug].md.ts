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

export const GET: APIRoute = ({ props }) => {
  const { entry } = props;
  const header = [
    `# ${entry.data.title}`,
    entry.data.description ? `\n> ${entry.data.description}` : '',
    '',
  ].join('\n');

  const body = (entry.body ?? '')
    .replace(/^import\s+.+?from\s+['"][^'"]+['"];?\s*\n?/gm, '')
    .replace(/<[A-Z][A-Za-z0-9]*Diagram\s*\/>/g, '')
    .trim();
  const content = `${header}\n${body}\n`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
};
