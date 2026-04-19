export interface MarketHistory {
  id: string;
  title: string;
  category: string;
  current: number;
  delta: number;
  history: number[];
}

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function genSeries(seed: number, start: number, n = 48) {
  const r = seeded(seed);
  const out: number[] = [start];
  for (let i = 1; i < n; i++) {
    const step = (r() - 0.5) * 8;
    const next = Math.max(6, Math.min(94, out[i - 1] + step));
    out.push(next);
  }
  return out.map((x) => Math.round(x * 10) / 10);
}

export const marketHistories: MarketHistory[] = [
  {
    id: 'h1',
    title: 'novaRiot latest reel | view count',
    category: 'Creator Reels',
    current: 64,
    delta: +5.2,
    history: genSeries(7, 59),
  },
  {
    id: 'h2',
    title: 'SportsTok clip | weekend reach',
    category: 'SportsTok',
    current: 58,
    delta: -4.6,
    history: genSeries(13, 63),
  },
  {
    id: 'h3',
    title: 'streamerHex apology reel | virality',
    category: 'Streamer Response',
    current: 72,
    delta: +2.4,
    history: genSeries(21, 70),
  },
];

export function sparkPath(history: number[]): { pts: string; areaPts: string } {
  const lo = Math.min(...history);
  const hi = Math.max(...history);
  const range = hi - lo + 1e-6;
  const n = history.length;
  const pts = history
    .map((v, i) => {
      const x = (i / (n - 1)) * 100;
      const y = 100 - ((v - lo) / range) * 100;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(' ');
  return { pts, areaPts: `0,100 ${pts} 100,100` };
}
