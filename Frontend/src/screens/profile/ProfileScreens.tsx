import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { badges, me, positions } from '@/services/mocks/data';
import { Pressable, ScrollView, Switch, Text, TextInput, View } from 'react-native';
import { PositionCard } from '@/components/market/cards';
import { AppContainer, GradientButton, MonoLabel, ScreenHeader, YellowAccentBar } from '@/components/ui/primitives';
import { t } from '@/theme/tokens';

const WALLET_ADDRESS = 'BxKp7Yz...x9Fw2m3';

const TX_HISTORY = [
  { id: '1', label: 'Bet YES on "Will this reel hit 10M?"', amount: -50, type: 'bet' },
  { id: '2', label: 'Payout · Market resolved YES', amount: 101, type: 'payout' },
  { id: '3', label: 'Airdrop · Welcome bonus', amount: 1000, type: 'airdrop' },
  { id: '4', label: 'Bet NO on "BeautyTok bubble pop?"', amount: -30, type: 'bet' },
];

export const ProfileScreen = ({ navigation }: any) => (
  <AppContainer>
    <View style={{ marginTop: 52, marginBottom: 16 }}>
      <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 26, color: t.colors.text, fontStyle: 'italic', letterSpacing: -0.5 }}>wallet</Text>
    </View>

    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>

      {/* Balance card */}
      <View style={{ borderRadius: 20, borderWidth: 1, borderColor: `${t.colors.accent2}40`, backgroundColor: t.colors.card, padding: 22, marginBottom: 12 }}>
        <MonoLabel color={t.colors.accent2}>BALANCE</MonoLabel>
        <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 48, color: t.colors.text, marginTop: 6, letterSpacing: -1 }}>900</Text>
        <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 16, color: t.colors.accent2, marginTop: 2 }}>$STAKE</Text>
        <YellowAccentBar />
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
          <View style={{ flex: 1, borderRadius: 10, borderWidth: 1, borderColor: t.colors.borderLight, backgroundColor: t.colors.background, paddingVertical: 10, alignItems: 'center' }}>
            <MonoLabel color={t.colors.muted}>Deposited</MonoLabel>
            <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 15, color: t.colors.text, marginTop: 2 }}>1,000</Text>
          </View>
          <View style={{ flex: 1, borderRadius: 10, borderWidth: 1, borderColor: t.colors.borderLight, backgroundColor: t.colors.background, paddingVertical: 10, alignItems: 'center' }}>
            <MonoLabel color={t.colors.muted}>P&L</MonoLabel>
            <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 15, color: t.colors.danger, marginTop: 2 }}>-100</Text>
          </View>
        </View>
      </View>

      {/* Wallet address */}
      <View style={{ borderRadius: 14, borderWidth: 1, borderColor: t.colors.borderLight, backgroundColor: t.colors.card, padding: 14, marginBottom: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View>
          <MonoLabel color={t.colors.muted}>SOLANA ADDRESS</MonoLabel>
          <Text style={{ fontFamily: 'DMSans_600SemiBold', fontSize: 14, color: t.colors.text, marginTop: 3 }}>{WALLET_ADDRESS}</Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Pressable style={{ padding: 8, borderRadius: 8, borderWidth: 1, borderColor: t.colors.border, backgroundColor: t.colors.background }}>
            <Ionicons name="copy-outline" size={16} color={t.colors.mutedLight} />
          </Pressable>
          <Pressable style={{ padding: 8, borderRadius: 8, borderWidth: 1, borderColor: t.colors.border, backgroundColor: t.colors.background }}>
            <Ionicons name="open-outline" size={16} color={t.colors.mutedLight} />
          </Pressable>
        </View>
      </View>

      {/* On-chain activity */}
      <View style={{ marginBottom: 4 }}>
        <MonoLabel color={t.colors.muted}>ON-CHAIN ACTIVITY</MonoLabel>
      </View>
      {TX_HISTORY.map((tx) => (
        <View key={tx.id} style={{
          marginBottom: 6,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: t.colors.border,
          backgroundColor: t.colors.card,
          padding: 13,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <View style={{ flex: 1, marginRight: 12 }}>
            <Text style={{ fontFamily: 'DMSans_500Medium', fontSize: 13, color: t.colors.text }} numberOfLines={1}>{tx.label}</Text>
          </View>
          <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 14, color: tx.amount > 0 ? t.colors.success : t.colors.danger }}>
            {tx.amount > 0 ? '+' : ''}{tx.amount}
          </Text>
        </View>
      ))}

      {/* Profile section */}
      <View style={{ marginTop: 20, marginBottom: 4 }}>
        <MonoLabel color={t.colors.muted}>YOUR PROFILE</MonoLabel>
      </View>
      <View style={{ borderRadius: 16, borderWidth: 1, borderColor: t.colors.borderLight, backgroundColor: t.colors.card, padding: 16, marginBottom: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <View style={{ height: 56, width: 56, alignItems: 'center', justifyContent: 'center', borderRadius: 28, borderWidth: 1.5, borderColor: `${t.colors.tribeFinTok}60`, backgroundColor: `${t.colors.tribeFinTok}18` }}>
            <Text style={{ fontSize: 26 }}>{me.avatar}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 18, color: t.colors.text }}>@{me.username}</Text>
            <Text style={{ fontFamily: 'DMSans_400Regular', fontSize: 13, color: t.colors.muted, marginTop: 1 }}>{me.bio}</Text>
          </View>
          <Pressable
            onPress={() => navigation.navigate('EditProfile')}
            style={{ paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, borderWidth: 1, borderColor: t.colors.border }}
          >
            <Text style={{ fontFamily: 'DMSans_600SemiBold', fontSize: 12, color: t.colors.mutedLight }}>Edit</Text>
          </Pressable>
        </View>

        <View style={{ flexDirection: 'row', gap: 8, marginTop: 14 }}>
          {[
            { label: 'Accuracy', value: `${me.stats.accuracy}%` },
            { label: 'Win rate', value: `${me.stats.winRate}%` },
            { label: 'Profit', value: `$${me.stats.totalProfit}` },
          ].map(({ label, value }) => (
            <View key={label} style={{ flex: 1, borderRadius: 10, borderWidth: 1, borderColor: t.colors.border, backgroundColor: t.colors.background, paddingVertical: 10, alignItems: 'center' }}>
              <MonoLabel color={t.colors.muted}>{label}</MonoLabel>
              <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 15, color: t.colors.text, marginTop: 2 }}>{value}</Text>
            </View>
          ))}
        </View>
      </View>

      <GradientButton label="Share profile" tone="yellow" onPress={() => navigation.navigate('ShareReceipt')} />

    </ScrollView>
  </AppContainer>
);

