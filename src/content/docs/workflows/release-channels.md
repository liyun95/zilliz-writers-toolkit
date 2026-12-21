---
title: Release channels and retirement
description: How UAT (next) and Production (current) channels work in zdoc, how to stage new pages or in-page edits, and how to safely retire or split live User Guides.
---

[zilliztech/zdoc](https://github.com/zilliztech/zdoc) drives both **UAT (`next`)** and **Production (`current`)** from one build. By default, every entry you merge to `master` publishes to both environments. Use release channels whenever you need UAT and Production to show different states temporarily:

| `channel` value | Production | UAT | When to use |
| --- | --- | --- | --- |
| **`current`** (default when omitted) | Visible | Visible | Live documentation published to both environments. |
| **`next`** | Hidden (404) | Visible | Unreleased pages or groups you want to preview on UAT before launch. |
| **`retire-in-next`** | Visible | Hidden (404) | Live pages scheduled for removal or splitting so UAT previews the cleanup without breaking Production. |

## Stage a new page or group (`channel: next`)

Use `channel: next` in `toc/` when a feature has not launched yet and the whole page (or an entire sidebar group) should appear on UAT only. This works across all User Guide tracks (Shared, Cloud-Only, and Chinese).

1. **Stage on UAT**: Add `channel: next` to the page or group entry in the matching section YAML under [`toc/en/guides/`](https://github.com/zilliztech/zdoc/tree/master/toc/en/guides) or [`toc/zh-CN/guides/`](https://github.com/zilliztech/zdoc/tree/master/toc/zh-CN/guides). Because entries without `channel` default to `current` (both UAT and Production), always add `channel: next` for unreleased pages:

   ```yaml
   - page: google-antigravity-plugin
     label: Google Antigravity Plugin
     channel: next                     # UAT only; hidden (404) on Prod
   ```

   On Production, `channel: next` entries are excluded from sidebars, search, sitemaps, `.md` copies, and `llms.txt`, and direct URLs return 404. If a PR adds a brand-new page to `toc/` without `channel: next`, `toc-validate` posts an inline warning in **Files changed** and a PR summary table so you can confirm whether it should ship straight to Production.

2. **Launch to Production**: When the feature ships, remove the `channel: next` line so the entry returns to default `current`, and merge to `master`:

   ```yaml
   - page: google-antigravity-plugin
     label: Google Antigravity Plugin  # No channel = live on UAT and Prod
   ```

## Stage edits inside a live page (`<NextChannel>`)

Use `<NextChannel>` when a **Cloud-Only English page (`cloud-docs/guides/`)** or a **China-only / manual Chinese page (`mode: zh_only` or `manual`)** is already live on Production (`current`), and you want to preview updated paragraphs or code lines on UAT without hiding the whole page.

1. **Stage on UAT**: Wrap UAT-only additions in `<NextChannel action="include">`. To swap existing wording cleanly, pair `<NextChannel action="exclude">` (Production only) with `<NextChannel action="include">` (UAT only):

   ```mdx
   <NextChannel action="exclude">
   Current production wording.
   </NextChannel>
   <NextChannel action="include">
   Updated wording shown on UAT only.
   </NextChannel>
   ```

   For staging individual lines inside fenced code blocks (`# next-channel-start` / `# current-channel-start`), see [Reuse, variables, and page.yaml](../../write/reuse-and-config/#block-level-channel-gating-nextchannel). Do not use `<NextChannel>` inside a page whose `toc/` channel is already `next` or `retire-in-next`.

   **Do not put confidential launches in `<NextChannel>`**: `<NextChannel>` is soft runtime gating. Prerendered HTML, `.md` copies, and `llms.txt` show the Production (`current`) view, but `include` text still ships in the browser JS bundle so UAT can render it. Keep embargoed changes on an unmerged branch until launch.

2. **Launch to Production**: Delete `<NextChannel action="exclude">` blocks, remove the `<NextChannel action="include">` wrapper tags (keeping the updated text inside), and merge to `master`.

:::note[What about shared guides, translated Chinese pages, and API references?]
Do not hand-write `<NextChannel>` in these tracks:

- **Shared User Guides (`shared-docs/guides/`)**: Upstream updates are staged on UAT and promoted to Production automatically through `lock.yaml`; see [Sync upstream Milvus updates and promote to Production](../shared-guides/#sync-upstream-milvus-updates-and-promote-to-production).
- **Translated Chinese Guides (`mode: incremental`)**: The weekday translation bot mirrors and cleans up `<NextChannel>` boundaries automatically from the English output; see [Review an automated translation PR](../chinese-guides/#review-an-automated-translation-pr).
- **API and SDK References**: Milvus SDKs stage new pages automatically via `lock.yaml` (`next` vs `current`; see [Milvus SDK references](../sdk-references/)), REST uses `x-next-channel` inside OpenAPI fragments (see [REST API reference](../rest-reference/)), and Terraform and Cloud SDK use `nextChannel: "include"` inside page fragments (see [CLI, Terraform, and Cloud SDK references](../cloud-tool-references/)).
:::

## Retire or split a live page (`retire-in-next`)

Never hard-delete a live page directly from `toc/`. When retiring an obsolete page or splitting one live page into multiple new pages, use a two-stage rollout so Production never hits broken routes while UAT previews the final layout:

1. **Stage on UAT**: Mark the retiring page with `channel: retire-in-next`. If you are splitting or replacing it, add the replacement pages in the **same PR** using **new slugs** and `channel: next` (never reuse the old slug while the retiring page still exists):

   ```yaml
   # Step 1: Production serves legacy-auth; UAT previews the new split
   - page: legacy-auth
     channel: retire-in-next           # Visible on Prod; hidden on UAT
   - page: api-keys
     channel: next                     # New slug; visible on UAT only
   - page: service-accounts
     channel: next                     # New slug; visible on UAT only
   ```

2. **Remove and launch together**: Once UAT looks right, open one PR to `master` that removes the retired entry from `toc/`, deletes its source folder under `shared-docs/`, `cloud-docs/`, or `localized-docs/`, and deletes `channel: next` from any replacement pages:

   ```yaml
   # Step 2: Old page deleted; replacement pages live on UAT and Prod
   - page: api-keys
   - page: service-accounts
   ```

3. **Add a 301 redirect after publishing (optional)**: If external links point to the retired URL, open a follow-up PR to zdoc `master` adding a `return 301` block to [`deploy/en/nginx.conf`](https://github.com/zilliztech/zdoc/blob/master/deploy/en/nginx.conf) (or [`deploy/zh-CN/nginx.conf`](https://github.com/zilliztech/zdoc/blob/master/deploy/zh-CN/nginx.conf) for the China site) **only after Step 2 has published**:

   ```nginx
   # In deploy/en/nginx.conf (or deploy/zh-CN/nginx.conf) on zdoc master
   location = /docs/legacy-auth {
       return 301 /docs/api-keys;
   }
   ```

   Always deploy Step 2 before the 301 redirect. Deploying a 301 early redirects Production visitors to a replacement page that is still gated as `next` (404).

:::note[Retiring an API or SDK reference page]
Reference pages do not use `toc/`. To permanently remove or rename a live English reference page, declare the retirement in [`config/reference-retirements.json`](https://github.com/zilliztech/zdoc/blob/master/config/reference-retirements.json) in a `master` PR alongside your source edit, and never delete translated Chinese or Japanese reference files by hand.
:::
