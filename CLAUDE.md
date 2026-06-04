# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

A **teaching repository** (Korean-language) for learning to build a SPA from first
principles — no framework (React), no bundler (Vite/webpack). The whole point is to
hand-build the things those tools normally automate, after first *feeling the pain*
of not having them. There are **no npm dependencies and no `package.json`**: every
`server.js` uses only Node built-ins (`http`, `fs`, `path`).

The guiding philosophy (from `README.md`): each step makes the learner experience the
inconvenience *before* introducing the tool that removes it. Code is not the
deliverable — the `왜.md` ("why") write-up and the retrospective are.

## Running the steps

There is no build, no lint, no test runner. You run each step directly.

| Step | Server needed? | Run |
|------|----------------|-----|
| `00-dom-no-tools/` | no | `open 00-dom-no-tools/index.html` |
| `01-fetch-and-server/` | yes | `cd 01-fetch-and-server && node server.js` → http://localhost:8000 |
| `02-routing/` | yes | `cd 02-routing && node server.js` |
| `03-state-render/` | no | `open 03-state-render/index.html` |
| `04-data-api/` | yes | `cd 04-data-api && node server.js` |
| `05-npm-in-browser/` | yes (+ internet) | `cd 05-npm-in-browser && node server.js` |

- **Every server uses port 8000.** Run only one at a time (Ctrl+C the previous one).
- Steps 1, 2, 4, 5 *must* be opened via `http://localhost:8000`, not `file://` —
  experiencing the `file://` failure is itself part of step 1's lesson.

## Repository structure

The repo is a **parallel skeleton/answer pair**:

```
NN-step-name/          ← the learner fills this in (TODOs + hints)
  왜.md                ← "why": what to build, why, and a retrospective prompt at the end
  index.html, style.css, app.js   (+ server.js, memos.json for server steps)
_answers/NN-step-name/ ← working solution to compare against
  (same files) + 회고.md   ← model-answer retrospective for that step
```

- Skeleton `app.js`/`server.js` files contain `TODO` markers; the learner implements
  only the *new concept* of each step (earlier-step boilerplate is pre-filled).
- `_answers/` holds complete, heavily-commented working versions. When editing an
  answer, keep the dense Korean teaching comments — they are the product.
- `_answers/*/회고.md` are model retrospectives that answer the `## 회고` questions at
  the bottom of each step's `왜.md`, including a "what does the framework automate
  here" comparison table. If you change a step's concept, keep its `회고.md` in sync.

## The learning arc (why the steps are ordered this way)

Each step deliberately surfaces a limitation that the next concept resolves:

- **0 — DOM by hand:** imperative `createElement`/`append`/`remove`; count is derived
  from `list.children.length` (the DOM *is* the source of truth). The pain of
  hand-syncing the DOM motivates step 3.
- **1 — fetch + static server:** `file://` has a `null` origin so `fetch` is blocked;
  this is why a static server exists. `server.js` = read request → find file → set
  `Content-Type` → respond.
- **2 — routing:** History API (`pushState` + intercept link clicks with
  `preventDefault` + `popstate`). Refreshing `/about` 404s because the server has no
  such file → the fix is **SPA fallback** (serve `index.html` for extensionless
  paths). The fallback lives in `02-routing/server.js`.
- **3 — state & render:** single source of truth moves from the DOM to a `state`
  object; `setState` does immutable updates and calls `render()`, which rebuilds the
  whole list every time. That full-rebuild waste is the motivation for the Virtual DOM.
- **4 — JSON API:** `server.js` branches on `pathname.startsWith("/api/")` vs static
  files, reads POST bodies via `req.on("data"/"end")`, persists to `memos.json` with
  `fs`. Front-end re-fetches the whole list after each mutation (server is truth).
- **5 — npm in the browser:** a bare specifier (`import x from "canvas-confetti"`)
  fails because the browser can't resolve names. The fix is an **import map** in
  `index.html` `<head>` mapping the name to an ESM CDN URL — the one job a bundler
  normally does. The step's TODO is the import map (the `app.js` is already complete).

The server steps (1, 2, 4, 5) each have their own `server.js`; they are similar but
diverge by step (2 adds SPA fallback, 4 adds the `/api/*` JSON layer). They are not
shared — edit the one in the step you are working on.

## Conventions

- Korean is the language of all docs, comments, and UI strings. Match it.
- `textContent` (never `innerHTML`) for user-supplied text — XSS avoidance is taught
  explicitly in step 0.
- Keep solutions dependency-free and built on Node/browser built-ins; introducing a
  framework or bundler would defeat the repo's purpose.
- Commit message format is conventional commits (`feat:`, `fix:`, `chore:`, …).
