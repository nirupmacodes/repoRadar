# Architecture

## Current foundation

- Vite builds and serves a React + TypeScript single-page application.
- `src/main.tsx` mounts the app under React Router; `src/App.tsx` composes the site header, route switch, and footer.
- `src/pages/HomePage.tsx` lays out the six planned discovery sections. Repository search and data panels are intentionally disabled or explanatory until GitHub integration is built.
- `src/pages/NotFoundPage.tsx` provides a client-side not-found route.
- `src/components/SiteHeader.tsx` contains the brand, section navigation, and keyboard-operable mobile menu; `SiteFooter.tsx` provides the compact footer.
- `src/index.css` imports Tailwind CSS and defines design tokens, layout styles, responsive breakpoints, and focus/reduced-motion handling.
- `vite.config.ts` configures the React and Tailwind Vite plugins and Vitest's JSDOM setup.
- Vitest and React Testing Library cover homepage sections, the honest disabled search state, mobile navigation dismissal, and the not-found route.
- No GitHub API client, query cache, preference persistence, backend, authentication, or deployment configuration is implemented yet.

## Planned application structure

- Keep the responsive app shell and homepage sections separate from data-fetching code.
- Extend the current React Router setup as future pages and detail routes are introduced.
- Keep GitHub request construction, response validation, and rate-limit handling in a typed API module outside presentation components.
- Use TanStack Query for remote server state, caching, and request deduplication when API discovery is introduced.
- Add Zustand only if a concrete shared client-state need emerges.
- Keep optional personalization and saved workspace data in browser storage; do not add a server or cloud sync for the MVP.

## Homepage and discovery model

The homepage shell supports unpersonalized exploration without registration. Its sections are: hero/search and technology personalization; trending repositories; AI and emerging technology; contribution opportunities; technology/framework exploration; and recently updated or emerging projects. Search is intentionally disabled and the repository panels explain that data is not connected yet; no example repositories or ranking claims are fabricated.

Keep discovery categories distinct. Search and ranking should be grounded in current, observable GitHub fields such as repository language, topics, stars, update timestamps, and actual issue labels. Explain what made an item appear. Do not infer historical growth from a current snapshot, treat stars as a complete ranking, or describe a repository as healthy or beginner-friendly based on a single signal.

AI discovery means finding repositories about AI and adjacent technologies using metadata and search. It does not mean generating recommendations or summaries with AI.

## GitHub data flow

The planned browser integration will call documented public GitHub REST API endpoints without a personal token. Search input will be debounced; obsolete requests will be cancelled where supported. The UI will handle loading, empty results, network failures, malformed responses, `404`, and rate-limit responses, and expose relevant rate-limit headers when available. Avoid per-result detail requests. These behaviors are planned; no GitHub request is implemented in the current foundation.

## Hosting

Netlify is the intended static host. Vite publishes `dist`; client-side routes require an SPA fallback. This repository currently has no Git remote, Netlify site configuration, verified deployment, or live URL.
