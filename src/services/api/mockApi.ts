import { leaderboard, markets, me, notifications, positions } from '@/services/mocks/data';

const wait = (ms = 450) => new Promise((r) => setTimeout(r, ms));

export const api = {
  async auth() { await wait(); return { token: 'mock-token', user: me }; },
  async getHomeFeed() { await wait(); return markets; },
  async getMarket(id: string) { await wait(); return markets.find((m) => m.id === id) ?? markets[0]; },
  async getCategory(category: string) { await wait(); return markets.filter((m) => m.category === category); },
  async getPortfolio() { await wait(); return positions; },
  async getLeaderboard() { await wait(); return leaderboard; },
  async getNotifications() { await wait(300); return notifications; },
  async search(term: string) {
    await wait(220);
    const q = term.toLowerCase();
    return markets.filter((m) => m.title.toLowerCase().includes(q)).slice(0, 8).map((m) => ({ id: m.id, type: 'market' as const, label: m.title }));
  }
};
