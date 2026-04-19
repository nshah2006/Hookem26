import { useQuery } from '@tanstack/react-query';
import { ScrollView, Text, View } from 'react-native';
import { HeroMarketCard, MarketCard } from '@/components/market/cards';
import { AppContainer, CategoryChip, ScreenHeader, SearchBar, SectionHeader } from '@/components/ui/primitives';
import { api } from '@/services/api/mockApi';
import { useAppStore } from '@/store/useAppStore';

export const ExploreScreen = ({ navigation }: any) => {
  const { data = [] } = useQuery({ queryKey: ['explore'], queryFn: api.getHomeFeed });
  const { selectedFilter, setFilter } = useAppStore();
  return <AppContainer><ScreenHeader title="Explore" right={<CategoryChip label="Search" onPress={() => navigation.navigate('SearchModal')} />} /><SearchBar value={''} onChangeText={() => {}} placeholder="Search in explore" /><ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-2">{['Trending','New','Ending Soon','Highest Volume','Biggest Odds Swings'].map((f) => <CategoryChip key={f} label={f} selected={selectedFilter === f} onPress={() => setFilter(f)} />)}</ScrollView><SectionHeader title="Category Collections" />
  <ScrollView>{['Creators','Meme Coins','Internet Drama','AI Slop / Tech Hype'].map((c) => <View key={c} className="mb-2 rounded-2xl bg-card p-4"><Text className="text-lg font-semibold text-white">{c}</Text><Text onPress={() => navigation.navigate('Category', { category: c })} className="mt-1 text-accent2">Open collection</Text></View>)}<SectionHeader title="You'd Probably Be Early On These" />{data.slice(0, 4).map((m, i) => <MarketCard key={m.id} index={i} market={m} onPress={() => navigation.navigate('MarketDetail', { marketId: m.id })} onQuickBet={() => useAppStore.getState().openQuickBet(m.id)} />)}</ScrollView></AppContainer>;
};

export const CategoryScreen = ({ route, navigation }: any) => {
  const category = route.params?.category ?? 'Creators';
  const { data = [] } = useQuery({ queryKey: ['category', category], queryFn: () => api.getCategory(category) });
  return <AppContainer><ScreenHeader title={category} /><HeroMarketCard market={data[0]} onPress={() => navigation.navigate('MarketDetail', { marketId: data[0].id })} /><ScrollView>{data.slice(1).map((m, i) => <MarketCard key={m.id} market={m} index={i} onPress={() => navigation.navigate('MarketDetail', { marketId: m.id })} onQuickBet={() => useAppStore.getState().openQuickBet(m.id)} />)}</ScrollView></AppContainer>;
};
