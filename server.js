const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const SINCE_TEXT = process.env.SINCE_TEXT || "something";
const SINCE_DATE = process.env.SINCE_DATE || "2024-01-01";
const PORT = process.env.PORT || 3000;

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");

const server = http.createServer((req, res) => {
  const output = html
    .replaceAll("{{SINCE_TEXT}}", SINCE_TEXT)
    .replaceAll("{{SINCE_DATE}}", SINCE_DATE);
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(output);
});

server.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});
