# Product direction

## Goal

Help developers discover, evaluate, and organize public open-source repositories and contribution opportunities. RepoRadar should make it easier to decide whether a project is relevant, active enough to explore, and has issues a developer might reasonably investigate.

## Target user

Developers across experience levels, with extra attention to people looking for an understandable first contribution. The product will show the evidence behind contribution guidance and avoid presenting “beginner-friendly” as a guarantee.

## MVP scope

- Search, filter, sort, and paginate public repositories.
- Inspect repository metadata and open issues.
- Show transparent repository and contribution signals.
- Save repositories locally and organize the saved list.
- Provide an accessible, responsive web experience.

## Non-goals

The MVP does not include accounts, authentication, cloud-synced lists, a custom backend or database, AI recommendations, social features, issue assignment, pull-request creation, complex shared collections, or GitHub page scraping.

## Product decisions

- Use documented public GitHub APIs and treat unauthenticated rate limits as a product constraint.
- Explain observable signals and their limitations; do not infer project health from one metric.
- Keep saved repositories and preferences in the browser when those later-milestone features are implemented.
- Deliver and review one milestone at a time.
