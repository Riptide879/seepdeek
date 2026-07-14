import { Fragment } from 'react'
import type { TelemetryItem } from '../types'

interface TelemetryLineProps {
  readonly items: readonly TelemetryItem[]
}

export function TelemetryLine({ items }: TelemetryLineProps) {
  return (
    <p className="telemetry-line">
      {items.map((item, index) => (
        <Fragment key={`${item.label}-${item.emphasis}`}>
          {index > 0 ? ' · ' : null}
          <span>
            {item.label} <strong>{item.emphasis}</strong>
          </span>
        </Fragment>
      ))}
    </p>
  )
}
