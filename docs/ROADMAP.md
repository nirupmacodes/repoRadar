# Roadmap

Milestone status reflects implemented and verified work only. A checked item is complete; unchecked work remains outstanding.

## Milestone 1 — Foundation

**Status: In progress**

- [x] Establish the React, Vite, and TypeScript project foundation.
- [x] Configure Tailwind CSS and initial design tokens.
- [x] Build the responsive application shell and navigation, including a client-side home route and not-found state.
- [x] Establish the universal discovery homepage structure: hero, trending, AI/emerging, contribution opportunities, technology exploration, and recently updated projects.
- [x] Add a typed GitHub API client and initial live repository search integration.
- [x] Handle loading, empty, network-error, malformed-response, and rate-limit states.
- [x] Offer optional first-visit technology/domain interests with a skip path and browser-local visit/preferences storage.
- [x] Create and maintain the project documentation set.
- [ ] Configure Netlify SPA deployment from `main` and verify production.

**Acceptance:** The documented local setup works; lint, typecheck, tests, and build pass; the responsive shell and homepage structure work across screen sizes; at least one real public GitHub search works with understandable loading, empty, and error states; no secrets are committed; production deployment and client-route refresh are verified; README setup is accurate.

## Milestone 2 — Discovery Engine

**Status: In progress**

- [x] Show live GitHub repository shelves for popular, AI-topic, and recently pushed projects; link contribution labels to live GitHub issue searches.
- [ ] Add in-app contribution-opportunity issue results and stack-matching discovery.
- Add technology-based discovery and search, filters, sorting, and pagination.
- Expand optional personalization inputs for experience level and discovery preferences; technology/domain interests are captured in Milestone 1.
- Keep discovery usable without preferences; experience level never restricts results.
- Apply locally stored interests to discovery; explain ranking with observable repository data and never imply unsupported historical growth.

**Acceptance:** Search and filters are debounced and URL behavior is sensible; category/ranking signals are transparent and distinguishable; personalization is optional and local; no unsupported health, growth, or beginner-friendly claims are made; focused tests, typecheck, and build pass.

## Milestone 3 — Contribution Intelligence

**Status: Not started**

- Add repository detail routes and metadata.
- Discover open issues and support `good first issue` and `help wanted` opportunities.
- Exclude pull requests from issue results.
- Show transparent contribution signals and explain their limitations.

**Acceptance:** Detail routes survive refresh; repository and issue data correspond to the selected project; labels are shown as signals rather than guarantees; missing metadata is handled safely; focused tests, typecheck, and build pass.

## Milestone 4 — Personal Workspace and Release

**Status: Not started**

- Add saved repositories and a personal workspace.
- Harden local persistence for preferences and saved repositories.
- Use preferences to personalize discovery deterministically and explain actual matches.
- Refine accessibility and responsive behavior, documentation, and production readiness.
- Verify the production release from `main`.

**Acceptance:** Saved items and preferences persist safely and predictably; preference matches are explainable; the complete experience works on phone, tablet, and desktop; docs match shipped behavior; checks pass; and the production deployment is verified.
