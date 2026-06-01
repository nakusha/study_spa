// =============================================================
// 3단계 정답 — 상태(state)와 렌더링 (완성본)
// =============================================================

const form = document.getElementById("memo-form");
const input = document.getElementById("memo-input");
const list = document.getElementById("memo-list");
const count = document.getElementById("count");
const filters = document.getElementById("filters");

let nextId = 1;

let state = {
  memos: [],
  filter: "all",
};

// 상태를 새 객체로 교체하고 다시 그린다.
function setState(patch) {
  state = { ...state, ...patch };
  render();
}

// ---------------------- 액션 (전부 불변 갱신) ----------------------
function addMemo(text) {
  const memo = { id: nextId++, text, done: false };
  setState({ memos: [...state.memos, memo] });
}

function deleteMemo(id) {
  setState({ memos: state.memos.filter((m) => m.id !== id) });
}

function toggleMemo(id) {
  setState({
    memos: state.memos.map((m) => (m.id === id ? { ...m, done: !m.done } : m)),
  });
}

function setFilter(filter) {
  setState({ filter });
}

function getVisibleMemos() {
  if (state.filter === "active") return state.memos.filter((m) => !m.done);
  if (state.filter === "done") return state.memos.filter((m) => m.done);
  return state.memos;
}

// ---------------------- 렌더 ----------------------
function render() {
  count.textContent = `${state.memos.length}개`;

  filters.querySelectorAll("button[data-filter]").forEach((btn) => {
    btn.classList.toggle("filter--active", btn.dataset.filter === state.filter);
  });

  // 통째로 다시 그린다 (일부러 비효율 — 가상 DOM의 동기).
  list.innerHTML = "";

  const visible = getVisibleMemos();

  if (visible.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent =
      state.memos.length === 0 ? "메모가 없습니다." : "이 필터에 해당하는 메모가 없습니다.";
    list.append(empty);
    return;
  }

  visible.forEach((memo) => list.append(createMemoElement(memo)));
}

function createMemoElement(memo) {
  const li = document.createElement("li");
  li.className = "memo-item" + (memo.done ? " memo-item--done" : "");

  const text = document.createElement("span");
  text.className = "memo-item__text";
  text.textContent = memo.text;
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

render();
