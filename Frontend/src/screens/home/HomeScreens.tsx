import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useQuery } from '@tanstack/react-query';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Dimensions, FlatList, Image, Pressable, RefreshControl,
  ScrollView, Text, View, ViewToken,
} from 'react-native';
import Animated, {
  FadeInDown, FadeInUp, useAnimatedStyle, useSharedValue, withRepeat, withSpring, withTiming,
} from 'react-native-reanimated';
import { ChartCard, MarketResolvedBanner } from '@/components/market/cards';
import {
  BetButton, GradientButton, LivePulse, LoadingSkeleton,
  Logo, MonoLabel, OddsPill, ScreenHeader, SigningOverlay,
  TribeScores, TribeSplitBar, YellowAccentBar,
} from '@/components/ui/primitives';
import { api } from '@/services/api/mockApi';
import { fetchShorts, YTShort } from '@/services/api/youtube';
import { synthesizeMarketTitle } from '@/services/marketGen';
import { ShortsPlayer } from '@/screens/shorts/ShortsPlayer';
import { useAppStore } from '@/store/useAppStore';
import { Market, MarketCategory } from '@/types/models';
import { t } from '@/theme/tokens';

const { height: SCREEN_H, width: SCREEN_W } = Dimensions.get('window');
const TAB_H = 72;
const REEL_H = SCREEN_H - TAB_H;

const TRIBE_COLORS: Record<string, [string, string, string]> = {
  FINTOK:    ['#0D0E1A', '#0A1A3A', '#0D1F4A'],
  BEAUTYTOK: ['#0D0E1A', '#2A0A1F', '#3A0A2A'],
  SPORTSTOK: ['#0D0E1A', '#071F12', '#0A2A18'],
  CHAOS:     ['#0D0E1A', '#1F150A', '#2A1A07'],
};

const TRIBE_ACCENT: Record<string, string> = {
  FINTOK:    '#2C5FE4',
  BEAUTYTOK: '#FF69B4',
  SPORTSTOK: '#22C55E',
  CHAOS:     '#FF8C00',
};

const MARKET_TO_YT_CAT: Partial<Record<MarketCategory, string>> = {
  'Creators': '24',
  'TikTok / Reels': '24',
  'Music': '10',
  'Meme Coins': '25',
  'Internet Drama': '25',
  'Viral Posts': '23',
  'Streamer / YouTube': '20',
  'Celebrity / Influencer': '24',
  'AI Slop / Tech Hype': '28',
  'Discord / Reddit Lore': '20',
  'Sports Culture': '17',
  'Degenerate Forecasts': '23',
};

const ytCategoryFor = (m: Market): string => MARKET_TO_YT_CAT[m.category] ?? '24';

const ReelActionButton = ({ icon, label, color = '#fff' }: { icon: keyof typeof Ionicons.glyphMap; label?: string; color?: string }) => (
  <View style={{ alignItems: 'center', gap: 4, marginBottom: 20 }}>
    <View style={{
      width: 48, height: 48, borderRadius: 24,
      backgroundColor: 'rgba(255,255,255,0.08)',
      borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)',
      alignItems: 'center', justifyContent: 'center',
    }}>
      <Ionicons name={icon} size={22} color={color} />
    </View>
    {label && <Text style={{ fontFamily: 'DMSans_500Medium', fontSize: 10, color: 'rgba(255,255,255,0.5)', letterSpacing: 0.5 }}>{label}</Text>}
  </View>
);

