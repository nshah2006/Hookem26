import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { HeroMarketCard, MarketCard } from '@/components/market/cards';
import { AppContainer, CategoryChip, EmptyState, ScreenHeader, SearchBar, SectionHeader } from '@/components/ui/primitives';
import { api } from '@/services/api/mockApi';
import { useAppStore } from '@/store/useAppStore';

const CATEGORY_ACCENTS: Record<string, string> = {
  'Creators':            '#7C3AED',
  'Meme Coins':          '#22D3EE',
  'Internet Drama':      '#F43F5E',
  'AI Slop / Tech Hype': '#F59E0B',
};

export const ExploreScreen = ({ navigation }: any) => {
  const { data = [] } = useQuery({ queryKey: ['explore'], queryFn: api.getHomeFeed });
  const { selectedFilter, setFilter } = useAppStore();

  return (
    <AppContainer>
      <ScreenHeader
        title="Explore"
        right={
          <CategoryChip label="Search" onPress={() => navigation.navigate('SearchModal')} />
        }
      />

      <SearchBar value={''} onChangeText={() => {}} placeholder="Search in explore" />

      {/* Filter strip */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mb-4"
      >
        {['Trending', 'New', 'Ending Soon', 'Highest Volume', 'Biggest Odds Swings'].map((f) => (
          <CategoryChip key={f} label={f} selected={selectedFilter === f} onPress={() => setFilter(f)} />
        ))}
      </ScrollView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
        {/* Category collections */}
        <SectionHeader title="Category Collections" />
        {(['Creators', 'Meme Coins', 'Internet Drama', 'AI Slop / Tech Hype'] as const).map((c) => (
          <Pressable
            key={c}
            onPress={() => navigation.navigate('Category', { category: c })}
            className="mb-3 rounded-2xl bg-card overflow-hidden"
          >
            {/* Colored left accent bar */}
            <View
              className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl"
              style={{ backgroundColor: CATEGORY_ACCENTS[c] ?? '#7C3AED' }}
            />
            <View className="px-5 py-4 flex-row items-center justify-between">
              <View>
                <Text className="text-base font-semibold text-white">{c}</Text>
                <Text className="mt-0.5 text-xs text-zinc-500">Open collection</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#52525B" />
            </View>
          </Pressable>
        ))}

        {/* Personalised picks */}
        <SectionHeader title="You'd Probably Be Early On These" />
        {data.slice(0, 4).map((m, i) => (
          <MarketCard
            key={m.id}
            index={i}
            market={m}
            onPress={() => navigation.navigate('MarketDetail', { marketId: m.id })}
            onQuickBet={() => useAppStore.getState().openQuickBet(m.id)}
          />
        ))}
      </ScrollView>
    </AppContainer>
  );
};

export const CategoryScreen = ({ route, navigation }: any) => {
  const category = route.params?.category ?? 'Creators';
  const { data = [] } = useQuery({ queryKey: ['category', category], queryFn: () => api.getCategory(category) });

  if (!data.length) {
    return (
      <AppContainer>
        <ScreenHeader title={category} />
        <EmptyState title="No markets yet" subtitle="This category is heating up. Check back soon." />
      </AppContainer>
    );
  }

  return (
    <AppContainer>
      <ScreenHeader title={category} />
      <HeroMarketCard
        market={data[0]}
        onPress={() => navigation.navigate('MarketDetail', { marketId: data[0].id })}
      />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
        {data.slice(1).map((m, i) => (
          <MarketCard
            key={m.id}
            market={m}
            index={i}
            onPress={() => navigation.navigate('MarketDetail', { marketId: m.id })}
            onQuickBet={() => useAppStore.getState().openQuickBet(m.id)}
          />
        ))}
      </ScrollView>
    </AppContainer>
  );
};
