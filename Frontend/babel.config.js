const moduleResolver = require('babel-plugin-module-resolver').default;

module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo', 'nativewind/babel'],
    plugins: [
      [moduleResolver, { root: ['./'], alias: { '@': './src' } }],
      'react-native-reanimated/plugin'
    ],
  };
};
