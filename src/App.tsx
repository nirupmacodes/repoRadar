import { Route, Routes } from 'react-router-dom'
import { useState } from 'react'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'

function App() {
  const [isNavigationOpen, setIsNavigationOpen] = useState(false)

  return (
    <div className="site-frame" id="top">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader
        isNavigationOpen={isNavigationOpen}
        onNavigationOpenChange={setIsNavigationOpen}
      />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <SiteFooter />
    </div>
  )
}

export default App
