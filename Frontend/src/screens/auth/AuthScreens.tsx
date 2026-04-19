import { useState } from 'react';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import * as Notifications from 'expo-notifications';
import * as SecureStore from 'expo-secure-store';
import { useForm } from 'react-hook-form';
import { Image, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useAppStore } from '@/store/useAppStore';
import { MarketCategory } from '@/types/models';
import { AppContainer, BgScreen, BetButton, GradientButton, Logo, MonoLabel, ScreenHeader, SectionHeader, YellowAccentBar } from '@/components/ui/primitives';
import { t } from '@/theme/tokens';

const interests: MarketCategory[] = ['Creators','TikTok / Reels','Music','Meme Coins','Internet Drama','Viral Posts','Streamer / YouTube','Celebrity / Influencer','AI Slop / Tech Hype','Discord / Reddit Lore','Sports Culture','Degenerate Forecasts'];

const Wordmark = ({ size = 'lg' }: { size?: 'lg' | 'sm' }) => (
  <View style={{ alignItems: 'center' }}>
    <Logo size={size === 'lg' ? 44 : 28} />
    {size === 'lg' && (
      <View style={{ marginTop: 4, alignItems: 'center' }}>
        <YellowAccentBar />
        <MonoLabel color={t.colors.muted}>PREDICT VIRALITY</MonoLabel>
      </View>
    )}
  </View>
);

export const SplashScreen = ({ navigation }: any) => (
  <BgScreen>
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Animated.View entering={FadeInDown.delay(0).duration(500)}>
        <Wordmark size="lg" />
      </Animated.View>
    </View>
    <Animated.View entering={FadeInUp.delay(300).duration(400)} style={{ paddingBottom: 48 }}>
      <GradientButton label="ENTER →" onPress={() => navigation.replace('Welcome')} tone="yellow" />
    </Animated.View>
  </BgScreen>
);

export const WelcomeScreen = ({ navigation }: any) => (
  <BgScreen>
    <View style={{ flex: 1, justifyContent: 'center', gap: 20 }}>
      <Animated.View entering={FadeInDown.delay(0).duration(400)}>
        <Wordmark size="sm" />
      </Animated.View>
      <Animated.View entering={FadeInDown.delay(80).duration(400)} style={{ gap: 4 }}>
        <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 38, color: t.colors.text, fontStyle: 'italic', lineHeight: 46, letterSpacing: -0.5 }}>
          you already{'\n'}invest in reels.
        </Text>
        <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 38, color: t.colors.accent2, fontStyle: 'italic', lineHeight: 46, letterSpacing: -0.5 }}>
          we just pay{'\n'}you for it.
        </Text>
      </Animated.View>
      <Animated.View entering={FadeInDown.delay(160).duration(400)}>
        <Text style={{ fontFamily: 'DMSans_400Regular', fontSize: 15, color: t.colors.muted, lineHeight: 22 }}>
          Swipe 4 reels. We'll find your tribe.
        </Text>
      </Animated.View>
    </View>
    <Animated.View entering={FadeInUp.delay(240).duration(400)} style={{ paddingBottom: 48, gap: 10 }}>
      <GradientButton label="START →" onPress={() => navigation.navigate('Auth')} tone="accent" />
      <GradientButton label="I already have an account" onPress={() => navigation.navigate('Auth')} tone="muted" />
    </Animated.View>
  </BgScreen>
);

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

  const inputStyle = (focused: boolean) => ({
    borderRadius: 12,
    borderWidth: 1,
    borderColor: focused ? t.colors.accent : t.colors.border,
    backgroundColor: t.colors.card,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontFamily: 'DMSans_400Regular',
    fontSize: 15,
    color: t.colors.text,
  });

  return (
    <BgScreen>
      <View style={{ marginTop: 20, marginBottom: 24 }}>
        <Wordmark size="sm" />
      </View>
      <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 28, color: t.colors.text, marginBottom: 24 }}>Sign in</Text>
      <View style={{ gap: 14 }}>
        <View style={{ gap: 6 }}>
          <MonoLabel>Email</MonoLabel>
          <TextInput
            onChangeText={(v) => setValue('email', v)}
            onFocus={() => setEmailFocused(true)}
            onBlur={() => setEmailFocused(false)}
            placeholder="you@example.com"
            placeholderTextColor={t.colors.muted}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            textContentType="emailAddress"
            accessibilityLabel="Email address"
            style={inputStyle(emailFocused)}
          />
          {errors.email && <Text style={{ fontSize: 12, color: t.colors.danger }}>Enter a valid email address.</Text>}
        </View>

        <View style={{ gap: 6 }}>
          <MonoLabel>Password</MonoLabel>
          <View style={[inputStyle(passwordFocused), { flexDirection: 'row', alignItems: 'center' }]}>
            <TextInput
              onChangeText={(v) => setValue('password', v)}
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setPasswordFocused(false)}
              secureTextEntry={!showPassword}
              placeholder="Min. 6 characters"
              placeholderTextColor={t.colors.muted}
              textContentType="password"
              accessibilityLabel="Password"
              style={{ flex: 1, fontFamily: 'DMSans_400Regular', fontSize: 15, color: t.colors.text }}
            />
            <Pressable onPress={() => setShowPassword((v) => !v)} hitSlop={8}>
              <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color={t.colors.muted} />
            </Pressable>
          </View>
          {errors.password && (
            <Text style={{ fontSize: 12, color: t.colors.danger }}>
              {errors.password.type === 'minLength' ? 'Password must be at least 6 characters.' : 'Password is required.'}
            </Text>
          )}
        </View>

        <GradientButton label={isLoading ? 'Signing in…' : 'Continue'} onPress={isLoading ? undefined : onSubmit} tone="accent" />

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{ flex: 1, height: 1, backgroundColor: t.colors.border }} />
          <MonoLabel>or</MonoLabel>
          <View style={{ flex: 1, height: 1, backgroundColor: t.colors.border }} />
        </View>

        <GradientButton tone="muted" label="Continue with Google" onPress={() => navigation.navigate('OnboardingCarousel')} />
        <GradientButton tone="muted" label="Continue with Apple" onPress={() => navigation.navigate('OnboardingCarousel')} />
      </View>
    </BgScreen>
  );
};

