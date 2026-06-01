// =============================================================
// 0단계 정답 — 도구 없이 DOM 직접 조작 (완성본)
//
// 골격(../../00-dom-no-tools/app.js)의 모든 TODO + 선택 과제(빈 상태)까지 채움.
// 먼저 직접 짜본 뒤에 비교용으로 볼 것.
// =============================================================

const form = document.getElementById('memo-form');
const input = document.getElementById('memo-input');
const list = document.getElementById('memo-list');
const count = document.getElementById('count');

// 메모가 0개일 때 보여줄 안내 문구 (선택 과제). 만들어두고 필요할 때 붙였다 뗀다.
const emptyMessage = document.createElement('p');
emptyMessage.className = 'empty';
emptyMessage.textContent = '메모가 없습니다. 위에서 추가해보세요.';

// -------------------------------------------------------------
// 개수 + 빈 상태를 화면에 반영한다.
// 지금은 "DOM에 실제로 박혀 있는 <li> 개수"를 진실의 원천으로 삼는다.
// (3단계에서는 이게 "데이터 배열"로 바뀐다)
// -------------------------------------------------------------
function updateCount() {
  const n = list.children.length;
  count.textContent = `${n}개`;

  // 빈 상태 토글: 0개면 안내 문구를 list 뒤에 붙이고, 있으면 뗀다.
  if (n === 0) {
    if (!emptyMessage.isConnected) {
      list.after(emptyMessage);
    }
  } else {
    emptyMessage.remove();
  }
}

// -------------------------------------------------------------
// 메모 텍스트 하나로 <li> 요소를 만들어 돌려준다.
// -------------------------------------------------------------
function createMemoItem(text) {
  const li = document.createElement('li');
  li.className = 'memo-item';

  const span = document.createElement('span');
  span.className = 'memo-item__text';
  // ⚠️ innerHTML 이 아니라 textContent — 사용자 입력을 코드로 실행하지 않기 위해(XSS 방지).
  span.textContent = text;

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'memo-item__delete';
  deleteBtn.type = 'button';
  deleteBtn.textContent = '삭제';

  // 이 항목의 삭제 버튼은 "자기 자신의 li"만 지운다.
  deleteBtn.addEventListener('click', () => {
    li.remove();
    updateCount();
  });

  li.append(span, deleteBtn);
  return li;
}

// -------------------------------------------------------------
// 폼 제출(추가)
// -------------------------------------------------------------
form.addEventListener('submit', (event) => {
  event.preventDefault(); // 새로고침 방지 — SPA의 기본기

  const text = input.value.trim();
  if (!text) return; // 빈 입력 무시

  const li = createMemoItem(text);
  list.append(li);
  updateCount();

  input.value = '';
  input.focus();
});

// 첫 로드 시 상태 반영 (지금은 0개 → 빈 안내 표시)
updateCount();
