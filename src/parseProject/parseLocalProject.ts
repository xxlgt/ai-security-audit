import fs from "node:fs";
import path from "node:path";
import type { GetLocalPackageJsonFn } from "../types/parseProject.js";

export const parseLocalProject: GetLocalPackageJsonFn = async (
  projectPath: string
) => {
  try {
    const packageJsonPath = path.join(projectPath, "package.json");
    const packageJson = await fs.promises.readFile(packageJsonPath, "utf-8");
    return JSON.parse(packageJson);
  } catch (error) {
    throw new Error(`Failed to parse local project: ${error}`);
  }
};
