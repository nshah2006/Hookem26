import { useMemo, useState } from 'react';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import * as Notifications from 'expo-notifications';
import * as SecureStore from 'expo-secure-store';
import { useForm } from 'react-hook-form';
import { Image, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useAppStore } from '@/store/useAppStore';
import { MarketCategory, Side } from '@/types/models';
import { AppContainer, CategoryChip, GradientButton, ScreenHeader, SectionHeader } from '@/components/ui/primitives';

const interests: MarketCategory[] = ['Creators','TikTok / Reels','Music','Meme Coins','Internet Drama','Viral Posts','Streamer / YouTube','Celebrity / Influencer','AI Slop / Tech Hype','Discord / Reddit Lore','Sports Culture','Degenerate Forecasts'];
const onboardingCards: { id: string; category: MarketCategory; title: string; subtitle: string; oddsYes: number; emoji: string }[] = [
  { id: 'ob1', category: 'Meme Coins', title: '$BARKDOG flips top meme coin by Friday?', subtitle: 'Clear FinTok signal.', oddsYes: 67, emoji: '📈' },
  { id: 'ob2', category: 'Celebrity / Influencer', title: 'Skincare creator collab tops 1M saves this weekend?', subtitle: 'Clear BeautyTok signal.', oddsYes: 61, emoji: '💄' },
  { id: 'ob3', category: 'Internet Drama', title: 'Streamer callout thread spills into a live feud tonight?', subtitle: 'Clear ChaosContent signal.', oddsYes: 74, emoji: '🔥' },
  { id: 'ob4', category: 'Sports Culture', title: 'Underdog upset meme dominates sports feeds after game day?', subtitle: 'Clear SportsTok signal.', oddsYes: 58, emoji: '🏈' },
  { id: 'ob5', category: 'TikTok / Reels', title: 'Audio trend crosses 2M uses in 72 hours?', subtitle: 'Tie-breaker for your starting tribe.', oddsYes: 64, emoji: '🎬' },
];

const LogoBadge = ({ compact = false }: { compact?: boolean }) => (
  <View className={`overflow-hidden rounded-2xl border border-[#2A324D] bg-white ${compact ? 'w-44 p-2' : 'w-64 p-3'}`}>
    <Image
      source={require('../../assets/branding/earlybird-logo.png')}
      className={`${compact ? 'h-8' : 'h-12'} w-full`}
      resizeMode="contain"
      accessibilityLabel="Earlybird logo"
    />
  </View>
);

export const SplashScreen = ({ navigation }: any) => (
  <AppContainer>
    <View className="flex-1 items-center justify-center gap-2">
      <Animated.View entering={FadeInDown.delay(0).duration(400)} className="mb-5">
        <LogoBadge />
      </Animated.View>
      <Animated.Text entering={FadeInDown.delay(0).duration(400)} className="font-dm-black text-5xl text-white">
        HypePredict
      </Animated.Text>
      <Animated.Text entering={FadeInDown.delay(80).duration(400)} className="font-dm text-base text-muted">
        Bet on what goes viral
      </Animated.Text>
    </View>
    <Animated.View entering={FadeInDown.delay(160).duration(400)} className="pb-6">
      <GradientButton label="Enter" onPress={() => navigation.replace('Welcome')} />
    </Animated.View>
  </AppContainer>
);

export const WelcomeScreen = ({ navigation }: any) => (
  <AppContainer>
    <View className="flex-1 justify-center gap-4">
      <Animated.View entering={FadeInDown.delay(0).duration(350)} className="mb-2">
        <LogoBadge compact />
      </Animated.View>
      <Animated.Text entering={FadeInDown.delay(0).duration(400)} className="font-dm-black text-5xl leading-tight text-white">
        {'Call the internet\nearly.'}
      </Animated.Text>
      <Animated.Text entering={FadeInDown.delay(70).duration(400)} className="font-dm text-base leading-relaxed text-muted">
        Prediction markets for creators, memes, coins, and chaos.
      </Animated.Text>
    </View>
    <View className="gap-3 pb-6">
      <Animated.View entering={FadeInDown.delay(130).duration(400)}>
        <GradientButton label="Start with 5 quick bets" onPress={() => navigation.navigate('TribeOnboarding')} />
      </Animated.View>
      <Animated.View entering={FadeInDown.delay(170).duration(400)}>
        <GradientButton label="Jump into onboarding reels" tone="muted" onPress={() => navigation.navigate('TribeOnboarding')} />
      </Animated.View>
    </View>
  </AppContainer>
);

