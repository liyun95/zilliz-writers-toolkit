# Zilliz Writers' Toolkit

Practical, AI-ready authoring, workflow, and troubleshooting handbook for technical writers and AI agents maintaining Zilliz Cloud user guides (`shared-docs/guides/`, `cloud-docs/guides/`, and `localized-docs/zh-CN/guides/`) in [`zilliztech/zdoc`](https://github.com/zilliztech/zdoc).

Live site: [https://liyun95.github.io/zilliz-writers-toolkit/](https://liyun95.github.io/zilliz-writers-toolkit/)

Built with [Astro Starlight](https://starlight.astro.build/) and [`starlight-llms-txt`](https://github.com/delucis/starlight-llms-txt). Design and editorial rules are documented in [DESIGN.md](./DESIGN.md).

## Local development

```bash
pnpm install
pnpm dev
```

## Production build

```bash
pnpm build
pnpm preview
```

## AI-native consumption

Every build generates clean, zero-JSX Markdown outputs from the same source as the human-readable website:

- `/llms.txt`: structured index of all 13 handbook pages and 3 topic bundles
- `/llms-full.txt`: complete handbook compilation ordered by reading path
- `/_llms-txt/get-started.txt`, `/_llms-txt/workflows.txt`, `/_llms-txt/write.txt`: focused topic bundles
- `/<section>/<page>.md`: raw Markdown for any individual page (also accessible via **Copy page** in the page header)

## Team Agent Skill (`zdoc-guides-writer`)

This repository also ships a thin, cross-agent skill at [`skills/zdoc-guides-writer/SKILL.md`](./skills/zdoc-guides-writer/SKILL.md).

- **Zero-config rollout inside `zdoc`**: Copy `skills/zdoc-guides-writer/` into `zilliztech/zdoc` at `.agents/skills/zdoc-guides-writer/` and add a symlink at `.claude/skills/zdoc-guides-writer -> ../../.agents/skills/zdoc-guides-writer`. Every writer automatically gets the skill on `git pull`.
- **Cross-repo or global installation**: Writers can install it globally for Claude Code, Cursor, Codex, or Antigravity via:

```bash
npx skills add liyun95/zilliz-writers-toolkit
```

## Repository boundaries

- **`zilliz-writers-toolkit`** (this repo): writer-facing handbook for User Guides (Shared, Cloud-Only, Chinese localization) and the thin writer Agent Skill.
- **`zilliztech/zdoc`** (`README.md` and `runbook/`): engineering and operator runbooks, API Reference pipelines (SDK, REST, CLI, Terraform), Japanese translation operations, and recovery contracts.
- **`milvus-zilliz-docs-design`**: product PRDs, technical designs, and implementation history.
