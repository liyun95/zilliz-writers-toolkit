export const legacySlug = 'get-started/branches-and-prs';

// Group old fragments by their final destination. A leading # stays on the
// same page. Real IDs, including the NextChannel disclosure, need no alias.
function move(href, label, ...ids) {
  return { href, label, ids };
}

const botReviews = [
  move(
    'workflows/shared-guides/#how-updates-from-milvus-reach-zilliz-cloud',
    'How updates from Milvus reach Zilliz Cloud',
    'shared-docs-lock-and-sync-lockyaml',
  ),
  move(
    'write/images-and-screenshots/#review-the-image-bots-changes',
    'Review the image bot’s changes',
    'image-offload-bot',
  ),
  move(
    'workflows/chinese-guides/#review-a-translation-pr',
    'Review a translation PR',
    'chinese-translation-bot-baselinejson',
  ),
  move(
    'workflows/reference-overview/#follow-a-reference-update',
    'Follow a reference update',
    'reference-refresh-and-discovery-bots',
  ),
];

const moves = {
  'get-started/writer-walkthrough': [
    move(
      'get-started/documentation-overview/#where-is-zilliz-cloud-documentation-published',
      'Sites and languages',
      'which-site-and-manual-are-you-updating',
      'global-and-china-sites',
    ),
    move('get-started/documentation-overview/#how-is-the-documentation-organized', 'SaaS and BYOC', 'saas-and-byoc-manuals'),
    move('get-started/documentation-overview/#where-does-the-content-come-from', 'Content sources', 'where-does-the-content-come-from'),
    move('#when-is-an-update-complete', 'Check the outcome and next steps', 'what-should-you-do-next'),
    move(
      'get-started/routing-map/#find-the-editable-source',
      'Find the editable source',
      'choose-the-source',
    ),
    move(
      'workflows/release-status/#choose-a-release-path',
      'Choose a release path',
      'choose-the-right-release-action',
    ),
    move('workflows/release-status/#share-a-status-update', 'Share a status update', 'close-the-loop'),
  ],
  'get-started/ai-agents': [
    move('#work-with-an-ai-agent-optional', 'Work with an AI agent (optional)', 'work-in-zdoc'),
    move('#cross-repository-skill', 'Use the skill across repositories', 'work-across-repositories'),
    move('#set-up-the-guides-skill', 'Set up the Guides skill', 'set-up-the-zdoc-guides-writer-skill'),
    move('#start-your-first-update', 'Start your first update', 'what-to-delegate-vs-what-you-own'),
    move(
      'workflows/release-status/#check-publication-status',
      'Check publication status',
      'check-a-merged-change',
    ),
  ],
  'get-started/routing-map': [
    move('#identify-the-page', 'Identify the page', 'how-user-guides-are-organized'),
    move(
      'workflows/shared-guides/#how-a-shared-guide-is-organized',
      'How a shared guide is organized',
      'how-milvus-docs-and-zdoc-work-together',
    ),
    move('#find-the-editable-source', 'Find the editable source', 'where-to-make-your-edit'),
  ],
  'workflows/shared-guides': [
    move('#how-a-shared-guide-is-organized', 'How a shared guide is organized', 'how-a-shared-guide-works'),
    move('#add-a-shared-guide', 'Add a shared guide', 'onboard-a-new-shared-guide'),
    move('#edit-an-existing-guide', 'Edit an existing guide', 'edit-an-existing-shared-guide'),
    move(
      'workflows/promote-shared-guides/#when-to-promote-a-shared-guide',
      'When to promote a shared guide',
      'sync-upstream-milvus-updates-and-promote-to-production',
    ),
    move(
      '#how-updates-from-milvus-reach-zilliz-cloud',
      'How updates from Milvus reach Zilliz Cloud',
      'review-an-upstream-update',
    ),
    move(
      'workflows/promote-shared-guides/#preview-the-promotion',
      'Preview the promotion',
      'promote-a-verified-pin',
    ),
  ],
  'workflows/cloud-only-guides': [
    move(
      '#how-a-cloud-only-guide-is-organized',
      'How a Cloud-only guide is organized',
      'how-a-cloud-only-guide-works',
    ),
    move('#add-a-cloud-only-guide', 'Add a Cloud-only guide', 'create-a-new-cloud-only-guide'),
    move('write/markdown-and-links/#set-page-metadata', 'Set page metadata', 'write-the-english-text'),
    move('#choose-the-target-manuals', 'Choose the target manuals', 'choose-the-manuals'),
    move(
      'workflows/sidebar-navigation/#add-pages-and-groups',
      'Add pages and groups',
      'add-the-sidebar-entry-before-review',
    ),
    move('#edit-an-existing-guide', 'Edit an existing guide', 'edit-an-existing-cloud-only-guide'),
    move(
      'workflows/release-status/#open-and-review-a-pull-request',
      'Open and review a pull request',
      'check-your-pr',
    ),
  ],
  'workflows/chinese-guides': [
    move('#how-chinese-guides-are-organized', 'How Chinese guides are organized', 'how-chinese-guides-work'),
    move('#add-a-chinese-guide', 'Add a Chinese guide', 'onboard-a-new-chinese-guide'),
    move('#translate-an-english-guide', 'Translate an English guide', 'translate-an-existing-english-guide'),
    move(
      '#create-a-china-only-guide',
      'Create a China-only guide',
      'create-a-china-only-original-page-zh_only',
    ),
    move('#review-a-translation-pr', 'Review a translation PR', 'review-an-automated-translation-pr'),
    move(
      '#edit-an-existing-chinese-guide',
      'Edit an existing Chinese guide',
      'make-direct-edits-and-handle-timing-differences',
    ),
    move('#check-the-translated-content', 'Check the translated content', 'key-guardrails'),
  ],
  'workflows/sidebar-navigation': [
    move('#move-or-reorder-a-page', 'Move or reorder a page', 'move-a-page-without-changing-its-url'),
    move(
      '#sidebar-files',
      'Sidebar files',
      'file-layout',
      'top-level-sections-indexyaml',
      'section-files-sectionyaml',
    ),
    move('#pages-groups-and-links', 'Pages, groups, and links', 'pages', 'groups', 'links'),
  ],
  'write/markdown-and-links': [
    move('#set-page-metadata', 'Set page metadata', 'front-matter'),
    move(
      '#link-to-other-documentation',
      'Link to other documentation',
      'headings-and-stable-anchors',
      'internal-links-and-cross-references',
      'link-guardrails',
    ),
    move('write/code-examples/#format-a-code-block', 'Format a code block', 'code-blocks-and-mdx-escaping'),
  ],
  'write/components-and-embeds': [
    move('write/components-and-embeds/', 'Component quick reference', 'component-quick-reference'),
    move('#embed-an-interactive-demo', 'Embed an interactive demo', 'supademo-walkthroughs'),
    move(
      '#describe-console-procedures',
      'Describe console procedures',
      'console-procedures',
      'console-ui-labels',
    ),
    move('#show-feature-availability', 'Show feature availability', 'availability-banners-featurenote'),
    move('#display-live-cloud-data', 'Display live Cloud data', 'live-cloud-data-tables'),
    move('#show-alternatives-and-notices', 'Show alternatives and notices', 'tabs-and-admonitions'),
    move(
      '#arrange-and-display-content',
      'Arrange and display content',
      'layout-cards-collapsible-blocks-and-diagrams',
    ),
  ],
  'write/reuse-and-config': [
    move(
      '#configure-a-guide-with-pageyaml',
      'Configure a guide with page.yaml',
      'canonical-pageyaml-templates',
    ),
    move('#shared-guide-template', 'Shared guide', 'shared-english-guide'),
    move('#cloud-only-guide-template', 'Cloud-only guide', 'cloud-only-english-guide'),
    move('#chinese-guide-template', 'Chinese guide', 'chinese-localized-guide'),
    move('#optional-page-settings', 'Optional page settings', 'page-status-badges-metadatabeta'),
    move(
      '#customize-content-shared-with-milvus',
      'Customize content shared with Milvus',
      'named-blocks-and-transforms-shared-guides',
    ),
    move(
      '#show-different-content-in-saas-and-byoc',
      'Show different content in SaaS and BYOC',
      'saas-vs-byoc-filtering-include',
    ),
    move('#reuse-text-with-variables', 'Reuse text with variables', 'shared-variables-configguides'),
    move(
      'workflows/release-channels/#stage-edits-inside-a-live-page-nextchannel',
      'Maintain existing <NextChannel> content',
      'block-level-channel-gating-nextchannel',
    ),
  ],
  'write/images-and-screenshots': [
    move('#add-or-replace-an-image', 'Add or replace an image', 'add-images-in-markdown'),
    move(
      '#capture-a-screenshot',
      'Capture a screenshot',
      'place-one-ui-state-per-image',
      'screenshot-standards',
      'full-viewport-vs-partial-shots',
      'sanitization-and-when-to-refresh',
    ),
  ],
  'workflows/release-status': [
    move('#share-a-status-update', 'Share a status update', 'write-a-status-update'),
    move(
      '#check-publication-status',
      'Check publication status',
      'find-the-last-verified-step',
      'read-the-evidence-yourself',
    ),
  ],
  'workflows/feature-based-releases': [
    move(
      'workflows/release-status/#choose-a-release-path',
      'Choose a release path',
      'choose-how-to-stage-the-change',
    ),
    move('#create-a-feature', 'Create a feature', 'register-a-feature'),
    move('#connect-content-to-a-feature', 'Connect content to a feature', 'mark-the-affected-text'),
    move(
      '#add-replace-or-remove-text',
      'Add, replace, or remove text',
      'replace-or-remove-text',
      'check-a-correction-against-pending-text',
    ),
    move('#add-or-retire-a-page', 'Add or retire a page', 'add-or-retire-a-whole-page'),
    move('#review-the-impact-before-release', 'Review the impact before release', 'check-what-would-change'),
    move(
      '#release-or-withdraw-a-feature',
      'Release or withdraw a feature',
      'release-one-feature-or-withdraw-it',
    ),
  ],
  'workflows/release-channels': [
    move(
      '#preview-and-publish-a-page-or-group',
      'Preview and publish a page or group',
      'stage-a-new-page-or-group-channel-next',
      'check-navigation-direct-urls-and-search',
      'launch-a-page-explicitly',
    ),
    move('#retire-or-split-a-page', 'Retire or split a page', 'retire-or-split-a-live-page-retire-in-next'),
  ],
  'workflows/troubleshooting': [
    move(
      '#the-published-page-is-missing-or-incorrect',
      'The published page is missing or incorrect',
      'after-merge',
    ),
    move('#push-and-image-upload-errors', 'Git rejected my push.', 'pr-push-and-image-offload'),
    move('#feature-and-channel-conflicts', 'Features and release channels', 'feature-based-releases'),
    move('#shared-errors', 'Shared guides and transforms', 'shared-user-guides'),
    move('#translation-errors', 'Chinese translations', 'chinese-user-guides-zh-cn'),
    move('#sidebar-errors', 'Sidebar and page configuration', 'sidebar-navigation-toc-validate'),
    move('#markup-errors', 'Markdown, links, and components', 'mdx-and-component-build-errors'),
  ],
  'workflows/reference-overview': [
    move(
      '#identify-the-reference-manual',
      'Identify the reference manual',
      'how-api-and-sdk-references-are-organized',
    ),
    move('#find-what-you-can-edit', 'Find what you can edit', 'where-to-edit-and-what-automation-owns'),
  ],
  'workflows/sdk-references': [
    move(
      '#find-the-source-for-an-sdk-method',
      'Find the source for an SDK method',
      'how-a-shared-sdk-manual-is-structured',
      'where-to-make-daily-edits',
    ),
    move('#review-sdk-updates', 'Review SDK updates', 'daily-workflows'),
    move(
      '#add-or-update-a-cloud-only-method',
      'Add or update a Cloud-only method',
      'add-or-stage-a-cloud-only-sdk-page',
    ),
    move(
      '#verify-an-upstream-update',
      'Verify an upstream update',
      'sync-upstream-updates-and-promote-to-production',
    ),
    move(
      '#review-a-cloud-only-proposal',
      'Review a Cloud-only proposal',
      'review-automated-cloud-only-proposals',
    ),
    move(
      '#verify-translated-sdk-pages',
      'Verify translated SDK pages',
      'how-chinese-and-japanese-translations-update',
    ),
  ],
  'workflows/rest-reference': [
    move('#locate-the-operation', 'Locate the operation', 'how-the-rest-reference-is-structured'),
    move('#edit-an-openapi-fragment', 'Edit an OpenAPI fragment', 'add-or-update-an-operation-manually'),
    move(
      '#check-audience-and-release-metadata',
      'Check audience and release metadata',
      'key-openapi-x--attributes-for-writers',
      'keep-shared-endpoints-safe-for-milvusio',
    ),
    move(
      '#review-an-upstream-refresh-pr',
      'Review an upstream refresh PR',
      'review-a-rest-upstream-refresh-pr',
    ),
  ],
  'workflows/cloud-tool-references': [
    move('#review-a-refresh-pr', 'Review a refresh PR', 'shared-upstream-refresh-workflow'),
    move(
      '#separate-editable-text-from-generated-structure',
      'Separate editable text from generated structure',
      'what-you-can-edit-vs-what-stays-locked',
    ),
    move('#choose-the-right-source', 'Choose the right source', 'lane-comparison-at-a-glance'),
    move('#zilliz-cli', 'Zilliz CLI', 'zilliz-cli-cli', 'review-checklist-for-cli-refresh-prs'),
    move(
      '#terraform-provider',
      'Terraform provider',
      'terraform-provider-terraform',
      'review-checklist-for-terraform-refresh-prs',
    ),
    move(
      '#zilliz-cloud-sdk',
      'Zilliz Cloud SDK',
      'zilliz-cloud-sdk-cloud-sdk',
      'review-checklist-for-cloud-sdk-refresh-prs',
    ),
  ],
  [legacySlug]: [
    move(
      'workflows/release-status/#prepare-your-changes',
      'Prepare your changes',
      'how-master-and-dev-work',
    ),
    move(
      'workflows/release-status/#open-and-review-a-pull-request',
      'Open and review a pull request',
      'the-pull-request-lifecycle',
    ),
    move(
      'workflows/release-status/#check-publication-status',
      'Check publication status',
      'track-a-merge-through-uat',
      'find-the-published-revision',
      'verify-the-deployment',
    ),
    ...botReviews,
  ],
  '': [
    move(
      'get-started/ai-agents/#work-with-an-ai-agent-optional',
      'Work with an AI agent (optional)',
      'use-with-your-ai-agent',
      'work-with-your-ai-agent',
    ),
  ],
};

