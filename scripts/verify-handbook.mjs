import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';
import { load } from 'cheerio';
import { fromMarkdown } from 'mdast-util-from-markdown';
import parseSrcset from 'parse-srcset';
import * as baseline from '../tests/handbook/baseline.mjs';

const root = new URL(baseline.site);
const route = (slug) => slug ? slug + '/' : '';
const pageFile = (slug) => route(slug) + 'index.html';
const pageUrl = (slug) => root.href + route(slug);
const heading = (tag, text) => tag + ' ' + text.trim().replace(/\s+/g, ' ').normalize();

function readBuild(directory) {
  const files = new Map();
  for (const entry of readdirSync(directory, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const path = join(entry.parentPath, entry.name);
    const name = relative(directory, path).replaceAll('\\', '/');
    files.set(name, /\.(html|md|txt|xml|css)$/.test(name) ? readFileSync(path, 'utf8') : '');
  }
  return files;
}

function parsePage(html, file) {
  const $ = load(html);
  const url = new URL(file, root);
  function internalLinks(selector) {
    return $(`${selector} a[href]`).toArray()
      .map((el) => URL.parse(el.attribs.href, url))
      .filter((link) => link?.origin === root.origin)
      .map((link) => link.href);
  }
  const ids = $('[id]').map((_, el) => el.attribs.id).get();
  const links = [];
  for (const attr of ['href', 'src', 'poster', 'data-md-href']) {
    links.push(...$(`[${attr}]`).map((_, el) => el.attribs[attr]).get());
  }
  for (const el of $('[srcset]')) {
    for (const candidate of parseSrcset(el.attribs.srcset)) links.push(candidate.url);
  }
  return {
    title: $('main h1').first().text().trim(),
    outline: $('main h1, main h2, main h3').map((_, el) => heading(el.tagName, $(el).text())).get(),
    topNav: internalLinks('.zwt-top-nav'),
    sidebar: internalLinks('#starlight__sidebar'),
    ids: new Set(ids),
    duplicates: ids.filter((id, i) => ids.indexOf(id) !== i),
    links,
    copies: $('button[data-copy-md]').toArray().map((el) => el.attribs['data-md-href']),
  };
}

function markdownText(node) {
  return node.value ?? node.children?.map(markdownText).join('') ?? '';
}

function parseMarkdown(markdown) {
  const links = [];
  const headings = [];
  const empty = [];
  let pendingTitle;
  function visit(node) {
    // Code samples have no link or heading children, even when they contain Markdown.
    if (node.url !== undefined) links.push(node.url);
    node.children?.forEach(visit);
  }
  for (const block of fromMarkdown(markdown).children) {
    visit(block);
    if (block.type !== 'heading') {
      if (markdownText(block).trim()) pendingTitle = undefined;
      continue;
    }
    const title = markdownText(block);
    if (block.depth <= 3) headings.push(heading('h' + block.depth, title));
    if (block.depth === 1) {
      if (pendingTitle) empty.push(pendingTitle);
      pendingTitle = title;
    }
  }
  if (pendingTitle) empty.push(pendingTitle);
  return { links, headings, empty };
}

function checkLink(source, href, files, pages) {
  const url = URL.parse(href, new URL(source, root));
  if (!url) return 'invalid URL';
  if (url.hostname !== root.hostname) return;
  if (url.origin !== root.origin) return 'incorrect Pages origin';
  if (!url.pathname.startsWith(root.pathname)) return `outside ${root.pathname}`;
  let path, fragment;
  try {
    path = decodeURIComponent(url.pathname.slice(root.pathname.length));
    fragment = decodeURIComponent(url.hash.slice(1));
  } catch {
    return 'invalid URL encoding';
  }
  const target = files.has(path) ? path : pageFile(path.replace(/\/$/, ''));
  if (!files.has(target)) return 'missing file';
  if (fragment && pages.has(target) && !pages.get(target).ids.has(fragment)) {
    return 'missing fragment';
  }
}

export function verifyHandbook(files, { articles, topNav, oldAnchors, topics } = baseline) {
  const errors = [];
  const pages = new Map();
  const current = ['', ...articles];
  const expectedPages = new Set([...current, ...Object.keys(oldAnchors)].map(pageFile));
  const markdown = articles.map((slug) => slug + '.md');
  const bundles = {
    'llms-small.txt': current,
    'llms-full.txt': current,
    ...Object.fromEntries(Object.entries(topics).map(([key, slugs]) => [`_llms-txt/${key}.txt`, slugs])),
  };

  function read(file) {
    if (!files.has(file)) errors.push(`${file} (missing file)`);
    return files.get(file) ?? '';
  }

  function compare(source, actual, expected) {
    const i = actual.findIndex((item, index) => item !== expected[index]);
    if (i < 0 && actual.length === expected.length) return;
    const pos = i < 0 ? actual.length : i;
    errors.push(`${source} [${pos + 1}] expected ${expected[pos] ?? 'end'}, got ${actual[pos] ?? 'end'}`);
  }

  function checkLinks(source, links) {
    for (const href of new Set(links)) {
      const problem = checkLink(source, href, files, pages);
      if (problem) errors.push(`${source} -> ${href} (${problem})`);
    }
  }

  const names = [...files.keys()];
  const routes = names.filter((name) => /(^|\/)index\.html$/.test(name));
  const exports = names.filter((name) => name.endsWith('.md'));
  compare('HTML routes', routes.sort(), [...expectedPages].sort());
  compare('Markdown exports', exports.sort(), markdown.toSorted());
  for (const file of expectedPages) {
    const page = parsePage(read(file), file);
    if (!page.title) errors.push(`${file} missing page title`);
    for (const id of page.duplicates) errors.push(`${file} duplicate id="${id}"`);
    pages.set(file, page);
  }
  for (const [source, page] of pages) checkLinks(source, page.links);
  for (const [slug, ids] of Object.entries(oldAnchors)) {
    checkLinks(pageFile(slug), ids.map((id) => '#' + id));
  }
  for (const slug of current) {
    const source = pageFile(slug);
    const page = pages.get(source);
    compare(`${source} top navigation`, page.topNav, topNav.map(pageUrl));
    if (!slug) continue;
    compare(`${source} sidebar`, page.sidebar, articles.map(pageUrl));
    compare(`${source} Copy page`, page.copies, [root.pathname + slug + '.md']);
  }
  for (const [file, text] of files) {
    if (!file.endsWith('.css')) continue;
    const urls = [...text.matchAll(/url\(\s*["']?([^"')\s]+)["']?\s*\)/gi)];
    checkLinks(file, urls.map((match) => match[1]));
  }

  const articleExports = Object.fromEntries(articles.map((slug) => [slug + '.md', [slug]]));
  for (const [file, slugs] of Object.entries({ ...articleExports, ...bundles })) {
    const { links, headings, empty } = parseMarkdown(read(file));
    checkLinks(file, links);
    for (const title of empty) errors.push(`${file} empty article "${title}"`);
    compare(file, headings, slugs.flatMap((slug) => pages.get(pageFile(slug)).outline));
  }
  const index = parseMarkdown(read('llms.txt'));
  const targets = [...markdown, ...Object.keys(bundles)];
  compare('llms.txt', index.links, targets.map((file) => root.href + file));
  checkLinks('llms.txt', index.links);

  function locations(file, selector) {
    const $ = load(read(file), { xml: true });
    return $(selector).map((_, el) => $(el).text().trim()).get().sort();
  }
  const indexUrls = locations('sitemap-index.xml', 'sitemapindex > sitemap > loc');
  const pageUrls = locations('sitemap-0.xml', 'urlset > url > loc');
  compare('sitemap-index.xml', indexUrls, [root.href + 'sitemap-0.xml']);
  compare('sitemap-0.xml', pageUrls, current.map(pageUrl).sort());
  return errors;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const errors = verifyHandbook(readBuild(process.argv[2] ?? 'dist'));
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  } else {
    const anchors = Object.values(baseline.oldAnchors).flat().length;
    console.log(`Verified ${baseline.articles.length} articles, ${anchors} old anchors, links, assets, Markdown, AI bundles and sitemap.`);
  }
}
