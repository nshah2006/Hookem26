import { useQuery } from '@tanstack/react-query';
import { ScrollView, Text, View } from 'react-native';
import { ChartCard, PositionCard } from '@/components/market/cards';
import { AppContainer, CategoryChip, EmptyState, ScreenHeader, SectionHeader, StatCard } from '@/components/ui/primitives';
import { api } from '@/services/api/mockApi';
import { markets } from '@/services/mocks/data';

export const PortfolioScreen = ({ navigation }: any) => {
  const { data = [] } = useQuery({ queryKey: ['portfolio'], queryFn: api.getPortfolio });
  const open = data.filter((p) => p.status === 'open');

  return (
    <AppContainer>
      <ScreenHeader title="Portfolio" />

      {/* Stats row */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mb-1"
        contentContainerStyle={{ paddingRight: 16 }}
      >
        <StatCard label="Balance"  value="$4,206" />
        <StatCard label="PnL"      value="+$512" />
        <StatCard label="Win rate" value="61%" />
        <StatCard label="Streak"   value="🔥 6" />
      </ScrollView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
        {/* Open positions */}
        <SectionHeader title="Open positions" />
        {open.length ? (
          open.map((p) => (
            <PositionCard
              key={p.id}
              p={p}
              onPress={() => navigation.navigate('PositionDetail', { positionId: p.id })}
            />
          ))
        ) : (
          <EmptyState title="No open bets" subtitle="Fire off your first call from Home." />
        )}

        {/* Category performance chart */}
        <SectionHeader title="Category performance" />
        <ChartCard values={markets.slice(0, 10).map((m) => m.yes)} />
      </ScrollView>
    </AppContainer>
  );
};

export const PositionDetailScreen = ({ route, navigation }: any) => {
  const { data = [] } = useQuery({ queryKey: ['portfolio'], queryFn: api.getPortfolio });
  const p = data.find((x) => x.id === route.params.positionId) ?? data[0];

  if (!p) return <EmptyState title="No position" subtitle="This ticket does not exist." />;

  const isUp = p.currentValue >= p.amount;
  const pnl = (p.currentValue - p.amount).toFixed(2);

  return (
    <AppContainer>
      <ScreenHeader
        title="Position"
        right={<CategoryChip label="Share" onPress={() => navigation.navigate('ShareReceipt')} />}
      />

      <View className="rounded-2xl border border-[#2A324D] bg-card p-5 gap-4">
        {/* Market title */}
        <Text className="font-dm-semibold text-lg leading-snug text-white">{p.marketTitle}</Text>

        {/* Side badge */}
        <View className="flex-row gap-2">
          <View className={`rounded-full px-3 py-1 ${p.side === 'YES' ? 'bg-emerald-600/20' : 'bg-rose-600/20'}`}>
            <Text className={`font-dm-bold text-xs ${p.side === 'YES' ? 'text-emerald-400' : 'text-rose-400'}`}>
              {p.side}
            </Text>
          </View>
        </View>

        {/* Financials */}
        <View className="gap-2">
          <View className="flex-row justify-between">
            <Text className="font-dm text-sm text-muted">Stake</Text>
            <Text className="font-dm-medium text-sm text-white">${p.amount}</Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="font-dm text-sm text-muted">Current value</Text>
            <Text className={`font-dm-semibold text-sm ${isUp ? 'text-emerald-400' : 'text-rose-400'}`}>
              ${p.currentValue}
            </Text>
          </View>
          <View className="h-px bg-[#2A324D]" />
          <View className="flex-row justify-between">
            <Text className="font-dm text-sm text-muted">Unrealised P&L</Text>
            <Text className={`font-dm-bold text-sm ${isUp ? 'text-emerald-400' : 'text-rose-400'}`}>
              {isUp ? '+' : ''}{pnl}
            </Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="font-dm text-sm text-muted">Potential payout</Text>
            <Text className="font-dm-semibold text-sm text-accent2">${p.potentialPayout}</Text>
          </View>
        </View>
      </View>
    </AppContainer>
  );
};
