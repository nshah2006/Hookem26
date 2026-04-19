import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { ReactNode } from 'react';
import { Image, ImageBackground, Pressable, PressableProps, Text, TextInput, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { t } from '@/theme/tokens';

const BG_SHAPE = require('@/assets/branding/bgshape.png');
const LOGO = require('@/assets/branding/earlybird_logo1.png');

export const AppContainer = ({ children, noPad }: { children: ReactNode; noPad?: boolean }) => (
  <View style={{ flex: 1, backgroundColor: t.colors.background, paddingHorizontal: noPad ? 0 : 16 }}>{children}</View>
);

export const Logo = ({ size = 28 }: { size?: number }) => (
  <Image source={LOGO} style={{ height: size, width: size * 3.5, resizeMode: 'contain' }} />
);

export const BgScreen = ({ children, noPad }: { children: ReactNode; noPad?: boolean }) => (
  <View style={{ flex: 1, backgroundColor: t.colors.background }}>
    <Image
      source={BG_SHAPE}
      style={{ position: 'absolute', top: 30, right: 0, width: '100%', height: '125%', opacity: 0.80 }}
      resizeMode="cover"
    />
    <View style={{ flex: 1, paddingHorizontal: noPad ? 0 : 20 }}>{children}</View>
  </View>
);

export const ScreenHeader = ({ title, right, back, onBack }: { title: string; right?: ReactNode; back?: boolean; onBack?: () => void }) => (
  <View className="mb-5 mt-3 flex-row items-center justify-between">
    {back ? (
      <Pressable onPress={onBack} hitSlop={12} className="mr-3">
        <Text className="font-dm-semibold text-sm text-mutedlight">← BACK</Text>
      </Pressable>
    ) : (
      <Text className="font-dm-black text-[28px] leading-[32px] text-white tracking-tight">{title}</Text>
    )}
    {!back && right}
  </View>
);

export const MonoLabel = ({ children, color = '#5B6380' }: { children: ReactNode; color?: string }) => (
  <Text style={{ fontFamily: 'DMSans_500Medium', fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color }}>{children}</Text>
);

export const YellowAccentBar = () => (
  <View style={{ width: 40, height: 2, backgroundColor: t.colors.accent2, borderRadius: 2 }} />
);

export const GradientButton = ({ label, onPress, tone = 'accent', size = 'lg' }: {
  label: string;
  onPress: PressableProps['onPress'];
  tone?: 'accent' | 'muted' | 'yellow';
  size?: 'lg' | 'sm';
}) => {
  const colors: [string, string] =
    tone === 'accent' ? [t.colors.accent, '#1E4BC7'] :
    tone === 'yellow' ? [t.colors.accent2, '#D4A800'] :
    [t.colors.cardAlt, '#0F1020'];
  return (
    <Pressable onPress={onPress} style={{ borderRadius: 14, overflow: 'hidden', borderWidth: 1, borderColor: tone === 'yellow' ? '#D4A80080' : t.colors.borderLight }}>
      <LinearGradient colors={colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        style={{ paddingVertical: size === 'lg' ? 15 : 10, paddingHorizontal: 20 }}>
        <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: size === 'lg' ? 15 : 13, color: tone === 'yellow' ? '#0D0E1A' : '#F0F2FF', textAlign: 'center' }}>{label}</Text>
      </LinearGradient>
    </Pressable>
  );
};

export const BetButton = ({ side, onPress, disabled }: { side: 'YES' | 'NO'; onPress?: () => void; disabled?: boolean }) => {
  const isYes = side === 'YES';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={{
        flex: 1,
        paddingVertical: 13,
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: isYes ? '#2C5FE480' : '#E8404080',
        backgroundColor: isYes ? '#2C5FE415' : '#E8404015',
        alignItems: 'center',
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 14, color: isYes ? '#4D8AFF' : '#F06060' }}>{side}</Text>
    </Pressable>
  );
};

