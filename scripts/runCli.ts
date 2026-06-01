import { auditPackage } from "../src/entry/index.js";
import { validateReportFile } from "./validate.js";

type ParsedArgs = Record<string, string | boolean>;

function parseArgs(argv: string[]): { cmd: string | null; args: ParsedArgs } {
  const [cmd, ...rest] = argv;
  if (!cmd || cmd.startsWith("-")) return { cmd: null, args: parseFlags(argv) };
  return { cmd, args: parseFlags(rest) };
}

function parseFlags(argv: string[]): ParsedArgs {
  const out: ParsedArgs = {};
  for (let i = 0; i < argv.length; i++) {
    const v = argv[i]!;
    if (!v.startsWith("--")) continue;
    const key = v.slice(2);
    const next = argv[i + 1];
    if (!next || next.startsWith("--")) {
      out[key] = true;
    } else {
      out[key] = next;
      i++;
    }
  }
  return out;
}

function printHelp(): void {
  // 保持最小但明确：公开 CLI 的稳定接口
  console.log(
    [
      "aisa-audit",
      "",
      "用法：",
      "  aisa-audit audit --projectRoot <path-or-url> --savePath <output-md>",
      "  aisa-audit validate --file <output-md>",
      "",
      "命令：",
      "  audit      生成 AISA 标准化审计报告（Markdown）",
      "  validate   校验报告是否满足基本结构要求",
      "",
      "参数：",
      "  --projectRoot   本地工程根路径（绝对路径）或远程仓库 URL",
      "  --savePath      输出 Markdown 文件路径",
      "  --file          需要校验的 Markdown 文件路径",
      "",
      "示例：",
      '  aisa-audit audit --projectRoot "https://github.com/webpack/webpack-dev-server/tree/v3.7.0" --savePath "./audit.md"',
      '  aisa-audit validate --file "./audit.md"',
    ].join("\n"),
  );
}

export async function runCli(argv: string[]): Promise<void> {
  if (argv.includes("--help") || argv.includes("-h")) {
    printHelp();
    process.exitCode = 0;
    return;
  }

  const { cmd, args } = parseArgs(argv);

  if (!cmd) {
    printHelp();
    process.exitCode = 2;
    return;
  }

  if (cmd === "audit") {
    const projectRoot = args.projectRoot;
    const savePath = args.savePath;
    if (typeof projectRoot !== "string" || typeof savePath !== "string") {
      console.error("参数错误：audit 需要 --projectRoot 与 --savePath");
      process.exitCode = 2;
      return;
    }

    await auditPackage(projectRoot, savePath, {
      logger: (msg) => console.error(msg),
    });
    return;
  }

  if (cmd === "validate") {
    const file = args.file;
    if (typeof file !== "string") {
      console.error("参数错误：validate 需要 --file");
      process.exitCode = 2;
      return;
    }

    const ok = await validateReportFile(file);
    if (ok) {
      console.log("OK");
      process.exitCode = 0;
    } else {
      process.exitCode = 1;
    }
    return;
  }

  console.error(`未知命令：${cmd}`);
  printHelp();
  process.exitCode = 2;
}
