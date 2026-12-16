---
title: Sidebar navigation
description: Reference for User Guides sidebar YAML files under toc/ in zdoc, including file layout, top-level sections, extra sidebars, and page, group, and link entries.
---

In [zilliztech/zdoc](https://github.com/zilliztech/zdoc), the left sidebar for Global and China User Guides is maintained as YAML files on `master` under [`toc/en/guides/`](https://github.com/zilliztech/zdoc/tree/master/toc/en/guides) and [`toc/zh-CN/guides/`](https://github.com/zilliztech/zdoc/tree/master/toc/zh-CN/guides). Edit these files in a normal pull request (alongside a new page or in a dedicated navigation PR); GitHub Actions (`toc-validate`) checks syntax, page IDs, links, and `page.yaml` target alignment automatically.

Every Git-owned User Guide page must appear in `toc/` unless its `page.yaml` sets `unlisted: true` (`TOC_ORPHAN_PAGE`). Never hard-delete a live page from `toc/`; follow the two-step flow in [Release channels and retirement](../release-channels/) instead.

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
    key: category:tutorials/deployment  # Stable ID for ja-JP labels
    targets: [paas]                     # EN only: [saas] or [paas]
  - group: Get Started
    file: get-started.yaml
    key: category:tutorials/get-started # Omit targets to publish to both
```

| Field | Required | Purpose |
| --- | --- | --- |
| `group` | Yes | Top-level section title shown in the sidebar. |
| `file` | Yes | Matching `.yaml` filename in the same folder (for example, `get-started.yaml`). Every `.yaml` file in the directory must be registered in `index.yaml`, and every listed file must exist (`TOC_INDEX_FILE_MISMATCH`). |
| `key` | Optional | Stable identifier (`category:<path>`) used to match Japanese (`ja-JP`) sidebar label translations. Never change an existing `key`. |
| `targets` | Optional (English only) | Scopes the section to `[saas]` or `[paas]` (BYOC). Omit to include the section in both English manuals. |

:::note[How `key` syntax works]
A `key` follows `<prefix>:<path>` and keeps Japanese (`ja-JP`) sidebar labels matched even if you rename or move an English label:

- **`category:<path>`**: Top-level sections in `index.yaml` and collapsible `group` folders (for example, `category:tutorials/tools/agents-and-prompts`).
- **`link:<path>`**: Cross-manual or external `link` entries (for example, `link:tutorials/tools/zilliz-cli`).
- **`ref:<path>`**: In-site shortcut `link` entries pointing to another User Guide `<page-id>` (for example, `ref:tutorials/ai-models/text-embedding-models/openai`).

**Practical rule**: Never rename or delete an existing `key`. If you omit `key` on a new section or group, zdoc derives `category:<path>` automatically (and falls back to `label` on a new link). Your PR still passes; until a Japanese translation is added, the Japanese sidebar falls back to the English label.
:::

Inspect live files in [`toc/en/guides/index.yaml`](https://github.com/zilliztech/zdoc/blob/master/toc/en/guides/index.yaml) and [`toc/zh-CN/guides/index.yaml`](https://github.com/zilliztech/zdoc/blob/master/toc/zh-CN/guides/index.yaml).

### Extra sidebars

Release notes render with a standalone sidebar separate from the main User Guides tree. `index.yaml` registers it under `extra_sidebars`:

```yaml
extra_sidebars:
  releasesSidebar:                      # Fixed slot for Release notes
    file: releases.yaml                 # Target file (name configurable)
    key: category:tutorials/get-started/release-notes
    label: Release notes                # Sidebar label
    targets: [saas]                     # Release notes publish to SaaS only
```

Currently `extra_sidebars` accepts only the `releasesSidebar` slot, while `file` can point to any `.yaml` file in the same folder (currently `releases.yaml`). Release notes currently publish to the SaaS manual only (`targets: [saas]`). When publishing monthly release notes, add the new page entry at the top of that file using standard [Pages](#pages) syntax.

## Section files (`<section>.yaml`)

Each section file contains one top-level `pages:` list built from three sidebar item types: **pages**, **groups**, and **links**. Examples below use multi-line YAML for readability; existing files in zdoc also use equivalent single-line object syntax (`- { page: manage-projects, label: Projects }`), and both forms work identically.

Inspect live files in [`toc/en/guides/get-started.yaml`](https://github.com/zilliztech/zdoc/blob/master/toc/en/guides/get-started.yaml) and [`toc/en/guides/tools.yaml`](https://github.com/zilliztech/zdoc/blob/master/toc/en/guides/tools.yaml).

### Pages

Use a page entry to place a User Guide page in the sidebar. Choose from three progressive options depending on how much control you need:

- **Option 1 (default)**: Write only the bare `<page-id>`. The published sidebar shows the page's `# H1` title, follows the manuals declared in `page.yaml`, and publishes to **both UAT and Production** (`current`).
- **Option 2 (custom sidebar label)**: Switch to `page:` and add `label:`. The published sidebar displays your custom label instead of the page's `# H1` title (the heading inside the page stays unchanged).
- **Option 3 (scope or staging control)**: Add `targets` (limit to SaaS or BYOC on English docs) or `channel: next` (keep an unreleased page on UAT only before launching to Production).

```yaml
pages:
  # Option 1 (default): bare page ID
  # Uses the page's # H1 title and publishes to both UAT and Production
  - auto-scaling

  # Option 2: custom sidebar label
  # Sidebar shows "Projects" instead of the page's # H1 title
  - page: manage-projects
    label: Projects

  # Option 3: restrict manual scope (targets) or stage on UAT (channel)
  - page: google-antigravity-plugin
    label: Google Antigravity Plugin
    targets: [saas]                     # EN only: show in SaaS only
    channel: next                       # Required for UAT-only new pages
```

| Field | Required | Purpose |
| --- | --- | --- |
| `page` | Yes (Options 2–3) | Lowercase hyphenated page folder ID. For Option 1 (no extra options), write the bare string (`- auto-scaling`). |
| `label` | Optional | Overrides the title shown in the left sidebar for this page (for example, shortening a long `# H1`). Omit to use the page's `# H1`. |
| `targets` | Optional (English only) | `[saas]` or `[paas]` to show this entry in only one English manual. Omit to follow `publish` in `page.yaml`. You can narrow targets here, but cannot add a target missing from `page.yaml` (`TOC_TARGET_EXCEEDS_PAGE`). |
| `channel` | Optional | Controls environment visibility: `current` (default, publishes to both UAT and Production), `next` (UAT only, hidden from Production), or `retire-in-next` (kept on Production while hidden on UAT). Always set `channel: next` for unreleased pages. See [Release channels and retirement](../release-channels/). |

### Groups

Use a group entry when you want a collapsible sub-folder inside a section (such as `Tools > Agents & Prompts > Claude Code Plugin`). On the live site, a group renders as an expandable category with its child items nested underneath.

The fields `group`, `key`, `index`, `targets`, and `channel` configure the folder itself, while `pages:` holds its child entries using the same syntax as [Pages](#pages) (as well as nested sub-groups or [Links](#links)):

```yaml
- group: Agents & Prompts               # Collapsible folder heading
  key: category:tutorials/tools/agents-and-prompts
  index: agents-and-prompts             # Optional: clickable overview page
  targets: [saas]                       # Optional (EN only): inherited
  pages:                                # Child items (see Pages / Links)
    - zilliz-skill
    - page: zilliz-codex-plugin
      label: Codex Plugin
```

| Field | Required | Purpose |
| --- | --- | --- |
| `group` | Yes | Sub-folder heading shown in the sidebar. |
| `pages` | Yes | Nested list of child items. Each item uses the same syntax as [Pages](#pages), nested groups, or [Links](#links). |
| `key` | Optional | Stable identifier (`category:<path>`) for Japanese (`ja-JP`) sidebar label translations. Never change an existing `key`. |
| `index` | Optional | `<page-id>` of an overview page bound to the folder heading itself. Without `index`, clicking the heading only expands or collapses its children. With `index`, clicking the heading opens that overview page while expanding the folder. |
| `targets` | Optional (English only) | `[saas]` or `[paas]`, inherited by all child entries in the group. |
| `channel` | Optional | `current` (default), `next`, or `retire-in-next`, inherited by child entries unless overridden. |

### Links

Use a link entry to add a clickable shortcut in the sidebar without mounting a new page there. It covers two common scenarios:

1. **Jump to another manual**: Let User Guides readers navigate directly to an API Reference or Release notes page (for example, `Python` under `Client Libraries` pointing to `/reference/python`, or `Zilliz CLI` under `Tools` pointing to `/reference/cli/cli/overview`).
2. **Surface one Guide in a second sidebar location**: Each `<page-id>` can appear only once as a regular page entry per manual. When readers should also find that page from another section (for example, listing `OpenAI` under `AI Models` when the page's primary home is under `Development`), add a link entry pointing to its `<page-id>`.

```yaml
# Scenario 1: jump to another manual (API Reference or Release notes)
- label: Zilliz CLI                     # Clickable sidebar text
  link: /reference/cli/cli/overview     # Absolute site path or https://
  key: link:tutorials/tools/zilliz-cli  # Stable ID (link: prefix)

# Scenario 2: shortcut to an existing User Guide (supports #anchor)
- label: OpenAI
  link: openai                          # Target page ID
  key: ref:tutorials/ai-models/text-embedding-models/openai
  targets: [saas]                       # Optional (EN only)
```

| Field | Required | Purpose |
| --- | --- | --- |
| `label` | Yes | Clickable text shown in the sidebar. |
| `link` | Yes | Destination in one of three formats: an absolute site path (`/reference/...` or `/docs/...`), an existing page shortcut (`<page-id>` or `<page-id>#anchor`), or an external URL (`https://...`). |
| `key` | Optional | Stable identifier (`link:<path>` for cross-manual links, `ref:<path>` for in-site page shortcuts) for Japanese (`ja-JP`) sidebar label translations. Never change an existing `key`. |
| `targets` | Optional (English only) | `[saas]` or `[paas]`. |
| `channel` | Optional | `current` (default), `next`, or `retire-in-next`. |
