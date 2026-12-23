---
title: Where is my change?
description: Read a Guides release from a page title or PR, find the last verified step, and give the team a useful status update.
---

Start with **what changed and who can see it**. A title, a PR link and a sentence about the reader’s experience tell your team more than a commit ID alone.

## Write a status update

Here’s a point-in-time example from [zilliztech/zdoc PR #2632](https://github.com/zilliztech/zdoc/pull/2632). It describes the generated output and makes no claim about today’s deployment.

> **Analyze Cost · English · SaaS and BYOC**
>
> Removed the outdated public preview notice for Query Daily Usage. Both [generated guides](https://github.com/zilliztech/zdoc/actions/runs/51219780045) have the correction. User acceptance testing (UAT) and production still need a page check.
>
> **Next** · The writer will confirm the version on UAT, then check the REST API section in both manuals.

<details>
<summary>Evidence for this example</summary>

- [Source PR](https://github.com/zilliztech/zdoc/pull/2632/files) merged to `master`. The [source version](https://github.com/zilliztech/zdoc/commit/557e964e6242650f7d784df8b7582df0d3ff745f) identifies the reviewed inputs.
- [English pages](https://github.com/zilliztech/zdoc/commit/47258e249f9e260e50182caa3c37977e3d08885c) were written to `dev` before the [final publication revision](https://github.com/zilliztech/zdoc/commit/d49e82cec5b20a083670754a06c37f01121eab1d). Both can be correct for one run.
- The revision at the tip of a branch can move again after a tool sync or another publication. Check the actual page in the deployed version.

</details>

Copy this into your team’s update. Omit irrelevant lines. Use **unknown** for a missing check and **not applicable** for a manual or view outside the scope.

```text
[Page title] · [language and manuals] · [last verified step]
Change: [one sentence about what readers will see] · [PR link]
Generated: [which page copies changed] · [run link]
UAT: [view, observed text or missing evidence]
Production: [view, observed text or missing evidence]
Next: [who will do what, and what would unblock it]
Checked: [date, time and time zone]
```

Keep exact revisions, page receipts, build numbers and image digests in a private evidence section. Never attach credentials or raw internal logs to a public PR.

## Find the last verified step

For a Git-managed guide, work down the table. Stop at the first result you cannot verify. A tick on one row does not establish the next.

| What you can verify | What to report | Next action |
| --- | --- | --- |
| The PR is open or the latest bot commit still needs review | **In review** | Writer and reviewer check the latest diff, manuals, navigation and required checks. |
| The PR merged to `master` | **Merged, waiting for generation** | Find the [sync run](https://github.com/zilliztech/zdoc/actions/workflows/sync-master-tooling-to-dev.yml) that actually includes the merge. It may pick up several PRs. |
| The run wrote the expected site and page to `dev` | **Generated** | Check the [site publication record](../../get-started/branches-and-prs/#find-the-published-revision) and generated text. Confirm which version UAT serves. |
| The intended revision is running on UAT | **On UAT, checks pending** | Open each affected manual from its sidebar and by URL. Check the expected text, examples, images, links and content that must stay hidden. |
| The relevant views and pages passed on that candidate | **UAT verified** | Record the checks. The release owner handles separate approval and deployment of the verified image. |
| Production runs the approved image and the live pages match | **Live** | Share the page links and the time checked. Name any outstanding language or manual separately. |

A successful tooling sync can leave the last Guides publication unchanged. A translation or a reference update can advance `dev` without touching this guide. If a site was skipped or the receipt is missing, check the [run details](../troubleshooting/#after-merge) before reporting a new publication.

## Read the evidence yourself

1. **Start with the PR.** Record the title, merged change and expected URL. In the sync summary, verify that the selected source version contains the merge. A later change may also have edited the same page.
2. **Match the site.** Check the site-specific commit and page output, then keep the run’s final revision. If a page appears in two manuals, verify each copy. A new English publication gives no guarantee about translation.
3. **Read the deployment history you can access.** Use the intended site and environment. Match the source revision, successful deployment stage and deployed image digest. Check the running site’s build information independently. A past build can be superseded or rolled back. Compare a site artifact hash with another site artifact hash, and an image digest with another image digest.
4. **Check what the reader sees.** UAT usually shows `next` and production shows `current`. Those are views of a site. They can differ even when the same image is running. For a feature release, check both views on the **same candidate**. If one view is inaccessible, say which one.

When access or evidence is missing, ask the release owner for the specific missing piece. Include the PR, site, page and last confirmed result. Keep the investigation read-only.

## Know when to stop

- **UAT still runs an older version.** Keep the generated result and report the mismatch. A second content PR will not update the running site.
- **A Shared pin is pending.** Follow the [authenticated promotion workflow](../shared-guides/#promote-a-verified-pin). Browser checks and a build number alone cannot authorize promotion.
- **A feature changes stage.** Rebuild and repeat the [feature acceptance checks](../feature-based-releases/#release-one-feature-or-withdraw-it). Approval for a preview does not cover the new candidate.
- **A write has an unknown outcome.** Stop and use [the recovery guidance](../troubleshooting/#after-merge). Do not retry publication or edit generated files by hand.

For a guided example, open [From edit to live page](../../get-started/writer-walkthrough/). For an API or SDK change, use the [reference workflow](../reference-overview/) to identify its own build and publication evidence.
