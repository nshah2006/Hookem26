export interface LiveMarket {
  id: string;
  title: string;
  category: string;
  yes: number;
  volume: number;
  status: 'hot' | 'viral trajectory' | 'disputed' | 'closing soon';
  tribeSignal: string;
  thumbnail: string;
  featured: boolean;
}

export const liveMarkets: LiveMarket[] = [
  {
    id: 'm1',
    title: 'Will this novaRiot reel hit 1M views in 48hrs?',
    category: 'Creator Reels',
    yes: 64,
    volume: 184_200,
    status: 'hot',
    tribeSignal: 'FINTOK 71% YES | BEAUTYTOK 34% YES',
    thumbnail: '\u{1F525}',
    featured: true,
  },
  {
    id: 'm2',
    title: 'Will this TikTok dance pass 3M views by Friday?',
    category: 'TikTok / Reels',
    yes: 48,
    volume: 92_400,
    status: 'disputed',
    tribeSignal: 'DANCETOK split | COLLEGETOK leaning NO',
    thumbnail: '\u{1F3A4}',
    featured: false,
  },
  {
    id: 'm3',
    title: 'Will this SportsTok clip hit 5M views this weekend?',
    category: 'SportsTok',
    yes: 58,
    volume: 261_800,
    status: 'viral trajectory',
    tribeSignal: 'SPORTSTOK leading YES',
    thumbnail: '\u{1F3AC}',
    featured: true,
  },
  {
    id: 'm4',
    title: 'Will the streamerHex apology reel break 2M plays in 24hrs?',
    category: 'Streamer Response',
    yes: 72,
    volume: 44_100,
    status: 'closing soon',
    tribeSignal: 'DRAMATOK 81% YES | GAMERTOK 52% YES',
    thumbnail: '\u{1F4A5}',
    featured: false,
  },
  {
    id: 'm5',
    title: 'Will this AI girlfriend reel stay above 500k/day next week?',
    category: 'TechTok',
    yes: 55,
    volume: 128_900,
    status: 'viral trajectory',
    tribeSignal: 'AITECHTOK leaning YES',
    thumbnail: '\u{1F9E0}',
    featured: false,
  },
  {
    id: 'm6',
    title: 'Will the leaked snippet outstream the official single?',
    category: 'MusicTok',
    yes: 42,
    volume: 73_500,
    status: 'hot',
    tribeSignal: 'MUSICTOK leading NO | EDITTOK 61% YES',
    thumbnail: '\u{1F3B5}',
    featured: true,
  },
  {
    id: 'm7',
    title: 'Will the breakup reaction reel cross 800k shares by tomorrow?',
    category: 'Reaction Reels',
    yes: 68,
    volume: 21_700,
    status: 'closing soon',
    tribeSignal: 'RELATIONSHIPTOK leading YES',
    thumbnail: '\u{1F525}',
    featured: false,
  },
  {
    id: 'm8',
    title: 'Will this "airport dad" skit reel stay top 10 through Sunday?',
    category: 'Comedy Reels',
    yes: 39,
    volume: 55_300,
    status: 'disputed',
    tribeSignal: 'COMEDYTOK split | STORYTIMETOK leaning NO',
    thumbnail: '\u{1F3AD}',
    featured: false,
  },
  {
    id: 'm9',
    title: 'Will the creator collab reel trend top 10 in 48h?',
    category: 'Collab Reels',
    yes: 61,
    volume: 311_400,
    status: 'viral trajectory',
    tribeSignal: 'CREATORTOK leading YES',
    thumbnail: '\u{2728}',
    featured: false,
  },
  {
    id: 'm10',
    title: 'Will the "hall pass" challenge reel get limited before Monday?',
    category: 'Challenge Reels',
    yes: 77,
    volume: 18_900,
    status: 'closing soon',
    tribeSignal: 'PARENTTOK 88% YES | TEENTOK 63% YES',
    thumbnail: '\u{26A1}',
    featured: false,
  },
];

export const statusColor: Record<LiveMarket['status'], string> = {
  hot: '#F4CF59',
  'viral trajectory': '#3056E8',
  disputed: '#F4CF59',
  'closing soon': '#F5F0E8',
};

export function fmtVol(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return `${n}`;
}

export function hotMarkets(markets: LiveMarket[]): LiveMarket[] {
  return markets.filter((market) => market.featured).slice(0, 3);
}
