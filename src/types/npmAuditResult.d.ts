// 漏洞严重程度枚举
export type VulnerabilitySeverity =
  | 'info'
  | 'low'
  | 'moderate'
  | 'high'
  | 'critical'

// 修复方案信息
export interface FixAvailable {
  name: string
  version: string
  isSemVerMajor: boolean
}

// 漏洞来源（可以是字符串或详细信息对象）
export interface AdvisoryInfo {
  source: number
  name: string
  dependency: string
  title: string
  url: string
  severity: VulnerabilitySeverity
  cwe: string[]
  cvss: {
    score: number
    vectorString: string | null
  }
  range: string
}

export type VulnerabilityVia = string | AdvisoryInfo

// 单个漏洞详情
export interface Vulnerability {
  name: string // 包名
  severity: VulnerabilitySeverity // 漏洞严重程度
  isDirect: boolean // 是否为直接依赖
  via: VulnerabilityVia[] // 漏洞来源
  effects: string[] // 受影响的依赖包列表
  range: string // 受影响的版本范围
  nodes: string[] // 在依赖树中的具体位置（在 node_modules 下的相对路径）
  fixAvailable: FixAvailable | boolean // 是否存在修复方案
}

// 元数据统计信息
export interface AuditMetadata {
  vulnerabilities: {
    info: number
    low: number
    moderate: number
    high: number
    critical: number
    total: number
  }
  dependencies: {
    prod: number
    dev: number
    optional: number
    peer: number
    peerOptional: number
    total: number
  }
}

// 完整的审计结果类型
export interface NpmAuditResult {
  auditReportVersion: 2
  vulnerabilities: {
    [packageName: string]: Vulnerability
  }
  metadata: AuditMetadata
}

// ============ 规范化后的漏洞结果类型 ============
// 规范化后的漏洞严重程度枚举
export type NormalizeVulnerabilitySeverity = Exclude<
  VulnerabilitySeverity,
  'info'
>

// 规范化后的包的漏洞信息
export type NormalizePackageInfo = Pick<Vulnerability, 'name' | 'nodes'> & {
  severity: NormalizeVulnerabilitySeverity
  problems: AdvisoryInfo[] | null // 包自身的漏洞信息
  depChains: string[][] // 依赖链
}

// 规范化后的漏洞结果，只看有风险的
export type NormalizeVulnerabilities = {
  [key in NormalizeVulnerabilitySeverity]: NormalizePackageInfo[]
}

export interface NormalizeAuditResult {
  vulnerabilities: NormalizeVulnerabilities
  summary: Omit<AuditMetadata['vulnerabilities'], 'info'>
}

// 规范化包信息的函数类型
export type NormalizePackageInfoFn = (
  packageInfo: Omit<Vulnerability, 'severity'> & {
    severity: NormalizeVulnerabilitySeverity
  },
  auditResult: NpmAuditResult
) => NormalizePackageInfo | null

// 获取依赖链的函数类型
export type GetDepChainFn = (
  node: Parameters<NormalizePackageInfoFn>[0],
  globalNodeMap: NpmAuditResult['vulnerabilities']
) => string[][]
