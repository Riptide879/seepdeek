import { productMetrics, siteCopy } from '../content'
import { Brand } from './Brand'

interface ProductLandingProps {
  readonly onOpenArchive: () => void
}

export function ProductLanding({ onOpenArchive }: ProductLandingProps) {
  return (
    <div className="product-page" id="product">
      <section className="hero section-shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="announcement">
            <span>NEW</span>
            {siteCopy.announcement}
          </div>

          <h1 id="hero-title">{siteCopy.heroTitle}</h1>
          <p className="hero-body">{siteCopy.heroBody}</p>

          <div className="hero-actions">
            <button className="primary-button" type="button" onClick={onOpenArchive}>
              {siteCopy.heroPrimaryAction} <span aria-hidden="true">→</span>
            </button>
            <a className="secondary-button" href="#careers">
              {siteCopy.heroSecondaryAction} <span aria-hidden="true">↓</span>
            </a>
          </div>

          <p className="hero-status">
            <span aria-hidden="true" /> {siteCopy.heroStatus}
          </p>

          <div className="hero-brand" aria-hidden="true">
            <Brand />
          </div>
        </div>
      </section>

      <section className="metric-strip" aria-label="Fictional model metrics">
        {productMetrics.map((metric) => (
          <div key={metric.label}>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
        <p>{siteCopy.metricsFootnote}</p>
      </section>

      <section className="join-panel section-shell" id="careers" aria-labelledby="join-title">
        <div className="join-art" aria-hidden="true">
          <img src="/assets/seepdeek-mark.png" alt="" loading="lazy" />
          <span className="orbit orbit-one" />
          <span className="orbit orbit-two" />
        </div>
        <div className="join-copy">
          <p className="eyebrow">{siteCopy.careersEyebrow}</p>
          <h2 id="join-title">{siteCopy.careersTitle}</h2>
          <p>{siteCopy.careersBody}</p>
          <div className="join-actions">
            <button className="primary-button" type="button" onClick={onOpenArchive}>
              {siteCopy.careersAction} <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
