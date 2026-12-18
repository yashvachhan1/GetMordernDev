// Runs `next` with the WebAssembly compiler instead of the native one.
// Use this only on machines where Windows Application Control (Smart App Control)
// blocks node_modules/@next/swc-win32-x64-msvc. Turbopack needs the native compiler,
// so this always uses webpack.
//   node scripts/next-wasm.mjs dev | build | start
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const wasmDir = path.dirname(require.resolve("@next/swc-wasm-nodejs/package.json"));
const [cmd = "dev", ...rest] = process.argv.slice(2);
const args = [require.resolve("next/dist/bin/next"), cmd, ...(cmd === "start" ? [] : ["--webpack"]), ...rest];

spawn(process.execPath, args, { stdio: "inherit", env: { ...process.env, NEXT_TEST_WASM_DIR: wasmDir } })
  .on("exit", (code) => process.exit(code ?? 1));
