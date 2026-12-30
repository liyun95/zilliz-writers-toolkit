export const site = 'https://liyun95.github.io/zilliz-writers-toolkit/';

// Public links from 594758b and displaced sections from 833278b. Preserve these even when the reading path changes.
export const retired = ['get-started/branches-and-prs'];
export const oldAnchors = {
  '': [
    'explore-the-toolkit', 'use-with-your-ai-agent', 'work-with-your-ai-agent',
  ],
  'get-started/writer-walkthrough': [
    'which-site-and-manual-are-you-updating', 'global-and-china-sites', 'saas-and-byoc-manuals',
    'where-does-the-content-come-from', 'what-should-you-do-next',
    'what-changed-for-writers', 'choose-the-source', 'trace-one-everyday-edit',
    'choose-the-right-release-action', 'close-the-loop',
  ],
  'get-started/routing-map': [
    'how-user-guides-are-organized', 'how-milvus-docs-and-zdoc-work-together',
    'where-to-make-your-edit',
  ],
  'get-started/branches-and-prs': [
    'how-master-and-dev-work', 'the-pull-request-lifecycle', 'track-a-merge-through-uat',
    'find-the-published-revision', 'verify-the-deployment', 'automated-bots-you-will-encounter',
    'shared-docs-lock-and-sync-lockyaml', 'image-offload-bot',
    'chinese-translation-bot-baselinejson', 'reference-refresh-and-discovery-bots',
  ],
  'get-started/ai-agents': [
    'work-in-zdoc', 'work-across-repositories', 'set-up-the-zdoc-guides-writer-skill', 'what-to-delegate-vs-what-you-own',
    'check-a-merged-change',
  ],
  'workflows/shared-guides': [
    'how-a-shared-guide-works', 'onboard-a-new-shared-guide', 'edit-an-existing-shared-guide',
    'sync-upstream-milvus-updates-and-promote-to-production', 'review-an-upstream-update',
    'inspect-the-source-locally', 'promote-a-verified-pin',
    'ship-before-milvus-merges-temporary-variant-snapshot',
  ],
  'workflows/cloud-only-guides': [
    'how-a-cloud-only-guide-works', 'create-a-new-cloud-only-guide', 'write-the-english-text',
    'choose-the-manuals', 'add-the-sidebar-entry-before-review',
    'edit-an-existing-cloud-only-guide', 'check-your-pr',
  ],
  'workflows/chinese-guides': [
    'how-chinese-guides-work', 'onboard-a-new-chinese-guide',
    'translate-an-existing-english-guide', 'create-a-china-only-original-page-zh_only',
    'review-an-automated-translation-pr', 'make-direct-edits-and-handle-timing-differences',
    'key-guardrails',
  ],
  'workflows/sidebar-navigation': [
    'move-a-page-without-changing-its-url', 'check-navigation-locally', 'file-layout',
    'top-level-sections-indexyaml', 'extra-sidebars', 'section-files-sectionyaml', 'pages',
    'groups', 'links',
  ],
  'workflows/reference-overview': [
    'how-api-and-sdk-references-are-organized', 'where-to-edit-and-what-automation-owns',
    'hand-authored-landing-pages',
  ],
  'workflows/sdk-references': [
    'how-a-shared-sdk-manual-is-structured', 'where-to-make-daily-edits', 'configure-manualyaml',
    'daily-workflows', 'add-or-stage-a-cloud-only-sdk-page',
    'sync-upstream-updates-and-promote-to-production', 'review-automated-cloud-only-proposals',
    'how-chinese-and-japanese-translations-update',
  ],
  'workflows/rest-reference': [
    'how-the-rest-reference-is-structured', 'add-or-update-an-operation-manually',
    'key-openapi-x--attributes-for-writers', 'review-a-rest-upstream-refresh-pr',
    'keep-shared-endpoints-safe-for-milvusio',
  ],
  'workflows/cloud-tool-references': [
    'shared-upstream-refresh-workflow', 'what-you-can-edit-vs-what-stays-locked',
    'lane-comparison-at-a-glance', 'zilliz-cli-cli', 'review-checklist-for-cli-refresh-prs',
    'terraform-provider-terraform', 'review-checklist-for-terraform-refresh-prs',
    'zilliz-cloud-sdk-cloud-sdk', 'review-checklist-for-cloud-sdk-refresh-prs',
  ],
  'workflows/release-status': [
    'write-a-status-update', 'find-the-last-verified-step', 'read-the-evidence-yourself',
    'know-when-to-stop',
  ],
  'workflows/feature-based-releases': [
    'choose-how-to-stage-the-change', 'register-a-feature', 'mark-the-affected-text',
    'replace-or-remove-text', 'add-or-retire-a-whole-page', 'check-what-would-change',
    'check-a-correction-against-pending-text', 'release-one-feature-or-withdraw-it',
  ],
  'workflows/release-channels': [
    'stage-a-new-page-or-group-channel-next', 'check-navigation-direct-urls-and-search',
    'launch-a-page-explicitly', 'stage-edits-inside-a-live-page-nextchannel',
    'retire-or-split-a-live-page-retire-in-next',
  ],
  'workflows/troubleshooting': [
    'after-merge', 'pr-push-and-image-offload', 'feature-based-releases', 'shared-user-guides',
    'chinese-user-guides-zh-cn', 'sidebar-navigation-toc-validate',
    'mdx-and-component-build-errors', 'api-and-sdk-references',
  ],
  'write/markdown-and-links': [
    'front-matter', 'headings-and-stable-anchors', 'code-blocks-and-mdx-escaping',
    'product-names-and-forbidden-terms', 'internal-links-and-cross-references', 'link-guardrails',
  ],
  'write/components-and-embeds': [
    'component-quick-reference', 'supademo-walkthroughs', 'console-procedures',
    'console-ui-labels', 'availability-banners-featurenote', 'live-cloud-data-tables',
    'tabs-and-admonitions', 'layout-cards-collapsible-blocks-and-diagrams',
  ],
  'write/reuse-and-config': [
    'canonical-pageyaml-templates', 'shared-english-guide', 'cloud-only-english-guide',
    'chinese-localized-guide', 'page-status-badges-metadatabeta',
    'named-blocks-and-transforms-shared-guides', 'saas-vs-byoc-filtering-include',
    'shared-variables-configguides', 'block-level-channel-gating-nextchannel',
  ],
  'write/images-and-screenshots': [
    'add-images-in-markdown', 'place-one-ui-state-per-image', 'screenshot-standards',
    'full-viewport-vs-partial-shots', 'sanitization-and-when-to-refresh',
  ],
};

