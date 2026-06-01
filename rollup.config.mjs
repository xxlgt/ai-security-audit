import path from "node:path";
import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import json from "@rollup/plugin-json";
import typescript from "@rollup/plugin-typescript";
import copy from "rollup-plugin-copy";
import clear from "rollup-plugin-clear";
import terser from "@rollup/plugin-terser";

const distDir = "dist";

export default /** @type {import('rollup').RollupOptions} */ ({
  input: "scripts/bin.ts",
  output: {
    dir: distDir,
    format: "esm",
    entryFileNames: "aisa-audit.mjs",
    chunkFileNames: "chunks/[name]-[hash].mjs",
    sourcemap: false,
    banner: "#!/usr/bin/env node",
    plugins: [terser()],
  },
  external: [],
  plugins: [
    resolve({
      preferBuiltins: true,
    }),
    commonjs(),
    json(),
    typescript({
      tsconfig: "tsconfig.build.json",
    }),
    copy({
      targets: [
        {
          src: "src/render/template/**/*",
          // 渲染代码在打包后会被合并进 dist/aisa-audit.mjs，
          // 此时 import.meta.url 指向 dist/aisa-audit.mjs，模板相对路径变为 dist/template/*
          dest: path.join(distDir, "template"),
        },
      ],
      hook: "writeBundle",
    }),
    clear({
      targets: [distDir],
    }),
  ],
});
