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

For the [21 December writer demo](demo/2026-12-21/README.md), use the offline examples or open the local preview under `/zilliz-writers-toolkit/`.

## AI-native consumption

Every build generates Markdown exports from the same source as the human-readable website:

- `/llms.txt`: structured index of all 13 handbook pages and 3 topic bundles
- `/llms-full.txt`: complete handbook compilation ordered by reading path
- `/_llms-txt/get-started.txt`, `/_llms-txt/workflows.txt`, `/_llms-txt/write.txt`: focused topic bundles
- `/<section>/<page>.md`: raw Markdown for any individual page (also accessible via **Copy page** in the page header)

## Team Agent Skill (`zdoc-guides-writer`)

The canonical `zdoc-guides-writer` skill lives directly in [`zilliztech/zdoc`](https://github.com/zilliztech/zdoc) (`master`) at [`.agents/skills/zdoc-guides-writer/SKILL.md`](https://github.com/zilliztech/zdoc/blob/master/.agents/skills/zdoc-guides-writer/SKILL.md) (with a `.claude/skills/zdoc-guides-writer` symlink for Claude Code), and uses the reviewed zdoc checkout for its rules. Writers can request a specific handbook page as supplemental context.

- **Working inside `zilliztech/zdoc` (zero setup)**: Check that your agent has loaded the skill from the reviewed revision.
- **Cross-repo or global installation**: Install once across supported coding agents via:

```bash
npx skills add zilliztech/zdoc --skill zdoc-guides-writer -g
```

## Repository boundaries

- **`zilliz-writers-toolkit`** (this repo): writer-facing handbook for User Guides (Shared, Cloud-only, Chinese localization) and its AI-ready Markdown outputs (`/llms.txt`, `/*.md`).
- **`zilliztech/zdoc`** (`.agents/skills/zdoc-guides-writer/`, `README.md`, and `runbook/`): canonical `zdoc-guides-writer` Agent Skill, engineering and operator runbooks, API Reference pipelines (SDK, REST, CLI, Terraform), Japanese translation operations, and recovery contracts.
- **`milvus-zilliz-docs-design`**: product PRDs, technical designs, and implementation history.