// Retired or split topics have no single replacement. Offer choices without
// moving the reader. Only these manual links can point outside the toolkit.
const zdoc = 'https://github.com/zilliztech/zdoc/blob/master/';
const choices = {
  'get-started/writer-walkthrough': [
    {
      id: 'what-changed-for-writers',
      message: 'The handbook now covers the daily workflow. Follow an update or find the file you need to edit.',
      links: [
        ['How updates reach readers', '#how-does-an-update-reach-readers'],
        ['Find the editable source', 'get-started/routing-map/#find-the-editable-source'],
      ],
    },
    {
      id: 'trace-one-everyday-edit',
      message: 'The slide walkthrough is no longer available. Follow an update from the first edit or check a merged change.',
      links: [
        ['Follow a documentation update', '#how-does-an-update-reach-readers'],
        ['Check publication status', 'workflows/release-status/#check-publication-status'],
      ],
    },
  ],
  'workflows/shared-guides': [
    {
      id: 'inspect-the-source-locally',
      message: 'To inspect a shared guide, find the source file and check which Milvus revision Cloud uses.',
      links: [
        ['Find the source or override', '#edit-an-existing-guide'],
        ['Compare the current and next revisions', '#how-updates-from-milvus-reach-zilliz-cloud'],
      ],
    },
    {
      id: 'ship-before-milvus-merges-temporary-variant-snapshot',
      message: 'For an urgent change to an existing guide, ask its maintainer about a temporary snapshot.',
      links: [
        ['Check when to add a shared guide', '#add-a-shared-guide'],
        ['Read the zdoc maintainer runbook', zdoc + 'runbook/shared-docs-variants.md'],
      ],
    },
  ],
  'workflows/sidebar-navigation': [
    {
      id: 'check-navigation-locally',
      message: 'To check a sidebar change, preview the page or look up a validation error.',
      links: [
        ['Preview your changes', 'workflows/release-status/#preview-your-changes'],
        ['Troubleshoot sidebar errors', 'workflows/troubleshooting/#sidebar-errors'],
      ],
    },
    {
      id: 'extra-sidebars',
      message: 'Release notes use a separate sidebar. Check the file layout or see how the English sidebar is registered.',
      links: [
        ['Find the sidebar files', '#sidebar-files'],
        ['Open the English sidebar index in zdoc', zdoc + 'toc/en/guides/index.yaml'],
      ],
    },
  ],
  'write/markdown-and-links': [
    {
      id: 'product-names-and-forbidden-terms',
      message: 'Check the current English product names and restricted terms in zdoc.',
      links: [
        ['Read the English product name rules', zdoc + 'config/guides/en/product-names.yaml'],
        ['Avoid common formatting issues', '#avoid-common-formatting-issues'],
      ],
    },
  ],
  'workflows/release-status': [
    {
      id: 'know-when-to-stop',
      message: 'Check the last confirmed publication step. If the public page is missing or incorrect, investigate the build.',
      links: [
        ['Check publication status', '#check-publication-status'],
        ['Troubleshoot the published page', 'workflows/troubleshooting/#the-published-page-is-missing-or-incorrect'],
      ],
    },
  ],
  [legacySlug]: [
    {
      id: 'automated-bots-you-will-encounter',
      message: 'Review the bot’s commit with the rest of the pull request. Choose a specific bot update below.',
      links: [
        ['Review a pull request', 'workflows/release-status/#open-and-review-a-pull-request'],
        ['Investigate a failed check', 'workflows/troubleshooting/#a-pull-request-check-failed'],
      ],
    },
  ],
};

