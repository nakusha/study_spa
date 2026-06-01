// =============================================================
// 3단계 — 상태(state)와 렌더링 (골격)
//
// 규칙: 화면을 직접 만지지 마라. 오직 state만 바꾸고 render()가 그리게 한다.
//       state를 바꿀 땐 기존 걸 수정(push/splice 등) 말고 "새 값"을 만든다.
// =============================================================

const form = document.getElementById("memo-form");
const input = document.getElementById("memo-input");
const list = document.getElementById("memo-list");
const count = document.getElementById("count");
const filters = document.getElementById("filters");

// id 생성용. (5단계에서 nanoid 같은 라이브러리로 바꿔본다)
let nextId = 1;

// ---------------------- 상태 ----------------------
let state = {
  memos: [], // { id, text, done }
  filter: "all", // "all" | "active" | "done"
};

// 상태를 "새 객체로 교체"하고 다시 그린다. 이게 setState의 본질.
function setState(patch) {
  // TODO:
  //  state = { ...state, ...patch }   // 기존+변경분을 합친 새 객체
  //  render()
}

// ---------------------- 액션 ----------------------
// 모두 새 배열/새 객체를 만들어 setState 한다 (기존 배열을 직접 수정하지 않는다).

function addMemo(text) {
  // TODO: 새 메모 객체를 만들어 기존 배열 뒤에 붙인 "새 배열"로 교체
  //  const memo = { id: nextId++, text, done: false }
  //  setState({ memos: [...state.memos, memo] })
}

function deleteMemo(id) {
  // TODO: 해당 id를 뺀 "새 배열"
  //  setState({ memos: state.memos.filter(m => m.id !== id) })
}

function toggleMemo(id) {
  // TODO: 해당 id만 done을 뒤집은 "새 배열" (map + 새 객체)
  //  setState({ memos: state.memos.map(m => m.id === id ? { ...m, done: !m.done } : m) })
}

function setFilter(filter) {
  // TODO: setState({ filter })
}

// 현재 필터에 맞는 메모만 추려서 돌려준다 (state는 안 바꾼다 — 파생값).
function getVisibleMemos() {
  // TODO:
  //  if filter === "active" → done === false 인 것
  //  if filter === "done"   → done === true 인 것
  //  else                   → 전부
}

// ---------------------- 렌더 ----------------------
// state를 보고 화면을 "처음부터" 다시 그린다.
function render() {
  // TODO:
  //  1) 개수: count.textContent = `${state.memos.length}개`
  //  2) 필터 버튼 활성화: filters의 각 button에 대해
  //       btn.classList.toggle("filter--active", btn.dataset.filter === state.filter)
  //  3) 목록 비우기: list.innerHTML = ""  (통째로 다시 그리는 방식 — 일부러 비효율)
  //  4) const visible = getVisibleMemos()
  //  5) 비었으면 안내(<li class="empty">…)만 넣고 끝
  //  6) visible.forEach(memo => list.append(createMemoElement(memo)))
}

// 메모 하나 → li 요소. (textContent로 XSS 방지)
function createMemoElement(memo) {
  const li = document.createElement("li");
  li.className = "memo-item" + (memo.done ? " memo-item--done" : "");

  const text = document.createElement("span");
  text.className = "memo-item__text";
  text.textContent = memo.text;
  // 텍스트 클릭 → 완료 토글
  text.addEventListener("click", () => toggleMemo(memo.id));

  const del = document.createElement("button");
  del.className = "memo-item__delete";
  del.type = "button";
  del.textContent = "삭제";
  del.addEventListener("click", () => deleteMemo(memo.id));

  li.append(text, del);
  return li;
}

// ---------------------- 이벤트 → 액션 ----------------------
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addMemo(text);
  input.value = "";
  input.focus();
});

filters.addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-filter]");
  if (!btn) return;
  setFilter(btn.dataset.filter);
});

// 첫 렌더 (빈 상태)
render();
