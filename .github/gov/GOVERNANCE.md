<!-- yantai:managed-file id="gov-guide" version="yantai-v1" checksum="0f0b9a287c76a0cf" DO NOT EDIT: 本文件由 YantaiApp/gov 自动同步覆盖，禁止直接修改。 -->
# 消费仓自包含治理指南（YantaiApp/yantai-acceptance）

本文件随受管基线同步到本仓，供开发者与 AI 在离线环境下完整掌握治理规则，无需跨仓查阅 `YantaiApp/gov`。

## Issue、里程碑与编号规范

- 本仓使用组织继承的五类原生 Issue Type：`Task`、`Bug`、`Feature`、`Design`、`Spike`（请勿在本仓创建 `.github/ISSUE_TEMPLATE/` 或 `.github/PULL_REQUEST_TEMPLATE.md` 覆盖继承）。
- Issue 状态流转为 `Backlog` -> `Todo` -> `In progress` -> `In review` -> `Done`（取消标 `Not planned`，重复标 `Duplicate`）。
- 派生子类型请在 `.github/gov-ext/issue-types.json` 中声明并指向上述五类原生类型之一，云端检查强制校验二者一致。
- 本仓仅有唯一治理主里程碑 `M0 Yantai治理能力建设`；后续治理同步使用点分补丁里程碑 `M0.1`、`M0.2`……并同步创建补丁 Issue，均须经人工确认后合入。
- 业务里程碑统一命名为 `M<正整数> <简洁中文交付目标>`。
- 派生标签请在 `.github/gov-ext/labels.json` 中按 `area:*` 或 `module:*` 声明，禁止与原生类型、状态或治理保留前缀冲突。
- **统一编号体系（严格不补 0）**：采用 `<PREFIX>-<N>`（单调递增、永久不复用，不与 `#<N>` 和 `M<N>` 重复），推荐 12 类前缀：需求与规格（`REQ`、`NFR`、`US`）、设计与探索（`ADR`、`POC`、`RFC`）、验证与风险（`AC` 为 Issue 内局部编号，跨单写 `#12/AC-1`；`TC`、`RT`、`RISK`）、演练与运维（`DRILL`、`INC`）。

## 目录骨架、分支与 Worktree 规范

- **`docs/` 推荐骨架（按需创建，不建空壳）**：顶层 `REQUIREMENTS.md`、`ARCHITECTURE.md`、`DECISIONS.md`、`TESTS.md` / `REVERSE-TESTS.md`、`OPERATIONS.md`；多篇子目录 `adr/ADR-<N>-<slug>.md`、`poc/POC-<N>-<slug>.md`、`rfc/RFC-<N>-<slug>.md`、`incidents/INC-<N>-<slug>.md`；参考文献目录 `docs/references/`（本地化外部参考输入，优先级低于本仓权威文档，默认不做 `docs/en/` 镜像，严禁存放明文凭据或超大二进制文件，建议注明来源与日期）；多语言镜像预留 `docs/en/`（根入口使用 `*.en.md`）。业务专题目录可自由扩展并在 `PROJECT.md` 登记。
- **仓外本地知识文件禁令与延伸文档冲突校验**：严禁引用仓库目录之外的本地知识/业务/源码/个人文件（仅豁免 `../.config/`［仅签名脚本按相对路径读取，AI 严禁读取或拷入；默认路径随 `#43` 迁移生效］、`../.worktrees/`、系统临时目录 `/tmp/` 或 `%TEMP%` 这 3 类基础设施路径及受控调用治理仓 `scripts/submit-review.ts`），确需参考须建议用户脱敏后拷入 `docs/references/`；编写或修订 `PROJECT.md`、`.github/gov-ext/`、`docs/` 等延伸文档前须核对与 `AGENTS.md` 的一致性，发现冲突先修正再写入，确需改 `AGENTS.md` 须回 `YantaiApp/gov` 建单修订并经 `M0.x` 补丁同步。
- **本地非入仓目录 `staging/`**：结构与清理要求见受管文件 `staging/README.md`（`staging/issue-<N>/{notes,review,evidence,tmp}` 与 `staging/scratch/`），严禁存放私钥或明文 Secret；使用 `staging/issue-<N>/notes/checkpoint.md` 绑定 Issue、角色、分支与授权范围滚动记录进度（仅实施 Sub-Agent 可续跑与更新；主会话仅调度汇报；独立只读审查 Worktree 严禁接续实施），关键节点与跨机切换前同步推送分支并在关联 Issue 留简短进展评论。
- **本地凭据目录**：工作区外层 `../.config/`（`review/verifier.pkcs8.pem` 等），不入任何 Git 仓库且排除云同步。
- **短期分支命名**：`<type>/<issue号>-<slug>`（`<issue号>` 不补 0，`<slug>` 为小写字母数字单连字符，如 `feat/12-add-parser`）；系统保留 `main`、`chore/gov-sync-m0*` 与 `dependabot/*`。
- **Git Worktree 命名**：严禁在仓内建 worktree，统一放 `../.worktrees/<repo短名>/<type>-<issue号>-<slug>`；独立只读审查使用 detached HEAD `../.worktrees/<repo短名>/review-pr-<pr号>`。

## PR 三阶段硬门禁

1. 前置审核与监听闭环：PR 推送后以 1–2 分钟作为首次等待窗口（非阻塞，超时可继续，迟到意见仍按当前完整 `headSha` 核对）等待远端辅助审查（ChatGPT Bot 仅作非阻塞辅助参考）出结果；`yantai/governance` 完成前置规则检查（未提交审查前停留在 `awaiting-auto-review` 阶段）；仓库自有 CI（若有）须通过；`yantai/auto-review` 由本地独立只读审查通过 Ed25519 签名提交明确二值结论（`通过` / `不通过`）。若远端辅助审查发现有效实质问题或本地审查判定 `不通过`，无需等待人工，直接自主评估修正并重审（两轮不收敛止损）；仅 `通过` 放行至人工确认。
2. 前置审核完成后自动打标 `awaiting-approval`，`yantai/governance` 检查页会提供原生操作按钮（`批准并合并` 或 `批准暂不关单`），网页端直接点击即可；命令行或手机端也支持在 PR 评论中填写中文审批意见并在末行附带 12 位短摘要备用指令（兼容完整 64 位）：
   - 中间 PR（`Refs #N`）：`/yantai approve <12位短摘要>`
   - 最终交付 PR（`Closes #N`）：`/yantai approve-close <12位短摘要>`
   - 撤销授权：`/yantai revoke`（写入永久账本，删除评论无法恢复旧授权）
3. 活跃组织管理员确认且通过二次回读校验后，由 `yantai-merger` 受控自动执行 Squash 合并并删除源分支，再由 `yantai-admin` 显式关闭本仓 `Closes #N` 关联单与开放的 `M0.x` 补丁里程碑。
- 活跃组织管理员在本仓任意开放的普通 Issue 评论 `/yantai sync`，可幂等核验并恢复仓库设置、标签与治理 Rulesets，并在受管基线更新时生成 `M0.x` 补丁 PR（同样须经人工确认后合入）。
