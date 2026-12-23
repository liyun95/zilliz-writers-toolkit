---
title: Open a PR and track publication
description: Preview your guide, submit a pull request, and check when readers can see the change.
---

Choose how to release your guide before opening a pull request (PR). If it already merged, [check publication status](#check-publication-status).

## Choose a release path

| What needs to go live? | Where to start |
| --- | --- |
| A routine change, including a Cloud override | [Prepare your changes](#prepare-your-changes). Keep the existing release settings. |
| A newer Milvus revision in a shared guide | [Promote shared guides](../promote-shared-guides/) |
| Content tied to a product launch | [Release docs by feature](../feature-based-releases/) |
| A page or group on its own schedule | [Publish and retire pages](../release-channels/) |

A feature can control when a shared page appears. If it also needs a new Milvus revision, [check promotion eligibility](../promote-shared-guides/#when-to-promote-a-shared-guide) first.

## Prepare your changes

Review the diff and confirm [which repository owns the source](../../get-started/routing-map/#find-the-editable-source).

| What changed | Target branch |
| --- | --- |
| Text or code shared with Milvus | [milvus-io/milvus-docs](https://github.com/milvus-io/milvus-docs) · `v3.0.x` |
| Cloud overrides, Cloud-only guides, Chinese guides, navigation, or release settings | [zilliztech/zdoc](https://github.com/zilliztech/zdoc) · `master` |

Use a branch inside zdoc so bots can update shared guide revisions and upload local images. Automation publishes generated pages to `dev`.

## Preview your changes

One build can contain two views. **Current** shows the content selected for release. **Next** also reflects upcoming additions, replacements, and removals.

<div class="not-content view-map" role="group" aria-label="Views and environments">
<div><strong>What content do you see?</strong> <span>Current or next</span></div>
<div><strong>Where do you check it?</strong> <span>UAT for testing or production for readers</span></div>
</div>

The deployment selects the view. Confirm which view you’re checking on the user acceptance testing (UAT) site.

A diff usually suffices for a wording fix. For larger changes, have your agent regenerate the affected pages and share local links with the language, manual, view, and any unverified items.

Open each link and [check for your latest edit](../troubleshooting/#the-local-preview-is-wrong). If the site won’t start, [check the build inputs](../troubleshooting/#start-preview).

- **Page content.** Try any tabs or code examples you changed. Verify new screenshots after the [image bot](../../write/images-and-screenshots/#review-the-image-bots-changes) updates the PR.
- **Navigation.** Open the page from the sidebar and by its direct URL.
- **Visibility.** Local sites default to `current`. For staged changes, check `next` too.

For example, a SaaS-only step staged for preview should appear in just one view.

| Manual | Current | Next |
| --- | --- | --- |
| SaaS | Original steps | “Choose a region” appears once |
| BYOC | Original steps | Original steps |

## Open and review a pull request

Describe the reader impact, link to the affected pages, and flag anything you couldn’t verify.

> I checked both English manuals locally in `next`. Only SaaS shows the new “Choose a region” step. I still need to verify `current`.

Request review. If a bot pushes a commit, recheck the diff, including [shared revisions](../shared-guides/#how-updates-from-milvus-reach-zilliz-cloud) and [translations](../chinese-guides/#approve-the-translation). Merge once the latest commit passes the required [checks](../troubleshooting/#a-pull-request-check-failed) and receives approval.

## Check publication status

Check each site and manual separately. For APIs, SDKs, and tools, [follow the reference workflow](../reference-overview/#follow-a-reference-update).

| Status | What confirms it |
| --- | --- |
| Merged | The target branch contains the edit. For a Milvus change, check [which revision zdoc selected](../shared-guides/#how-updates-from-milvus-reach-zilliz-cloud). |
| Generated | The [sync run](https://github.com/zilliztech/zdoc/actions/workflows/sync-master-tooling-to-dev.yml) included the merge. The generated page on `dev` contains the edit. |
| On UAT, checks pending | The release owner confirms the build and view. Page checks are still open. |
| Verified on UAT | You checked each required view and manual. Only the intended changes appear. |
| Live | The approved build is in production. You verified the change at the public URL. |

**After a release PR merges, verify the new build before production approval.** Confirm the change in `current` and check that pending changes remain in `next` only. If UAT shows only `next`, leave the `current` check pending and ask the release owner for access to that view on the same build.

<details>
<summary>Which revision should the release owner check?</summary>

1. A sync can include several PRs. Confirm that the selected `master` revision includes your merge.
2. In the run’s `guides-git-publication-<run_id>-<run_attempt>` artifact, open `publication.json`. Look for `status: published` and a commit for the site you changed (`en_commit_sha` or `zh_commit_sha`). Check the page at that commit.
3. Share `result_sha` with the release owner to compare with the deployed build. It can differ from the site commit and the latest `dev` revision.

If the site was skipped or the record is missing, report the last step you confirmed. A successful sync alone doesn’t prove that the guide changed.

</details>

If the [published page looks wrong](../troubleshooting/#published-check), compare the build, manual, and view.

## Share a status update

Report the last verified step and who will follow up.

> I verified “Choose a region” in English SaaS `next` on UAT. BYOC is unchanged. I’m waiting for the release owner to confirm how to check `current` on this build.
