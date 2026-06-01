import { audit } from "../audit/index.ts";
import { generateLockFile } from "../generateLockFile/index.ts";
import { parseProject } from "../parseProject/index.ts";
import { render } from "../render/index.ts";
import type {
  AuditLogger,
  AuditPackageFunction,
  AuditPackageOptions,
} from "../types/auditPackage.ts";
import { createWorkDir, deleteWorkDir } from "../workDir/index.ts";
import fs from "node:fs";

const noop: AuditLogger = () => {};

/**
 * 基于项目根目录，审计项目中的所有包
 * @param projectPath 工程路径，可以是本地目录的绝对路径，也可以是远程仓库的地址
 * @param fileSavePath 保存审计结果的路径，审计结果是一个标准格式的 Markdown 文件
 * @param options 可选配置，如 verbose 日志（CLI 使用；MCP 应保持静默）
 */
export const auditPackage: AuditPackageFunction = async (
  projectPath,
  fileSavePath,
  options?: AuditPackageOptions,
) => {
  const log = options?.logger ?? noop;

  log("创建工作目录");
  const workDir = await createWorkDir();

  try {
    log("解析项目的 package.json 文件");
    const packageJson = await parseProject(projectPath);
    log("package.json 文件解析完成");

    log("准备项目的 lock 文件");
    await generateLockFile(workDir, packageJson);
    log("lock 文件已生成");

    log("执行安全审计中");
    const auditResult = await audit(workDir, packageJson);
    log(`安全审计完成,漏洞总数量为 ${auditResult.summary.total}`);

    const renderedResult = await render(auditResult, packageJson);
    await fs.promises.writeFile(fileSavePath, renderedResult);
  } finally {
    await deleteWorkDir(workDir);
  }
};
