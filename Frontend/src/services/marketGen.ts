import { YTShort, formatCount } from '@/services/api/youtube';

const VIEW_TIERS = [1_000_000, 3_000_000, 5_000_000, 10_000_000];

const pickTier = (currentViews: number): number => {
  const target = VIEW_TIERS.find((t) => t > currentViews * 1.8) ?? VIEW_TIERS[VIEW_TIERS.length - 1];
  return target;
};

const fmt = (n: number): string => {
  if (n >= 1_000_000) return `${n / 1_000_000}M`;
  if (n >= 1_000) return `${n / 1_000}K`;
  return String(n);
};

export const synthesizeMarketTitle = (short: YTShort, seed = 0): string => {
  const channel = short.channel || 'creator';
  const views = Number(short.viewCount ?? 0);
  const tier = pickTier(views);
  const templates = [
    `Will @${channel}'s short hit ${fmt(tier)} views in 48h?`,
    `@${channel} cross ${formatCount(String(tier))} views before Friday?`,
    `Does this @${channel} clip break ${fmt(tier)} by weekend?`,
    `@${channel}'s reel outrun the algorithm past ${fmt(tier)}?`,
  ];
  return templates[seed % templates.length];
};
