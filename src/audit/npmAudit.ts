import { runCommand } from "../helpers/index.ts";
import type { NpmAuditResult } from "../types/npmAuditResult.d.ts";

export const npmAudit = async (workDir: string) => {
  const command = "npm audit --json";
  const resultStr = await runCommand(command, workDir); // 在工作目录中执行命令
  const result = JSON.parse(resultStr) as NpmAuditResult;
  return result;
};
