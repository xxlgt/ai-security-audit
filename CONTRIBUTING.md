# Contributing

感谢你对 AISA（AI Security Audit）的关注！

## 开发环境

1. Node.js >= 18，pnpm >= 10
2. 克隆仓库并安装依赖：

```bash
pnpm install
pnpm run build
```

## 常用命令

| 命令 | 说明 |
|------|------|
| `pnpm run build` | Rollup 打包 CLI |
| `pnpm test` | 运行 vitest 单元测试 |
| `pnpm run validate` | 校验 fixture 报告结构 |
| `pnpm run start` | 开发态启动 MCP Server |
| `pnpm run clean` | 清理 `dist/` |

## 测试约定

- **单元测试**放在 [`tests/`](../tests/)，使用 vitest，CI 会自动运行
- **手工调试脚本**位于 [`test/`](../test/) 目录（如 `test/entry/auditPackage.test.ts`），需手动执行，不纳入 CI

手工集成测试可通过环境变量指定输入：

```bash
AISA_PROJECT_ROOT="/path/to/project" \
AISA_SAVE_PATH="./output.md" \
node --loader ts-node/esm test/entry/auditPackage.test.ts
```

## 提交规范

- 保持 PR 聚焦，一次 PR 解决一个问题
- 确保 `pnpm test` 与 `pnpm run build` 通过
- 如有行为变更，请同步更新 README

## 报告安全问题

请勿在公开 Issue 中披露安全漏洞，详见 [SECURITY.md](SECURITY.md)。
