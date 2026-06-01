import fs from "node:fs";
import path from "node:path";
import { getDirName, uniqueId } from "../helpers/index.js";

const __dirname = getDirName(import.meta.url);
const basePath = path.join(__dirname, "../..");
const workBasePath = path.join(basePath, "work");

// 确保工作目录存在
fs.mkdirSync(workBasePath, { recursive: true });

/**
 * 创建一个工作目录
 * @returns 工作目录路径
 */
export const createWorkDir = async (): Promise<string> => {
  // 创建一个临时目录作为工作目录，这个临时的工作目录路径需要是唯一的
  const workDir = path.join(workBasePath, uniqueId());
  await fs.promises.mkdir(workDir, { recursive: true }); // 创建工作目录
  // 返回工作目录的路径
  return workDir;
};

/**
 * 删除当前工作目录及其目录下的所有文件
 * @param workDir 工作目录路径
 */
export const deleteWorkDir = async (workDir: string): Promise<void> => {
  // 删除工作目录及其内容
  await fs.promises.rm(workDir, { recursive: true, force: true });
};
