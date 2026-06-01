import { isObject } from "../helpers/index.ts";
import type {
  AdvisoryInfo,
  NormalizeAuditResult,
  NormalizePackageInfo,
  NormalizePackageInfoFn,
  NormalizeVulnerabilities,
  NpmAuditResult,
  Vulnerability,
  VulnerabilitySeverity,
} from "../types/npmAuditResult.d.ts";
import { getDepChains } from "./getDepChains.ts";

/**
 * 规范化包信息
 * @param packageInfo 单个包的漏洞信息
 * @returns 规范化之后的包信息
 */
export const _normalizePackageInfo: NormalizePackageInfoFn = (
  packageInfo,
  auditResult
) => {
  const { name, severity, nodes = [], via = [] } = packageInfo;

  // 只提取包的自身漏洞信息
  const problems = via.filter((item) => isObject(item)) as AdvisoryInfo[];

  // 如果包自身没有漏洞信息，则返回 null
  if (problems.length === 0) return null;

  const info: NormalizePackageInfo = {
    name,
    severity,
    problems,
    nodes,
    depChains: getDepChains(packageInfo, auditResult.vulnerabilities),
  };

  return info;
};

/**
 * 规范化 vulnerabilities 的结果
 * @param auditResult npm audit 的结果
 * @returns 规范化 vulnerabilities 之后的结果
 */
export const _normalizeVulnerabilities = (auditResult: NpmAuditResult) => {
  const vulnerabilities: NormalizeVulnerabilities = {
    low: [],
    moderate: [],
    high: [],
    critical: [],
  };

  for (const packageName in auditResult.vulnerabilities) {
    const packageInfo = auditResult.vulnerabilities[packageName];

    if (packageInfo.severity === "info") continue; // 跳过 info 级别的漏洞

    const normalizePackage = _normalizePackageInfo(
      packageInfo as Parameters<NormalizePackageInfoFn>[0],
      auditResult
    );
    if (normalizePackage) {
      vulnerabilities[normalizePackage.severity].push(normalizePackage);
    }
  }

  return vulnerabilities;
};

/**
 * 规范化审计结果
 * @param auditResult npm audit 的结果
 * @returns 规范化之后的结果
 */
export const normalizeAuditResult = (auditResult: NpmAuditResult) => {
  return {
    vulnerabilities: _normalizeVulnerabilities(auditResult),
  } as NormalizeAuditResult;
};
