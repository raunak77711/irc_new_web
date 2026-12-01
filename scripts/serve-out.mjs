// Serves the static export in /out, for checking a production build locally.
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { createGzip } from "node:zlib";

const root = path.resolve("out");
const port = Number(process.env.PORT ?? 3000);
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
};
const compressible = new Set([".html", ".js", ".css", ".txt", ".xml", ".json", ".svg"]);

if (!existsSync(root)) {
  console.error("No build found. Run `pnpm build` first.");
  process.exit(1);
}

createServer((req, res) => {
  const url = decodeURIComponent((req.url ?? "/").split("?")[0]);
  const base = path.join(root, path.normalize(url));
  const file = [base, `${base}.html`, path.join(base, "index.html")].find(
    (f) => f.startsWith(root) && existsSync(f) && statSync(f).isFile(),
  );
  const target = file ?? path.join(root, "404.html");
  const ext = path.extname(target);
  const headers = {
    "content-type": types[ext] ?? "application/octet-stream",
    "cache-control": url.startsWith("/_next/static/") ? "public, max-age=31536000, immutable" : "no-cache",
  };
  const zip = compressible.has(ext) && /\bgzip\b/.test(String(req.headers["accept-encoding"]));
  if (zip) headers["content-encoding"] = "gzip";
  res.writeHead(file ? 200 : 404, headers);
  const stream = createReadStream(target);
  if (zip) stream.pipe(createGzip()).pipe(res);
  else stream.pipe(res);
}).listen(port, () => console.log(`Serving out/ at http://localhost:${port}`));
