import * as React from 'react';
import { View } from 'react-native';

type Props = { videoId: string; active: boolean; width: number; height: number };

export const ShortsPlayer = ({ videoId, active, width, height }: Props) => {
  const src = `https://www.youtube.com/embed/${videoId}?autoplay=${active ? 1 : 0}&mute=1&controls=0&modestbranding=1&playsinline=1&rel=0&loop=1&playlist=${videoId}`;
  return (
    <View style={{ width, height, backgroundColor: '#000' }}>
      {(() => {
        const Iframe = 'iframe' as unknown as React.ComponentType<Record<string, unknown>>;
        return (
          <Iframe
            key={`${videoId}-${active ? 'on' : 'off'}`}
            src={src}
            width={width}
            height={height}
            frameBorder={0}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            style={{ border: 0, pointerEvents: 'none' }}
          />
        );
      })()}
    </View>
  );
};
