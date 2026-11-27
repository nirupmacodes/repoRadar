import { Link } from 'react-router-dom'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <Link className="footer-brand" to="/">
          <span className="footer-brand__dot" aria-hidden="true" />
          RepoRadar
        </Link>
        <p>Open-source discovery, on your terms.</p>
        <a className="back-to-top" href="#top">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  )
}
