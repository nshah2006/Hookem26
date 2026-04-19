import * as Haptics from 'expo-haptics';
import { useQuery } from '@tanstack/react-query';
import { ScrollView, Text, View } from 'react-native';
import { AppContainer, CategoryChip, ScreenHeader, SectionHeader } from '@/components/ui/primitives';
import { api } from '@/services/api/mockApi';

const RANK_COLORS: Record<number, string> = {
  1: '#F4CF59',
  2: '#A1A1AA',
  3: '#CD7C4A',
};

const Row = ({ r, me = false }: any) => {
  const rankColor = RANK_COLORS[r.rank];
  return (
    <View
      className={`mb-2 flex-row items-center gap-2 rounded-2xl border p-3 ${
        me ? 'border-[#4968F0] bg-accent/20' : 'border-[#2A324D] bg-card'
      }`}
    >
      {/* Rank */}
      <Text
        className="w-8 text-center font-dm-bold text-sm"
        style={{ color: rankColor ?? (me ? '#F4CF59' : '#8892B0') }}
      >
        {r.rank <= 3 ? ['🥇','🥈','🥉'][r.rank - 1] : `#${r.rank}`}
      </Text>

      {/* Avatar + username */}
      <Text className="flex-1 font-dm-medium text-white" numberOfLines={1}>
        {r.avatar} {r.username}
        {me && <Text className="text-accent2"> · you</Text>}
      </Text>

      {/* Accuracy */}
      <Text className="w-14 text-right font-dm-semibold text-sm text-emerald-400">{r.accuracy}%</Text>

      {/* Winnings */}
      <Text className="w-20 text-right font-dm text-sm text-muted">${r.winnings}</Text>
    </View>
  );
};

export const LeaderboardScreen = ({ navigation }: any) => {
  const { data = [] } = useQuery({ queryKey: ['leaderboard'], queryFn: api.getLeaderboard });

  return (
    <AppContainer>
      <ScreenHeader
        title="Leaderboard"
        right={<CategoryChip label="Best Calls" onPress={() => navigation.navigate('BestCalls')} />}
      />

      {/* Period filter */}
      <View className="mb-4 flex-row gap-2">
        {['Daily', 'Weekly', 'All time'].map((s, i) => (
          <CategoryChip
            key={s}
            label={s}
            selected={i === 1}
            onPress={() => Haptics.selectionAsync()}
          />
        ))}
      </View>

      {/* Column headers */}
      <View className="mb-1 flex-row items-center gap-2 px-1">
        <Text className="w-8 text-center font-dm text-xs text-muted">#</Text>
        <Text className="flex-1 font-dm text-xs text-muted">Player</Text>
        <Text className="w-14 text-right font-dm text-xs text-muted">Acc.</Text>
        <Text className="w-20 text-right font-dm text-xs text-muted">Winnings</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
        {data.map((r) => (
          <Row key={r.id} r={r} me={r.username === 'replygoblin'} />
        ))}
      </ScrollView>
    </AppContainer>
  );
};

export const BestCallsScreen = () => {
  const { data = [] } = useQuery({ queryKey: ['leaderboard'], queryFn: api.getLeaderboard });

  return (
    <AppContainer>
      <ScreenHeader title="Best Calls" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
        {data.slice(0, 6).map((r, idx) => (
          <View key={r.id} className="mb-3 rounded-2xl border border-[#2A324D] bg-card p-4">
            {/* Receipt header */}
            <View className="flex-row items-center justify-between mb-2">
              <Text className="font-dm-bold text-xs text-accent2">CALL #{idx + 1}</Text>
              <Text className="font-dm text-xs text-muted">{r.avatar} {r.username}</Text>
            </View>
            <Text className="font-dm text-sm leading-relaxed text-white">
              Called a{' '}
              <Text className="font-dm-bold text-emerald-400">22¢ YES</Text>
              {' '}that resolved at{' '}
              <Text className="font-dm-bold text-emerald-400">100¢</Text>.
            </Text>
            <Text className="mt-1.5 font-dm text-xs italic text-muted">Receipt energy: immaculate.</Text>
          </View>
        ))}
      </ScrollView>
    </AppContainer>
  );
};
