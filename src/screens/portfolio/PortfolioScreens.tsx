import { useQuery } from '@tanstack/react-query';
import { ScrollView, Text, View } from 'react-native';
import { ChartCard, PositionCard } from '@/components/market/cards';
import { AppContainer, CategoryChip, EmptyState, ScreenHeader, SectionHeader, StatCard } from '@/components/ui/primitives';
import { api } from '@/services/api/mockApi';
import { markets } from '@/services/mocks/data';

export const PortfolioScreen = ({ navigation }: any) => {
  const { data = [] } = useQuery({ queryKey: ['portfolio'], queryFn: api.getPortfolio });
  const open = data.filter((p) => p.status === 'open');
  return <AppContainer><ScreenHeader title="Portfolio" /><ScrollView horizontal showsHorizontalScrollIndicator={false}><StatCard label="Balance" value="$4,206" /><StatCard label="PnL" value="+$512" /><StatCard label="Win rate" value="61%" /><StatCard label="Streak" value="6" /></ScrollView><SectionHeader title="Open positions" />
    <ScrollView>{open.length ? open.map((p) => <PositionCard key={p.id} p={p} onPress={() => navigation.navigate('PositionDetail', { positionId: p.id })} />) : <EmptyState title="No open bets" subtitle="Fire off your first call from Home." />}<SectionHeader title="Category performance" /><ChartCard values={markets.slice(0, 10).map((m) => m.yes)} /></ScrollView></AppContainer>;
};

export const PositionDetailScreen = ({ route, navigation }: any) => {
  const { data = [] } = useQuery({ queryKey: ['portfolio'], queryFn: api.getPortfolio });
  const p = data.find((x) => x.id === route.params.positionId) ?? data[0];
  if (!p) return <EmptyState title="No position" subtitle="This ticket does not exist." />;
  return <AppContainer><ScreenHeader title="Position" right={<CategoryChip label="Share" onPress={() => navigation.navigate('ShareReceipt')} />} /><View className="rounded-2xl bg-card p-4"><Text className="text-lg font-semibold text-white">{p.marketTitle}</Text><Text className="mt-2 text-zinc-300">{p.side} · Stake ${p.amount}</Text><Text className="mt-1 text-zinc-300">Current ${p.currentValue}</Text><Text className="mt-1 text-emerald-400">Potential ${p.potentialPayout}</Text></View></AppContainer>;
};
