import { useState } from 'react';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import * as Notifications from 'expo-notifications';
import * as SecureStore from 'expo-secure-store';
import { useForm } from 'react-hook-form';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { markets } from '@/services/mocks/data';
import { useAppStore } from '@/store/useAppStore';
import { MarketCategory } from '@/types/models';
import { AppContainer, CategoryChip, GradientButton, ScreenHeader, SectionHeader } from '@/components/ui/primitives';

const interests: MarketCategory[] = ['Creators','TikTok / Reels','Music','Meme Coins','Internet Drama','Viral Posts','Streamer / YouTube','Celebrity / Influencer','AI Slop / Tech Hype','Discord / Reddit Lore','Sports Culture','Degenerate Forecasts'];

export const SplashScreen = ({ navigation }: any) => (
  <AppContainer>
    <View className="flex-1 items-center justify-center gap-2">
      <Animated.Text entering={FadeInDown.delay(0).duration(400)} className="text-5xl font-black text-white">
        HypePredict
      </Animated.Text>
      <Animated.Text entering={FadeInDown.delay(80).duration(400)} className="text-base text-zinc-400">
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
      <Animated.Text entering={FadeInDown.delay(0).duration(400)} className="text-5xl font-black text-white leading-tight">
        {'Call the internet\nearly.'}
      </Animated.Text>
      <Animated.Text entering={FadeInDown.delay(70).duration(400)} className="text-base text-zinc-400 leading-relaxed">
        Prediction markets for creators, memes, coins, and chaos.
      </Animated.Text>
    </View>
    <View className="gap-3 pb-6">
      <Animated.View entering={FadeInDown.delay(130).duration(400)}>
        <GradientButton label="Get Started" onPress={() => navigation.navigate('Auth')} />
      </Animated.View>
      <Animated.View entering={FadeInDown.delay(170).duration(400)}>
        <GradientButton label="I already have an account" tone="muted" onPress={() => navigation.navigate('Auth')} />
      </Animated.View>
    </View>
  </AppContainer>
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

  return (
    <AppContainer>
      <ScreenHeader title="Sign in" />
      <View className="gap-4">

        {/* Email field */}
        <View className="gap-1.5">
          <Text className="text-sm font-medium text-zinc-400">Email</Text>
          <TextInput
            onChangeText={(v) => setValue('email', v)}
            onFocus={() => setEmailFocused(true)}
            onBlur={() => setEmailFocused(false)}
            placeholder="you@example.com"
            placeholderTextColor="#52525B"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            textContentType="emailAddress"
            accessibilityLabel="Email address"
            className={`rounded-2xl bg-card px-4 py-4 text-base text-white border ${emailFocused ? 'border-violet-500' : 'border-transparent'}`}
          />
          {errors.email && (
            <Text className="text-xs text-rose-400">Enter a valid email address.</Text>
          )}
        </View>

        {/* Password field */}
        <View className="gap-1.5">
          <Text className="text-sm font-medium text-zinc-400">Password</Text>
          <View className={`flex-row items-center rounded-2xl bg-card px-4 border ${passwordFocused ? 'border-violet-500' : 'border-transparent'}`}>
            <TextInput
              onChangeText={(v) => setValue('password', v)}
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setPasswordFocused(false)}
              secureTextEntry={!showPassword}
              placeholder="Min. 6 characters"
              placeholderTextColor="#52525B"
              textContentType="password"
              accessibilityLabel="Password"
              className="flex-1 py-4 text-base text-white"
            />
            <Pressable
              onPress={() => setShowPassword((v) => !v)}
              hitSlop={8}
              accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
            >
              <Ionicons
                name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                size={20}
                color="#71717A"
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
          <View className="flex-1 h-px bg-zinc-800" />
          <Text className="text-xs text-zinc-500">or</Text>
          <View className="flex-1 h-px bg-zinc-800" />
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
          className="mb-3 rounded-3xl bg-violet-600/20 p-5 flex-row items-center gap-4"
        >
          <View className="rounded-2xl bg-violet-600/30 p-3">
            <Ionicons name={item.icon} size={24} color="#A78BFA" />
          </View>
          <View className="flex-1">
            <Text className="text-lg font-bold text-white">{item.title}</Text>
            <Text className="mt-1 text-sm text-zinc-400">Built for doomscrollers with a thesis.</Text>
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
        <View className="rounded-full bg-violet-600/20 p-6">
          <Ionicons name="notifications-outline" size={48} color="#A78BFA" />
        </View>
        <View className="gap-2 items-center">
          <Text className="text-3xl font-bold text-white text-center">Never miss a swing.</Text>
          <Text className="text-base text-zinc-400 text-center leading-relaxed">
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
          <Text className="text-2xl font-bold text-white">Wallet ready</Text>
          <Text className="text-base text-zinc-400">Mock balance: $420.69</Text>
        </View>
        <SectionHeader title="You're in." />
      </View>
      <View className="pb-6">
        <GradientButton label="Enter HypePredict" onPress={() => { finishOnboarding(); setAuthed(true); }} />
      </View>
    </AppContainer>
  );
};
