import { GitHubApiError, type RepositorySearchOptions } from '../lib/github'
import { useRepositorySearch } from '../hooks/useRepositorySearch'
import { RateLimitNote, RepositoryCard } from './RepositorySearch'

type RepositoryShelfProps = {
  query: string
  options: RepositorySearchOptions
  emptyMessage: string
}

function messageFor(error: unknown): string {
  if (error instanceof GitHubApiError) return error.message
  return 'GitHub data is temporarily unavailable.'
}

export function RepositoryShelf({ query, options, emptyMessage }: RepositoryShelfProps) {
  const { search } = useRepositorySearch(query, query, options)

  return (
    <div className="repository-shelf" aria-busy={search.isPending || search.isFetching}>
      {search.isPending || search.isFetching ? (
        <p className="shelf-status" role="status">
          <span className="loading-indicator" aria-hidden="true" />
          Loading live GitHub repositories…
        </p>
      ) : search.isError ? (
        <div className="shelf-status shelf-status--error" role="status">
          <span>{messageFor(search.error)}</span>
          <button type="button" onClick={() => void search.refetch()}>Try again</button>
        </div>
      ) : search.data?.items.length ? (
        <>
          <div className="repository-results">
            {search.data.items.map((repository) => (
              <RepositoryCard key={repository.id} repository={repository} />
            ))}
          </div>
          <p className="shelf-status shelf-status--note">
            {search.data.totalCount.toLocaleString()} matching repositories · live public GitHub data
          </p>
          <RateLimitNote rateLimit={search.data.rateLimit} />
        </>
      ) : (
        <p className="shelf-status" role="status">{emptyMessage}</p>
      )}
    </div>
  )
}
