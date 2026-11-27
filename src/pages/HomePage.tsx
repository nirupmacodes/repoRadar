import { RepositorySearch } from '../components/RepositorySearch'
import type { UserPreferences } from '../lib/preferences'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  description: string
  id: string
}

function SectionHeading({ eyebrow, title, description, id }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <p className="section-heading__eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      <p className="section-heading__description">{description}</p>
    </div>
  )
}

type PreviewPanelProps = {
  icon: 'trend' | 'spark' | 'issue' | 'clock'
  title: string
  description: string
  note: string
}

function PreviewPanel({ icon, title, description, note }: PreviewPanelProps) {
  return (
    <div className="preview-panel">
      <span className={`preview-panel__icon preview-panel__icon--${icon}`} aria-hidden="true">
        {icon === 'trend' && '↗'}
        {icon === 'spark' && '✳'}
        {icon === 'issue' && '⌘'}
        {icon === 'clock' && '◷'}
      </span>
      <div className="preview-panel__copy">
        <strong>{title}</strong>
        <p>{description}</p>
      </div>
      <span className="preview-panel__note">{note}</span>
    </div>
  )
}

function RadarIllustration() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="hero-art__halo" />
      <div className="radar-orbit radar-orbit--outer" />
      <div className="radar-orbit radar-orbit--middle" />
      <div className="radar-orbit radar-orbit--inner" />
      <div className="radar-sweep" />
      <span className="radar-dot radar-dot--one" />
      <span className="radar-dot radar-dot--two" />
      <span className="radar-dot radar-dot--three" />
      <span className="hero-art__center">
        <svg viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="15.5" />
          <circle cx="20" cy="20" r="9.5" />
          <circle cx="20" cy="20" r="3.5" />
          <path d="M20 20 31.5 8.5" />
        </svg>
      </span>
      <div className="hero-art__caption">
        <span className="hero-art__pulse" />
        Explore at your own pace
      </div>
    </div>
  )
}

export function HomePage({ preferences, storageNotice, onEditPreferences }: HomePageProps) {
  const interests = [...preferences.technologyInterests, ...preferences.domainInterests]
  return (
    <main id="main-content">
      <section className="hero-section" id="discover" aria-labelledby="hero-title">
        <div className="hero-section__inner page-width">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow__spark">✳</span> Open source, your way</p>
            <h1 id="hero-title">Find a project that <em>moves</em> you.</h1>
            <p className="hero-copy__intro">
              Explore what developers are building, follow the technologies you care about, and find a place to contribute.
            </p>

            <RepositorySearch />
            <div className="interest-summary">
              <div>
                <strong>Your radar</strong>
                <span>{interests.length ? interests.join(' · ') : 'Explore freely with no interests selected'}</span>
              </div>
              <button type="button" onClick={onEditPreferences}>Edit interests</button>
            </div>
            {storageNotice && <p className="storage-notice" role="status">{storageNotice}</p>}

            <div className="hero-links">
              <a href="#technology" className="hero-links__primary">
                Explore by technology <span aria-hidden="true">↓</span>
              </a>
              <span className="hero-links__note">Browse freely. No account needed.</span>
            </div>
          </div>

          <RadarIllustration />
        </div>
        <div className="hero-bottom page-width" aria-hidden="true">
          <span>Curiosity first</span>
          <span className="hero-bottom__line" />
          <span>Contributions that matter</span>
        </div>
      </section>

      <div className="discovery-content page-width">
        <section className="discovery-section" id="trending" aria-labelledby="trending-title">
          <SectionHeading
            id="trending-title"
            eyebrow="A pulse on open source"
            title="Trending repositories"
            description="Projects to explore, ranked with signals you can understand—not stars alone."
          />
          <PreviewPanel
            icon="trend"
            title="Trending picks will appear here"
            description="Live repository data is not connected yet. No sample projects or popularity claims are shown."
            note="GitHub integration pending"
          />
        </section>

        <section className="discovery-section discovery-section--tinted" id="emerging" aria-labelledby="emerging-title">
          <SectionHeading
            id="emerging-title"
            eyebrow="What’s taking shape"
            title="AI & emerging technology"
            description="Explore repositories around new tools and ideas, grounded in their actual topics and activity."
          />
          <PreviewPanel
            icon="spark"
            title="A new corner of open source"
            description="AI and emerging-technology discovery will use repository metadata, not generated recommendations."
            note="Discovery Engine"
          />
        </section>

        <section className="discovery-section" id="contribute" aria-labelledby="contribute-title">
          <SectionHeading
            id="contribute-title"
            eyebrow="Find a way in"
            title="Contribution opportunities"
            description="Look for real open issues and their labels. A label is a signal, never a promise that an issue is easy."
          />
          <div className="contribution-preview">
            <PreviewPanel
              icon="issue"
              title="Issues will show their real labels"
              description="Issue discovery is planned for Milestone 3."
              note="Contribution Intelligence"
            />
            <div className="label-examples" aria-label="Examples of contribution labels">
              <span>good first issue</span>
              <span>help wanted</span>
              <span>documentation</span>
            </div>
          </div>
        </section>

        <section className="technology-section" id="technology" aria-labelledby="technology-title">
          <div className="technology-section__copy">
            <SectionHeading
              id="technology-title"
              eyebrow="Follow your curiosity"
              title="Explore by technology"
              description="Start with the tools and topics you want to learn. Personalization will stay optional."
            />
            <p className="technology-section__note">Technology filters are planned for the Discovery Engine.</p>
          </div>
          <div className="technology-chips" aria-label="Technology examples">
            <span>TypeScript</span>
            <span>React</span>
            <span>Python</span>
            <span>Rust</span>
            <span>AI</span>
            <span>DevTools</span>
            <span>WebRTC</span>
            <span>Open source</span>
          </div>
        </section>

        <section className="discovery-section discovery-section--recent" id="recent" aria-labelledby="recent-title">
          <SectionHeading
            id="recent-title"
            eyebrow="Fresh from the community"
            title="Recently updated & emerging"
            description="Find projects with recent visible activity, without pretending a snapshot proves growth."
          />
          <PreviewPanel
            icon="clock"
            title="Recent projects will appear here"
            description="This section will use repository update timestamps once GitHub data is connected."
            note="GitHub integration pending"
          />
        </section>

        <section className="closing-note" aria-label="RepoRadar product promise">
          <span className="closing-note__mark" aria-hidden="true">✳</span>
          <p>Every developer has a place in open source. Start with what interests you.</p>
          <a href="#discover">Back to explore <span aria-hidden="true">↑</span></a>
        </section>
      </div>
    </main>
  )
}
type HomePageProps = {
  preferences: UserPreferences
  storageNotice: string | null
  onEditPreferences: () => void
}
