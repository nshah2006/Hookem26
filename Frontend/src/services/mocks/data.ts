import { Badge, LeaderboardEntry, Market, MarketCategory, NotificationItem, Position, User } from '@/types/models';

const categories: MarketCategory[] = ['Creators','TikTok / Reels','Music','Meme Coins','Internet Drama','Viral Posts','Streamer / YouTube','Celebrity / Influencer','AI Slop / Tech Hype','Discord / Reddit Lore','Sports Culture','Degenerate Forecasts'];
const prompts = [
  '@novaRiot hit 250k followers by month end',
  'this TikTok dance pass 3M views by Friday',
  '$BARKDOG touch $500M cap before June',
  'streamerHex drop an apology clip this week',
  'AI girlfriend app still trend next month',
  'leaked snippet outstream the official single',
  'subreddit beef spill onto X by tomorrow',
  'meme format survive another weekend',
  'creator collab video trend top 10 in 48h',
  'new challenge get banned before Monday'
];

const pick = <T,>(arr: T[], i: number) => arr[i % arr.length];
const rand = (seed: number, min: number, max: number) => Math.floor((Math.sin(seed * 77) * 10000 % 1 + 1) / 2 * (max - min) + min);

export const markets: Market[] = Array.from({ length: 42 }).map((_, i) => {
  const yes = rand(i + 3, 31, 79);
  const deadline = new Date(Date.now() + (i + 1) * 1.4e8).toISOString();
  return {
    id: `m${i + 1}`,
    title: `Will ${pick(prompts, i)}?`,
    category: pick(categories, i),
    deadline,
    yes,
    no: 100 - yes,
    volume: rand(i + 9, 16000, 880000),
    traders: rand(i + 21, 120, 7800),
    status: pick(['moving', 'ending soon', 'chaos', 'hot'], i),
    thumbnail: ['🔥', '🎤', '📈', '🧠', '💥'][i % 5],
    sentiment: ['crowd leaning YES', 'split room', 'whales buying NO', 'retail piling in'][i % 4],
    criteria: 'Resolves by public timestamped evidence from platform analytics or official statements.',
    history: Array.from({ length: 16 }).map((__, idx) => ({ t: idx, yes: Math.max(10, Math.min(90, yes + rand(i * idx + 11, -8, 8))), no: 0 }))
      .map((h) => ({ ...h, no: 100 - h.yes }))
  };
});

export const leaderboard: LeaderboardEntry[] = Array.from({ length: 10 }).map((_, i) => ({
  id: `u${i + 1}`,
  rank: i + 1,
  username: ['doomoracle', 'trendsnipr', 'coinwitch', 'cliphunter', 'dramaalpha', 'replygoblin', 'streamseer', 'viralcoder', 'memebanker', 'lurklord'][i],
  avatar: ['🦊', '🐼', '🦈', '🦄', '🐉'][i % 5],
  streak: rand(i + 2, 3, 17),
  winnings: rand(i + 5, 1400, 180000),
  accuracy: rand(i + 8, 54, 88),
  badge: ['Trend Sniper', 'Coin Prophet', 'Chaos Merchant', 'Called It'][i % 4]
}));

export const badges: Badge[] = [
  'Called It','First In','Coin Prophet','Drama Oracle','Trend Sniper','Chaos Merchant','Lore Archivist','Streak Demon'
].map((name, i) => ({ id: `b${i + 1}`, name, description: `Earned for elite ${name.toLowerCase()} behavior.`, color: ['#7C3AED','#06B6D4','#F43F5E','#22C55E'][i % 4] }));

export const positions: Position[] = Array.from({ length: 10 }).map((_, i) => ({
  id: `p${i + 1}`,
  marketId: markets[i].id,
  marketTitle: markets[i].title,
  side: i % 2 ? 'NO' : 'YES',
  amount: rand(i + 1, 12, 620),
  currentValue: rand(i + 7, 10, 920),
  potentialPayout: rand(i + 14, 20, 1200),
  status: i > 6 ? 'closed' : 'open'
}));

export const notifications: NotificationItem[] = Array.from({ length: 15 }).map((_, i) => ({
  id: `n${i + 1}`,
  title: ['Market moving fast', 'Resolves soon', 'Your bet won', 'Streak at risk', 'Leaderboard shift', 'New market in your lane'][i % 6],
  body: markets[i].title,
  type: ['move', 'resolve', 'win', 'streak', 'rank', 'new'][i % 6],
  createdAt: new Date(Date.now() - i * 3.6e6).toISOString()
}));

export const me: User = {
  id: 'me',
  username: 'you_are_early',
  bio: 'Chronically online, occasionally right.',
  avatar: '🧿',
  favoriteCategories: categories.slice(0, 4),
  stats: { accuracy: 68, totalProfit: 12480, winRate: 61, streak: 6 }
};
