# Architecture

## Current foundation

- Vite serves and builds a React + TypeScript single-page application.
- Tailwind CSS provides utility styling; CSS custom properties define shared design tokens.
- Tests use Vitest with a JSDOM environment and React Testing Library.
- There is no backend, database, authentication, or persistence layer.

## Planned application structure

- Keep route-level pages and presentational components separate.
- Keep GitHub request construction and response validation in a small typed API module, outside presentation components.
- Use TanStack Query for remote server state, caching, and request deduplication when repository search is introduced.
- Add Zustand only if a shared client-state need becomes concrete.
- Use localStorage only for later saved-repository and preference features.

## GitHub data flow

The browser will call documented public GitHub REST API endpoints without a personal token. Search input will be debounced; obsolete requests will be cancellable where supported. The UI will surface loading, empty, network, malformed-response, and rate-limit states, including relevant response headers when available. Avoid per-result detail requests.

## Hosting

Netlify is the intended static host. Vite publishes `dist`; client-side routes require an SPA fallback. The current repository has no remote or connected Netlify site, so production deployment is not configured or verified.
