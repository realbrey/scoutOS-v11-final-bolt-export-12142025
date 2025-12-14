export interface Signal {
  id: string;
  message: string;
  icon: string;
  type: 'breaking' | 'trending' | 'acquisition' | 'milestone';
  timestamp: Date;
}

const artists = [
  'The Weeknd',
  'Ed Sheeran',
  'Post Malone',
  'Billie Eilish',
  'Harry Styles',
  'Taylor Swift',
  'Dua Lipa',
  'The Chainsmokers',
];

const publishers = [
  'Universal Music Group',
  'Sony Music',
  'Warner Bros',
  'Kobalt',
  'Reservoir',
];

const songs = [
  'Shape of You',
  'Blinding Lights',
  'Running Up That Hill',
  'Sunflower',
  'As It Was',
  'Levitating',
  'Anti-Hero',
  'Closer',
];

const breakingHeadlines = [
  `Breaking: ${publishers[Math.floor(Math.random() * publishers.length)]} acquires catalog rights for ${
    artists[Math.floor(Math.random() * artists.length)]
  }...`,
  `Breaking: New streaming deal announced with Spotify for ${artists[Math.floor(Math.random() * artists.length)]} catalog...`,
  `Breaking: Major producer ${artists[Math.floor(Math.random() * artists.length)]} rights now available for investment...`,
];

const trendingHeadlines = [
  `Trending: "${songs[Math.floor(Math.random() * songs.length)]}" streams up ${
    Math.floor(Math.random() * 500) + 100
  }% this week...`,
  `Trending: ${artists[Math.floor(Math.random() * artists.length)]} catalog gaining momentum in Southeast Asia...`,
  `Trending: Rights to "${songs[Math.floor(Math.random() * songs.length)]}" showing 300% growth in TikTok plays...`,
];

const acquisitionHeadlines = [
  `Acquisition Alert: ${artists[Math.floor(Math.random() * artists.length)]} back catalog acquired at ${Math.floor(
    Math.random() * 50 + 10
  )}M valuation...`,
  `Portfolio Update: ${songs[Math.floor(Math.random() * songs.length)]} added to available rights pool...`,
];

const milestoneHeadlines = [
  `Milestone: ${artists[Math.floor(Math.random() * artists.length)]} catalog hits 100B+ lifetime streams...`,
  `Milestone: Synch rights for "${songs[Math.floor(Math.random() * songs.length)]}" approved for commercial use...`,
];

export function generateSignals(count: number = 6): Signal[] {
  const allHeadlines = [
    ...breakingHeadlines.map((msg) => ({ message: msg, icon: '⚠️', type: 'breaking' as const })),
    ...trendingHeadlines.map((msg) => ({ message: msg, icon: '📈', type: 'trending' as const })),
    ...acquisitionHeadlines.map((msg) => ({ message: msg, icon: '🎯', type: 'acquisition' as const })),
    ...milestoneHeadlines.map((msg) => ({ message: msg, icon: '🏆', type: 'milestone' as const })),
  ];

  const shuffled = allHeadlines.sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, count);

  return selected.map((item, index) => ({
    id: `signal-${Date.now()}-${index}`,
    message: `${item.icon} ${item.message}`,
    icon: item.icon,
    type: item.type,
    timestamp: new Date(),
  }));
}

export function getRandomSignal(): Signal {
  const signals = generateSignals(1);
  return signals[0];
}
