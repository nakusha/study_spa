// =============================================================
// 1단계 — fetch로 초기 데이터 불러오기 (골격)
//
// 0단계에서 배운 추가/삭제/개수 로직은 이미 채워뒀다(아래 "기존" 구역).
// 너의 과제는 "새로 등장한" loadInitialMemos() 하나다.
//
// ⚠️ 먼저 index.html 을 file:// 로 열어 콘솔에서 fetch 에러를 직접 본 뒤,
//    `node server.js` 로 서버를 띄우고 http://localhost:8000 에서 다시 봐라.
// =============================================================

const form = document.getElementById("memo-form");
const input = document.getElementById("memo-input");
const list = document.getElementById("memo-list");
const count = document.getElementById("count");
const status = document.getElementById("status");

// ----------------------- 기존(0단계) -----------------------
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

// ----------------------- 새 과제 (1단계) -----------------------
//
// memos.json 에서 초기 메모 배열을 불러와 화면에 그린다.
// fetch 는 "비동기"다 — 결과가 바로 안 오고 나중에 온다. 그래서 async/await 를 쓴다.
//
// 흐름:
//   1) 로딩 중임을 status 에 표시 (예: "불러오는 중...")
//   2) const res = await fetch('./memos.json')
//   3) 실패 응답 방어: if (!res.ok) throw new Error(`HTTP ${res.status}`)
//   4) const memos = await res.json()   // JSON 문자열을 JS 배열로 변환
//   5) memos.forEach(text => list.append(createMemoItem(text)))
//   6) updateCount()
//   7) 성공했으면 status 비우기 (status.textContent = "")
//
// 에러 처리(try/catch):
//   - catch (err) 에서 console.error(err) 로 상세 로그
//   - status.textContent 에 사용자 친화 메시지
//     (예: "메모를 불러오지 못했습니다. server.js 를 켜고 http://localhost:8000 로 접속했나요?")
//
async function loadInitialMemos() {
  // TODO: 위 흐름대로 채워라.
}

// 첫 로드 시: 초기 데이터 불러오기
loadInitialMemos();
