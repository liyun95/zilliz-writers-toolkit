---
title: Work with an AI agent
description: Check your setup, enable the zdoc-guides-writer skill, and verify that your agent can find the right source.
---

```text wrap title="Check your setup"
Help me get ready to update Zilliz Cloud user guides.

Use read-only checks. Identify the open repository and branch,
report any local changes, and check access to zilliztech/zdoc.
Check whether you can load the zdoc-guides-writer skill.
Tell me which copy you used, what is ready, and what is missing.

Suggest the next step. Do not install anything, edit files,
or change anything on GitHub.
```

Run this check in the project where you plan to work. If your agent already uses the project skill, skip to [Verify your setup](#verify-your-setup).

## Set up the Guides skill

The [zdoc-guides-writer skill](https://github.com/zilliztech/zdoc/blob/master/.agents/skills/zdoc-guides-writer/SKILL.md) helps your agent locate editable sources, follow guide maintenance rules, and choose checks for your changes.

### Work in zdoc

Open your local copy of [zilliztech/zdoc](https://github.com/zilliztech/zdoc) in your agent. The repository includes the skill at `.agents/skills/zdoc-guides-writer/SKILL.md`.

If the setup check identifies this copy and the agent can use it, you’re ready to verify the result. If the file exists but the agent didn’t load it, select the project skill in your agent or point it to that file.

### Work across repositories

If you also edit shared guides in [milvus-io/milvus-docs](https://github.com/milvus-io/milvus-docs), check whether the skill is still available after switching projects. If it’s missing, you can install it for your user account with the [skills CLI](https://github.com/vercel-labs/skills).

```bash wrap
npx skills add zilliztech/zdoc --skill zdoc-guides-writer -g
```

Choose your agent if prompted. Open the other project and run the setup check again to confirm which copy the agent uses.

## Verify your setup

Start with a guide you know. Give your agent the page URL and check that it can identify the editable file, explain how it found that file, and name the affected manuals before making changes.

If the agent can only read the repository on GitHub, it can still help you [find the source](../routing-map/#find-the-editable-source). A local checkout is needed to preview your own edits on your computer.

## Start your first update

Describe the result you want, who should see it, and what should stay unchanged. Decide how far the agent can proceed. Review the proposed changes and any checks the agent could not complete.

- For an existing guide, [identify the page and passage](../routing-map/#identify-the-page).
- For a merged guide PR, [check publication status](../../workflows/release-status/#check-publication-status).
- For an API, SDK, or tool reference, use **Copy page** to share the [reference workflow](../../workflows/reference-overview/) with your agent. The Guides skill covers user guides.
