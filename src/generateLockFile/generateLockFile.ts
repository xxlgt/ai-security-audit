import path from "node:path";
import { runCommand } from "../helpers/index.ts";
import fs from "node:fs";

const writePackageJsonFile = async (
  workDir: string,
  packageJson: Record<string, any>
) => {
  const packageJsonPath = path.join(workDir, "package.json");
  // 检查文件目录
  fs.mkdirSync(path.dirname(packageJsonPath), { recursive: true });
  // 写入 package.json 文件
  await fs.promises.writeFile(
    packageJsonPath,
    JSON.stringify(packageJson, null, 2)
  );
};

// --ignore-scripts 表示忽略脚本
const createLockFile = async (workDir: string) => {
  const command = "npm install --package-lock-only --force --ignore-scripts";
  const lockFile = await runCommand(command, workDir);
  return lockFile;
};

export const generateLockFile = async (
  workDir: string,
  packageJson: Record<string, any>
) => {
  // 1. 将 package.json 写入到工作目录中
  await writePackageJsonFile(workDir, packageJson);
  // 2. 生成 lock 文件，并保存到工作目录中
  await createLockFile(workDir);
};
