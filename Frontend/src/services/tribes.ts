export type TribeId = 'FINTOK' | 'BEAUTYTOK' | 'SPORTSTOK' | 'COMEDY' | 'AI' | 'CHAOS';

export type TribeProfile = {
  id: TribeId;
  label: string;
  ytCategoryId: string;
  keywords: string[];
  blurb: string;
};

export const TRIBES: Record<TribeId, TribeProfile> = {
  FINTOK: {
    id: 'FINTOK',
    label: 'FinTok',
    ytCategoryId: '25',
    keywords: ['crypto', 'stocks', 'trading', 'finance', 'market'],
    blurb: 'You bet on attention economy, disagreements on hype, and long-tail follower gains.',
  },
  BEAUTYTOK: {
    id: 'BEAUTYTOK',
    label: 'BeautyTok',
    ytCategoryId: '26',
    keywords: ['makeup', 'beauty', 'skincare', 'fashion', 'grwm'],
    blurb: 'You call viral trends early and spot which looks will own the feed.',
  },
  SPORTSTOK: {
    id: 'SPORTSTOK',
    label: 'SportsTok',
    ytCategoryId: '17',
    keywords: ['highlights', 'trick shot', 'nba', 'nfl', 'soccer'],
    blurb: 'You bet on clutch moments and which plays will blow up overnight.',
  },
  COMEDY: {
    id: 'COMEDY',
    label: 'Comedy',
    ytCategoryId: '23',
    keywords: ['funny', 'comedy', 'standup', 'prank', 'skit'],
    blurb: 'You call which bits land and which jokes die on arrival.',
  },
  AI: {
    id: 'AI',
    label: 'AI',
    ytCategoryId: '28',
    keywords: ['ai', 'chatgpt', 'sora', 'generated', 'deepfake'],
    blurb: 'You bet on the model wars, AI slop going viral, and tech hype cycles.',
  },
  CHAOS: {
    id: 'CHAOS',
    label: 'Chaos',
    ytCategoryId: '23',
    keywords: ['meme', 'viral', 'weird', 'drama', 'beef'],
    blurb: 'You bet on the unhinged — drama, beef, and chaos energy.',
  },
};

export const TRIBE_ORDER: TribeId[] = ['FINTOK', 'BEAUTYTOK', 'SPORTSTOK', 'COMEDY', 'AI', 'CHAOS'];

export const deriveTribe = (bets: ('YES' | 'NO')[]): TribeId => {
  const yesIdxs = bets.map((b, i) => (b === 'YES' ? i : -1)).filter((i) => i >= 0);
  if (!yesIdxs.length) return 'FINTOK';
  return TRIBE_ORDER[yesIdxs[0]];
};

export const buildShortsQuery = (keywords: string[]): string => {
  const pick = keywords[Math.floor(Math.random() * keywords.length)];
  return `#shorts ${pick}`;
};
