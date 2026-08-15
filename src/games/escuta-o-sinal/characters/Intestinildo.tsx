import React from 'react';
import { Image, View } from 'react-native';

interface Props {
  size?: number;
  pose?: 'esperando' | 'feliz';
  dimmed?: boolean;
}

const SOURCES = {
  esperando: require('../../../../assets/characters/intestinildo-esperando.png'),
  feliz: require('../../../../assets/characters/intestinildo-feliz.png'),
};

export function Intestinildo({ size = 140, pose = 'esperando', dimmed = false }: Props) {
  return (
    <View style={{ width: size, height: size, opacity: dimmed ? 0.45 : 1 }}>
      <Image source={SOURCES[pose]} resizeMode="contain" style={{ width: '100%', height: '100%' }} />
    </View>
  );
}
