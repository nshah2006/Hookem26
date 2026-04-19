module.exports = {
  presets: [require('nativewind/preset')],
  content: ['./App.tsx', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#09090B',
        card: '#141419',
        muted: '#A1A1AA',
        accent: '#7C3AED',
        accent2: '#22D3EE',
        success: '#10B981',
        danger: '#F43F5E',
        warning: '#F59E0B'
      }
    }
  },
  plugins: []
};