export const SectionHeader = ({ title, cta }: { title: string; cta?: string }) => (
  <View className="mb-2 mt-4 flex-row items-center justify-between">
    <MonoLabel>{title}</MonoLabel>
    {cta && <Text className="font-dm-medium text-xs text-accent2">{cta}</Text>}
  </View>
);

export const CategoryChip = ({ label, selected, onPress, tribe }: { label: string; selected?: boolean; onPress?: PressableProps['onPress']; tribe?: boolean }) => {
  const tribeColor: Record<string, string> = { FINTOK: '#4169FF', BEAUTYTOK: '#FF69B4', SPORTSTOK: '#22C55E', CHAOS: '#FF8C00' };
  const color = tribe ? (tribeColor[label.toUpperCase().replace(' ', '')] ?? t.colors.accent) : undefined;
  return (
    <Pressable
      onPress={onPress}
      style={{
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: selected ? (color ?? t.colors.accent) : t.colors.border,
        backgroundColor: selected ? `${color ?? t.colors.accent}20` : t.colors.card,
        marginRight: 6,
        marginBottom: 6,
      }}
    >
      <Text style={{ fontFamily: 'DMSans_600SemiBold', fontSize: 11, letterSpacing: 0.5, color: selected ? (color ?? t.colors.accent) : t.colors.mutedLight }}>{label}</Text>
    </Pressable>
  );
};

export const OddsPill = ({ side, value }: { side: 'YES' | 'NO'; value: number }) => (
  <View style={{
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderColor: side === 'YES' ? '#2C5FE460' : '#E8404060',
    backgroundColor: side === 'YES' ? '#2C5FE415' : '#E8404015',
  }}>
    <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 12, color: side === 'YES' ? '#4D8AFF' : '#F06060' }}>
      {side} {value}%
    </Text>
  </View>
);

export const TribeSplitBar = ({ finPct, beautyPct, finLabel = 'FINTOK', beautyLabel = 'BEAUTYTOK' }: {
  finPct: number; beautyPct: number; finLabel?: string; beautyLabel?: string
}) => (
  <View style={{ marginTop: 8 }}>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
      <Text style={{ fontFamily: 'DMSans_600SemiBold', fontSize: 10, color: t.colors.tribeFinTok }}>{finLabel} {finPct}% YES</Text>
      <Text style={{ fontFamily: 'DMSans_600SemiBold', fontSize: 10, color: '#FF69B4' }}>{beautyLabel} {beautyPct}% YES</Text>
    </View>
    <View style={{ height: 3, borderRadius: 2, backgroundColor: t.colors.border, flexDirection: 'row', overflow: 'hidden' }}>
      <View style={{ flex: finPct, backgroundColor: t.colors.tribeFinTok }} />
      <View style={{ flex: beautyPct, backgroundColor: '#FF69B4' }} />
    </View>
  </View>
);

export const TribeScores = ({ att, aro, ret }: { att: number; aro: number; ret: number }) => (
  <View style={{ flexDirection: 'row', gap: 8 }}>
    {([['ATT', att, '#4169FF'], ['ARO', aro, '#4169FF'], ['RET', ret, ret < 0.5 ? '#E84040' : '#22C55E']] as [string, number, string][]).map(([k, v, c]) => (
      <Text key={k} style={{ fontFamily: 'DMSans_500Medium', fontSize: 10, color: t.colors.muted }}>
        {k} <Text style={{ color: c }}>{v.toFixed(2)}</Text>
      </Text>
    ))}
  </View>
);

export const StatCard = ({ label, value, accent }: { label: string; value: string; accent?: boolean }) => (
  <View style={{ marginRight: 8, minWidth: 110, borderRadius: 14, borderWidth: 1, borderColor: accent ? `${t.colors.accent2}40` : t.colors.border, backgroundColor: accent ? `${t.colors.accent2}10` : t.colors.card, padding: 14 }}>
    <MonoLabel color={accent ? t.colors.accent2 : t.colors.muted}>{label}</MonoLabel>
    <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 22, color: accent ? t.colors.accent2 : t.colors.text, marginTop: 4 }}>{value}</Text>
  </View>
);

