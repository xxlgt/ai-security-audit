import type { NormalizeAuditResult } from './npmAuditResult.d.ts'

// 定义渲染函数类型
export type Render = (
  auditResult: NormalizeAuditResult,
  packageJson: Record<string, any>
) => Promise<string>

// 定义描述信息接口
export interface AuditDesc {
  severityLevels: {
    low: string
    moderate: string
    high: string
    critical: string
  }
  audit: NormalizeAuditResult
  packageJson: Record<string, any>
}
