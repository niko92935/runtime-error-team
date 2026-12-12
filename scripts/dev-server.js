/**
 * Zero-dependency static dev server that mirrors how Netlify serves this site:
 *  - "/" -> index.html
 *  - unknown path -> 404.html (status 404)
 *  - no caching, correct mime types
 *
 * Usage: node scripts/dev-server.js  (or `npm run dev`)
 */
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const PORT = Number(process.env.PORT) || 5500;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".toml": "text/plain; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

function send(res, status, filePath) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("500 Internal Server Error");
      return;
    }
    res.writeHead(status, {
      "Content-Type": MIME[path.extname(filePath).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  const safePath = path.normalize(urlPath).replace(/^(\.\.[\/\\])+/, "");
  let filePath = path.join(ROOT, safePath);

  if (!filePath.startsWith(ROOT)) {
    return send(res, 403, path.join(ROOT, "404.html"));
  }
  if (urlPath.endsWith("/")) filePath = path.join(filePath, "index.html");

  fs.stat(filePath, (err, stats) => {
    if (!err && stats.isFile()) return send(res, 200, filePath);
    if (!err && stats.isDirectory()) return send(res, 200, path.join(filePath, "index.html"));
    return send(res, 404, path.join(ROOT, "404.html"));
  });
});

server.listen(PORT, () => {
  console.log(`\n  Runtime_Error dev server`);
  console.log(`  → http://localhost:${PORT}\n`);
});
