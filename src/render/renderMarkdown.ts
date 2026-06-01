import type { AuditDesc } from "../types/render.d.ts";
import path from "node:path";
import ejs from "ejs";
import { getDirName } from "../helpers/index.ts";

const templatePath = path.join(
  getDirName(import.meta.url),
  "./template/index.ejs"
);

/**
 * 基于 ejs 模板渲染 Markdown 内容
 * @param auditDesc 审计描述信息
 * @returns 渲染完成的 Markdown 内容
 */
export const renderMarkdown: (auditDesc: AuditDesc) => Promise<string> = (
  auditDesc
) => {
  return new Promise((resolve, reject) => {
    ejs.renderFile(templatePath, auditDesc, (err, str) => {
      if (err) return reject(err);

      resolve(str);
    });
  });
};
