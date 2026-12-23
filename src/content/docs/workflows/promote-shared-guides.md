---
title: Promote shared guides
description: Preview which Milvus revisions will become current and review the changes in a promotion PR.
---

Promoting a [shared guide](../shared-guides/#how-updates-from-milvus-reach-zilliz-cloud) makes the Milvus revision you verified in `next` the new `current` revision for Zilliz Cloud.

## When to promote a shared guide

**Only editing a Cloud override?** [Open a regular PR](../release-status/#prepare-your-changes), even if a Milvus update is pending.

Compare `current` and `next` in `lock.yaml`. If they match, there’s no revision to promote. To release a [transform](../../write/reuse-and-config/#customize-content-shared-with-milvus) limited to `next` in this case, change that rule in a separate PR.

If the revisions differ and you’re ready to release `next`, check these conditions before running the workflow.

- You verified that revision on English UAT in **both SaaS and BYOC**.
- The whole page is active in `current`. Check [inherited settings](../sidebar-navigation/#how-sidebar-defaults-work) and [feature bindings](../feature-based-releases/#add-or-retire-a-page).

For a guide in one manual, a preview-only page, or a pending retirement, ask a documentation maintainer to coordinate the release.

## Preview the promotion

A dry run shows proposed changes without opening a PR. If you lack workflow access, ask a repository maintainer for help.

1. Open [Shared Guides promote](https://github.com/zilliztech/zdoc/actions/workflows/shared-docs-promote-guides.yml) in GitHub Actions. Select **Run workflow** and choose `master`.
2. In `pages`, replace `all-eligible` with the [page IDs](../shared-guides/#how-a-shared-guide-is-organized) you verified, separated by commas. The default can include other guides.
3. Leave `jenkins_build` and `uat_build` blank if the release owner has enabled trusted English UAT records. Otherwise, ask them to verify the build.
4. Keep `dry_run` enabled and run the workflow. Open the run summary.

<figure class="not-content promotion-sample" aria-labelledby="promotion-caption">
<figcaption id="promotion-caption">Example dry run <span>Excerpt with sample IDs and revisions</span></figcaption>
<div class="run-report">
<strong>Shared Guides Promotion <span style="white-space:nowrap">(preview-only)</span></strong>
<dl><div><dt>Dry run</dt><dd><code>true</code></dd></div><div><dt>Requested pages</dt><dd><code>setup-guide,configure-resource</code></dd></div></dl>
<p id="promotion-summary">Promoted Pages</p>
<table aria-labelledby="promotion-summary">
<thead><tr><th scope="col">Page</th><th scope="col"><code>current</code> before</th><th scope="col"><code>current</code> after (<code>next</code>)</th><th scope="col">Edited files</th></tr></thead>
<tbody>
<tr><th scope="row"><code>setup-guide</code></th><td data-label="current before"><code>a13bc624981d</code></td><td data-label="current after (next)"><code>b28de910e26f</code></td><td data-label="Edited files"><code>lock.yaml</code></td></tr>
<tr><th scope="row"><code>configure-resource</code></th><td data-label="current before"><code>c48df12f717e</code></td><td data-label="current after (next)"><code>d39ae829ec33</code></td><td data-label="Edited files"><code>lock.yaml</code>, <code>page.yaml</code></td></tr>
</tbody></table>
</div>
</figure>

Compare **Requested pages** with **Promoted Pages**. Check that each proposed `current` matches the `next` revision you tested. Resolve any missing, blocked, or unexpected pages before continuing.

If the result is `noop`, no pages qualified. The run can succeed and skip `authenticate_publication`. [Check the notices](../troubleshooting/#promotion-result) before trying again.

Before requesting a PR, confirm that `authenticate_publication` passed. If that step fails, [check the UAT deployment record](../troubleshooting/#uat-verification) with the release owner.

## Review the promotion PR

Run the workflow again with the same page IDs and `dry_run` disabled. It rechecks UAT before opening a PR against `master`. Compare the PR with the dry run.

In the example, both guides get a new `current` revision in `lock.yaml`. For `configure-resource`, the bot also updates the [transforms](../../write/reuse-and-config/#customize-content-shared-with-milvus) in `page.yaml`.

| Original rule | What the bot does |
| --- | --- |
| `channel: next` | Removes the channel setting so the rule applies to both views. |
| `channel: current` | Removes the entire rule for the old revision. |
| No channel setting | Keeps the rule unchanged. |

If the build or page selection changes, verify the pages again and repeat the dry run. After merge, [check the new build on UAT](../release-status/#check-publication-status). Verify the revision and Cloud overrides in `current` in both English manuals.
