import http from "node:http"; import fs from "node:fs"; import path from "node:path";
// Tiny static server for app/ (used by docs/layout_check.py --app): node scripts/serve-app-static.mjs <dir> [port]. 127.0.0.1 only.
const APP = path.resolve(process.argv[2]); const port = Number(process.argv[3] || 8765);
const TYPES = { ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".html": "text/html", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".json": "application/json", ".pdf": "application/pdf", ".jpg": "image/jpeg" };
http.createServer((q, r) => { const p = path.join(APP, decodeURIComponent(new URL(q.url, "http://x").pathname)); const f = fs.existsSync(p) && fs.statSync(p).isDirectory() ? path.join(p, "index.html") : p;
  if (!f.startsWith(APP) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r); }).listen(port, "127.0.0.1");
