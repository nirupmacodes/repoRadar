import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

const navigationLinks = [
  { label: 'Explore', hash: '#discover' },
  { label: 'Trending', hash: '#trending' },
  { label: 'AI & emerging', hash: '#emerging' },
  { label: 'Contribute', hash: '#contribute' },
  { label: 'Technologies', hash: '#technology' },
  { label: 'Recently updated', hash: '#recent' },
]

type SiteHeaderProps = {
  isNavigationOpen: boolean
  onNavigationOpenChange: (isOpen: boolean) => void
}

export function SiteHeader({
  isNavigationOpen,
  onNavigationOpenChange,
}: SiteHeaderProps) {
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isNavigationOpen) return

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return

      onNavigationOpenChange(false)
      menuButtonRef.current?.focus({ preventScroll: true })
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [isNavigationOpen, onNavigationOpenChange])

  function closeNavigation() {
    onNavigationOpenChange(false)
  }

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="brand" to="/" aria-label="RepoRadar home">
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="15.5" />
              <circle cx="20" cy="20" r="9.5" />
              <circle cx="20" cy="20" r="3.5" />
              <path d="M20 20 31.5 8.5" />
              <circle className="brand__spark" cx="31.5" cy="8.5" r="2" />
            </svg>
          </span>
          <span className="brand__wordmark">Repo<span>Radar</span></span>
        </Link>

        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-label={isNavigationOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isNavigationOpen}
          aria-controls="primary-navigation"
          onClick={() => onNavigationOpenChange(!isNavigationOpen)}
        >
          <span />
          <span />
          <span className="visually-hidden">Menu</span>
        </button>

        <nav
          className={`primary-navigation${isNavigationOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          {navigationLinks.map(({ label, hash }) => (
            <a key={hash} href={`/${hash}`} onClick={closeNavigation}>
              {label}
            </a>
          ))}
          <a
            className="primary-navigation__mobile-cta"
            href="/#technology"
            onClick={closeNavigation}
          >
            Explore by technology
            <span aria-hidden="true">↗</span>
          </a>
        </nav>

        <a className="header-cta" href="/#technology">
          Explore by technology
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  )
}
