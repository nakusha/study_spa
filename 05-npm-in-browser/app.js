// =============================================================
// 5단계 — npm 라이브러리를 브라우저에서 (module + import map)
//
// 이 파일은 이미 완성돼 있다. 너의 과제는 index.html 에 import map 을 넣는 것.
// import map 이 없으면 아래 import 줄에서 "module specifier" 에러가 난다.
// =============================================================

// bare specifier — 브라우저는 import map 없이는 이 이름을 풀지 못한다.
import confetti from "canvas-confetti";

const form = document.getElementById("memo-form");
const input = document.getElementById("memo-input");
const list = document.getElementById("memo-list");
const count = document.getElementById("count");

function updateCount() {
  count.textContent = `${list.children.length}개`;
}

function createMemoItem(text) {
  const li = document.createElement("li");
  li.className = "memo-item";

  const span = document.createElement("span");
  span.className = "memo-item__text";
  span.textContent = text;

  const del = document.createElement("button");
  del.className = "memo-item__delete";
  del.type = "button";
  del.textContent = "삭제";
  del.addEventListener("click", () => {
    li.remove();
    updateCount();
  });

  li.append(span, del);
  return li;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  list.append(createMemoItem(text));
  updateCount();

  // ← npm 라이브러리 사용! 번들러 없이, import map 만으로 동작한다.
  confetti({ particleCount: 80, spread: 60, origin: { y: 0.8 } });

  input.value = "";
  input.focus();
});

updateCount();
