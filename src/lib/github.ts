const GITHUB_SEARCH_URL = 'https://api.github.com/search/repositories'
const GITHUB_API_VERSION = '2026-03-10'

export type GitHubErrorKind =
  | 'rate-limit'
  | 'not-found'
  | 'invalid-query'
  | 'network'
  | 'invalid-response'
  | 'http'

export type GitHubRateLimit = {
  remaining: number | null
  resetAt: string | null
  retryAfterSeconds: number | null
}

export class GitHubApiError extends Error {
  readonly kind: GitHubErrorKind
  readonly rateLimit: GitHubRateLimit
  readonly status: number | null

  constructor(
    kind: GitHubErrorKind,
    message: string,
    rateLimit: GitHubRateLimit,
    status: number | null = null,
  ) {
    super(message)
    this.kind = kind
    this.rateLimit = rateLimit
    this.status = status
    this.name = 'GitHubApiError'
  }
}

export type GitHubRepository = {
  id: number
  name: string
  fullName: string
  url: string
  description: string | null
  language: string | null
  stars: number
  forks: number
  openIssues: number
  updatedAt: string
  topics: string[]
}

export type RepositorySearchResult = {
  totalCount: number
  incompleteResults: boolean
  items: GitHubRepository[]
  rateLimit: GitHubRateLimit
}

export type RepositorySearchOptions = {
  perPage?: number
  sort?: 'stars' | 'forks' | 'help-wanted-issues' | 'updated'
  order?: 'asc' | 'desc'
}

const EMPTY_RATE_LIMIT: GitHubRateLimit = {
  remaining: null,
  resetAt: null,
  retryAfterSeconds: null,
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isNullableString(value: unknown): value is string | null {
  return typeof value === 'string' || value === null
}

function isRepository(value: unknown): value is Record<string, unknown> {
  if (!isRecord(value) || !isRecord(value.owner)) return false

  return (
    typeof value.id === 'number' &&
    typeof value.name === 'string' &&
    typeof value.full_name === 'string' &&
    typeof value.html_url === 'string' &&
    typeof value.owner.login === 'string' &&
    isNullableString(value.description) &&
    isNullableString(value.language) &&
    typeof value.stargazers_count === 'number' &&
    typeof value.forks_count === 'number' &&
    typeof value.open_issues_count === 'number' &&
    typeof value.updated_at === 'string' &&
    (value.topics === undefined || Array.isArray(value.topics))
  )
}

function readRateLimit(headers: Headers): GitHubRateLimit {
  const remainingValue = headers.get('x-ratelimit-remaining')
  const resetValue = headers.get('x-ratelimit-reset')
  const retryAfterValue = headers.get('retry-after')
  const remaining = remainingValue === null ? null : Number(remainingValue)
  const resetEpoch = resetValue === null ? Number.NaN : Number(resetValue)
  const retryAfterSeconds = retryAfterValue === null ? null : Number(retryAfterValue)

  return {
    remaining: remaining !== null && Number.isFinite(remaining) ? remaining : null,
    resetAt: Number.isFinite(resetEpoch) ? new Date(resetEpoch * 1000).toISOString() : null,
    retryAfterSeconds:
      retryAfterSeconds !== null && Number.isFinite(retryAfterSeconds)
        ? retryAfterSeconds
        : null,
  }
}

function toRepository(value: Record<string, unknown>): GitHubRepository {
  return {
    id: value.id as number,
    name: value.name as string,
    fullName: value.full_name as string,
    url: value.html_url as string,
    description: value.description as string | null,
    language: value.language as string | null,
    stars: value.stargazers_count as number,
    forks: value.forks_count as number,
    openIssues: value.open_issues_count as number,
    updatedAt: value.updated_at as string,
    topics: Array.isArray(value.topics)
      ? value.topics.filter((topic): topic is string => typeof topic === 'string')
      : [],
  }
}

function buildSearchUrl(query: string, options: RepositorySearchOptions): string {
  const parameters = new URLSearchParams({ q: query, per_page: String(options.perPage ?? 5) })
  if (options.sort) parameters.set('sort', options.sort)
  if (options.order) parameters.set('order', options.order)
  return `${GITHUB_SEARCH_URL}?${parameters.toString()}`
}

async function readErrorMessage(response: Response): Promise<string | null> {
  try {
    const body: unknown = await response.json()
    return isRecord(body) && typeof body.message === 'string' ? body.message : null
  } catch {
    return null
  }
}

export async function searchRepositories(
  rawQuery: string,
  signal?: AbortSignal,
  options: RepositorySearchOptions = {},
): Promise<RepositorySearchResult> {
  const query = rawQuery.trim()
  if (query.length < 2) {
    throw new GitHubApiError(
      'invalid-query',
      'Enter at least two characters to search public repositories.',
      EMPTY_RATE_LIMIT,
    )
  }

  let response: Response
  try {
    response = await fetch(buildSearchUrl(query, options), {
      signal,
      headers: {
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': GITHUB_API_VERSION,
      },
    })
  } catch (error) {
    if (isRecord(error) && error.name === 'AbortError') throw error
    throw new GitHubApiError(
      'network',
      'Could not reach GitHub. Check your connection and try again.',
      EMPTY_RATE_LIMIT,
    )
  }

  const rateLimit = readRateLimit(response.headers)
  if (!response.ok) {
    const apiMessage = await readErrorMessage(response)
    const isRateLimited =
      response.status === 429 ||
      (response.status === 403 &&
        (rateLimit.remaining === 0 || rateLimit.retryAfterSeconds !== null ||
          apiMessage?.toLowerCase().includes('rate limit') === true))

    if (isRateLimited) {
      throw new GitHubApiError(
        'rate-limit',
        'GitHub search is temporarily rate-limited. Wait a little before searching again.',
        rateLimit,
        response.status,
      )
    }

    if (response.status === 404) {
      throw new GitHubApiError(
        'not-found',
        'GitHub could not find the requested search resource.',
        rateLimit,
        response.status,
      )
    }

    throw new GitHubApiError(
      response.status === 422 ? 'invalid-query' : 'http',
      apiMessage ?? `GitHub search failed with status ${response.status}.`,
      rateLimit,
      response.status,
    )
  }

  let body: unknown
  try {
    body = await response.json()
  } catch {
    throw new GitHubApiError(
      'invalid-response',
      'GitHub returned a response that could not be read. Try again later.',
      rateLimit,
      response.status,
    )
  }

  if (
    !isRecord(body) ||
    typeof body.total_count !== 'number' ||
    typeof body.incomplete_results !== 'boolean' ||
    !Array.isArray(body.items) ||
    !body.items.every(isRepository)
  ) {
    throw new GitHubApiError(
      'invalid-response',
      'GitHub returned repository data in an unexpected format.',
      rateLimit,
      response.status,
    )
  }

  return {
    totalCount: body.total_count,
    incompleteResults: body.incomplete_results,
    items: body.items.map(toRepository),
    rateLimit,
  }
}