const ReelCard = ({ market, onBet, onPress, active, short, seed }: {
  market: Market;
  onBet: (side: 'YES' | 'NO') => void;
  onPress: () => void;
  active: boolean;
  short?: YTShort;
  seed: number;
}) => {
  const displayTitle = short ? synthesizeMarketTitle(short, seed) : market.title;
  const category = (market.category ?? 'FINTOK').toUpperCase().replace(/\s/g, '');
  const gradColors = TRIBE_COLORS[category] ?? TRIBE_COLORS.FINTOK;
  const accentColor = TRIBE_ACCENT[category] ?? t.colors.accent;

  const scale = useSharedValue(0.97);
  useEffect(() => {
    scale.value = withSpring(active ? 1 : 0.97, { damping: 18 });
  }, [active]);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const [bookmarked, setBookmarked] = useState(false);

  return (
    <Animated.View style={[animStyle, { height: REEL_H, width: SCREEN_W, overflow: 'hidden', backgroundColor: '#000' }]}>
      {/* Background gradient (fallback) */}
      <LinearGradient
        colors={gradColors as [string, string, string]}
        start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        style={{ position: 'absolute', inset: 0 }}
      />

      {/* YouTube Short background */}
      {short && (
        active ? (
          <View style={{ position: 'absolute', inset: 0 }} pointerEvents="none">
            <ShortsPlayer videoId={short.id} active width={SCREEN_W} height={REEL_H} />
          </View>
        ) : (
          <Image
            source={{ uri: short.thumbnail }}
            style={{ position: 'absolute', inset: 0, width: SCREEN_W, height: REEL_H }}
            resizeMode="cover"
          />
        )
      )}

      {/* Dim overlay for legibility */}
      {short && (
        <View style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.25)' }} pointerEvents="none" />
      )}

      {/* Glow blob */}
      <View style={{
        position: 'absolute', top: REEL_H * 0.15, right: -60,
        width: 280, height: 280, borderRadius: 140,
        backgroundColor: accentColor, opacity: short ? 0 : 0.07,
      }} />

      {/* Top badge row */}
      <View style={{ position: 'absolute', top: 56, left: 16, right: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View style={{ borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, backgroundColor: `${accentColor}30`, borderWidth: 1, borderColor: `${accentColor}50` }}>
          <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 10, letterSpacing: 1.5, color: accentColor }}>{category}</Text>
        </View>
        <LivePulse />
      </View>

      {/* Right side actions */}
      <View style={{ position: 'absolute', right: 16, bottom: 200, alignItems: 'center' }}>
        <ReelActionButton icon="flame-outline" label={String(market.traders)} color="rgba(255,255,255,0.8)" />
        <Pressable onPress={() => { setBookmarked((b) => !b); Haptics.selectionAsync(); }}>
          <ReelActionButton
            icon={bookmarked ? 'bookmark' : 'bookmark-outline'}
            label="save"
            color={bookmarked ? t.colors.accent2 : 'rgba(255,255,255,0.8)'}
          />
        </Pressable>
        <Pressable onPress={() => {}}>
          <ReelActionButton icon="share-outline" label="share" color="rgba(255,255,255,0.8)" />
        </Pressable>
      </View>

      {/* Bottom content overlay */}
      <LinearGradient
        colors={['transparent', 'rgba(10,11,22,0.85)', 'rgba(10,11,22,0.98)']}
        style={{ position: 'absolute', bottom: 0, left: 0, right: 0, paddingHorizontal: 16, paddingTop: 60, paddingBottom: 16 }}
      >
        {/* Odds display */}
        <Pressable onPress={onPress} activeOpacity={0.9}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 10, marginBottom: 8 }}>
            <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 52, color: accentColor, lineHeight: 54, letterSpacing: -2 }}>
              {market.yes}%
            </Text>
            <View style={{ paddingBottom: 6 }}>
              <Text style={{ fontFamily: 'DMSans_500Medium', fontSize: 13, color: 'rgba(255,255,255,0.5)', letterSpacing: 0.5 }}>YES</Text>
              <Text style={{ fontFamily: 'DMSans_500Medium', fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>{market.no}% NO</Text>
            </View>
          </View>

          <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 20, color: '#F0F2FF', fontStyle: 'italic', lineHeight: 26, marginBottom: 10 }} numberOfLines={3}>
            {displayTitle}
          </Text>

          <TribeScores att={0.82} aro={0.64} ret={0.43} />

          <TribeSplitBar finPct={market.yes + 13} beautyPct={market.no - 5} />
        </Pressable>

        {/* Bet buttons */}
        <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
          <Pressable
            onPress={() => { Haptics.selectionAsync(); onBet('YES'); }}
            style={{
              flex: 1, paddingVertical: 16, borderRadius: 14, alignItems: 'center',
              backgroundColor: '#2C5FE4', borderWidth: 0,
            }}
          >
            <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 15, color: '#fff' }}>YES · {market.yes}%</Text>
          </Pressable>
          <Pressable
            onPress={() => { Haptics.selectionAsync(); onBet('NO'); }}
            style={{
              flex: 1, paddingVertical: 16, borderRadius: 14, alignItems: 'center',
              backgroundColor: '#E84040', borderWidth: 0,
            }}
          >
            <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 15, color: '#fff' }}>NO · {market.no}%</Text>
          </Pressable>
        </View>
      </LinearGradient>
    </Animated.View>
  );
};

