import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, beforeEach, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import App from './App'
import { PREFERENCES_STORAGE_KEY } from './lib/preferences'

function renderApp(initialEntry = '/') {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[initialEntry]}>
        <App />
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

function markAsReturningVisitor() {
  window.localStorage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify({
    schemaVersion: 1,
    hasVisited: true,
    technologyInterests: [],
    domainInterests: [],
  }))
}

beforeEach(() => {
  window.localStorage.clear()
  vi.stubGlobal('fetch', vi.fn().mockImplementation(() => Promise.resolve(new Response(JSON.stringify({
    total_count: 0,
    incomplete_results: false,
    items: [],
  })))))
})

describe('RepoRadar application shell', () => {
  it('offers an optional interest setup to a first-time visitor', () => {
    renderApp()

    expect(screen.getByRole('heading', { level: 1, name: 'What do you like to explore?' }))
      .toBeInTheDocument()
    expect(screen.getByRole('group', { name: /technologies you’re curious about/i }))
      .toBeInTheDocument()
    expect(screen.getByRole('group', { name: /areas you’d like to explore/i }))
      .toBeInTheDocument()
    expect(screen.getByRole('button', { name: /skip and explore freely/i })).toBeInTheDocument()
  })

  it('saves selected interests locally and opens discovery', () => {
    renderApp()
    fireEvent.click(screen.getByRole('checkbox', { name: /TypeScript/i }))
    fireEvent.click(screen.getByRole('checkbox', { name: /AI & machine learning/i }))
    fireEvent.click(screen.getByRole('button', { name: /save interests & explore/i }))

    expect(screen.getByRole('heading', { level: 1, name: /find a project/i })).toBeInTheDocument()
    expect(screen.getByText(/TypeScript · AI & machine learning/)).toBeInTheDocument()
    expect(JSON.parse(window.localStorage.getItem(PREFERENCES_STORAGE_KEY) ?? '{}'))
      .toMatchObject({ technologyInterests: ['TypeScript'], domainInterests: ['AI & machine learning'] })
  })

  it('lets a first-time visitor skip setup, remembers the visit, and shows the homepage', () => {
    const { unmount } = renderApp()
    fireEvent.click(screen.getByRole('button', { name: /skip and explore freely/i }))

    expect(screen.getByRole('heading', { level: 1, name: /find a project/i })).toBeInTheDocument()
    expect(JSON.parse(window.localStorage.getItem(PREFERENCES_STORAGE_KEY) ?? '{}'))
      .toMatchObject({ hasVisited: true, technologyInterests: [], domainInterests: [] })

    unmount()
    renderApp()
    expect(screen.queryByRole('heading', { name: 'What do you like to explore?' })).not.toBeInTheDocument()
  })

  it('shows the homepage and its discovery sections for returning visitors', () => {
    markAsReturningVisitor()
    renderApp()

    for (const title of [
      'Trending repositories',
      'AI & emerging technology',
      'Contribution opportunities',
      'Explore by technology',
      'Recently updated & emerging',
    ]) {
      expect(screen.getByRole('heading', { level: 2, name: title })).toBeInTheDocument()
    }
  })

  it('searches GitHub and renders a public repository result', async () => {
    markAsReturningVisitor()
    const searchResponse = new Response(JSON.stringify({
      total_count: 1,
      incomplete_results: false,
      items: [{
        id: 9,
        name: 'radar-demo',
        full_name: 'octo/radar-demo',
        html_url: 'https://github.com/octo/radar-demo',
        owner: { login: 'octo' },
        description: 'A small discovery demo',
        language: 'TypeScript',
        stargazers_count: 16,
        forks_count: 3,
        open_issues_count: 2,
        updated_at: '2026-11-26T10:00:00Z',
        topics: ['open-source'],
      }],
    }), { status: 200, headers: { 'x-ratelimit-remaining': '7' } })
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(searchResponse))
    renderApp()

    fireEvent.change(screen.getByRole('searchbox', { name: 'Search public repositories' }), {
      target: { value: 'radar-demo' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Search' }))

    expect(await screen.findByRole('link', { name: /octo\/radar-demo/i }, { timeout: 3000 }))
      .toHaveAttribute('href', 'https://github.com/octo/radar-demo')
    await waitFor(() => expect(vi.mocked(fetch).mock.calls.some(([requestUrl]) =>
      String(requestUrl).includes('q=radar-demo'))).toBe(true))
  })

  it('populates discovery sections with live repository cards and useful issue search links', async () => {
    markAsReturningVisitor()
    vi.stubGlobal('fetch', vi.fn().mockImplementation(() => Promise.resolve(new Response(JSON.stringify({
      total_count: 1,
      incomplete_results: false,
      items: [{
        id: 9,
        name: 'radar-demo',
        full_name: 'octo/radar-demo',
        html_url: 'https://github.com/octo/radar-demo',
        owner: { login: 'octo' },
        description: 'A small discovery demo',
        language: 'TypeScript',
        stargazers_count: 16,
        forks_count: 3,
        open_issues_count: 2,
        updated_at: '2026-11-26T10:00:00Z',
        topics: ['open-source'],
      }],
    })))))
    renderApp()

    await waitFor(() => expect(screen.getAllByRole('link', { name: /octo\/radar-demo/i }).length)
      .toBeGreaterThanOrEqual(3))
    const issueLinks = screen.getAllByRole('link', { name: /browse live issues on github/i })
    expect(issueLinks).toHaveLength(3)
    expect(issueLinks[0]).toHaveAttribute('href', expect.stringContaining('label%3A%22good%20first%20issue%22'))
    const requestedQueries = vi.mocked(fetch).mock.calls.map(([requestUrl]) =>
      new URL(String(requestUrl)).searchParams.get('q'),
    )
    expect(requestedQueries).toContain('stars:>1000')
    expect(requestedQueries.some((query) => query?.startsWith('topic:artificial-intelligence'))).toBe(true)
  })

  it('opens the mobile navigation and closes it with Escape', () => {
    markAsReturningVisitor()
    renderApp()
    const menuButton = screen.getByRole('button', { name: 'Open navigation' })
    fireEvent.click(menuButton)
    expect(menuButton).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toHaveClass('is-open')
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.getByRole('button', { name: 'Open navigation' })).toHaveAttribute('aria-expanded', 'false')
  })

  it('shows a return link for unknown routes', () => {
    markAsReturningVisitor()
    renderApp('/not-a-page')
    expect(screen.getByRole('heading', { level: 1, name: 'That page isn’t here yet.' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Return to discovery' })).toHaveAttribute('href', '/')
  })
})
