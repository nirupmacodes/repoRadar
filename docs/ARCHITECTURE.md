# Architecture

## Current foundation

- Vite builds and serves a React + TypeScript single-page application.
- `src/main.tsx` mounts the app under React Router; `src/App.tsx` composes the site header, route switch, and footer.
- `src/pages/HomePage.tsx` lays out the six planned discovery sections and hosts live repository search and an optional interest summary.
- `src/pages/InterestSetupPage.tsx` provides a first-visit interest picker with a skip path and an edit mode for returning visitors.
- `src/lib/preferences.ts` validates and stores a versioned interest/visit record in `localStorage`; failures do not block browsing.
- `src/lib/github.ts` builds public repository search requests, validates response shapes, maps result fields, and reports rate-limit metadata.
- `src/hooks/useRepositorySearch.ts` debounces search input and uses TanStack Query's request signal for cancellation and caching.
- `src/lib/queryClient.ts` configures a shared short-lived query cache without automatic retries that could consume GitHub's limited search quota.
- `src/pages/NotFoundPage.tsx` provides a client-side not-found route.
- `src/components/SiteHeader.tsx` contains the brand, section navigation, and keyboard-operable mobile menu; `SiteFooter.tsx` provides the compact footer.
- `src/index.css` imports Tailwind CSS and defines design tokens, layout styles, responsive breakpoints, and focus/reduced-motion handling.
- `vite.config.ts` configures the React and Tailwind Vite plugins and Vitest's JSDOM setup.
- Vitest and React Testing Library cover first-visit setup, skip/save persistence, returning-visitor routing, live search rendering, API validation, mobile navigation dismissal, and the not-found route.
- There is no backend, authentication, or deployment configuration.

## Planned application structure

- Keep the responsive app shell and homepage sections separate from data-fetching code.
- Extend the current React Router setup as future pages and detail routes are introduced.
- Keep GitHub request construction, response validation, and rate-limit handling in a typed API module outside presentation components.
- Use TanStack Query for remote server state, caching, cancellation, and request deduplication.
- Add Zustand only if a concrete shared client-state need emerges.
- Keep optional personalization and saved workspace data in browser storage; do not add a server or cloud sync for the MVP.

## Homepage and discovery model

The homepage supports unpersonalized exploration without registration. First-time visitors can optionally save technology/domain interests or skip directly to discovery; returning visitors can edit interests. A versioned browser `localStorage` record recognizes the returning browser without creating an account. Interests are collected now but do not yet personalize search ranking. The homepage sections are: hero/search and technology personalization; trending repositories; AI and emerging technology; contribution opportunities; technology/framework exploration; and recently updated or emerging projects. Only repository search is connected; other panels remain explanatory and contain no fabricated data.

Keep discovery categories distinct. Search and ranking should be grounded in current, observable GitHub fields such as repository language, topics, stars, update timestamps, and actual issue labels. Explain what made an item appear. Do not infer historical growth from a current snapshot, treat stars as a complete ranking, or describe a repository as healthy or beginner-friendly based on a single signal.

AI discovery means finding repositories about AI and adjacent technologies using metadata and search. It does not mean generating recommendations or summaries with AI.

## GitHub data flow

The browser integration calls GitHub's public repository search endpoint without a personal token. Search input is debounced, obsolete requests are cancelled where supported, and TanStack Query caches each search briefly. The UI handles loading, empty results, network failures, malformed responses, `404`, and rate-limit responses, and shows remaining quota/reset metadata when GitHub provides it. The proof displays up to five repositories and does not issue per-result detail requests. Advanced categories and filters remain future work.

## Hosting

Netlify is the intended static host. Vite publishes `dist`; client-side routes require an SPA fallback. This repository currently has no Git remote, Netlify site configuration, verified deployment, or live URL.
