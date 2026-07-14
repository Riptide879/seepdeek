import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react'
import {
  ARCHIVE_DEFAULT_SLIDE_DURATION_SECONDS,
  ARCHIVE_MAX_SLIDE_DURATION_SECONDS,
  ARCHIVE_MIN_SLIDE_DURATION_SECONDS,
  ARCHIVE_SLIDE_DURATION_STEP_SECONDS,
  MILLISECONDS_PER_SECOND,
} from '../config'
import { archiveSlides, siteCopy } from '../content'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { TelemetryLine } from './TelemetryLine'

const SLIDE_DURATION_HELP_ID = 'slide-duration-help'
const SLIDE_DURATION_ERROR_ID = 'slide-duration-error'

function isInteractiveControl(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement ||
    target instanceof HTMLButtonElement ||
    target instanceof HTMLAnchorElement
  )
}

export function FutureArchive() {
  const prefersReducedMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [playbackRevision, setPlaybackRevision] = useState(0)
  const [isPlaying, setIsPlaying] = useState(() => !prefersReducedMotion)
  const [isDocumentVisible, setIsDocumentVisible] = useState(() => !document.hidden)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [fullscreenError, setFullscreenError] = useState<string | null>(null)
  const [manualAnnouncement, setManualAnnouncement] = useState('')
  const [slideDurationSeconds, setSlideDurationSeconds] = useState(
    ARCHIVE_DEFAULT_SLIDE_DURATION_SECONDS,
  )
  const [slideDurationDraft, setSlideDurationDraft] = useState(
    String(ARCHIVE_DEFAULT_SLIDE_DURATION_SECONDS),
  )
  const [slideDurationError, setSlideDurationError] = useState<string | null>(null)
  const archiveRef = useRef<HTMLDivElement>(null)
  const archiveStageRef = useRef<HTMLDivElement>(null)
  const presentationButtonRef = useRef<HTMLButtonElement>(null)
  const wasFullscreenRef = useRef(false)

  const resetPlaybackClock = useCallback(() => {
    setPlaybackRevision((currentRevision) => currentRevision + 1)
  }, [])

  const showPrevious = useCallback(() => {
    const previousIndex = activeIndex === 0 ? archiveSlides.length - 1 : activeIndex - 1
    setActiveIndex(previousIndex)
    setManualAnnouncement(
      `Slide ${previousIndex + 1}: ${archiveSlides[previousIndex]?.title ?? ''}`,
    )
    resetPlaybackClock()
  }, [activeIndex, resetPlaybackClock])

  const showNext = useCallback(() => {
    const nextIndex = (activeIndex + 1) % archiveSlides.length
    setActiveIndex(nextIndex)
    setManualAnnouncement(`Slide ${nextIndex + 1}: ${archiveSlides[nextIndex]?.title ?? ''}`)
    resetPlaybackClock()
  }, [activeIndex, resetPlaybackClock])

  const advanceAutomatically = useCallback(() => {
    setActiveIndex((currentIndex) => (currentIndex + 1) % archiveSlides.length)
  }, [])

  const selectSlide = useCallback(
    (slideIndex: number) => {
      setActiveIndex(slideIndex)
      setManualAnnouncement(`Slide ${slideIndex + 1}: ${archiveSlides[slideIndex]?.title ?? ''}`)
      resetPlaybackClock()
    },
    [resetPlaybackClock],
  )

  useEffect(() => {
    const handleVisibilityChange = () => setIsDocumentVisible(!document.hidden)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [])

  useEffect(() => {
    const handleFullscreenChange = () => {
      const archiveIsFullscreen = document.fullscreenElement === archiveRef.current
      setIsFullscreen(archiveIsFullscreen)
      setFullscreenError(null)

      if (archiveIsFullscreen) {
        archiveStageRef.current?.focus()
      } else if (wasFullscreenRef.current) {
        presentationButtonRef.current?.focus()
      }

      wasFullscreenRef.current = archiveIsFullscreen
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  useEffect(() => {
    if (!isPlaying || !isDocumentVisible || prefersReducedMotion) {
      return undefined
    }

    const timeoutId = window.setTimeout(
      advanceAutomatically,
      slideDurationSeconds * MILLISECONDS_PER_SECOND,
    )
    return () => window.clearTimeout(timeoutId)
  }, [
    activeIndex,
    advanceAutomatically,
    isDocumentVisible,
    isPlaying,
    playbackRevision,
    prefersReducedMotion,
    slideDurationSeconds,
  ])

  function commitSlideDuration() {
    const normalizedDraft = slideDurationDraft.trim()
    const parsedDuration = Number(normalizedDraft)
    const durationIsValid =
      normalizedDraft.length > 0 &&
      Number.isSafeInteger(parsedDuration) &&
      parsedDuration >= ARCHIVE_MIN_SLIDE_DURATION_SECONDS &&
      parsedDuration <= ARCHIVE_MAX_SLIDE_DURATION_SECONDS

    if (!durationIsValid) {
      setSlideDurationError(
        `Enter a whole number from ${ARCHIVE_MIN_SLIDE_DURATION_SECONDS} through ${ARCHIVE_MAX_SLIDE_DURATION_SECONDS} seconds.`,
      )
      return
    }

    setSlideDurationDraft(String(parsedDuration))
    setSlideDurationError(null)

    if (parsedDuration !== slideDurationSeconds) {
      setSlideDurationSeconds(parsedDuration)
      resetPlaybackClock()
    }
  }

  function handleSlideDurationKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      event.preventDefault()
      commitSlideDuration()
    }
  }

  function handleArchiveKeyboard(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.repeat || isInteractiveControl(event.target)) {
      return
    }

    if (event.key === 'ArrowLeft') {
      showPrevious()
    } else if (event.key === 'ArrowRight') {
      showNext()
    } else if (event.key === ' ' && !prefersReducedMotion) {
      event.preventDefault()
      setIsPlaying((currentValue) => !currentValue)
    }
  }

  function resumePresentation() {
    archiveStageRef.current?.focus()
    setIsPlaying(true)
  }

  async function enterFullscreen() {
    setFullscreenError(null)

    try {
      if (archiveRef.current?.requestFullscreen) {
        await archiveRef.current.requestFullscreen()
        archiveStageRef.current?.focus()
      } else {
        setFullscreenError('Presentation mode is not supported in this browser.')
      }
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'The browser declined presentation mode.'
      setFullscreenError(`Presentation mode could not start: ${message}`)
    }
  }

  const progressValue = ((activeIndex + 1) / archiveSlides.length) * 100
  const isPlaybackActive = isPlaying && !prefersReducedMotion
  const showManualPresentationControls = prefersReducedMotion || !isPlaybackActive

  return (
    <section className="archive-page" id="archive" aria-labelledby="archive-title">
      <header className="archive-intro section-shell">
        <div>
          <h1 id="archive-title">{siteCopy.archiveTitle}</h1>
        </div>
      </header>

      <div className="archive-shell" ref={archiveRef}>
        <div
          className="archive-stage"
          ref={archiveStageRef}
          tabIndex={0}
          aria-label={`${
            prefersReducedMotion
              ? 'Presentation stage. Use left and right arrow keys to move.'
              : `Presentation stage. Use left and right arrow keys to move, or Space to ${
                  isPlaybackActive ? 'pause' : 'resume'
                }.`
          }${isFullscreen ? ' Press Escape to exit presentation mode.' : ''}`}
          onKeyDown={handleArchiveKeyboard}
        >
          {archiveSlides.map((slide, index) => {
            const isActive = index === activeIndex

            return (
              <figure
                className={isActive ? 'archive-slide is-active' : 'archive-slide'}
                key={slide.title}
                aria-hidden={!isActive}
              >
                <img
                  className="slide-image"
                  src={slide.image}
                  alt={isActive ? slide.imageAlt : ''}
                  style={{ objectPosition: slide.imagePosition ?? 'center' }}
                  loading={index < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                <div className="slide-scrim" />
                <figcaption>
                  <span className="slide-brand slide-brand--light">
                    <img src="/assets/seepdeek-logo.png" alt="" />
                  </span>
                  <div className="slide-copy">
                    <h2>{slide.title}</h2>
                    <p className="slide-body">{slide.body}</p>
                    <TelemetryLine items={slide.telemetry} />
                  </div>
                </figcaption>
              </figure>
            )
          })}

          <p className="visually-hidden" aria-live="polite" aria-atomic="true">
            {manualAnnouncement}
          </p>

          <div className="slide-counter" aria-hidden="true">
            <strong>{String(activeIndex + 1).padStart(2, '0')}</strong>
            <span>/ {String(archiveSlides.length).padStart(2, '0')}</span>
          </div>

          {isFullscreen && showManualPresentationControls ? (
            <div className="presentation-toolbar">
              <button type="button" onClick={showPrevious} aria-label="Previous slide">
                <span aria-hidden="true">←</span>
              </button>
              {!prefersReducedMotion ? (
                <button type="button" onClick={resumePresentation} aria-label="Resume slideshow">
                  <span aria-hidden="true">▶</span>
                </button>
              ) : null}
              <button type="button" onClick={showNext} aria-label="Next slide">
                <span aria-hidden="true">→</span>
              </button>
            </div>
          ) : null}
        </div>

        <div className="archive-controls">
          <div className="archive-progress-group">
            <div className="archive-progress-meta">
              <span>
                Slide {activeIndex + 1} of {archiveSlides.length}
              </span>
              <span>
                {isPlaybackActive ? 'Continuous loop on' : 'Loop paused'} · {slideDurationSeconds}s
                per slide
              </span>
            </div>
            <div
              className="archive-progress"
              role="progressbar"
              aria-label="Presentation progress"
              aria-valuemin={1}
              aria-valuemax={archiveSlides.length}
              aria-valuenow={activeIndex + 1}
            >
              <span style={{ width: `${progressValue}%` }} />
            </div>
            <div className="slide-selectors" aria-label="Choose a slide">
              {archiveSlides.map((slide, index) => (
                <button
                  type="button"
                  key={slide.title}
                  className={index === activeIndex ? 'is-active' : ''}
                  aria-label={`Show slide ${index + 1}: ${slide.title}`}
                  aria-current={index === activeIndex ? 'step' : undefined}
                  onClick={() => selectSlide(index)}
                >
                  <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="archive-timing-settings">
            <label className="slide-duration-field">
              <span>Seconds per slide</span>
              <input
                type="number"
                inputMode="numeric"
                min={ARCHIVE_MIN_SLIDE_DURATION_SECONDS}
                max={ARCHIVE_MAX_SLIDE_DURATION_SECONDS}
                step={ARCHIVE_SLIDE_DURATION_STEP_SECONDS}
                value={slideDurationDraft}
                aria-invalid={slideDurationError ? true : undefined}
                aria-describedby={
                  slideDurationError
                    ? `${SLIDE_DURATION_HELP_ID} ${SLIDE_DURATION_ERROR_ID}`
                    : SLIDE_DURATION_HELP_ID
                }
                onChange={(event) => {
                  setSlideDurationDraft(event.currentTarget.value)
                  setSlideDurationError(null)
                }}
                onBlur={() => commitSlideDuration()}
                onKeyDown={handleSlideDurationKeyDown}
              />
            </label>
            <p className="slide-duration-help" id={SLIDE_DURATION_HELP_ID}>
              Whole seconds from {ARCHIVE_MIN_SLIDE_DURATION_SECONDS}–
              {ARCHIVE_MAX_SLIDE_DURATION_SECONDS}. Press Enter or leave the field to apply; the
              current slide then restarts its timer.
            </p>
            {slideDurationError ? (
              <p className="slide-duration-error" id={SLIDE_DURATION_ERROR_ID} role="alert">
                {slideDurationError}
              </p>
            ) : null}
          </div>

          <div className="control-buttons">
            <button type="button" onClick={showPrevious}>
              <span aria-hidden="true">←</span> Previous
            </button>
            <button
              type="button"
              disabled={prefersReducedMotion}
              onClick={() => setIsPlaying((currentValue) => !currentValue)}
            >
              <span aria-hidden="true">{isPlaybackActive ? 'Ⅱ' : '▶'}</span>
              {prefersReducedMotion
                ? 'Auto-play off'
                : isPlaybackActive
                  ? 'Pause future'
                  : 'Resume future'}
            </button>
            <button type="button" onClick={showNext}>
              Next <span aria-hidden="true">→</span>
            </button>
            <button
              ref={presentationButtonRef}
              type="button"
              onClick={() => void enterFullscreen()}
            >
              Enter presentation <span aria-hidden="true">↗</span>
            </button>
          </div>

          <p className="keyboard-hint">
            Keyboard on stage: ← → moves
            {prefersReducedMotion ? '' : ` · Space ${isPlaybackActive ? 'pauses' : 'resumes'}`}
          </p>
          {prefersReducedMotion ? (
            <p className="motion-note">Auto-play is off because reduced motion is enabled.</p>
          ) : null}
          {fullscreenError ? (
            <p className="fullscreen-error" role="alert">
              <span aria-hidden="true">!</span> {fullscreenError}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  )
}
