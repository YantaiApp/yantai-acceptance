# 项目指南（YantaiApp/yantai-acceptance）

本仓是 Yantai 治理流程的隔离验收消费仓，用于核验治理基线、Issue 规划、业务 CI 与 PR 门禁。它不承载正式业务项目。

组织级治理基线与启动自检见 [AGENTS.md](AGENTS.md)。

## 项目结构与测试

仓库使用无外部依赖的 JavaScript 和 Node.js 内置测试运行器。验收进度摘要实现位于 `src/acceptance-progress.mjs`，对应测试位于 `test/acceptance-progress.test.mjs`。

在仓库根目录使用 Node.js 24 运行全部测试：

```sh
node --test
```

## 持续集成

`.github/workflows/ci.yml` 中的 Business CI 会在 Pull Request 和推送到 `main` 时运行 `node --test`。`Yantai repository required checks` 规则集要求 PR 当前提交的 `test` 检查由 GitHub Actions App 15368 运行并以 `success` 完成。
