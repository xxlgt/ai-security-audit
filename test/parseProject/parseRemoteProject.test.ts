import path from "node:path";
import fs from "node:fs";
import { parseRemoteProject } from "../parseRemoteProject.ts";
import { getDirName } from "../../helpers/index.ts";

// 测试
(async () => {
  const pkg = await parseRemoteProject(
    "https://github.com/webpack/webpack-dev-server"
  ); // github

  fs.writeFileSync(
    path.join(getDirName(import.meta.url), "./package.json"),
    JSON.stringify(pkg, null, 2)
  );
  console.log("解析完成");
})();

// (async () => {
//   const giteePkg = await parseRemoteProject(
//     "https://gitee.com/thinkgem/jeesite-vue"
//   ); // gitee
//   console.log("gitee 版本:", giteePkg.version);
// })();
