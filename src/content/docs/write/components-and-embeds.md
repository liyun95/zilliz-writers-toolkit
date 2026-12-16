---
title: Components and embeds
description: Reference for MDX components in zdoc, including Supademo walkthroughs, console Procedures, UI labels, FeatureNote banners, live Cloud data tables, Tabs, Admonitions, Grid, and cards.
---

[zilliztech/zdoc](https://github.com/zilliztech/zdoc) provides a fixed set of MDX components for console procedures, interactive demos, availability banners, and live cloud-data tables. Never write manual `import` lines in `source.md` or `cloud-*.md`; zdoc automatically registers or injects imports for every component listed on this page.

## Component quick reference

| Component | Purpose |
| --- | --- |
| [`<Supademo>`](#supademo-walkthroughs) | Interactive console walkthroughs and multi-demo showcases |
| [`<Procedures>`](#console-procedures) | Numbered step-by-step Zilliz Cloud or cloud-provider console tasks |
| [`<UI>`](#console-ui-labels) | Consistent emphasis and translation protection for console labels |
| [`<FeatureNote>`](#availability-banners-featurenote) | Plan, tier, or regional availability banners placed below `# H1` |
| [`<CloudRegions>`, `<CloudFeatures>`, `<RegionIps>`](#live-cloud-data-tables) | Live CMS-backed region, feature matrix, and allowlist IP tables |
| [`<Tabs>`, `<TabItem>`, `<Admonition>`](#tabs-and-admonitions) | Multi-language code tabs and callout notices |
| [`<Grid>`, `<DocCardList>`, `<FeatureCardGrid>`, `<details>`, `mermaid`](#layout-cards-collapsible-blocks-and-diagrams) | Multi-column layouts, section card lists, feature cards, collapsible blocks, and diagrams |

## Supademo walkthroughs

Use `<Supademo>` to embed interactive Zilliz Cloud console walkthroughs in an overview or inside a `<Procedures>` step:

```mdx
<!-- Single walkthrough -->
<Supademo id="cmkxdx3yy00txru0hopj1eiwg" title="Create an AWS IAM role" />

<!-- Multi-demo showcase -->
<Supademo
  id="cmkxdx3yy00txru0hopj1eiwg"
  title="Configure CMEK end to end"
  isShowcase
/>
```

- Pass only the Supademo `id`, not the full URL.
- Provide a descriptive `title` for accessibility.
- Inside a `<Procedures>` step, indent `<Supademo>` by 4 spaces so it belongs to that step.

## Console procedures

Use `<Procedures>` for step-by-step UI workflows in the Zilliz Cloud console or cloud-provider consoles (AWS, GCP, Azure, Alibaba Cloud, Tencent Cloud):

```mdx
<Procedures>

1. Open the CMEK settings page.

    Log in to the [Zilliz Cloud console](https://cloud.zilliz.com/login),
    choose <UI>Security</UI> > <UI>CMEK</UI>, and click <UI>+ CMEK</UI>.

    ![CMEK settings page](./assets/cmek-settings.png)

1. Validate the key and finish setup.

    <Supademo id="cmkxdwufl000isl0i5nfkxzvy" title="Validate KMS key" />

    1. Choose your IAM role from the drop-down list.
    1. Click <UI>Validate KMS Key</UI>, then click <UI>Add</UI>.

</Procedures>
```

- The direct child of `<Procedures>` **must be a single ordered list** (`1. ...`). Placing a loose heading or paragraph directly inside `<Procedures>` throws a build error (see [Troubleshooting](../../workflows/troubleshooting/)).
- The first paragraph of each top-level list item becomes the step heading (`<h3>`); subsequent 4-space-indented paragraphs, sub-lists, screenshots, `<Admonition>` notices, and `<Supademo>` embeds form the step body.
- Always leave a blank line immediately after `<Procedures>` and immediately before `</Procedures>`.

## Console UI labels

Wrap console menu items, buttons, tabs, and dialog titles in `<UI>...</UI>`:

```mdx
Go to <UI>Security</UI> > <UI>Network Access</UI> and click
<UI>Add IP Address</UI>.
```

`<UI>` renders consistent UI emphasis and tells the Chinese translation pipeline to preserve the English label verbatim until a reviewer aligns it with the actual Chinese console UI.

## Availability banners (`<FeatureNote>`)

Place `<FeatureNote>` directly below `# H1` to state plan, tier, or regional availability:

```mdx
<FeatureNote variant="plan" titleHref="/docs/select-zilliz-cloud-service-plans">

- Available on Dedicated clusters only.

</FeatureNote>

<FeatureNote variant="region" titleHref="/docs/cloud-providers-and-regions">

- Supported on AWS, GCP, and Azure.

</FeatureNote>
```

| Prop | Values | Purpose |
| --- | --- | --- |
| `variant` | `"plan"` (default) or `"region"` | Selects the icon and default heading text |
| `titleHref` | URL string (optional) | Turns the banner heading into a clickable link |
| `title` | String (optional) | Overrides the default heading text |

## Live cloud data tables

Never hand-maintain static Markdown tables for Zilliz Cloud regions, feature matrices, or allowlist IPs. Use these CMS-backed components so tables stay accurate on both the Global and China sites:

```mdx
<!-- Global: aws | gcp | azure; China: alibaba | tencent | amazon-cn -->
<CloudRegions provider="aws" />

<!-- Availability matrices: compute-types | deployment-options | features -->
<CloudFeatures matrix="compute-types" />

<!-- Allowlist IPs: scope="service" or provider="..." -->
<RegionIps scope="service" />
<RegionIps provider="aws" />
```

## Tabs and admonitions

Use `<Tabs>` for multi-language code examples or parallel console paths. In `shared-docs/guides/`, zdoc converts Milvus code blocks into `<Tabs>` automatically, so only author `<Tabs>` manually in `cloud-docs/`, `localized-docs/`, or `cloud-*.md` override files:

````mdx
<Tabs groupId="code" defaultValue="python" values={[
  {"label": "Python", "value": "python"},
  {"label": "cURL", "value": "bash"}
]}>
<TabItem value="python">

```python
client.list_collections()
```

</TabItem>
<TabItem value="bash">

```bash
curl --request POST "${CLUSTER_ENDPOINT}/v2/vectordb/collections/list" \
  --header "Authorization: Bearer ${TOKEN}"
```

</TabItem>
</Tabs>
````

Use `<Admonition>` for prerequisites, caveats, or irreversible actions (supported `type` values: `info`, `tip`, `caution`, `danger`). `<Admonition>` works both at the top level and indented inside `<Procedures>` steps; standard Docusaurus `:::note` / `:::caution` fences also work at the top level:

```mdx
<Admonition type="caution" title="Warning">

Dropping a collection permanently deletes all stored vectors and indexes.

</Admonition>
```

## Layout, cards, collapsible blocks, and diagrams

- **Multi-column layouts (`<Grid>`)**: Use `<Grid columnSize="2" widthRatios="25,74">` with one `<div>` per column (used on Release notes and side-by-side layouts; leave blank lines inside each `<div>` for inner Markdown).
- **Category card lists (`<DocCardList />`)**: Drop `<DocCardList />` on a section overview page to list child pages from the sidebar automatically.
- **Feature cards (`<FeatureCardGrid>`)**: Pair `<FeatureCardGrid>` with `<FeatureCard icon="BadgeCheck" title="...">` (supported `icon` values: `AlertTriangle`, `Archive`, `BadgeCheck`, `Scale`, `Sparkles` default, `Workflow`).
- **Collapsible blocks (`<details>`)**: Wrap long optional output or IAM policy JSON in standard `<details>` with blank lines around inner Markdown:

  ````mdx
  <details>

  <summary>View detailed IAM policy JSON</summary>

  ```json
  { "Version": "2012-10-17" }
  ```

  </details>
  ````

- **Diagrams**: Standard fenced ```` ```mermaid ```` blocks render natively in zdoc.
