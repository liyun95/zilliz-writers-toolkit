# 周一 Writer 演示 · 从一条 FAQ 到 UAT

**2026 年 12 月 21 日，约 5 分钟。** 用 Markdown 预览打开本文件，依次展示七张本地截图。FAQ 用来演示怎样提交，SDK 导入页用来展示真实发布结果。全程无需联网或操作工作流。

## 0:00–0:45 · 合并后去哪里看

**讲稿**　合并一篇 FAQ 后，什么时候能看到？现在 Guides 的正文和侧栏都走 Git。合并到 `master` 后，系统会排队，校验并合并同步 PR，再构建和检查受影响的站点，再把成品写入 `dev`。不用去飞书，也不用等定时 Fetch。看图里的第四步，记下这次写入的提交号。第五步由发布负责人部署到 UAT，确认部署版本包含这次改动，再去点页面。生产发布另行审批。

**真实案例**　英文 SDK 导入说明合并后，我们在 UAT 的 SaaS 和 BYOC 页面都看到了新增的“默认保留 24 小时”。随后中文 PR 只更新了中文站的成品。看自己改的站点和版本，不能拿前一次 UAT 的结果验收后一次提交。

![从合并 PR 到自动写入 dev、UAT 验收和生产审批的六步流程](git-flow.png)

## 0:45–1:45 · 新增英文页要一起交什么

**讲稿**　拿已经存在的 `faq-get-started` 回放一次新增。看下面的截图，英文正文在 `cloud-docs/guides/pages/faq-get-started/source.md`。新页面请换成自己的 ID。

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

**讲稿**　看 #2192。锁里的 `next` 从 `9db9964` 更新到 `d77d971`，后来 #2465 才改了 `current`。整页通道没变。举个预检暂停的例子。用 Jenkins #222 比对 BM25，两个手册的内容都匹配，但英文 UAT 版本落后，预检停了。发布负责人要核对新版部署的提交、镜像和页面，再由维护者做正式预检。锁交给自动化，晋级 PR 仍需审核。

![ngram-index-type 的真实 lock.yaml 差异，current 保持原值](shared.png)

**收尾**　遇到红灯，先在 PR 的 **Checks → Details** 找首个错误。内容和目录在原 PR 修，合并后发现的问题另开修复 PR。同步或构建异常找文档工作流维护者，锁和覆盖规则找 Shared 维护者，UAT 证据缺失找发布负责人。带上页面 ID、站点、手册、PR、提交和运行链接。远端写入结果不明时停下核对，别重跑。

## 讲者备忘

以下记录用于答疑。演示时无需打开链接。

| 现场问题 | 可核对的证据 |
| --- | --- |
| 还需要启动 Fetch 吗？ | Guides 的 `GUIDES_TOC_SOURCE` 和 `GUIDES_PUBLISH_MODE` 均为 `git`。[发布工作流](https://github.com/zilliztech/zdoc/actions/workflows/sync-master-tooling-to-dev.yml) 在合并后自动运行。Reference 保留 Fetch。 |
| 如何确认正文已发布到 UAT？ | [英文 #2456](https://github.com/zilliztech/zdoc/pull/2456) 经 [#2457](https://github.com/zilliztech/zdoc/pull/2457) 同步，[首次自动发布](https://github.com/zilliztech/zdoc/actions/runs/50322601119) 写入双站。Jenkins #221 从 `dev` 的 `1e26cb542` 部署到双站 UAT，未部署生产。英文两个手册均实测了侧栏往返和 SDK 新文案。中文站核验了成品和部署状态，当时未能访问中文网页。 |
| 每次都会重发双站吗？ | [中文 #2447](https://github.com/zilliztech/zdoc/pull/2447) 触发的[增量发布](https://github.com/zilliztech/zdoc/actions/runs/50341684974) 只写入中文成品 `82851e8b7`。它晚于 #221。[提交历史](https://github.com/zilliztech/zdoc/compare/82851e8b7...bbb4ef32c)显示 #222 的双站 UAT 部署已包含它。中文页面仍待浏览器验收。 |
| 可以直接晋级 Shared 吗？ | [#2192](https://github.com/zilliztech/zdoc/pull/2192) 是历史示例。晋级前，维护者还要核验[可信英文 UAT 记录](https://github.com/zilliztech/zdoc/blob/master/runbook/shared-guides-generation.md#publish-english-uat-evidence)并完成 Promote 预检。本次演示不执行晋级。 |

## 12 月 20 日复核与周一补充

- **已启用**　Git 目录决定导航，Git Publisher 负责生成和写入。手动指定 `tooling_sha` 只做同步。英文 [#2465](https://github.com/zilliztech/zdoc/pull/2465) 和中文 [#2472](https://github.com/zilliztech/zdoc/pull/2472) 分别通过[英文单站写入](https://github.com/zilliztech/zdoc/actions/runs/50490184028)和[中文单站写入](https://github.com/zilliztech/zdoc/actions/runs/50501290093)调整了发布范围。两站的 Google Antigravity Plugin 仍为 NEXT。
- **待验收**　#222 的 UAT 部署版本 `bbb4ef32c` 早于英文写入 `955a1a0a6`。周一补查的[双站回执](https://github.com/zilliztech/zdoc/actions/runs/50702560887)又写入英文 `5c49f93a5` 和最终版本 `6cf13a7e1`。目前没有覆盖这次写入的英文 UAT 验收证据。演示用历史截图，不承诺现场站点已更新。
- **Shared 待联调**　[认证逻辑](https://github.com/zilliztech/zdoc/pull/2443)已合并。复核时未查到受信英文部署记录或成功的[正式预检](https://github.com/zilliztech/zdoc/actions/workflows/shared-docs-promote-guides.yml)。本地比对不能授权晋级。生产发布须另行审批。
- **Writer Skill**　[仓库版](https://github.com/zilliztech/zdoc/blob/master/.agents/skills/zdoc-guides-writer/SKILL.md)可辅助检查孤页、首译占位和历史双端路径。请显式要求检查同一 PR 的文件、父级通道和手册范围。合并后按第一张图核验回执和实际部署。

如需现场切换页面，在 Toolkit 根目录提前执行 `pnpm build` 和 `pnpm preview`，打开输出地址下的 `/zilliz-writers-toolkit/`。搜索 `TOC_ORPHAN_PAGE`、`Git Publisher` 或 `pending-initial-translation`。若本地服务不可用，直接展示上述图片。
