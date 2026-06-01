import path from "node:path";
import { getDirName } from "../../src/helpers/index.ts";
import { auditPackage } from "../../src/entry/index.ts";

/**
 * 手工集成测试脚本（非 vitest 用例）。
 * 环境变量：
 *   AISA_PROJECT_ROOT - 本地路径或远程仓库 URL
 *   AISA_SAVE_PATH    - 输出 Markdown 路径
 */
const projectRoot =
  process.env.AISA_PROJECT_ROOT ??
  "https://github.com/webpack/webpack-dev-server/tree/v3.7.0";
const savePath =
  process.env.AISA_SAVE_PATH ??
  path.join(getDirName(import.meta.url), "webpack-dev-server-audit-chain.md");

auditPackage(projectRoot, savePath, {
  logger: (msg) => console.error(msg),
}).then(() => {
  console.error("done");
});
