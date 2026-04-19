export interface LiveMarket {
  id: string;
  title: string;
  category: string;
  yes: number;
  volume: number;
  status: "hot" | "moving" | "ending soon" | "chaos";
  thumbnail: string;
}

export const liveMarkets: LiveMarket[] = [
  { id: "m1", title: "Will @novaRiot hit 250k followers by month end?", category: "Creators", yes: 64, volume: 184_200, status: "hot", thumbnail: "🔥" },
  { id: "m2", title: "Will this TikTok dance pass 3M views by Friday?", category: "TikTok / Reels", yes: 48, volume: 92_400, status: "moving", thumbnail: "🎤" },
  { id: "m3", title: "Will $BARKDOG touch $500M cap before June?", category: "Meme Coins", yes: 31, volume: 612_800, status: "chaos", thumbnail: "📈" },
  { id: "m4", title: "Will streamerHex drop an apology clip this week?", category: "Streamer / YouTube", yes: 72, volume: 44_100, status: "ending soon", thumbnail: "💥" },
  { id: "m5", title: "Will AI girlfriend app still trend next month?", category: "AI Slop / Tech Hype", yes: 55, volume: 128_900, status: "moving", thumbnail: "🧠" },
  { id: "m6", title: "Will leaked snippet outstream the official single?", category: "Music", yes: 42, volume: 73_500, status: "hot", thumbnail: "🎤" },
  { id: "m7", title: "Will subreddit beef spill onto X by tomorrow?", category: "Discord / Reddit Lore", yes: 68, volume: 21_700, status: "ending soon", thumbnail: "🔥" },
  { id: "m8", title: "Will meme format survive another weekend?", category: "Viral Posts", yes: 39, volume: 55_300, status: "moving", thumbnail: "📈" },
  { id: "m9", title: "Will creator collab video trend top 10 in 48h?", category: "Creators", yes: 61, volume: 311_400, status: "hot", thumbnail: "💥" },
  { id: "m10", title: "Will new challenge get banned before Monday?", category: "Degenerate Forecasts", yes: 77, volume: 18_900, status: "chaos", thumbnail: "🧠" },
];

const statusColor: Record<LiveMarket["status"], string> = {
  hot: "#f43f5e",
  moving: "#06b6d4",
  "ending soon": "#f59e0b",
  chaos: "#a855f7",
};

export function renderHotMarkets(container: HTMLElement, markets: LiveMarket[]) {
  const top = markets.filter((m) => m.status === "hot" || m.status === "chaos").slice(0, 3);
  container.innerHTML = "";
  for (const m of top) {
    const no = 100 - m.yes;
    const el = document.createElement("div");
    el.className = "hot-market-block";
    el.innerHTML = `
      <div class="hot-market-head">
        <span class="hot-market-name">${m.thumbnail} ${m.category}</span>
        <span class="hot-market-badge" style="background:${statusColor[m.status]}22;color:${statusColor[m.status]}">• ${m.status}</span>
      </div>
      <div class="hot-market-title">${m.title}</div>
      <div class="hot-odds">
        <div class="hot-odd yes">
          <div class="hot-odd-side">YES</div>
          <span class="hot-odd-value">${m.yes}¢</span>
        </div>
        <div class="hot-odd no">
          <div class="hot-odd-side">NO</div>
          <span class="hot-odd-value">${no}¢</span>
        </div>
      </div>
      <div class="hot-volume">vol $${fmtVol(m.volume)}</div>
    `;
    container.appendChild(el);
  }
}

function fmtVol(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return `${n}`;
}

export function renderMarkets(container: HTMLElement, markets: LiveMarket[]) {
  container.innerHTML = "";
  for (const m of markets) {
    const no = 100 - m.yes;
    const card = document.createElement("div");
    card.className = "market-card";
    card.innerHTML = `
      <div class="market-head">
        <span class="thumb">${m.thumbnail}</span>
        <div class="meta">
          <span class="cat">${m.category}</span>
          <span class="status" style="color:${statusColor[m.status]}">• ${m.status}</span>
        </div>
      </div>
      <div class="title">${m.title}</div>
      <div class="odds">
        <div class="odd yes">
          <span class="side">YES</span>
          <span class="pct">${m.yes}¢</span>
        </div>
        <div class="odd no">
          <span class="side">NO</span>
          <span class="pct">${no}¢</span>
        </div>
      </div>
      <div class="bar"><div class="bar-fill" style="width:${m.yes}%"></div></div>
      <div class="foot">vol $${fmtVol(m.volume)}</div>
    `;
    container.appendChild(card);
  }
}
