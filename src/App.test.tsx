import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import {
  ARCHIVE_DEFAULT_SLIDE_DURATION_SECONDS,
  ARCHIVE_MAX_SLIDE_DURATION_SECONDS,
  ARCHIVE_MIN_SLIDE_DURATION_SECONDS,
  ARCHIVE_SLIDE_DURATION_MS,
  ARCHIVE_SLIDE_DURATION_STEP_SECONDS,
  MILLISECONDS_PER_SECOND,
  VIDEO_SEGMENT_MIN_HEIGHT,
  VIDEO_SEGMENT_MIN_WIDTH,
} from './config'

const EXISTING_VIDEO_DURATION_SECONDS = 10.005
const INVALID_ASPECT_RATIO_HEIGHT = 800
const VERIFIED_VIDEO_SOURCE_ORDER = [
  '/assets/video-loop/seepdeek-loop-02-governance-review.mp4',
  '/assets/video-loop/seepdeek-loop-03-graceful-deployment.mp4',
  '/assets/video-loop/seepdeek-loop-01-synthetic-provenance.mp4',
  '/assets/video-loop-2/SeepDeek-Loop2-1.mp4',
  '/assets/video-loop-2/SeepDeek-Loop2-2.mp4',
  '/assets/video-loop-2/SeepDeek-Loop2-3.mp4',
] as const

function loadValidVideoMaster(video: HTMLVideoElement) {
  Object.defineProperties(video, {
    duration: { configurable: true, value: EXISTING_VIDEO_DURATION_SECONDS },
    videoHeight: { configurable: true, value: VIDEO_SEGMENT_MIN_HEIGHT },
    videoWidth: { configurable: true, value: VIDEO_SEGMENT_MIN_WIDTH },
  })
  fireEvent.loadedMetadata(video)
}

function installMutableMotionPreference() {
  const originalDescriptor = Object.getOwnPropertyDescriptor(window, 'matchMedia')
  const listeners = new Set<(event: MediaQueryListEvent) => void>()
  let motionIsReduced = false
  const mediaQuery = {
    get matches() {
      return motionIsReduced
    },
    media: '(prefers-reduced-motion: reduce)',
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) => {
      listeners.add(listener)
    },
    removeEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) => {
      listeners.delete(listener)
    },
    dispatchEvent: vi.fn(),
  } as unknown as MediaQueryList

  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    value: () => mediaQuery,
  })

  return {
    enableReducedMotion() {
      motionIsReduced = true
      const event = { matches: true, media: mediaQuery.media } as MediaQueryListEvent
      listeners.forEach((listener) => listener(event))
    },
    restore() {
      if (originalDescriptor) {
        Object.defineProperty(window, 'matchMedia', originalDescriptor)
      } else {
        Reflect.deleteProperty(window, 'matchMedia')
      }
    },
  }
}

function installFullscreenHarness(element: HTMLElement) {
  const originalFullscreenDescriptor = Object.getOwnPropertyDescriptor(
    document,
    'fullscreenElement',
  )
  const originalExitDescriptor = Object.getOwnPropertyDescriptor(document, 'exitFullscreen')
  const originalRequestDescriptor = Object.getOwnPropertyDescriptor(element, 'requestFullscreen')
  let fullscreenElement: Element | null = null

  Object.defineProperty(document, 'fullscreenElement', {
    configurable: true,
    get: () => fullscreenElement,
  })
  Object.defineProperty(element, 'requestFullscreen', {
    configurable: true,
    value: vi.fn(async () => {
      fullscreenElement = element
      document.dispatchEvent(new Event('fullscreenchange'))
    }),
  })
  Object.defineProperty(document, 'exitFullscreen', {
    configurable: true,
    value: vi.fn(async () => {
      fullscreenElement = null
      document.dispatchEvent(new Event('fullscreenchange'))
    }),
  })

  return {
    restore() {
      if (originalFullscreenDescriptor) {
        Object.defineProperty(document, 'fullscreenElement', originalFullscreenDescriptor)
      } else {
        Reflect.deleteProperty(document, 'fullscreenElement')
      }

      if (originalExitDescriptor) {
        Object.defineProperty(document, 'exitFullscreen', originalExitDescriptor)
      } else {
        Reflect.deleteProperty(document, 'exitFullscreen')
      }

      if (originalRequestDescriptor) {
        Object.defineProperty(element, 'requestFullscreen', originalRequestDescriptor)
      } else {
        Reflect.deleteProperty(element, 'requestFullscreen')
      }
    },
  }
}

