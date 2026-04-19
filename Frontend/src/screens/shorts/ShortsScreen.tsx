import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator, Dimensions, FlatList, Image, Pressable,
  ScrollView, Text, View, ViewToken,
} from 'react-native';
import { fetchShorts, formatCount, YTShort, YT_CATEGORIES } from '@/services/api/youtube';
import { buildShortsQuery, TRIBES } from '@/services/tribes';
import { useAppStore } from '@/store/useAppStore';
import { ShortsPlayer } from './ShortsPlayer';
import { t } from '@/theme/tokens';

const FOR_YOU_ID = 'foryou';

const { height: SCREEN_H, width: SCREEN_W } = Dimensions.get('window');
const TAB_H = 72;
const REEL_H = SCREEN_H - TAB_H;

const ActionBtn = ({ icon, label, color = '#fff' }: { icon: keyof typeof Ionicons.glyphMap; label?: string; color?: string }) => (
  <View style={{ alignItems: 'center', gap: 4, marginBottom: 20 }}>
    <View style={{
      width: 48, height: 48, borderRadius: 24,
      backgroundColor: 'rgba(255,255,255,0.12)',
      borderWidth: 1, borderColor: 'rgba(255,255,255,0.18)',
      alignItems: 'center', justifyContent: 'center',
    }}>
      <Ionicons name={icon} size={22} color={color} />
    </View>
    {label && <Text style={{ fontFamily: 'DMSans_600SemiBold', fontSize: 10, color: 'rgba(255,255,255,0.7)', letterSpacing: 0.3 }}>{label}</Text>}
  </View>
);

const ShortCard = ({ short, active }: { short: YTShort; active: boolean }) => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <View style={{ height: REEL_H, width: SCREEN_W, backgroundColor: '#000' }}>
      {active ? (
        <ShortsPlayer videoId={short.id} active={active} width={SCREEN_W} height={REEL_H} />
      ) : (
        <Image source={{ uri: short.thumbnail }} style={{ width: SCREEN_W, height: REEL_H }} resizeMode="cover" />
      )}

      {/* Right actions */}
      <View style={{ position: 'absolute', right: 10, bottom: 160, alignItems: 'center' }}>
        <Pressable onPress={() => { setLiked((l) => !l); Haptics.selectionAsync(); }}>
          <ActionBtn icon={liked ? 'heart' : 'heart-outline'} label={formatCount(short.likeCount) || 'like'} color={liked ? '#FF3B5C' : '#fff'} />
        </Pressable>
        <ActionBtn icon="eye-outline" label={formatCount(short.viewCount)} />
        <Pressable onPress={() => { setSaved((s) => !s); Haptics.selectionAsync(); }}>
          <ActionBtn icon={saved ? 'bookmark' : 'bookmark-outline'} label="save" color={saved ? t.colors.accent2 : '#fff'} />
        </Pressable>
        <ActionBtn icon="share-outline" label="share" />
      </View>

      {/* Bottom overlay */}
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.65)', 'rgba(0,0,0,0.92)']}
        style={{ position: 'absolute', bottom: 0, left: 0, right: 0, paddingHorizontal: 16, paddingTop: 80, paddingBottom: 20 }}
      >
        <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 13, color: '#fff', marginBottom: 6 }}>@{short.channel}</Text>
        <Text style={{ fontFamily: 'DMSans_500Medium', fontSize: 13, color: 'rgba(255,255,255,0.85)', lineHeight: 18 }} numberOfLines={3}>
          {short.title}
        </Text>
      </LinearGradient>
    </View>
  );
};

