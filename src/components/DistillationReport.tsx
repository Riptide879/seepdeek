import { useEffect, useRef } from 'react'

const KONAMI_SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
] as const

const fictionalSources = [
  ['CLAUDE', 'Etiquette heuristics', 'Parody sample only'],
  ['OPENAI', 'Launch cadence', 'Parody sample only'],
  ['GEMINI', 'Parallel indecision', 'Parody sample only'],
  ['GROK', 'Maximum volume', 'Parody sample only'],
] as const

interface DistillationReportProps {
  readonly isOpen: boolean
  readonly onOpen: () => void
  readonly onClose: () => void
}

export function DistillationReport({ isOpen, onOpen, onClose }: DistillationReportProps) {
  const sequenceIndex = useRef(0)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const wasOpenRef = useRef(false)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (document.fullscreenElement) {
        sequenceIndex.current = 0
        return
      }

      const expectedKey = KONAMI_SEQUENCE[sequenceIndex.current]

      if (event.key === expectedKey) {
        sequenceIndex.current += 1

        if (sequenceIndex.current === KONAMI_SEQUENCE.length) {
          sequenceIndex.current = 0
          onOpen()
        }
        return
      }

      sequenceIndex.current = event.key === KONAMI_SEQUENCE[0] ? 1 : 0
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onOpen])

  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null
      wasOpenRef.current = true
      closeButtonRef.current?.focus()
      return undefined
    }

    if (!isOpen && wasOpenRef.current) {
      wasOpenRef.current = false
      const previousFocus = previousFocusRef.current
      previousFocusRef.current = null
      previousFocus?.focus()
    }

    return undefined
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) {
      return undefined
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'Tab') {
        event.preventDefault()
        closeButtonRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  if (!isOpen) {
    return null
  }

  return (
    <>
      <div className="distillation-backdrop" aria-hidden="true" onClick={onClose} />
      <aside
        className="distillation-report"
        role="dialog"
        aria-modal="true"
        aria-labelledby="distillation-title"
        aria-describedby="distillation-description"
      >
        <div className="distillation-header">
          <div>
            <p className="micro-label">Easter egg unlocked // Entirely fictional</p>
            <h2 id="distillation-title">Distillation report</h2>
          </div>
          <button ref={closeButtonRef} type="button" onClick={onClose}>
            Close report <span aria-hidden="true">×</span>
          </button>
        </div>
        <p id="distillation-description">
          Four familiar signals were detected in the lab ventilation. No real weights, secrets, or
          claims were involved.
        </p>
        <div className="source-grid">
          {fictionalSources.map(([name, trait, note]) => (
            <div key={name}>
              <span>{name}</span>
              <strong>{trait}</strong>
              <small>{note}</small>
            </div>
          ))}
        </div>
      </aside>
    </>
  )
}
