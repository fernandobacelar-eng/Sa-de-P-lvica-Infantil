import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

import { colors } from '../../../theme/colors';
import { CHARACTER_META } from '../constants';
import { RoundResult } from '../types';
import { StarRow } from './StarRow';

interface Props {
  result: RoundResult;
}

export function FeedbackOverlay({ result }: Props) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(16)).current;

  useEffect(() => {
    opacity.setValue(0);
    translateY.setValue(16);
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 220, useNativeDriver: true }),
      Animated.spring(translateY, { toValue: 0, friction: 6, useNativeDriver: true }),
    ]).start();
  }, [result]);

  const meta = CHARACTER_META[result.character];
  const message = result.message.replace('{name}', meta.name);

  return (
    <View style={styles.backdrop}>
      <Animated.View style={[styles.card, { opacity, transform: [{ translateY }] }]}>
        <StarRow count={result.stars} size={40} />
        <Text style={styles.message}>{message}</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(58,42,34,0.28)',
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 26,
    borderWidth: 4,
    borderColor: colors.outline,
    paddingVertical: 26,
    paddingHorizontal: 28,
    alignItems: 'center',
    gap: 16,
    maxWidth: 300,
  },
  message: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textDark,
    textAlign: 'center',
  },
});