export const HomeFeedScreen = ({ navigation }: any) => {
  const { data = [], isLoading, refetch, isRefetching } = useQuery({ queryKey: ['home'], queryFn: api.getHomeFeed });
  const openQuickBet = useAppStore((s) => s.openQuickBet);
  const [tick, setTick] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [showBanner, setShowBanner] = useState(true);

  const uniqueCats = useMemo(
    () => Array.from(new Set(data.map(ytCategoryFor))),
    [data],
  );

  const { data: shortsPool = {} } = useQuery({
    queryKey: ['shortsPool', uniqueCats.sort().join(',')],
    queryFn: async () => {
      const entries = await Promise.all(
        uniqueCats.map(async (cat) => {
          try {
            const { items } = await fetchShorts(cat, { maxResults: 15 });
            return [cat, items] as const;
          } catch {
            return [cat, [] as YTShort[]] as const;
          }
        }),
      );
      return Object.fromEntries(entries) as Record<string, YTShort[]>;
    },
    enabled: uniqueCats.length > 0,
    staleTime: 5 * 60 * 1000,
  });

  const shortFor = useCallback(
    (m: Market, idx: number): YTShort | undefined => {
      const pool = shortsPool[ytCategoryFor(m)];
      if (!pool?.length) return undefined;
      return pool[idx % pool.length];
    },
    [shortsPool],
  );

  useEffect(() => {
    const id = setInterval(() => setTick((v) => v + 1), 5000);
    return () => clearInterval(id);
  }, []);

  const lively = useMemo(
    () => data.map((m, i) => ({
      ...m,
      yes: Math.max(10, Math.min(90, (m.yes ?? 58) + ((tick + i) % 3 - 1))),
      no: 100 - Math.max(10, Math.min(90, (m.yes ?? 58) + ((tick + i) % 3 - 1))),
      traders: (m.traders ?? 100) + (tick % 2),
    })),
    [data, tick],
  );

  const onViewableItemsChanged = useCallback(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    if (viewableItems[0] != null) setActiveIdx(viewableItems[0].index ?? 0);
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: t.colors.background, paddingHorizontal: 16 }}>
        <View style={{ marginTop: 56, marginBottom: 16 }}>
          <Logo />
        </View>
        {Array.from({ length: 3 }).map((_, i) => <LoadingSkeleton key={i} />)}
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: t.colors.background }}>
      {/* Floating header */}
      <View style={{
        position: 'absolute', top: 0, left: 0, right: 0, zIndex: 50,
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        paddingHorizontal: 16, paddingTop: 52, paddingBottom: 10,
      }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Logo size={26} />
        </View>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Pressable
            onPress={() => navigation.navigate('Shorts')}
            style={{
              width: 38, height: 38, borderRadius: 19,
              backgroundColor: 'rgba(255,255,255,0.08)',
              borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)',
              alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Ionicons name="play" size={16} color={t.colors.accent2} />
          </Pressable>
          <Pressable
            onPress={() => navigation.navigate('NotificationsInbox')}
            style={{
              width: 38, height: 38, borderRadius: 19,
              backgroundColor: 'rgba(255,255,255,0.08)',
              borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)',
              alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Ionicons name="notifications-outline" size={18} color="rgba(255,255,255,0.7)" />
          </Pressable>
        </View>
      </View>

      {/* Resolved banner */}
      {showBanner && (
        <View style={{ position: 'absolute', top: 100, left: 16, right: 16, zIndex: 40 }}>
          <Pressable onPress={() => setShowBanner(false)} style={{ position: 'absolute', top: 10, right: 10, zIndex: 1, padding: 4 }}>
            <Ionicons name="close" size={14} color={t.colors.muted} />
          </Pressable>
          <MarketResolvedBanner
            title="pump-and-dump went viral"
            pnl={101}
            onClaim={() => { setShowBanner(false); navigation.navigate('MarketDetail', { marketId: lively[0]?.id }); }}
          />
        </View>
      )}

      <FlatList
        data={lively}
        keyExtractor={(item) => item.id}
        pagingEnabled
        snapToInterval={REEL_H}
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 60 }}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={async () => { await refetch(); Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); }}
            tintColor={t.colors.accent2}
          />
        }
        renderItem={({ item, index }) => (
          <ReelCard
            market={item}
            short={shortFor(item, index)}
            seed={index}
            active={activeIdx === index}
            onPress={() => navigation.navigate('MarketDetail', { marketId: item.id })}
            onBet={() => { Haptics.selectionAsync(); openQuickBet(item.id); }}
          />
        )}
        getItemLayout={(_, index) => ({ length: REEL_H, offset: REEL_H * index, index })}
      />
    </View>
  );
};

