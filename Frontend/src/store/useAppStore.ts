import { create } from 'zustand';
import { MarketCategory, Side, TribeId } from '@/types/models';

type OnboardingBet = {
  category: MarketCategory;
  side: Side;
};

const categoryToTribe: Record<MarketCategory, TribeId> = {
  'Creators': 'BeautyTok',
  'TikTok / Reels': 'BeautyTok',
  'Music': 'FinTok',
  'Meme Coins': 'FinTok',
  'Internet Drama': 'ChaosContent',
  'Viral Posts': 'ChaosContent',
  'Streamer / YouTube': 'ChaosContent',
  'Celebrity / Influencer': 'BeautyTok',
  'AI Slop / Tech Hype': 'FinTok',
  'Discord / Reddit Lore': 'ChaosContent',
  'Sports Culture': 'SportsTok',
  'Degenerate Forecasts': 'SportsTok',
};

const pickStartingTribe = (bets: OnboardingBet[]): TribeId => {
  const score: Record<TribeId, number> = {
    FinTok: 0,
    BeautyTok: 0,
    ChaosContent: 0,
    SportsTok: 0
  };
  bets.forEach((bet) => {
    const tribe = categoryToTribe[bet.category];
    score[tribe] += bet.side === 'YES' ? 2 : 1;
  });
  return (Object.entries(score).sort((a, b) => b[1] - a[1])[0]?.[0] as TribeId) || 'ChaosContent';
};

type State = {
  authed: boolean;
  onboarded: boolean;
  interests: MarketCategory[];
  tribeId: TribeId | null;
  onboardingBets: OnboardingBet[];
  quickBetMarketId?: string;
  selectedFilter: string;
  notificationsEnabled: boolean;
  setAuthed: (v: boolean) => void;
  finishOnboarding: () => void;
  setTribeId: (v: TribeId) => void;
  recordOnboardingBet: (bet: OnboardingBet) => void;
  completeTribeOnboarding: () => void;
  toggleInterest: (c: MarketCategory) => void;
  openQuickBet: (id: string) => void;
  closeQuickBet: () => void;
  setFilter: (filter: string) => void;
  setNotificationsEnabled: (v: boolean) => void;
};

export const useAppStore = create<State>((set) => ({
  authed: false,
  onboarded: false,
  interests: [],
  tribeId: null,
  onboardingBets: [],
  selectedFilter: 'Trending',
  notificationsEnabled: false,
  setAuthed: (authed) => set({ authed }),
  finishOnboarding: () => set({ onboarded: true }),
  setTribeId: (tribeId) => set({ tribeId }),
  recordOnboardingBet: (bet) => set((s) => ({ onboardingBets: [...s.onboardingBets, bet] })),
  completeTribeOnboarding: () => set((s) => {
    const nextTribe = pickStartingTribe(s.onboardingBets);
    return { tribeId: nextTribe, onboarded: true, authed: true };
  }),
  toggleInterest: (c) => set((s) => ({ interests: s.interests.includes(c) ? s.interests.filter((x) => x !== c) : [...s.interests, c] })),
  openQuickBet: (id) => set({ quickBetMarketId: id }),
  closeQuickBet: () => set({ quickBetMarketId: undefined }),
  setFilter: (selectedFilter) => set({ selectedFilter }),
  setNotificationsEnabled: (notificationsEnabled) => set({ notificationsEnabled })
}));
