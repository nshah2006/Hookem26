import { useState } from 'react';
import * as Haptics from 'expo-haptics';
import { useQuery } from '@tanstack/react-query';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { AppContainer, MonoLabel, ScreenHeader, YellowAccentBar } from '@/components/ui/primitives';
import { api } from '@/services/api/mockApi';
import { t } from '@/theme/tokens';

const TRIBE_COLORS: Record<string, string> = {
  FINTOK: t.colors.tribeFinTok,
  BEAUTYTOK: '#FF69B4',
  SPORTSTOK: t.colors.tribeSports,
  CHAOS: t.colors.tribeChaos,
};

const TRIBE_STANDINGS = [
  { tribe: 'FINTOK', acc: 72.4, members: 214, color: t.colors.tribeFinTok },
  { tribe: 'CHAOS', acc: 68.1, members: 189, color: t.colors.tribeChaos },
  { tribe: 'BEAUTYTOK', acc: 65.5, members: 301, color: '#FF69B4' },
  { tribe: 'SPORTSTOK', acc: 61.8, members: 176, color: t.colors.tribeSports },
];

const RANK_COLORS: Record<number, string> = { 1: '#F5C518', 2: '#A1A1AA', 3: '#CD7C4A' };
const RANK_EMOJI = ['🥇', '🥈', '🥉'];

const LeaderRow = ({ r, me = false }: { r: any; me?: boolean }) => {
  const rankColor = RANK_COLORS[r.rank];
  return (
    <View style={{
      marginBottom: 6,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: me ? `${t.colors.accent}60` : t.colors.border,
      backgroundColor: me ? `${t.colors.accent}18` : t.colors.card,
      padding: 12,
    }}>
      <Text style={{ width: 28, textAlign: 'center', fontFamily: 'DMSans_700Bold', fontSize: 13, color: rankColor ?? (me ? t.colors.accent2 : t.colors.muted) }}>
        {r.rank <= 3 ? RANK_EMOJI[r.rank - 1] : `#${r.rank}`}
      </Text>
      <Text style={{ flex: 1, fontFamily: 'DMSans_600SemiBold', fontSize: 14, color: t.colors.text }} numberOfLines={1}>
        {r.avatar} {r.username}{me ? <Text style={{ color: t.colors.accent2 }}> · you</Text> : null}
      </Text>
      <Text style={{ width: 48, textAlign: 'right', fontFamily: 'DMSans_700Bold', fontSize: 13, color: t.colors.success }}>{r.accuracy}%</Text>
      <Text style={{ width: 64, textAlign: 'right', fontFamily: 'DMSans_400Regular', fontSize: 12, color: t.colors.muted }}>${r.winnings}</Text>
    </View>
  );
};

const TribeStandingRow = ({ tribe, acc, members, color, rank }: { tribe: string; acc: number; members: number; color: string; rank: number }) => (
  <View style={{ marginBottom: 10, borderRadius: 14, borderWidth: 1, borderColor: `${color}30`, backgroundColor: t.colors.card, padding: 14 }}>
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 11, letterSpacing: 1, color: t.colors.muted }}>#{rank}</Text>
        <View style={{ borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3, backgroundColor: `${color}20`, borderWidth: 1, borderColor: `${color}40` }}>
          <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 11, letterSpacing: 1, color }}>{tribe}</Text>
        </View>
      </View>
      <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 18, color }}>{acc}%</Text>
    </View>
    <View style={{ height: 4, borderRadius: 4, backgroundColor: t.colors.border }}>
      <View style={{ height: 4, borderRadius: 4, width: `${acc}%` as any, backgroundColor: color }} />
    </View>
    <Text style={{ fontFamily: 'DMSans_400Regular', fontSize: 11, color: t.colors.muted, marginTop: 6 }}>{members} members</Text>
  </View>
);

