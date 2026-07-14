import type { PageId } from '../types'
import { Brand } from './Brand'

interface SiteHeaderProps {
  readonly activePage: PageId
  readonly onPageChange: (page: PageId) => void
}

const navigationItems: ReadonlyArray<{ id: PageId; label: string; shortLabel: string }> = [
  { id: 'product', label: 'Product', shortLabel: 'Product' },
  { id: 'archive', label: 'Field Archive', shortLabel: 'Field' },
  { id: 'video', label: 'Demo', shortLabel: 'Demo' },
]

export function SiteHeader({ activePage, onPageChange }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <a
        className="brand-link"
        href="#product"
        aria-label="SeepDeek product home"
        onClick={(event) => {
          event.preventDefault()
          onPageChange('product')
        }}
      >
        <span className="brand-desktop">
          <Brand priority />
        </span>
        <span className="brand-mobile">
          <Brand compact priority />
        </span>
      </a>

      <nav className="view-tabs" aria-label="Primary">
        {navigationItems.map((item) => (
          <a
            className="view-tab"
            href={`#${item.id}`}
            key={item.id}
            aria-label={item.label}
            aria-current={activePage === item.id ? 'page' : undefined}
            onClick={(event) => {
              event.preventDefault()
              onPageChange(item.id)
            }}
          >
            <span className="tab-label-long" aria-hidden="true">
              {item.label}
            </span>
            <span className="tab-label-short" aria-hidden="true">
              {item.shortLabel}
            </span>
          </a>
        ))}
      </nav>
    </header>
  )
}
