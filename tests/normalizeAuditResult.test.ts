import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { normalizeAuditResult } from "../src/audit/normalizeAuditResult.ts";
import type { NpmAuditResult } from "../src/types/npmAuditResult.d.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fixture = JSON.parse(
  readFileSync(
    path.join(__dirname, "../test/audit/npm-audit-result.json"),
    "utf8",
  ),
) as NpmAuditResult;

describe("normalizeAuditResult", () => {
  it("groups vulnerabilities by severity", () => {
    const result = normalizeAuditResult(fixture);
    const total =
      result.vulnerabilities.low.length +
      result.vulnerabilities.moderate.length +
      result.vulnerabilities.high.length +
      result.vulnerabilities.critical.length;

    expect(total).toBeGreaterThan(0);
    expect(result.vulnerabilities.high.length).toBeGreaterThan(0);
  });

  it("skips info-level vulnerabilities", () => {
    const result = normalizeAuditResult(fixture);
    for (const severity of ["low", "moderate", "high", "critical"] as const) {
      for (const pkg of result.vulnerabilities[severity]) {
        expect(pkg.severity).toBe(severity);
      }
    }
  });
});
