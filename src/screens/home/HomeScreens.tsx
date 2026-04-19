import * as Haptics from 'expo-haptics';
import { FlashList } from '@shopify/flash-list';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import { RefreshControl, ScrollView, Text, TextInput, View } from 'react-native';
import { ChartCard, HeroMarketCard, MarketCard } from '@/components/market/cards';
import { AppContainer, CategoryChip, EmptyState, GradientButton, LoadingSkeleton, ScreenHeader, SectionHeader } from '@/components/ui/primitives';
import { api } from '@/services/api/mockApi';
import { useAppStore } from '@/store/useAppStore';

export const HomeFeedScreen = ({ navigation }: any) => {
  const { data = [], isLoading, refetch, isRefetching } = useQuery({ queryKey: ['home'], queryFn: api.getHomeFeed });
  const openQuickBet = useAppStore((s) => s.openQuickBet);
  const [tick, setTick] = useState(0);
  useEffect(() => { const id = setInterval(() => setTick((v) => v + 1), 5000); return () => clearInterval(id); }, []);
  const lively = useMemo(() => data.map((m, i) => ({ ...m, yes: Math.max(10, Math.min(90, m.yes + ((tick + i) % 3 - 1))), no: 100 - Math.max(10, Math.min(90, m.yes + ((tick + i) % 3 - 1))), traders: m.traders + (tick % 2) })), [data, tick]);
  if (isLoading) return <AppContainer><ScreenHeader title="Home" />{Array.from({ length: 5 }).map((_, i) => <LoadingSkeleton key={i} />)}</AppContainer>;
  return <AppContainer><ScreenHeader title="For You" right={<CategoryChip label="Inbox" onPress={() => navigation.navigate('NotificationsInbox')} />} /><SectionHeader title="Biggest Chaos Right Now" /><HeroMarketCard market={lively[0]} onPress={() => navigation.navigate('MarketDetail', { marketId: lively[0].id })} /><SectionHeader title="Ending Soon" cta="See all" />
    <FlashList
      data={lively}
      estimatedItemSize={196}
      refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={async () => { await refetch(); Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); }} />}
      renderItem={({ item, index }) => <MarketCard index={index} market={item} onPress={() => navigation.navigate('MarketDetail', { marketId: item.id })} onQuickBet={() => { Haptics.selectionAsync(); openQuickBet(item.id); }} />}
    />
  </AppContainer>;
};

export const MarketDetailScreen = ({ route, navigation }: any) => {
  const { data: market } = useQuery({ queryKey: ['market', route.params.marketId], queryFn: () => api.getMarket(route.params.marketId) });
  if (!market) return <EmptyState title="Missing market" subtitle="This one probably resolved." />;
  return <AppContainer><ScrollView><ScreenHeader title="Market" right={<CategoryChip label="Share" onPress={() => navigation.navigate('ShareReceipt')} />} /><Text className="text-2xl font-bold text-white">{market.title}</Text><Text className="mt-2 text-zinc-300">{market.criteria}</Text><View className="mt-4 flex-row gap-2"><CategoryChip label={`Deadline ${new Date(market.deadline).toLocaleDateString()}`} /><CategoryChip label={`Vol $${market.volume.toLocaleString()}`} /></View><View className="mt-4"><ChartCard values={market.history.map((h) => h.yes)} /></View><SectionHeader title="Related markets" />{[1,2,3].map((v) => <View key={v} className="mb-2 rounded-xl bg-card p-3"><Text className="text-white">{market.title.replace('?', '')} (alt scenario {v})?</Text></View>)}</ScrollView><View className="pb-4"><GradientButton label="Buy / Sell Position" onPress={() => useAppStore.getState().openQuickBet(market.id)} /></View></AppContainer>;
};

export const QuickBetBottomSheet = ({ navigation }: any) => {
  const { quickBetMarketId, closeQuickBet } = useAppStore();
  const { data: market } = useQuery({ queryKey: ['market', quickBetMarketId], queryFn: () => api.getMarket(quickBetMarketId || ''), enabled: !!quickBetMarketId });
  const [amount, setAmount] = useState('25');
  const [side, setSide] = useState<'YES' | 'NO'>('YES');
  if (!quickBetMarketId || !market) return null;
  const payout = Math.round(Number(amount || 0) * (100 / (side === 'YES' ? market.yes : market.no)));
  return <View className="absolute bottom-0 left-0 right-0 rounded-t-3xl border border-zinc-800 bg-zinc-950 p-4"><Text className="text-lg font-bold text-white">Quick Bet</Text><Text className="mt-1 text-sm text-zinc-300">{market.title}</Text><View className="my-3 flex-row gap-2"><CategoryChip label="YES" selected={side === 'YES'} onPress={() => setSide('YES')} /><CategoryChip label="NO" selected={side === 'NO'} onPress={() => setSide('NO')} />{[10,25,50,100].map((a) => <CategoryChip key={a} label={`$${a}`} onPress={() => setAmount(String(a))} />)}</View><TextInput value={amount} onChangeText={setAmount} keyboardType="numeric" className="rounded-xl bg-card px-3 py-2 text-white" /><Text className="mt-2 text-zinc-300">Potential payout ${payout} · Fee ${(Number(amount || 0) * 0.02).toFixed(2)}</Text><View className="mt-3 gap-2"><GradientButton label="Confirm bet" onPress={async () => { await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); closeQuickBet(); navigation.navigate('PortfolioMain'); }} /><GradientButton tone="muted" label="Keep scrolling" onPress={closeQuickBet} /></View></View>;
};
