import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { badges, me, positions } from '@/services/mocks/data';
import { ScrollView, Switch, Text, TextInput, View } from 'react-native';
import { PositionCard } from '@/components/market/cards';
import { AppContainer, CategoryChip, GradientButton, ScreenHeader, SectionHeader, StatCard } from '@/components/ui/primitives';

export const ProfileScreen = ({ navigation }: any) => (
  <AppContainer>
    <ScreenHeader
      title="Profile"
      right={<CategoryChip label="Edit" onPress={() => navigation.navigate('EditProfile')} />}
    />
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>

      {/* Identity card */}
      <View className="rounded-2xl border border-[#2A324D] bg-card p-5 gap-3">
        <View className="flex-row items-center gap-4">
          {/* Avatar circle */}
          <View className="h-16 w-16 items-center justify-center rounded-full border border-[#4968F0] bg-accent/20">
            <Text className="text-3xl">{me.avatar}</Text>
          </View>
          <View className="flex-1">
            <Text className="font-dm-bold text-xl text-white">@{me.username}</Text>
            <Text className="mt-0.5 font-dm text-sm text-muted">{me.bio}</Text>
          </View>
        </View>

        {/* Favourite categories */}
        <View className="flex-row flex-wrap gap-1">
          {me.favoriteCategories.map((c) => <CategoryChip key={c} label={c} />)}
        </View>
      </View>

      {/* Stats row */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mt-3"
        contentContainerStyle={{ paddingRight: 16 }}
      >
        <StatCard label="Accuracy"     value={`${me.stats.accuracy}%`} />
        <StatCard label="Total profit" value={`$${me.stats.totalProfit}`} />
        <StatCard label="Win rate"     value={`${me.stats.winRate}%`} />
      </ScrollView>

      {/* Best calls */}
      <SectionHeader title="Best calls" cta="View all" />
      {positions.slice(0, 3).map((p) => <PositionCard key={p.id} p={p} />)}

      {/* Share CTA */}
      <View className="mt-4">
        <GradientButton label="Share profile" onPress={() => navigation.navigate('ShareReceipt')} />
      </View>

    </ScrollView>
  </AppContainer>
);

export const EditProfileScreen = () => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [publicProfile, setPublicProfile] = useState(true);

  return (
    <AppContainer>
      <ScreenHeader title="Edit Profile" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
        <View className="gap-4">

          {/* Username */}
          <View className="gap-1.5">
            <Text className="font-dm-medium text-sm text-muted">Username</Text>
            <TextInput
              defaultValue={me.username}
              autoCapitalize="none"
              accessibilityLabel="Username"
              className="rounded-2xl border border-[#2A324D] bg-card px-4 py-4 font-dm text-base text-white"
            />
          </View>

          {/* Bio */}
          <View className="gap-1.5">
            <Text className="font-dm-medium text-sm text-muted">Bio</Text>
            <TextInput
              defaultValue={me.bio}
              multiline
              numberOfLines={3}
              accessibilityLabel="Bio"
              className="rounded-2xl border border-[#2A324D] bg-card px-4 py-4 font-dm text-base text-white"
              style={{ textAlignVertical: 'top', minHeight: 80 }}
            />
          </View>

          {/* Toggle settings */}
          <View className="overflow-hidden rounded-2xl border border-[#2A324D] bg-card">
            <View className="flex-row items-center justify-between px-4 py-4">
              <View className="flex-row items-center gap-3">
                <Ionicons name="notifications-outline" size={20} color="#8892B0" />
                <Text className="font-dm text-base text-white">Push notifications</Text>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ true: '#3056E8' }}
              />
            </View>
            <View className="mx-4 h-px bg-[#2A324D]" />
            <View className="flex-row items-center justify-between px-4 py-4">
              <View className="flex-row items-center gap-3">
                <Ionicons name="eye-outline" size={20} color="#8892B0" />
                <Text className="font-dm text-base text-white">Public profile</Text>
              </View>
              <Switch
                value={publicProfile}
                onValueChange={setPublicProfile}
                trackColor={{ true: '#3056E8' }}
              />
            </View>
          </View>

          <GradientButton label="Save" onPress={() => {}} />

        </View>
      </ScrollView>
    </AppContainer>
  );
};

export const BadgesScreen = () => (
  <AppContainer>
    <ScreenHeader title="Badges" />
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
      {badges.map((b) => (
        <View
          key={b.id}
          className="mb-3 flex-row items-center gap-4 rounded-2xl p-4"
          style={{ backgroundColor: `${b.color}20`, borderColor: `${b.color}66`, borderWidth: 1 }}
        >
          {/* Color dot accent */}
          <View
            className="rounded-full w-3 h-3 mt-0.5"
            style={{ backgroundColor: b.color }}
          />
          <View className="flex-1">
            <Text className="font-dm-bold text-base text-white">{b.name}</Text>
            <Text className="mt-0.5 font-dm text-sm text-muted">{b.description}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  </AppContainer>
);
