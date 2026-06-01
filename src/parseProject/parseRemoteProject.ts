import type {
  GetDefaultBranchFn,
  GetRawFileUrlFn,
  ParseRepoUrlFn,
} from "../types/parseProject.d.ts";

/* =============== 解析远程项目 =============== */
const GithubRegExp = /github\.com\/([^/]+)\/([^/]+)(?:\/tree\/([^/]+))?/;
const GiteeRegExp = /gitee\.com\/([^/]+)\/([^/]+)(?:\/tree\/([^/]+))?/;
const GitlabRegExp = /gitlab\.com\/([^/]+)\/([^/]+)(?:\/-\/tree\/([^/]+))?/;
const AliyunRegExp =
  /codeup\.aliyun\.com\/([^/]+)\/([^/]+)(?:\/-\/tree\/([^/]+))?/;

/**
 * 获取原始文件地址
 * @param repoInfoAndFilePath 仓库信息和文件地址
 * @returns 原始文件地址
 */
const getRawFileUrl: GetRawFileUrlFn = (repoInfoAndFilePath) => {
  const { platform, owner, repo, ref, filePath } = repoInfoAndFilePath;
  switch (platform) {
    case "github":
      return `https://raw.githubusercontent.com/${owner}/${repo}/${ref}/${filePath}`;
    case "gitee":
      return `https://gitee.com/${owner}/${repo}/raw/${ref}/${filePath}`;
    case "gitlab":
      return `https://gitlab.com/${owner}/${repo}/-/raw/${ref}/${filePath}`;
    case "aliyun":
      return `https://codeup.aliyun.com/${owner}/${repo}/-/raw/${ref}/${filePath}`;
    default:
      throw new Error("Unsupported platform");
  }
};

/**
 * 解析远程地址的url
 * @param url url地址
 * @returns 解析后的参数
 */
export const parseRepoUrl: ParseRepoUrlFn = (url) => {
  const github = url.match(GithubRegExp);
  if (github)
    return {
      platform: "github",
      owner: github[1],
      repo: github[2],
      ref: github[3],
    };

  const gitee = url.match(GiteeRegExp);
  if (gitee)
    return {
      platform: "gitee",
      owner: gitee[1],
      repo: gitee[2],
      ref: gitee[3],
    };

  const gitlab = url.match(GitlabRegExp);
  if (gitlab)
    return {
      platform: "gitlab",
      owner: gitlab[1],
      repo: gitlab[2],
      ref: gitlab[3],
    };

  const aliyun = url.match(AliyunRegExp);
  if (aliyun)
    return {
      platform: "aliyun",
      owner: aliyun[1],
      repo: aliyun[2],
      ref: aliyun[3],
    };

  return null;
};

/**
 * 获取默认分支
 * @param repoInfo 远程仓库参数
 * @returns 默认分支
 */
const getDefaultBranch: GetDefaultBranchFn = async (repoInfo) => {
  const { platform, owner, repo } = repoInfo;

  const platformConfigMap = {
    github: async () => {
      const r = await fetch(`https://api.github.com/repos/${owner}/${repo}`);
      const data = await r.json();
      return data.default_branch;
    },
    gitee: async () => {
      const r = await fetch(`https://gitee.com/api/v5/repos/${owner}/${repo}`);
      const data = await r.json();
      return data.default_branch;
    },
    gitlab: async () => {
      const projectId = encodeURIComponent(`${owner}/${repo}`);
      const r = await fetch(`https://gitlab.com/api/v4/projects/${projectId}`);
      const data = await r.json();
      return data.default_branch;
    },
    aliyun: async () => {
      const projectId = encodeURIComponent(`${owner}/${repo}`);
      const r = await fetch(
        `https://codeup.aliyun.com/api/v4/projects/${projectId}`
      );
      const data = await r.json();
      return data.default_branch;
    },
  };

  if (platform && platformConfigMap[platform]) {
    return await platformConfigMap[platform]();
  }

  throw new Error("Unknown platform");
};

/**
 * 解析远程仓库的文件
 * @param repoUrl 远程仓库地址
 * @param filePath 解析的对应文件名
 * @returns 对应的 package.json
 */
export const parseRemoteProject = async (
  repoUrl: string,
  filePath = "package.json"
) => {
  // 1. 解析 URL
  const parsed = parseRepoUrl(repoUrl);
  if (!parsed) throw new Error("Unsupported repo URL");

  const { platform, owner, repo, ref } = parsed;
  let finalRef = ref;

  // 2. 如果没有 ref，调用 API 获取默认分支
  if (!finalRef) {
    finalRef = await getDefaultBranch({ platform, owner, repo });
  }

  // 3. 拼接 raw 文件地址
  const rawUrl = getRawFileUrl({
    platform,
    owner,
    repo,
    ref: finalRef,
    filePath,
  });

  // 4. 获取文件内容
  const resp = await fetch(rawUrl);
  if (!resp.ok) throw new Error(`Failed to fetch file from ${rawUrl}`);
  return await resp.json();
};
