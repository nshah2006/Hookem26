module.exports = {
  presets: [require('nativewind/preset')],
  content: ['./App.tsx', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0D0E1A',
        card: '#111220',
        cardalt: '#16172A',
        muted: '#5B6380',
        mutedlight: '#8892B0',
        accent: '#2C5FE4',
        accent2: '#F5C518',
        accentred: '#E84040',
        border: '#1A1D2E',
        borderlight: '#232640',
        success: '#10B981',
        danger: '#E84040',
        warning: '#F5C518',
        fintok: '#4169FF',
        beauty: '#FF69B4',
        sports: '#22C55E',
        chaos: '#FF8C00',
      },
      fontFamily: {
        'dm': ['DMSans_400Regular'],
        'dm-medium': ['DMSans_500Medium'],
        'dm-semibold': ['DMSans_600SemiBold'],
        'dm-bold': ['DMSans_700Bold'],
        'dm-black': ['DMSans_900Black'],
      }
    }
  },
  plugins: []
};