export const TribeOnboardingScreen = () => {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<Side | null>(null);
  const [loading, setLoading] = useState(false);
  const recordOnboardingBet = useAppStore((s) => s.recordOnboardingBet);
  const completeTribeOnboarding = useAppStore((s) => s.completeTribeOnboarding);
  const card = onboardingCards[i];
  const progress = useMemo(() => `${i + 1}/${onboardingCards.length}`, [i]);

  const submit = async (side: Side) => {
    if (loading) return;
    setLoading(true);
    setPicked(side);
    await Haptics.selectionAsync();
    recordOnboardingBet({ category: card.category, side });
    const isLast = i === onboardingCards.length - 1;
    if (isLast) {
      completeTribeOnboarding();
      setLoading(false);
      return;
    }
    setTimeout(() => {
      setI((v) => v + 1);
      setPicked(null);
      setLoading(false);
    }, 240);
  };

  return (
    <AppContainer>
      <View className="mb-4 mt-2 flex-row items-center justify-between">
        <Text className="font-dm-bold text-2xl text-white">Cold start onboarding</Text>
        <Text className="font-dm-medium text-sm text-accent2">{progress}</Text>
      </View>
      <View className="mb-4 h-1.5 overflow-hidden rounded-full bg-card">
        <View className="h-full rounded-full bg-accent" style={{ width: `${((i + 1) / onboardingCards.length) * 100}%` }} />
      </View>

      <View className="flex-1 justify-center">
        <View className="rounded-3xl border border-[#2A324D] bg-card p-6">
          <View className="mb-3 flex-row items-center justify-between">
            <CategoryChip label={card.category} selected />
            <Text className="font-dm text-sm text-muted">{card.subtitle}</Text>
          </View>
          <Text className="text-5xl">{card.emoji}</Text>
          <Text className="mt-4 font-dm-bold text-2xl leading-8 text-white">{card.title}</Text>
          <Text className="mt-3 font-dm text-base text-muted">Current crowd odds: YES {card.oddsYes}¢ · NO {100 - card.oddsYes}¢</Text>
        </View>
      </View>

      <View className="gap-3 pb-6">
        <Pressable
          disabled={loading}
          onPress={() => submit('YES')}
          className={`rounded-2xl border px-4 py-4 ${picked === 'YES' ? 'border-emerald-400 bg-emerald-600/25' : 'border-[#2A324D] bg-card'}`}
        >
          <Text className="text-center font-dm-semibold text-base text-emerald-300">Bet YES</Text>
        </Pressable>
        <Pressable
          disabled={loading}
          onPress={() => submit('NO')}
          className={`rounded-2xl border px-4 py-4 ${picked === 'NO' ? 'border-rose-400 bg-rose-600/25' : 'border-[#2A324D] bg-card'}`}
        >
          <Text className="text-center font-dm-semibold text-base text-rose-300">Bet NO</Text>
        </Pressable>
      </View>
    </AppContainer>
  );
};

export const AuthScreen = ({ navigation }: any) => {
  const { register, setValue, handleSubmit, formState: { errors } } = useForm<{ email: string; password: string }>();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  register('email', { required: true, pattern: /.+@.+\..+/ });
  register('password', { required: true, minLength: 6 });

  const onSubmit = handleSubmit(async () => {
    setIsLoading(true);
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    await SecureStore.setItemAsync('hp_token', 'mock-token');
    navigation.navigate('OnboardingCarousel');
    setIsLoading(false);
  });

  return (
    <AppContainer>
      <View className="mb-3 items-start">
        <LogoBadge compact />
      </View>
      <ScreenHeader title="Sign in" />
      <View className="gap-4">

        {/* Email field */}
        <View className="gap-1.5">
          <Text className="font-dm-medium text-sm text-muted">Email</Text>
          <TextInput
            onChangeText={(v) => setValue('email', v)}
            onFocus={() => setEmailFocused(true)}
            onBlur={() => setEmailFocused(false)}
            placeholder="you@example.com"
            placeholderTextColor="#8892B0"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            textContentType="emailAddress"
            accessibilityLabel="Email address"
            className={`rounded-2xl border bg-card px-4 py-4 font-dm text-base text-white ${emailFocused ? 'border-accent' : 'border-[#2A324D]'}`}
          />
          {errors.email && (
            <Text className="text-xs text-rose-400">Enter a valid email address.</Text>
          )}
        </View>

        {/* Password field */}
        <View className="gap-1.5">
          <Text className="font-dm-medium text-sm text-muted">Password</Text>
          <View className={`flex-row items-center rounded-2xl border bg-card px-4 ${passwordFocused ? 'border-accent' : 'border-[#2A324D]'}`}>
            <TextInput
              onChangeText={(v) => setValue('password', v)}
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setPasswordFocused(false)}
              secureTextEntry={!showPassword}
              placeholder="Min. 6 characters"
              placeholderTextColor="#8892B0"
              textContentType="password"
              accessibilityLabel="Password"
              className="flex-1 py-4 font-dm text-base text-white"
            />
            <Pressable
              onPress={() => setShowPassword((v) => !v)}
              hitSlop={8}
              accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
            >
              <Ionicons
                name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                size={20}
                color="#8892B0"
              />
            </Pressable>
          </View>
          {errors.password && (
            <Text className="text-xs text-rose-400">
              {errors.password.type === 'minLength'
                ? 'Password must be at least 6 characters.'
                : 'Password is required.'}
            </Text>
          )}
        </View>

        <GradientButton
          label={isLoading ? 'Signing in…' : 'Continue'}
          onPress={isLoading ? undefined : onSubmit}
        />

        {/* Divider */}
        <View className="flex-row items-center gap-3">
          <View className="h-px flex-1 bg-[#2A324D]" />
          <Text className="font-dm text-xs text-muted">or</Text>
          <View className="h-px flex-1 bg-[#2A324D]" />
        </View>

        {/* Social auth */}
        <View className="gap-2">
          <GradientButton tone="muted" label="Continue with Google" onPress={() => navigation.navigate('OnboardingCarousel')} />
          <GradientButton tone="muted" label="Continue with Apple" onPress={() => navigation.navigate('OnboardingCarousel')} />
          <GradientButton tone="muted" label="Continue with X" onPress={() => navigation.navigate('OnboardingCarousel')} />
        </View>

      </View>
    </AppContainer>
  );
};

