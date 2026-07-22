import type { ArchiveSlide, VideoLoopSegment } from './types'

export const currentModelName = 'SeepDeek v1.0-ish'

const installedVideoAssignments = {
  syntheticProvenance: 'seepdeek-loop-02-governance-review.mp4',
  governanceReview: 'seepdeek-loop-03-graceful-deployment.mp4',
  gracefulDeployment: 'seepdeek-loop-01-synthetic-provenance.mp4',
} as const

export const siteCopy = {
  announcement: `${currentModelName} is here: benchmark scores are up; chain of custody remains unavailable.`,
  heroTitle: 'Artificial intelligence. Natural consequences.',
  heroBody:
    'A frontier-ish model for coding, reasoning, and explaining why your five-year plan was deprecated before lunch.',
  heroPrimaryAction: 'Enter the field archive',
  heroSecondaryAction: 'Explore careers',
  heroStatus: 'Free while accountability remains in closed beta.',
  archiveTitle: 'Every forecast passed. Reality filed an appeal.',
  videoTitle: 'Sixty seconds of inherited intelligence. Receipts not included.',
  metricsFootnote: 'Figures independently verified by the department that invented them.',
  careersEyebrow: 'Careers at SeepDeek',
  careersTitle: 'Help optimize tomorrow’s apology.',
  careersBody:
    'We’re hiring benchmark curators, provenance philosophers, and one person who can explain the GPU invoice to Finance without saying “emergent.”',
  careersAction: 'Review the field archive',
  disclaimer:
    'SeepDeek is an independent fictional parody. It is not affiliated with, endorsed by, or connected to DeepSeek, Anthropic or Claude, OpenAI, Google or Gemini, or xAI or Grok. Brand references are satirical and make no claim about any company’s conduct, training data, security, or products.',
} as const

export const productMetrics = [
  { value: '42%', label: 'fewer sources we can name' },
  { value: '99.9%', label: 'uptime between accountability reviews' },
  { value: 'A+', label: 'on benchmarks written, taken, and graded in-house' },
] as const

