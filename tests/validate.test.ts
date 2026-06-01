import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it } from "vitest";
import { validateReportFile } from "../scripts/validate.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fixturePath = path.join(__dirname, "../test/entry/audit.md");

describe("validateReportFile", () => {
  it("accepts a valid audit report fixture", async () => {
    expect(await validateReportFile(fixturePath)).toBe(true);
  });

  it("accepts reports with no vulnerabilities", async () => {
    const file = path.join(os.tmpdir(), `aisa-validate-${Date.now()}.md`);
    await fs.writeFile(file, "没有发现任何风险漏洞", "utf8");
    expect(await validateReportFile(file)).toBe(true);
    await fs.unlink(file);
  });

  it("rejects reports missing required sections", async () => {
    const file = path.join(os.tmpdir(), `aisa-validate-${Date.now()}.md`);
    await fs.writeFile(file, "# invalid report", "utf8");
    expect(await validateReportFile(file)).toBe(false);
    await fs.unlink(file);
  });
});
