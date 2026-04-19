import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Image, Text } from 'react-native';
import { useAppStore } from '@/store/useAppStore';

const LOGO = require('@/assets/branding/earlybird_logo1.png');
import { AuthScreen, InterestSelectionScreen, NotificationsOptInScreen, OnboardingCarouselScreen, SplashScreen, WalletSetupSuccessScreen, WelcomeScreen } from '@/screens/auth/AuthScreens';
import { CategoryScreen, ExploreScreen } from '@/screens/explore/ExploreScreens';
import { HomeFeedScreen, MarketDetailScreen, QuickBetBottomSheet } from '@/screens/home/HomeScreens';
import { BestCallsScreen, LeaderboardScreen } from '@/screens/leaderboard/LeaderboardScreens';
import { PortfolioScreen, PositionDetailScreen } from '@/screens/portfolio/PortfolioScreens';
import { BadgesScreen, EditProfileScreen, ProfileScreen } from '@/screens/profile/ProfileScreens';
import { ShortsScreen } from '@/screens/shorts/ShortsScreen';
import { NotificationsInboxScreen, SearchModalScreen, ShareReceiptScreen } from '@/screens/shared/SharedScreens';
import { t } from '@/theme/tokens';

const Root = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const themed = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: t.colors.background,
    card: t.colors.card,
    border: t.colors.border,
    text: t.colors.text,
    primary: t.colors.accent,
    notification: t.colors.accent2,
  }
};

type TabName = 'Feed' | 'Tribe' | 'Bets' | 'Wallet';

const tabIcons: Record<TabName, keyof typeof Ionicons.glyphMap> = {
  Feed: 'home',
  Tribe: 'people',
  Bets: 'stats-chart',
  Wallet: 'wallet',
};

const makeTabStack = (name: string, component: any, extras: [string, any][] = []) => () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name={`${name}Main`} component={component} />
    {extras.map(([n, c]) => <Stack.Screen key={n} name={n} component={c} />)}
  </Stack.Navigator>
);

const HomeStack = makeTabStack('Home', HomeFeedScreen, [
  ['MarketDetail', MarketDetailScreen],
  ['NotificationsInbox', NotificationsInboxScreen],
  ['ShareReceipt', ShareReceiptScreen],
  ['Shorts', ShortsScreen],
]);
const TribeStack = makeTabStack('Leaderboard', LeaderboardScreen, [['BestCalls', BestCallsScreen]]);
const BetsStack = makeTabStack('Portfolio', PortfolioScreen, [
  ['PositionDetail', PositionDetailScreen],
  ['ShareReceipt', ShareReceiptScreen],
]);
const WalletStack = makeTabStack('Profile', ProfileScreen, [
  ['EditProfile', EditProfileScreen],
  ['Badges', BadgesScreen],
  ['ShareReceipt', ShareReceiptScreen],
  ['Category', CategoryScreen],
  ['SearchModal', SearchModalScreen],
]);

const MainTabs = () => (
  <>
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: 'rgba(13,14,26,0.96)',
          borderTopColor: t.colors.border,
          borderTopWidth: 1,
          height: 72,
          paddingTop: 8,
          paddingBottom: 10,
        },
        tabBarActiveTintColor: t.colors.text,
        tabBarInactiveTintColor: t.colors.muted,
        tabBarLabelStyle: { fontFamily: 'DMSans_600SemiBold', fontSize: 10, letterSpacing: 0.8, textTransform: 'uppercase', marginTop: 2 },
        tabBarIcon: ({ color, focused }) => {
          if (route.name === 'Feed') {
            return <Image source={LOGO} style={{ height: focused ? 22 : 18, width: focused ? 66 : 54, resizeMode: 'contain', opacity: focused ? 1 : 0.4 }} />;
          }
          return (
            <Ionicons
              name={tabIcons[route.name as TabName] ?? 'ellipse'}
              size={focused ? 22 : 20}
              color={focused ? t.colors.accent2 : color}
            />
          );
        },
      })}
      screenListeners={{ tabPress: () => Haptics.selectionAsync() }}
    >
      <Tab.Screen name="Feed" component={HomeStack} />
      <Tab.Screen name="Tribe" component={TribeStack} />
      <Tab.Screen name="Bets" component={BetsStack} />
      <Tab.Screen name="Wallet" component={WalletStack} />
    </Tab.Navigator>
    <QuickBetBottomSheet navigation={{ navigate: () => {} }} />
  </>
);

const AuthStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Splash" component={SplashScreen} />
    <Stack.Screen name="Welcome" component={WelcomeScreen} />
    <Stack.Screen name="Auth" component={AuthScreen} />
    <Stack.Screen name="OnboardingCarousel" component={OnboardingCarouselScreen} />
    <Stack.Screen name="InterestSelection" component={InterestSelectionScreen} />
    <Stack.Screen name="NotificationsOptIn" component={NotificationsOptInScreen} />
    <Stack.Screen name="WalletSetupSuccess" component={WalletSetupSuccessScreen} />
  </Stack.Navigator>
);

export const AppNavigator = () => {
  const authed = useAppStore((s) => s.authed);
  return (
    <NavigationContainer theme={themed}>
      <Root.Navigator screenOptions={{ headerShown: false }}>
        <Root.Screen name={authed ? 'App' : 'Auth'} component={authed ? MainTabs : AuthStack} />
      </Root.Navigator>
    </NavigationContainer>
  );
};
