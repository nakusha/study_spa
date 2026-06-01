// =============================================================
// 1단계 정답 — fetch로 초기 데이터 불러오기 (완성본)
//
// 골격(../../01-fetch-and-server/app.js)의 loadInitialMemos() 를 채운 버전.
// 먼저 직접 짜보고, file:// 에러 → server.js 성공 흐름을 겪은 뒤에 비교할 것.
// =============================================================

const form = document.getElementById("memo-form");
const input = document.getElementById("memo-input");
const list = document.getElementById("memo-list");
const count = document.getElementById("count");
const status = document.getElementById("status");

function updateCount() {
  count.textContent = `${list.children.length}개`;
}

function createMemoItem(text) {
  const li = document.createElement("li");
  li.className = "memo-item";

  const span = document.createElement("span");
  span.className = "memo-item__text";
  span.textContent = text;

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "memo-item__delete";
  deleteBtn.type = "button";
  deleteBtn.textContent = "삭제";
  deleteBtn.addEventListener("click", () => {
    li.remove();
    updateCount();
  });

  li.append(span, deleteBtn);
  return li;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  list.append(createMemoItem(text));
  updateCount();
  input.value = "";
  input.focus();
});

// ----------------------- 새 과제 정답 -----------------------
async function loadInitialMemos() {
  status.textContent = "불러오는 중...";

  try {
    // fetch 는 Promise 를 돌려준다. await 로 결과(Response)를 기다린다.
    const res = await fetch("./memos.json");

    // ⚠️ fetch 는 404/500 같은 "응답이 왔지만 실패"인 경우에도 reject 하지 않는다.
    //    그래서 res.ok 를 직접 확인해야 한다. (네트워크 자체가 끊기면 catch 로 간다)
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    // 응답 본문(JSON 문자열)을 JS 값(여기선 배열)으로 변환. 이것도 비동기라 await.
    const memos = await res.json();

    // 입력값을 신뢰하지 않는다 — 배열이 아니면 방어.
    if (!Array.isArray(memos)) {
      throw new Error("memos.json 형식이 배열이 아닙니다");
    }

    memos.forEach((text) => list.append(createMemoItem(text)));
    updateCount();

    status.textContent = ""; // 성공: 상태 메시지 지우기
  } catch (err) {
    // 개발자용 상세 로그
    console.error("초기 메모 로드 실패:", err);
    // 사용자용 친화 메시지
    status.textContent =
      "메모를 불러오지 못했습니다. server.js 를 켜고 http://localhost:8000 으로 접속했는지 확인하세요.";
  }
}

loadInitialMemos();