export const EditProfileScreen = ({ navigation }: any) => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [publicProfile, setPublicProfile] = useState(true);

  return (
    <AppContainer>
      <ScreenHeader back onBack={() => navigation.goBack()} />
      <View style={{ marginBottom: 20 }}>
        <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 22, color: t.colors.text, fontStyle: 'italic' }}>edit profile</Text>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={{ gap: 14 }}>

          <View style={{ gap: 6 }}>
            <MonoLabel color={t.colors.muted}>USERNAME</MonoLabel>
            <TextInput
              defaultValue={me.username}
              autoCapitalize="none"
              accessibilityLabel="Username"
              style={{ borderRadius: 14, borderWidth: 1, borderColor: t.colors.borderLight, backgroundColor: t.colors.card, paddingHorizontal: 16, paddingVertical: 14, fontFamily: 'DMSans_400Regular', fontSize: 15, color: t.colors.text }}
            />
          </View>

          <View style={{ gap: 6 }}>
            <MonoLabel color={t.colors.muted}>BIO</MonoLabel>
            <TextInput
              defaultValue={me.bio}
              multiline
              numberOfLines={3}
              accessibilityLabel="Bio"
              style={{ borderRadius: 14, borderWidth: 1, borderColor: t.colors.borderLight, backgroundColor: t.colors.card, paddingHorizontal: 16, paddingVertical: 14, fontFamily: 'DMSans_400Regular', fontSize: 15, color: t.colors.text, textAlignVertical: 'top', minHeight: 80 }}
            />
          </View>

          <View style={{ borderRadius: 16, borderWidth: 1, borderColor: t.colors.borderLight, backgroundColor: t.colors.card, overflow: 'hidden' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Ionicons name="notifications-outline" size={20} color={t.colors.muted} />
                <Text style={{ fontFamily: 'DMSans_500Medium', fontSize: 15, color: t.colors.text }}>Push notifications</Text>
              </View>
              <Switch value={notificationsEnabled} onValueChange={setNotificationsEnabled} trackColor={{ true: t.colors.accent }} />
            </View>
            <View style={{ height: 1, backgroundColor: t.colors.border, marginHorizontal: 16 }} />
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Ionicons name="eye-outline" size={20} color={t.colors.muted} />
                <Text style={{ fontFamily: 'DMSans_500Medium', fontSize: 15, color: t.colors.text }}>Public profile</Text>
              </View>
              <Switch value={publicProfile} onValueChange={setPublicProfile} trackColor={{ true: t.colors.accent }} />
            </View>
          </View>

          <GradientButton label="Save changes" onPress={() => navigation.goBack()} />

        </View>
      </ScrollView>
    </AppContainer>
  );
};

export const BadgesScreen = ({ navigation }: any) => (
  <AppContainer>
    <ScreenHeader back onBack={() => navigation.goBack()} />
    <View style={{ marginBottom: 16 }}>
      <MonoLabel color={t.colors.accent2}>ACHIEVEMENTS</MonoLabel>
      <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 26, color: t.colors.text, fontStyle: 'italic', letterSpacing: -0.5, marginTop: 4 }}>your badges</Text>
      <YellowAccentBar />
    </View>
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
      {badges.map((b) => (
        <View
          key={b.id}
          style={{
            marginBottom: 10,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 14,
            borderRadius: 14,
            padding: 16,
            backgroundColor: `${b.color}18`,
            borderColor: `${b.color}40`,
            borderWidth: 1,
            borderLeftWidth: 3,
            borderLeftColor: b.color,
          }}
        >
          <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: b.color, marginTop: 2 }} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 15, color: t.colors.text }}>{b.name}</Text>
            <Text style={{ fontFamily: 'DMSans_400Regular', fontSize: 12, color: t.colors.muted, marginTop: 2 }}>{b.description}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  </AppContainer>
);
