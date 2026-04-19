export interface LiveActivity {
  id: string;
  user: string;
  avatar: string;
  action: "bought" | "sold" | "resolved" | "entered";
  side?: "YES" | "NO";
  amount?: number;
  marketTitle: string;
  ago: string;
}

export const liveActivity: LiveActivity[] = [
  { id: "a1", user: "doomoracle", avatar: "🦊", action: "bought", side: "YES", amount: 420, marketTitle: "@novaRiot hit 250k followers", ago: "3s" },
  { id: "a2", user: "trendsnipr", avatar: "🐼", action: "bought", side: "NO", amount: 180, marketTitle: "$BARKDOG touch $500M cap", ago: "11s" },
  { id: "a3", user: "coinwitch", avatar: "🦈", action: "sold", side: "YES", amount: 90, marketTitle: "AI girlfriend app still trend", ago: "24s" },
  { id: "a4", user: "cliphunter", avatar: "🦄", action: "entered", marketTitle: "streamerHex apology clip", ago: "42s" },
  { id: "a5", user: "dramaalpha", avatar: "🐉", action: "bought", side: "YES", amount: 1200, marketTitle: "subreddit beef spill onto X", ago: "1m" },
  { id: "a6", user: "replygoblin", avatar: "🦊", action: "resolved", side: "YES", marketTitle: "TikTok dance pass 3M views", ago: "1m" },
  { id: "a7", user: "streamseer", avatar: "🐼", action: "bought", side: "NO", amount: 75, marketTitle: "creator collab top 10 in 48h", ago: "2m" },
  { id: "a8", user: "memebanker", avatar: "🦈", action: "bought", side: "YES", amount: 260, marketTitle: "new challenge banned before Monday", ago: "2m" },
];

export function renderActivity(container: HTMLElement, items: LiveActivity[]) {
  container.innerHTML = "";
  for (const a of items) {
    const row = document.createElement("div");
    row.className = "activity-row";
    const sideClass = a.side ? a.side.toLowerCase() : "";
    const sideText = a.side ? `<span class="side ${sideClass}">${a.side}</span>` : "";
    const amountText = a.amount ? `<span class="amount">$${a.amount}</span>` : "";
    row.innerHTML = `
      <span class="avatar">${a.avatar}</span>
      <div class="body">
        <div class="line">
          <span class="user">@${a.user}</span>
          <span class="verb">${a.action}</span>
          ${sideText}
          ${amountText}
        </div>
        <div class="market">${a.marketTitle}</div>
      </div>
      <span class="ago">${a.ago}</span>
    `;
    container.appendChild(row);
  }
}
