export interface LiveActivity {
  id: string;
  user: string;
  avatar: string;
  side: 'YES' | 'NO';
  amount: number;
  marketTitle: string;
  ago: string;
}

export const liveActivity: LiveActivity[] = [
  {
    id: 'a1',
    user: 'doomoracle',
    avatar: '\u{1F98A}',
    side: 'YES',
    amount: 420,
    marketTitle: 'novaRiot reel | 1M in 48hrs?',
    ago: '3s',
  },
  {
    id: 'a2',
    user: 'trendsnipr',
    avatar: '\u{1F43C}',
    side: 'NO',
    amount: 180,
    marketTitle: 'SportsTok clip | 5M this weekend?',
    ago: '11s',
  },
  {
    id: 'a3',
    user: 'coinwitch',
    avatar: '\u{1F577}',
    side: 'NO',
    amount: 90,
    marketTitle: 'AI girlfriend reel | viral next week?',
    ago: '24s',
  },
  {
    id: 'a4',
    user: 'cliphunter',
    avatar: '\u{1F984}',
    side: 'YES',
    amount: 240,
    marketTitle: 'streamerHex apology reel | 2M in 24hrs?',
    ago: '42s',
  },
  {
    id: 'a5',
    user: 'dramaalpha',
    avatar: '\u{1F409}',
    side: 'YES',
    amount: 1200,
    marketTitle: 'breakup reaction reel | 800k shares?',
    ago: '1m',
  },
  {
    id: 'a6',
    user: 'replygoblin',
    avatar: '\u{1F98A}',
    side: 'NO',
    amount: 150,
    marketTitle: 'TikTok dance | 3M by Friday?',
    ago: '1m',
  },
  {
    id: 'a7',
    user: 'streamseer',
    avatar: '\u{1F43C}',
    side: 'NO',
    amount: 75,
    marketTitle: 'creator collab reel | top 10 in 48h?',
    ago: '2m',
  },
  {
    id: 'a8',
    user: 'memebanker',
    avatar: '\u{1F577}',
    side: 'YES',
    amount: 260,
    marketTitle: 'hall pass challenge reel | limited by Monday?',
    ago: '2m',
  },
];
