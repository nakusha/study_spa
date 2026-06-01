// =============================================================
// 4단계 — JSON API와 통신 (골격)
//
// 초기 로드(GET)는 채워뒀다. 너의 과제는 추가(POST)와 삭제(DELETE) fetch.
// 핵심: 화면의 진실은 이제 "서버"에 있다. 행동 → 서버 호출 → 응답 반영.
// =============================================================

const form = document.getElementById("memo-form");
const input = document.getElementById("memo-input");
const list = document.getElementById("memo-list");
const count = document.getElementById("count");
const status = document.getElementById("status");

const API = "/api/memos";

// 메모 배열을 받아 화면을 통째로 다시 그린다 (3단계 render 패턴 재사용).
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

// ---------------------- 서버 통신 ----------------------

// 초기 로드 (완성본 — 참고용)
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

// 추가 (POST) — TODO
async function addMemo(text) {
  // TODO:
  //  const res = await fetch(API, {
  //    method: "POST",
  //    headers: { "Content-Type": "application/json" },
  //    body: JSON.stringify({ text }),
  //  })
  //  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  //  그 다음 가장 간단한 방법: 다시 loadMemos() 로 전체를 새로 받아 그린다.
  //  (try/catch 로 에러 시 status 에 메시지)
}

// 삭제 (DELETE) — TODO
async function deleteMemo(id) {
  // TODO:
  //  const res = await fetch(`${API}/${id}`, { method: "DELETE" })
  //  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  //  loadMemos() 로 다시 그린다. (try/catch)
}

// ---------------------- 이벤트 ----------------------
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addMemo(text);
  input.value = "";
  input.focus();
});

loadMemos();
