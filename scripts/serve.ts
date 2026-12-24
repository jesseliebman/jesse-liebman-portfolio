import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};
const port = Number(process.env.PORT ?? 4173);
/** Where the site sits on its host. The live site is not at the root, so the browser tests set this. */
const base = process.env.BASE_PATH ?? "/";

createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  if (!url.pathname.startsWith(base)) {
    res.writeHead(404).end("Not found");
    return;
  }
  let rel = normalize(decodeURIComponent(url.pathname.slice(base.length))).replace(/^([/\\])+/, "");
  if (rel === "." || rel === "" || rel.endsWith("/") || rel.endsWith("\\")) rel = join(rel, "index.html");
  const file = join(dist, rel);
  if (!file.startsWith(dist)) {
    res.writeHead(403).end("Forbidden");
    return;
  }
  try {
    const data = await readFile(file);
    res.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" }).end(data);
  } catch {
    res.writeHead(404).end("Not found");
  }
}).listen(port, "127.0.0.1", () => console.log(`Preview: http://127.0.0.1:${port}${base}`));
