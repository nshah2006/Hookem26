import * as Haptics from 'expo-haptics';
import { Pressable, PressableProps, Text, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { Market, Position, ReceiptCardData } from '@/types/models';
import { AnimatedIn, BetButton, Card, CategoryChip, MonoLabel, OddsPill, TribeScores, TribeSplitBar, YellowAccentBar } from '@/components/ui/primitives';
import { t } from '@/theme/tokens';

export const CountdownBadge = ({ deadline }: { deadline: string }) => {
  const h = Math.max(1, Math.floor((new Date(deadline).getTime() - Date.now()) / 3.6e6));
  return (
    <View style={{ borderRadius: 8, borderWidth: 1, borderColor: `${t.colors.accent2}50`, backgroundColor: `${t.colors.accent2}15`, paddingHorizontal: 8, paddingVertical: 3 }}>
      <Text style={{ fontFamily: 'DMSans_600SemiBold', fontSize: 10, letterSpacing: 0.5, color: t.colors.accent2 }}>{h}h left</Text>
    </View>
  );
};

export const TribeBadge = ({ label }: { label: string }) => {
  const colors: Record<string, string> = { FINTOK: t.colors.tribeFinTok, BEAUTYTOK: '#FF69B4', SPORTSTOK: t.colors.sports, CHAOS: t.colors.tribeChaos };
  const key = label.toUpperCase().replace(/\s/g, '');
  const c = colors[key] ?? t.colors.accent;
  return (
    <View style={{ borderRadius: 6, paddingHorizontal: 7, paddingVertical: 2, backgroundColor: `${c}20`, borderWidth: 1, borderColor: `${c}40` }}>
      <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 9, letterSpacing: 1, color: c }}>{label.toUpperCase()}</Text>
    </View>
  );
};

export const DisputedBadge = () => (
  <View style={{ borderRadius: 6, paddingHorizontal: 7, paddingVertical: 2, backgroundColor: `${t.colors.accent2}20`, borderWidth: 1, borderColor: `${t.colors.accent2}40` }}>
    <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 9, letterSpacing: 1, color: t.colors.accent2 }}>DISPUTED</Text>
  </View>
);

export const MarketCard = ({ market, onPress, onQuickBet, index = 0 }: { market: Market; onPress: PressableProps['onPress']; onQuickBet: () => void; index?: number }) => {
  const yesOdds = market.yes ?? 58;
  const noOdds = 100 - yesOdds;
  const att = 0.82, aro = 0.64, ret = 0.43;
  const finPct = yesOdds + 13, beautyPct = noOdds - 5;

  return (
    <AnimatedIn i={index}>
      <Pressable
        onPress={onPress}
        style={{
          marginBottom: 10,
          borderRadius: 18,
          borderWidth: 1,
          borderColor: t.colors.borderLight,
          backgroundColor: t.colors.card,
          padding: 16,
          overflow: 'hidden',
        }}
      >
        {/* Header row */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <TribeBadge label={market.category ?? 'FINTOK'} />
            {finPct - beautyPct > 20 && <DisputedBadge />}
          </View>
          <CountdownBadge deadline={market.deadline} />
        </View>

        {/* Title */}
        <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 16, lineHeight: 22, color: t.colors.text, fontStyle: 'italic', marginBottom: 10 }}>
          {market.title}
        </Text>

        {/* TRIBE scores */}
        <TribeScores att={att} aro={aro} ret={ret} />

        {/* Tribe split */}
        <TribeSplitBar finPct={finPct} beautyPct={beautyPct} />

        {/* Odds row */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <OddsPill side="YES" value={yesOdds} />
            <OddsPill side="NO" value={noOdds} />
          </View>
          <Text style={{ fontFamily: 'DMSans_400Regular', fontSize: 11, color: t.colors.muted }}>
            {market.traders} traders
          </Text>
        </View>

        {/* Bet buttons */}
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}>
          <BetButton side="YES" onPress={() => { Haptics.selectionAsync(); onQuickBet(); }} />
          <BetButton side="NO" onPress={() => { Haptics.selectionAsync(); onQuickBet(); }} />
        </View>
      </Pressable>
    </AnimatedIn>
  );
};

export const HeroMarketCard = ({ market, onPress }: { market: Market; onPress: PressableProps['onPress'] }) => {
  const yesOdds = market.yes ?? 62;
  return (
    <Pressable
      onPress={onPress}
      style={{
        marginBottom: 10,
        borderRadius: 20,
        borderWidth: 1.5,
        borderColor: `${t.colors.accent}50`,
        backgroundColor: `${t.colors.accent}18`,
        padding: 18,
        overflow: 'hidden',
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <MonoLabel color={t.colors.accent2}>Biggest Chaos Right Now</MonoLabel>
        <OddsPill side="YES" value={yesOdds} />
      </View>
      <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 20, color: t.colors.text, fontStyle: 'italic', lineHeight: 26 }}>
        {market.title}
      </Text>
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 14 }}>
        <BetButton side="YES" onPress={onPress ?? undefined} />
        <BetButton side="NO" onPress={onPress ?? undefined} />
      </View>
    </Pressable>
  );
};

