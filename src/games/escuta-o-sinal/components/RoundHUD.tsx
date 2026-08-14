import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../../../theme/colors';

interface Props {
  roundIndex: number;
  totalRounds: number;
  totalStars: number;
}

export function RoundHUD({ roundIndex, totalRounds, totalStars }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.roundText}>
        Rodada {roundIndex + 1} de {totalRounds}
      </Text>
      <View style={styles.starsPill}>
        <Text style={styles.starsText}>⭐ {totalStars}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 6,
  },
  roundText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textSoft,
  },
  starsPill: {
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: colors.outline,
    borderRadius: 16,
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  starsText: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.textDark,
  },
});
