import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../../../theme/colors';
import { Bixiguinha } from '../characters/Bixiguinha';
import { Intestinildo } from '../characters/Intestinildo';
import { RoundHistoryEntry } from '../types';
import { Badge } from './Badge';

interface Props {
  totalStars: number;
  maxStars: number;
  roundHistory: RoundHistoryEntry[];
  onReplay: () => void;
  onExit?: () => void;
}

function badgeTitle(ratio: number): string {
  if (ratio >= 0.75) return 'Craque do Sinal';
  if (ratio >= 0.45) return 'Ouvido Atento';
  return 'Aprendiz do Sinal';
}

export function ResultsScreen({ totalStars, maxStars, roundHistory, onReplay, onExit }: Props) {
  const ratio = maxStars > 0 ? totalStars / maxStars : 0;

  return (
    <View style={styles.container}>
      <View style={styles.charactersRow}>
        <Bixiguinha size={90} pose="feliz" />
        <Intestinildo size={90} pose="feliz" />
      </View>

      <Text style={styles.title}>Vocês escutaram o corpo!</Text>

      <View style={styles.scoreRow}>
        <Text style={styles.scoreEmoji}>⭐</Text>
        <Text style={styles.scoreNumber}>{totalStars}</Text>
        <Text style={styles.scoreOutOf}>de {maxStars}</Text>
      </View>

      <Text style={styles.subtitle}>estrelinhas nesta sessão</Text>

      <View style={styles.badgeCard}>
        <Badge size={96} />
        <Text style={styles.badgeTitle}>{badgeTitle(ratio)}</Text>
        <Text style={styles.badgeSubtitle}>Selo desbloqueado!</Text>
      </View>

      <View style={styles.roundsRow}>
        {roundHistory.map((entry, i) => (
          <View key={i} style={styles.roundChip}>
            <Text style={styles.roundChipEmoji}>{entry.character === 'bixiguinha' ? '💧' : '🌰'}</Text>
            <Text style={styles.roundChipStars}>{'⭐'.repeat(entry.stars)}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.message}>
        Bixiguinha e Intestinildo ficaram muito orgulhosos de você hoje!
      </Text>

      <Pressable style={styles.button} onPress={onReplay}>
        <Text style={styles.buttonText}>Jogar de novo</Text>
      </Pressable>

      {onExit ? (
        <Pressable style={styles.secondaryButton} onPress={onExit}>
          <Text style={styles.secondaryButtonText}>Voltar ao mapa</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 10,
  },
  charactersRow: {
    flexDirection: 'row',
    gap: 14,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.textDark,
    textAlign: 'center',
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
  },
  scoreEmoji: {
    fontSize: 30,
  },
  scoreNumber: {
    fontSize: 34,
    fontWeight: '800',
    color: colors.textDark,
    lineHeight: 36,
  },
  scoreOutOf: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textSoft,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 15,
    color: colors.textSoft,
    fontWeight: '600',
  },
  badgeCard: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 3,
    borderColor: colors.outline,
    borderRadius: 22,
    paddingVertical: 14,
    paddingHorizontal: 24,
    marginVertical: 8,
    gap: 2,
  },
  badgeTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.textDark,
    marginTop: 4,
  },
  badgeSubtitle: {
    fontSize: 13,
    color: colors.textSoft,
    fontWeight: '600',
  },
  roundsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 6,
  },
  roundChip: {
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: colors.outline,
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  roundChipEmoji: {
    fontSize: 14,
  },
  roundChipStars: {
    fontSize: 10,
  },
  message: {
    fontSize: 15,
    color: colors.textDark,
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: 6,
    maxWidth: 280,
  },
  button: {
    backgroundColor: colors.coral,
    borderWidth: 4,
    borderColor: colors.outline,
    borderRadius: 30,
    paddingVertical: 14,
    paddingHorizontal: 36,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.white,
  },
  secondaryButton: {
    marginTop: 4,
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textSoft,
    textDecorationLine: 'underline',
  },
});
