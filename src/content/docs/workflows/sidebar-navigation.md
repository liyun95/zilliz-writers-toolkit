---
title: Sidebar navigation
description: Reference for User Guides sidebar YAML files under toc/ in zdoc, including file layout, top-level sections, extra sidebars, and page, group, and link entries.
---

The table of contents (TOC) in [zilliztech/zdoc](https://github.com/zilliztech/zdoc) sets the sidebar order, labels and page channels for **User Guides**. Edit [English YAML](https://github.com/zilliztech/zdoc/tree/master/toc/en/guides) or [Chinese YAML](https://github.com/zilliztech/zdoc/tree/master/toc/zh-CN/guides) on a branch from `master`. (API and SDK reference sidebars are generated automatically from `manual.yaml` or `meta/` configuration files rather than `toc/`; see [Reference overview](../reference-overview/).)

**Register a new page in the same PR as its `page.yaml`.** Include `source.md` for Cloud-only pages or any Cloud overrides for [Shared pages](../shared-guides/#onboard-a-new-shared-guide). Keep shared text upstream.

The validator checks page configuration changes even if you forgot to edit the TOC. A missing entry leaves an orphan. Add a primary page entry in the right language. A shortcut link cannot replace it. For a [pending first translation](../chinese-guides/#translate-an-existing-english-guide), register a hidden entry with its configuration.

## Move a page without changing its URL

To put the cluster FAQ first under **Get Started → FAQs**, move the existing item in [`toc/en/guides/get-started.yaml`](https://github.com/zilliztech/zdoc/blob/master/toc/en/guides/get-started.yaml). This is the entire change.

```text
   - group: FAQs
     pages:
+      - faq-cluster
       - faq-get-started
-      - faq-cluster
       - faq-collection
```

Keep the ID, `publish[].path`, source and generated files unchanged. Preserve the item's label, targets and channel. If moving between groups, compare both parents for inherited restrictions. Moving into a SaaS-only group can remove the BYOC entry. The Chinese sidebar has its own order.

In the PR, check `toc-validate` and confirm that the production summary shows no new or promoted pages for a pure reorder. After merging, [find the published revision and confirm the UAT deployment](../../get-started/branches-and-prs/#track-a-merge-through-uat). Open the FAQ from each sidebar and check that it appears first. Then try the original links, `/docs/faq-cluster` and `/docs/byoc/faq-cluster`. Both should open the same pages as before.

## Check navigation locally

From a trusted zdoc checkout with locked dependencies, compare the edited tree to the PR base. Use an up-to-date `origin/master`.

```bash
pnpm docs-tooling toc validate --site all
pnpm docs-tooling toc pr-diff --site all --base-ref origin/master --json
```

The first command checks both trees, including orphans, duplicate entries and target conflicts. The second identifies pages entering `current`. Check for skipped sites before relying on an empty report. The [CI workflow](https://github.com/zilliztech/zdoc/blob/master/.github/workflows/toc-validate.yml) also passes `--dev-root` with a snapshot of `dev` for link and anchor checks. See [sidebar errors](../troubleshooting/#sidebar-navigation-toc-validate) if validation fails.

## File layout

Each site splits its sidebar into one top-level `index.yaml` and one YAML file per section (plus any file referenced by `extra_sidebars`):

```text
toc/
├── en/guides/
│   ├── index.yaml        # Top-level sections and display order
│   ├── get-started.yaml  # One YAML file per top-level section
│   ├── development.yaml
│   ├── management.yaml
│   ├── tools.yaml
│   └── ...               # Other section files and extra sidebars
└── zh-CN/guides/
    ├── index.yaml        # Top-level sections and display order
    ├── get-started.yaml  # One YAML file per top-level section
    └── ...
```

- **`index.yaml`**: Registers the top-level sections, defines their display order, and maps each section to its `.yaml` file.
- **Section files (`<section>.yaml`)**: Define the pages, collapsible sub-folders, and shortcut links inside each top-level section.

## Top-level sections (`index.yaml`)

Each entry under `sections` registers one top-level sidebar category:

```yaml
sections:
  - group: Deployment                   # Sidebar section heading
    file: deployment.yaml               # Section file in this folder
    targets: [paas]                     # [saas] or [paas]
  - group: Get Started
    file: get-started.yaml              # No targets set, so each page uses its own manuals
```

| Field | Required | Purpose |
| --- | --- | --- |
| `group` | Yes | Top-level section title shown in the sidebar. |
| `file` | Yes | Matching `.yaml` filename in the same folder (for example, `get-started.yaml`). Every `.yaml` file in the directory must be registered in `index.yaml`, and every listed file must exist (`TOC_INDEX_FILE_MISMATCH`). |
| `targets` | Optional | Scopes the section to `[saas]` or `[paas]` (BYOC). Omit to follow each page’s publishing settings. |

Inspect live files in [`toc/en/guides/index.yaml`](https://github.com/zilliztech/zdoc/blob/master/toc/en/guides/index.yaml) and [`toc/zh-CN/guides/index.yaml`](https://github.com/zilliztech/zdoc/blob/master/toc/zh-CN/guides/index.yaml).

### Extra sidebars

Release notes render with a standalone sidebar separate from the main user guides tree (currently published to the SaaS manual only). `index.yaml` registers it in two lines under `extra_sidebars`:

```yaml
extra_sidebars:
  releasesSidebar: releases.yaml        # Standalone Release notes sidebar
```

For a new monthly release note, include the entry at the top of `releases.yaml` in the same PR using standard [Pages](#pages) syntax.

## Section files (`<section>.yaml`)

Each section file contains one top-level `pages:` list built from three sidebar item types: **pages**, **groups**, and **links**. Examples below use multi-line YAML for readability; existing files in zdoc also use equivalent single-line object syntax (`- { page: manage-projects, label: Projects }`), and both forms work identically.

Inspect live files in [`toc/en/guides/get-started.yaml`](https://github.com/zilliztech/zdoc/blob/master/toc/en/guides/get-started.yaml) and [`toc/en/guides/tools.yaml`](https://github.com/zilliztech/zdoc/blob/master/toc/en/guides/tools.yaml).

### Pages

Use a page entry to place a user guide page in the sidebar. Choose from three progressive options depending on how much control you need:

- **Option 1 (default)**: Write only the bare `<page-id>`. The published sidebar shows the page's `# H1` title, uses the page’s publishing settings, and inherits the group channel (default `current`).
- **Option 2 (custom sidebar label)**: Switch to `page:` and add `label:`. The published sidebar displays your custom label instead of the page's `# H1` title (the heading inside the page stays unchanged).
- **Option 3 (scope or staging control)**: Add `targets` (limit to SaaS or BYOC) or `channel: next` (keep an unreleased page on UAT only before launching to Production).

```yaml
pages:
  # Option 1 (default): bare page ID
  # Uses the page's # H1 title and inherits the channel
  - auto-scaling

  # Option 2: custom sidebar label
  # Sidebar shows "Projects" instead of the page's # H1 title
  - page: manage-projects
    label: Projects

  # Option 3: restrict manual scope (targets) or stage on UAT (channel)
  - page: google-antigravity-plugin
    label: Google Antigravity Plugin
    targets: [saas]                     # Show in SaaS only
    channel: next                       # Standalone preview
```

| Field | Required | Purpose |
| --- | --- | --- |
| `page` | Yes (Options 2–3) | Lowercase hyphenated page folder ID. For Option 1 (no extra options), write the bare string (`- auto-scaling`). |
| `label` | Optional | Overrides the title shown in the left sidebar for this page (for example, shortening a long `# H1`). Omit to use the page's `# H1`. |
| `targets` | Optional | Use `[saas]` or `[paas]` to narrow the page’s publishing targets. You can only select manuals that the page publishes to. |
| `status` | Optional | Use `hidden` for a [pending Chinese translation](../chinese-guides/#translate-an-existing-english-guide). The entry reserves a place in the sidebar without publishing a page to UAT or Production. |
| `channel` | Optional | Inherits from the parent, defaulting to `current`. Choose `next` for UAT preview or `retire-in-next` to stage removal. [Check visibility and launch steps](../release-channels/). |
| `feature` or `retired_by` | Optional | [Introduce or retire this page with a feature](../feature-based-releases/#add-or-retire-a-whole-page). Use one binding without `channel` or `nav_only: true`. Groups and links cannot bind features. |

### Groups

Use a group entry when you want a collapsible sub-folder inside a section (such as `Tools > Agents & Prompts > Claude Code Plugin`). On the live site, a group renders as an expandable category with its child items nested underneath.

The fields `group`, `index`, `targets`, and `channel` configure the folder itself, while `pages:` holds its child entries using the same syntax as [Pages](#pages) (as well as nested sub-groups or [Links](#links)):

```yaml
- group: Agents & Prompts               # Collapsible folder heading
  index: agents-and-prompts             # Optional: clickable overview page
  targets: [saas]                       # Inherited by child entries
  pages:                                # Child items (see Pages / Links)
    - zilliz-skill
    - page: zilliz-codex-plugin
      label: Codex Plugin
```

| Field | Required | Purpose |
| --- | --- | --- |
| `group` | Yes | Sub-folder heading shown in the sidebar. |
| `pages` | Yes | Nested list of child items. Each item uses the same syntax as [Pages](#pages), nested groups, or [Links](#links). |
| `index` | Optional | `<page-id>` of an overview page bound to the folder heading itself. Without `index`, clicking the heading only expands or collapses its children. With `index`, clicking the heading opens that overview page while expanding the folder. |
| `targets` | Optional | `[saas]` or `[paas]`, inherited by all child entries in the group. |
| `channel` | Optional | `current` (default), `next`, or `retire-in-next`, inherited by child entries unless overridden. |

### Links

Use a link entry to add a clickable shortcut in the sidebar without mounting a new page there. It covers two common scenarios:

1. **Jump to another manual**: Let user guide readers navigate directly to an API Reference or Release notes page (for example, `Python` under `Client Libraries` pointing to `/reference/python`, or `Zilliz CLI` under `Tools` pointing to `/reference/cli/cli/overview`).
2. **Surface one guide in a second sidebar location**: Keep one primary position per manual and release channel. When readers should also find that page from another section (for example, listing `OpenAI` under `AI Models` when the page's primary home is under `Development`), add a link entry pointing to its `<page-id>`.

```yaml
# Scenario 1: jump to another manual (API Reference or Release notes)
- label: Zilliz CLI                     # Clickable sidebar text
  link: /reference/cli/cli/overview     # Absolute site path or https://

# Scenario 2: shortcut to an existing user guide (supports #anchor)
- label: OpenAI
  link: openai                          # Target page ID
  targets: [saas]                       # Optional
```

| Field | Required | Purpose |
| --- | --- | --- |
| `label` | Yes | Clickable text shown in the sidebar. |
| `link` | Yes | Destination in one of three formats: an absolute site path (`/reference/...` or `/docs/...`), an existing page shortcut (`<page-id>` or `<page-id>#anchor`), or an external URL (`https://...`). |
| `targets` | Optional | `[saas]` or `[paas]`. |
| `channel` | Optional | `current` (default), `next`, or `retire-in-next`. |

:::note[Japanese sidebar labels]
zdoc derives sidebar translation keys automatically from section, group, and link entries, so you do not need to write `key` fields in `toc/`. When you add or rename an English section, group, or link label, `toc-validate` prints a non-blocking `TOC_JA_LABEL_MISSING` notice until the Japanese label is updated in `config/translation/ja-JP-sidebar-labels.json`.
:::
