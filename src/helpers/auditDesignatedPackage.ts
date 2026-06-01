const NpmAuditUrl = "https://registry.npmjs.org/-/npm/v1/security/audits";

export type AuditPackageFn = (
  packageName: string,
  packageVersion: string
) => Promise<Record<string, any | null>>;

export const auditDesignatedPackage: AuditPackageFn = async (
  packageName,
  packageVersion
) => {
  const body = {
    name: "example-audit",
    version: "1.0.0",
    requires: {
      [packageName]: packageVersion,
    },
    dependencies: {
      [packageName]: packageVersion,
    },
  };

  const resp = await fetch(NpmAuditUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  return await resp.json();
};
