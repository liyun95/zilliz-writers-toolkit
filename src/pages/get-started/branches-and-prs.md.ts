import type { APIRoute } from 'astro';
import { branchGuide } from '../../handbook/legacy-links.mjs';

export const GET: APIRoute = ({ site }) => {
  const { title, summary, primary, reviews } = branchGuide(import.meta.env.BASE_URL);
  const link = ({ href, label }: typeof primary) => `[${label}](${new URL(href, site)})`;
  const markdown = [
    `# ${title}`,
    '',
    `${summary} ${link(primary)}.`,
    '',
    '## Review a bot’s changes',
    '',
    ...reviews.map((review) => '- ' + link(review)),
    '',
  ].join('\n');

  return new Response(markdown, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