export const LeaderboardScreen = ({ navigation }: any) => {
  const { data = [] } = useQuery({ queryKey: ['leaderboard'], queryFn: api.getLeaderboard });
  const [tab, setTab] = useState<'tribe' | 'callers'>('tribe');

  return (
    <AppContainer>
      <View style={{ marginTop: 12, marginBottom: 16 }}>
        <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 26, color: t.colors.text, fontStyle: 'italic', letterSpacing: -0.5 }}>tribe</Text>
      </View>

      {/* Your tribe card */}
      <View style={{ borderRadius: 16, borderWidth: 1, borderColor: `${t.colors.tribeFinTok}40`, backgroundColor: `${t.colors.tribeFinTok}12`, padding: 16, marginBottom: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View>
          <MonoLabel color={t.colors.tribeFinTok}>YOUR TRIBE</MonoLabel>
          <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 22, color: t.colors.tribeFinTok, marginTop: 2, fontStyle: 'italic' }}>FinTok</Text>
          <Text style={{ fontFamily: 'DMSans_400Regular', fontSize: 12, color: t.colors.muted, marginTop: 2 }}>214 members · 72% acc</Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <MonoLabel color={t.colors.muted}>YOUR RANK</MonoLabel>
          <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 32, color: t.colors.text, marginTop: 2 }}>#47</Text>
          <Text style={{ fontFamily: 'DMSans_600SemiBold', fontSize: 11, color: t.colors.success }}>↑12 this week</Text>
        </View>
      </View>

      {/* Tab toggle */}
      <View style={{ flexDirection: 'row', marginBottom: 16, borderRadius: 12, borderWidth: 1, borderColor: t.colors.border, backgroundColor: t.colors.card, padding: 4 }}>
        {(['tribe', 'callers'] as const).map((key) => (
          <Pressable
            key={key}
            onPress={() => { setTab(key); Haptics.selectionAsync(); }}
            style={{
              flex: 1, paddingVertical: 9, borderRadius: 9, alignItems: 'center',
              backgroundColor: tab === key ? t.colors.background : 'transparent',
              borderWidth: tab === key ? 1 : 0,
              borderColor: t.colors.borderLight,
            }}
          >
            <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 12, letterSpacing: 0.8, textTransform: 'uppercase', color: tab === key ? t.colors.text : t.colors.muted }}>
              {key === 'tribe' ? 'Tribes' : 'Top Callers'}
            </Text>
          </Pressable>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {tab === 'tribe' ? (
          TRIBE_STANDINGS.map((s, i) => (
            <TribeStandingRow key={s.tribe} {...s} rank={i + 1} />
          ))
        ) : (
          <>
            {/* Column headers */}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 4, marginBottom: 8 }}>
              <Text style={{ width: 28, textAlign: 'center', fontFamily: 'DMSans_400Regular', fontSize: 11, color: t.colors.muted }}>#</Text>
              <Text style={{ flex: 1, fontFamily: 'DMSans_400Regular', fontSize: 11, color: t.colors.muted }}>Caller</Text>
              <Text style={{ width: 48, textAlign: 'right', fontFamily: 'DMSans_400Regular', fontSize: 11, color: t.colors.muted }}>Acc.</Text>
              <Text style={{ width: 64, textAlign: 'right', fontFamily: 'DMSans_400Regular', fontSize: 11, color: t.colors.muted }}>Winnings</Text>
            </View>
            {data.map((r) => (
              <LeaderRow key={r.id} r={r} me={r.username === 'replygoblin'} />
            ))}
            <Pressable
              onPress={() => navigation.navigate('BestCalls')}
              style={{ marginTop: 10, alignItems: 'center', paddingVertical: 14, borderRadius: 12, borderWidth: 1, borderColor: t.colors.borderLight }}
            >
              <Text style={{ fontFamily: 'DMSans_600SemiBold', fontSize: 13, letterSpacing: 0.6, color: t.colors.mutedLight }}>VIEW BEST CALLS →</Text>
            </Pressable>
          </>
        )}
      </ScrollView>
    </AppContainer>
  );
};

export const BestCallsScreen = ({ navigation }: any) => {
  const { data = [] } = useQuery({ queryKey: ['leaderboard'], queryFn: api.getLeaderboard });

  return (
    <AppContainer>
      <ScreenHeader back onBack={() => navigation.goBack()} />
      <View style={{ marginBottom: 16 }}>
        <MonoLabel color={t.colors.accent2}>HALL OF FAME</MonoLabel>
        <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 26, color: t.colors.text, fontStyle: 'italic', letterSpacing: -0.5, marginTop: 4 }}>best calls</Text>
        <YellowAccentBar />
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {data.slice(0, 6).map((r, idx) => (
          <View key={r.id} style={{
            marginBottom: 10,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: t.colors.borderLight,
            borderLeftWidth: 3,
            borderLeftColor: t.colors.accent2,
            backgroundColor: t.colors.card,
            padding: 16,
          }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <MonoLabel color={t.colors.accent2}>CALL #{idx + 1}</MonoLabel>
              <Text style={{ fontFamily: 'DMSans_400Regular', fontSize: 12, color: t.colors.muted }}>{r.avatar} {r.username}</Text>
            </View>
            <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 14, color: t.colors.text, fontStyle: 'italic', lineHeight: 20 }}>
              Called a{' '}
              <Text style={{ color: t.colors.success }}>22¢ YES</Text>
              {' '}that resolved at{' '}
              <Text style={{ color: t.colors.success }}>100¢</Text>.
            </Text>
            <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 18, color: t.colors.success, marginTop: 8 }}>+{Math.round(r.winnings * 0.8)} $STAKE</Text>
          </View>
        ))}
      </ScrollView>
    </AppContainer>
  );
};
