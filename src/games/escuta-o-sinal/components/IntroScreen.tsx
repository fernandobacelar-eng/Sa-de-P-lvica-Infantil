import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../../../theme/colors';
import { Bixiguinha } from '../characters/Bixiguinha';
import { Intestinildo } from '../characters/Intestinildo';

interface Props {
  onStart: () => void;
}

export function IntroScreen({ onStart }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Escuta o Sinal</Text>

      <View style={styles.charactersRow}>
        <Bixiguinha size={92} />
        <Intestinildo size={92} />
      </View>

      <Text style={styles.paragraph}>Seu corpo manda sinais!</Text>
      <Text style={styles.paragraph}>Vamos aprender a escutar?</Text>

      <View style={styles.hintCard}>
        <View style={styles.hintRow}>
          <View style={[styles.dot, { backgroundColor: colors.gray }]} />
          <Text style={styles.hintText}>Calma, ainda não</Text>
        </View>
        <View style={styles.hintRow}>
          <View style={[styles.dot, { backgroundColor: colors.green }]} />
          <Text style={styles.hintText}>Verde: hora certa!</Text>
        </View>
        <View style={styles.hintRow}>
          <View style={[styles.dot, { backgroundColor: colors.yellow }]} />
          <Text style={styles.hintText}>Não demora muito</Text>
        </View>
      </View>

      <Pressable style={styles.button} onPress={onStart}>
        <Text style={styles.buttonText}>Vamos começar!</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    gap: 14,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: colors.textDark,
    marginBottom: 4,
  },
  charactersRow: {
    flexDirection: 'row',
    gap: 18,
    marginBottom: 6,
  },
  paragraph: {
    fontSize: 20,
    color: colors.textDark,
    textAlign: 'center',
    fontWeight: '600',
  },
  hintCard: {
    backgroundColor: colors.card,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: colors.outline,
    paddingVertical: 16,
    paddingHorizontal: 22,
    gap: 10,
    marginTop: 10,
    marginBottom: 10,
    width: '100%',
  },
  hintRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 3,
    borderColor: colors.outline,
  },
  hintText: {
    fontSize: 16,
    color: colors.textDark,
    fontWeight: '600',
  },
  button: {
    backgroundColor: colors.coral,
    borderWidth: 4,
    borderColor: colors.outline,
    borderRadius: 30,
    paddingVertical: 16,
    paddingHorizontal: 40,
  },
  buttonText: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.white,
  },
});
