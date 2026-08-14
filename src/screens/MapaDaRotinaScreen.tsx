import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Bixiguinha } from '../games/escuta-o-sinal/characters/Bixiguinha';
import { Intestinildo } from '../games/escuta-o-sinal/characters/Intestinildo';
import { RootStackParamList } from '../navigation/RootNavigator';
import { colors } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'MapaDaRotina'>;

export function MapaDaRotinaScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mapa da Rotina</Text>
      <Text style={styles.subtitle}>Escolha um joguinho para começar</Text>

      <Pressable style={styles.node} onPress={() => navigation.navigate('EscutaOSinal')}>
        <View style={styles.nodeCharacters}>
          <Bixiguinha size={56} />
          <Intestinildo size={56} />
        </View>
        <Text style={styles.nodeTitle}>Escuta o Sinal</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    gap: 12,
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.textDark,
  },
  subtitle: {
    fontSize: 15,
    color: colors.textSoft,
    fontWeight: '600',
    marginBottom: 12,
  },
  node: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 4,
    borderColor: colors.outline,
    borderRadius: 26,
    paddingVertical: 20,
    paddingHorizontal: 26,
    gap: 10,
  },
  nodeCharacters: {
    flexDirection: 'row',
    gap: 6,
  },
  nodeTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.textDark,
  },
});
