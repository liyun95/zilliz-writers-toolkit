# Zilliz Writers' Toolkit

Practical, AI-ready authoring, workflow, and troubleshooting handbook for technical writers and AI agents maintaining Zilliz Cloud user guides and API and SDK references in [`zilliztech/zdoc`](https://github.com/zilliztech/zdoc).

Live site: [https://liyun95.github.io/zilliz-writers-toolkit/](https://liyun95.github.io/zilliz-writers-toolkit/)

Built with [Astro Starlight](https://starlight.astro.build/) and [`starlight-llms-txt`](https://github.com/delucis/starlight-llms-txt). Design and editorial rules are documented in [DESIGN.md](./DESIGN.md).

## Local development

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open the URL printed by Astro under `/zilliz-writers-toolkit/`. Edit an article in [src/content/docs](./src/content/docs). If you add a page or change a title, update [the catalog](./src/handbook/catalog.mjs) and the relevant expectations in [the test inventory](./tests/handbook/baseline.mjs). The catalog controls the landing page, header, sidebar, breadcrumbs, reading order, and AI topics. An article can move to a different chapter without changing its URL.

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

Unit tests cover navigation, examples, old URLs, Markdown, and failure cases for the verifier. The static checks read `dist/`. The browser checks start and stop an Astro preview under `/zilliz-writers-toolkit/`, follow six writer tasks on desktop and mobile, and save a failure screenshot in `test-results/`. On Linux, use `pnpm exec playwright install --with-deps --only-shell chromium` to install system libraries too.

Pull requests to `main` only run checks. A push to `main` or a manual Pages run builds the site, checks that same output, then uploads it for deployment.

## Keep old links working

Keep the page slug when the task survives a rewrite. For a renamed heading, add an entry to [legacy-links.mjs](./src/handbook/legacy-links.mjs) and retain the old fragment in the test inventory. When there are several possible destinations, show the reader the choices. Open the old URL with and without JavaScript.

The retired [Branches, PRs, and automation](https://liyun95.github.io/zilliz-writers-toolkit/get-started/branches-and-prs/) page and its Markdown endpoint point to the current tasks. The compatibility page stays out of navigation, Pagefind, the sitemap, and AI exports. The first article now opens with the update workflow. The old Present controls have been retired.

## Share the handbook with an AI agent

Use **Copy page** to share an article, including all variants of its examples. The generated URLs are relative to the GitHub Pages base path.

| Output | Contents |
| --- | --- |
| `llms.txt` | Index of articles, compilations, and topics |
| `llms-full.txt` | Landing page and all articles in reading order |
| `llms-small.txt` | Same order and examples, with selected supplementary reading omitted |
| `_llms-txt/get-started.txt` | Setup and workflow overview |
| `_llms-txt/user-guide-workflows.txt` | Guide maintenance, review, publication, and troubleshooting |
| `_llms-txt/write.txt` | Formatting, examples, reuse, and screenshots |
| `_llms-txt/api-and-sdk-reference-workflows.txt` | Troubleshooting and API references |
| `<path>.md` | One article with absolute links for use outside the site |

When adding an MDX component, provide a readable static version of every important outcome. Use `data-reader-only` for controls or diagrams with an equivalent text version. Use `data-pagefind-ignore` to exclude duplicate text and controls from search. Register the component in [components.mjs](./src/handbook/components.mjs) after checking the article, its Markdown, and the bundles.

Starlight generates the AI bundles. The build compares their fenced examples with the single-page exports. It restores blank lines duplicated by syntax highlighting and stops on other changes to a sample. Use `data-extra-reading` only for supplementary material that can be omitted from compact exports, never for code samples or release conditions.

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
