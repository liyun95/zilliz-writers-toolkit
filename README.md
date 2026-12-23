# Zilliz Writers' Toolkit

Practical, AI-ready authoring, workflow, and troubleshooting handbook for technical writers and AI agents maintaining Zilliz Cloud user guides and API and SDK references in [`zilliztech/zdoc`](https://github.com/zilliztech/zdoc).

Live site: [https://liyun95.github.io/zilliz-writers-toolkit/](https://liyun95.github.io/zilliz-writers-toolkit/)

Built with [Astro Starlight](https://starlight.astro.build/) and [`starlight-llms-txt`](https://github.com/delucis/starlight-llms-txt). Design and editorial rules are documented in [DESIGN.md](./DESIGN.md).

## Local development

```bash
pnpm install --frozen-lockfile
pnpm dev
```

## Production build

```bash
pnpm build
pnpm preview
```

## Check a change before merging

Use Node 22 and the pnpm version in `package.json`. After installing dependencies, run the same checks as CI.

```bash
pnpm test:handbook
pnpm build
pnpm verify:handbook
pnpm exec playwright install --only-shell chromium
pnpm verify:browser
```

The first command tests the verifier with small fixtures. The static checks read `dist/`. The browser checks start and stop an Astro preview under `/zilliz-writers-toolkit/`, exercise the reader controls on desktop and mobile, and save a failure screenshot in `test-results/`. On Linux, use `pnpm exec playwright install --with-deps --only-shell chromium` to install system libraries too.

Pull requests to `main` only run checks. A push to `main` or a manual Pages run builds the site, checks that same output, then uploads it for deployment.

## AI-native consumption

Every build generates Markdown exports from the same source as the human-readable website:

- `/llms.txt`: structured index of all handbook pages and topic bundles
- `/llms-full.txt`: complete handbook compilation ordered by reading path
- `/_llms-txt/get-started.txt`, `/_llms-txt/user-guide-workflows.txt`, `/_llms-txt/api-and-sdk-reference-workflows.txt`, `/_llms-txt/write.txt`: focused topic bundles
- `/<section>/<page>.md`: raw Markdown for any individual page (also accessible via **Copy page** in the page header)

## Team Agent Skill (`zdoc-guides-writer`)

The canonical `zdoc-guides-writer` skill lives directly in [`zilliztech/zdoc`](https://github.com/zilliztech/zdoc) (`master`) at [`.agents/skills/zdoc-guides-writer/SKILL.md`](https://github.com/zilliztech/zdoc/blob/master/.agents/skills/zdoc-guides-writer/SKILL.md) (with a `.claude/skills/zdoc-guides-writer` symlink for Claude Code), and uses the reviewed zdoc checkout for its rules. Writers can request a specific handbook page as supplemental context.

- **Working inside `zilliztech/zdoc` (zero setup)**: Check that your agent has loaded the skill from the reviewed revision.
- **Cross-repo or global installation**: Install once across supported coding agents via:

```bash
npx skills add zilliztech/zdoc --skill zdoc-guides-writer -g
```

## Repository boundaries

- **`zilliz-writers-toolkit`** (this repo): writer-facing handbook for User Guides and API and SDK References, plus AI-ready Markdown outputs (`/llms.txt`, `/*.md`).
- **`zilliztech/zdoc`** (`.agents/skills/zdoc-guides-writer/`, `README.md`, and `runbook/`): canonical `zdoc-guides-writer` Agent Skill, engineering and operator runbooks, automated Reference pipeline tooling, Japanese translation operations, and recovery contracts.
- **`milvus-zilliz-docs-design`**: product PRDs, technical designs, and implementation history.
