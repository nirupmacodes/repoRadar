import { beforeEach, describe, expect, it, vi } from 'vitest'
import { GitHubApiError, searchRepositories } from './github'

const repository = {
  id: 42,
  name: 'radar-kit',
  full_name: 'octo/radar-kit',
  html_url: 'https://github.com/octo/radar-kit',
  owner: { login: 'octo' },
  description: 'A discovery helper',
  language: 'TypeScript',
  stargazers_count: 120,
  forks_count: 12,
  open_issues_count: 4,
  updated_at: '2026-11-27T10:00:00Z',
  topics: ['discovery', 'github'],
}

function response(body: unknown, status = 200, headers: HeadersInit = {}) {
  return new Response(JSON.stringify(body), { status, headers })
}

beforeEach(() => vi.stubGlobal('fetch', vi.fn()))

describe('GitHub public repository search', () => {
  it('sends a typed, encoded request and maps repository and rate-limit data', async () => {
    vi.mocked(fetch).mockResolvedValue(response(
      { total_count: 1, incomplete_results: false, items: [repository] },
      200,
      { 'x-ratelimit-remaining': '8', 'x-ratelimit-reset': '1795773600' },
    ))

    const result = await searchRepositories('web rtc')

    expect(fetch).toHaveBeenCalledWith(
      'https://api.github.com/search/repositories?q=web+rtc&per_page=5',
      expect.objectContaining({
        headers: expect.objectContaining({
          Accept: 'application/vnd.github+json',
          'X-GitHub-Api-Version': '2026-03-10',
        }),
      }),
    )
    expect(result.items[0]).toMatchObject({
      id: 42,
      fullName: 'octo/radar-kit',
      language: 'TypeScript',
      stars: 120,
      topics: ['discovery', 'github'],
    })
    expect(result.rateLimit.remaining).toBe(8)
    expect(result.totalCount).toBe(1)
  })

  it('supports explicit ranking and result-count parameters for discovery sections', async () => {
    vi.mocked(fetch).mockResolvedValue(response({
      total_count: 0,
      incomplete_results: false,
      items: [],
    }))

    await searchRepositories('topic:ai', undefined, { sort: 'stars', order: 'desc', perPage: 4 })

    const requestedUrl = new URL(String(vi.mocked(fetch).mock.calls[0]?.[0]))
    expect(requestedUrl.searchParams.get('q')).toBe('topic:ai')
    expect(requestedUrl.searchParams.get('sort')).toBe('stars')
    expect(requestedUrl.searchParams.get('order')).toBe('desc')
    expect(requestedUrl.searchParams.get('per_page')).toBe('4')
  })

  it('rejects too-short input before making a request', async () => {
    await expect(searchRepositories(' ')).rejects.toMatchObject({ kind: 'invalid-query' })
    expect(fetch).not.toHaveBeenCalled()
  })

  it('surfaces rate-limit errors and reset metadata', async () => {
    vi.mocked(fetch).mockResolvedValue(response(
      { message: 'API rate limit exceeded' },
      403,
      { 'x-ratelimit-remaining': '0', 'x-ratelimit-reset': '1795773600' },
    ))

    await expect(searchRepositories('typescript'))
      .rejects.toMatchObject({ kind: 'rate-limit', rateLimit: { remaining: 0 } })
  })

  it('rejects malformed successful responses instead of trusting their shape', async () => {
    vi.mocked(fetch).mockResolvedValue(response({ total_count: 1, items: [{}] }))

    await expect(searchRepositories('typescript'))
      .rejects.toMatchObject({ kind: 'invalid-response' })
  })

  it('turns connection failures into a user-readable network error', async () => {
    vi.mocked(fetch).mockRejectedValue(new TypeError('offline'))

    await expect(searchRepositories('typescript'))
      .rejects.toBeInstanceOf(GitHubApiError)
    await expect(searchRepositories('typescript'))
      .rejects.toMatchObject({ kind: 'network' })
  })
})
