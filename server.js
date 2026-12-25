const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const SINCE_TEXT = process.env.SINCE_TEXT || "something";
const SINCE_DATE = process.env.SINCE_DATE || "2024-01-01";
const PORT = process.env.PORT || 3000;

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");

// Self-hosted Inter, read once at startup. Only this exact path is served
// from disk, so no request can reach another file.
const FONT_ROUTE = "/fonts/inter-latin.woff2";
const font = fs.readFileSync(path.join(__dirname, "fonts", "inter-latin.woff2"));

const server = http.createServer((req, res) => {
  if (new URL(req.url, "http://localhost").pathname === FONT_ROUTE) {
    res.writeHead(200, {
      "Content-Type": "font/woff2",
      "Content-Length": font.length,
      "Cache-Control": "public, max-age=31536000, immutable",
    });
    res.end(req.method === "HEAD" ? undefined : font);
    return;
  }

  const output = html
    .replaceAll("{{SINCE_TEXT}}", SINCE_TEXT)
    .replaceAll("{{SINCE_DATE}}", SINCE_DATE);
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(output);
});

server.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});