export const PositionCard = ({ p, onPress }: { p: Position; onPress?: PressableProps['onPress'] }) => {
  const isUp = p.currentValue >= p.amount;
  const pnl = p.currentValue - p.amount;
  return (
    <Pressable
      onPress={onPress}
      style={{
        marginBottom: 8,
        borderRadius: 16,
        borderLeftWidth: 3,
        borderLeftColor: p.side === 'YES' ? t.colors.accent : t.colors.accentRed,
        borderTopWidth: 1,
        borderTopColor: t.colors.border,
        borderRightWidth: 1,
        borderRightColor: t.colors.border,
        borderBottomWidth: 1,
        borderBottomColor: t.colors.border,
        backgroundColor: t.colors.card,
        padding: 14,
      }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <View style={{ flex: 1, marginRight: 12 }}>
          <OddsPill side={p.side as 'YES' | 'NO'} value={58} />
          <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 15, color: t.colors.text, fontStyle: 'italic', marginTop: 6, lineHeight: 20 }}>
            {p.marketTitle}
          </Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 18, color: isUp ? t.colors.success : t.colors.danger }}>
            {isUp ? '+' : ''}{pnl.toFixed(0)}
          </Text>
          <Text style={{ fontFamily: 'DMSans_500Medium', fontSize: 10, color: t.colors.muted, marginTop: 2 }}>$STAKE</Text>
        </View>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
        <Text style={{ fontFamily: 'DMSans_400Regular', fontSize: 12, color: t.colors.muted }}>Stake {p.amount} · To win {p.potentialPayout ?? Math.round(p.amount * 1.7)}</Text>
      </View>
    </Pressable>
  );
};

export const SettledPositionCard = ({ p, onPress }: { p: Position; onPress?: PressableProps['onPress'] }) => {
  const won = p.currentValue > p.amount;
  const delta = p.currentValue - p.amount;
  return (
    <Pressable
      onPress={onPress}
      style={{
        marginBottom: 8,
        borderRadius: 16,
        borderLeftWidth: 3,
        borderLeftColor: won ? t.colors.success : t.colors.danger,
        borderTopWidth: 1, borderTopColor: t.colors.border,
        borderRightWidth: 1, borderRightColor: t.colors.border,
        borderBottomWidth: 1, borderBottomColor: t.colors.border,
        backgroundColor: t.colors.card,
        padding: 14,
      }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <View style={{ flex: 1, marginRight: 12 }}>
          <MonoLabel color={won ? t.colors.success : t.colors.danger}>{won ? 'WON' : 'LOST'}</MonoLabel>
          <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 15, color: t.colors.text, fontStyle: 'italic', marginTop: 4, lineHeight: 20 }}>
            {p.marketTitle}
          </Text>
          <Text style={{ fontFamily: 'DMSans_400Regular', fontSize: 11, color: t.colors.muted, marginTop: 3 }}>
            bet {p.side} @ 58%
          </Text>
        </View>
        <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 20, color: won ? t.colors.success : t.colors.danger }}>
          {won ? '+' : ''}{delta.toFixed(0)}
        </Text>
      </View>
    </Pressable>
  );
};

export const ChartCard = ({ values }: { values: number[] }) => (
  <Card>
    <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 14, color: t.colors.text, marginBottom: 10 }}>Odds History</Text>
    <LineChart
      data={{ labels: values.map(() => ''), datasets: [{ data: values }] }}
      width={320} height={140}
      withDots={false} withInnerLines={false} withOuterLines={false}
      chartConfig={{
        backgroundGradientFrom: t.colors.card,
        backgroundGradientTo: t.colors.card,
        color: (o = 1) => `rgba(44,95,228,${o})`,
        labelColor: () => t.colors.muted,
      }}
      bezier
      style={{ borderRadius: 12 }}
    />
  </Card>
);

export const ShareReceiptCard = ({ data }: { data: ReceiptCardData }) => (
  <View style={{ borderRadius: 20, borderWidth: 1, borderColor: t.colors.accent2, backgroundColor: t.colors.card, padding: 24 }}>
    <MonoLabel color={t.colors.accent2}>I CALLED IT</MonoLabel>
    <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 20, color: t.colors.text, fontStyle: 'italic', marginTop: 8, lineHeight: 26 }}>{data.marketTitle}</Text>
    <Text style={{ fontFamily: 'DMSans_500Medium', fontSize: 13, color: t.colors.textDim, marginTop: 10 }}>{data.username} · {data.side} · {data.amount} $STAKE</Text>
    <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 15, color: t.colors.success, marginTop: 4 }}>Potential payout {data.payout} $STAKE</Text>
  </View>
);

export const MarketResolvedBanner = ({ title, pnl, onClaim }: { title: string; pnl: number; onClaim: () => void }) => (
  <Pressable
    onPress={onClaim}
    style={{
      borderRadius: 14, borderWidth: 1.5, borderColor: `${t.colors.accent2}60`,
      backgroundColor: `${t.colors.accent2}18`, padding: 14, marginBottom: 10,
      flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'
    }}
  >
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: t.colors.accent2 }} />
      <View>
        <MonoLabel color={t.colors.accent2}>Market Resolved</MonoLabel>
        <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 13, color: t.colors.text, fontStyle: 'italic', marginTop: 2 }}>{title}</Text>
        <Text style={{ fontFamily: 'DMSans_600SemiBold', fontSize: 12, color: t.colors.accent2, marginTop: 1 }}>you called it → +{pnl} $STAKE</Text>
      </View>
    </View>
    <Text style={{ fontFamily: 'DMSans_600SemiBold', fontSize: 12, color: t.colors.accent2 }}>TAP TO CLAIM →</Text>
  </Pressable>
);
