import { fromHtml } from 'hast-util-from-html';
import { matches, select, selectAll } from 'hast-util-select';
import { defaultHandlers, toMdast } from 'hast-util-to-mdast';
import { gfmTableToMarkdown } from 'mdast-util-gfm-table';
import { toMarkdown } from 'mdast-util-to-markdown';
import { remove } from 'unist-util-remove';
import { readerControls } from './components.mjs';

function text(node) {
  return node.type === 'text' ? node.value : (node.children?.map(text).join('') ?? '');
}

// Copy the output of the same components the reader sees. Hidden controls
// never become prose, and links inside literal code are never URL-resolved.
export function renderMarkdown(html, page) {
  const tree = fromHtml(html, { fragment: true });
  remove(
    tree,
    (node) =>
      node.type === 'comment' ||
      (node.type === 'element' && readerControls.some((selector) => matches(selector, node))),
  );

  for (const frame of selectAll('.expressive-code', tree)) {
    const pre = select('pre', frame);
    const code = select('pre > code', frame);
    if (!pre || !code) throw new Error(`Invalid code sample on ${page}`);
    const caption = select('figcaption .title', frame);
    if (caption) pre.properties.dataCaption = text(caption);
    const language = pre.properties.dataLanguage;
    if (language) code.properties.className = ['language-' + language];
    const lines = selectAll('.ec-line .code', code);
    if (lines.length) {
      const value = lines.map((line) => text(line).replace(/\n$/, '')).join('\n');
      code.children = [{ type: 'text', value }];
    }
    frame.children = [pre];
  }

  for (const { properties } of selectAll('a[href], img[src]', tree)) {
    const key = properties.href === undefined ? 'src' : 'href';
    properties[key] = new URL(properties[key], page).href;
  }

  const article = toMdast(tree, {
    handlers: {
      pre(state, node) {
        const block = defaultHandlers.pre(state, node);
        const title = node.properties.dataCaption;
        if (title) block.meta = 'title=' + JSON.stringify(title);
        return block;
      },
    },
  });
  return toMarkdown(article, {
    extensions: [gfmTableToMarkdown({ tablePipeAlign: false })],
    bullet: '-',
    fences: true,
  });
}
