export type AuditLogger = (message: string) => void;

export type AuditPackageOptions = {
  logger?: AuditLogger;
};

export type AuditPackageFunction = (
  projectPath: string,
  fileSavePath: string,
  options?: AuditPackageOptions,
) => Promise<void>;
