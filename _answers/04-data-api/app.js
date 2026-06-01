// =============================================================
// 4단계 정답 — JSON API와 통신 (완성본)
// =============================================================

const form = document.getElementById("memo-form");
const input = document.getElementById("memo-input");
const list = document.getElementById("memo-list");
const count = document.getElementById("count");
const status = document.getElementById("status");

const API = "/api/memos";

function render(memos) {
  count.textContent = `${memos.length}개`;
  list.innerHTML = "";
  if (memos.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "메모가 없습니다.";
    list.append(empty);
    return;
  }
  memos.forEach((memo) => list.append(createMemoElement(memo)));
}

function createMemoElement(memo) {
  const li = document.createElement("li");
  li.className = "memo-item";

  const span = document.createElement("span");
  span.className = "memo-item__text";
  span.textContent = memo.text;

  const del = document.createElement("button");
  del.className = "memo-item__delete";
  del.type = "button";
  del.textContent = "삭제";
  del.addEventListener("click", () => deleteMemo(memo.id));

  li.append(span, del);
  return li;
}

async function loadMemos() {
  status.textContent = "불러오는 중...";
  try {
    const res = await fetch(API);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const memos = await res.json();
    render(memos);
    status.textContent = "";
  } catch (err) {
    console.error(err);
    status.textContent = "불러오기 실패. server.js 를 켰는지 확인하세요.";
  }
}

async function addMemo(text) {
  try {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    // 가장 단순한 방식: 서버 상태가 진실이니 다시 전체를 받아 그린다.
    await loadMemos();
  } catch (err) {
    console.error(err);
    status.textContent = "추가 실패.";
  }
}

async function deleteMemo(id) {
  try {
    const res = await fetch(`${API}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await loadMemos();
  } catch (err) {
    console.error(err);
    status.textContent = "삭제 실패.";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addMemo(text);
  input.value = "";
  input.focus();
});

loadMemos();
