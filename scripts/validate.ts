import fs from "node:fs/promises";

function invalid(msg: string): false {
  console.error(`INVALID: ${msg}`);
  return false;
}

/**
 * 校验报告的最小结构（与 Skill 中 validate-report.mjs 保持一致）
 */
export async function validateReportFile(file: string): Promise<boolean> {
  const text = await fs.readFile(file, "utf8");

  // 无漏洞的特殊输出允许
  if (text.includes("没有发现任何风险漏洞")) return true;

  if (!text.includes("您所审计的工程总共有")) {
    return invalid("缺少汇总句：您所审计的工程总共有 ... 个风险漏洞。");
  }
  if (!text.includes("其中：")) return invalid("缺少汇总段：其中：");
  if (!text.includes("下面是漏洞的详细信息")) {
    return invalid("缺少引导句：下面是漏洞的详细信息");
  }

  const hasAnySection =
    text.includes("## 严重漏洞") ||
    text.includes("## 高危漏洞") ||
    text.includes("## 中危漏洞") ||
    text.includes("## 低危漏洞");
  if (!hasAnySection)
    return invalid("缺少分组段落：## 严重/高危/中危/低危漏洞 ...");

  const hasItem = text.includes("### `");
  if (hasItem) {
    if (!text.includes("**漏洞描述**："))
      return invalid("存在漏洞条目但缺少字段：**漏洞描述**：");
    if (!text.includes("npm漏洞编号：`"))
      return invalid("存在漏洞条目但缺少字段：npm漏洞编号：`...`");
    if (!text.includes("漏洞详细说明："))
      return invalid("存在漏洞条目但缺少字段：漏洞详细说明：");
    if (!text.includes("受影响的版本：`"))
      return invalid("存在漏洞条目但缺少字段：受影响的版本：`...`");
    if (!text.includes("**依赖关系**："))
      return invalid("存在漏洞条目但缺少字段：**依赖关系**：");
    if (!text.includes("**漏洞包所在目录**："))
      return invalid("存在漏洞条目但缺少字段：**漏洞包所在目录**：");
  }

  return true;
}