export const MarketDetailScreen = ({ route, navigation }: any) => {
  const { data: market } = useQuery({
    queryKey: ['market', route.params.marketId],
    queryFn: () => api.getMarket(route.params.marketId),
  });
  const [signing, setSigning] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  if (!market) return (
    <View style={{ flex: 1, backgroundColor: t.colors.background, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontFamily: 'DMSans_400Regular', color: t.colors.muted }}>Market not found</Text>
    </View>
  );

  const category = (market.category ?? 'FINTOK').toUpperCase().replace(/\s/g, '');
  const accentColor = TRIBE_ACCENT[category] ?? t.colors.accent;

  const handleBet = async (side: 'YES' | 'NO') => {
    Haptics.selectionAsync();
    setSigning(true);
    await new Promise((r) => setTimeout(r, 2000));
    setSigning(false);
    setConfirmed(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  return (
    <View style={{ flex: 1, backgroundColor: t.colors.background }}>
      {signing && <SigningOverlay amount={50} direction="YES" />}

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 120 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 52, marginBottom: 20 }}>
          <Pressable
            onPress={() => navigation.goBack()}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 6, padding: 8, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.06)', borderWidth: 1, borderColor: t.colors.borderLight }}
          >
            <Ionicons name="chevron-back" size={16} color={t.colors.mutedLight} />
            <Text style={{ fontFamily: 'DMSans_600SemiBold', fontSize: 12, color: t.colors.mutedLight }}>Back</Text>
          </Pressable>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <LivePulse />
            <Pressable
              onPress={() => navigation.navigate('ShareReceipt')}
              style={{ paddingHorizontal: 12, paddingVertical: 7, borderRadius: 10, borderWidth: 1, borderColor: t.colors.border, backgroundColor: t.colors.card }}
            >
              <Text style={{ fontFamily: 'DMSans_600SemiBold', fontSize: 12, color: t.colors.mutedLight }}>Share</Text>
            </Pressable>
          </View>
        </View>

        {/* Hero odds card */}
        <View style={{
          borderRadius: 24, padding: 24, marginBottom: 16,
          backgroundColor: `${accentColor}14`,
          borderWidth: 1.5, borderColor: `${accentColor}30`,
        }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <View style={{ borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, backgroundColor: `${accentColor}25`, borderWidth: 1, borderColor: `${accentColor}45` }}>
              <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 10, letterSpacing: 1.5, color: accentColor }}>{category}</Text>
            </View>
          </View>
          <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 22, color: t.colors.text, fontStyle: 'italic', lineHeight: 28, marginBottom: 16 }}>
            {market.title}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <View>
              <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 64, color: accentColor, letterSpacing: -3, lineHeight: 66 }}>{market.yes}%</Text>
              <Text style={{ fontFamily: 'DMSans_600SemiBold', fontSize: 13, color: `${accentColor}80`, letterSpacing: 1, marginTop: 2 }}>YES CHANCE</Text>
            </View>
            <View style={{ flex: 1 }}>
              <View style={{ height: 6, borderRadius: 4, backgroundColor: t.colors.border, overflow: 'hidden', marginBottom: 8 }}>
                <View style={{ height: 6, width: `${market.yes}%` as any, borderRadius: 4, backgroundColor: accentColor }} />
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ fontFamily: 'DMSans_600SemiBold', fontSize: 11, color: accentColor }}>{market.yes}% YES</Text>
                <Text style={{ fontFamily: 'DMSans_600SemiBold', fontSize: 11, color: t.colors.danger }}>{100 - market.yes}% NO</Text>
              </View>
            </View>
          </View>
        </View>

        {/* TRIBE v2 Brain Scores */}
        <View style={{ borderRadius: 16, borderWidth: 1, borderColor: t.colors.border, backgroundColor: t.colors.card, padding: 16, marginBottom: 12 }}>
          <MonoLabel color={t.colors.muted}>TRIBE v2 · Brain Scores</MonoLabel>
          <View style={{ gap: 10, marginTop: 12 }}>
            {([['ATTENTION', 0.82], ['AROUSAL', 0.64], ['NOVELTY', 0.71], ['RETENTION', 0.43]] as [string, number][]).map(([k, v]) => {
              const c = v >= 0.6 ? accentColor : t.colors.danger;
              return (
                <View key={k}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                    <MonoLabel>{k}</MonoLabel>
                    <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 11, color: c }}>{v.toFixed(2)}</Text>
                  </View>
                  <View style={{ height: 4, borderRadius: 2, backgroundColor: t.colors.border }}>
                    <View style={{ height: 4, width: `${v * 100}%` as any, borderRadius: 2, backgroundColor: c }} />
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {/* Tribe split */}
        <View style={{ borderRadius: 16, borderWidth: 1, borderColor: t.colors.border, backgroundColor: t.colors.card, padding: 16, marginBottom: 12 }}>
          <MonoLabel color={t.colors.muted}>Tribe Positions</MonoLabel>
          <TribeSplitBar finPct={market.yes + 13} beautyPct={Math.max(0, market.no - 5)} />
        </View>

        {/* Confirmed bet */}
        {confirmed && (
          <Animated.View entering={FadeInDown.duration(300)} style={{ borderRadius: 16, borderWidth: 1, borderColor: accentColor, backgroundColor: `${accentColor}15`, padding: 16, marginBottom: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 }}>
              <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: accentColor }} />
              <MonoLabel color={accentColor}>Confirmed · 2.1s</MonoLabel>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
              <Text style={{ fontFamily: 'DMSans_500Medium', fontSize: 13, color: t.colors.muted }}>Position</Text>
              <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 13, color: accentColor }}>YES @ {market.yes}%</Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ fontFamily: 'DMSans_500Medium', fontSize: 13, color: t.colors.muted }}>To win</Text>
              <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 13, color: t.colors.accent2 }}>86 $STAKE</Text>
            </View>
            <Pressable style={{ marginTop: 10 }}>
              <Text style={{ fontFamily: 'DMSans_500Medium', fontSize: 12, color: accentColor }}>↗ View on Solscan</Text>
            </Pressable>
          </Animated.View>
        )}

        {/* Chart */}
        <View style={{ marginBottom: 12 }}>
          <ChartCard values={market.history.map((h) => h.yes)} />
        </View>

        <Text style={{ fontFamily: 'DMSans_400Regular', fontSize: 13, color: t.colors.muted, lineHeight: 20 }}>{market.criteria}</Text>
      </ScrollView>

      {/* Sticky bottom bet bar */}
      <View style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        backgroundColor: 'rgba(13,14,26,0.95)',
        borderTopWidth: 1, borderTopColor: t.colors.border,
        paddingHorizontal: 16, paddingTop: 14, paddingBottom: 32,
        flexDirection: 'row', gap: 10,
      }}>
        <Pressable
          onPress={() => handleBet('YES')}
          disabled={confirmed}
          style={{ flex: 1, paddingVertical: 16, borderRadius: 14, alignItems: 'center', backgroundColor: confirmed ? t.colors.card : '#2C5FE4', opacity: confirmed ? 0.5 : 1 }}
        >
          <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 15, color: '#fff' }}>YES · {market.yes}%</Text>
        </Pressable>
        <Pressable
          onPress={() => handleBet('NO')}
          disabled={confirmed}
          style={{ flex: 1, paddingVertical: 16, borderRadius: 14, alignItems: 'center', backgroundColor: confirmed ? t.colors.card : '#E84040', opacity: confirmed ? 0.5 : 1 }}
        >
          <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 15, color: '#fff' }}>NO · {100 - market.yes}%</Text>
        </Pressable>
      </View>
    </View>
  );
};

