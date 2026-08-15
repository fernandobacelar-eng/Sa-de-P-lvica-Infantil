import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../../../theme/colors';
import { CHARACTER_META } from '../constants';
import { CharacterId } from '../types';
import { Bixiguinha } from '../characters/Bixiguinha';
import { Intestinildo } from '../characters/Intestinildo';

interface Props {
  character: CharacterId;
  isActive: boolean;
  nudgeSignal: number;
  celebrate: boolean;
  onPress: (character: CharacterId) => void;
}

export function CharacterButton({ character, isActive, nudgeSignal, celebrate, onPress }: Props) {
  const bounce = useRef(new Animated.Value(1)).current;
  const shake = useRef(new Animated.Value(0)).current;
  const meta = CHARACTER_META[character];

  useEffect(() => {
    if (!isActive) return;
    Animated.loop(
      Animated.sequence([
        Animated.timing(bounce, { toValue: 1.06, duration: 650, useNativeDriver: true }),
        Animated.timing(bounce, { toValue: 1, duration: 650, useNativeDriver: true }),
      ])
    ).start();
    return () => bounce.stopAnimation(() => bounce.setValue(1));
  }, [isActive, bounce]);

  useEffect(() => {
    if (nudgeSignal === 0 || !isActive) return;
    Animated.sequence([
      Animated.timing(shake, { toValue: 1, duration: 70, useNativeDriver: true }),
      Animated.timing(shake, { toValue: -1, duration: 70, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 1, duration: 70, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 0, duration: 70, useNativeDriver: true }),
    ]).start();
  }, [nudgeSignal, isActive, shake]);

  useEffect(() => {
    if (!celebrate) return;
    Animated.sequence([
      Animated.timing(bounce, { toValue: 1.25, duration: 220, useNativeDriver: true }),
      Animated.spring(bounce, { toValue: 1, friction: 3.5, useNativeDriver: true }),
    ]).start();
  }, [celebrate, bounce]);

  const translateX = shake.interpolate({ inputRange: [-1, 1], outputRange: [-10, 10] });

  return (
    <Pressable onPress={() => onPress(character)} hitSlop={12} style={styles.pressable}>
      <Animated.View style={{ transform: [{ scale: bounce }, { translateX }] }}>
        <View style={[styles.card, isActive && styles.cardActive]}>
          {character === 'bixiguinha' ? (
            <Bixiguinha size={104} pose={celebrate ? 'feliz' : 'esperando'} dimmed={!isActive} />
          ) : (
            <Intestinildo size={104} pose={celebrate ? 'feliz' : 'esperando'} dimmed={!isActive} />
          )}
        </View>
      </Animated.View>
      <Text style={[styles.name, isActive && styles.nameActive]}>{meta.name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    alignItems: 'center',
    gap: 6,
  },
  card: {
    padding: 8,
    borderRadius: 24,
    borderWidth: 3,
    borderColor: 'transparent',
  },
  cardActive: {
    backgroundColor: colors.card,
    borderColor: colors.yellow,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textSoft,
  },
  nameActive: {
    color: colors.textDark,
  },
});