// The current reading path and bundle membership are independent of the site generator.
const getStarted = [
  'get-started/documentation-overview',
  'get-started/writer-walkthrough',
  'get-started/ai-agents',
];
const guides = [
  'get-started/routing-map',
  'workflows/shared-guides',
  'workflows/cloud-only-guides',
  'workflows/chinese-guides',
  'workflows/sidebar-navigation',
];
const references = [
  'workflows/reference-overview',
  'workflows/sdk-references',
  'workflows/rest-reference',
  'workflows/cloud-tool-references',
];
const publishing = [
  'workflows/release-status',
  'workflows/promote-shared-guides',
  'workflows/feature-based-releases',
  'workflows/release-channels',
  'workflows/troubleshooting',
];
const write = [
  'write/markdown-and-links',
  'write/code-examples',
  'write/components-and-embeds',
  'write/reuse-and-config',
  'write/images-and-screenshots',
];

export const topNav = [getStarted[0], guides[0], write[0], publishing[0], references[0]];
export const articles = [...getStarted, ...guides, ...write, ...publishing, ...references];
export const topics = {
  'get-started': getStarted,
  'user-guide-workflows': [...guides, ...publishing],
  'api-and-sdk-reference-workflows': ['workflows/troubleshooting', ...references],
  write,
};

// Public chapter order and a few high-risk examples expected even in compact exports.
export const sectionLabels = [
  'Get started', 'Maintain user guides', 'Format and reuse content', 'Review and publish', 'Maintain API references',
];
export const requiredText = {
  'get-started/documentation-overview': ['Cluster introduction', 'Project prerequisite', 'docs.zilliz.com.cn'],
  'get-started/writer-walkthrough': ['RELEASE_CHANNEL', 'Maintenance window', '06:37'],
  'get-started/ai-agents': ['zdoc-guides-writer', 'Check your setup', 'Readiness checklist'],
  'get-started/routing-map': ['bm25-function', 'cloud-web-console.md', 'content.lines'],
  'workflows/shared-guides': ['sdk-instructions', 'web-console.md', 'bm25-create'],
  'workflows/cloud-only-guides': ['Choose a region.', 'guides-byoc', 'target="saas"'],
  'workflows/chinese-guides': ['status: hidden'],
  'write/markdown-and-links': ['[Create a resource](./create-a-resource)'],
  'write/code-examples': ['fields.append("Region")'],
  'write/components-and-embeds': ['<Procedures>', '<UI>'],
  'write/reuse-and-config': [
    'Shared guide template', 'Cloud-only guide template', 'Chinese guide template',
    'manual: guides-byoc', 'operation: replace', 'operation: add',
  ],
  'write/images-and-screenshots': ['<ImageCarousel>'],
  'workflows/promote-shared-guides': ['Promoted Pages', 'dry_run', 'setup-guide,configure-resource', 'noop'],
  'workflows/feature-based-releases': ['SaaS current', 'BYOC next', 'feature: saved-views', 'A and B'],
  'workflows/release-channels': ['<NextChannel', 'Split a page', '404'],
  'workflows/troubleshooting': [
    'TOC_TARGET_EXCEEDS_PAGE', 'REMOTE_STATE_UNKNOWN', 'Is the expected build running on this site?',
    'The page returns 404', 'The content is out of date', 'The sidebar entry is missing',
    'The wrong manual shows the content', 'Preview content is live too early', 'An old URL doesn’t redirect',
  ],
  'workflows/reference-overview': ['`terraform/meta/resources/`','`terraform/meta/data-sources/`','Verified in preview'],
  'workflows/rest-reference': ['list-example-items-v2','x-i18n','displayMode'],
};
