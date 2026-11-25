# Roadmap

Milestone status reflects implemented and verified work only.

## Milestone 1 — Foundation, product shell, and first live deployment

**Status: In progress**

- [x] Inspect the repository before implementation.
- [x] Establish the React, Vite, and TypeScript project foundation.
- [x] Configure Tailwind CSS and design tokens.
- [ ] Add routed responsive application shell and navigation.
- [ ] Add typed GitHub API client and one live repository search preview.
- [ ] Handle loading, empty, network-error, and rate-limit states.
- [x] Create and maintain the project documentation set.
- [ ] Configure Netlify SPA deployment from `main` and verify production.

**Acceptance:** Install and documented development command work; build and type checks pass; desktop/mobile layout is usable; live public repository search works; request and error states are clear; no secrets are committed; Netlify production deployment and route refresh work; README setup is accurate.

## Milestone 2 — Repository discovery experience

**Status: Not started**

Implement useful search, language/topic/star/update filters, supported sorting and pagination, shareable URL state, reusable repository cards, request caching, and accessible responsive states.

**Acceptance:** Debounced search, correct filter reset and URL/back-forward behavior, reliable pagination, resilient cards, focused tests, and passing build/type checks.

## Milestone 3 — Contribution discovery and repository evaluation

**Status: Not started**

Add repository detail routes, metadata, open issues and contribution-label filters, pull-request exclusion, and transparent contribution signals with their limitations.

**Acceptance:** Detail routes survive refresh, correct repository data and issue filters are shown, pull requests are excluded, missing metadata is safe, signals are explainable, and focused tests/build/type checks pass.

## Milestone 4 — Saved workspace, product polish, and release

**Status: Not started**

Add versioned local saved repositories and preferences, a Saved page, deterministic preference matching, accessibility/responsive review, final documentation, and verified production release.

**Acceptance:** Saved data and preferences persist safely and predictably, the full experience works on phone/tablet/desktop, docs match the shipped product, checks pass, and the `main` production deployment is verified.
