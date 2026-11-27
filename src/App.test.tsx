import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import App from './App'

function renderApp(initialEntry = '/') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <App />
    </MemoryRouter>,
  )
}

describe('RepoRadar application shell', () => {
  it('shows the homepage and its discovery sections', () => {
    renderApp()

    expect(
      screen.getByRole('heading', { level: 1, name: /find a project/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: 'Trending repositories' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'AI & emerging technology',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Contribution opportunities',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Explore by technology',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Recently updated & emerging',
      }),
    ).toBeInTheDocument()
  })

  it('keeps repository search visibly unavailable until the API is connected', () => {
    renderApp()

    expect(screen.getByRole('searchbox', { name: 'Search public repositories' }))
      .toBeDisabled()
    expect(screen.getByRole('button', { name: 'Search' })).toBeDisabled()
    expect(screen.getByText(/connects in the next implementation slice/i))
      .toBeInTheDocument()
  })

  it('opens the mobile navigation and closes it with Escape', () => {
    renderApp()

    const menuButton = screen.getByRole('button', { name: 'Open navigation' })
    fireEvent.click(menuButton)

    expect(menuButton).toHaveAttribute('aria-expanded', 'true')
    expect(
      screen.getByRole('navigation', { name: 'Primary navigation' }),
    ).toHaveClass('is-open')

    fireEvent.keyDown(document, { key: 'Escape' })

    expect(screen.getByRole('button', { name: 'Open navigation' }))
      .toHaveAttribute('aria-expanded', 'false')
  })

  it('shows a return link for unknown routes', () => {
    renderApp('/not-a-page')

    expect(
      screen.getByRole('heading', { level: 1, name: 'That page isn’t here yet.' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Return to discovery' }),
    ).toHaveAttribute('href', '/')
  })
})
