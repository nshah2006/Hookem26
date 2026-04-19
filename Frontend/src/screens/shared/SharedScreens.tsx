import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { ShareReceiptCard } from '@/components/market/cards';
import { AppContainer, EmptyState, ScreenHeader, SearchBar } from '@/components/ui/primitives';
import { api } from '@/services/api/mockApi';

const TRENDING_TERMS = ['apology arc', '$BARKDOG', 'ai startup drama'];

export const NotificationsInboxScreen = () => {
  const { data = [] } = useQuery({ queryKey: ['notifications'], queryFn: api.getNotifications });
  const today = data.slice(0, 6);
  const earlier = data.slice(6);

  return (
    <AppContainer>
      <ScreenHeader title="Notifications" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>

        {today.length > 0 && (
          <>
            <Text className="mb-2 text-xs font-semibold text-zinc-500 uppercase tracking-wide">Today</Text>
            {today.map((n) => (
              <View key={n.id} className="mb-2 rounded-2xl bg-card p-4 flex-row gap-3">
                <View className="mt-0.5">
                  <Ionicons name="notifications-outline" size={16} color="#7C3AED" />
                </View>
                <View className="flex-1">
                  <Text className="font-semibold text-white text-sm">{n.title}</Text>
                  <Text className="mt-0.5 text-sm text-zinc-400 leading-relaxed">{n.body}</Text>
                </View>
              </View>
            ))}
          </>
        )}

        {earlier.length > 0 && (
          <>
            <Text className="mb-2 mt-4 text-xs font-semibold text-zinc-500 uppercase tracking-wide">Earlier</Text>
            {earlier.map((n) => (
              <View key={n.id} className="mb-2 rounded-2xl bg-card p-4 flex-row gap-3 opacity-70">
                <View className="mt-0.5">
                  <Ionicons name="notifications-outline" size={16} color="#52525B" />
                </View>
                <View className="flex-1">
                  <Text className="font-semibold text-white text-sm">{n.title}</Text>
                  <Text className="mt-0.5 text-sm text-zinc-400 leading-relaxed">{n.body}</Text>
                </View>
              </View>
            ))}
          </>
        )}

        {!data.length && (
          <EmptyState title="No notifications" subtitle="We'll ping you when odds swing your way." />
        )}

      </ScrollView>
    </AppContainer>
  );
};

export const SearchModalScreen = () => {
  const [q, setQ] = useState('');
  const { data = [] } = useQuery({
    queryKey: ['search', q],
    queryFn: () => api.search(q),
    enabled: q.length > 1,
  });

  return (
    <AppContainer>
      <ScreenHeader title="Search" />
      <SearchBar value={q} onChangeText={setQ} placeholder="markets, creators, coins, topics" />

      {q.length < 2 ? (
        <>
          {/* Trending terms */}
          <Text className="mb-3 text-xs font-semibold text-zinc-500 uppercase tracking-wide">Trending</Text>
          <View className="flex-row flex-wrap gap-2 mb-6">
            {TRENDING_TERMS.map((term) => (
              <Pressable
                key={term}
                onPress={() => setQ(term)}
                className="flex-row items-center gap-1.5 rounded-full bg-card px-3 py-2"
              >
                <Ionicons name="trending-up-outline" size={12} color="#22D3EE" />
                <Text className="text-xs font-medium text-zinc-300">{term}</Text>
              </Pressable>
            ))}
          </View>
          <EmptyState title="Start typing" subtitle="We'll surface markets and internet lore instantly." />
        </>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
          {data.map((r) => (
            <View key={r.id} className="mb-2 rounded-2xl bg-card px-4 py-3 flex-row items-center justify-between">
              <Text className="text-white text-sm">{r.label}</Text>
              <Ionicons name="chevron-forward" size={14} color="#52525B" />
            </View>
          ))}
        </ScrollView>
      )}
    </AppContainer>
  );
};

export const ShareReceiptScreen = () => (
  <AppContainer>
    <ScreenHeader title="Share Receipt" />
    <ShareReceiptCard
      data={{
        marketTitle: 'Will leaked snippet outstream official single?',
        side: 'YES',
        amount: 120,
        payout: 238,
        username: '@you_are_early',
      }}
    />
    <View className="mt-4 items-center gap-1">
      <Text className="text-center text-sm text-zinc-400">Export and flex in group chats.</Text>
      <View className="flex-row items-center gap-1.5">
        <Ionicons name="share-social-outline" size={14} color="#22D3EE" />
        <Text className="text-xs text-accent2">Save to camera roll · Share to Stories</Text>
      </View>
    </View>
  </AppContainer>
);
