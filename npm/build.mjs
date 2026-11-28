// Builds the WebAssembly module and inlines it into glyphatar.js.
// Needs Rust with the wasm32-unknown-unknown target.
import { execFileSync } from "node:child_process";
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";

const here = (p) => new URL(p, import.meta.url);

execFileSync("cargo", ["build", "--release", "--locked", "--target", "wasm32-unknown-unknown"], {
  cwd: here("."),
  stdio: "inherit",
});
const wasm = readFileSync(here("target/wasm32-unknown-unknown/release/glyphatar_npm.wasm"));
const js = readFileSync(here("glyphatar.template.js"), "utf8").replace("__WASM_BASE64__", wasm.toString("base64"));
writeFileSync(here("glyphatar.js"), js);
// Shared with the crate: one README and LICENSE for crates.io, npm and GitHub.
copyFileSync(here("../README.md"), here("README.md"));
copyFileSync(here("../LICENSE"), here("LICENSE"));
console.log(`glyphatar.js: ${js.length} bytes (wasm ${wasm.length})`);
