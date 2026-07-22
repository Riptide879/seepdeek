export type PageId = 'product' | 'archive' | 'video'
export type VideoPresentationMotion =
  'push-in' | 'side-drift' | 'rise' | 'orbit' | 'data-rush' | 'pull-out'
export type VideoTransitionStyle = 'continuity' | 'signal-break' | 'synthesis' | 'insight-bloom'

export interface TelemetryItem {
  readonly label: string
  readonly emphasis: string
}

export interface ArchiveSlide {
  readonly image: string
  readonly imageAlt: string
  readonly title: string
  readonly body: string
  readonly telemetry: readonly TelemetryItem[]
  readonly imagePosition?: string
}

export interface VideoLoopSegment {
  readonly src: string
  readonly expectedFile: string
  readonly chapter: string
  readonly reel: string
  readonly title: string
  readonly body: string
  readonly telemetry: readonly TelemetryItem[]
  readonly presentationMotion: VideoPresentationMotion
  readonly transitionStyle: VideoTransitionStyle
}
