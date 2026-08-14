import React from 'react';
import { Animated, StyleSheet, View } from 'react-native';

import { colors } from '../../../theme/colors';
import { GAUGE_ZONES } from '../constants';

interface Props {
  animatedValue: Animated.Value;
  height?: number;
  width?: number;
}

const TRACK_RADIUS = 26;

export function SignalGauge({ animatedValue, height = 300, width = 64 }: Props) {
  const { GRAY_END, GREEN_END, MAX } = GAUGE_ZONES;

  const grayFlex = GRAY_END;
  const greenFlex = GREEN_END - GRAY_END;
  const yellowFlex = MAX - GREEN_END;

  const maskHeight = animatedValue.interpolate({
    inputRange: [0, MAX],
    outputRange: [height, 0],
    extrapolate: 'clamp',
  });

  const indicatorBottom = animatedValue.interpolate({
    inputRange: [0, MAX],
    outputRange: [-10, height - 10],
    extrapolate: 'clamp',
  });

  return (
    <View style={[styles.wrap, { height, width }]}>
      <View style={[styles.track, { height, width, borderRadius: TRACK_RADIUS }]}>
        <View style={styles.zones}>
          <View style={[styles.zone, { flex: grayFlex, backgroundColor: colors.gray }]} />
          <View style={[styles.zone, { flex: greenFlex, backgroundColor: colors.green }]} />
          <View style={[styles.zone, { flex: yellowFlex, backgroundColor: colors.yellow }]} />
        </View>

        <Animated.View
          pointerEvents="none"
          style={[
            styles.mask,
            {
              height: maskHeight,
              borderTopLeftRadius: TRACK_RADIUS,
              borderTopRightRadius: TRACK_RADIUS,
            },
          ]}
        />
      </View>

      <Animated.View pointerEvents="none" style={[styles.indicator, { bottom: indicatorBottom, left: width / 2 - 12 }]}>
        <View style={styles.indicatorDot} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'relative',
    alignItems: 'center',
  },
  track: {
    overflow: 'hidden',
    borderWidth: 5,
    borderColor: colors.outline,
    backgroundColor: colors.gray,
  },
  zones: {
    flex: 1,
    flexDirection: 'column-reverse',
  },
  zone: {
    width: '100%',
  },
  mask: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.background,
    opacity: 0.94,
  },
  indicator: {
    position: 'absolute',
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  indicatorDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.white,
    borderWidth: 4,
    borderColor: colors.outline,
  },
});
