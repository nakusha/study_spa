// =============================================================
// 2단계 — 정적 서버 (골격): SPA fallback이 빠져 있다
//
// 실행: node server.js  →  http://localhost:8000
//
// 1단계 서버와 거의 같다. 다른 점: "파일을 못 찾았을 때" 어떻게 할지가 핵심.
// 지금은 그냥 404를 낸다. 그래서 /about 에서 새로고침하면 404가 난다 — 일부러다.
// 아래 TODO를 채워서 SPA fallback(모르는 경로 → index.html)을 구현해라.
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

  // 파일이 실제로 존재하면 그 파일을 보낸다 (style.css, app.js, index.html 등)
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    sendFile(res, filePath);
    return;
  }

  // ----------------------------------------------------------
  // 여기가 핵심. 파일이 없다 = /about, /stats 같은 "SPA 경로" 요청일 가능성.
  //
  // 골격(지금): 그냥 404. → /about 새로고침 시 404 나는 걸 직접 확인해라.
  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("404 Not Found");
  //
  // TODO (SPA fallback): 위 두 줄을 지우고, 대신 "확장자 없는 경로(=화면 요청)면
  //      index.html 을 돌려준다"로 바꿔라. 힌트:
  //        if (!path.extname(filePath)) {
  //          sendFile(res, path.join(ROOT, "index.html"));
  //          return;
  //        }
  //      그 외(존재하지 않는 .css 등)는 404 유지.
  // ----------------------------------------------------------
});

server.listen(PORT, () => {
  console.log(`서버 실행 중 → http://localhost:${PORT}`);
  console.log("/about 으로 이동 후 새로고침해서 404를 확인해본 뒤, TODO를 채워라.");
});
