// Single source of truth for all Stroved-specific content.
// Swap the values here, re-render, and the entire promo (video + landing) updates.
// When real Stroved content arrives, this file is the only one that needs edits.

export const brand = {
  name: 'Stroved',
  domain: 'stroved.com',
  tagline: 'Move with intent.',
  subTagline: 'The mindful movement app',
  colors: {
    ink: '#0A0A0A',
    inkSoft: '#52525B',
    paper: '#FAFAFA',
    card: '#FFFFFF',
    soft: '#F0F1F4',
    accent1: '#4F8CFF',
    accent2: '#A26BFA',
    accent3: '#FF8BD1',
  },
} as const;

export const hook = {
  eyebrow: 'Why Stroved',
  headline: ['Move', 'with', 'intent.'] as const,
  accentIndex: 2, // index in headline that gets gradient treatment
  sub: 'Designed for the way you scroll.',
};

export const features = [
  {
    eyebrow: 'Feature 01',
    headline: 'Track every stride',
    screen: 'ring' as const,
    screenTitle: 'Today',
    screenSubtitle: 'Saturday, May 23',
    steps: 8420,
    progress: 0.8, // 0..1 ring fill
    stats: [
      { label: 'Distance', value: '6.2 km' },
      { label: 'Active', value: '47 min' },
      { label: 'Calories', value: '412' },
    ],
  },
  {
    eyebrow: 'Feature 02',
    headline: 'See your patterns',
    screen: 'chart' as const,
    screenTitle: 'Weekly trend',
    screenSubtitle: '+24% vs last week',
    bars: [0.4, 0.55, 0.3, 0.7, 0.6, 0.85, 0.95],
    days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    summary: [
      { label: 'Best day', value: 'Sat' },
      { label: 'Avg / day', value: '7.4k' },
    ],
  },
  {
    eyebrow: 'Feature 03',
    headline: 'Build the habit',
    screen: 'streak' as const,
    screenTitle: 'Streak · 18 days',
    screenSubtitle: 'You’re on a roll.',
    streakDays: 18,
    gridCols: 7,
    gridRows: 8,
    filledCount: 46,
    recentStart: 28,
    nextMilestoneLabel: 'Next milestone',
    nextMilestoneValue: '21 day streak · in 3 days',
  },
] as const;

export const proof = {
  headline: 'Loved by movers.',
  rating: '4.9 · App Store',
  testimonials: [
    { who: 'Mara K.', body: 'Finally a step counter that doesn’t guilt-trip me.' },
    { who: 'Theo R.', body: 'The streaks turned daily walks into a habit I look forward to.' },
    { who: 'Iris P.', body: 'Beautiful design. Stays out of my way. I love it.' },
  ],
};

export const cta = {
  headline: 'Stroved.',
  sub: 'Move with intent.',
  button: 'Download for iPhone',
  bodyCopy: 'Download Stroved free on the App Store. No ads. No tracking. Just movement.',
  url: 'stroved.com',
  footer: '© Stroved · Made with ♥',
};

export const landing = {
  pageTitle: 'Stroved — Move with intent',
  heroEyebrow: 'The mindful movement app',
  heroHeadlineParts: ['Move with ', 'intent.'] as const,
  heroBody:
    "Stroved is the quietest fitness app you'll ever use. Track every stride, see your patterns, and build a habit that actually sticks.",
  primaryCta: 'Download for iPhone',
  secondaryCta: 'Watch the film',
  videoEyebrow: '30 seconds',
  videoHeadline: 'See Stroved in motion.',
  featuresEyebrow: 'Why Stroved',
  featuresHeadline: 'Built for the way you already move.',
};

export const featureCards = [
  {
    title: 'Track every stride',
    body: 'Live activity tracking that runs in the background — no battery drain, no fuss. Just open the app to see your day take shape.',
    accent: 'from-[#4F8CFF] to-[#A26BFA]',
  },
  {
    title: 'See your patterns',
    body: 'Weekly insights that turn raw numbers into a story. Discover when you move best and how to do more of it.',
    accent: 'from-[#A26BFA] to-[#FF8BD1]',
  },
  {
    title: 'Build the habit',
    body: 'Streaks, gentle reminders, and milestones that compound. Stroved keeps you going when motivation dips.',
    accent: 'from-[#FF8BD1] to-[#FF8BD1]',
  },
];

export type FeatureContent = (typeof features)[number];
export type ScreenKind = FeatureContent['screen'];
