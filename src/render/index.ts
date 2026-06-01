import type { Render, AuditDesc } from "../types/render.d.ts";
import { renderMarkdown } from "./renderMarkdown.ts";

const severityLevels: AuditDesc["severityLevels"] = {
  low: "低危",
  moderate: "中危",
  high: "高危",
  critical: "严重",
};

/**
 * 渲染审计报告
 * @param auditResult 规范化后的审计结果
 * @param packageJson 项目的 package.json 文件
 * @returns markdown 格式的审计报告
 */
export const render: Render = async (auditResult, packageJson) => {
  const data: AuditDesc = {
    severityLevels,
    audit: auditResult,
    packageJson,
  };

  return await renderMarkdown(data);
};
