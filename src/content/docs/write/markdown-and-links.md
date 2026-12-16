---
title: Markdown, front matter, and links
description: Reference for source.md front matter, headings and stable anchors, MDX escaping, forbidden open-source terms, and internal links across zdoc User Guides.
---

All Git-managed User Guides in [zilliztech/zdoc](https://github.com/zilliztech/zdoc) compile to Docusaurus MDX. Use this reference for the baseline Markdown, front matter, anchor, and linking rules enforced by CI across the Global and China documentation sites.

## Front matter

Cloud-Only (`cloud-docs/guides/pages/<page-id>/source.md`) and Chinese (`localized-docs/zh-CN/guides/pages/<page-id>/source.md`) pages start with minimal YAML front matter followed by the page's `# H1` heading:

```markdown
---
title: "AWS KMS"                        # Matches the # H1 heading below
description: "Configure AWS KMS keys for customer-managed encryption."
# keywords: ["CMEK", "AWS KMS"]         # Optional SEO keywords list
---

# AWS KMS
```

- **Allowed keys (content metadata only)**: Only `title`, `description`, and optional `keywords`.
- **Publishing settings and status badges belong in `page.yaml` or `toc/`**: Never add `slug`, `id`, `sidebar_position`, `sidebar_label`, `displayed_sidebar`, `custom_edit_url`, `beta`, or `channel` to `source.md` (`SOURCE_SHELL_FORBIDDEN`). Separating content metadata (`source.md`) from publishing and status metadata (`page.yaml`) keeps Shared, Cloud-Only, and Chinese guides consistent and avoids triggering translation diffs when a feature status changes. To add badges such as Public Preview or Private Preview, set `metadata.beta` in `page.yaml` (see [Page status badges](../reuse-and-config/#page-status-badges-metadatabeta)).
- **Shared Guide overrides (`cloud-*.md`)**: Do not add front matter to `cloud-*.md` files under `shared-docs/guides/pages/`; zdoc derives front matter from [milvus-docs](https://github.com/milvus-io/milvus-docs) and `page.yaml`.

For a live example, inspect [`cloud-docs/guides/pages/aws-kms/source.md`](https://github.com/zilliztech/zdoc/blob/master/cloud-docs/guides/pages/aws-kms/source.md).

## Headings and stable anchors

Use one `# H1` at the top of each page, followed by sequential `##` and `###` headings without skipping levels or adding manual numbering (`1.`, `2.`).

When you rename an English heading that other pages link to, preserve the old anchor so existing cross-references do not break:

```markdown
## Configure key permissions {#set-iam-permissions}
```

Or place an explicit HTML anchor alias directly above the renamed heading:

```markdown
<a id="legacy-section-anchor"></a>

## Configure key permissions
```

In Chinese guides (`localized-docs/zh-CN/guides/`), keep the English anchor ID attached to translated headings so cross-page `#anchor` links stay aligned across locales (as in [`trie-index-type/source.md`](https://github.com/zilliztech/zdoc/blob/master/localized-docs/zh-CN/guides/pages/trie-index-type/source.md)):

```markdown
## 概述\{#overview}

### 过滤加速\{#filter-acceleration}
```

## Code blocks and MDX escaping

- Always include a language tag on fenced code blocks (`python`, `bash`, `json`, `yaml`, `go`, `java`, `javascript`).
- Because Docusaurus parses pages as **MDX**, unescaped angle brackets in regular text (such as `<cluster-id>` or `x < 10`) are parsed as JSX tags and fail the build. Wrap placeholders in backticks or escape bare `<`.
- Leave a blank line immediately after opening JSX wrapper tags and immediately before closing tags (`<Procedures>`, `<FeatureNote>`, `<include>`, `<NextChannel>`, `<Admonition>`) so inner Markdown lists and headings parse cleanly:

```markdown
<!-- Wrong: bare angle brackets break MDX; missing blank lines break lists -->
Set <cluster-id> when x < 10.
<FeatureNote variant="plan">
- Available on Dedicated clusters only.
</FeatureNote>

<!-- Right: placeholders in backticks; blank lines inside JSX wrapper -->
Set `<cluster-id>` when `x < 10`.

<FeatureNote variant="plan">

- Available on Dedicated clusters only.

</FeatureNote>
```

## Product names and forbidden terms

English Shared Guides and Cloud-Only Guides automatically run a product-name check governed by [`config/guides/en/product-names.yaml`](https://github.com/zilliztech/zdoc/blob/master/config/guides/en/product-names.yaml).

CI flags five open-source leftovers when they appear in Zilliz Cloud text:

- `Milvus`
- `localhost`
- `127.0.0.1`
- `root:Milvus`
- `milvus.yaml`

When a sentence genuinely needs to mention open-source Milvus (for example, compatibility statements or migration notes), add the exact phrase to the `allow:` list in [`product-names.yaml`](https://github.com/zilliztech/zdoc/blob/master/config/guides/en/product-names.yaml). To insert standard product names, endpoints, or tokens that adapt automatically across sites, use the shared variables in [Reuse, variables, and page.yaml](../reuse-and-config/#shared-variables-configguides).

## Internal links and cross-references

| Destination | How to write the link | Example |
| --- | --- | --- |
| **Another User Guide in the same manual** | Use a relative `./<page-id>` path (with optional `#anchor`). On dual-target English pages, `./` resolves automatically to `/docs/...` on SaaS and `/docs/byoc/...` on BYOC. | `[CMEK limitations](./cmek#limitations)` |
| **API Reference or another manual** | Use a site-root `/reference/...` path. | `[Create CMEK](/reference/restful/create-customer-managed-encryption-key-configuration-v2)` |
| **Upstream link inside a Shared Guide** | Keep standard Milvus links in milvus-docs; map Milvus slugs to Cloud slugs in [`shared-docs/guides/links.yaml`](https://github.com/zilliztech/zdoc/blob/master/shared-docs/guides/links.yaml). | Handled automatically at compile time |

### Link guardrails

- **Never leave `feishu.cn` links** in any Git-authored page. CI rejects Feishu URLs before merge.
- **Map new Shared links in `links.yaml`**: If `shared-docs-validate` reports an unmapped upstream link, add the Milvus-to-Cloud mapping in [`shared-docs/guides/links.yaml`](https://github.com/zilliztech/zdoc/blob/master/shared-docs/guides/links.yaml) instead of editing the upstream link in milvus-docs.
- **Check dual-target English pages**: When an English guide publishes to both `guides` (SaaS) and `guides-byoc` (BYOC), ensure every `./<page-id>` link target exists in both manuals, or wrap edition-specific links inside `<include target="saas">` or `<include target="paas">`.
