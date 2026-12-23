---
title: Feature-based releases
description: Preview one change across English Cloud guides, check the impact of releasing it alone, and hand off a reviewed candidate for deployment.
---

Use one feature ID for all the text and pages that should launch together. For example, a new capability can change both a setup guide and a limits page. A writer can preview both changes today and release them later while another capability stays in preview.

In [zilliztech/zdoc](https://github.com/zilliztech/zdoc), a feature selects the content for two views. UAT normally shows `next`. Production shows `current`. Jenkins deploys the built site. Keep confidential information out of both views because a single image can contain both.

Try the interactive exercise in [From edit to live page](../../get-started/writer-walkthrough/) to compare preview, release and withdrawal in both manuals.

## Choose how to stage the change

Writers maintain Cloud-only guides, such as billing instructions, directly in zdoc. Shared guides reuse upstream Milvus content, such as a tutorial on building an index.

| What you're changing | What to use |
| --- | --- |
| A correction that should appear in both views | Edit ordinary prose outside any feature. For a correction inside a replacement, check both versions manually. |
| A new, independently timed change to English Cloud prose | Use the same `<Feature>` ID in every affected paragraph. |
| A whole English or Chinese guide tied to that launch | Bind its [individual page entry](#add-or-retire-a-whole-page) to the ID. |
| Standalone page or group preview, or a page that already uses channel tags or code directives | Keep the [channel workflow](../release-channels/). Migrate a legacy page separately after comparing both views. |
| Shared upstream content, Chinese prose or a reference manual | Follow [Shared pin promotion](../shared-guides/#promote-a-verified-pin), [Chinese guides](../chinese-guides/) or the [reference workflow](../reference-overview/). |

## Register a feature

In the [StructArray pilot](https://github.com/zilliztech/zdoc/pull/2562), two existing English guides described how an external collection can select fields from a source collection. The writer linked both previews to one declaration. Use a new ID for your own work.

Create `releases/features/<your-id>.yaml` on a branch targeting `master`. The existing `external-collection-structarray-projection.yaml` below is an example. Replace the ID and summary with your own. Include the declaration, source edits and any new page files and TOC entries in the same PR.

```yaml
id: external-collection-structarray-projection
summary: Project selected StructArray subfields into an external collection
stage: next
sites: [en]
```

Match the filename stem exactly. Use lowercase letters, digits and single hyphens between words. Omitting `sites` allows both `en` and `zh-CN`. This scope limits where you can reference the ID. Declaration changes still rebuild both sites, and incremental translation still reads published English output.

If another feature must ship first, list its ID in `depends_on`. A prerequisite must reach `current` before its dependent can do so. Keep independent launches in separate paragraphs or tables.

## Mark the affected text

The pilot changed two `source.md` files under `cloud-docs/guides/pages/`. On the [limits page](https://github.com/zilliztech/zdoc/blob/ecbd72cda69b3ff9d5411b4848aeeee4eede0585/cloud-docs/guides/pages/external-collection-limits/source.md#L34), only SaaS readers should see the paragraph. Put the product filter inside the feature. These examples shorten the original text.

```mdx
<Feature id="external-collection-structarray-projection">

<include target="saas">

An external collection can project a subset of StructArray subfields.

</include>

</Feature>
```

On the [data source page](https://github.com/zilliztech/zdoc/blob/ecbd72cda69b3ff9d5411b4848aeeee4eede0585/cloud-docs/guides/pages/use-collection-from-a-dedicated-cluster-as-data-source/source.md#L133), both manuals need the paragraph. Omit the product filter.

```mdx
<Feature id="external-collection-structarray-projection">

Select the StructArray subfields to project into the external collection.

</Feature>
```

### Replace or remove text

For a replacement, put the existing wording in `<Current>` and the revised wording in `<Next>`. The next view shows the revision immediately after deployment. Once the feature reaches `current`, both views use the revision.

```mdx
<Feature id="external-collection-structarray-projection">
<Current>Select the source fields.</Current>
<Next>Select the source fields and any StructArray subfields.</Next>
</Feature>
```

For a removal, wrap only the old text in `<Feature id="external-collection-structarray-projection" action="remove">…</Feature>`. It disappears from next first.

Keep feature blocks separate. Never nest them or mix them with `<NextChannel>` or channel code directives on the same page. Wrap complete table rows without blank lines between rows. If a feature starts before or inside the first heading, give the page a stable TOC label or metadata title.

## Add or retire a whole page

The pilot kept both pages live. For a different launch that replaces a page, you can bind two existing page IDs under `pages:` in `toc/en/guides/` or `toc/zh-CN/guides/`. This example assumes a declared feature named `account-roles` and two distinct routes.

```yaml
- { page: new-roles, feature: account-roles }
- { page: old-roles, retired_by: account-roles }
```

Before adding `retired_by`, resolve any feature blocks, channel wrappers or channel code directives on the old page. Preserve its current wording and route during preview.

While pending, current keeps the old page and next shows the new one. After promotion, both show the new page and the old mount is hidden. Keep the old source through verification. Check direct URLs as well as the sidebar and follow the [redirect procedure](../release-channels/#retire-or-split-a-live-page-retire-in-next) after removal.

Use the same binding across all placements and manuals for a page on a site. Avoid opposite-channel shortcuts. Omit `channel` and `nav_only`. Groups and links use their usual channels. A Chinese entry requires a declaration covering `zh-CN` and a ready Chinese page. Keep feature tags out of Chinese source.

## Check what would change

From the repository root, run the report before editing the stage. Substitute your pending ID.

```bash
pnpm docs-tooling features report
pnpm docs-tooling features report --promote external-collection-structarray-projection
pnpm docs-tooling toc validate
```

The first report lists the working copy. The second simulates promotion in memory. In the pilot, `changedCurrentBodies` listed the two English source files and `navigation` was empty because no page changed its mount. Stop if pages are missing or unexpected. Check [validation messages](../troubleshooting/#feature-based-releases) and review the references for every ID involved.

The report does not render pages or check translations and links. Review the PR checks, then [track the merge through UAT](../../get-started/branches-and-prs/#track-a-merge-through-uat). For the pilot, first confirm both guides open in both manuals. Then search for “If the source collection has StructArray fields” in each manual.

| Target paragraph | SaaS next | BYOC next | Current while pending |
| --- | --- | --- | --- |
| External Collection Limits | Once | Absent | Absent in both |
| Collection as Source | Once | Once | Absent in both |

## Check a correction against pending text

When a fix changes the wording readers see today, compare the pending version before closing the PR. A future launch could otherwise bring back the old wording.

Run the [read-only audit](https://github.com/zilliztech/zdoc/blob/master/runbook/feature-release.md) from an up-to-date, reviewed checkout of zdoc on `master`. Keep the PR code in a separate branch. Replace `my-docs-branch` with a local ref for the latest PR commit. Update your copy of `origin/master` first, then confirm the printed revision matches the PR before running the audit.

```bash
HEAD_SHA=$(git rev-parse --verify 'my-docs-branch^{commit}') && echo "$HEAD_SHA"
```

If the revision matches, compare it with the common starting point of the PR and its target. Stop if the PR is already merged or the two commits are identical.

```bash
BASE=$(git merge-base origin/master "$HEAD_SHA") &&
  test "$BASE" != "$HEAD_SHA" &&
  pnpm --silent docs-tooling feature-release audit --base "$BASE" --head "$HEAD_SHA"
```

Read `hotfix.warnings`. Open the reported file at the line or heading and compare the named pending branches. If the tool cannot match a copied or moved paragraph reliably, review the alternatives yourself. A warning never rewrites your draft. A clean report still needs a human wording check. For uncommitted work, review the diff manually.

## Release one feature or withdraw it

1. **Writer**. Share the report, affected routes and preview results with the documentation lead. Leave the declaration at `next` if the request ends at UAT.
2. **Documentation lead**. Review a separate PR that changes only the selected declaration to `stage: current`. Leave unrelated pending features at `next`. Keep the source wrappers. Lead review is also required for withdrawals and deletions. Passing checks and automatic reviewer routing alone do not establish approval.
3. **Writer and release owner**. Check the new candidate’s **current** view as well as next. Confirm the selected change appears where intended and a second pending change stays out of current. Recheck both site TOCs, translations, links and SaaS/BYOC output. Earlier UAT evidence covers the earlier build.
4. **Release owner**. Match the [publication receipt and deployed revision](../../get-started/branches-and-prs/#verify-the-deployment). Record the commit and image digest for each site. Use the existing Jenkins approval process for that exact accepted image. Confirm the live result separately.

To delay a preview, leave it at `next`. To withdraw a promoted feature, check whether any current feature depends on it. Resolve those dependencies first, then return the stage to `next` in a reviewed PR and repeat the build and acceptance checks. This keeps the preview visible. For a complete cancellation, review all references before deleting anything. For an urgent deployment rollback, contact the release owner.
