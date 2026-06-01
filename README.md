# AISA - AI Security Audit

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D18-green.svg)](.node-version)
[![CI](https://github.com/xxl/ai-security-audit/actions/workflows/ci.yml/badge.svg)](https://github.com/xxl/ai-security-audit/actions/workflows/ci.yml)

基于 [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) 的前端通用安全依赖审计工具，解决 `npm audit` 在报告可读性、依赖链展示等方面的核心痛点。

## 特性

- 支持**本地工程**与**远程仓库**（GitHub / Gitee / GitLab / 阿里云 Codeup）审计
- 输出标准化 **Markdown** 报告，含 CVSS、CWE、npm 漏洞编号
- 依赖关系支持 **Mermaid 图**与链式路径文本
- 提供 **CLI**（`audit` / `validate`）与 **MCP Server**（`auditPackage`）双入口

## 环境要求

- Node.js >= 18（推荐见 [`.node-version`](.node-version)）
- [pnpm](https://pnpm.io/)（项目包管理器）
- 已安装 [npm CLI](https://docs.npmjs.com/cli)（审计依赖 `npm audit`）

## 安装与构建

```bash
git clone https://github.com/xxl/ai-security-audit.git
cd ai-security-audit
pnpm install
pnpm run build
```

## CLI 使用

查看帮助：

```bash
node ./dist/aisa-audit.mjs --help
```

生成审计报告：

```bash
node ./dist/aisa-audit.mjs audit \
  --projectRoot "/path/to/project" \
  --savePath "./audit.md"
```

远程仓库示例：

```bash
node ./dist/aisa-audit.mjs audit \
  --projectRoot "https://github.com/webpack/webpack-dev-server/tree/v3.7.0" \
  --savePath "./audit.md"
```

校验报告结构：

```bash
node ./dist/aisa-audit.mjs validate --file "./audit.md"
```

## MCP Server 配置

MCP Server 工具名：`auditPackage`。开发态通过 ts-node 启动，**审计过程不向 stdout 输出日志**，避免污染 stdio 协议通道。

### Cursor / VS Code

在 MCP 配置文件中添加（`cwd` 必须使用**绝对路径**）：

```json
{
  "mcpServers": {
    "aisa-audit": {
      "command": "node",
      "args": ["--loader", "ts-node/esm", "./src/mcpServer.ts"],
      "cwd": "/absolute/path/to/ai-security-audit"
    }
  }
}
```

也可先进入项目目录后运行：

```bash
pnpm run start
```

## 审计流程

```mermaid
flowchart TD
  A[创建工作目录] --> B[解析 package.json]
  B --> C[生成 lock 文件]
  C --> D[执行 npm audit]
  D --> E[规范化结果]
  E --> F[渲染 Markdown]
  F --> G[保存报告]
  G --> H[清理工作目录]
```

## 输出说明

- 审计结果为标准化 Markdown 文件
- 依赖关系支持 Mermaid 图 / 链式路径文本
- `npm audit` 需要在 npm 官方 registry 上执行（本仓库通过 [`.npmrc`](.npmrc) 固定）

### 漏洞依赖关系示例

```mermaid
graph TD
  node_jest["jest"] --> node_jest_config["jest-config"]
  node_jest_config["jest-config"] --> node_jsdom["jsdom"]
  node_jsdom["jsdom"] --> node_request["request"]
  node_request["request"] --> node_form_data["form-data (vulnerable)"]
```

## 限制说明

- 依赖本机已安装的 npm CLI
- 审计期间会临时切换项目级 registry 为官方源，结束后恢复
- 远程仓库解析依赖各平台公开 API，可能受速率限制
- MCP 模式需 clone 源码并安装依赖，不支持独立二进制分发

## 开发

```bash
pnpm install
pnpm run build
pnpm test
pnpm run validate
```

详见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 参考

- [在 VS Code 中使用 MCP 服务器](https://code.visualstudio.com/docs/copilot/customization/mcp-servers)
- [Model Context Protocol](https://github.com/modelcontextprotocol)
- [MCP 官方文档](https://modelcontextprotocol.io/docs/getting-started/intro)

## License

[MIT](LICENSE)
