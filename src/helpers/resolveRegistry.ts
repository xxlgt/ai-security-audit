import { runCommand } from "./index.ts";

// npm 官方镜像
const NpmOfficialRegistry = "https://registry.npmjs.org";

/* 
    TODO: 获取用户当前 registry
    npm config set registry ... 默认是写入 用户级别 配置 (--location=user)
    而 npm config get registry 默认读取 项目 + 用户 + 全局 配置，优先级是：项目 .npmrc > 用户 .npmrc > 全局 .npmrc > 默认值
    如果项目目录下有 .npmrc 写了 registry，那就算你改了用户级别，get 还是显示项目级别的。

    用 --location=project 或 --location=user 强制指定作用域，保证 get/set 一致

    自从 npm 7 开始，npm config 引入了 --location 概念，默认可能是 global 而不是 user。
        也就是说：
        npm config get registry 默认可能在 project scope 查找，没有就继续查 user，再查 global。
        npm config set registry xxx 可能默认写到 global scope，而不是 user scope。

    npm 7+ 引入了 --location 概念
    npm config 的默认 scope 不一定是你想的那个。
    set 可能写入的是 global / user 配置，
    而 get 可能先查 project → user → global，结果就会和预期不一致。

    通过加 --location=project，你保证了 读写都针对当前项目目录，所以结果就一致了。
*/
const GetRegistryCommand = `npm config get registry --location=project`;

/**
 * --location=project |  --location=user | --location=global
 * project 会设置当前工程的 registry
 * @param registry registry 地址
 * @returns 恢复用户 registry
 * @description
 * project表示工程没有 .npmrc 文件，就会创建一个 .npmrc 文件并写入
 */
const SetRegistryCommand = (registry: string) =>
  `npm config set registry ${registry} --location=project`;

/**
 * 设置 npm 官方镜像
 * @param workDir 工作目录
 * @returns 恢复用户 registry
 */
export const resolveRegistry = async () => {
  // 设置 registry 为 npm 官方镜像
  const registry = (await runCommand(GetRegistryCommand))?.trim();

  await runCommand(SetRegistryCommand(NpmOfficialRegistry));

  // TEST registry 是否设置成功
  //   const next = (await runCommand(GetRegistryCommand))?.trim();
  //   console.log("registry", next);

  const recoveryRegistry = async () => {
    // 恢复 registry
    registry && (await runCommand(SetRegistryCommand(registry)));
  };

  return recoveryRegistry;
};

// const test = async () => {
//   const recovery = await resolveRegistry();
//   await recovery();
// };

// test();
