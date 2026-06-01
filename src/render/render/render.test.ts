import { render } from "../../src/render/index.ts";
import fs from "node:fs";
import path from "node:path";

async function run() {
  const auditResult = await fs.promises.readFile(
    path.join(
      process.cwd(),
      "./src/audit/test/npm-audit-normalized-result.json",
    ),
    "utf-8",
  );
  const packageJson = await fs.promises.readFile(
    path.join(process.cwd(), "./src/audit/test/data/package.json"),
    "utf-8",
  );
  const renderedResult = await render(
    JSON.parse(auditResult),
    JSON.parse(packageJson),
  );

  await fs.promises.writeFile(
    path.join(process.cwd(), "./src/render/test/test.md"),
    renderedResult,
  );
}

run();