function handbookLink(base, slug, href) {
  const page = slug && href.startsWith('#') ? slug + '/' : '';
  return base.replace(/\/$/, '') + '/' + page + href;
}

/** @typedef {{ href: string, label: string }} Link */

/**
 * @param {string} slug
 * @param {string} base
 * @returns {Array<({ id: string } & Link) | { id: string, message: string, links: Link[] }>}
 */
export function legacyLinksFor(slug, base) {
  if (!Object.hasOwn(moves, slug) && !Object.hasOwn(choices, slug)) return [];

  const redirects = (moves[slug] ?? []).flatMap(({ ids, href, label }) =>
    ids.map((id) => ({ id, label, href: handbookLink(base, slug, href) })),
  );
  const pointers = (choices[slug] ?? []).map(({ id, message, links }) => ({
    id,
    message,
    links: links.map(([label, href]) => ({
      label,
      href: href.startsWith(zdoc) ? href : handbookLink(base, slug, href),
    })),
  }));
  return [...redirects, ...pointers];
}

export function branchGuide(base) {
  return {
    title: 'Branches, PRs, and automation',
    summary: 'For branch names, review steps, and deployment checks, see',
    primary: {
      label: 'Open a PR and track publication',
      href: handbookLink(base, legacySlug, 'workflows/release-status/'),
    },
    reviews: botReviews.map(({ href, label }) => ({ label, href: handbookLink(base, legacySlug, href) })),
  };
}
