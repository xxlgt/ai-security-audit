import { describe, expect, it } from "vitest";
import { parseRepoUrl } from "../src/parseProject/parseRemoteProject.ts";

describe("parseRepoUrl", () => {
  it("parses GitHub URLs with branch", () => {
    expect(
      parseRepoUrl(
        "https://github.com/webpack/webpack-dev-server/tree/v3.7.0",
      ),
    ).toEqual({
      platform: "github",
      owner: "webpack",
      repo: "webpack-dev-server",
      ref: "v3.7.0",
    });
  });

  it("parses GitHub URLs without branch", () => {
    expect(parseRepoUrl("https://github.com/vuejs/core")).toEqual({
      platform: "github",
      owner: "vuejs",
      repo: "core",
      ref: undefined,
    });
  });

  it("parses Gitee URLs", () => {
    expect(
      parseRepoUrl("https://gitee.com/owner/repo/tree/main"),
    ).toEqual({
      platform: "gitee",
      owner: "owner",
      repo: "repo",
      ref: "main",
    });
  });

  it("returns null for unsupported URLs", () => {
    expect(parseRepoUrl("https://example.com/foo/bar")).toBeNull();
  });
});
