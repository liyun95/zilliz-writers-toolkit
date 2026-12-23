# Zilliz Writers' Toolkit — Design & Editorial System (`DESIGN.md`)

Single source of truth for the visual layout, typography, color tokens, and editorial rules of **Zilliz Writers' Toolkit**. Grounded in measured layout and typography research of [Grafana Writers' Toolkit](https://grafana.com/docs/writers-toolkit/write/), adapted to Zilliz's blue brand accent (`#1866d4`).

---

## 1. Layout & 3-Column Geometry

The documentation shell uses a **100% full-width 3-column edge-to-edge layout** with subtle tonal separation across the three surfaces so wide desktop monitors never produce an empty void to the right of the table of contents:

| Region | Width (`>= 72rem` desktop) | Light surface | Dark surface | Behavior |
| --- | --- | --- | --- | --- |
| **Left sidebar** (navigation) | `17.5rem` (`280px`) fixed flush left | `#f4f4f6` | `#121621` | Collapsible top-level groups; only active section expanded by default |
| **Main reading column** | `calc(100% - 35rem)` track; inner prose `max-width: 49.375rem` (`790px`) centered | `#ffffff` | `#0f1219` | Symmetric white breathing room flanks the reading column on 1440px–2560px viewports |
| **Right TOC** (`On this page`) | `17.5rem` (`280px`) fixed flush right | `#f9f9fa` | `#121621` | Sticky viewport height, hairline left border, zero dead whitespace to its right |
| **Top header** | Full width, `3.5rem` (`56px`) height | `#ffffff` | `#0f1219` | Site title, five chapter links on wide screens, Search (`⌘K`), GitHub, and theme selector |

### Breakpoints
- At `78rem` (1248px) and above, show the five chapter links in reading order. On narrower screens use the sidebar or mobile drawer. Keep search and the site title reachable.
- `>= 72rem` (`1152px`): full 3-column layout (`left sidebar | centered main | right TOC`).
- `50rem`–`72rem`: 2-column layout (`left sidebar | main`), mobile TOC dropdown at top.
- `< 50rem`: single column with slide-out navigation drawer.

---

## 2. Typography

| Element | Font family | Size | Weight | Line height | Tracking | Light color | Dark color |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **H1 (Page title)** | `Poppins, sans-serif` | `1.875rem` (`30px`) | `600` | `1.2` | `-0.025em` | `#17171c` | `#f8fafc` |
| **H2** | `Poppins, sans-serif` | `1.5rem` (`24px`) | `600` | `1.25` | `-0.02em` | `#17171c` | `#f8fafc` |
| **H3** | `Poppins, sans-serif` | `1.25rem` (`20px`) | `600` | `1.3` | `-0.015em` | `#17171c` | `#f1f5f9` |
| **Body prose** | `Inter, sans-serif` | `1rem` (`16px`) | `400` | `1.58` | `0` | `#454554` | `#cbd5e1` |
| **Page subtitle** | `Inter, sans-serif` | `1rem` (`16px`) | `400` | `1.5` | `0` | `#6b7280` | `#94a3b8` |
| **Breadcrumb** | `Inter, sans-serif` | `0.75rem` (`12px`) | `400` | `1.4` | `0` | `#1866d4` / `#6b7280` | `#60a5fa` / `#94a3b8` |
| **Sidebar & TOC links** | `Inter, sans-serif` | `0.875rem` (`14px`) | `400` (`600` active) | `1.45` | `0` | `#23232a` / `#6e6e82` | `#d1d5db` / `#94a3b8` |
| **Inline code** | `JetBrains Mono, monospace` | `0.83em` | `400` | `1.2` | `0` | `#393946` on `#e6e6ea` | `#e2e8f0` on `#1f2937` |

---

## 3. Color & Component Tokens

- **Primary brand accent (Zilliz Blue)**: `#1866d4` (light) / `#60a5fa` (dark).
- **Links**: `#1866d4`, **no default underline**; underline appears on `:hover` (`text-underline-offset: 3px`).
- **Borders / hairlines**: `#e6e6ea` (light) / `#1f2937` (dark). No heavy drop shadows on tables, cards, or sidebars.
- **Inline code**: flat `#e6e6ea` tint, `4px` radius, **no border**.
- **Sidebar active item**: soft neutral tint `rgba(103, 103, 126, 0.08)` + `3px` left accent bar (`#1866d4`).
- **Admonitions (Grafana flat-strip style)**:
  - `note` / `info`: `#e5ecfb` bg, `2.5px` left border `#4776d1`, title `#2553a8`
  - `tip`: `#e8f8dc` bg, `2.5px` left border `#3b7c0f`, title `#2d630a`
  - `caution`: `#fef0e6` bg, `2.5px` left border `#ec6d13`, title `#b84d06`
  - `danger`: `#fee6e8` bg, `2.5px` left border `#f04c59`, title `#b91c1c`
- **Tables**: clean transparent header row (`font-weight: 600`, bottom hairline `#d8d8df`), subtle `#f7faff` zebra tint on even rows, zero outer card chrome.
- **AI-friendly actions**: keep `/llms.txt`, `/llms-full.txt`, and per-page `/*.md` endpoints automatic behind the scenes; surface only one subtle `Copy page` button in the page header (never `View .md`).

---

### Chapter navigation and examples

Follow [the catalog](./src/handbook/catalog.mjs) in the header, landing page, and sidebar. Use the full article ID to select the chapter. Long titles and **Copy page** can wrap onto separate lines. A table or code block may scroll horizontally within the article. The page itself must fit the viewport.

- Give each control a visible label, a keyboard path, and a clear focus ring. Use arrow keys and Home or End in a tab list. Direct links must reveal the requested panel or disclosure.
- Keep source examples next to the result. Distinguish copying the displayed snippet from copying the whole page. Give interactive examples a static equivalent for print, text exports, and readers without scripts.
- Use native radio buttons for choices and native disclosures for optional content. An example must never start a workflow, deploy, or submit an external form.
- Support both color themes. A simulation of the Cloud docs UI can retain its own light surface in a dark handbook. Give screenshots alternative text. Respect reduced motion and return focus to the trigger after closing an enlarged image.

## 4. Editorial Writing Rules (Applies to Every Page)

1. **Sentence case, zero numbered headings**: never prefix H2/H3 with `1.`, `2.`, `3.`.
2. **First-mention repo links**: link external repositories (`zilliztech/zdoc`, `milvus-io/milvus-docs`, `zilliztech/zilliz-cli`) on first mention in each page.
3. **Explain concepts in plain English before using jargon**: define Shared vs Cloud-Only, site profiles, and pipelines in 1 short sentence with concrete page examples before referencing internal directory names.
4. **Say everything once (zero overlap)**: never repeat the same routing or workflow information across a diagram, a bullet summary, and a tabbed table on the same page.
5. **Restrained inline code**: use backticks strictly for file paths, commands, config keys, and syntax tokens — never for ordinary nouns like zdoc, English, Chinese, or Japanese.
6. **Calm, helpful tone**: keep transitional exceptions (such as pages still migrating from Feishu) as brief `:::note` callouts rather than scary warning sections; reserve raw error codes for the Troubleshooting page.
7. **Component discipline**: use compact flow diagrams sparingly and only when each diagram explains a distinct step; let clean prose, short lists, and scannable tables carry the reading flow.
8. **Avoid em-dashes (`—`)**: use periods, commas, colons, or parentheses instead of `—` so sentences read cleanly and directly.
