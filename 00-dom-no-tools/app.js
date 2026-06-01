// =============================================================
// 0단계 — 도구 없이 DOM 직접 조작 (골격)
//
// 목표: JS로 화면(DOM)을 직접 읽고 바꿔본다.
// 규칙: 정답을 먼저 보지 말 것. TODO를 힌트만 보고 직접 채워라.
//       막히면 ../_answers/00-dom-no-tools/app.js 와 비교.
// =============================================================

// 1) 필요한 요소를 화면에서 "찾아온다".
//    힌트: document.getElementById('memo-form') 처럼.
const form = document.getElementById("memo-form");
const input = document.getElementById("memo-input");
const list = document.getElementById("memo-list");
const count = document.getElementById("count");

// -------------------------------------------------------------
// 도우미: 메모 개수를 화면에 다시 그린다.
// 지금은 list 안의 <li> 개수를 세서 표시한다.
// (※ 나중에 3단계에서는 "데이터 배열의 길이"로 바뀐다 — 그 차이를 기억해둬라)
// -------------------------------------------------------------
function updateCount() {
  // TODO(4): list.children.length 를 이용해 count.textContent 를 "N개" 로 바꿔라.
}

// -------------------------------------------------------------
// 도우미: 메모 텍스트 하나를 받아 <li> 요소를 만들어 돌려준다.
// 만들 구조 (style.css 의 클래스명과 맞춰야 스타일이 먹는다):
//
//   <li class="memo-item">
//     <span class="memo-item__text">여기에 메모 내용</span>
//     <button class="memo-item__delete" type="button">삭제</button>
//   </li>
// -------------------------------------------------------------
function createMemoItem(text) {
  // 힌트: document.createElement('li'), el.className = '...', el.textContent = ...
  //
  // ⚠️ 보안 포인트: el.innerHTML = text  로 하면 사용자가 <img onerror=...> 같은
  //    걸 넣었을 때 실행될 수 있다(XSS). 반드시 textContent 를 써라.

  // TODO(1-a): li 요소 만들기 (class="memo-item")

  // TODO(1-b): span 요소 만들기 (class="memo-item__text"), textContent 에 text 넣기

  // TODO(1-c): button 요소 만들기 (class="memo-item__delete", type="button", 글자 "삭제")

  // TODO(3): button 의 click 이벤트에서 이 li 를 화면에서 지우기.
  //          힌트: deleteBtn.addEventListener('click', () => { li.remove(); updateCount(); })

  // TODO(1-d): li 안에 span 과 button 을 넣기 (li.append(span, deleteBtn))

  // TODO(1-e): 완성된 li 를 return
}

// -------------------------------------------------------------
// 폼 제출(추가) 처리
// -------------------------------------------------------------
form.addEventListener("submit", (event) => {
  // 폼은 기본적으로 제출되면 페이지를 새로고침한다. SPA에서는 그걸 막아야 한다.
  // 힌트: event.preventDefault();
  event.preventDefault();

  // 입력값을 가져오고 앞뒤 공백을 제거한다.
  const text = input.value.trim();

  // TODO(2): 빈 입력이면 아무것도 하지 말고 함수 종료 (early return)
  //          힌트: if (!text) return;

  // TODO(1-f): createMemoItem(text) 로 li 를 만들어 list 에 추가 (list.append(li))

  // TODO(4): 개수 갱신 (updateCount())

  // 입력창 비우고 다시 포커스 (사용성)
  input.value = "";
  input.focus();
});

// 처음 로드됐을 때 개수 한번 맞춰주기
updateCount();
