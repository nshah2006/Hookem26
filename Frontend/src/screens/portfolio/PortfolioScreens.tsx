import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { ChartCard, PositionCard, SettledPositionCard } from '@/components/market/cards';
import { AppContainer, EmptyState, MonoLabel, ScreenHeader, SectionHeader, YellowAccentBar } from '@/components/ui/primitives';
import { api } from '@/services/api/mockApi';
import { markets } from '@/services/mocks/data';
import { t } from '@/theme/tokens';

export const PortfolioScreen = ({ navigation }: any) => {
  const { data = [] } = useQuery({ queryKey: ['portfolio'], queryFn: api.getPortfolio });
  const [tab, setTab] = useState<'active' | 'settled'>('active');
  const open = data.filter((p) => p.status === 'open');
  const settled = data.filter((p) => p.status !== 'open');
  const careerPnl = settled.reduce((acc, p) => acc + (p.currentValue - p.amount), 0);

  return (
    <AppContainer>
      {/* Header */}
      <View style={{ marginTop: 52, marginBottom: 16 }}>
        <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 26, color: t.colors.text, fontStyle: 'italic', letterSpacing: -0.5 }}>your bets</Text>
      </View>

      {/* Active / Settled toggle */}
      <View style={{ flexDirection: 'row', marginBottom: 16, borderRadius: 12, borderWidth: 1, borderColor: t.colors.border, backgroundColor: t.colors.card, padding: 4 }}>
        {(['active', 'settled'] as const).map((key) => (
          <Pressable
            key={key}
            onPress={() => setTab(key)}
            style={{
              flex: 1, paddingVertical: 9, borderRadius: 9, alignItems: 'center',
              backgroundColor: tab === key ? t.colors.background : 'transparent',
              borderWidth: tab === key ? 1 : 0,
              borderColor: t.colors.borderLight,
            }}
          >
            <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 12, letterSpacing: 0.8, textTransform: 'uppercase', color: tab === key ? t.colors.text : t.colors.muted }}>
              {key} · {key === 'active' ? open.length : settled.length}
            </Text>
          </Pressable>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {tab === 'active' ? (
          open.length ? open.map((p) => (
            <PositionCard key={p.id} p={p} onPress={() => navigation.navigate('PositionDetail', { positionId: p.id })} />
          )) : (
            <EmptyState title="No active bets" subtitle="Fire off your first call from the Feed." />
          )
        ) : (
          <>
            {settled.length ? settled.map((p) => (
              <SettledPositionCard key={p.id} p={p} onPress={() => navigation.navigate('PositionDetail', { positionId: p.id })} />
            )) : (
              <EmptyState title="No settled bets" subtitle="Your closed positions will appear here." />
            )}

            {/* Career P&L */}
            {settled.length > 0 && (
              <View style={{ marginTop: 20, borderRadius: 16, borderWidth: 1, borderColor: t.colors.border, backgroundColor: t.colors.card, padding: 18 }}>
                <MonoLabel color={t.colors.muted}>Career P&L</MonoLabel>
                <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 40, color: careerPnl >= 0 ? t.colors.success : t.colors.danger, marginTop: 6 }}>
                  {careerPnl >= 0 ? '+' : ''}{careerPnl.toFixed(0)}
                </Text>
                <YellowAccentBar />
              </View>
            )}
          </>
        )}
      </ScrollView>
    </AppContainer>
  );
};

export const PositionDetailScreen = ({ route, navigation }: any) => {
  const { data = [] } = useQuery({ queryKey: ['portfolio'], queryFn: api.getPortfolio });
  const p = data.find((x) => x.id === route.params.positionId) ?? data[0];

  if (!p) return (
    <AppContainer>
      <EmptyState title="No position" subtitle="This ticket does not exist." />
    </AppContainer>
  );

  const isUp = p.currentValue >= p.amount;
  const pnl = (p.currentValue - p.amount).toFixed(2);

  return (
    <AppContainer>
      <ScreenHeader
        back
        onBack={() => navigation.goBack()}
        right={
          <Pressable
            onPress={() => navigation.navigate('ShareReceipt')}
            style={{ paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, borderWidth: 1, borderColor: t.colors.border, backgroundColor: t.colors.card }}
          >
            <Text style={{ fontFamily: 'DMSans_600SemiBold', fontSize: 12, color: t.colors.mutedLight }}>Share</Text>
          </Pressable>
        }
      />

      <View style={{ borderRadius: 18, borderWidth: 1, borderColor: t.colors.borderLight, borderLeftWidth: 3, borderLeftColor: isUp ? t.colors.success : t.colors.danger, backgroundColor: t.colors.card, padding: 18, gap: 14 }}>
        <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 18, color: t.colors.text, fontStyle: 'italic', lineHeight: 24 }}>{p.marketTitle}</Text>

        <View style={{ flexDirection: 'row', gap: 8 }}>
          <View style={{ borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, backgroundColor: p.side === 'YES' ? '#2C5FE420' : '#E8404020', borderWidth: 1, borderColor: p.side === 'YES' ? '#2C5FE440' : '#E8404040' }}>
            <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 11, color: p.side === 'YES' ? '#4D8AFF' : '#F06060' }}>{p.side}</Text>
          </View>
        </View>

        <View style={{ gap: 10 }}>
          {[
            ['Stake', `${p.amount} $STAKE`, false],
            ['Current value', `${p.currentValue} $STAKE`, true],
          ].map(([label, val, colored]) => (
            <View key={label as string} style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <MonoLabel>{label as string}</MonoLabel>
              <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 14, color: colored ? (isUp ? t.colors.success : t.colors.danger) : t.colors.text }}>{val as string}</Text>
            </View>
          ))}
          <View style={{ height: 1, backgroundColor: t.colors.border }} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <MonoLabel>Unrealised P&L</MonoLabel>
            <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 16, color: isUp ? t.colors.success : t.colors.danger }}>{isUp ? '+' : ''}{pnl}</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <MonoLabel color={t.colors.accent2}>Potential Payout</MonoLabel>
            <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 14, color: t.colors.accent2 }}>{p.potentialPayout ?? Math.round(p.amount * 1.7)} $STAKE</Text>
          </View>
        </View>
      </View>
    </AppContainer>
  );
};
