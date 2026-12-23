import { readFile, writeFile } from 'node:fs/promises';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { pages, topicSets } from './catalog.mjs';

export function examples(markdown) {
  const samples = [];
  function visit(node) {
    if (node.type === 'code') {
      const { start, end } = node.position;
      samples.push({
        lang: node.lang,
        value: node.value,
        start: start.offset,
        end: end.offset,
        source: markdown.slice(start.offset, end.offset),
      });
    }
    node.children?.forEach(visit);
  }
  visit(fromMarkdown(markdown));
  return samples;
}

// Expressive Code renders a blank line as both a block boundary and a newline.
// starlight-llms-txt counts both. Only restore this known difference. The
// plugin still owns bundle membership, headings, prose, and links.
export function preserveExamples(bundle, expected, file) {
  const actual = examples(bundle);
  if (actual.length !== expected.length) {
    throw new Error(`${file} contains ${actual.length} code samples, expected ${expected.length}`);
  }
  for (let i = actual.length - 1; i >= 0; i--) {
    const { start, end, lang, value } = actual[i];
    const source = expected[i];
    if (lang === source.lang && value === source.value) continue;
    if (lang !== source.lang || value !== source.value.replace(/(?<=\n)\n/g, '\n\n')) {
      throw new Error(`${file} changed code sample ${i + 1} in ${source.slug ?? 'article'}`);
    }
    bundle = bundle.slice(0, start) + source.source + bundle.slice(end);
  }
  return bundle;
}

export async function checkBundles({ dir }) {
  const paths = pages.map(({ slug }) => slug);
  const samples = new Map();
  for (const slug of paths) {
    const article = await readFile(new URL(slug + '.md', dir), 'utf8');
    samples.set(
      slug,
      examples(article).map((block) => ({ ...block, slug })),
    );
  }
  const bundles = new Map([
    ['llms-full.txt', paths],
    ['llms-small.txt', paths],
  ]);
  for (const { label, paths } of topicSets) {
    bundles.set('_llms-txt/' + label.toLowerCase().replaceAll(' ', '-') + '.txt', paths);
  }
  for (const [file, slugs] of bundles) {
    const url = new URL(file, dir);
    const original = await readFile(url, 'utf8');
    const output = preserveExamples(
      original,
      slugs.flatMap((slug) => samples.get(slug)),
      file,
    );
    if (original !== output) await writeFile(url, output);
  }
}
