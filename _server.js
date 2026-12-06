const http = require("http");
const fs = require("fs");
const path = require("path");

const extMap = {
  ".html": "text/html",
  ".js": "application/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
};

const srv = http.createServer((req, res) => {
  let p = req.url.split("?")[0].split("#")[0];
  if (p === "/") p = "/index.html";
  else if (p.endsWith("/")) p += "index.html";
  else if (!p.startsWith("/")) p = "/" + p;
  const fp = path.join(__dirname, p);
  try {
    const d = fs.readFileSync(fp);
    const ext = path.extname(fp).toLowerCase();
    res.writeHead(200, {
      "Content-Type": extMap[ext] || "application/octet-stream",
    });
    res.end(d);
  } catch (e) {
    res.writeHead(404);
    res.end("not found");
  }
});
srv.listen(8765, "127.0.0.1", () => console.log("listening on :8765"));
