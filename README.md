# yantai-acceptance

本仓库用于验证 Yantai 治理流程在真实消费仓中的行为。

## 运行测试

使用 Node.js 24，执行以下命令运行内置测试：

```sh
node --test
```

## 持续集成

GitHub Actions 的 Business CI 会在 Pull Request 和推送到 `main` 时运行 `node --test`。启用 `Yantai repository required checks` 后，治理门禁要求当前提交的 `test` 检查由 GitHub Actions 完成且结论为 `success`。

治理门禁的真实 PR 验收记录保存在对应 Issue 中。