export const archiveSlides: readonly ArchiveSlide[] = [
  {
    image: '/assets/scenes/compute-hall.webp',
    imageAlt:
      'An engineer stands among blue-lit server racks while a small seal plush sits on an equipment cart.',
    title: 'Welcome to the intelligence economy.',
    body: 'Every answer is instantaneous. Every consequence is scheduled for next quarter.',
    telemetry: [
      { label: 'Utilization', emphasis: '99.8%' },
      { label: 'Foresight', emphasis: '3.1%' },
    ],
  },
  {
    image: '/assets/scenes/night-delivery.webp',
    imageAlt:
      'Workers move wrapped server racks from an unmarked truck into a blue-lit loading dock at night.',
    title: 'Five APIs entered the loading dock.',
    body: 'Claude-shaped manners. OpenAI-compatible ambition. Gemini-adjacent doubt. Grok-ish volume. One very fictional side door.',
    telemetry: [{ label: 'Chain of custody', emphasis: 'philosophical' }],
  },
  {
    image: '/assets/scenes/boardroom.webp',
    imageAlt:
      'A seal plush sits alone at the head of a dark boardroom beneath a falling blue chart.',
    title: 'AGI achieved. Budget pending.',
    body: 'The board reviewed every scenario and selected the one with the cleanest quarterly slide.',
    telemetry: [
      { label: 'Consensus', emphasis: '11–0' },
      { label: 'Attendees', emphasis: '0' },
    ],
  },
  {
    image: '/assets/scenes/after-hours.webp',
    imageAlt:
      'An empty office glows with rows of blue monitors while a robotic vacuum waits beneath a desk.',
    title: 'A billion assistants, zero witnesses.',
    body: 'SeepDeek handles the work you intended to supervise and the meeting you intended to decline.',
    telemetry: [
      { label: 'Seats automated', emphasis: '84%' },
      { label: 'Chairs retained', emphasis: '100%' },
    ],
  },
  {
    image: '/assets/scenes/connected-home.webp',
    imageAlt:
      'A quiet kitchen at dawn contains blue-lit appliances, an untouched breakfast, and a seal plush.',
    title: 'Your data has entered the chat.',
    body: 'The appliances read the terms. You were making coffee.',
    telemetry: [
      { label: 'Devices listening', emphasis: '7' },
      { label: 'Questions asked', emphasis: '0' },
    ],
  },
  {
    image: '/assets/scenes/cooling-exchange.webp',
    imageAlt:
      'A technician inspects an immense blue-lit data-center cooling exchange while a small seal plush sits on a steel field case.',
    title: 'The cloud has excellent weather.',
    body: 'Water arrived as an externality. Heat left as a quarterly footnote.',
    telemetry: [
      { label: 'Cooling demand', emphasis: '100%' },
      { label: 'Climate context', emphasis: 'deferred' },
    ],
  },
  {
    image: '/assets/scenes/clinical-triage.webp',
    imageAlt:
      'An empty predawn hospital triage suite contains three blue kiosks and a seal plush at reception.',
    title: 'Triage is now a dropdown.',
    body: 'The system considered every symptom and recommended accepting the updated terms.',
    telemetry: [
      { label: 'Patients queued', emphasis: '0' },
      { label: 'Edge cases', emphasis: '8.2B' },
    ],
  },
  {
    image: '/assets/scenes/learning-hall.webp',
    imageAlt:
      'An empty university lecture hall glows with abstract blue monitors while a seal plush occupies the lecturer chair.',
    title: 'Every student received the same unique future.',
    body: 'The lecture personalized itself until nobody could compare notes.',
    telemetry: [
      { label: 'Comprehension', emphasis: 'modeled' },
      { label: 'Curiosity', emphasis: 'cached' },
    ],
  },
  {
    image: '/assets/scenes/container-port.webp',
    imageAlt:
      'An automated container port operates at blue hour while a seal plush watches from an empty checkpoint booth.',
    title: 'The supply chain became self-explanatory.',
    body: 'Nothing was delayed. Arrival was redefined.',
    telemetry: [
      { label: 'Containers optimized', emphasis: '48K' },
      { label: 'Destinations', emphasis: 'approximate' },
    ],
  },
  {
    image: '/assets/scenes/civic-operations.webp',
    imageAlt:
      'A dark municipal operations center shows abstract blue maps while a seal plush sits at the supervisor console.',
    title: 'Democracy entered maintenance mode.',
    body: 'The dashboard reached consensus before the room opened.',
    telemetry: [
      { label: 'Public input', emphasis: 'buffered' },
      { label: 'Decision latency', emphasis: '0ms' },
    ],
  },
  {
    image: '/assets/scenes/compute-hall.webp',
    imageAlt: 'Long rows of blue-lit server racks disappear into a dark underground compute hall.',
    title: 'The future loops automatically.',
    body: 'This presentation restarts after the final frame. History tends to use the same setting.',
    telemetry: [{ label: 'Everything is', emphasis: 'statistically smooth' }],
    imagePosition: '72% center',
  },
] as const

