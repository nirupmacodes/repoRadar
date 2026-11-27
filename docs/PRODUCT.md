# Product direction

## Goal

RepoRadar is a personalized open-source discovery platform that helps developers find repositories worth exploring, understand why they appear, and locate meaningful contribution opportunities. Discovery works without registration; an optional, skippable first-visit interest picker offers a starting point without blocking access to the app.

## Audience

RepoRadar serves developers at every experience level:

- Beginners looking for a first open-source contribution.
- Intermediate developers seeking relevant projects and meaningful issues.
- Experienced developers exploring emerging technologies and technically interesting repositories.

Experience level is an optional personalization preference. It must never restrict repository discovery or be presented as a guarantee of contribution difficulty.

## Core experience

Users can explore repositories without personalization, or optionally tailor discovery using their technologies and interests. Personalization should improve relevance while keeping the underlying signals visible. Users must be able to browse without an account.

The intended homepage hierarchy is:

1. **Hero:** repository search and an optional way to personalize by technology.
2. **Trending open-source repositories.**
3. **AI and emerging technology discovery.**
4. **Contribution opportunities**, including observable labels such as `good first issue` and `help wanted`.
5. **Explore by technology and framework.**
6. **Recently updated and emerging projects.**

These are distinct discovery paths, not one list ordered only by GitHub stars.

## Personalization

Personalization is optional. The first-visit picker currently captures technologies and domains such as AI, DevTools, or WebRTC. The visit marker and selected interests use versioned browser `localStorage`; no account or cloud sync is part of the MVP. Users can skip setup or edit interests later. Selected interests are captured for future personalization but do not currently change GitHub search ranking. Experience level may be a later preference signal, never a gate.

## Discovery categories and evidence

- **Trending:** rank using disclosed, current repository signals. Do not imply historical growth when historical measurements are unavailable.
- **Contribution opportunities:** surface open issues and their actual labels; a label is a clue, not proof that an issue is easy or suitable.
- **Matching your stack:** explain matches using selected languages, frameworks, or topics that are actually present in the repository data.
- **Emerging projects:** use explicit, observable criteria such as recent updates or technology topics. Do not fabricate adoption or growth trends.
- **AI discovery:** help users explore repositories about AI and related technologies through repository metadata and search. Do not present this as AI-generated recommendations.

Ranking must remain explainable and must not invent project health, historical growth, or beginner-friendliness. No single star count or label proves that a project is healthy, relevant, or easy to contribute to.

## MVP scope

- Discover public repositories through search, useful filters, sorting, and pagination.
- Explore separate trending, technology, AI/emerging, and contribution-opportunity paths.
- Inspect repository metadata and open contribution issues.
- Show transparent repository and contribution signals.
- Save repositories and preferences locally.
- Provide an accessible, responsive web experience.

## Non-goals

The MVP does not include authentication, a custom backend or database, AI-generated recommendations or summaries, cloud synchronization, social networking, issue assignment, pull-request creation, complex shared collections, or GitHub page scraping. Use documented GitHub APIs.

## Product and technical decisions

- Use documented public GitHub APIs and treat unauthenticated rate limits as a product constraint.
- Keep unpersonalized exploration available without registration; let people skip the optional first-visit setup.
- Keep optional preferences local to the browser.
- Explain observable signals and their limitations; do not infer project health from one metric.
- Build and review one milestone at a time, without marking future work complete.
