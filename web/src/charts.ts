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
  { id: "h1", title: "novaRiot 250k followers", category: "Creators", current: 64, delta: +5.2, history: genSeries(7, 59) },
  { id: "h2", title: "$BARKDOG $500M cap", category: "Meme Coins", current: 31, delta: -8.1, history: genSeries(13, 39) },
  { id: "h3", title: "streamerHex apology", category: "Streamer", current: 72, delta: +2.4, history: genSeries(21, 70) },
];

export function renderCharts(container: HTMLElement, charts: MarketHistory[]) {
  container.innerHTML = "";
  for (const c of charts) {
    const isUp = c.delta >= 0;
    const color = isUp ? "#22c55e" : "#ef4444";
    const lo = Math.min(...c.history);
    const hi = Math.max(...c.history);
    const range = hi - lo + 1e-6;
    const n = c.history.length;
    const pts = c.history
      .map((v, i) => {
        const x = (i / (n - 1)) * 100;
        const y = 100 - ((v - lo) / range) * 100;
        return `${x.toFixed(2)},${y.toFixed(2)}`;
      })
      .join(" ");
    const areaPts = `0,100 ${pts} 100,100`;

    const el = document.createElement("div");
    el.className = "chart-card";
    el.innerHTML = `
      <div class="chart-head">
        <div class="chart-title-wrap">
          <div class="chart-cat">${c.category}</div>
          <div class="chart-title">${c.title}</div>
        </div>
        <div class="chart-stat">
          <div class="chart-pct" style="color:${color}">${c.current}¢</div>
          <div class="chart-delta" style="color:${color}">${isUp ? "▲" : "▼"} ${Math.abs(c.delta).toFixed(1)}%</div>
        </div>
      </div>
      <svg class="spark" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="g-${c.id}" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stop-color="${color}" stop-opacity="0.35" />
            <stop offset="100%" stop-color="${color}" stop-opacity="0" />
          </linearGradient>
        </defs>
        <polygon points="${areaPts}" fill="url(#g-${c.id})" />
        <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="1.5" vector-effect="non-scaling-stroke" />
      </svg>
    `;
    container.appendChild(el);
  }
}