const TRIBE_CARDS = [
  { tribe: 'FINTOK', color: t.colors.tribeFinTok, question: 'pump-and-dump\nor legit alpha?', category: 'Finance Reel' },
  { tribe: 'BEAUTYTOK', color: '#FF69B4', question: 'will this\ngo viral?', category: 'Beauty Reel' },
  { tribe: 'SPORTSTOK', color: t.colors.sports, question: "mike's trick shot:\n5M views in 48h?", category: 'Sports Reel' },
  { tribe: 'CHAOS', color: t.colors.tribeChaos, question: 'AI girlfriend reel:\nattention or cringe?', category: 'Chaos Reel' },
];

export const OnboardingCarouselScreen = ({ navigation }: any) => {
  const [step, setStep] = useState(0);
  const [bets, setBets] = useState<('YES' | 'NO')[]>([]);
  const card = TRIBE_CARDS[step];

  const handleBet = (side: 'YES' | 'NO') => {
    Haptics.selectionAsync();
    const next = [...bets, side];
    setBets(next);
    if (step < TRIBE_CARDS.length - 1) {
      setStep(step + 1);
    } else {
      navigation.navigate('InterestSelection');
    }
  };

  return (
    <BgScreen>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 16, marginBottom: 24 }}>
        <Wordmark size="sm" />
        <Text style={{ fontFamily: 'DMSans_500Medium', fontSize: 13, color: t.colors.muted }}>{step + 1} of {TRIBE_CARDS.length}</Text>
      </View>

      {/* Progress dots */}
      <View style={{ flexDirection: 'row', gap: 6, marginBottom: 28 }}>
        {TRIBE_CARDS.map((_, i) => (
          <View key={i} style={{ flex: 1, height: 3, borderRadius: 2, backgroundColor: i <= step ? card.color : t.colors.border }} />
        ))}
      </View>

      <Animated.View entering={FadeInDown.duration(300)} key={step}>
        {/* Tribe badge */}
        <View style={{ borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, backgroundColor: `${card.color}20`, borderWidth: 1, borderColor: `${card.color}40`, alignSelf: 'flex-start', marginBottom: 12 }}>
          <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 10, letterSpacing: 1.5, color: card.color }}>{card.tribe}</Text>
        </View>

        {/* Reel preview placeholder */}
        <View style={{ borderRadius: 20, backgroundColor: t.colors.cardAlt, borderWidth: 1, borderColor: t.colors.borderLight, height: 200, marginBottom: 20, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontFamily: 'DMSans_400Regular', fontSize: 12, color: t.colors.muted }}>{card.category}</Text>
        </View>

        {/* Question */}
        <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 28, color: t.colors.text, fontStyle: 'italic', lineHeight: 34, marginBottom: 28 }}>
          {card.question}
        </Text>

        <View style={{ flexDirection: 'row', gap: 10 }}>
          <BetButton side="NO" onPress={() => handleBet('NO')} />
          <BetButton side="YES" onPress={() => handleBet('YES')} />
        </View>
      </Animated.View>
    </BgScreen>
  );
};

