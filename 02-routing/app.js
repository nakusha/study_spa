// =============================================================
// 2단계 — History API 라우터 (골격)
//
// 각 화면을 그리는 함수(routes)는 채워뒀다. 너의 과제는 "라우터 본체"다:
//   - navigate(path): 주소를 바꾸고 화면을 다시 그린다
//   - render():       현재 주소(location.pathname)에 맞는 화면을 그린다
//   - 링크 클릭 가로채기 / popstate(뒤로가기) 처리 / 첫 렌더
// =============================================================

const view = document.getElementById("view");

// 경로 → "그 화면의 HTML 문자열을 돌려주는 함수" 매핑.
// (여기서는 정적 텍스트라 문자열로 충분하다. textContent가 아니라 innerHTML을
//  쓰는 이유: 우리가 직접 쓴 신뢰된 마크업이고 사용자 입력이 안 섞이기 때문.)
const routes = {
  "/": () => `
    <h2>홈</h2>
    <p>새로고침 없이 화면이 바뀐다. 위 메뉴를 눌러보고, 주소창을 지켜봐라.</p>
  `,
  "/about": () => `
    <h2>소개</h2>
    <p class="muted">이 앱은 프레임워크 없이 History API로만 만든 SPA 라우터다.</p>
    <p>지금 <strong>/about</strong> 에서 새로고침(F5)을 눌러봐라. 무슨 일이 생기나?</p>
  `,
  "/stats": () => `
    <h2>통계</h2>
    <p>현재 시각 기준 페이지 방문 데모.</p>
    <p class="muted">(4단계에서 진짜 서버 데이터로 채운다)</p>
  `,
};

const notFound = () => `<h2>404</h2><p class="muted">그런 화면은 없다.</p>`;

// 활성 메뉴 표시
function highlightNav(path) {
  document.querySelectorAll(".nav a").forEach((a) => {
    a.classList.toggle("nav--active", a.getAttribute("href") === path);
  });
}

// -------------------- 여기부터 너의 과제 --------------------

// 현재 location.pathname 에 맞는 화면을 view 에 그린다.
function render() {
  // TODO:
  //  1) const path = location.pathname
  //  2) const page = routes[path] || notFound
  //  3) view.innerHTML = page()
  //  4) highlightNav(path)
  const path = location.pathname;
  const page = routes[path] || notFound;

  view.innerHTML = page();
  highlightNav(path);
}

// path 로 이동: 주소창을 바꾸고(history.pushState) 화면을 다시 그린다.
function navigate(path) {
  // TODO:
  //  1) history.pushState(null, "", path)   // 페이지 이동 없이 주소만 바뀜
  //  2) render()

  history.pushState(null, "", path);
  render();
}

// 링크 클릭 가로채기: data-link 가 붙은 <a> 클릭 시 서버로 안 보내고 navigate() 호출.
document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-link]");
  if (!link) return;

  // TODO:
  //  1) event.preventDefault()   // 이게 없으면 브라우저가 진짜로 그 주소로 이동(새로고침)해버린다
  //  2) navigate(link.getAttribute("href"))
  event.preventDefault();
  navigate(link.getAttribute("href"));
});

// 뒤로/앞으로 가기: 주소는 브라우저가 바꿔주므로 화면만 다시 그리면 된다.
window.addEventListener("popstate", () => {
  // TODO: render()
  render();
});

// 첫 진입 시 현재 주소에 맞는 화면 렌더
// TODO: render()
render();
