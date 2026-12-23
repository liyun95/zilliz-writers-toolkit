---
title: Work with AI agents
description: Set up the zdoc-guides-writer skill for Codex, Gemini, Claude Code, Cursor, or GitHub Copilot and understand what to delegate to your coding agent.
---

Most technical writers pair a local clone of [zilliztech/zdoc](https://github.com/zilliztech/zdoc) (and [milvus-io/milvus-docs](https://github.com/milvus-io/milvus-docs) when editing Shared Guides) with an AI coding agent such as Codex, Gemini, Claude Code, Cursor, or GitHub Copilot.

## Set up the `zdoc-guides-writer` skill

The **[`zdoc-guides-writer`](https://github.com/zilliztech/zdoc/blob/master/.agents/skills/zdoc-guides-writer/SKILL.md)** skill packages zdoc's routing rules, authoring guardrails, and handbook page references so your coding agent applies the right conventions automatically without manual prompt setup.

- **Inside zdoc** use the reviewed copy at [`.agents/skills/zdoc-guides-writer/SKILL.md`](https://github.com/zilliztech/zdoc/blob/master/.agents/skills/zdoc-guides-writer/SKILL.md). Check that your agent has loaded it.
- **Working across both `zdoc` and `milvus-docs` (one-time global setup)**: If you also open [milvus-docs](https://github.com/milvus-io/milvus-docs) to edit Shared Guides or add Named Blocks, link or install the same skill globally once so those rules follow you across repositories:

```bash
# Option 1: Symlink from an up-to-date local zdoc clone (auto-syncs on git pull)
mkdir -p ~/.agents/skills
ln -sfn /path/to/zdoc/.agents/skills/zdoc-guides-writer \
  ~/.agents/skills/zdoc-guides-writer

# Option 2: Install globally via the skills CLI (clones zdoc, ~30-40s)
npx skills add zilliztech/zdoc --skill zdoc-guides-writer -g
```

If you use Option 1 with Claude Code, also add the matching global symlink under `~/.claude/skills/zdoc-guides-writer` (`mkdir -p ~/.claude/skills && ln -sfn ...`). If you use Option 2, pull future skill updates with `npx skills update zdoc-guides-writer -g`.

## What to delegate vs what you own

| Responsibility | Best handled by |
| --- | --- |
| Creating branches, scaffolding page folders and configs, inspecting bot commits, running checks, and diagnosing CI logs | **Your AI agent** |
| Product accuracy, deciding what belongs in milvus-docs vs a Cloud override, reviewing Chinese phrasing and confirmation items, and verifying UAT with the release owner | **Technical writer** |

Ask the agent to review the diff before any remote action. For example, “Check that my new Cloud-only page includes `source.md`, `page.yaml` and Git TOC entry in one PR. Check parent groups for inherited channels and manual restrictions. Report the effective channel, URLs and checks you ran. Keep the review read-only.”

For [feature-based releases](../../workflows/feature-based-releases/), try “Review this pending feature without making changes. List its English paragraphs, TOC entries and dependencies. Simulate promotion locally, flag any other pending content that could reach current, and tell me which checks still need a browser or a release owner.”

After merge, [check the publication receipt and deployed revision](../branches-and-prs/#find-the-published-revision) with the release owner. A review of local files cannot establish which version UAT serves or authorize a [Shared promotion](../../workflows/shared-guides/#promote-a-verified-pin).

## Check a merged change

Give the agent your PR link or page title and the intended readers. Copy this prompt and replace the text in brackets.

```text
Check [PR or page] for [language and manuals] using read-only evidence.
Start with the title and what changed. Report each manual separately.
Distinguish the reviewed source, generated output, UAT and production.
Check the running revision and actual page if available.
Name the last verified step, missing evidence, next action and owner.
Put revisions, run links and digests in an evidence section.
Do not change any branch, run a deployment, approve or promote anything.
```

Compare the result with [Where is my change?](../../workflows/release-status/). If the agent cannot read a deployment or view, keep that part unverified.

:::note[Scope and local checks]
The `zdoc-guides-writer` skill currently focuses on **User Guides**. When working on API and SDK Reference PRs, click **Copy page** on the relevant workflow guide in this handbook (or point your agent at `/llms.txt`) to give your agent accurate reference context.

You do not need Node.js or `pnpm` installed just to edit Markdown and open PRs, because GitHub Actions runs all required checks automatically. Only install dependencies (Node 22+ and `pnpm install --frozen-lockfile`) if you want your local agent to run validation scripts locally before pushing.
:::
