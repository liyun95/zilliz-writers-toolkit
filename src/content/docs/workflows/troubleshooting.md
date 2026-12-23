---
title: Troubleshooting
description: Diagnose and fix PR push rejections, Image Offload errors, Shared Guide pin or Named Block failures, Chinese translation blocks, sidebar validation errors, API and SDK reference failures, and MDX build errors in zdoc.
---

In [zilliztech/zdoc](https://github.com/zilliztech/zdoc), open the PR's **Checks** tab, select the failing job on the latest commit and open **Details**. Start with the first error and its file path. Search this page for the exact code. For content or TOC failures, fix the same PR and ask the [code owner](https://github.com/zilliztech/zdoc/blob/master/.github/CODEOWNERS) to review.

## After merge

First [find the last verified step](../release-status/#find-the-last-verified-step). Save the PR link, page ID, language, manual, channel, merge SHA and failing run or build link. Share the first failed step and expected URL with the owner below.

| Symptom | Check | Who can help |
| --- | --- | --- |
| Merged but absent from `dev` | Open [sync master tooling to dev](https://github.com/zilliztech/zdoc/actions/workflows/sync-master-tooling-to-dev.yml). Confirm that the run includes your merge and [check the publication result for your site](../../get-started/branches-and-prs/#find-the-published-revision). | Docs workflow maintainer for queue, sync or publication failures. Send content errors back to the author for a follow-up PR. |
| Git candidate failed after sync | Inspect **Validate and publish Git Guides** and the `guides-checks-<run_id>-<run_attempt>` artifact if available. For a content error, open a fix PR against `master`. | Docs workflow maintainer if the candidate or publication receipt is missing. |
| Fetch reports “The Git publisher owns Guides on dev” | Git Publisher handles Guides automatically. Follow the sync run for your merge. Select only Reference groups if you intended to run a Reference Fetch. | Docs workflow maintainer if a scheduled job explicitly requests Guides. |
| `REMOTE_STATE_UNKNOWN` or evidence missing after a push | Stop. Do not retry a writer, edit `dev` or request promotion. | Release owner must reconcile candidate commits against `dev` and authenticate the evidence. |
| Output exists but UAT is stale | Compare the Jenkins target, site, deployed SHA, route, manual and inherited channel. [Search can be misleading](../release-channels/#check-navigation-direct-urls-and-search). | Release owner for deployment issues, Guides reviewer for scope or channel errors. |

## PR push and image offload

| Error or symptom | Cause | Fix |
| --- | --- | --- |
| `git push` rejected (`non-fast-forward`) | The remote branch changed. | Inspect the new commits, including image or lock bot changes. Reconcile known updates before continuing. Stop for unexpected changes and never force-push. |
| `CLOUD_LOCAL_IMAGE_FORBIDDEN` right after opening a PR | The zero-image-in-git check runs immediately when a PR opens and intentionally fails while local images still exist under `assets/`. | Wait for the Image Offload Bot to upload images to S3 or Aliyun OSS, rewrite your links, delete `assets/`, and re-trigger validation to green. |
| `CLOUD_FORK_IMAGE_OFFLOAD_UNSUPPORTED` | A PR carrying local images was opened from a personal fork, which cannot access upload credentials or bot writeback. | Close the fork PR and reopen it from a branch inside [zilliztech/zdoc](https://github.com/zilliztech/zdoc), or upload images separately and paste permanent URLs. |
| `CLOUD_UNTRUSTED_IMAGE_URL` | A Markdown image link points to Feishu or an untrusted external host rather than the approved Zilliz image bed. | Paste the image locally in VS Code so it lands in `./assets/` and let the Image Offload Bot upload it cleanly. See [Images and screenshots](../../write/images-and-screenshots/). |

## Feature-based releases

Use the [feature impact report](../feature-based-releases/#check-what-would-change) to locate affected files. Rerun the relevant source and TOC checks after fixing the cause.

| Symptom | What to check |
| --- | --- |
| `FEATURE_ID_FILENAME_MISMATCH` or `FEATURE_UNKNOWN_ID` | Match the declaration filename, ID, references and allowed sites. Check prerequisites too. |
| `CLOUD_SOURCE_RAW_NEXT_CHANNEL_FORBIDDEN` | The page mixes feature markup and legacy channel controls. Keep one authoring style across the page. |
| `FEATURE_TAG_ORDER_INVALID` or `FEATURE_NESTING_FORBIDDEN` | Move product filters inside the feature and separate nested features. |
| `FEATURE_CONFLICT_UNORDERED` | Separate unrelated edits into distinct paragraphs or tables. Declare a dependency only if the launches must happen in order. |
| `FEATURE_DEPENDENCY_ORDER_INVALID` or `FEATURE_DEPENDENCY_CYCLE` | Check `depends_on` for cycles and pending prerequisites. For withdrawal, check current dependents. |
| `RETIRE_IN_NEXT_WITH_NEXT_CHANNEL` | A pending `retired_by` binding stages retirement of the whole page. Resolve feature blocks, channel tags and channel code directives on the old page first. Preserve its current wording and route. |
| `TOC_CHANNEL_AMBIGUOUS` on a bound page | Choose one of `feature`, `retired_by` or `channel`. Check all mounts for consistent bindings and remove opposite-channel shortcuts. |
| `SOURCE_SHELL_FORBIDDEN` for a feature in Chinese prose | Remove raw feature syntax. Follow the [Chinese workflow](../chinese-guides/). |
| A hotfix vanishes in preview | Compare the replacement’s current and next wording manually and update each applicable branch. |

## Shared user guides

| Error or symptom | Cause | Fix |
| --- | --- | --- |
| `LOCK_FORK_PR` | A new Shared Guide PR was opened from a personal fork, so the Lock Bot cannot commit the initial `lock.yaml` back to the branch. | Push your branch directly to zilliztech/zdoc (not a fork) and reopen the PR against `master`. |
| `LINE_NOT_FOUND` or missing Named block | Upstream [milvus-docs](https://github.com/milvus-io/milvus-docs) changed a targeted code line or renamed or removed a `<!-- doc:block:start id="..." -->` marker referenced in `transforms`. | Inspect the file and line in the CI log, update `transforms` in `page.yaml` (or restore the marker upstream), and push to the PR branch. |
| `PIN_OFF_BRANCH` | A Shared Guide's `lock.yaml` points to a commit that is no longer reachable on the upstream tracking branch (for example, after an upstream history rewrite). | Ask the Shared Guides maintainer to verify the tracking branch and regenerate the pin. |
| `RECONCILIATION_PENDING` | An adopted Variant's upstream PR has merged in milvus-docs, but `variant-*` files are still present in the page folder. | Ask the Shared Guides maintainer to reconcile the variant with the merged revision. See [Shared user guides](../shared-guides/). |

If **Shared Guides promote** reports blocked pages, compare the selected IDs, both pins and the deployed English SHA with the [promotion requirements](../shared-guides/#promote-a-verified-pin). Send the summary and page IDs to the Shared Guides maintainer for lock or transform drift. Contact the release owner for missing deployment status, stale receipts or an image mismatch. Leave the pins unchanged until verified.

## Chinese user guides (zh-CN)

| Error or symptom | Cause | Fix |
| --- | --- | --- |
| `localized-docs-validate` holds a `translate/zh-guides-*` PR | The automated translation flagged one or more confirmation items requiring human sign-off in the PR description. | Review and edit `source.md` if needed, then check off every confirmation checkbox in the PR description. Confirm that validation reruns against the latest PR body and check the result. |
| `LOCALIZED_PUBLISH_SOURCE_MISSING` | A translation without `publish` cannot inherit an English SaaS path. | Check the English page ID and whether it belongs under `shared_page` or `cloud_page`. For an English BYOC-only page, set `en_source.manual: guides-byoc` and list the intended Chinese outputs under [`publish`](../../write/reuse-and-config/#chinese-localized-guide). |
| Unknown field error in `page.yaml` | Deprecated `owner` or `feishu_record_id` keys are present in `localized-docs/zh-CN/guides/pages/<page-id>/page.yaml`. | Remove both keys; review routing is controlled by `.github/CODEOWNERS`. |
| `<NextChannel>` parity or terminology check fails | A `<NextChannel action="include\|exclude">` tag was dropped or flipped relative to English, or a CI-checked term is inconsistent. | Keep `<NextChannel>` pairs aligned with English, and follow the CI message for approved terms (such as `External Collection` / `Managed Collection` and `Partition Key` / `Clustering Key`). See [Chinese user guides (zh-CN)](../chinese-guides/). |

## Sidebar navigation (`toc-validate`)

| Error or symptom | Cause | Fix |
| --- | --- | --- |
| `TOC_ORPHAN_PAGE` | A Git-owned page folder exists under `shared-docs/`, `cloud-docs/`, or `localized-docs/`, but is not mounted in `toc/`. | Add a primary page entry to the matching [sidebar section](../sidebar-navigation/) in the same PR as the page. For a [pending Chinese translation](../chinese-guides/#translate-an-existing-english-guide), use `status: hidden` until the bot’s first draft and baseline have merged. |
| `TOC_PAGE_NOT_FOUND` | A `toc/` YAML entry references a `<page-id>` that does not exist (typo, missing folder, or retired page still listed). | Fix the `<page-id>` spelling, commit the page folder on the same branch, or remove the stale entry. |
| `TOC_TARGET_EXCEEDS_PAGE` | The selected manual falls outside the parent section or group’s scope, or the page does not publish to that manual. | Check the `targets` on the entry and its parents. For a new Chinese page that needs BYOC, choose a section and group that allow BYOC and list all intended manuals under `publish` in `page.yaml`. |
| `TOC_DUPLICATE_SLUG` | The same `<page-id>` appears more than once as a regular page entry in the same manual and channel. | Keep only one primary page entry and replace the second placement with a [Link entry](../sidebar-navigation/#links) pointing to `<page-id>`. |
| `TOC_LINK_TARGET_UNRESOLVED` | A `toc/` shortcut `link` points to a nonexistent `<page-id>` or missing heading `#anchor`. | Verify the target `<page-id>` and heading anchor exist in the target manual and fix the `link` value. |
| `TOC_INDEX_FILE_MISMATCH` | A `.yaml` file in `toc/en/guides/` or `toc/zh-CN/guides/` is not registered in `index.yaml`, or `index.yaml` points to a missing file. | Register every section YAML file in `index.yaml` (or remove unused files) so `index.yaml` and the folder stay in 1-to-1 sync. |

## MDX and component build errors

| Error or symptom | Cause | Fix |
| --- | --- | --- |
| `<Procedures>` build failure | `<Procedures>` requires a single Markdown ordered list (`1. ...`) as its direct child. | Remove headings or standalone paragraphs placed directly inside `<Procedures>`, keep blank lines immediately inside the opening and closing tags, and indent step bodies (paragraphs, images, `<Supademo>`, sub-lists) by 4 spaces. See [Components and embeds](../../write/components-and-embeds/). |
| Broken relative link or missing heading anchor | A link points to a moved slug, missing heading anchor, or unmigrated Feishu URL (`feishu.cn`). | Verify the target slug and anchor (or explicit ID), and replace any `feishu.cn` links with relative doc paths. See [Markdown, front matter, and links](../../write/markdown-and-links/). |

## API and SDK references

| Error or symptom | Cause | Fix |
| --- | --- | --- |
| `modifies dev-owned paths` on a `master` PR | The PR modified a generated reference page under `content/`, `generated/`, or `sidebar-overrides/en/` that is not listed in `masterAuthoritativePaths`. | Revert the generated files and edit the authoritative source (`shared-docs/<sdk>/` or `packages/docs-tooling/src/reference/<lane>/meta/`). If adding a new hand-authored landing page, register it in `masterAuthoritativePaths` in `deploy/contracts/master-tooling-sync.json`. See [Reference overview](../reference-overview/). |
| `preserved path ... must be tracked on the tooling branch` | A hand-authored reference landing page listed in `preservedFiles` was deleted or omitted from `master`. | Restore and commit the landing page file on `master`. |
| Chinese REST generation fails on a new operation | The new operation's Chinese `summary` is missing from `packages/docs-tooling/src/reference/rest/meta/titles.json`. | Add the exact `zh-CN` `summary` mapped to its stable English slug (without `-v2`) in `meta/titles.json`, then run `node scripts/rest-upstream/verify-rest-meta.js`. See [REST API reference](../rest-reference/). |
| `REST_DERIVATION_FRAGMENT_DRIFT` or stale base in `verify-rest-meta.js` | Your REST fragment branch is behind `origin/master`, or derived metadata inventories were not regenerated after a fragment edit. | Fetch and merge `origin/master` into your branch, run `node scripts/rest-upstream/verify-rest-meta.js`, and commit any regenerated inventory updates together with the fragment edit. |
| `TERRAFORM_TRANSLATION_INCOMPLETE`, `CLOUD_SDK_TRANSLATION_MISSING`, or `CLOUD_SDK_TRANSLATION_INCOMPLETE` | A fragment refresh or manual edit introduced an English summary or schema description without a matching entry in `meta/i18n/zh-CN.json`. | Add the missing Chinese summary or description entry in `meta/i18n/zh-CN.json` in the same PR. See [CLI, Terraform, and Cloud SDK references](../cloud-tool-references/). |
| `CLOUD_SDK_INVENTORY_MISMATCH` | A Cloud SDK fragment (such as its `order` field) was edited without updating the matching entry in `meta/fragment-inventory.json`. | Update the matching entry in `packages/docs-tooling/src/reference/cloud-sdk/meta/fragment-inventory.json` in the same commit. |
| `CONFIG_SLUG_DUPLICATE` or `--require-registered-content` failure | A file in `shared-docs/<sdk>/content/` collides with an upstream `web-content` page or is not registered under `cloud_pages` or `transforms` in `manual.yaml`. | For upstream pages, use `transforms` instead of `cloud_pages`; for Cloud-only pages, register the file in `manual.yaml` or remove the unused file. See [Milvus SDK references](../sdk-references/). |
| `Reference path requires an explicit retirement before generation` | A live English reference source page was removed without a matching retirement record. | Register the retired path and rationale in `config/reference-retirements.json` on `master`, and never delete Chinese or Japanese reference files directly. See [Retire or split a live page](../release-channels/#retire-or-split-a-live-page-retire-in-next). |
| No CI checks appear on a bot-authored refresh PR (or stacked PR) | PRs opened by `github-actions[bot]` (or stacked PRs whose base is not `master`) do not trigger native `pull_request` workflows automatically, or a validation dispatch failed. | Do not re-run the refresh workflow (the open PR blocks single-flight). Dispatch validation against the existing PR with `node scripts/docs-workflow/dispatch-pr-validation.js --pr <number> --execute` (or retarget a stacked PR to `master` once its base merges). |
