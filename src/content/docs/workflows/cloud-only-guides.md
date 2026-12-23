---
title: Cloud-only guides
description: Edit or add an English guide in zdoc, choose the target manuals, and verify what readers see in SaaS and BYOC.
---

Writers maintain Cloud-only guides in zdoc for SaaS, BYOC, or both. For content from Milvus, see [Guides shared with Milvus](../shared-guides/).

## How a Cloud-only guide is organized

Each English Cloud-only guide has a folder under [`cloud-docs/guides/pages/`](https://github.com/zilliztech/zdoc/tree/master/cloud-docs/guides/pages). The folder name is the page ID.

```text
<page-id>/
├── source.md
└── page.yaml
```

| File | Purpose | Maintainer |
| --- | --- | --- |
| [source.md](../../write/markdown-and-links/#set-page-metadata) | Contains the title, description, and body of the guide. | Writer |
| [page.yaml](../../write/reuse-and-config/#cloud-only-guide-template) | Specifies the target manuals and the output path for each one. | Writer |

The [English sidebar](../sidebar-navigation/) lists the page ID separately in `toc/en/guides/`.

## Choose the target manuals

The `publish` field in [page.yaml](../../write/reuse-and-config/#cloud-only-guide-template) is **required**. Add one entry for each target manual. Each entry needs a `manual` value and an output `path`.

| Where the page should appear | What to list under `publish` |
| --- | --- |
| SaaS only | `guides` |
| BYOC only | `guides-byoc` |
| Both manuals | `guides` and `guides-byoc` in separate entries |

If a page appears in both manuals but **one step** applies only to SaaS, keep both entries in `page.yaml` and apply a [content filter](../../write/reuse-and-config/#show-different-content-in-saas-and-byoc) to that step in `source.md`. Preview both manuals. The new step should appear in SaaS, and the BYOC page should stay unchanged.

## Edit an existing guide

[Find the page ID](../../get-started/routing-map/) and check which manuals use the guide.

- **Correct the wording.** Edit `source.md`. Keep the page ID and paths unchanged. If the passage has a pending update, check the correction in both the current and preview views.
- **Change the target manuals.** Update `publish`. Check for [sidebar restrictions](../sidebar-navigation/#how-sidebar-defaults-work) in `targets` on the entry, its groups, and its section. Verify the sidebar and direct URL in both manuals.
- **Move or rename a sidebar entry.** [Edit the sidebar](../sidebar-navigation/#update-the-sidebar) and confirm the original URL still opens the guide.

[Preview the affected manuals and open a PR](../release-status/#prepare-your-changes).

## Add a Cloud-only guide

On a branch in [zdoc](https://github.com/zilliztech/zdoc), submit both files and the sidebar entry in one pull request to `master`.

1. **Choose a page ID.** Use a lowercase, hyphenated ID unique across Cloud and shared guides.
2. **Write `source.md`.** Start with the [title and description](../../write/markdown-and-links/#set-page-metadata). Match the first heading to the title.
3. **Create `page.yaml`.** Use the [Cloud-only guide template](../../write/reuse-and-config/#cloud-only-guide-template) to set an output path for each target manual.
4. **Choose when the page should appear.** For a product launch, [use a feature](../feature-based-releases/#add-or-retire-a-page). For an independent preview, [set the page channel](../release-channels/#preview-and-publish-a-page-or-group). A page without either setting inherits its parent’s channel and may appear in `current`.
5. **[Add the sidebar entry](../sidebar-navigation/#add-pages-and-groups).** Include the release setting you chose.

Before you [submit the PR](../release-status/#prepare-your-changes), check the sidebar and direct URL in both views. The page should open only where you expect.
