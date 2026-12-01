// Runs after `next build`.
//
// On Windows, Next.js writes each route's prefetch data to
//   out/about/__next.about/__PAGE__.txt
// but the browser asks for
//   out/about/__next.about.__PAGE__.txt
// This flattens the folders into the expected names. On macOS and Linux the
// files are already in place and there is nothing to do.
import { existsSync, readdirSync, renameSync, rmSync, statSync } from "node:fs";
import path from "node:path";

const out = path.resolve("out");

function flatten(dir, prefix, parent) {
  for (const name of readdirSync(dir)) {
    const from = path.join(dir, name);
    if (statSync(from).isDirectory()) flatten(from, `${prefix}.${name}`, parent);
    else renameSync(from, path.join(parent, `${prefix}.${name}`));
  }
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (!statSync(full).isDirectory() || name === "_next") continue;
    if (name.startsWith("__next.")) {
      flatten(full, name, dir);
      rmSync(full, { recursive: true });
    } else walk(full);
  }
}

if (existsSync(out)) walk(out);
