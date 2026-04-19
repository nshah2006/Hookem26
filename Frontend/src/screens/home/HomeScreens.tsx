import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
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

  useEffect(() => {
    const id = setInterval(() => setTick((v) => v + 1), 5000);
    return () => clearInterval(id);
  }, []);

  const lively = useMemo(
    () => data.map((m, i) => ({
      ...m,
      yes: Math.max(10, Math.min(90, m.yes + ((tick + i) % 3 - 1))),
      no: 100 - Math.max(10, Math.min(90, m.yes + ((tick + i) % 3 - 1))),
      traders: m.traders + (tick % 2),
    })),
    [data, tick],
  );

  if (isLoading) {
    return (
      <AppContainer>
        <ScreenHeader title="For You" />
        {Array.from({ length: 5 }).map((_, i) => <LoadingSkeleton key={i} />)}
      </AppContainer>
    );
  }

  return (
    <AppContainer>
      <ScreenHeader
        title="For You"
        right={
          <CategoryChip
            label="Inbox"
            onPress={() => navigation.navigate('NotificationsInbox')}
          />
        }
      />
      <SectionHeader title="Biggest Chaos Right Now" />
      <HeroMarketCard
        market={lively[0]}
        onPress={() => navigation.navigate('MarketDetail', { marketId: lively[0].id })}
      />
      <SectionHeader title="Ending Soon" cta="See all" />
      <FlashList
        data={lively}
        estimatedItemSize={196}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={async () => {
              await refetch();
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            }}
          />
        }
        renderItem={({ item, index }) => (
          <MarketCard
            index={index}
            market={item}
            onPress={() => navigation.navigate('MarketDetail', { marketId: item.id })}
            onQuickBet={() => { Haptics.selectionAsync(); openQuickBet(item.id); }}
          />
        )}
      />
    </AppContainer>
  );
};

export const MarketDetailScreen = ({ route, navigation }: any) => {
  const { data: market } = useQuery({
    queryKey: ['market', route.params.marketId],
    queryFn: () => api.getMarket(route.params.marketId),
  });

  if (!market) return <EmptyState title="Missing market" subtitle="This one probably resolved." />;

  return (
    <AppContainer>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
        <ScreenHeader
          title="Market"
          right={<CategoryChip label="Share" onPress={() => navigation.navigate('ShareReceipt')} />}
        />

        {/* Market title + criteria */}
        <Text className="text-2xl font-bold text-white leading-tight">{market.title}</Text>
        <Text className="mt-2 text-base text-zinc-400 leading-relaxed">{market.criteria}</Text>

        {/* Metadata chips */}
        <View className="mt-4 flex-row gap-2 flex-wrap">
          <CategoryChip label={`Deadline ${new Date(market.deadline).toLocaleDateString()}`} />
          <CategoryChip label={`Vol $${market.volume.toLocaleString()}`} />
        </View>

        {/* Chart */}
        <View className="mt-5">
          <ChartCard values={market.history.map((h) => h.yes)} />
        </View>

        {/* Related markets */}
        <SectionHeader title="Related markets" />
        {[1, 2, 3].map((v) => (
          <View key={v} className="mb-2 rounded-2xl bg-card p-4 flex-row items-center justify-between">
            <Text className="text-white flex-1 mr-2">{market.title.replace('?', '')} (alt scenario {v})?</Text>
            <Ionicons name="chevron-forward" size={16} color="#52525B" />
          </View>
        ))}
      </ScrollView>

      <View className="pb-6 pt-2">
        <GradientButton
          label="Buy / Sell Position"
          onPress={() => useAppStore.getState().openQuickBet(market.id)}
        />
      </View>
    </AppContainer>
  );
};

export const QuickBetBottomSheet = ({ navigation }: any) => {
  const { quickBetMarketId, closeQuickBet } = useAppStore();
  const { data: market } = useQuery({
    queryKey: ['market', quickBetMarketId],
    queryFn: () => api.getMarket(quickBetMarketId || ''),
    enabled: !!quickBetMarketId,
  });
  const [amount, setAmount] = useState('25');
  const [side, setSide] = useState<'YES' | 'NO'>('YES');

  if (!quickBetMarketId || !market) return null;

  const payout = Math.round(Number(amount || 0) * (100 / (side === 'YES' ? market.yes : market.no)));
  const fee = (Number(amount || 0) * 0.02).toFixed(2);

  return (
    <View className="absolute bottom-0 left-0 right-0 rounded-t-3xl border border-zinc-800 bg-zinc-950 p-4">
      {/* Drag handle */}
      <View className="mb-4 items-center">
        <View className="h-1 w-10 rounded-full bg-zinc-700" />
      </View>

      <Text className="text-lg font-bold text-white">Quick Bet</Text>
      <Text className="mt-1 text-sm text-zinc-400" numberOfLines={2}>{market.title}</Text>

      {/* YES / NO toggle */}
      <View className="my-4 flex-row gap-2">
        <View
          className={`flex-1 rounded-xl py-3 items-center border ${side === 'YES' ? 'bg-emerald-600/20 border-emerald-500/50' : 'bg-card border-transparent'}`}
          onTouchEnd={() => setSide('YES')}
        >
          <Text className={`font-bold text-base ${side === 'YES' ? 'text-emerald-400' : 'text-zinc-500'}`}>YES</Text>
          <Text className={`text-xs mt-0.5 ${side === 'YES' ? 'text-emerald-500' : 'text-zinc-600'}`}>{market.yes}¢</Text>
        </View>
        <View
          className={`flex-1 rounded-xl py-3 items-center border ${side === 'NO' ? 'bg-rose-600/20 border-rose-500/50' : 'bg-card border-transparent'}`}
          onTouchEnd={() => setSide('NO')}
        >
          <Text className={`font-bold text-base ${side === 'NO' ? 'text-rose-400' : 'text-zinc-500'}`}>NO</Text>
          <Text className={`text-xs mt-0.5 ${side === 'NO' ? 'text-rose-500' : 'text-zinc-600'}`}>{market.no}¢</Text>
        </View>
      </View>

      {/* Quick amounts */}
      <View className="flex-row gap-2 mb-3">
        {[10, 25, 50, 100].map((a) => (
          <CategoryChip
            key={a}
            label={`$${a}`}
            selected={amount === String(a)}
            onPress={() => setAmount(String(a))}
          />
        ))}
      </View>

      {/* Custom amount */}
      <View className="gap-1.5 mb-3">
        <Text className="text-xs font-medium text-zinc-400">Custom amount ($)</Text>
        <TextInput
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
          accessibilityLabel="Bet amount in dollars"
          className="rounded-xl bg-card px-4 py-4 text-white text-base"
        />
      </View>

      {/* Payout summary */}
      <View className="mb-4 rounded-xl bg-card px-4 py-3 flex-row justify-between">
        <View>
          <Text className="text-xs text-zinc-500">Potential payout</Text>
          <Text className="text-base font-semibold text-emerald-400">${payout}</Text>
        </View>
        <View className="items-end">
          <Text className="text-xs text-zinc-500">Fee (2%)</Text>
          <Text className="text-base font-semibold text-zinc-400">${fee}</Text>
        </View>
      </View>

      <View className="gap-2">
        <GradientButton
          label="Confirm bet"
          onPress={async () => {
            await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            closeQuickBet();
            navigation.navigate('PortfolioMain');
          }}
        />
        <GradientButton tone="muted" label="Keep scrolling" onPress={closeQuickBet} />
      </View>
    </View>
  );
};
