// =============================================================
// 2단계 정답 — History API 라우터 (완성본)
// =============================================================

const view = document.getElementById("view");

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

function highlightNav(path) {
  document.querySelectorAll(".nav a").forEach((a) => {
    a.classList.toggle("nav--active", a.getAttribute("href") === path);
  });
}

function render() {
  const path = location.pathname;
  const page = routes[path] || notFound;
  view.innerHTML = page();
  highlightNav(path);
}

function navigate(path) {
  // 페이지 이동/새로고침 없이 주소창만 바꾼다. 브라우저 히스토리에 한 칸 쌓인다.
  history.pushState(null, "", path);
  render();
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-link]");
  if (!link) return;
  // 이게 없으면 브라우저가 진짜로 그 주소로 GET 요청을 보내(=전체 새로고침) SPA가 깨진다.
  event.preventDefault();
  navigate(link.getAttribute("href"));
});

// 뒤로/앞으로: 주소는 브라우저가 이미 바꿨으니 화면만 다시 그린다.
window.addEventListener("popstate", () => {
  render();
});

// 첫 진입 렌더
render();
