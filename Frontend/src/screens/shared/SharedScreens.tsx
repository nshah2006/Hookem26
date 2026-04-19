import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { ShareReceiptCard } from '@/components/market/cards';
import { AppContainer, EmptyState, ScreenHeader, SearchBar } from '@/components/ui/primitives';
import { api } from '@/services/api/mockApi';

export const NotificationsInboxScreen = () => {
  const { data = [] } = useQuery({ queryKey: ['notifications'], queryFn: api.getNotifications });
  return <AppContainer><ScreenHeader title="Notifications" /><ScrollView>{data.map((n, i) => <View key={n.id} className="mb-2 rounded-2xl bg-card p-3"><Text className="text-xs text-muted">{i < 6 ? 'Today' : 'Earlier'}</Text><Text className="font-semibold text-white">{n.title}</Text><Text className="text-sm text-zinc-300">{n.body}</Text></View>)}</ScrollView></AppContainer>;
};

export const SearchModalScreen = () => {
  const [q, setQ] = useState('');
  const { data = [] } = useQuery({ queryKey: ['search', q], queryFn: () => api.search(q), enabled: q.length > 1 });
  return <AppContainer><ScreenHeader title="Search" /><SearchBar value={q} onChangeText={setQ} placeholder="markets, creators, coins, topics" /><Text className="mb-2 text-sm text-muted">Trending: apology arc, $BARKDOG, ai startup drama</Text><ScrollView>{q.length < 2 ? <EmptyState title="Start typing" subtitle="We'll surface markets and internet lore instantly." /> : data.map((r) => <View key={r.id} className="mb-2 rounded-xl bg-card p-3"><Text className="text-white">{r.label}</Text></View>)}</ScrollView></AppContainer>;
};

export const ShareReceiptScreen = () => <AppContainer><ScreenHeader title="Share Receipt" /><ShareReceiptCard data={{ marketTitle: 'Will leaked snippet outstream official single?', side: 'YES', amount: 120, payout: 238, username: '@you_are_early' }} /><Text className="mt-4 text-center text-muted">Export and flex in group chats.</Text></AppContainer>;
