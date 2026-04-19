import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { ReactNode } from 'react';
import { Pressable, PressableProps, Text, TextInput, View } from 'react-native';
import Animated, { FadeInDown, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { t } from '@/theme/tokens';

export const AppContainer = ({ children }: { children: ReactNode }) => <View className="flex-1 bg-bg px-4">{children}</View>;
export const ScreenHeader = ({ title, right }: { title: string; right?: ReactNode }) => (
  <View className="mb-4 mt-2 flex-row items-center justify-between"><Text className="text-2xl font-bold text-white">{title}</Text>{right}</View>
);
export const GradientButton = ({ label, onPress, tone = 'accent' }: { label: string; onPress: PressableProps['onPress']; tone?: 'accent' | 'muted' }) => (
  <Pressable onPress={onPress} className="overflow-hidden rounded-2xl">
    <LinearGradient colors={tone === 'accent' ? [t.colors.accent, '#5B21B6'] : ['#27272A', '#3F3F46']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} className="px-4 py-3">
      <Text className="text-center font-semibold text-white">{label}</Text>
    </LinearGradient>
  </Pressable>
);
export const SectionHeader = ({ title, cta }: { title: string; cta?: string }) => (
  <View className="mb-2 mt-4 flex-row items-center justify-between"><Text className="text-lg font-semibold text-white">{title}</Text>{cta && <Text className="text-sm text-accent2">{cta}</Text>}</View>
);
export const CategoryChip = ({ label, selected, onPress }: { label: string; selected?: boolean; onPress?: PressableProps['onPress'] }) => (
  <Pressable onPress={onPress} className={`mr-2 rounded-full px-3 py-2 ${selected ? 'bg-accent' : 'bg-card'}`}><Text className="text-xs font-semibold text-white">{label}</Text></Pressable>
);
export const OddsPill = ({ side, value }: { side: 'YES' | 'NO'; value: number }) => <View className={`rounded-full px-3 py-1 ${side === 'YES' ? 'bg-emerald-500/20' : 'bg-rose-500/20'}`}><Text className={`text-xs font-bold ${side === 'YES' ? 'text-emerald-400' : 'text-rose-400'}`}>{side} {value}¢</Text></View>;
export const StatCard = ({ label, value }: { label: string; value: string }) => <View className="mr-2 min-w-28 rounded-2xl bg-card p-3"><Text className="text-xs text-muted">{label}</Text><Text className="mt-1 text-lg font-semibold text-white">{value}</Text></View>;
export const SearchBar = ({ value, onChangeText, placeholder = 'Search markets' }: { value: string; onChangeText: (v: string) => void; placeholder?: string }) => (
  <View className="mb-3 rounded-2xl bg-card px-4 py-3"><TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor="#71717A" className="text-white" /></View>
);
export const LoadingSkeleton = () => {
  const x = useSharedValue(0);
  x.value = withRepeat(withTiming(1, { duration: 1000 }), -1, true);
  const style = useAnimatedStyle(() => ({ opacity: 0.35 + x.value * 0.35 }));
  return <Animated.View style={style} className="mb-3 h-28 rounded-2xl bg-card" />;
};
export const Card = ({ children }: { children: ReactNode }) => <BlurView intensity={20} tint="dark" className="rounded-2xl bg-card/70 p-4">{children}</BlurView>;
export const AnimatedIn = ({ children, i = 0 }: { children: ReactNode; i?: number }) => <Animated.View entering={FadeInDown.delay(i * 40)}>{children}</Animated.View>;
export const EmptyState = ({ title, subtitle }: { title: string; subtitle: string }) => <View className="mt-10 items-center"><Text className="text-lg font-semibold text-white">{title}</Text><Text className="mt-1 text-center text-muted">{subtitle}</Text></View>;
