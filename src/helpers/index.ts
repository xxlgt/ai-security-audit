import { exec, ProcessEnvOptions } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const execAsync = promisify(exec); // 将 exec 函数转换为返回 Promise 的函数

/**
 * 创建一个唯一字符串
 * 可以借助 uuid 或者 随机字符串 + 时间戳的方式来生成
 */
export const uniqueId = (): string =>
  Math.random().toString(36).substring(2, 15) + Date.now().toString(36);

export const getFileName = (importMetaUrl: string): string =>
  fileURLToPath(importMetaUrl);
export const getDirName = (importMetaUrl: string): string =>
  path.dirname(getFileName(importMetaUrl));

/**
 * 运行终端命令
 * @param command 终端命令
 * @param cwd 执行命令时的“当前路径” 默认值是 process.cwd()
 * @returns 命令执行结果
 * @description
 * await runCommand(`npm config get registry`, "/path/to/project");
 * 等价于
 * cd /path/to/project && npm config get registry
 */
export const runCommand = async (
  command: string,
  cwd?: ProcessEnvOptions["cwd"]
): Promise<string> => {
  try {
    const stdout = await execAsync(command, {
      cwd,
      encoding: "utf-8",
    });

    // 返回输出的结果
    return stdout.stdout.toString();
  } catch (error: any) {
    // 如果是 npm audit 命令且有 stdout 输出，说明是发现了漏洞而不是执行失败
    if (error.cmd?.includes("npm audit") && error.stdout) {
      return error.stdout.toString();
    }

    throw error;
  }
};

export const isObject = (value: unknown) =>
  typeof value === "object" && value !== null && !Array.isArray(value);
