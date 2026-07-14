interface BrandProps {
  readonly compact?: boolean
  readonly priority?: boolean
}

export function Brand({ compact = false, priority = false }: BrandProps) {
  return (
    <span className={compact ? 'brand brand--compact' : 'brand'}>
      <img
        src={compact ? '/assets/seepdeek-mark.png' : '/assets/seepdeek-logo.png'}
        alt="SeepDeek"
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    </span>
  )
}
