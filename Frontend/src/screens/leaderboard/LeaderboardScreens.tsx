import * as Haptics from 'expo-haptics';
import { useQuery } from '@tanstack/react-query';
import { ScrollView, Text, View } from 'react-native';
import { AppContainer, CategoryChip, ScreenHeader, SectionHeader } from '@/components/ui/primitives';
import { api } from '@/services/api/mockApi';

const RANK_COLORS: Record<number, string> = {
  1: '#F59E0B',
  2: '#A1A1AA',
  3: '#CD7C4A',
};

const Row = ({ r, me = false }: any) => {
  const rankColor = RANK_COLORS[r.rank];
  return (
    <View
      className={`mb-2 flex-row items-center rounded-2xl p-3 gap-2 ${
        me ? 'bg-violet-600/20 border border-violet-400/40' : 'bg-card'
      }`}
    >
      {/* Rank */}
      <Text
        className="w-8 text-sm font-bold text-center"
        style={{ color: rankColor ?? (me ? '#A78BFA' : '#71717A') }}
      >
        {r.rank <= 3 ? ['🥇','🥈','🥉'][r.rank - 1] : `#${r.rank}`}
      </Text>

      {/* Avatar + username */}
      <Text className="flex-1 text-white font-medium" numberOfLines={1}>
        {r.avatar} {r.username}
        {me && <Text className="text-violet-400"> · you</Text>}
      </Text>

      {/* Accuracy */}
      <Text className="w-14 text-right text-sm font-semibold text-emerald-400">{r.accuracy}%</Text>

      {/* Winnings */}
      <Text className="w-20 text-right text-sm text-zinc-400">${r.winnings}</Text>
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
        <Text className="w-8 text-center text-xs text-zinc-600">#</Text>
        <Text className="flex-1 text-xs text-zinc-600">Player</Text>
        <Text className="w-14 text-right text-xs text-zinc-600">Acc.</Text>
        <Text className="w-20 text-right text-xs text-zinc-600">Winnings</Text>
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
          <View key={r.id} className="mb-3 rounded-2xl bg-card p-4">
            {/* Receipt header */}
            <View className="flex-row items-center justify-between mb-2">
              <Text className="text-xs font-bold text-accent2">CALL #{idx + 1}</Text>
              <Text className="text-xs text-zinc-500">{r.avatar} {r.username}</Text>
            </View>
            <Text className="text-white text-sm leading-relaxed">
              Called a{' '}
              <Text className="font-bold text-emerald-400">22¢ YES</Text>
              {' '}that resolved at{' '}
              <Text className="font-bold text-emerald-400">100¢</Text>.
            </Text>
            <Text className="mt-1.5 text-xs text-zinc-500 italic">Receipt energy: immaculate.</Text>
          </View>
        ))}
      </ScrollView>
    </AppContainer>
  );
};
