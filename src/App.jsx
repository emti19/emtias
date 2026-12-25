import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Article from './pages/Article.jsx'
import NotFound from './pages/NotFound.jsx'

// Go to the #section in the address, or to the top on a new page.
function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key])
  return null
}

function openLinksInNewTab() {
  document.querySelectorAll('a[href]').forEach((link) => {
    if (link.getAttribute('target') !== '_blank') {
      link.setAttribute('target', '_blank')
    }

    const rel = new Set(
      (link.getAttribute('rel') || '')
        .split(/\s+/)
        .filter(Boolean),
    )
    rel.add('noopener')
    rel.add('noreferrer')
    const nextRel = [...rel].join(' ')
    if (link.getAttribute('rel') !== nextRel) {
      link.setAttribute('rel', nextRel)
    }
  })
}

export default function App() {
  useEffect(() => {
    openLinksInNewTab()

    const observer = new MutationObserver(openLinksInNewTab)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <ScrollManager />
      <Header />
      <main className="mx-auto max-w-5xl px-5 sm:px-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/writing/:slug" element={<Article />} />

          {/* Addresses from the previous website keep working */}
          <Route path="/about" element={<Navigate to="/" replace />} />
          <Route path="/projects" element={<Navigate to="/#projects" replace />} />
          <Route path="/articles" element={<Navigate to="/#writing" replace />} />
          <Route path="/articles/quantum" element={<Navigate to="/writing/quantum" replace />} />
          <Route
            path="/articles/crafting-a-design-system-for-a-multiplanetary-future"
            element={<Navigate to="/writing/nestjs-repository-pattern" replace />}
          />
          <Route
            path="/articles/introducing-animaginary"
            element={<Navigate to="/writing/who-invented-the-computer" replace />}
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
