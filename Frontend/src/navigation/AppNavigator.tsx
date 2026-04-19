import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAppStore } from '@/store/useAppStore';
import { AuthScreen, InterestSelectionScreen, NotificationsOptInScreen, OnboardingCarouselScreen, SplashScreen, TribeOnboardingScreen, WalletSetupSuccessScreen, WelcomeScreen } from '@/screens/auth/AuthScreens';
import { CategoryScreen, ExploreScreen } from '@/screens/explore/ExploreScreens';
import { HomeFeedScreen, MarketDetailScreen, QuickBetBottomSheet } from '@/screens/home/HomeScreens';
import { BestCallsScreen, LeaderboardScreen } from '@/screens/leaderboard/LeaderboardScreens';
import { PortfolioScreen, PositionDetailScreen } from '@/screens/portfolio/PortfolioScreens';
import { BadgesScreen, EditProfileScreen, ProfileScreen } from '@/screens/profile/ProfileScreens';
import { NotificationsInboxScreen, SearchModalScreen, ShareReceiptScreen } from '@/screens/shared/SharedScreens';

const Root = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const themed = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: '#161825',
    card: '#1C2235',
    border: '#2A324D',
    text: '#F2F5FF',
    primary: '#3056E8',
    notification: '#F4CF59'
  }
};

type TabName = 'Home' | 'Explore' | 'Portfolio' | 'Leaderboard' | 'Profile';

const iconMap: Record<TabName, keyof typeof Ionicons.glyphMap> = {
  Home: 'home',
  Explore: 'compass',
  Portfolio: 'wallet',
  Leaderboard: 'trophy',
  Profile: 'person',
};

const icon = (name: string) => iconMap[name as TabName] ?? 'ellipse';
const makeTabStack = (name: string, component: any, extras: [string, any][] = []) => () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name={`${name}Main`} component={component} />
    {extras.map(([n, c]) => <Stack.Screen key={n} name={n} component={c} />)}
  </Stack.Navigator>
);

const HomeStack = makeTabStack('Home', HomeFeedScreen, [['MarketDetail', MarketDetailScreen], ['NotificationsInbox', NotificationsInboxScreen], ['ShareReceipt', ShareReceiptScreen]]);
const ExploreStack = makeTabStack('Explore', ExploreScreen, [['Category', CategoryScreen], ['MarketDetail', MarketDetailScreen], ['SearchModal', SearchModalScreen]]);
const PortfolioStack = makeTabStack('Portfolio', PortfolioScreen, [['PositionDetail', PositionDetailScreen], ['ShareReceipt', ShareReceiptScreen]]);
const LeaderStack = makeTabStack('Leaderboard', LeaderboardScreen, [['BestCalls', BestCallsScreen]]);
const ProfileStack = makeTabStack('Profile', ProfileScreen, [['EditProfile', EditProfileScreen], ['Badges', BadgesScreen], ['ShareReceipt', ShareReceiptScreen]]);

const MainTabs = () => (
  <>
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#161825',
          borderTopColor: '#2A324D',
          height: 66,
          paddingTop: 6
        },
        tabBarActiveTintColor: '#3056E8',
        tabBarInactiveTintColor: '#8892B0',
        tabBarLabelStyle: { fontFamily: 'DMSans_500Medium', fontSize: 11 },
        tabBarIcon: ({ color, focused }) => <Ionicons name={icon(route.name)} size={focused ? 22 : 20} color={color} />
      })}
      screenListeners={{ tabPress: () => Haptics.selectionAsync() }}
    >
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="Explore" component={ExploreStack} />
      <Tab.Screen name="Portfolio" component={PortfolioStack} />
      <Tab.Screen name="Leaderboard" component={LeaderStack} />
      <Tab.Screen name="Profile" component={ProfileStack} />
    </Tab.Navigator>
    <QuickBetBottomSheet navigation={{ navigate: () => {} }} />
  </>
);

const AuthStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Splash" component={SplashScreen} />
    <Stack.Screen name="Welcome" component={WelcomeScreen} />
    <Stack.Screen name="TribeOnboarding" component={TribeOnboardingScreen} />
    <Stack.Screen name="Auth" component={AuthScreen} />
    <Stack.Screen name="OnboardingCarousel" component={OnboardingCarouselScreen} />
    <Stack.Screen name="InterestSelection" component={InterestSelectionScreen} />
    <Stack.Screen name="NotificationsOptIn" component={NotificationsOptInScreen} />
    <Stack.Screen name="WalletSetupSuccess" component={WalletSetupSuccessScreen} />
  </Stack.Navigator>
);

export const AppNavigator = () => {
  const authed = useAppStore((s) => s.authed);
  return <NavigationContainer theme={themed}><Root.Navigator screenOptions={{ headerShown: false }}><Root.Screen name={authed ? 'App' : 'Auth'} component={authed ? MainTabs : AuthStack} /></Root.Navigator></NavigationContainer>;
};