const TRIBE_NAMES: Record<string, string> = {
  '0': 'FinTok', '1': 'BeautyTok', '2': 'SportsTok', '3': 'Chaos'
};

export const InterestSelectionScreen = ({ navigation }: any) => {
  const { interests: chosen, toggleInterest } = useAppStore();
  return (
    <BgScreen>
      <View style={{ marginTop: 16, marginBottom: 20 }}>
        <Wordmark size="sm" />
      </View>
      <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 26, color: t.colors.text, marginBottom: 6 }}>Your tribe awaits.</Text>
      <Text style={{ fontFamily: 'DMSans_400Regular', fontSize: 14, color: t.colors.muted, marginBottom: 20 }}>Pick the vibes you actually watch.</Text>
      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          {interests.map((i) => {
            const sel = chosen.includes(i);
            return (
              <Pressable
                key={i}
                onPress={() => { Haptics.selectionAsync(); toggleInterest(i); }}
                style={{
                  marginRight: 8, marginBottom: 8,
                  paddingHorizontal: 12, paddingVertical: 8,
                  borderRadius: 10, borderWidth: 1,
                  borderColor: sel ? t.colors.accent : t.colors.border,
                  backgroundColor: sel ? `${t.colors.accent}20` : t.colors.card,
                }}
              >
                <Text style={{ fontFamily: 'DMSans_600SemiBold', fontSize: 13, color: sel ? '#6B95FF' : t.colors.mutedLight }}>{i}</Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
      <View style={{ paddingBottom: 40, paddingTop: 14 }}>
        <GradientButton label="Continue" onPress={() => navigation.navigate('NotificationsOptIn')} tone="accent" />
      </View>
    </BgScreen>
  );
};

export const NotificationsOptInScreen = ({ navigation }: any) => {
  const setNotificationsEnabled = useAppStore((s) => s.setNotificationsEnabled);
  return (
    <BgScreen>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
        <View style={{ borderRadius: 40, borderWidth: 1.5, borderColor: `${t.colors.accent2}50`, backgroundColor: `${t.colors.accent2}15`, padding: 24 }}>
          <Ionicons name="notifications-outline" size={44} color={t.colors.accent2} />
        </View>
        <View style={{ gap: 8, alignItems: 'center' }}>
          <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 28, color: t.colors.text, fontStyle: 'italic', textAlign: 'center' }}>never miss a swing.</Text>
          <Text style={{ fontFamily: 'DMSans_400Regular', fontSize: 15, color: t.colors.muted, textAlign: 'center', lineHeight: 22 }}>
            Get alerts for moving odds, expiring markets, and payout moments.
          </Text>
        </View>
      </View>
      <View style={{ gap: 10, paddingBottom: 48 }}>
        <GradientButton
          label="Enable notifications"
          onPress={async () => {
            await Notifications.requestPermissionsAsync();
            setNotificationsEnabled(true);
            navigation.navigate('WalletSetupSuccess');
          }}
          tone="yellow"
        />
        <GradientButton tone="muted" label="Maybe later" onPress={() => navigation.navigate('WalletSetupSuccess')} />
      </View>
    </BgScreen>
  );
};

export const WalletSetupSuccessScreen = () => {
  const { setAuthed, finishOnboarding } = useAppStore();
  return (
    <BgScreen>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 24 }}>
        <Animated.View entering={FadeInDown.duration(500)}>
          <View style={{ alignItems: 'center', gap: 6 }}>
            <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 22, color: t.colors.muted, letterSpacing: 2 }}>YOU ARE</Text>
            <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 52, color: t.colors.tribeFinTok, fontStyle: 'italic', letterSpacing: -1 }}>FinTok</Text>
            <Text style={{ fontFamily: 'DMSans_400Regular', fontSize: 14, color: t.colors.textDim, textAlign: 'center', lineHeight: 20, maxWidth: 260 }}>
              You bet on attention economy, disagreements on hype, and long-tail follower gains.
            </Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(400)} style={{
          borderRadius: 16, borderWidth: 1.5, borderColor: t.colors.accent2,
          backgroundColor: `${t.colors.accent2}12`, padding: 20, width: '100%',
        }}>
          <MonoLabel color={t.colors.accent2}>Starting Balance</MonoLabel>
          <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 40, color: t.colors.text, marginTop: 6 }}>1,000</Text>
          <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 16, color: t.colors.accent2, marginTop: 2 }}>$STAKE</Text>
        </Animated.View>
      </View>

      <Animated.View entering={FadeInUp.delay(400).duration(400)} style={{ paddingBottom: 48 }}>
        <GradientButton label="ENTER FEED →" onPress={() => { finishOnboarding(); setAuthed(true); }} tone="yellow" />
      </Animated.View>
    </BgScreen>
  );
};