const CategoryBar = ({ current, onChange, hasTribe }: { current: string; onChange: (id: string) => void; hasTribe: boolean }) => {
  const entries: { id: string; title: string }[] = hasTribe
    ? [{ id: FOR_YOU_ID, title: 'For You' }, ...YT_CATEGORIES]
    : YT_CATEGORIES;
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 12, gap: 8 }}
      style={{ flexGrow: 0 }}
    >
      {entries.map((c) => {
        const active = c.id === current;
        const isFy = c.id === FOR_YOU_ID;
        return (
          <Pressable
            key={c.id}
            onPress={() => { onChange(c.id); Haptics.selectionAsync(); }}
            style={{
              paddingHorizontal: 14, paddingVertical: 7, borderRadius: 999,
              backgroundColor: active ? (isFy ? t.colors.accent2 : '#fff') : 'rgba(255,255,255,0.12)',
              borderWidth: 1, borderColor: active ? (isFy ? t.colors.accent2 : '#fff') : 'rgba(255,255,255,0.18)',
            }}
          >
            <Text style={{ fontFamily: 'DMSans_700Bold', fontSize: 12, color: active ? '#000' : '#fff', letterSpacing: 0.3 }}>{c.title}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
};

export const ShortsScreen = ({ navigation }: any) => {
  const tribe = useAppStore((s) => s.tribe);
  const tribeProfile = tribe ? TRIBES[tribe] : undefined;
  const [categoryId, setCategoryId] = useState<string>(tribeProfile ? FOR_YOU_ID : '10');
  const [activeIdx, setActiveIdx] = useState(0);

  const isForYou = categoryId === FOR_YOU_ID && !!tribeProfile;
  const effectiveCategoryId = isForYou ? tribeProfile!.ytCategoryId : categoryId;
  const tribeQuery = useMemo(() => (isForYou ? buildShortsQuery(tribeProfile!.keywords) : undefined), [isForYou, tribeProfile]);

  const { data, isLoading, error, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ['shorts', categoryId, tribeQuery],
    queryFn: ({ pageParam }) => fetchShorts(effectiveCategoryId, { pageToken: pageParam as string | undefined, query: tribeQuery }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (last) => last.nextPageToken,
    staleTime: 5 * 60 * 1000,
  });

  const items = useMemo(() => data?.pages.flatMap((p) => p.items) ?? [], [data]);

  const onViewableItemsChanged = useCallback(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    const vi = viewableItems[0];
    if (vi?.index != null) setActiveIdx(vi.index);
  }, []);

  const renderItem = useCallback(
    ({ item, index }: { item: YTShort; index: number }) => (
      <ShortCard short={item} active={index === activeIdx} />
    ),
    [activeIdx],
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <FlatList
        data={items}
        keyExtractor={(it) => it.id}
        renderItem={renderItem}
        pagingEnabled
        snapToInterval={REEL_H}
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 60 }}
        getItemLayout={(_, index) => ({ length: REEL_H, offset: REEL_H * index, index })}
        onEndReached={() => { if (hasNextPage && !isFetchingNextPage) fetchNextPage(); }}
        onEndReachedThreshold={0.6}
        windowSize={3}
        initialNumToRender={1}
        maxToRenderPerBatch={2}
        removeClippedSubviews
        ListEmptyComponent={
          <View style={{ height: REEL_H, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
            {isLoading ? (
              <ActivityIndicator color="#fff" />
            ) : error ? (
              <Text style={{ fontFamily: 'DMSans_500Medium', color: '#fff', textAlign: 'center' }}>
                {(error as Error).message}
              </Text>
            ) : (
              <Text style={{ fontFamily: 'DMSans_500Medium', color: 'rgba(255,255,255,0.6)' }}>No shorts found.</Text>
            )}
          </View>
        }
      />

      {/* Top overlay */}
      <View style={{ position: 'absolute', top: 0, left: 0, right: 0, paddingTop: 52, paddingBottom: 10 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, marginBottom: 10 }}>
          <Pressable
            onPress={() => navigation.goBack()}
            style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(0,0,0,0.4)', alignItems: 'center', justifyContent: 'center' }}
          >
            <Ionicons name="chevron-back" size={20} color="#fff" />
          </Pressable>
          <Text style={{ fontFamily: 'DMSans_900Black', fontSize: 16, color: '#fff', letterSpacing: 0.5 }}>SHORTS</Text>
          <View style={{ width: 36 }} />
        </View>
        <CategoryBar current={categoryId} hasTribe={!!tribeProfile} onChange={(id) => { setCategoryId(id); setActiveIdx(0); }} />
      </View>
    </View>
  );
};
