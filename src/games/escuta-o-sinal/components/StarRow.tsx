import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { colors } from '../../../theme/colors';

const STAR_D =
  'M12 1 L15.1 8.1 L23 8.9 L17 14.2 L18.8 22 L12 17.9 L5.2 22 L7 14.2 L1 8.9 L8.9 8.1 Z';

function Star({ filled, size = 34 }: { filled: boolean; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d={STAR_D}
        fill={filled ? colors.starGold : colors.starEmpty}
        stroke={colors.outline}
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

interface Props {
  count: number;
  max?: number;
  size?: number;
  animate?: boolean;
}

export function StarRow({ count, max = 3, size = 34 }: Props) {
  const scales = useRef(Array.from({ length: max }, () => new Animated.Value(0.4))).current;

  useEffect(() => {
    scales.forEach((s, i) => {
      s.setValue(0.4);
      Animated.spring(s, {
        toValue: 1,
        friction: 4,
        tension: 90,
        delay: i * 140,
        useNativeDriver: true,
      }).start();
    });
  }, [count]);

  return (
    <View style={styles.row}>
      {Array.from({ length: max }).map((_, i) => (
        <Animated.View key={i} style={{ transform: [{ scale: scales[i] }] }}>
          <Star filled={i < count} size={size} />
        </Animated.View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 6,
  },
});
