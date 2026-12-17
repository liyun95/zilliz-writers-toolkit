---
title: Reuse, variables, and page.yaml
description: Reference for page.yaml fields across Shared, Cloud-only, and Chinese guides, page status badges, Named blocks and transforms, SaaS/BYOC filtering, shared variables, and NextChannel syntax.
---

[zilliztech/zdoc](https://github.com/zilliztech/zdoc) avoids copy-paste drift across Milvus, Zilliz Cloud SaaS, Zilliz Cloud BYOC, and Chinese documentation by combining per-page `page.yaml` configuration with compile-time reuse directives. You do not need to memorize every field; your AI agent can scaffold `page.yaml` from these templates.

## Canonical `page.yaml` templates

Every Git-managed user guide lives in its own folder (`pages/<page-id>/`) with a `page.yaml` file.

### Shared English guide

Path: `shared-docs/guides/pages/<page-id>/page.yaml` (live example: [`filtered-search/page.yaml`](https://github.com/zilliztech/zdoc/blob/master/shared-docs/guides/pages/filtered-search/page.yaml))

```yaml
schema_version: 1                      # Always 1
source:
  file: site/en/userGuide/search-query-get/filtered-search.md
publish:
  - manual: guides                     # SaaS manual (/docs/<page-id>)
    path: tutorials/development/search-and-query/filtered-search
  - manual: guides-byoc                # BYOC manual (/docs/byoc/<page-id>)
    path: tutorials/development/search-and-query/filtered-search
metadata:                              # Optional page-level overrides
  beta: PUBLIC                         # Optional heading status badge
transforms:                            # Optional Cloud-only overrides
  - operation: add                     # add | replace | remove
    target:
      block: filtered-search-standard
      language: shell
    content:
      file: cloud-standard-cli.md
```

| Field | Required | Purpose |
| --- | --- | --- |
| `schema_version` | Yes | Config schema version; always `1`. |
| `source.file` | Yes | Repository-relative path to the upstream Markdown file in [milvus-io/milvus-docs](https://github.com/milvus-io/milvus-docs). |
| `publish` | Yes | List of target manuals (`guides` for SaaS, `guides-byoc` for BYOC) and their output `path` inside each manual. |
| `metadata` | Optional | Page status badge (`beta`; see [Page status badges](#page-status-badges-metadatabeta)) plus optional `title` or `description` overrides when Zilliz Cloud needs a different page title or summary from Milvus. |
| `transforms` | Optional | Ordered list of Cloud-only additions, replacements, or removals applied on top of the upstream Milvus file. See [Named blocks and transforms](#named-blocks-and-transforms-shared-guides). |

Never create or edit the sibling `lock.yaml` by hand; the Shared Docs Lock Bot and automated update and promote workflows maintain it.

### Cloud-only English guide

Path: `cloud-docs/guides/pages/<page-id>/page.yaml` (live example: [`aws-kms/page.yaml`](https://github.com/zilliztech/zdoc/blob/master/cloud-docs/guides/pages/aws-kms/page.yaml))

```yaml
schema_version: 1                      # Always 1
publish:
  - manual: guides                     # SaaS manual (/docs/<page-id>)
    path: tutorials/management/cmek/aws-kms
  - manual: guides-byoc                # Omit for SaaS-only pages
    path: tutorials/management/cmek/aws-kms
metadata:                              # Optional page metadata
  beta: PUBLIC                         # Optional heading status badge
  displayed_sidebar: releasesSidebar   # Release notes pages only
  deprecate_since: false               # Optional deprecation version or false
```

| Field | Required | Purpose |
| --- | --- | --- |
| `schema_version` | Yes | Config schema version; always `1`. |
| `publish` | Yes | List of target manuals (`guides` for SaaS, `guides-byoc` for BYOC) and their output `path`. Avoid changing an existing `path` casually; Japanese translations map against this relative path. |
| `metadata.beta` | Optional | Heading status badge next to `# H1`. See [Page status badges](#page-status-badges-metadatabeta). |
| `metadata.displayed_sidebar` | Optional | Set to `releasesSidebar` only on Release notes pages (`changelogs`, `release-notes-*`); omit for regular guides. |
| `metadata.deprecate_since` | Optional | Deprecation version string (or `false`). Omit on brand-new pages. |

Existing migrated pages also carry a `legacy_feishu` block (`doc_token` and `migrated_from_dev_sha`). Leave it untouched on existing pages, and omit it on brand-new pages.

### Chinese localized guide

Path: `localized-docs/zh-CN/guides/pages/<page-id>/page.yaml`

Choose the pattern that matches how the Chinese page is maintained:

```yaml
# Pattern A: Translated from an English shared guide
schema_version: 1                      # Always 1
mode: incremental                  # incremental | paused | manual | zh_only
en_source:
  manual: guides                   # English source manual (default: guides)
  shared_page: trie-index-type     # Matching shared guide <page-id>
sync_policy: independent           # independent | bilingual_sync
```

```yaml
# Pattern B: Translated from an English cloud-only guide
schema_version: 1
mode: incremental
en_source:
  manual: guides
  cloud_page: cost-optimization        # Matching cloud-only <page-id>
sync_policy: independent
# Optional: omit publish to inherit the English page's guides path, or set it explicitly
publish:
  - manual: guides                     # China site output path
    path: tutorials/management/cost-management/cost-optimization
```

```yaml
# Pattern C: China-only original page (no English source)
schema_version: 1
mode: zh_only                          # No en_source or .baseline.json
publish:
  - manual: guides
    path: tutorials/development/function/reranking-functions/model-based-rerankers/siliconflow-model-ranker
metadata:
  beta: PUBLIC                         # Optional heading status badge
```

| Field | Required | Purpose |
| --- | --- | --- |
| `schema_version` | Yes | Config schema version; always `1`. |
| `mode` | Yes | Sync mode: `incremental` (automated weekday translation PRs), `paused` (stop opening PRs while keeping `.baseline.json`), `manual` (notify on English diffs without editing `source.md`), or `zh_only` (China-only original page). |
| `en_source` | Conditional | Required unless `mode: zh_only` (forbidden when `mode: zh_only`). Sets `manual` (`guides`, default) and either `shared_page` or `cloud_page` (mutually exclusive English `page-id`). |
| `sync_policy` | Optional | `independent` (default, Chinese ships on its own schedule) or `bilingual_sync` (English and Chinese launch together). |
| `pause_reason` | Conditional | Required when `mode: paused` to explain why translation is paused. Pair with optional `follow_up` date or note. |
| `publish` | Optional | Declares China output `manual: guides` and `path`. Translated pages can omit `publish` to inherit the English page's `guides` path automatically; set it on `zh_only` pages (or when a translated page needs a custom output path). |
| `metadata` | Optional | Supports `beta` (see [Page status badges](#page-status-badges-metadatabeta)) and `displayed_sidebar: releasesSidebar` for Chinese release notes. |

Never add deprecated `owner` or `feishu_record_id` keys to localized `page.yaml` files; CI rejects them because review routing lives in `.github/CODEOWNERS`.

### Page status badges (`metadata.beta`)

Page heading tags (such as Public Preview or Private Preview) are configured in `page.yaml` under `metadata.beta` across all three tracks (never in `source.md` front matter or `toc/` YAML):

```yaml
metadata:
  beta: PUBLIC                     # Public Preview badge next to # H1
```

| Value | Badge meaning |
| --- | --- |
| `PUBLIC` | Public Preview |
| `PRIVATE` | Private Preview |
| `ON REQUEST` | On Request |
| `CONTACT SALES` | Contact Sales |
| `NEAR DEPRECATE` | Near Deprecation |
| `DEPRECATED` | Deprecated |

- Omit `beta` (or set `beta: false`) when a page needs no badge.
- Never set `beta: BYOC` (`CONFIG_BETA_INVALID`); BYOC visibility is controlled by listing `manual: guides-byoc` under `publish`.
- For a live example, inspect [`access-log-overview/page.yaml`](https://github.com/zilliztech/zdoc/blob/master/cloud-docs/guides/pages/access-log-overview/page.yaml).

## Named blocks and `transforms` (shared guides)

When a shared guide needs a Cloud-specific paragraph, an extra Cloud CLI tab, or a removed Milvus-only section:

1. Wrap the boundary in [milvus-io/milvus-docs](https://github.com/milvus-io/milvus-docs) with HTML comment markers (`md2md` strips these markers before publishing open-source Milvus docs):

   ```markdown frame="none"
   <!-- doc:block:start id="create-collection-note" -->
   Milvus standalone stores metadata in embedded etcd by default.
   <!-- doc:block:end id="create-collection-note" -->
   ```

2. Declare each edit under `transforms:` in `page.yaml` inside zdoc, placing multi-line Cloud Markdown in a sibling `cloud-*.md` file (or inline `lines:` for short code-line replacements):

   ```yaml
   transforms:
     # Add a Cloud-only paragraph after a Named block
     - operation: add                  # add | replace | remove
       position: after                 # before | after (block-level add only)
       target:
         block: create-collection-note
       content:
         file: cloud-note.md           # Sibling Markdown file in this folder

     # Add a Cloud CLI tab to an existing code block
     - operation: add
       target:
         block: filtered-search-standard
         language: shell               # Targets one language tab
       content:
         file: cloud-standard-cli.md

     # Swap specific lines inside a code tab
     - operation: replace
       target:
         block: bm25-search
         language: python
         lines: '"metric_type": "BM25",'
       content:
         lines: '"metric_type": "BM25", # Cloud default'
   ```

   | Field | Required | Purpose |
   | --- | --- | --- |
   | `operation` | Yes | `add` (insert content or a language tab), `replace` (swap matched content), or `remove` (hide a Milvus-only block, tab, or code lines). |
   | `target.block` | Yes | Block ID matching `<!-- doc:block:start id="<id>" -->` ... `<!-- doc:block:end id="<id>" -->` in upstream milvus-docs. |
   | `target.language` | Optional | Limits the transform to one language tab (such as `shell` or `python`) inside the Named block. |
   | `target.lines` | Optional | 1 to 5 consecutive non-blank code lines inside `target.language` to target (requires `target.language`). |
   | `position` | Conditional | Required (`before` or `after`) for block-level `add` and line-level `add`. Omit for language-tab `add`, `replace`, or `remove`. |
   | `content` | Conditional | Required for `add` and `replace` (omitted for `remove`). Use `file: cloud-*.md` for block or tab transforms, or `lines:` for line-level transforms. |
   | `channel` | Optional | `current` (production only) or `next` (UAT only) when a transform applies to one release channel. |

## SaaS vs BYOC filtering (`<include>`)

In English `cloud-docs/guides/`, a single `source.md` often publishes to both `guides` (SaaS) and `guides-byoc` (BYOC). Untagged content appears in both manuals; use `<include>` (or `<exclude>`) only for deployment-specific differences:

```markdown
<include target="saas">

## Procedures

Log in to the [Zilliz Cloud console](https://cloud.zilliz.com/login)
and select <UI>Security</UI> > <UI>CMEK</UI>.

</include>

<include target="paas">

## Procedures

Open your BYOC data-plane project and set the KMS key ARN in settings.

</include>
```

- `target="saas"` matches `guides` (SaaS); `target="paas"` matches `guides-byoc` (BYOC). Both `<include target="...">` and `<exclude target="...">` are supported.
- Leave blank lines immediately inside opening and closing tags so headings and lists parse cleanly.
- Never use `target="next"` or `target="current"` on `<include>`; release channel gating uses `<NextChannel>`.

## Shared variables (`config/guides/`)

Shared handbook variables live in [`config/guides/en/Variables.json`](https://github.com/zilliztech/zdoc/blob/master/config/guides/en/Variables.json) (English) and [`config/guides/zh-CN/Variables.json`](https://github.com/zilliztech/zdoc/blob/master/config/guides/zh-CN/Variables.json) (Chinese).

Reference variables with `{{var.<key>}}`. Current built-in keys:

| Placeholder | English value | Chinese value |
| --- | --- | --- |
| `{{var.product_name}}` | `Zilliz Cloud` | `Zilliz Cloud` |
| `{{var.connection_target}}` | `your cluster` | `您的集群` |
| `{{var.example_endpoint}}` | `YOUR_CLUSTER_ENDPOINT` | `YOUR_CLUSTER_ENDPOINT` |
| `{{var.example_token}}` | `YOUR_CLUSTER_TOKEN` | `YOUR_CLUSTER_TOKEN` |

Always check the live `Variables.json` file before introducing a new placeholder key.

## Block-level channel gating (`<NextChannel>`)

Use `<NextChannel>` only in **Cloud-only English pages (`cloud-docs/guides/`)** and **China-only or manual Chinese pages (`mode: zh_only` or `manual`)** when staging a new section or updated wording inside an already-published (`current`) page so it appears on UAT (`next`) only. Do **not** hand-write `<NextChannel>` in shared guides (`shared-docs/guides/`) or incremental Chinese translations (`mode: incremental`); zdoc's merge and translation pipelines generate and clean up those tags automatically.

```mdx
<NextChannel action="include">

This parameter ships in the upcoming release and is visible on UAT only.

</NextChannel>

<NextChannel action="exclude">
Current production wording.
</NextChannel>
<NextChannel action="include">
Replacement wording for the upcoming release.
</NextChannel>
```

Inside fenced code blocks, use comment directives to gate individual lines or multi-line spans (`#`, `//`, `/* ... */`, and `<!-- ... -->` comment styles are supported):

```python
client.create_collection(
    collection_name="demo",
    # current-channel-next-line
    dimension=768,
    # next-channel-start
    dimension=1536,
    enable_dynamic_field=True,
    # next-channel-end
)
```

- `action="include"` (and `next-channel-*`) renders on UAT (`next`); `action="exclude"` (and `current-channel-*`) renders on Production (`current`).
- Never nest `<NextChannel>` tags, and do not add `<NextChannel>` inside a page whose page-level channel in `toc/` is already `next` or `retire-in-next`.
- Never place embargoed or confidential details inside `<NextChannel>`. It is soft runtime gating; see [Release channels and retirement](../../workflows/release-channels/).
