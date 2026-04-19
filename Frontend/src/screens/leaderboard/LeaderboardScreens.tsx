import * as Haptics from 'expo-haptics';
import { useQuery } from '@tanstack/react-query';
import { ScrollView, Text, View } from 'react-native';
import { AppContainer, CategoryChip, ScreenHeader } from '@/components/ui/primitives';
import { api } from '@/services/api/mockApi';

const Row = ({ r, me = false }: any) => <View className={`mb-2 flex-row items-center justify-between rounded-2xl p-3 ${me ? 'bg-violet-600/20 border border-violet-400/40' : 'bg-card'}`}><Text className="w-10 text-zinc-400">#{r.rank}</Text><Text className="flex-1 text-white">{r.avatar} {r.username}</Text><Text className="w-16 text-right text-emerald-400">{r.accuracy}%</Text><Text className="w-20 text-right text-zinc-300">${r.winnings}</Text></View>;

export const LeaderboardScreen = ({ navigation }: any) => {
  const { data = [] } = useQuery({ queryKey: ['leaderboard'], queryFn: api.getLeaderboard });
  return <AppContainer><ScreenHeader title="Leaderboard" right={<CategoryChip label="Best Calls" onPress={() => navigation.navigate('BestCalls')} />} /><View className="mb-3 flex-row gap-2">{['Daily','Weekly','All time'].map((s, i) => <CategoryChip key={s} label={s} selected={i === 1} onPress={() => Haptics.selectionAsync()} />)}</View><ScrollView>{data.map((r) => <Row key={r.id} r={r} me={r.username === 'replygoblin'} />)}</ScrollView></AppContainer>;
};

export const BestCallsScreen = () => {
  const { data = [] } = useQuery({ queryKey: ['leaderboard'], queryFn: api.getLeaderboard });
  return <AppContainer><ScreenHeader title="Best Calls" /><ScrollView>{data.slice(0, 6).map((r) => <View key={r.id} className="mb-3 rounded-2xl bg-card p-4"><Text className="text-white">{r.avatar} {r.username} called a 22¢ YES that resolved at 100¢.</Text><Text className="mt-1 text-accent2">Receipt energy: immaculate.</Text></View>)}</ScrollView></AppContainer>;
};