export const SearchBar = ({ value, onChangeText, placeholder = 'Search markets' }: { value: string; onChangeText: (v: string) => void; placeholder?: string }) => (
  <View style={{ marginBottom: 12, borderRadius: 12, borderWidth: 1, borderColor: t.colors.border, backgroundColor: t.colors.card, paddingHorizontal: 16, paddingVertical: 12 }}>
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={t.colors.muted}
      style={{ fontFamily: 'DMSans_400Regular', color: t.colors.text }}
    />
  </View>
);

export const LoadingSkeleton = () => {
  const x = useSharedValue(0);
  x.value = withRepeat(withTiming(1, { duration: 1000 }), -1, true);
  const style = useAnimatedStyle(() => ({ opacity: 0.2 + x.value * 0.2 }));
  return <Animated.View style={[style, { marginBottom: 10, height: 120, borderRadius: 16, borderWidth: 1, borderColor: t.colors.border, backgroundColor: t.colors.card }]} />;
};

export const Card = ({ children }: { children: ReactNode }) => (
  <View style={{ borderRadius: 16, borderWidth: 1, borderColor: t.colors.borderLight, backgroundColor: t.colors.card, padding: 16 }}>
    {children}
  </View>
);

export const AnimatedIn = ({ children, i = 0 }: { children: ReactNode; i?: number }) => (
  <Animated.View entering={FadeInDown.delay(i * 50).duration(300)}>{children}</Animated.View>
);

export const EmptyState = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <View style={{ marginTop: 32, alignItems: 'center', borderRadius: 16, borderWidth: 1, borderColor: t.colors.border, backgroundColor: `${t.colors.card}99`, paddingHorizontal: 20, paddingVertical: 24 }}>
    <YellowAccentBar />
    <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 17, color: t.colors.text, marginTop: 12 }}>{title}</Text>
    <Text style={{ fontFamily: 'DMSans_400Regular', fontSize: 13, color: t.colors.muted, marginTop: 4, textAlign: 'center' }}>{subtitle}</Text>
  </View>
);

export const LivePulse = () => {
  const x = useSharedValue(0.4);
  x.value = withRepeat(withTiming(1, { duration: 800 }), -1, true);
  const style = useAnimatedStyle(() => ({ opacity: x.value }));
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
      <Animated.View style={[style, { width: 6, height: 6, borderRadius: 3, backgroundColor: t.colors.accent2 }]} />
      <Text style={{ fontFamily: 'DMSans_500Medium', fontSize: 10, letterSpacing: 1, color: t.colors.accent2 }}>LIVE</Text>
    </View>
  );
};

export const SigningOverlay = ({ amount, direction }: { amount: number; direction: 'YES' | 'NO' }) => (
  <BlurView intensity={60} tint="dark" style={{
    position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 60, zIndex: 100
  }}>
    <Animated.View entering={FadeInUp.duration(200)} style={{
      backgroundColor: t.colors.card, borderRadius: 20, borderWidth: 1, borderColor: t.colors.borderLight,
      padding: 24, marginHorizontal: 20, width: '90%',
    }}>
      <LivePulse />
      <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 24, color: t.colors.text, marginTop: 8, fontStyle: 'italic' }}>
        placing {amount} on {direction}...
      </Text>
      <View style={{ height: 3, borderRadius: 2, backgroundColor: t.colors.border, marginTop: 12, overflow: 'hidden' }}>
        <Animated.View entering={FadeInDown.duration(2000)} style={{ height: 3, width: '70%', backgroundColor: t.colors.accent }} />
      </View>
      <Text style={{ fontFamily: 'DMSans_400Regular', fontSize: 12, color: t.colors.muted, marginTop: 8 }}>Broadcasting to devnet...</Text>
    </Animated.View>
  </BlurView>
);
