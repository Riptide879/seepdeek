import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react'
import {
  VIDEO_DURATION_TOLERANCE_SECONDS,
  VIDEO_SEGMENT_DURATION_SECONDS,
  VIDEO_SEGMENT_MIN_HEIGHT,
  VIDEO_SEGMENT_MIN_WIDTH,
} from '../config'
import { siteCopy, videoLoopSegments } from '../content'
import { getReducedMotionPreference, useReducedMotion } from '../hooks/useReducedMotion'
import { TelemetryLine } from './TelemetryLine'

type SegmentAvailability = 'checking' | 'ready' | 'missing' | 'invalid'

interface VideoPlayerState {
  readonly activeIndex: number
  readonly availability: readonly SegmentAvailability[]
  readonly playbackMessage: string | null
  readonly wantsPlayback: boolean
}

type VideoPlayerAction =
  | { readonly type: 'select'; readonly segmentIndex: number }
  | { readonly type: 'request-playback' }
  | { readonly type: 'pause' }
  | { readonly type: 'advance'; readonly segmentIndex: number }
  | { readonly type: 'segment-ready'; readonly segmentIndex: number }
  | {
      readonly type: 'segment-unavailable'
      readonly segmentIndex: number
      readonly status: 'missing' | 'invalid'
      readonly message: string
    }
  | { readonly type: 'playback-blocked' }
  | { readonly type: 'reduced-motion-enabled' }

function createInitialPlayerState(): VideoPlayerState {
  return {
    activeIndex: 0,
    availability: videoLoopSegments.map(() => 'checking'),
    playbackMessage: null,
    wantsPlayback: !getReducedMotionPreference(),
  }
}

function isInteractiveControl(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLButtonElement ||
    target instanceof HTMLAnchorElement ||
    target instanceof HTMLInputElement ||
    target instanceof HTMLSelectElement ||
    target instanceof HTMLTextAreaElement
  )
}

function nextReadyIndex(
  currentIndex: number,
  direction: 1 | -1,
  availability: readonly SegmentAvailability[],
): number | null {
  for (let offset = 1; offset <= availability.length; offset += 1) {
    const candidate =
      (currentIndex + direction * offset + availability.length) % availability.length

    if (availability[candidate] === 'ready') {
      return candidate
    }
  }

  return null
}

function updateAvailability(
  availability: readonly SegmentAvailability[],
  segmentIndex: number,
  status: SegmentAvailability,
): readonly SegmentAvailability[] {
  return availability.map((currentStatus, index) =>
    index === segmentIndex ? status : currentStatus,
  )
}

