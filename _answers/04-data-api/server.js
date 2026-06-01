// =============================================================
// 4단계 정답 — 정적 서버 + JSON API (완성본)
//
// 실행: node server.js  →  http://localhost:8000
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

function loadMemos() {
  return JSON.parse(fs.readFileSync(MEMOS_FILE, "utf8"));
}
function saveMemos(memos) {
  fs.writeFileSync(MEMOS_FILE, JSON.stringify(memos, null, 2));
}

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(data === undefined ? "" : JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => (raw += chunk));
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

const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, `http://${req.headers.host}`);

  if (!pathname.startsWith("/api/")) {
    return serveStatic(req, res);
  }

  // GET /api/memos
  if (req.method === "GET" && pathname === "/api/memos") {
    return sendJson(res, 200, loadMemos());
  }

  // POST /api/memos
  if (req.method === "POST" && pathname === "/api/memos") {
    try {
      const body = await readBody(req);
      const text = (body.text || "").trim();
      // 서버는 클라이언트를 신뢰하지 않는다 — 입력 검증.
      if (!text) return sendJson(res, 400, { error: "text 가 비었습니다" });

      const memos = loadMemos();
      const nextId = memos.length ? Math.max(...memos.map((m) => m.id)) + 1 : 1;
      const memo = { id: nextId, text };
      saveMemos([...memos, memo]);
      return sendJson(res, 201, memo); // 201 Created
    } catch (err) {
      return sendJson(res, 400, { error: "잘못된 JSON" });
    }
  }

  // DELETE /api/memos/:id
  if (req.method === "DELETE" && pathname.startsWith("/api/memos/")) {
    const id = Number(pathname.split("/").pop());
    const memos = loadMemos();
    const next = memos.filter((m) => m.id !== id);
    if (next.length === memos.length) {
      return sendJson(res, 404, { error: "해당 id 없음" });
    }
    saveMemos(next);
    return sendJson(res, 204); // 204 No Content
  }

  sendJson(res, 404, { error: "not found" });
});

server.listen(PORT, () => {
  console.log(`서버 실행 중 → http://localhost:${PORT}`);
});
