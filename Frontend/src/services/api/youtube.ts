const API_KEY = process.env.EXPO_PUBLIC_YOUTUBE_API_KEY;
const BASE = 'https://www.googleapis.com/youtube/v3';

export type YTShort = {
  id: string;
  title: string;
  channel: string;
  channelId: string;
  thumbnail: string;
  publishedAt: string;
  viewCount?: string;
  likeCount?: string;
};

export type YTCategory = { id: string; title: string };

export const YT_CATEGORIES: YTCategory[] = [
  { id: '10', title: 'Music' },
  { id: '17', title: 'Sports' },
  { id: '20', title: 'Gaming' },
  { id: '22', title: 'People & Blogs' },
  { id: '23', title: 'Comedy' },
  { id: '24', title: 'Entertainment' },
  { id: '25', title: 'News & Politics' },
  { id: '26', title: 'Howto & Style' },
  { id: '27', title: 'Education' },
  { id: '28', title: 'Science & Tech' },
];

type SearchItem = {
  id: { videoId: string };
  snippet: {
    title: string;
    channelTitle: string;
    channelId: string;
    publishedAt: string;
    thumbnails: { high?: { url: string }; medium?: { url: string }; default?: { url: string } };
  };
};

type VideosItem = {
  id: string;
  statistics?: { viewCount?: string; likeCount?: string };
  contentDetails?: { duration?: string };
};

const assertKey = () => {
  if (!API_KEY) throw new Error('EXPO_PUBLIC_YOUTUBE_API_KEY missing in .env.local');
};

const decode = (s: string) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

export async function fetchShorts(
  categoryId: string,
  opts: { pageToken?: string; maxResults?: number; regionCode?: string; query?: string } = {},
): Promise<{ items: YTShort[]; nextPageToken?: string }> {
  assertKey();
  const { pageToken, maxResults = 20, regionCode = 'US', query } = opts;

  const searchUrl = new URL(`${BASE}/search`);
  searchUrl.searchParams.set('key', API_KEY!);
  searchUrl.searchParams.set('part', 'snippet');
  searchUrl.searchParams.set('type', 'video');
  searchUrl.searchParams.set('videoDuration', 'short');
  searchUrl.searchParams.set('videoEmbeddable', 'true');
  searchUrl.searchParams.set('order', 'viewCount');
  searchUrl.searchParams.set('regionCode', regionCode);
  searchUrl.searchParams.set('maxResults', String(maxResults));
  searchUrl.searchParams.set('videoCategoryId', categoryId);
  searchUrl.searchParams.set('q', query?.trim() || '#shorts');
  if (pageToken) searchUrl.searchParams.set('pageToken', pageToken);

  const searchRes = await fetch(searchUrl.toString());
  if (!searchRes.ok) throw new Error(`YT search failed: ${searchRes.status}`);
  const searchJson = (await searchRes.json()) as { items: SearchItem[]; nextPageToken?: string };

  const items = (searchJson.items ?? []).filter((it) => it.id?.videoId);
  if (!items.length) return { items: [], nextPageToken: searchJson.nextPageToken };

  const ids = items.map((i) => i.id.videoId).join(',');
  const statsUrl = new URL(`${BASE}/videos`);
  statsUrl.searchParams.set('key', API_KEY!);
  statsUrl.searchParams.set('part', 'statistics,contentDetails');
  statsUrl.searchParams.set('id', ids);

  const statsRes = await fetch(statsUrl.toString());
  const stats = statsRes.ok ? ((await statsRes.json()) as { items: VideosItem[] }) : { items: [] };
  const statsMap = new Map(stats.items.map((v) => [v.id, v]));

  const shorts: YTShort[] = items.map((it) => {
    const v = statsMap.get(it.id.videoId);
    const thumb =
      it.snippet.thumbnails.high?.url ??
      it.snippet.thumbnails.medium?.url ??
      it.snippet.thumbnails.default?.url ??
      '';
    return {
      id: it.id.videoId,
      title: decode(it.snippet.title),
      channel: decode(it.snippet.channelTitle),
      channelId: it.snippet.channelId,
      publishedAt: it.snippet.publishedAt,
      thumbnail: thumb,
      viewCount: v?.statistics?.viewCount,
      likeCount: v?.statistics?.likeCount,
    };
  });

  return { items: shorts, nextPageToken: searchJson.nextPageToken };
}

export function formatCount(n?: string): string {
  if (!n) return '';
  const x = Number(n);
  if (x >= 1_000_000) return `${(x / 1_000_000).toFixed(1)}M`;
  if (x >= 1_000) return `${(x / 1_000).toFixed(1)}K`;
  return String(x);
}