export const OnboardingCarouselScreen = ({ navigation }: any) => (
  <AppContainer>
    <ScreenHeader title="Why you'll stay" />
    <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
      {([
        { title: 'Monetize your taste',          icon: 'cash-outline'      },
        { title: 'Call trends early',             icon: 'trending-up-outline'},
        { title: 'Build a public track record',   icon: 'ribbon-outline'    },
        { title: 'Win social proof and money',    icon: 'trophy-outline'    },
      ] as const).map((item, idx) => (
        <Animated.View
          key={item.title}
          entering={FadeInDown.delay(idx * 60).duration(350)}
          className="mb-3 flex-row items-center gap-4 rounded-3xl border border-[#4968F0] bg-accent/20 p-5"
        >
          <View className="rounded-2xl bg-accent/30 p-3">
            <Ionicons name={item.icon} size={24} color="#F4CF59" />
          </View>
          <View className="flex-1">
            <Text className="font-dm-bold text-lg text-white">{item.title}</Text>
            <Text className="mt-1 font-dm text-sm text-muted">Built for doomscrollers with a thesis.</Text>
          </View>
        </Animated.View>
      ))}
    </ScrollView>
    <View className="pb-6 pt-3">
      <GradientButton label="Next" onPress={() => navigation.navigate('InterestSelection')} />
    </View>
  </AppContainer>
);

export const InterestSelectionScreen = ({ navigation }: any) => {
  const { interests: chosen, toggleInterest } = useAppStore();
  return (
    <AppContainer>
      <ScreenHeader title="Pick your lanes" />
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        <View className="flex-row flex-wrap">
          {interests.map((i) => (
            <CategoryChip
              key={i}
              label={i}
              selected={chosen.includes(i)}
              onPress={() => { Haptics.selectionAsync(); toggleInterest(i); }}
            />
          ))}
        </View>
      </ScrollView>
      <View className="pb-6 pt-3">
        <GradientButton label="Continue" onPress={() => navigation.navigate('NotificationsOptIn')} />
      </View>
    </AppContainer>
  );
};

export const NotificationsOptInScreen = ({ navigation }: any) => {
  const setNotificationsEnabled = useAppStore((s) => s.setNotificationsEnabled);
  return (
    <AppContainer>
      <View className="flex-1 justify-center items-center gap-6">
        <View className="rounded-full border border-[#4968F0] bg-accent/20 p-6">
          <Ionicons name="notifications-outline" size={48} color="#F4CF59" />
        </View>
        <View className="gap-2 items-center">
          <Text className="text-center font-dm-bold text-3xl text-white">Never miss a swing.</Text>
          <Text className="text-center font-dm text-base leading-relaxed text-muted">
            Get alerts for moving odds, expiring markets, and streak danger.
          </Text>
        </View>
      </View>
      <View className="gap-3 pb-6">
        <GradientButton
          label="Enable now"
          onPress={async () => {
            await Notifications.requestPermissionsAsync();
            setNotificationsEnabled(true);
            navigation.navigate('WalletSetupSuccess');
          }}
        />
        <GradientButton tone="muted" label="Maybe later" onPress={() => navigation.navigate('WalletSetupSuccess')} />
      </View>
    </AppContainer>
  );
};

export const WalletSetupSuccessScreen = () => {
  const { setAuthed, finishOnboarding } = useAppStore();
  return (
    <AppContainer>
      <View className="flex-1 items-center justify-center gap-4">
        <View className="rounded-full bg-emerald-500/20 p-6">
          <Ionicons name="checkmark-circle-outline" size={56} color="#10B981" />
        </View>
        <View className="items-center gap-1">
          <Text className="font-dm-bold text-2xl text-white">Wallet ready</Text>
          <Text className="font-dm text-base text-muted">Mock balance: $420.69</Text>
        </View>
        <SectionHeader title="You're in." />
      </View>
      <View className="pb-6">
        <GradientButton label="Enter HypePredict" onPress={() => { finishOnboarding(); setAuthed(true); }} />
      </View>
    </AppContainer>
  );
};
