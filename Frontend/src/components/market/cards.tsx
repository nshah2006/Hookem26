import * as Haptics from 'expo-haptics';
import { Pressable, PressableProps, Text, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { Market, Position, ReceiptCardData } from '@/types/models';
import { AnimatedIn, Card, CategoryChip, OddsPill } from '@/components/ui/primitives';

export const CountdownBadge = ({ deadline }: { deadline: string }) => {
  const h = Math.max(1, Math.floor((new Date(deadline).getTime() - Date.now()) / 3.6e6));
  return <Text className="rounded-full border border-[#F4CF5988] bg-[#F4CF5926] px-2.5 py-1 font-dm-medium text-xs text-accent2">{h}h left</Text>;
};

export const MarketCard = ({ market, onPress, onQuickBet, index = 0 }: { market: Market; onPress: PressableProps['onPress']; onQuickBet: () => void; index?: number }) => (
  <AnimatedIn i={index}>
    <Pressable onPress={onPress} className="mb-3 rounded-2xl border border-[#2A324D] bg-card p-4">
      <View className="mb-2 flex-row items-center justify-between">
        <CategoryChip label={market.category} />
        <Text className="font-dm-semibold text-xs text-accent2">{market.status.toUpperCase()}</Text>
      </View>
      <Text className="font-dm-semibold text-base leading-6 text-white">{market.thumbnail} {market.title}</Text>
      <View className="mt-3 flex-row items-center justify-between"><View className="flex-row gap-2"><OddsPill side="YES" value={market.yes} /><OddsPill side="NO" value={market.no} /></View><CountdownBadge deadline={market.deadline} /></View>
      <View className="mt-2 flex-row justify-between">
        <Text className="font-dm text-xs text-muted">Vol ${market.volume.toLocaleString()}</Text>
        <Text className="font-dm text-xs text-muted">{market.traders} traders · {market.sentiment}</Text>
      </View>
      <View className="mt-3 flex-row gap-2">
        <Pressable onPress={() => { Haptics.selectionAsync(); onQuickBet(); }} className="flex-1 rounded-xl border border-emerald-500/50 bg-emerald-600/20 py-2">
          <Text className="text-center font-dm-semibold text-emerald-400">Quick YES</Text>
        </Pressable>
        <Pressable onPress={() => { Haptics.selectionAsync(); onQuickBet(); }} className="flex-1 rounded-xl border border-rose-500/50 bg-rose-600/20 py-2">
          <Text className="text-center font-dm-semibold text-rose-400">Quick NO</Text>
        </Pressable>
      </View>
    </Pressable>
  </AnimatedIn>
);

export const HeroMarketCard = ({ market, onPress }: { market: Market; onPress: PressableProps['onPress'] }) => (
  <Pressable onPress={onPress} className="mb-3 rounded-3xl border border-[#4968F0] bg-accent/25 p-5">
    <Text className="font-dm-semibold text-xs text-accent2">Biggest Chaos Right Now</Text>
    <Text className="mt-1 font-dm-bold text-xl text-white">{market.title}</Text>
    <View className="mt-3 flex-row gap-2"><OddsPill side="YES" value={market.yes} /><OddsPill side="NO" value={market.no} /></View>
  </Pressable>
);

export const PositionCard = ({ p, onPress }: { p: Position; onPress?: PressableProps['onPress'] }) => (
  <Pressable onPress={onPress} className="mb-3 rounded-2xl border border-[#2A324D] bg-card p-4">
    <Text className="font-dm-semibold text-white">{p.marketTitle}</Text>
    <Text className="mt-1 font-dm text-xs text-muted">{p.side} · Stake ${p.amount}</Text>
    <Text className={`mt-1 font-dm-semibold ${p.currentValue >= p.amount ? 'text-emerald-400' : 'text-rose-400'}`}>Now ${p.currentValue}</Text>
  </Pressable>
);

export const ChartCard = ({ values }: { values: number[] }) => (
  <Card>
    <Text className="mb-2 font-dm-semibold text-white">Odds History</Text>
    <LineChart data={{ labels: values.map(() => ''), datasets: [{ data: values }] }} width={320} height={160} withDots={false} withInnerLines={false} withOuterLines={false} chartConfig={{ backgroundGradientFrom: '#1C2235', backgroundGradientTo: '#1C2235', color: (o = 1) => `rgba(48,86,232,${o})`, labelColor: () => '#8892B0' }} bezier style={{ borderRadius: 12 }} />
  </Card>
);

export const ShareReceiptCard = ({ data }: { data: ReceiptCardData }) => (
  <View className="rounded-3xl border border-[#2A324D] bg-card p-6">
    <Text className="font-dm-semibold text-xs text-accent2">I CALLED IT</Text>
    <Text className="mt-2 font-dm-bold text-xl text-white">{data.marketTitle}</Text>
    <Text className="mt-3 font-dm text-[#D6DCF6]">{data.username} · {data.side} · ${data.amount}</Text>
    <Text className="mt-1 font-dm-semibold text-emerald-400">Potential payout ${data.payout}</Text>
  </View>
);
