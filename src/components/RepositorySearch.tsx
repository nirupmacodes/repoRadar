import { useState, type FormEvent } from 'react'
import { GitHubApiError, type GitHubRepository, type GitHubRateLimit } from '../lib/github'
import { useRepositorySearch } from '../hooks/useRepositorySearch'

function SearchGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 4.2 4.2" />
    </svg>
  )
}

function formatNumber(value: number): string {
  return new Intl.NumberFormat(undefined, { notation: 'compact', maximumFractionDigits: 1 }).format(value)
}

function formatDate(value: string): string | null {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return null

  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(date)
}

export function RateLimitNote({ rateLimit }: { rateLimit: GitHubRateLimit }) {
  if (rateLimit.remaining === null) return null

  return (
    <p className="rate-limit-note">
      GitHub search requests remaining: <strong>{rateLimit.remaining}</strong>
      {rateLimit.resetAt && (
        <> · resets around {new Intl.DateTimeFormat(undefined, { timeStyle: 'short' }).format(new Date(rateLimit.resetAt))}</>
      )}
    </p>
  )
}

export function RepositoryCard({ repository }: { repository: GitHubRepository }) {
  const updatedDate = formatDate(repository.updatedAt)

  return (
    <article className="repository-result">
      <div className="repository-result__topline">
        <span className="repository-result__owner">{repository.fullName.split('/')[0]}</span>
        {repository.language && <span className="repository-result__language">{repository.language}</span>}
      </div>
      <h3>
        <a href={repository.url} target="_blank" rel="noreferrer">
          {repository.fullName}
          <span className="visually-hidden"> (opens on GitHub)</span>
        </a>
      </h3>
      <p className="repository-result__description">
        {repository.description || 'No description provided by the repository.'}
      </p>
      {repository.topics.length > 0 && (
        <ul className="repository-result__topics" aria-label="Repository topics">
          {repository.topics.slice(0, 3).map((topic) => <li key={topic}>{topic}</li>)}
        </ul>
      )}
      <div className="repository-result__meta" aria-label="Repository details">
        <span><span aria-hidden="true">★</span> {formatNumber(repository.stars)} stars</span>
        <span><span aria-hidden="true">⑂</span> {formatNumber(repository.forks)} forks</span>
        <span>{formatNumber(repository.openIssues)} open issues</span>
        {updatedDate && <span>Updated {updatedDate}</span>}
      </div>
    </article>
  )
}

function SearchResults({
  query,
  debouncedText,
  isDebouncing,
  search,
}: ReturnType<typeof useRepositorySearch> & { query: string }) {
  if (query.length === 0) return null

  if (query.length < 2) {
    return (
      <div className="search-feedback" role="status">
        Enter at least two characters to search GitHub.
      </div>
    )
  }

  if (isDebouncing || debouncedText !== query) {
    return (
      <div className="search-feedback" role="status">
        Waiting for you to finish typing…
      </div>
    )
  }

  if (search.isPending || search.isFetching) {
    return (
      <div className="search-feedback" role="status" aria-live="polite">
        <span className="loading-indicator" aria-hidden="true" />
        Searching public repositories…
      </div>
    )
  }

  if (search.isError) {
    const error = search.error
    const message = error instanceof GitHubApiError
      ? error.message
      : 'Something went wrong while searching GitHub. Please try again.'
    const resetAt = error instanceof GitHubApiError ? error.rateLimit.resetAt : null

    return (
      <div className="search-feedback search-feedback--error" role="alert">
        <strong>{error instanceof GitHubApiError && error.kind === 'rate-limit' ? 'Search limit reached' : 'Search is unavailable'}</strong>
        <span>{message}</span>
        {resetAt && (
          <span>GitHub reports a reset around {new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(resetAt))}.</span>
        )}
      </div>
    )
  }

  if (!search.data || search.data.items.length === 0) {
    return (
      <div className="search-feedback" role="status">
        No public repositories matched “{query}”. Try a broader search term.
      </div>
    )
  }

  return (
    <section className="search-results" aria-labelledby="search-results-title" aria-live="polite">
      <div className="search-results__heading">
        <div>
          <p className="search-results__eyebrow">Search results</p>
          <h2 id="search-results-title">
            {formatNumber(search.data.totalCount)} public repositories for “{query}”
          </h2>
        </div>
        <span>Showing {search.data.items.length}</span>
      </div>
      {search.data.incompleteResults && (
        <p className="search-results__incomplete" role="status">
          GitHub marked these results as incomplete; more matches may exist.
        </p>
      )}
      <div className="repository-results">
        {search.data.items.map((repository) => (
          <RepositoryCard key={repository.id} repository={repository} />
        ))}
      </div>
      <RateLimitNote rateLimit={search.data.rateLimit} />
    </section>
  )
}

export function RepositorySearch() {
  const [query, setQuery] = useState('')
  const [submittedText, setSubmittedText] = useState('')
  const searchState = useRepositorySearch(query, submittedText)

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmittedText(query.trim())
  }

  return (
    <div className="repository-search">
      <form className="search-preview" onSubmit={submitSearch}>
        <label htmlFor="repository-search">Search public repositories</label>
        <div className="search-control">
          <SearchGlyph />
          <input
            id="repository-search"
            type="search"
            autoComplete="off"
            placeholder="Try a language, technology, or idea"
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
            aria-describedby="search-note"
          />
          {query && (
            <button
              className="search-clear"
              type="button"
              aria-label="Clear search"
              onClick={() => {
                setQuery('')
                setSubmittedText('')
              }}
            >
              ×
            </button>
          )}
          <button type="submit" disabled={query.trim().length < 2}>Search</button>
        </div>
        <p id="search-note">Search is public and unauthenticated. Results are not sorted by stars unless requested.</p>
      </form>
      <SearchResults query={query.trim()} {...searchState} />
    </div>
  )
}