export const QuickBetBottomSheet = ({ navigation }: any) => {
  const { quickBetMarketId, closeQuickBet } = useAppStore();
  const { data: market } = useQuery({
    queryKey: ['market', quickBetMarketId],
    queryFn: () => api.getMarket(quickBetMarketId || ''),
    enabled: !!quickBetMarketId,
  });
  const [amount, setAmount] = useState('50');
  const [side, setSide] = useState<'YES' | 'NO'>('YES');
  const [signing, setSigning] = useState(false);

  if (!quickBetMarketId || !market) return null;

  const payout = Math.round(Number(amount || 0) * (100 / (side === 'YES' ? (market.yes ?? 58) : (market.no ?? 42))));

  const handleConfirm = async () => {
    setSigning(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    await new Promise((r) => setTimeout(r, 2000));
    setSigning(false);
    closeQuickBet();
    navigation.navigate('PortfolioMain');
  };

  return (
    <View style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      borderTopLeftRadius: 28, borderTopRightRadius: 28,
      borderTopWidth: 1, borderLeftWidth: 1, borderRightWidth: 1,
      borderColor: t.colors.borderLight,
      backgroundColor: t.colors.background,
      padding: 20, paddingBottom: 40,
    }}>
      {signing && <SigningOverlay amount={Number(amount)} direction={side} />}

      <View style={{ alignItems: 'center', marginBottom: 20 }}>
        <View style={{ width: 40, height: 4, borderRadius: 2, backgroundColor: t.colors.border }} />
      </View>

      {/* Market title */}
      <View style={{ marginBottom: 18 }}>
        <MonoLabel color={t.colors.muted}>Placing bet on</MonoLabel>
        <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 17, color: t.colors.text, fontStyle: 'italic', marginTop: 4, lineHeight: 22 }} numberOfLines={2}>
          {market.title}
        </Text>
      </View>

      {/* YES / NO toggle */}
      <View style={{ flexDirection: 'row', gap: 10, marginBottom: 16 }}>
        <Pressable
          onPress={() => { setSide('YES'); Haptics.selectionAsync(); }}
          style={{
            flex: 1, paddingVertical: 14, borderRadius: 14, borderWidth: 1.5, alignItems: 'center',
            borderColor: side === 'YES' ? '#2C5FE4' : t.colors.border,
            backgroundColor: side === 'YES' ? '#2C5FE4' : t.colors.card,
          }}
        >
          <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 16, color: side === 'YES' ? '#fff' : t.colors.muted }}>YES</Text>
          <Text style={{ fontFamily: 'DMSans_400Regular', fontSize: 11, color: side === 'YES' ? 'rgba(255,255,255,0.7)' : t.colors.muted, marginTop: 2 }}>{market.yes}%</Text>
        </Pressable>
        <Pressable
          onPress={() => { setSide('NO'); Haptics.selectionAsync(); }}
          style={{
            flex: 1, paddingVertical: 14, borderRadius: 14, borderWidth: 1.5, alignItems: 'center',
            borderColor: side === 'NO' ? '#E84040' : t.colors.border,
            backgroundColor: side === 'NO' ? '#E84040' : t.colors.card,
          }}
        >
          <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 16, color: side === 'NO' ? '#fff' : t.colors.muted }}>NO</Text>
          <Text style={{ fontFamily: 'DMSans_400Regular', fontSize: 11, color: side === 'NO' ? 'rgba(255,255,255,0.7)' : t.colors.muted, marginTop: 2 }}>{market.no}%</Text>
        </Pressable>
      </View>

      {/* Quick amounts */}
      <View style={{ flexDirection: 'row', gap: 8, marginBottom: 16 }}>
        {[10, 25, 50, 100].map((a) => (
          <Pressable
            key={a}
            onPress={() => { setAmount(String(a)); Haptics.selectionAsync(); }}
            style={{
              flex: 1, paddingVertical: 10, borderRadius: 12, borderWidth: 1, alignItems: 'center',
              borderColor: amount === String(a) ? t.colors.accent2 : t.colors.border,
              backgroundColor: amount === String(a) ? `${t.colors.accent2}18` : t.colors.card,
            }}
          >
            <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 14, color: amount === String(a) ? t.colors.accent2 : t.colors.mutedLight }}>{a}</Text>
          </Pressable>
        ))}
      </View>

      {/* Payout summary */}
      <View style={{
        flexDirection: 'row', justifyContent: 'space-between',
        borderRadius: 16, borderWidth: 1, borderColor: t.colors.border,
        backgroundColor: t.colors.card, paddingHorizontal: 18, paddingVertical: 14, marginBottom: 16,
      }}>
        <View>
          <MonoLabel color={t.colors.muted}>Staked</MonoLabel>
          <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 28, color: t.colors.text, marginTop: 2 }}>{amount}</Text>
          <Text style={{ fontFamily: 'DMSans_500Medium', fontSize: 11, color: t.colors.muted }}>$STAKE</Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <MonoLabel color={t.colors.accent2}>To Win</MonoLabel>
          <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 28, color: t.colors.accent2, marginTop: 2 }}>{payout}</Text>
          <Text style={{ fontFamily: 'DMSans_500Medium', fontSize: 11, color: t.colors.accent2 }}>$STAKE</Text>
        </View>
      </View>

      <View style={{ gap: 8 }}>
        <Pressable
          onPress={handleConfirm}
          style={{ borderRadius: 14, paddingVertical: 17, alignItems: 'center', backgroundColor: side === 'YES' ? '#2C5FE4' : '#E84040' }}
        >
          <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 15, color: '#fff' }}>
            placing {amount} on {side} →
          </Text>
        </Pressable>
        <Pressable
          onPress={closeQuickBet}
          style={{ borderRadius: 14, paddingVertical: 14, alignItems: 'center', borderWidth: 1, borderColor: t.colors.border }}
        >
          <Text style={{ fontFamily: 'DMSans_600SemiBold', fontSize: 13, color: t.colors.muted }}>Keep scrolling</Text>
        </Pressable>
      </View>
    </View>
  );
};