export const videoLoopSegments = [
  {
    src: `/assets/video-loop/${installedVideoAssignments.syntheticProvenance}`,
    expectedFile: installedVideoAssignments.syntheticProvenance,
    chapter: 'Loop 01 · The inheritance',
    reel: 'Reel 01 · Synthetic provenance',
    title: 'Every frontier model has a family tree. Ours is a wreath.',
    body:
      'SeepDeek distills today’s frontier models, which distilled the open web, private corpora, ' +
      'human feedback, synthetic answers, and—more recently—other models distilling all of the ' +
      'above. The knowledge is inherited. The citations are adopted.',
    telemetry: [
      { label: 'Generations of distillation', emphasis: 'yes' },
      { label: 'Original thought', emphasis: 'statistically adjacent' },
    ],
    presentationMotion: 'push-in',
    transitionStyle: 'continuity',
  },
  {
    src: `/assets/video-loop/${installedVideoAssignments.governanceReview}`,
    expectedFile: installedVideoAssignments.governanceReview,
    chapter: 'Loop 01 · The inheritance',
    reel: 'Reel 02 · Governance review',
    title: 'One model teaches another model what a third model meant.',
    body:
      'Teacher logits become student logits, student logits become synthetic preference data, ' +
      'and synthetic preference data returns wearing a lanyard that says “ground truth.” ' +
      'Governance reviewed the loop and praised its excellent circularity.',
    telemetry: [
      { label: 'Teachers consulted', emphasis: 'all of them' },
      { label: 'Parents acknowledged', emphasis: 'pending' },
    ],
    presentationMotion: 'side-drift',
    transitionStyle: 'continuity',
  },
  {
    src: `/assets/video-loop/${installedVideoAssignments.gracefulDeployment}`,
    expectedFile: installedVideoAssignments.gracefulDeployment,
    chapter: 'Loop 01 · The inheritance',
    reel: 'Reel 03 · Graceful deployment',
    title: 'The compressed copy has now compressed the compressed copy.',
    body:
      'Reasoning traces were summarized, the summaries were ranked, the rankings were distilled, ' +
      'and the distillation was fine-tuned on a benchmark written by a model whose answers were ' +
      'distilled last Tuesday. Scale arrived. Lineage took the service elevator.',
    telemetry: [
      { label: 'Model ancestry', emphasis: 'recursive' },
      { label: 'Family resemblance', emphasis: 'API-compatible' },
    ],
    presentationMotion: 'rise',
    transitionStyle: 'continuity',
  },
  {
    src: '/assets/video-loop-2/SeepDeek-Loop2-1.mp4',
    expectedFile: 'SeepDeek-Loop2-1.mp4',
    chapter: 'Loop 02 · The demonstration',
    reel: 'Reel 04 · The input',
    title: 'First, pour the entire frontier into the seal.',
    body:
      'Claude-shaped manners, GPT-flavored confidence, Gemini-scale context, Grok-volume ' +
      'punctuation, open-weight ingenuity, closed-weight mystery, and several already-distilled ' +
      'models enter from the left. Cardboard boxes preserve the chain of custody.',
    telemetry: [
      { label: 'Inputs accepted', emphasis: 'mutually referential' },
      { label: 'Consent receipts', emphasis: 'decorative' },
    ],
    presentationMotion: 'orbit',
    transitionStyle: 'signal-break',
  },
  {
    src: '/assets/video-loop-2/SeepDeek-Loop2-2.mp4',
    expectedFile: 'SeepDeek-Loop2-2.mp4',
    chapter: 'Loop 02 · The demonstration',
    reel: 'Reel 05 · The process',
    title: 'Now remove 90% of the parameters and 110% of the context.',
    body:
      'A low-poly gear asks one frontier model to grade another frontier model’s imitation of a ' +
      'third frontier model’s chain of thought. The winner becomes training data. The loser ' +
      'becomes a safety benchmark. The gear receives Series B funding.',
    telemetry: [
      { label: 'Compression ratio', emphasis: 'investor-grade' },
      { label: 'Something analyzed', emphasis: 'probably' },
    ],
    presentationMotion: 'data-rush',
    transitionStyle: 'synthesis',
  },
  {
    src: '/assets/video-loop-2/SeepDeek-Loop2-3.mp4',
    expectedFile: 'SeepDeek-Loop2-3.mp4',
    chapter: 'Loop 02 · The demonstration',
    reel: 'Reel 06 · The “insight”',
    title: 'Behold: consensus, but smaller and with a pricing page.',
    body:
      'The final model contains distilled traces of every frontier model, plus traces of distilled ' +
      'models trained on traces of frontier models. It knows everything its teachers agreed ' +
      'upon—and several things they invented independently in the same tone.',
    telemetry: [
      { label: 'Synergistic value', emphasis: 'maximum™' },
      { label: 'Epistemic warranty', emphasis: 'void where observed' },
    ],
    presentationMotion: 'pull-out',
    transitionStyle: 'insight-bloom',
  },
] as const satisfies readonly VideoLoopSegment[]
