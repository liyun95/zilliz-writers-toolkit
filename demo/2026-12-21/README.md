# 周一 Writer 演示 · 从一条 FAQ 到 UAT

**2026 年 12 月 21 日，约 5 分钟。** 用 Markdown 预览打开本文件，按顺序展示图片即可。截图来自 Toolkit 本地构建，示例取自 zdoc，未执行发布。演示时无需网络、Jenkins 权限或任何工作流操作。

## 0:00–0:45 · 合并后去哪里看

**讲稿**　假设我们刚合并了一篇 FAQ，读者什么时候能看到？先看这张图。我们提交到 `master`，自动化排队、验证同步 PR。切换到 Git Publisher 后，日常合并会让它检查实际候选，写入 `dev`。接下来还要核对 Jenkins UAT 的站点和提交，再单独批准生产发布。大家用 Git 提交，不用操作飞书 Bot。

**现场提示**　截至 12 月 18 日，Git 目录已经启用，Guides 仍由 Fetch 生成。图中 Git Publisher 是切换后的流程。只有验收通过后，才能把“不再等定时 Guides Fetch”说成现状。没有固定的到站时长。

![切换后的六步流程，以及 fetch、shadow 和 git 的区别](git-flow.png)

## 0:45–1:45 · 新增英文页要一起交什么

**讲稿**　拿已经存在的 `faq-get-started` 回放一次新增。看第一张图，英文正文在 `cloud-docs/guides/pages/faq-get-started/source.md`。新页面请换成自己的 ID。

![英文正文的路径、标题和相对链接](source.png)

**讲稿**　同目录的 `page.yaml` 列出两个输出，`guides` 对应 SaaS，`guides-byoc` 对应 BYOC。再看最下面的加号，在 `toc/en/guides/get-started.yaml` 的 FAQs 下加这个 ID。三个文件一起开 PR。假如忘了最后这一行，`toc-validate` 会报孤页。就在这条 PR 补上，等正文检查和目录检查都通过再合并。

![两个手册的配置、访问路径和同一 PR 的目录变更](new-page.png)

## 1:45–2:20 · 只调整 Sidebar

**讲稿**　现在想把集群 FAQ 放到第一位。看加号和减号，只移动原条目，正文和输出路径都不动。跨组移动要再确认父级范围和通道。这里纯排序，检查摘要不应出现新增生产页。到 UAT 点一遍 SaaS 和 BYOC 的原链接，确认位置变了，地址还在。

![只调整 faq-cluster 的相对顺序](sidebar.png)

## 2:20–3:05 · 保护中文旧页，登记首译

**讲稿**　中文 Trie 索引没有写 `publish`，但历史上两个手册都有。改显示名时，只改中文目录这一行。补一个只有 SaaS 的配置，反而会丢掉 BYOC。新译页默认只继承英文 SaaS 路径。首次登记把 `page.yaml` 和 `status: hidden` 一起交，等工作日增量翻译的正文和基线都审完、合并后，再选通道。日文 Dispatcher 和 SDK Reference 各走自己的流程。

![中文目录标签变更与双端访问检查](chinese.png)

## 3:05–4:00 · NEXT 能搜到，是否已上线

**讲稿**　看 Google Antigravity Plugin。整页预览用 `channel: next`。在部署了该版本的 UAT 上，检查左侧目录和两个直链。生产环境没有这个目录项，直接访问独占的 NEXT 路径会返回 404。中文索引仍可能显示标题，所以搜得到不能证明已经发布。`hidden` 只占位，连 UAT 预览也没有。准备上线时，另开 PR 让有效通道回到 `current`，还要走发布审批。

![NEXT 的英文和中文目录示例、直链和搜索差异](next.png)

## 4:00–5:00 · Shared 更新后，什么才算验收

**讲稿**　最后看历史 PR #2192。上游版本从 `9db9964` 到 `d77d971`，只动了锁里的 `next`。整页仍然走默认通道。我们可以在本地检查两份上游文本，实际验收要看英文 UAT 部署的 SHA、镜像和页面，确认两个手册都正确。由有权限的维护者先预检 Promote，核对受认证的发布证据。锁由自动化维护，晋级 PR 仍需审核。今天只看这张图。

![ngram-index-type 的真实 lock.yaml 差异，current 保持原值](shared.png)

**收尾**　遇到红灯，先在 PR 的 **Checks → Details** 找首个错误。内容和目录在原 PR 修，合并后发现的问题另开修复 PR。同步或构建异常找文档工作流维护者，锁和覆盖规则找 Shared 维护者，UAT 证据缺失找发布负责人。带上页面 ID、站点、手册、PR、提交和运行链接。远端写入结果不明时停下核对，别重跑。

## 演示前核对

下面的记录用于备课，不计入五分钟。只有实际验收证据能改变讲稿中的状态。

| 核对项 | 12 月 18 日可确认的结果 | 切换前还需要 |
| --- | --- | --- |
| 目录与发布 | [zdoc master](https://github.com/zilliztech/zdoc/tree/361fafb1870c23326e998e7844e6419f3b046d1d) 使用 Git 目录。已查看[同步 PR 运行](https://github.com/zilliztech/zdoc/actions/runs/50220384826)和[双站 Guides Fetch](https://github.com/zilliztech/zdoc/actions/runs/50207781717)。 | [#2440](https://github.com/zilliztech/zdoc/pull/2440) 仍为草稿。确认合并、同步到 `dev`、实际模式、成功写入和对应 UAT。`shadow` 仍可同步，不能证明 Guides 已写入。 |
| Shared | [#2192](https://github.com/zilliztech/zdoc/pull/2192) 是历史 pin 更新示例。 | 核实 Git 发布回执和可信英文 UAT 能通过 [Shared 预检](https://github.com/zilliztech/zdoc/blob/master/runbook/shared-guides-generation.md#publish-english-uat-evidence)。证据不足时不晋级。 |
| Writer 操作 | 可展示本地手册和上面的离线截图。 | 核对团队 [Writer Skill](https://github.com/zilliztech/zdoc/blob/master/.agents/skills/zdoc-guides-writer/SKILL.md) 的同 PR、通道、中文兼容和故障提示。未验证的自动操作不现场演示。 |

如需现场切换页面，在 Toolkit 根目录提前执行 `pnpm build` 和 `pnpm preview`，打开输出地址下的 `/zilliz-writers-toolkit/`。搜索 `TOC_ORPHAN_PAGE`、`GUIDES_PUBLISH_MODE` 或 `pending-initial-translation`。若本地服务不可用，直接展示上述图片。
