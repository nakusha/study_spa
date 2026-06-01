// =============================================================
// 1단계 — 가장 작은 정적 파일 서버 (Node 기본 모듈만, npm 0개)
//
// 실행:  node server.js
// 접속:  http://localhost:8000
//
// 이 파일이 하는 일은 딱 셋이다:
//   1) 브라우저의 HTTP 요청을 받는다           (http 모듈)
//   2) 요청 경로에 해당하는 파일을 디스크에서 읽는다  (fs 모듈)
//   3) 알맞은 Content-Type을 붙여 돌려준다       (path 모듈로 확장자 판별)
//
// Express 같은 프레임워크는 "이걸 더 짧고 편하게" 해줄 뿐, 본질은 이것이다.
// =============================================================

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 8000;
const ROOT = __dirname; // 이 server.js 가 있는 폴더를 "웹 루트"로 삼는다

// 확장자 → Content-Type 매핑.
// 브라우저는 이 헤더를 보고 "이게 HTML인지 JS인지 JSON인지" 판단한다.
// (예: .json 을 text/plain 으로 주면 res.json() 이 애매해질 수 있다)
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

const server = http.createServer((req, res) => {
  // 1) 요청 URL 에서 경로만 뽑는다. "/" 로 끝나면 index.html 을 기본으로.
  //    decodeURIComponent: 한글 파일명 같은 게 %xx 로 인코딩돼 오므로 되돌린다.
  const urlPath = decodeURIComponent(
    new URL(req.url, `http://${req.headers.host}`).pathname,
  );
  const relPath = urlPath === "/" ? "/index.html" : urlPath;

  // 2) 디스크 상의 실제 경로로 변환.
  //    ⚠️ 보안: "/../../etc/passwd" 같은 경로 조작(path traversal)을 막아야 한다.
  //    ROOT 바깥으로 벗어나는 요청은 거부한다.
  const filePath = path.join(ROOT, relPath);
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("403 Forbidden");
    return;
  }

  // 3) 파일을 읽어서 응답한다.
  fs.readFile(filePath, (err, data) => {
    if (err) {
      // 파일이 없으면 404. (memos.json 이름을 바꿔보면 이 경로를 타게 된다)
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("404 Not Found");
      return;
    }

    const ext = path.extname(filePath);
    const contentType = MIME[ext] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": contentType });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`정적 서버 실행 중 → http://localhost:${PORT}`);
  console.log("종료하려면 Ctrl + C");
});
