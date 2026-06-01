// =============================================================
// 2단계 정답 — 정적 서버 + SPA fallback (완성본)
//
// 실행: node server.js  →  http://localhost:8000
// 이제 /about, /stats 에서 새로고침해도 index.html이 떠서 정상 동작한다.
// =============================================================

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 8000;
const ROOT = __dirname;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

function sendFile(res, filePath, statusCode = 200) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("404 Not Found");
      return;
    }
    const contentType = MIME[path.extname(filePath)] || "application/octet-stream";
    res.writeHead(statusCode, { "Content-Type": contentType });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url, `http://${req.headers.host}`).pathname);
  const relPath = urlPath === "/" ? "/index.html" : urlPath;
  const filePath = path.join(ROOT, relPath);

  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("403 Forbidden");
    return;
  }

  // 실제 파일이 있으면 그대로 보낸다.
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    sendFile(res, filePath);
    return;
  }

  // SPA fallback: 확장자가 없는 경로(=/about 같은 화면 요청)면 index.html 을 보낸다.
  // 그러면 app.js 라우터가 다시 떠서 주소창을 보고 알맞은 화면을 그린다.
  if (!path.extname(filePath)) {
    sendFile(res, path.join(ROOT, "index.html"));
    return;
  }

  // 그 외(존재하지 않는 .css/.js 등)는 진짜 404.
  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("404 Not Found");
});

server.listen(PORT, () => {
  console.log(`서버 실행 중 → http://localhost:${PORT}`);
});
