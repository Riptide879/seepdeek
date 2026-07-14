import { currentModelName, siteCopy } from '../content'
import { Brand } from './Brand'

interface SiteFooterProps {
  readonly onOpenReport: () => void
}

export function SiteFooter({ onOpenReport }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <Brand />
        <p>Open weights. Closed windows. Unclear motives.</p>
      </div>

      <div className="footer-links">
        <div>
          <h2>Lab checksum</h2>
          <span>Model: {currentModelName}</span>
          <span>Provenance: yes</span>
          <span aria-label="Easter egg sequence">↑ ↑ ↓ ↓ ← → ← → B A</span>
          <button className="footer-action" type="button" onClick={onOpenReport}>
            Run fictional checksum
          </button>
        </div>
      </div>

      <div className="footer-legal">
        <p>{siteCopy.disclaimer}</p>
        <span>© 2026 SeepDeek Fictional Labs · Parody build 0.1.0</span>
      </div>
    </footer>
  )
}
