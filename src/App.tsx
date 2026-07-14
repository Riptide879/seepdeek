import { useCallback, useEffect, useRef, useState } from 'react'
import { DistillationReport } from './components/DistillationReport'
import { FutureArchive } from './components/FutureArchive'
import { ProductLanding } from './components/ProductLanding'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { VideoLoop } from './components/VideoLoop'
import type { PageId } from './types'

const pageMetadata: Record<PageId, { readonly title: string; readonly labelledBy: string }> = {
  product: {
    title: 'SeepDeek — AI from the other timeline',
    labelledBy: 'hero-title',
  },
  archive: {
    title: 'Field Archive — SeepDeek',
    labelledBy: 'archive-title',
  },
  video: {
    title: 'Demo — SeepDeek',
    labelledBy: 'video-loop-title',
  },
}

function pageFromHash(): PageId {
  if (window.location.hash === '#archive') {
    return 'archive'
  }

  if (window.location.hash === '#video') {
    return 'video'
  }

  return 'product'
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(pageFromHash)
  const [isDistillationOpen, setIsDistillationOpen] = useState(false)
  const mainRef = useRef<HTMLElement>(null)
  const previousPage = useRef(activePage)

  const openDistillationReport = useCallback(() => setIsDistillationOpen(true), [])
  const closeDistillationReport = useCallback(() => setIsDistillationOpen(false), [])

  useEffect(() => {
    const handleHistoryChange = () => setActivePage(pageFromHash())
    window.addEventListener('popstate', handleHistoryChange)
    window.addEventListener('hashchange', handleHistoryChange)

    return () => {
      window.removeEventListener('popstate', handleHistoryChange)
      window.removeEventListener('hashchange', handleHistoryChange)
    }
  }, [])

  useEffect(() => {
    document.title = pageMetadata[activePage].title
  }, [activePage])

  useEffect(() => {
    if (previousPage.current !== activePage) {
      previousPage.current = activePage
      mainRef.current?.focus()
      window.scrollTo({ top: 0 })
    }
  }, [activePage])

  function changePage(page: PageId) {
    const targetHash = `#${page}`

    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash)
    }

    if (page !== activePage) {
      setActivePage(page)
    } else {
      mainRef.current?.focus()
      window.scrollTo({ top: 0 })
    }
  }

  let pageContent

  switch (activePage) {
    case 'archive':
      pageContent = <FutureArchive />
      break
    case 'video':
      pageContent = <VideoLoop />
      break
    case 'product':
      pageContent = <ProductLanding onOpenArchive={() => changePage('archive')} />
      break
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader activePage={activePage} onPageChange={changePage} />

      <main
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
        aria-labelledby={pageMetadata[activePage].labelledBy}
      >
        <div>{pageContent}</div>
      </main>

      <SiteFooter onOpenReport={openDistillationReport} />
      <DistillationReport
        isOpen={isDistillationOpen}
        onOpen={openDistillationReport}
        onClose={closeDistillationReport}
      />
    </div>
  )
}
