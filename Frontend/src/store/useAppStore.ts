import { create } from 'zustand';
import { MarketCategory } from '@/types/models';
import { TribeId } from '@/services/tribes';

type State = {
  authed: boolean;
  onboarded: boolean;
  interests: MarketCategory[];
  quickBetMarketId?: string;
  selectedFilter: string;
  notificationsEnabled: boolean;
  walletAddress?: string;
  tribe?: TribeId;
  setAuthed: (v: boolean) => void;
  finishOnboarding: () => void;
  toggleInterest: (c: MarketCategory) => void;
  openQuickBet: (id: string) => void;
  closeQuickBet: () => void;
  setFilter: (filter: string) => void;
  setNotificationsEnabled: (v: boolean) => void;
  setWalletAddress: (addr?: string) => void;
  setTribe: (t: TribeId) => void;
};

export const useAppStore = create<State>((set) => ({
  authed: false,
  onboarded: false,
  interests: [],
  selectedFilter: 'Trending',
  notificationsEnabled: false,
  walletAddress: undefined,
  tribe: undefined,
  setAuthed: (authed) => set({ authed }),
  finishOnboarding: () => set({ onboarded: true }),
  toggleInterest: (c) => set((s) => ({ interests: s.interests.includes(c) ? s.interests.filter((x) => x !== c) : [...s.interests, c] })),
  openQuickBet: (id) => set({ quickBetMarketId: id }),
  closeQuickBet: () => set({ quickBetMarketId: undefined }),
  setFilter: (selectedFilter) => set({ selectedFilter }),
  setNotificationsEnabled: (notificationsEnabled) => set({ notificationsEnabled }),
  setWalletAddress: (walletAddress) => set({ walletAddress }),
  setTribe: (tribe) => set({ tribe })
}));
