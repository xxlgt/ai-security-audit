export type GetLocalPackageJsonFn = (
  projectPath: string
) => Promise<Record<string, any>>;

/* ========== get remote project ========== */
export type Platform = "github" | "gitee" | "gitlab" | "aliyun";

export interface RepoInfo {
  platform: Platform;
  owner: string;
  repo: string;
  ref: string;
}

export type GetRemotePackageJsonFn = (
  repoUrl: string,
  filePath?: string
) => Promise<Record<string, any>>;

export type ParseRepoUrlFn = (url: string) => RepoInfo | null;

export type GetRawFileUrlFn = (
  repoInfoAndFilePath: RepoInfo & { filePath: string }
) => string;

export type GetDefaultBranchFn = (
  repoInfo: Omit<RepoInfo, "ref">
) => Promise<string>;
