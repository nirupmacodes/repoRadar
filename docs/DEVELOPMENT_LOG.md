# Development log

## 2026-11-25 — Milestone 1, Slice 1

- Established the local `main` branch and `feat/milestone-1-foundation` development branch.
- Scaffolded the React + Vite + TypeScript project and added Tailwind CSS design tokens.
- Added baseline lint, typecheck, test, and production-build scripts plus an app smoke test.
- Added README and initial product, roadmap, architecture, and development-log documentation.
- Verification: lint, typecheck, smoke test (1 passed), and production build passed; Vite dev server started successfully.
- Dependency audit during install reported 0 vulnerabilities.
- No GitHub remote or Netlify connection is configured; no push or deployment was attempted.
- Implementation commit: `1986c6a` (`chore: scaffold RepoRadar project foundation`).

## 2026-11-27 — Milestone 1, Slice 2

- Added a responsive RepoRadar site frame, section navigation, mobile menu, footer, and client-side home/not-found routes.
- Added the six-section discovery homepage structure with clear data-not-connected states and no sample repositories.
- Added accessibility affordances including skip navigation, keyboard dismissal, visible focus, and reduced-motion support.
- Added tests for homepage sections, disabled search state, mobile menu dismissal, and not-found routing.
- Verification: lint, typecheck, 4 tests, and production build passed.
- Implementation commit: `4b31ec4` (`feat: build responsive discovery homepage shell`).
- Refreshed the Milestone 1 progress report after implementation; documentation commit: `docs: refresh Milestone 1 progress report`.

## 2026-11-27 — Milestone 1, Slice 3

- Added an optional first-visit technology/domain picker, a direct skip path, returning-visitor detection, and edit controls. Visit state and selected interests are validated and saved in a versioned browser-local record; storage errors do not block discovery.
- Connected the homepage search to GitHub's public repository search endpoint using a typed/validated client, 350 ms debounce, abortable TanStack Query requests, and a short cache. The result preview shows up to five repositories and available rate-limit metadata.
- Added loading, short-query, empty-result, network/API, malformed-response, and rate-limit messaging without claiming the captured interests already personalize ranking.
- Verification: `npm run lint`, `npm run typecheck`, `npm run test` (3 files, 16 tests), and `npm run build` passed. `git diff --check` passed apart from one trailing blank line, fixed before commit. Browser visual verification was unavailable because the available port 5173 tab showed an older build and port 5174 could not be reached from Chrome.
- No Git remote is configured; no push or Netlify deployment was attempted. Advanced filters, ranking, details, issues, and saved repositories remain out of scope.
- Implementation commit: `3249803` (`feat: add local interests and GitHub search`).
- Focused test commit: `bb0c26f` (`test: cover RepoRadar search and interests`).
- Progress and project documentation are recorded in the third Slice 3 commit.

## 2026-11-27 — Milestone 2, Slice 1

- Replaced the empty trending, AI/emerging, and recent-project placeholders with live GitHub repository shelves. Trending uses an explicit current-star sort; AI uses an `artificial-intelligence` topic and a 30-day push cutoff; recent projects use the same push cutoff and updated sort.
- Replaced contribution-label examples with actionable GitHub issue searches for `good first issue`, `help wanted`, and `documentation`. In-app issue results remain in Milestone 3.
- Generalized repository-search options for per-shelf sort/order/count and added shared loading, empty, API/network error, retry, and result presentation.
- Verification: `npm run lint`, `npm run typecheck`, `npm run test` (3 files, 18 tests), `npm run build`, and `git diff --check` passed.
- Added `docs/MILESTONE_2_PROGRESS.md`; implementation and tests are ready for review before further discovery work.
