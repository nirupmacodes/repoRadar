import { Route, Routes } from 'react-router-dom'
import { useState } from 'react'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { HomePage } from './pages/HomePage'
import { InterestSetupPage } from './pages/InterestSetupPage'
import { NotFoundPage } from './pages/NotFoundPage'
import {
  createPreferences,
  readPreferences,
  writePreferences,
  type DomainInterest,
  type TechnologyInterest,
  type UserPreferences,
} from './lib/preferences'

type VisitState = {
  preferences: UserPreferences | null
  setupMode: 'first-visit' | 'edit' | null
  storageNotice: string | null
}

function App() {
  const [isNavigationOpen, setIsNavigationOpen] = useState(false)
  const [visitState, setVisitState] = useState<VisitState>(() => {
    const preferences = readPreferences()
    return {
      preferences,
      setupMode: preferences ? null : 'first-visit',
      storageNotice: null,
    }
  })

  function saveInterests(
    technologyInterests: TechnologyInterest[],
    domainInterests: DomainInterest[],
  ) {
    const preferences = createPreferences(technologyInterests, domainInterests)
    const saved = writePreferences(preferences)

    setVisitState({
      preferences,
      setupMode: null,
      storageNotice: saved
        ? null
        : 'Your interests are active for this visit, but this browser could not save them.',
    })
  }

  function skipInterestSetup() {
    const preferences = createPreferences([], [])
    const saved = writePreferences(preferences)

    setVisitState({
      preferences,
      setupMode: null,
      storageNotice: saved
        ? null
        : 'You can explore now, but this browser could not remember that you visited.',
    })
  }

  return (
    <div className="site-frame" id="top">
      {visitState.setupMode ? (
        <InterestSetupPage
          initialPreferences={visitState.preferences}
          isFirstVisit={visitState.setupMode === 'first-visit'}
          storageNotice={visitState.storageNotice}
          onSave={saveInterests}
          onSkip={skipInterestSetup}
          onCancel={() => setVisitState((current) => ({ ...current, setupMode: null }))}
        />
      ) : (
        <>
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          <SiteHeader
            isNavigationOpen={isNavigationOpen}
            onNavigationOpenChange={setIsNavigationOpen}
          />
          <Routes>
            <Route
              path="/"
              element={(
                <HomePage
                  preferences={visitState.preferences ?? createPreferences([], [])}
                  storageNotice={visitState.storageNotice}
                  onEditPreferences={() =>
                    setVisitState((current) => ({ ...current, setupMode: 'edit' }))
                  }
                />
              )}
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          <SiteFooter />
        </>
      )}
    </div>
  )
}

export default App
