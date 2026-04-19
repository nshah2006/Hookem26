import * as Haptics from 'expo-haptics';
import * as Notifications from 'expo-notifications';
import * as SecureStore from 'expo-secure-store';
import { useForm } from 'react-hook-form';
import { ScrollView, Text, TextInput, View } from 'react-native';
import { markets } from '@/services/mocks/data';
import { useAppStore } from '@/store/useAppStore';
import { MarketCategory } from '@/types/models';
import { AppContainer, CategoryChip, GradientButton, ScreenHeader, SectionHeader } from '@/components/ui/primitives';

const interests: MarketCategory[] = ['Creators','TikTok / Reels','Music','Meme Coins','Internet Drama','Viral Posts','Streamer / YouTube','Celebrity / Influencer','AI Slop / Tech Hype','Discord / Reddit Lore','Sports Culture','Degenerate Forecasts'];

export const SplashScreen = ({ navigation }: any) => <AppContainer><View className="flex-1 items-center justify-center"><Text className="text-4xl font-black text-white">HypePredict</Text><Text className="mt-3 text-zinc-300">Bet on what goes viral</Text></View><GradientButton label="Enter" onPress={() => navigation.replace('Welcome')} /></AppContainer>;
export const WelcomeScreen = ({ navigation }: any) => <AppContainer><View className="flex-1 justify-center"><Text className="text-4xl font-black text-white">Call the internet early.</Text><Text className="mt-3 text-zinc-300">Prediction markets for creators, memes, coins, and chaos.</Text></View><View className="gap-3 pb-6"><GradientButton label="Get Started" onPress={() => navigation.navigate('Auth')} /><GradientButton label="I already have an account" tone="muted" onPress={() => navigation.navigate('Auth')} /></View></AppContainer>;

export const AuthScreen = ({ navigation }: any) => {
  const { register, setValue, handleSubmit, formState: { errors } } = useForm<{ email: string; password: string }>();
  register('email', { required: true, pattern: /.+@.+\..+/ }); register('password', { required: true, minLength: 6 });
  const onSubmit = handleSubmit(async () => { await SecureStore.setItemAsync('hp_token', 'mock-token'); navigation.navigate('OnboardingCarousel'); });
  return <AppContainer><ScreenHeader title="Sign in" /><View className="gap-3"><TextInput onChangeText={(v) => setValue('email', v)} placeholder="Email" placeholderTextColor="#71717A" className="rounded-2xl bg-card px-4 py-3 text-white" /><TextInput onChangeText={(v) => setValue('password', v)} secureTextEntry placeholder="Password" placeholderTextColor="#71717A" className="rounded-2xl bg-card px-4 py-3 text-white" />{(errors.email || errors.password) && <Text className="text-rose-400">Check your credentials.</Text>}<GradientButton label="Continue" onPress={onSubmit} /><View className="mt-2 gap-2"><GradientButton tone="muted" label="Continue with Google" onPress={() => navigation.navigate('OnboardingCarousel')} /><GradientButton tone="muted" label="Continue with Apple" onPress={() => navigation.navigate('OnboardingCarousel')} /><GradientButton tone="muted" label="Continue with X" onPress={() => navigation.navigate('OnboardingCarousel')} /></View></View></AppContainer>;
};

export const OnboardingCarouselScreen = ({ navigation }: any) => <AppContainer><ScreenHeader title="Why you'll stay" /><ScrollView>{['Monetize your taste','Call trends early','Build a public track record','Win social proof and money'].map((s) => <View key={s} className="mb-3 rounded-3xl bg-violet-600/20 p-5"><Text className="text-xl font-bold text-white">{s}</Text><Text className="mt-2 text-zinc-300">Built for doomscrollers with a thesis.</Text></View>)}</ScrollView><GradientButton label="Next" onPress={() => navigation.navigate('InterestSelection')} /></AppContainer>;

export const InterestSelectionScreen = ({ navigation }: any) => {
  const { interests: chosen, toggleInterest } = useAppStore();
  return <AppContainer><ScreenHeader title="Pick your lanes" /><View className="flex-row flex-wrap">{interests.map((i) => <CategoryChip key={i} label={i} selected={chosen.includes(i)} onPress={() => { Haptics.selectionAsync(); toggleInterest(i); }} />)}</View><View className="mt-auto pb-6"><GradientButton label="Continue" onPress={() => navigation.navigate('NotificationsOptIn')} /></View></AppContainer>;
};

export const NotificationsOptInScreen = ({ navigation }: any) => {
  const setNotificationsEnabled = useAppStore((s) => s.setNotificationsEnabled);
  return <AppContainer><View className="flex-1 justify-center"><Text className="text-3xl font-bold text-white">Never miss a swing.</Text><Text className="mt-2 text-zinc-300">Get alerts for moving odds, expiring markets, and streak danger.</Text></View><View className="gap-3 pb-6"><GradientButton label="Enable now" onPress={async () => { await Notifications.requestPermissionsAsync(); setNotificationsEnabled(true); navigation.navigate('WalletSetupSuccess'); }} /><GradientButton tone="muted" label="Maybe later" onPress={() => navigation.navigate('WalletSetupSuccess')} /></View></AppContainer>;
};

export const WalletSetupSuccessScreen = () => {
  const { setAuthed, finishOnboarding } = useAppStore();
  return <AppContainer><View className="flex-1 items-center justify-center"><Text className="text-6xl">✅</Text><Text className="mt-4 text-2xl font-bold text-white">Wallet ready</Text><Text className="mt-2 text-zinc-300">Mock balance: $420.69</Text><SectionHeader title="You're in." /></View><GradientButton label="Enter HypePredict" onPress={() => { finishOnboarding(); setAuthed(true); }} /></AppContainer>;
};
