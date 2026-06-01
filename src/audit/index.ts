import { currentProjectAudit } from "./currentProjectAudit.ts";
import { normalizeAuditResult } from "./normalizeAuditResult.ts";
import { npmAudit } from "./npmAudit.ts";

export const audit = async (
  workDir: string,
  packageJson: Record<string, any>
) => {
  try {
    // 1. 在工作目录中执行安全审计
    const auditResult = await npmAudit(workDir);

    // 2. 规范化审计结果
    const normalizedResult = normalizeAuditResult(auditResult);

    // 3. 添加当前工程的审计结果
    const current = await currentProjectAudit(
      packageJson.name,
      packageJson.version
    );
    if (current) {
      normalizedResult.vulnerabilities[current.severity].unshift(current);
    }

    // 4. 返回最终的审计汇总结果
    normalizedResult.summary = {
      total: Object.values(normalizedResult.vulnerabilities).reduce(
        (acc, cur) => acc + cur.length,
        0
      ),
      low: normalizedResult.vulnerabilities.low.length,
      moderate: normalizedResult.vulnerabilities.moderate.length,
      high: normalizedResult.vulnerabilities.high.length,
      critical: normalizedResult.vulnerabilities.critical.length,
    };

    return normalizedResult;
  } catch (error) {
    throw Error(`Failed to normalize audit result: \\n ${error}`);
  }
};
