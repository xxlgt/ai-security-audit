import { auditDesignatedPackage } from "../helpers/auditDesignatedPackage.ts";
import type {
  NormalizePackageInfo,
  VulnerabilitySeverity,
} from "../types/npmAuditResult.d.ts";

const severityLevelsMap = {
  info: 0,
  low: 1,
  moderate: 2,
  high: 3,
  critical: 4,
};

/**
 * 当前工程审计
 * @param packageName 包名
 * @param packageVersion 包版本
 * @returns 规范化后的审计结构
 * @description
 * 应该是只针对发布到 npm 的包进行审计；
 * 如果是公司有私有包，最好维护一份私有漏洞数据库（advisory DB），定期同步公开漏洞信息，同时收录内部报告；
 * npm audit 依赖 npm 官方的安全数据库，而这个数据库只包含发布到 npm registry 的包 的漏洞信息。
 * 所以，对于本地的包，npm audit 审计结果肯定不存在。
 */
export const currentProjectAudit = async (
  packageName: string,
  packageVersion: string
) => {
  // 准备工作：检查当前包是否发布到 npm 官方上
  const isExit = await checkPackageInNpmRegistry(packageName);
  if (!isExit) return null;

  //  1. 获取当前工程的审计结果，一般只针对于发布到 npm 的包进行审计
  const auditResult = await auditDesignatedPackage(packageName, packageVersion);

  // 2. 规范化审计结果
  if (
    !auditResult.advisories ||
    Object.keys(auditResult.advisories).length === 0
  ) {
    return null; // 没有漏洞或者该包就没有发布到 npm 上
  }

  let maxSeverity = "info" as VulnerabilitySeverity;
  const problems = Object.values(auditResult.advisories).map(
    (advisory: any) => {
      const problem = {
        source: advisory.id,
        name: packageName,
        dependency: packageName,
        title: advisory.title,
        url: advisory.url,
        severity: advisory.severity,
        cwe: advisory.cwe,
        cvss: advisory.cvss,
        range: advisory.vulnerable_versions,
      };

      // 更新最大严重性
      if (
        severityLevelsMap[advisory.severity as VulnerabilitySeverity] >
        severityLevelsMap[maxSeverity]
      ) {
        maxSeverity = advisory.severity;
      }

      return problem;
    }
  );

  const result = {
    name: packageName,
    range: packageVersion,
    nodes: ["."],
    depChains: [],
    severity: maxSeverity,
    problems,
  };

  return result as NormalizePackageInfo;
};

/**
 * 检查包是否存在于 npm registry
 * @param packageName 包名
 * @returns 包的相关信息
 * @example
 * success:
 *
 * fail: 404
 * {
 *   "error": "Not found"
 * }
 */
const checkPackageInNpmRegistry = async (packageName: string) => {
  try {
    // 获取包信息
    const packageInfo = await fetch(
      `https://registry.npmjs.org/${packageName}`
    ).then((res) => res.json());

    // 检查包是否存在
    if (!packageInfo || !packageInfo.versions) {
      return false;
    }

    return packageInfo;
  } catch (error) {
    return false;
  }
};
