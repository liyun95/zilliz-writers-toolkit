---
title: Find the source files for a page
description: Find the source for an existing passage or choose where to create a new guide.
---

A single guide can pull text, examples, and images from different files. Start with the part you want to change. For a new guide, [choose where to start](#choose-a-source-for-a-new-guide).

## Identify the page

Give your AI agent the URL after any redirects and the exact passage you want to edit. Specify the language and whether the change applies to SaaS, BYOC, or both.

If you only have a title, include the sidebar group or a distinctive sentence. Suppose **Setup** and **Troubleshooting** both have a page called **Overview**. Asking for **Setup → Overview** identifies the page you mean.

## Find the editable source

In [zdoc](https://github.com/zilliztech/zdoc), `<id>` is the guide’s folder name. Confirm the ID in the sidebar configuration. It can differ from the last part of the URL.

| Content | Where to look |
| --- | --- |
| [Text shared with Milvus](../../workflows/shared-guides/#update-content-shared-with-milvus) | Follow `source.file` in <code>shared-docs/<wbr>guides/<wbr>pages/<wbr>&lt;id&gt;/<wbr>page.yaml</code> to the original guide in [milvus-docs](https://github.com/milvus-io/milvus-docs/tree/v3.0.x/site/en/userGuide). |
| [Cloud overrides](../../workflows/shared-guides/#customize-content-for-zilliz-cloud) | In the same `page.yaml`, find the matching rule in `transforms`. Check `content.file` for a file path or `content.lines` for replacement code. |
| [Cloud-only guides](../../workflows/cloud-only-guides/) | <code>cloud-docs/<wbr>guides/<wbr>pages/<wbr>&lt;id&gt;/<wbr>source.md</code> |
| [Existing Chinese guides](../../workflows/chinese-guides/#edit-an-existing-chinese-guide) | <code>localized-docs/<wbr>zh-CN/<wbr>guides/<wbr>pages/<wbr>&lt;id&gt;/<wbr>source.md</code> |
| [API and SDK references](../../workflows/reference-overview/) | Check the specification, upstream repository, or Markdown source for that entry. |

:::note[Generated files]
Guide files under `content/` and `generated/` can be overwritten during publication. Edit the source listed above.
:::

:::note[Japanese guides]
Japanese guides are translated automatically from English. If the English text is wrong, correct it at the source. For a translation issue, send the localization maintainer both URLs, the passage, and the expected wording.
:::

## Check related files

| Content | Where to look |
| --- | --- |
| [Sidebar label or position](../../workflows/sidebar-navigation/) | `toc/en/guides/` or `toc/zh-CN/guides/` |
| [Shared variable](../../write/reuse-and-config/#reuse-text-with-variables) | <code>config/<wbr>guides/<wbr>&lt;language&gt;/<wbr>Variables.json</code> |
| [Image or screenshot](../../write/images-and-screenshots/) | The image reference in the source and the asset it points to |

Before editing, confirm the file, the affected manuals, and [when the change should go live](../../workflows/release-status/#choose-a-release-path). Check every place that uses a shared passage.

For code examples, components, reusable text, or images, [find the right formatting example](../../write/markdown-and-links/#explore-additional-formatting-options).

## Choose a source for a new guide

Before writing a new English guide, check whether a Milvus article already covers the topic.

| What you need | Where to start |
| --- | --- |
| Instructions that apply to both Milvus and Zilliz Cloud | [Add a shared guide](../../workflows/shared-guides/#add-a-shared-guide) |
| Instructions specific to Zilliz Cloud | [Add a Cloud-only guide](../../workflows/cloud-only-guides/#add-a-cloud-only-guide) |
| A guide for the China site | [Translate an English guide](../../workflows/chinese-guides/#translate-an-english-guide) or [create a China-only guide](../../workflows/chinese-guides/#create-a-china-only-guide) |