function videoPlayerReducer(state: VideoPlayerState, action: VideoPlayerAction): VideoPlayerState {
  switch (action.type) {
    case 'select':
      return {
        ...state,
        activeIndex: action.segmentIndex,
        playbackMessage: null,
        wantsPlayback: state.availability[action.segmentIndex] === 'ready' && state.wantsPlayback,
      }
    case 'request-playback': {
      if (state.availability[state.activeIndex] === 'ready') {
        return { ...state, playbackMessage: null, wantsPlayback: true }
      }

      const firstReadyIndex = state.availability.findIndex((status) => status === 'ready')
      if (firstReadyIndex === -1) {
        return {
          ...state,
          playbackMessage: `Add the ${videoLoopSegments.length} documented MP4 files to enable playback.`,
          wantsPlayback: false,
        }
      }

      return {
        ...state,
        activeIndex: firstReadyIndex,
        playbackMessage: null,
        wantsPlayback: true,
      }
    }
    case 'pause':
      return { ...state, playbackMessage: null, wantsPlayback: false }
    case 'advance':
      return { ...state, activeIndex: action.segmentIndex, playbackMessage: null }
    case 'segment-ready': {
      const availability = updateAvailability(state.availability, action.segmentIndex, 'ready')
      const activeSegmentIsUnavailable =
        availability[state.activeIndex] === 'missing' ||
        availability[state.activeIndex] === 'invalid'
      const activeSegmentBecameReady = action.segmentIndex === state.activeIndex
      const shouldRecoverToReadySegment =
        state.wantsPlayback && activeSegmentIsUnavailable && !activeSegmentBecameReady

      return {
        ...state,
        activeIndex: shouldRecoverToReadySegment ? action.segmentIndex : state.activeIndex,
        availability,
        playbackMessage:
          activeSegmentBecameReady || shouldRecoverToReadySegment ? null : state.playbackMessage,
      }
    }
    case 'segment-unavailable': {
      const availability = updateAvailability(
        state.availability,
        action.segmentIndex,
        action.status,
      )
      const activeSegmentIsUnavailable =
        availability[state.activeIndex] === 'missing' ||
        availability[state.activeIndex] === 'invalid'
      const replacementIndex =
        state.wantsPlayback && activeSegmentIsUnavailable
          ? nextReadyIndex(state.activeIndex, 1, availability)
          : null

      if (replacementIndex !== null) {
        return {
          ...state,
          activeIndex: replacementIndex,
          availability,
          playbackMessage: null,
        }
      }

      if (action.segmentIndex !== state.activeIndex) {
        return {
          ...state,
          availability,
          wantsPlayback:
            state.wantsPlayback &&
            (!activeSegmentIsUnavailable || availability.includes('checking')),
        }
      }

      return {
        ...state,
        availability,
        playbackMessage: action.message,
        wantsPlayback: state.wantsPlayback && availability.includes('checking'),
      }
    }
    case 'playback-blocked':
      return {
        ...state,
        playbackMessage: 'Playback was blocked. Use Play loop to continue.',
        wantsPlayback: false,
      }
    case 'reduced-motion-enabled':
      return { ...state, wantsPlayback: false }
  }
}

function validateVideoMaster(video: HTMLVideoElement): string | null {
  const durationIsValid =
    Number.isFinite(video.duration) &&
    Math.abs(video.duration - VIDEO_SEGMENT_DURATION_SECONDS) <= VIDEO_DURATION_TOLERANCE_SECONDS
  const dimensionsAreValid =
    video.videoWidth >= VIDEO_SEGMENT_MIN_WIDTH &&
    video.videoHeight >= VIDEO_SEGMENT_MIN_HEIGHT &&
    video.videoWidth * VIDEO_SEGMENT_MIN_HEIGHT === video.videoHeight * VIDEO_SEGMENT_MIN_WIDTH

  if (durationIsValid && dimensionsAreValid) {
    return null
  }

  return `Invalid video master. Expected a 16:9 video at ${VIDEO_SEGMENT_MIN_WIDTH}×${VIDEO_SEGMENT_MIN_HEIGHT} or larger and ${VIDEO_SEGMENT_DURATION_SECONDS}.00 seconds (±${VIDEO_DURATION_TOLERANCE_SECONDS.toFixed(2)} seconds).`
}

function describeAvailability(availability: readonly SegmentAvailability[]): string {
  const totalCount = availability.length
  const readyCount = availability.filter((status) => status === 'ready').length
  const invalidCount = availability.filter((status) => status === 'invalid').length

  if (readyCount === totalCount) {
    return `All ${totalCount} local segments are ready.`
  }

  if (invalidCount > 0) {
    return `${readyCount} of ${totalCount} local segments ready · ${invalidCount} invalid.`
  }

  if (readyCount === 0) {
    return `Awaiting the ${totalCount} generated MP4 files.`
  }

  return `${readyCount} of ${totalCount} local segments ready.`
}

