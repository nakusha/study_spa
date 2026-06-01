# Native SPA 공부 — 도구 없이 본질부터

프레임워크(React 등)와 번들러(Vite/webpack)가 **대신 해주던 일**을
직접 손으로 만들어보며 SPA의 본질을 이해하는 연습 저장소.

## 철학

> 매 단계마다, **더 편한 도구를 쓰기 전에 그게 없으면 얼마나 불편한지를 먼저 겪는다.**
> 불편함을 느껴야 도구의 존재 이유가 이해된다.

- 정답 코드를 먼저 보지 않는다. **골격 + 힌트**로 직접 짠다.
- 각 단계는 `왜.md`(무엇을/왜) + 작동하는 예제 한 쌍으로 남긴다.
- 코드만 쌓지 말고 **"여기서 프레임워크가 뭘 자동화해주는가"**를 회고로 남긴다.

## 개념 정리 — SPA vs Node.js (헷갈리지 말 것)

| 개념 | 도는 곳 | 역할 |
|------|--------|------|
| **SPA** | 브라우저 | HTML/CSS/JS로 화면 그리고, 새로고침 없이 화면 전환 |
| **Node.js** | 내 컴퓨터 / 서버 | 정적 파일 서빙, 백엔드 API, 빌드 도구 실행 |

- 둘은 **경쟁 관계가 아니라 다른 층(layer)**이다.
- "native로 SPA 만들기" = 브라우저에서 번들러 없이 직접 다뤄본다는 뜻.
- **npm 패키지**는 장소에 따라 다르다:
  - Node 안(서버/도구) → 자유롭게 사용 (`npm install` → `import`)
  - 브라우저 안 → 번들러 없이는 까다로움. CDN ESM / Import Maps로 직접 연결 (→ 5단계에서 체감)

## 로드맵

| 단계 | 폴더 | 배우는 것 | 도구 |
|------|------|----------|------|
| 0 | `00-dom-no-tools/` | JS로 DOM 직접 조작, 이벤트 | 브라우저만 |
| 1 | `01-fetch-and-server/` | `file://`에서 fetch 막힘 체감 → 정적 서버 도입 | + Node 한 줄 서버 |
| 2 | `02-routing/` | 해시 라우팅 → History API → 새로고침 404 체감 | 〃 |
| 3 | `03-state-render/` | 상태객체 + re-render 직접 구현 (가상 DOM 필요성 체감) | 〃 |
| 4 | `04-data-api/` | Node `http` 모듈로 작은 JSON API → fetch 연결 | + Node API |
| 5 | `05-npm-in-browser/` | Import Maps로 라이브러리 연결 (번들러의 일 체감) | 〃 |

> 현재 만들어진 단계: **0~5단계 전부**. 0단계부터 순서대로 진행하면 된다.

### 단계별 실행 요약
| 단계 | 서버 필요? | 실행 |
|------|-----------|------|
| 0 | ✕ | `open 00-dom-no-tools/index.html` |
| 1 | ○ | `cd 01-fetch-and-server && node server.js` → http://localhost:8000 |
| 2 | ○ | `cd 02-routing && node server.js` |
| 3 | ✕ | `open 03-state-render/index.html` |
| 4 | ○ | `cd 04-data-api && node server.js` |
| 5 | ○ (+인터넷) | `cd 05-npm-in-browser && node server.js` |

> 서버 단계는 모두 포트 **8000**을 쓴다. 한 번에 하나만 켜라(이전 건 Ctrl+C로 종료).

## 폴더 사용법

```
study_native_html/
├── 00-dom-no-tools/        ← 여기를 직접 채운다 (TODO + 힌트)
│   ├── 왜.md
│   ├── index.html
│   ├── style.css
│   └── app.js
└── _answers/
    └── 00-dom-no-tools/    ← 막히면 여기와 비교 (작동하는 정답)
```

## 0단계 실행법

Node도 서버도 필요 없다. 파일을 그냥 브라우저로 연다.

```
open 00-dom-no-tools/index.html
```

> macOS에서 `open <파일>`, 또는 Finder에서 더블클릭, 또는 브라우저에 드래그.
