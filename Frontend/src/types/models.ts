export type MarketCategory =
  | 'Creators'
  | 'TikTok / Reels'
  | 'Music'
  | 'Meme Coins'
  | 'Internet Drama'
  | 'Viral Posts'
  | 'Streamer / YouTube'
  | 'Celebrity / Influencer'
  | 'AI Slop / Tech Hype'
  | 'Discord / Reddit Lore'
  | 'Sports Culture'
  | 'Degenerate Forecasts';

export type MarketStatus = 'moving' | 'ending soon' | 'chaos' | 'hot';
export type Side = 'YES' | 'NO';
export type TribeId = 'FinTok' | 'BeautyTok' | 'ChaosContent' | 'SportsTok';

export interface UserStats { accuracy: number; totalProfit: number; winRate: number; streak: number }
export interface User { id: string; username: string; bio: string; avatar: string; favoriteCategories: MarketCategory[]; stats: UserStats }
export interface Badge { id: string; name: string; description: string; color: string }
export interface OddsSnapshot { t: number; yes: number; no: number }
export interface Market {
  id: string;
  title: string;
  category: MarketCategory;
  deadline: string;
  yes: number;
  no: number;
  volume: number;
  traders: number;
  status: MarketStatus;
  thumbnail: string;
  sentiment: string;
  criteria: string;
  history: OddsSnapshot[];
}
export interface Position { id: string; marketId: string; marketTitle: string; side: Side; amount: number; currentValue: number; potentialPayout: number; status: 'open' | 'closed' }
export interface PortfolioSummary { balance: number; pnl: number; winRate: number; streak: number; bestCall: string; biggestMiss: string }
export interface NotificationItem { id: string; title: string; body: string; type: string; createdAt: string }
export interface LeaderboardEntry { id: string; rank: number; username: string; avatar: string; streak: number; winnings: number; accuracy: number; badge: string }
export interface SearchResult { id: string; type: 'market' | 'creator' | 'coin' | 'topic'; label: string }
export interface ActivityItem { id: string; text: string; createdAt: string }
export interface ReceiptCardData { marketTitle: string; side: Side; amount: number; payout: number; username: string }
