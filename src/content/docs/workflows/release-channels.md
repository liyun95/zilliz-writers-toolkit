---
title: Release channels and retirement
description: Check current, NEXT, hidden and pending translations in Git TOC. Compare UAT and production sidebars, direct URLs and search, then launch or retire a guide.
---

In [zilliztech/zdoc](https://github.com/zilliztech/zdoc), choose a whole page's release channel in the [Git TOC](../sidebar-navigation/#pages). An entry inherits its group's channel. At the root the default is `current`. A channel controls what readers can see **once that revision is deployed**. Merging a channel change triggers [automatic publication to `dev`](../../get-started/branches-and-prs/#track-a-merge-through-uat). Each website continues to serve its deployed revision until the release owner updates it.

For an independently timed English Cloud change, start with [Feature-based releases](../feature-based-releases/). A single ID can control several paragraphs and page entries. Use the steps below for standalone page changes and existing channel markup. Keep feature-bound entries and wrappers intact when promoting by ID.

| Entry | UAT (`next`) | Production (`current`) |
| --- | --- | --- |
| `current` | Listed and accessible by URL | Listed and accessible by URL |
| `channel: next` | Listed, URL opens with an unreleased-feature notice | Absent from navigation, direct URL returns 404 |
| `channel: retire-in-next` | Absent from navigation, direct URL returns 404 | Listed and accessible by URL |
| `status: hidden` | Reserved entry without an active page | Reserved entry without an active page |

These results assume the page has one placement and its own route. A navigation move that keeps a route in both channels can leave the URL accessible in both.

**Hidden is a registration status.** Use it for a [pending first translation](../chinese-guides/#translate-an-existing-english-guide). It supplies no UAT preview or access control. Pending describes missing translation files. Adding them does not remove `hidden`.

## Stage a new page or group (`channel: next`)

For a standalone preview, add `channel: next` in the same PR as the new page or set it on the parent group. The [English tools section](https://github.com/zilliztech/zdoc/blob/master/toc/en/guides/tools.yaml) and [Chinese tools section](https://github.com/zilliztech/zdoc/blob/master/toc/zh-CN/guides/tools.yaml) both stage `google-antigravity-plugin`. Review each site's entry separately.

```yaml
- page: google-antigravity-plugin
  label: Google Antigravity Plugin
  channel: next
```

### Check navigation, direct URLs and search

On the matching UAT build, open **Tools → Agents & Prompts**. Test `/docs/google-antigravity-plugin` and `/docs/byoc/google-antigravity-plugin` directly. On the corresponding production build, a NEXT-only route should return 404 even if a search result still points to it.

NEXT pages carry `noindex` and are omitted from the sitemap, static `.md` copies and `llms.txt`. English search uses a separate index. UAT visibility does not guarantee a search hit. The Chinese local index can still show the title on production. Verify the route itself. Keep confidential content off merged branches.

### Launch a page explicitly

When the feature is ready, open another reviewed PR. Remove `channel: next` if the parent resolves to `current`, or explicitly set `channel: current` for the launching entry. Here is the proposed English edit.

```text
-      - { page: google-antigravity-plugin, label: Google Antigravity Plugin, channel: next }
+      - { page: google-antigravity-plugin, label: Google Antigravity Plugin }
```

Check **TOC Production Publish Check** under `toc-validate`. A brand-new `current` page gets a warning. An existing `next` or `hidden` entry moving to `current` appears in the promotion summary. Neither a green check nor elapsed time launches a page. [Verify the release separately](../../get-started/branches-and-prs/#verify-the-deployment).

## Stage edits inside a live page (`<NextChannel>`)

Keep `<NextChannel>` for existing channel-based edits or line-level code changes on a live page. Never mix these tags or channel code directives with `<Feature>` on the same page. You can write these tags in Cloud-only English guides and Chinese guides in `zh_only` or `manual` mode.

1. Wrap new text in `<NextChannel action="include">`. When replacing an existing paragraph, keep the old text in an `exclude` block for production.

   ```mdx
   <NextChannel action="exclude">
   Current production wording.
   </NextChannel>
   <NextChannel action="include">
   Updated wording shown on UAT only.
   </NextChannel>
   ```

   For staging individual lines inside fenced code blocks (`# next-channel-start` / `# current-channel-start`), see [Reuse, variables, and page.yaml](../../write/reuse-and-config/#block-level-channel-gating-nextchannel). Do not use `<NextChannel>` inside a page whose `toc/` channel is already `next` or `retire-in-next`.

   Prerendered HTML, `.md` copies and `llms.txt` show the production view. Both variants still ship in the browser JavaScript.

2. To launch, delete `<NextChannel action="exclude">` blocks, remove the `<NextChannel action="include">` wrapper tags (keeping the updated text inside), and submit the change for review and release.

:::note[What about shared guides, translated Chinese pages, and API references?]
Leave `<NextChannel>` tags to automation in these tracks:

- **Shared user guides** use [explicit pin review and promotion](../shared-guides/#promote-a-verified-pin) for upstream changes.
- **Incremental Chinese translations** inherit the tags from English. [Check that they match](../chinese-guides/#review-an-automated-translation-pr).
- **API and SDK references**: Milvus SDKs stage new pages via `lock.yaml` (`next` vs `current`; see [Milvus SDK references](../sdk-references/)), REST uses `x-next-channel` inside OpenAPI fragments (see [REST API reference](../rest-reference/)), and Terraform and Cloud SDK use `nextChannel: "include"` inside page fragments (see [CLI, Terraform, and Cloud SDK references](../cloud-tool-references/)).
:::

## Retire or split a live page (`retire-in-next`)

Never hard-delete a live page directly from `toc/`. When retiring an obsolete page or splitting one live page into multiple new pages, use a two-stage rollout to preview the final layout on UAT before the production change:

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

2. **Review removal and launch together**: Once UAT looks right, open one PR to `master` that removes the retired entry from `toc/`, deletes its source folder under `shared-docs/`, `cloud-docs/`, or `localized-docs/`, and deletes `channel: next` from any replacement pages:

   ```yaml
   # Step 2: Replacement pages eligible for both deployments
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
