import * as SecureStore from 'expo-secure-store';

const WALLET_KEY = 'hp_wallet_address';
const BASE58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';

export const generateSolanaAddress = (): string => {
  let addr = '';
  for (let i = 0; i < 44; i++) {
    addr += BASE58[Math.floor(Math.random() * BASE58.length)];
  }
  return addr;
};

export const isValidSolanaAddress = (addr: string): boolean => {
  if (addr.length < 32 || addr.length > 44) return false;
  return [...addr].every((ch) => BASE58.includes(ch));
};

export const shortAddress = (addr: string): string =>
  addr.length <= 12 ? addr : `${addr.slice(0, 6)}...${addr.slice(-5)}`;

export const loadWalletAddress = async (): Promise<string | null> => {
  try {
    return await SecureStore.getItemAsync(WALLET_KEY);
  } catch {
    return null;
  }
};

export const saveWalletAddress = async (addr: string): Promise<void> => {
  await SecureStore.setItemAsync(WALLET_KEY, addr);
};

export const clearWalletAddress = async (): Promise<void> => {
  await SecureStore.deleteItemAsync(WALLET_KEY);
};