describe('SeepDeek application', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '#product')
  })

  it('renders the product landing page with the legal parody disclosure', () => {
    const { container } = render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Artificial intelligence. Natural consequences.' }),
    ).toBeInTheDocument()
    expect(screen.getByText(/SeepDeek is an independent fictional parody/)).toBeInTheDocument()
    expect(screen.queryByText('Parody')).not.toBeInTheDocument()
    expect(screen.queryByText('Public inference console')).not.toBeInTheDocument()
    expect(screen.queryByText(/R0\.404/)).not.toBeInTheDocument()
    expect(screen.getAllByText(/SeepDeek v1\.0-ish/)).toHaveLength(2)
    expect(screen.queryByText(/Introducing SeepDeek/)).not.toBeInTheDocument()
    expect(screen.getByText(/chain of custody remains unavailable/)).toBeInTheDocument()
    expect(screen.getByText(/five-year plan was deprecated before lunch/)).toBeInTheDocument()
    expect(
      screen.getByText('Free while accountability remains in closed beta.'),
    ).toBeInTheDocument()
    expect(screen.getByText('A+')).toBeInTheDocument()
    expect(screen.getByText('fewer sources we can name')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Explore careers/ })).toHaveAttribute(
      'href',
      '#careers',
    )
    expect(screen.getByText(/explain the GPU invoice to Finance/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Review the field archive/ })).toBeInTheDocument()
    expect(screen.queryByText('View open roles')).not.toBeInTheDocument()
    expect(container.querySelector('a[href^="http"]')).not.toBeInTheDocument()
    expect(screen.queryByText('Model family')).not.toBeInTheDocument()
    expect(screen.queryByText('Selected research')).not.toBeInTheDocument()
  })

  it('switches to the archive, updates the URL, and advances with visible controls', async () => {
    const user = userEvent.setup()
    const { container } = render(<App />)

    await user.click(screen.getByRole('link', { name: 'Field Archive' }))

    expect(window.location.hash).toBe('#archive')
    expect(
      screen.getByRole('heading', { name: 'Every forecast passed. Reality filed an appeal.' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('main', { name: 'Every forecast passed. Reality filed an appeal.' }),
    ).toHaveFocus()
    expect(
      screen.getByRole('heading', { name: 'Welcome to the intelligence economy.' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByText(/Eleven fictional field notes from the timeline/),
    ).not.toBeInTheDocument()
    expect(screen.queryByText(/SeepDeek Futures Unit/)).not.toBeInTheDocument()
    const archiveTelemetry = container.querySelector('.archive-slide.is-active .telemetry-line')
    expect(archiveTelemetry?.tagName).toBe('P')
    expect(archiveTelemetry).toHaveTextContent('Utilization 99.8% · Foresight 3.1%')
    expect(archiveTelemetry?.querySelectorAll('strong')).toHaveLength(2)

    await user.click(screen.getByRole('button', { name: /Next/ }))
    expect(screen.getByText('Slide 2 of 11')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Five APIs entered the loading dock.' }),
    ).toBeInTheDocument()
    expect(container.querySelector('[aria-live="polite"]')).toHaveTextContent(
      'Slide 2: Five APIs entered the loading dock.',
    )
    expect(container.querySelectorAll('.archive-slide .slide-brand')).toHaveLength(11)
    expect(container.querySelectorAll('.archive-slide .slide-brand--light')).toHaveLength(11)
    expect(container.querySelector('.archive-slide .slide-brand--blue')).not.toBeInTheDocument()
    expect(container.querySelector('.archive-slide .slide-brand--dark')).not.toBeInTheDocument()
    expect(screen.queryByText('Field note 02 · Compatibility')).not.toBeInTheDocument()
    expect(screen.queryByText('SEEPDEEK // FICTIONAL ARCHIVE')).not.toBeInTheDocument()
  })

  it('returns the product URL to the product top', async () => {
    const user = userEvent.setup()
    window.history.replaceState(null, '', '#archive')
    render(<App />)

    await user.click(screen.getByRole('link', { name: 'Product' }))

    expect(window.location.hash).toBe('#product')
    expect(
      screen.getByRole('main', { name: 'Artificial intelligence. Natural consequences.' }),
    ).toHaveFocus()
  })

  it('supports arrow-key navigation in the archive', async () => {
    const user = userEvent.setup()
    window.history.replaceState(null, '', '#archive')
    render(<App />)

    screen.getByLabelText(/Presentation stage/).focus()
    await user.keyboard('{ArrowRight}')

    expect(screen.getByText('Slide 2 of 11')).toBeInTheDocument()
  })

  it('advances the archive on its continuous loop', () => {
    vi.useFakeTimers()
    window.history.replaceState(null, '', '#archive')
    const { container } = render(<App />)

    act(() => vi.advanceTimersByTime(ARCHIVE_SLIDE_DURATION_MS))

    expect(screen.getByText('Slide 2 of 11')).toBeInTheDocument()
    expect(container.querySelector('[aria-live="polite"]')).toBeEmptyDOMElement()
    vi.useRealTimers()
  })

  it('uses a ten-second archive default and applies a custom slide duration', () => {
    vi.useFakeTimers()
    window.history.replaceState(null, '', '#archive')

    try {
      render(<App />)
      const durationInput = screen.getByRole('spinbutton', { name: 'Seconds per slide' })
      expect(durationInput).toHaveValue(ARCHIVE_DEFAULT_SLIDE_DURATION_SECONDS)

      fireEvent.change(durationInput, {
        target: { value: String(ARCHIVE_MIN_SLIDE_DURATION_SECONDS) },
      })
      fireEvent.blur(durationInput)

      expect(
        screen.getByText(`Continuous loop on · ${ARCHIVE_MIN_SLIDE_DURATION_SECONDS}s per slide`),
      ).toBeInTheDocument()
      act(() =>
        vi.advanceTimersByTime(
          (ARCHIVE_MIN_SLIDE_DURATION_SECONDS - ARCHIVE_SLIDE_DURATION_STEP_SECONDS) *
            MILLISECONDS_PER_SECOND,
        ),
      )
      expect(screen.getByText('Slide 1 of 11')).toBeInTheDocument()

      act(() =>
        vi.advanceTimersByTime(ARCHIVE_SLIDE_DURATION_STEP_SECONDS * MILLISECONDS_PER_SECOND),
      )
      expect(screen.getByText('Slide 2 of 11')).toBeInTheDocument()
    } finally {
      vi.useRealTimers()
    }
  })

  it('keeps the active slide duration and explains invalid timing input', () => {
    window.history.replaceState(null, '', '#archive')
    render(<App />)
    const durationInput = screen.getByRole('spinbutton', { name: 'Seconds per slide' })

    fireEvent.change(durationInput, {
      target: {
        value: String(ARCHIVE_MIN_SLIDE_DURATION_SECONDS - ARCHIVE_SLIDE_DURATION_STEP_SECONDS),
      },
    })
    fireEvent.blur(durationInput)

    expect(screen.getByRole('alert')).toHaveTextContent(
      `Enter a whole number from ${ARCHIVE_MIN_SLIDE_DURATION_SECONDS} through ${ARCHIVE_MAX_SLIDE_DURATION_SECONDS} seconds.`,
    )
    expect(durationInput).toHaveAttribute('aria-invalid', 'true')
    expect(
      screen.getByText(`Continuous loop on · ${ARCHIVE_DEFAULT_SLIDE_DURATION_SECONDS}s per slide`),
    ).toBeInTheDocument()
  })

  it('restarts the slide dwell time after manual navigation', () => {
    vi.useFakeTimers()
    window.history.replaceState(null, '', '#archive')
    render(<App />)

    act(() => vi.advanceTimersByTime(ARCHIVE_SLIDE_DURATION_MS - 100))
    fireEvent.click(screen.getByRole('button', { name: /Next/ }))
    act(() => vi.advanceTimersByTime(100))

    expect(screen.getByText('Slide 2 of 11')).toBeInTheDocument()

    act(() => vi.advanceTimersByTime(ARCHIVE_SLIDE_DURATION_MS - 100))
    expect(screen.getByText('Slide 3 of 11')).toBeInTheDocument()
    vi.useRealTimers()
  })

  it('moves focus into the archive presentation and restores it after exit', async () => {
    const user = userEvent.setup()
    window.history.replaceState(null, '', '#archive')
    const { container } = render(<App />)
    const archiveShell = container.querySelector('.archive-shell') as HTMLDivElement
    const stage = screen.getByLabelText(/Presentation stage/)
    const enterButton = screen.getByRole('button', { name: /Enter presentation/ })
    const fullscreenHarness = installFullscreenHarness(archiveShell)

    try {
      await user.click(enterButton)

      await waitFor(() => expect(stage).toHaveFocus())
      expect(screen.queryByRole('button', { name: /Exit presentation/ })).not.toBeInTheDocument()
      expect(container.querySelector('.presentation-toolbar')).not.toBeInTheDocument()

      await act(async () => {
        await document.exitFullscreen()
      })
      await waitFor(() => expect(enterButton).toHaveFocus())
    } finally {
      fullscreenHarness.restore()
    }
  })

  it('routes to the third tab and presents intentional placeholders for missing videos', async () => {
    const user = userEvent.setup()
    const { container } = render(<App />)

    await user.click(screen.getByRole('link', { name: 'Demo' }))
    const videos = container.querySelectorAll('video')
    videos.forEach((video) => fireEvent.error(video))

    expect(window.location.hash).toBe('#video')
    expect(document.title).toBe('Demo — SeepDeek')
    expect(
      screen.getByRole('main', {
        name: 'Sixty seconds of inherited intelligence. Receipts not included.',
      }),
    ).toHaveFocus()
    expect(screen.getByRole('link', { name: 'Demo' })).toHaveAttribute('aria-current', 'page')
    await waitFor(() => expect(screen.getByText('Awaiting transmission')).toBeInTheDocument())
    expect(screen.queryByText(/Three connected ten-second web reels/)).not.toBeInTheDocument()
    expect(screen.queryByText(/Veo handoff registry/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/SeepDeek Motion Unit/)).not.toBeInTheDocument()
    expect(screen.queryByText('Fictional transmission')).not.toBeInTheDocument()
    expect(container.querySelector('.video-loop-reel-meta')).not.toBeInTheDocument()
    expect(container.querySelector('.video-loop-stage .slide-brand')).not.toBeInTheDocument()
    expect(container.querySelector('.video-loop-chapter')).not.toBeInTheDocument()
    expect(container.querySelector('.video-loop-body')).not.toBeInTheDocument()
    expect(container.querySelector('.video-loop-copy .telemetry-line')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Play loop' })).toBeDisabled()
    expect(screen.getByText('Awaiting the 6 generated MP4 files.')).toBeInTheDocument()
  })

  it('preloads ready video segments and loops them in order without automatic announcements', async () => {
    const user = userEvent.setup()
    const playSpy = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => undefined)
    window.history.replaceState(null, '', '#video')
    const { container } = render(<App />)

    const videos = container.querySelectorAll('video')
    expect(
      Array.from(videos, (video) => video.querySelector('source')?.getAttribute('src')),
    ).toEqual(VERIFIED_VIDEO_SOURCE_ORDER)
    expect(Array.from(videos, (video) => video.className)).toEqual([
      'video-loop-media video-loop-media--push-in',
      'video-loop-media video-loop-media--side-drift',
      'video-loop-media video-loop-media--rise',
      'video-loop-media video-loop-media--orbit',
      'video-loop-media video-loop-media--data-rush',
      'video-loop-media video-loop-media--pull-out',
    ])
    videos.forEach((video) => loadValidVideoMaster(video))
    await waitFor(() =>
      expect(screen.getByText('All 6 local segments are ready.')).toBeInTheDocument(),
    )
    expect(container.querySelector('.video-loop-copy .telemetry-line')).not.toBeInTheDocument()
    expect(container.querySelector('.video-loop-body')).not.toBeInTheDocument()
    await waitFor(() => expect(playSpy).toHaveBeenCalledTimes(1))
    expect(container.querySelectorAll('.video-loop-media.is-playing')).toHaveLength(1)
    expect(videos[0]).toHaveClass('is-active', 'is-playing')
    const liveRegion = container.querySelector('.video-loop-stage [aria-live="polite"]')

    fireEvent.ended(videos[0] as HTMLVideoElement)
    await waitFor(() =>
      expect(
        screen.getByRole('heading', {
          name: 'One model teaches another model what a third model meant.',
        }),
      ).toBeInTheDocument(),
    )
    expect(playSpy).toHaveBeenCalledTimes(2)
    expect(videos[1]).toHaveClass('is-active', 'is-playing')
    expect(videos[0]).not.toHaveClass('is-playing')
    expect(liveRegion).toBeEmptyDOMElement()

    fireEvent.ended(videos[1] as HTMLVideoElement)
    await waitFor(() =>
      expect(
        screen.getByRole('heading', {
          name: 'The compressed copy has now compressed the compressed copy.',
        }),
      ).toBeInTheDocument(),
    )
    expect(playSpy).toHaveBeenCalledTimes(3)

    fireEvent.ended(videos[2] as HTMLVideoElement)
    await waitFor(() =>
      expect(
        screen.getByRole('heading', {
          name: 'First, pour the entire frontier into the seal.',
        }),
      ).toBeInTheDocument(),
    )
    expect(playSpy).toHaveBeenCalledTimes(4)

    fireEvent.ended(videos[3] as HTMLVideoElement)
    await waitFor(() =>
      expect(
        screen.getByRole('heading', {
          name: 'Now remove 90% of the parameters and 110% of the context.',
        }),
      ).toBeInTheDocument(),
    )
    fireEvent.ended(videos[4] as HTMLVideoElement)
    await waitFor(() =>
      expect(
        screen.getByRole('heading', {
          name: 'Behold: consensus, but smaller and with a pricing page.',
        }),
      ).toBeInTheDocument(),
    )
    fireEvent.ended(videos[5] as HTMLVideoElement)
    await waitFor(() =>
      expect(
        screen.getByRole('heading', {
          name: 'Every frontier model has a family tree. Ours is a wreath.',
        }),
      ).toBeInTheDocument(),
    )
    expect(playSpy).toHaveBeenCalledTimes(7)

    const secondVideo = videos[1] as HTMLVideoElement
    secondVideo.currentTime = 4
    await user.click(screen.getByRole('button', { name: /Next reel/ }))
    expect(liveRegion).toHaveTextContent(
      'Reel 2: One model teaches another model what a third model meant.',
    )
    expect(secondVideo.currentTime).toBe(0)
  })

  it('rejects an unconformed Veo source with precise video-master guidance', async () => {
    window.history.replaceState(null, '', '#video')
    const { container } = render(<App />)
    const videos = container.querySelectorAll('video')
    const rawVeoSource = videos[0] as HTMLVideoElement

    Object.defineProperties(rawVeoSource, {
      duration: { configurable: true, value: 8 },
      videoHeight: { configurable: true, value: VIDEO_SEGMENT_MIN_HEIGHT },
      videoWidth: { configurable: true, value: VIDEO_SEGMENT_MIN_WIDTH },
    })
    fireEvent.loadedMetadata(rawVeoSource)
    fireEvent.error(videos[1] as HTMLVideoElement)
    videos.forEach((video, index) => {
      if (index > 0) fireEvent.error(video)
    })

    await waitFor(() => expect(screen.getByText('Invalid video master')).toBeInTheDocument())
    expect(screen.getByText('0 of 6 local segments ready · 1 invalid.')).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent(
      'Expected a 16:9 video at 1280×720 or larger and 10.00 seconds (±0.04 seconds).',
    )
    expect(screen.getByRole('button', { name: 'Play loop' })).toBeDisabled()
  })

  it('rejects a video master with the wrong aspect ratio', async () => {
    window.history.replaceState(null, '', '#video')
    const { container } = render(<App />)
    const videos = container.querySelectorAll('video')
    const wrongAspectRatioSource = videos[0] as HTMLVideoElement

    Object.defineProperties(wrongAspectRatioSource, {
      duration: { configurable: true, value: EXISTING_VIDEO_DURATION_SECONDS },
      videoHeight: { configurable: true, value: INVALID_ASPECT_RATIO_HEIGHT },
      videoWidth: { configurable: true, value: VIDEO_SEGMENT_MIN_WIDTH },
    })
    fireEvent.loadedMetadata(wrongAspectRatioSource)
    fireEvent.error(videos[1] as HTMLVideoElement)
    videos.forEach((video, index) => {
      if (index > 0) fireEvent.error(video)
    })

    await waitFor(() => expect(screen.getByText('Invalid video master')).toBeInTheDocument())
    expect(screen.getByRole('status')).toHaveTextContent('Expected a 16:9 video at 1280×720')
    expect(screen.getByRole('button', { name: 'Play loop' })).toBeDisabled()
  })

  it('pauses on a live reduced-motion change and permits deliberate playback', async () => {
    const user = userEvent.setup()
    const motionPreference = installMutableMotionPreference()
    const playSpy = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
    const pauseSpy = vi
      .spyOn(HTMLMediaElement.prototype, 'pause')
      .mockImplementation(() => undefined)
    window.history.replaceState(null, '', '#video')

    try {
      const { container } = render(<App />)
      loadValidVideoMaster(container.querySelector('video') as HTMLVideoElement)
      await waitFor(() => expect(playSpy).toHaveBeenCalledTimes(1))
      expect(container.querySelectorAll('.video-loop-media.is-playing')).toHaveLength(1)

      act(() => motionPreference.enableReducedMotion())

      expect(pauseSpy).toHaveBeenCalled()
      expect(container.querySelector('.video-loop-media.is-playing')).not.toBeInTheDocument()
      expect(
        screen.getByText('Auto-play is off because reduced motion is enabled.'),
      ).toBeInTheDocument()
      const playButton = screen.getByRole('button', { name: 'Play loop' })
      await user.click(playButton)
      await waitFor(() => expect(playSpy).toHaveBeenCalledTimes(2))
      expect(container.querySelectorAll('.video-loop-media.is-playing')).toHaveLength(1)
    } finally {
      motionPreference.restore()
    }
  })

  it('pauses video while the document is hidden and resumes when visible', async () => {
    const originalHiddenDescriptor = Object.getOwnPropertyDescriptor(document, 'hidden')
    const playSpy = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
    const pauseSpy = vi
      .spyOn(HTMLMediaElement.prototype, 'pause')
      .mockImplementation(() => undefined)
    let documentIsHidden = false
    Object.defineProperty(document, 'hidden', {
      configurable: true,
      get: () => documentIsHidden,
    })
    window.history.replaceState(null, '', '#video')

    try {
      const { container } = render(<App />)
      loadValidVideoMaster(container.querySelector('video') as HTMLVideoElement)
      await waitFor(() => expect(playSpy).toHaveBeenCalledTimes(1))
      expect(container.querySelectorAll('.video-loop-media.is-playing')).toHaveLength(1)

      documentIsHidden = true
      document.dispatchEvent(new Event('visibilitychange'))
      await waitFor(() => expect(pauseSpy).toHaveBeenCalled())
      expect(container.querySelector('.video-loop-media.is-playing')).not.toBeInTheDocument()

      documentIsHidden = false
      document.dispatchEvent(new Event('visibilitychange'))
      await waitFor(() => expect(playSpy).toHaveBeenCalledTimes(2))
      expect(container.querySelectorAll('.video-loop-media.is-playing')).toHaveLength(1)
    } finally {
      if (originalHiddenDescriptor) {
        Object.defineProperty(document, 'hidden', originalHiddenDescriptor)
      } else {
        Reflect.deleteProperty(document, 'hidden')
      }
    }
  })

  it('surfaces blocked playback as a persistent recovery control', async () => {
    const user = userEvent.setup()
    const playSpy = vi
      .spyOn(HTMLMediaElement.prototype, 'play')
      .mockRejectedValueOnce(new Error('Autoplay blocked'))
      .mockResolvedValue(undefined)
    window.history.replaceState(null, '', '#video')
    const { container } = render(<App />)

    loadValidVideoMaster(container.querySelector('video') as HTMLVideoElement)
    expect(
      await screen.findByText('Playback was blocked. Use Play loop to continue.'),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Play loop' }))
    await waitFor(() => expect(playSpy).toHaveBeenCalledTimes(2))
    expect(
      screen.queryByText('Playback was blocked. Use Play loop to continue.'),
    ).not.toBeInTheDocument()
  })

  it('moves focus into video presentation mode and restores it after exit', async () => {
    const user = userEvent.setup()
    window.history.replaceState(null, '', '#video')
    const { container } = render(<App />)
    const videoShell = container.querySelector('.video-loop-shell') as HTMLDivElement
    const stage = screen.getByLabelText(/Video loop stage/)
    const enterButton = screen.getByRole('button', { name: /Enter presentation/ })
    const fullscreenHarness = installFullscreenHarness(videoShell)

    try {
      await user.click(enterButton)
      await waitFor(() => expect(stage).toHaveFocus())
      expect(within(stage).getByRole('button', { name: 'Previous reel' })).toBeInTheDocument()
      expect(
        within(stage).queryByRole('button', { name: /Exit presentation/ }),
      ).not.toBeInTheDocument()

      await act(async () => {
        await document.exitFullscreen()
      })
      await waitFor(() => expect(enterButton).toHaveFocus())
    } finally {
      fullscreenHarness.restore()
    }
  })

  it('keeps reduced-motion fullscreen playback controls accurate and operable', async () => {
    const user = userEvent.setup()
    const motionPreference = installMutableMotionPreference()
    motionPreference.enableReducedMotion()
    const playSpy = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
    window.history.replaceState(null, '', '#video')
    const { container } = render(<App />)
    const videoShell = container.querySelector('.video-loop-shell') as HTMLDivElement
    const fullscreenHarness = installFullscreenHarness(videoShell)
    const stage = screen.getByLabelText(/Video loop stage/)

    try {
      loadValidVideoMaster(container.querySelector('video') as HTMLVideoElement)
      await user.click(screen.getByRole('button', { name: /Enter presentation/ }))

      const playButton = within(stage).getByRole('button', { name: 'Play video loop' })
      await user.click(playButton)
      await waitFor(() => expect(playSpy).toHaveBeenCalledTimes(1))
      const pauseButton = within(stage).getByRole('button', { name: 'Pause video loop' })
      expect(pauseButton).toHaveTextContent('Ⅱ')

      await user.click(pauseButton)
      expect(within(stage).getByRole('button', { name: 'Play video loop' })).toBeInTheDocument()
      expect(
        within(stage).queryByRole('button', { name: /Exit presentation/ }),
      ).not.toBeInTheDocument()
      await act(async () => {
        await document.exitFullscreen()
      })
    } finally {
      fullscreenHarness.restore()
      motionPreference.restore()
    }
  })

  it('returns from a missing reel to an available local segment when playback resumes', async () => {
    const user = userEvent.setup()
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => undefined)
    window.history.replaceState(null, '', '#video')
    const { container } = render(<App />)
    const videos = container.querySelectorAll('video')
    loadValidVideoMaster(videos[0] as HTMLVideoElement)
    fireEvent.error(videos[1] as HTMLVideoElement)
    fireEvent.error(videos[2] as HTMLVideoElement)

    await waitFor(() =>
      expect(screen.getByText('1 of 6 local segments ready.')).toBeInTheDocument(),
    )
    await user.click(
      screen.getByRole('button', {
        name: /Show Reel 02 · Governance review/,
      }),
    )
    expect(screen.getByText('Awaiting transmission')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Play loop' }))
    expect(
      screen.getByRole('heading', {
        name: 'Every frontier model has a family tree. Ours is a wreath.',
      }),
    ).toBeInTheDocument()
  })

  it('reveals and closes the fictional distillation report with the documented sequence', async () => {
    const user = userEvent.setup()
    render(<App />)
    const returnTarget = screen.getByRole('link', { name: 'SeepDeek product home' })
    returnTarget.focus()
    const sequence = [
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
    ]

    sequence.forEach((key) => fireEvent.keyDown(window, { key }))

    const report = screen.getByRole('dialog', { name: 'Distillation report' })
    expect(within(report).getByText('Parallel indecision')).toBeInTheDocument()
    expect(within(report).getByText(/No real weights, secrets, or claims/)).toBeInTheDocument()
    const closeButton = within(report).getByRole('button', { name: /Close report/ })
    expect(closeButton).toHaveFocus()

    fireEvent.keyDown(window, { key: 'Tab' })
    expect(closeButton).toHaveFocus()

    fireEvent.keyDown(window, { key: 'Escape' })
    expect(screen.queryByRole('dialog', { name: 'Distillation report' })).not.toBeInTheDocument()
    expect(returnTarget).toHaveFocus()

    await user.click(screen.getByRole('button', { name: 'Run fictional checksum' }))
    const reopenedReport = screen.getByRole('dialog', { name: 'Distillation report' })

    await user.click(within(reopenedReport).getByRole('button', { name: /Close report/ }))
    expect(screen.queryByRole('dialog', { name: 'Distillation report' })).not.toBeInTheDocument()
  })

  it('does not open the keyboard Easter egg over fullscreen presentation mode', () => {
    const originalFullscreenDescriptor = Object.getOwnPropertyDescriptor(
      document,
      'fullscreenElement',
    )
    Object.defineProperty(document, 'fullscreenElement', {
      configurable: true,
      value: document.body,
    })

    try {
      render(<App />)

      const sequence = [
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
      ]
      sequence.forEach((key) => fireEvent.keyDown(window, { key }))

      expect(screen.queryByRole('dialog', { name: 'Distillation report' })).not.toBeInTheDocument()
    } finally {
      if (originalFullscreenDescriptor) {
        Object.defineProperty(document, 'fullscreenElement', originalFullscreenDescriptor)
      } else {
        Reflect.deleteProperty(document, 'fullscreenElement')
      }
    }
  })
})
