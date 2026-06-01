// =============================================================
// 4단계 — 정적 서버 + JSON API (골격)
//
// 실행: node server.js  →  http://localhost:8000
//
// GET /api/memos 는 채워뒀다. 너의 과제: POST 와 DELETE 핸들러.
// 도우미(loadMemos/saveMemos/sendJson/readBody)는 준비돼 있다.
// =============================================================

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 8000;
const ROOT = __dirname;
const MEMOS_FILE = path.join(ROOT, "memos.json");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

// ---------------------- 데이터 영속화 도우미 ----------------------
function loadMemos() {
  return JSON.parse(fs.readFileSync(MEMOS_FILE, "utf8"));
}
function saveMemos(memos) {
  fs.writeFileSync(MEMOS_FILE, JSON.stringify(memos, null, 2));
}

// ---------------------- 응답 도우미 ----------------------
function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(data === undefined ? "" : JSON.stringify(data));
}

// 요청 본문(JSON)을 읽어 객체로 돌려준다. POST에서 쓴다.
function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => (raw += chunk)); // 조각으로 들어온다
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

// ---------------------- 정적 파일 서빙 ----------------------
function serveStatic(req, res) {
  const urlPath = decodeURIComponent(new URL(req.url, `http://${req.headers.host}`).pathname);
  const relPath = urlPath === "/" ? "/index.html" : urlPath;
  const filePath = path.join(ROOT, relPath);
  if (!filePath.startsWith(ROOT)) return sendJson(res, 403, { error: "forbidden" });

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("404 Not Found");
      return;
    }
    res.writeHead(200, { "Content-Type": MIME[path.extname(filePath)] || "application/octet-stream" });
    res.end(data);
  });
}

// ---------------------- 요청 분기 ----------------------
const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, `http://${req.headers.host}`);

  // /api 로 시작하면 API, 아니면 정적 파일
  if (!pathname.startsWith("/api/")) {
    return serveStatic(req, res);
  }

  // --- GET /api/memos (완성본) ---
  if (req.method === "GET" && pathname === "/api/memos") {
    return sendJson(res, 200, loadMemos());
  }

  // --- POST /api/memos (TODO) ---
  if (req.method === "POST" && pathname === "/api/memos") {
    // TODO:
    //  1) const body = await readBody(req)
    //  2) 입력 검증: const text = (body.text || "").trim()
    //               if (!text) return sendJson(res, 400, { error: "text 가 비었습니다" })
    //  3) const memos = loadMemos()
    //  4) const nextId = memos.length ? Math.max(...memos.map(m => m.id)) + 1 : 1
    //  5) const memo = { id: nextId, text }
    //  6) saveMemos([...memos, memo])
    //  7) sendJson(res, 201, memo)   // 201 Created
    return sendJson(res, 501, { error: "POST 아직 구현 안 됨" });
  }

  // --- DELETE /api/memos/:id (TODO) ---
  if (req.method === "DELETE" && pathname.startsWith("/api/memos/")) {
    // TODO:
    //  1) const id = Number(pathname.split("/").pop())
    //  2) const memos = loadMemos()
    //  3) const next = memos.filter(m => m.id !== id)
    //  4) 없던 id면: if (next.length === memos.length) return sendJson(res, 404, { error: "없음" })
    //  5) saveMemos(next)
    //  6) sendJson(res, 204)   // 204 No Content (본문 없음)
    return sendJson(res, 501, { error: "DELETE 아직 구현 안 됨" });
  }

  // 그 외 API 경로
  sendJson(res, 404, { error: "not found" });
});

server.listen(PORT, () => {
  console.log(`서버 실행 중 → http://localhost:${PORT}`);
});
