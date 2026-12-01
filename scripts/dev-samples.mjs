// Runs the dev server with placeholder entries so every template can be seen.
import { spawn } from "node:child_process";

spawn("next", ["dev", ...process.argv.slice(2)], {
  stdio: "inherit",
  shell: true,
  env: { ...process.env, IRC_SAMPLES: "1" },
});
