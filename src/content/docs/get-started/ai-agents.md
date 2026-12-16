---
title: Work with AI agents
description: Set up the zdoc-guides-writer skill for Codex, Gemini, Claude Code, Cursor, or GitHub Copilot and understand what to delegate to your coding agent.
---

Most technical writers pair a local clone of [zilliztech/zdoc](https://github.com/zilliztech/zdoc) (and [milvus-io/milvus-docs](https://github.com/milvus-io/milvus-docs) when editing Shared Guides) with an AI coding agent such as Codex, Gemini, Claude Code, Cursor, or GitHub Copilot.

## Set up the `zdoc-guides-writer` skill

The **`zdoc-guides-writer`** skill packages zdoc's routing rules, authoring guardrails, and handbook page references so your coding agent applies the right conventions automatically without manual prompt setup.

- **Working inside `zilliztech/zdoc` (zero setup)**: The canonical skill lives inside zdoc at `.agents/skills/zdoc-guides-writer/SKILL.md` (with a `.claude/skills/zdoc-guides-writer` symlink for Claude Code). Whenever you `git pull` `zdoc`, Codex, Gemini, Claude Code, Cursor, and GitHub Copilot load the latest rules automatically.
- **Working across both `zdoc` and `milvus-docs` (one-time global setup)**: If you also open [milvus-docs](https://github.com/milvus-io/milvus-docs) to edit Shared Guides or add Named Blocks, link or install the same skill globally once so those rules follow you across repositories:

```bash
# Option 1: Symlink from your local zdoc clone (auto-syncs on git pull)
ln -s /path/to/zdoc/.agents/skills/zdoc-guides-writer \
  ~/.agents/skills/zdoc-guides-writer

# Option 2: Install via the skills CLI across supported coding agents
npx skills add zilliztech/zdoc --skill zdoc-guides-writer
```

For Claude Code global discovery, add the matching symlink under `~/.claude/skills/zdoc-guides-writer`.

## What to delegate vs what you own

| Responsibility | Best handled by |
| --- | --- |
| Creating branches, scaffolding page folders and configs, rebasing after bot commits, running checks, and diagnosing CI logs | **Your AI agent** |
| Product accuracy, deciding what belongs in milvus-docs vs a Cloud override, reviewing Chinese phrasing and confirmation items, and deciding when UAT ships to Production | **Technical writer** |

:::note[Local checks are optional]
You do not need Node.js or `pnpm` installed just to edit Markdown and open PRs, because GitHub Actions runs all required checks automatically. Only install dependencies (Node 22+ and `pnpm install --frozen-lockfile`) if you want your local agent to run `pr-check` locally before pushing.
:::