export function VideoLoop() {
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([])
  const [playerState, dispatchPlayerAction] = useReducer(
    videoPlayerReducer,
    undefined,
    createInitialPlayerState,
  )
  const handleReducedMotionChange = useCallback((preferenceIsEnabled: boolean) => {
    if (!preferenceIsEnabled) {
      return
    }

    videoRefs.current.forEach((video) => video?.pause())
    dispatchPlayerAction({ type: 'reduced-motion-enabled' })
  }, [])
  const prefersReducedMotion = useReducedMotion(handleReducedMotionChange)
  const [isDocumentVisible, setIsDocumentVisible] = useState(() => !document.hidden)
  const [manualAnnouncement, setManualAnnouncement] = useState('')
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [fullscreenError, setFullscreenError] = useState<string | null>(null)
  const [transitionSerial, setTransitionSerial] = useState(0)
  const shellRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const presentationButtonRef = useRef<HTMLButtonElement>(null)
  const wasFullscreenRef = useRef(false)
  const { activeIndex, availability, playbackMessage, wantsPlayback } = playerState

  const activeSegment = videoLoopSegments[activeIndex] ?? videoLoopSegments[0]
  const readyIndices = useMemo(
    () => availability.flatMap((status, index) => (status === 'ready' ? [index] : [])),
    [availability],
  )
  const activeSegmentIsReady = availability[activeIndex] === 'ready'
  const playbackIsActive = wantsPlayback && activeSegmentIsReady && isDocumentVisible

  const announceSegment = useCallback((segmentIndex: number) => {
    const segment = videoLoopSegments[segmentIndex]
    setManualAnnouncement(`Reel ${segmentIndex + 1}: ${segment?.title ?? ''}`)
  }, [])

  const selectSegment = useCallback(
    (segmentIndex: number) => {
      const destinationVideo = videoRefs.current[segmentIndex]
      if (destinationVideo) {
        destinationVideo.currentTime = 0
      }

      dispatchPlayerAction({ type: 'select', segmentIndex })
      setTransitionSerial((currentSerial) => currentSerial + 1)
      announceSegment(segmentIndex)
    },
    [announceSegment],
  )

  const showPrevious = useCallback(() => {
    const previousIndex = activeIndex === 0 ? videoLoopSegments.length - 1 : activeIndex - 1
    selectSegment(previousIndex)
  }, [activeIndex, selectSegment])

  const showNext = useCallback(() => {
    selectSegment((activeIndex + 1) % videoLoopSegments.length)
  }, [activeIndex, selectSegment])

  useEffect(() => {
    const handleVisibilityChange = () => setIsDocumentVisible(!document.hidden)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [])

  useEffect(() => {
    const handleFullscreenChange = () => {
      const loopIsFullscreen = document.fullscreenElement === shellRef.current
      setIsFullscreen(loopIsFullscreen)
      setFullscreenError(null)

      if (loopIsFullscreen) {
        stageRef.current?.focus()
      } else if (wasFullscreenRef.current) {
        presentationButtonRef.current?.focus()
      }

      wasFullscreenRef.current = loopIsFullscreen
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  useEffect(() => {
    const video = videoRefs.current[activeIndex]

    videoRefs.current.forEach((candidate, candidateIndex) => {
      if (candidateIndex !== activeIndex) {
        candidate?.pause()
      }
    })

    if (!video || !activeSegmentIsReady) {
      return
    }

    if (!wantsPlayback || !isDocumentVisible) {
      video.pause()
      return
    }

    let effectIsCurrent = true
    const playPromise = video.play()
    if (playPromise) {
      void playPromise.catch(() => {
        if (effectIsCurrent) {
          dispatchPlayerAction({ type: 'playback-blocked' })
        }
      })
    }

    return () => {
      effectIsCurrent = false
    }
  }, [activeIndex, activeSegmentIsReady, isDocumentVisible, wantsPlayback])

  function togglePlayback() {
    if (wantsPlayback && activeSegmentIsReady) {
      dispatchPlayerAction({ type: 'pause' })
      return
    }

    if (isFullscreen) {
      stageRef.current?.focus()
    }

    dispatchPlayerAction({ type: 'request-playback' })
  }

  function handleEnded() {
    const nextIndex = nextReadyIndex(activeIndex, 1, availability)

    if (nextIndex === null) {
      dispatchPlayerAction({ type: 'pause' })
      return
    }

    if (nextIndex === activeIndex) {
      const video = videoRefs.current[activeIndex]
      if (video) {
        video.currentTime = 0
        void video.play().catch(() => {
          dispatchPlayerAction({ type: 'playback-blocked' })
        })
      }
      return
    }

    const nextVideo = videoRefs.current[nextIndex]
    if (nextVideo) {
      nextVideo.currentTime = 0
    }

    dispatchPlayerAction({ type: 'advance', segmentIndex: nextIndex })
    setTransitionSerial((currentSerial) => currentSerial + 1)
  }

  function handleVideoError(segmentIndex: number) {
    const expectedFile = videoLoopSegments[segmentIndex]?.expectedFile ?? 'the expected video file'
    dispatchPlayerAction({
      type: 'segment-unavailable',
      segmentIndex,
      status: 'missing',
      message: `Could not play ${expectedFile}. Check its encoding and path.`,
    })
  }

  function handleVideoMetadata(segmentIndex: number, video: HTMLVideoElement) {
    const validationMessage = validateVideoMaster(video)
    if (validationMessage) {
      dispatchPlayerAction({
        type: 'segment-unavailable',
        segmentIndex,
        status: 'invalid',
        message: validationMessage,
      })
      return
    }

    dispatchPlayerAction({ type: 'segment-ready', segmentIndex })
  }

  function handleStageKeyboard(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.repeat || isInteractiveControl(event.target)) {
      return
    }

    if (event.key === 'ArrowLeft') {
      showPrevious()
    } else if (event.key === 'ArrowRight') {
      showNext()
    } else if (event.key === ' ') {
      event.preventDefault()
      togglePlayback()
    }
  }

  async function enterFullscreen() {
    setFullscreenError(null)

    try {
      if (shellRef.current?.requestFullscreen) {
        await shellRef.current.requestFullscreen()
        stageRef.current?.focus()
      } else {
        setFullscreenError('Presentation mode is not supported in this browser.')
      }
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'The browser declined presentation mode.'
      setFullscreenError(`Presentation mode could not start: ${message}`)
    }
  }

  const availabilitySummary = describeAvailability(availability)
  const activeAvailability = availability[activeIndex]
  const awaitingTitle =
    activeAvailability === 'checking'
      ? 'Checking local video slot'
      : activeAvailability === 'invalid'
        ? 'Invalid video master'
        : 'Awaiting transmission'
  const showManualPresentationControls =
    prefersReducedMotion || !playbackIsActive || !activeSegmentIsReady

  return (
    <section className="video-loop-page" id="video" aria-labelledby="video-loop-title">
      <header className="video-loop-intro section-shell">
        <div>
          <h1 id="video-loop-title">{siteCopy.videoTitle}</h1>
          <p className="video-loop-deck">
            Two connected trilogies. Six ten-second reels. One fictional model distilled from
            frontier models, distilled models, and distilled models distilled from other distilled
            models until provenance becomes a tasteful gradient.
          </p>
        </div>
      </header>

      <div className="video-loop-shell" ref={shellRef}>
        <div
          className={`video-loop-stage video-loop-stage--${activeSegment.transitionStyle}`}
          ref={stageRef}
          tabIndex={0}
          aria-label={`Video loop stage. Use left and right arrow keys to change reels, or Space to play and pause.${
            isFullscreen ? ' Press Escape to exit presentation mode.' : ''
          }`}
          onKeyDown={handleStageKeyboard}
        >
          {videoLoopSegments.map((segment, index) => {
            const mediaIsActive = index === activeIndex && activeSegmentIsReady
            const mediaIsPlaying = mediaIsActive && playbackIsActive
            const mediaClassName = `video-loop-media video-loop-media--${segment.presentationMotion}${
              mediaIsActive ? ' is-active' : ''
            }${mediaIsPlaying ? ' is-playing' : ''}`

            return (
              <video
                key={segment.src}
                ref={(element) => {
                  videoRefs.current[index] = element
                }}
                className={mediaClassName}
                muted
                playsInline
                preload="auto"
                aria-hidden="true"
                onLoadedMetadata={(event) => handleVideoMetadata(index, event.currentTarget)}
                onEnded={index === activeIndex ? handleEnded : undefined}
                onError={() => handleVideoError(index)}
              >
                <source src={segment.src} type="video/mp4" />
              </video>
            )
          })}

          {!activeSegmentIsReady ? (
            <div
              className="video-awaiting"
              aria-label={`${awaitingTitle}: ${activeSegment.expectedFile}`}
            >
              <span aria-hidden="true" />
              <strong>{awaitingTitle}</strong>
              <code>{activeSegment.expectedFile}</code>
            </div>
          ) : null}

          <div className="video-loop-scrim" />
          {transitionSerial > 0 ? (
            <div
              key={transitionSerial}
              className={`video-loop-transition video-loop-transition--${activeSegment.transitionStyle}`}
              aria-hidden="true"
            >
              <span />
            </div>
          ) : null}
          <div className="video-loop-overlay">
            <div className="video-loop-masthead">
              <span className="slide-brand slide-brand--light">
                <img src="/assets/seepdeek-logo.png" alt="" />
              </span>
            </div>
            <div className="video-loop-copy">
              <p className="video-loop-chapter">{activeSegment.chapter}</p>
              <h2>{activeSegment.title}</h2>
              <p className="video-loop-body">{activeSegment.body}</p>
              <TelemetryLine items={activeSegment.telemetry} />
            </div>
          </div>

          <p className="visually-hidden" aria-live="polite" aria-atomic="true">
            {manualAnnouncement}
          </p>

          {isFullscreen && showManualPresentationControls ? (
            <div className="video-presentation-toolbar">
              <button type="button" onClick={showPrevious} aria-label="Previous reel">
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                onClick={togglePlayback}
                disabled={readyIndices.length === 0}
                aria-label={playbackIsActive ? 'Pause video loop' : 'Play video loop'}
              >
                <span aria-hidden="true">{playbackIsActive ? 'Ⅱ' : '▶'}</span>
              </button>
              <button type="button" onClick={showNext} aria-label="Next reel">
                <span aria-hidden="true">→</span>
              </button>
            </div>
          ) : null}
        </div>

        <div className="video-loop-controls">
          <div className="video-loop-status">
            <span>{availabilitySummary}</span>
            <span>
              Reel {activeIndex + 1} of {videoLoopSegments.length} ·{' '}
              {VIDEO_SEGMENT_DURATION_SECONDS} seconds
            </span>
          </div>

          <div className="video-segment-selectors" aria-label="Choose a video reel">
            {videoLoopSegments.map((segment, index) => (
              <button
                type="button"
                key={segment.expectedFile}
                className={index === activeIndex ? 'is-active' : ''}
                aria-label={`Show ${segment.reel}: ${segment.title}`}
                aria-current={index === activeIndex ? 'step' : undefined}
                onClick={() => selectSegment(index)}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                <span className="video-selector-copy">
                  <small>{segment.reel}</small>
                  <strong>{segment.title}</strong>
                </span>
                <small>{availability[index]}</small>
              </button>
            ))}
          </div>

          <div className="video-control-row">
            <button type="button" onClick={showPrevious}>
              <span aria-hidden="true">←</span> Previous reel
            </button>
            <button type="button" onClick={togglePlayback} disabled={readyIndices.length === 0}>
              <span aria-hidden="true">{playbackIsActive ? 'Ⅱ' : '▶'}</span>
              {playbackIsActive ? 'Pause loop' : 'Play loop'}
            </button>
            <button type="button" onClick={showNext}>
              Next reel <span aria-hidden="true">→</span>
            </button>
            <button
              ref={presentationButtonRef}
              type="button"
              onClick={() => void enterFullscreen()}
            >
              Enter presentation <span aria-hidden="true">↗</span>
            </button>
          </div>

          {prefersReducedMotion ? (
            <p className="motion-note">Auto-play is off because reduced motion is enabled.</p>
          ) : null}
          {playbackMessage ? (
            <p className="video-playback-message" role="status">
              {playbackMessage}
            </p>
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
