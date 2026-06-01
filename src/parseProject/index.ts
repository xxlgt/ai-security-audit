import { GetLocalPackageJsonFn } from "../types/parseProject.js";
import { parseLocalProject } from "./parseLocalProject.ts";
import { parseRemoteProject } from "./parseRemoteProject.ts";

/**
 * 解析工程目录下的 package.json 文件，并将其复制到工作目录中
 * @param projectPath 项目路径，可以是本地目录的绝对路径，也可以是远程仓库的地址
 * @returns 解析后的 package.json 文件
 * @throws 如果项目路径无效或无法访问，则抛出错误
 * @example
 * parseProject("/path/to/your-project")
 */
export const parseProject: GetLocalPackageJsonFn = async (
  projectPath: string
) => {
  if (!projectPath) {
    throw new Error("Invalid project path");
  }

  if (projectPath.startsWith("http") || projectPath.startsWith("https")) {
    return await parseRemoteProject(projectPath);
  }

  // 目前仅支持本地路径
  return parseLocalProject(projectPath);
};
