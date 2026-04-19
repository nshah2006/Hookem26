import { View } from 'react-native';
import { WebView } from 'react-native-webview';

type Props = { videoId: string; active: boolean; width: number; height: number };

const html = (videoId: string, active: boolean) => `
<!DOCTYPE html><html><head>
<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no"/>
<style>html,body,.yt{margin:0;padding:0;height:100%;width:100%;background:#000;overflow:hidden;}
iframe{border:0;width:100%;height:100%;pointer-events:none;}</style>
</head><body><div class="yt">
<iframe src="https://www.youtube.com/embed/${videoId}?autoplay=${active ? 1 : 0}&mute=1&controls=0&modestbranding=1&playsinline=1&rel=0&loop=1&playlist=${videoId}"
allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
</div></body></html>`;

export const ShortsPlayer = ({ videoId, active, width, height }: Props) => (
  <View style={{ width, height, backgroundColor: '#000' }}>
    <WebView
      key={`${videoId}-${active ? 'on' : 'off'}`}
      originWhitelist={['*']}
      source={{ html: html(videoId, active) }}
      allowsInlineMediaPlayback
      mediaPlaybackRequiresUserAction={false}
      javaScriptEnabled
      domStorageEnabled
      scrollEnabled={false}
      style={{ backgroundColor: '#000' }}
    />
  </View>
);
