# RepoRadar

RepoRadar is a public-source discovery app for developers who want to find open-source projects worth exploring and understand the signals behind contribution opportunities.

The first-contribution journey is a key product focus. RepoRadar will describe observable signals—such as contribution labels and recent activity—without treating any one signal as proof that a project is beginner-friendly.

## Current status

Milestone 1 is in progress. This repository currently contains the React, Vite, TypeScript, and Tailwind foundation. The responsive product shell and live GitHub search proof are planned for this milestone; discovery filters, repository details, issue discovery, and saved lists are later milestones.

## Stack

- React and TypeScript with Vite
- Tailwind CSS
- React Router for client-side routes (to be added with the application shell)
- GitHub REST API for public repository data (integration proof is planned in Milestone 1)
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

No environment variables or GitHub token are required for the planned public, unauthenticated GitHub API integration. Never add a personal access token to frontend code or commit a real `.env` file.

## Deployment

The intended host is Netlify. A production site, GitHub remote, and verified deployment URL have not yet been configured. The project will use Vite's `dist` output and needs an SPA fallback for direct navigation after routes are added.

## Project notes

- [Product direction](docs/PRODUCT.md)
- [Milestone roadmap](docs/ROADMAP.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Development log](docs/DEVELOPMENT_LOG.md)
