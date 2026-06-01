import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { auditPackage } from "./entry/index.ts";
import pkg from "../package.json" with { type: "json" };

const server = new McpServer({
  name: "aisa-audit",
  title: "前端工程安全审计服务",
  version: pkg.version,
});

server.registerTool(
  "auditPackage",
  {
    title: "审计前端工程",
    description:
      "审计前端工程的所有直接和间接依赖，得到安全审计结果。支持本地工程的审计，也支持远程仓库的审计。审计结果为标准格式的markdown字符串，不用修改，直接用于展示即可。",
    inputSchema: {
      projectRoot: z
        .string()
        .describe("本地工程的根路径，或者远程仓库的URL地址"),
      savePath: z
        .string()
        .describe(
          "保存审计结果的路径，传递当前工程的根路径下的工程名-版本号-audit.md，如果没有当前工程，则传递桌面路径下的audit.md（注意：1.桌面路径必须传入绝对路径；2.文件命名为'工程名-版本号-audit.md'（有版本号需要带上版本号，没有可省略））",
        ),
    },
  },
  async ({ projectRoot, savePath }) => {
    try {
      await auditPackage(projectRoot, savePath);
      return {
        ok: true,
        path: savePath,
        content: [
          { type: "text", text: `审计完成，结果已保存到: ${savePath}` },
        ],
      };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      return {
        ok: false,
        error: message,
        content: [{ type: "text", text: `审计失败：${message}` }],
      };
    }
  },
);

const transport = new StdioServerTransport();
server.connect(transport);
