# RepoRadar

RepoRadar is a personalized open-source discovery platform for developers who want to find repositories worth exploring and understand the signals behind contribution opportunities.

RepoRadar serves beginners, intermediate developers, and experienced developers. Browse without an account or tailor discovery with optional technology and interest preferences. Contribution labels and recent activity are clues, not guarantees that a repository is healthy or beginner-friendly.

## Current status

Milestone 1 implementation is complete except for Netlify deployment. The first Milestone 2 discovery slice is in progress: the responsive homepage now shows live GitHub repository shelves for popular, AI-topic, and recently pushed projects. Contribution labels link to live GitHub issue searches. Optional first-visit interests stay in this browser. In-app issue browsing, stack matching, repository details, and saved lists remain future work.

## Stack

- React and TypeScript with Vite
- Tailwind CSS
- React Router for client-side routing
- GitHub REST API for public repository search; unauthenticated search has strict rate limits
- TanStack Query for request cancellation and short-lived search caching
- Vitest and React Testing Library
- Netlify for hosting (deployment setup is not yet connected)

## Local setup

Requirements: Node.js 22.12 or later and npm.

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal. Available checks:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

No environment variables or GitHub token are required for public repository search. The app stores the visit marker and selected interests in browser `localStorage`; clearing site data resets the first-visit screen. Never add a personal access token to frontend code or commit a real `.env` file.

## Deployment

The intended host is Netlify. A production site, GitHub remote, and verified deployment URL have not yet been configured. The project builds to Vite's `dist` directory and will need an SPA fallback for direct navigation to client-side routes.

## Project notes

- [Product direction](docs/PRODUCT.md)
- [Milestone roadmap](docs/ROADMAP.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Milestone 1 progress report](docs/MILESTONE_1_PROGRESS.md)
- [Milestone 2 progress report](docs/MILESTONE_2_PROGRESS.md)
- [Development log](docs/DEVELOPMENT_LOG.md)
