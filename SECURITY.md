# Security Policy

## 报告漏洞

如果你发现 **AISA 工具本身** 的安全问题（而非被审计第三方依赖的漏洞），请通过以下方式私下报告：

- 在 GitHub 仓库提交 **Private Security Advisory**（推荐）
- 或发送邮件至维护者（见 [package.json](package.json) 中的 author 字段）

请在报告中包含：

- 问题描述与影响范围
- 复现步骤
- 受影响版本
- 可能的修复建议（如有）

## 响应时间

维护者会在 **7 个工作日内** 确认收到报告，并尽快评估与修复。

## 关于依赖审计结果

本工具生成的 Markdown 报告反映的是 **被审计项目** 的 npm 依赖漏洞，不代表 AISA 自身的安全问题。此类问题请在被审计项目的 Issue 或 npm advisory 渠道跟进。
