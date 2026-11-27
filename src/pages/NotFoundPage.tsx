import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <main className="not-found page-width" id="main-content">
      <p className="eyebrow">Off the radar</p>
      <h1>That page isn’t here yet.</h1>
      <p>Head back to the discovery homepage to explore RepoRadar.</p>
      <Link className="button-link" to="/">Return to discovery</Link>
    </main>
  )
}
