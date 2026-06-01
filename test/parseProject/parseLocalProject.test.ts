import path from "node:path";
import fs from "node:fs";
import { parseLocalProject } from "../../src/parseProject/parseLocalProject.ts";
import { getDirName } from "../../src/helpers/index.ts";

/**
 * 手工测试脚本：解析本地项目的 package.json。
 * 环境变量 AISA_PROJECT_ROOT 指定项目根目录，默认为当前仓库根目录。
 */
const localPath = process.env.AISA_PROJECT_ROOT ?? process.cwd();

parseLocalProject(localPath).then((data) => {
  fs.writeFileSync(
    path.join(getDirName(import.meta.url), "./data/package.json"),
    JSON.stringify(data, null, 2),
  );
  console.error("解析完成");
});
