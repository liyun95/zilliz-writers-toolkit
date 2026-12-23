---
title: Markdown in Zilliz Cloud guides
description: Set page metadata, link across the SaaS and BYOC manuals, and find the right Zilliz Cloud formatting tools.
---

Zilliz Cloud guides use Markdown with components for code examples and console procedures. For basic syntax, see the [Markdown reference](https://commonmark.org/help/).

In `source.md`, use component tags directly. Leave out `import` statements.

## Set page metadata

When you create a Cloud-only guide or an original Chinese guide, start `source.md` with a title and description. Match the first heading to the title. You can also add `keywords` as a list.

```markdown wrap
---
title: Create a resource
description: Create a resource and check its settings.
---

# Create a resource
```

For a new Chinese translation, [register the guide](../../workflows/chinese-guides/#translate-an-english-guide) first. The translation bot creates `source.md` for you.

Keep [publication settings](../reuse-and-config/#configure-a-guide-with-pageyaml) in `page.yaml` and [sidebar labels](../../workflows/sidebar-navigation/#rename-a-sidebar-item) in the TOC.

Shared guides inherit the title and description from Milvus. To change either one for Cloud, [set the metadata in page.yaml](../reuse-and-config/#optional-page-settings). Leave front matter out of override files.

## Link to other documentation

Use a relative link to keep readers in their current manual. If `create-a-resource` sits beside the current page in both manuals, one link works in both.

```markdown wrap
[Create a resource](./create-a-resource)
```

| Manual | Destination |
| --- | --- |
| SaaS | `/docs/create-a-resource` |
| BYOC | `/docs/byoc/create-a-resource` |

- **Specific manual.** Use `/docs/byoc/create-a-resource` to send all readers to BYOC.
- **API reference.** Copy the published path starting with `/reference/`.
- **Shared guide.** If an upstream link fails to resolve, check its Cloud mapping in [links.yaml](https://github.com/zilliztech/zdoc/blob/master/shared-docs/guides/links.yaml).

When you rename or remove sections, ask your AI agent to find and update links to the affected headings. Check the destinations in each manual.

## Avoid common formatting issues

| Issue | What to do |
| --- | --- |
| MDX treats a placeholder as markup | Wrap literal values such as `<cluster-id>` and `{name}` in backticks. |
| A Cloud example still uses `localhost` | Look up the cluster endpoint in the guide’s [shared variables](../reuse-and-config/#reuse-text-with-variables). |
| A link requires internal access | Replace Feishu and preview links with public URLs. |

## Explore additional formatting options

| To do this | See |
| --- | --- |
| Show code blocks or examples in multiple languages | [Add code examples](../code-examples/) |
| Add console steps, notices, or interactive demos | [Add components and embeds](../components-and-embeds/) |
| Reuse text or show a step only in SaaS | [Reuse content across pages and manuals](../reuse-and-config/) |
| Capture the console or update an image | [Add images and screenshots](../images-and-screenshots/) |
