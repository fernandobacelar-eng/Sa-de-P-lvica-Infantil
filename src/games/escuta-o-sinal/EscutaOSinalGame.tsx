import React from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native';

import { colors } from '../../theme/colors';
import { CharacterButton } from './components/CharacterButton';
import { FeedbackOverlay } from './components/FeedbackOverlay';
import { IntroScreen } from './components/IntroScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { RoundHUD } from './components/RoundHUD';
import { SignalGauge } from './components/SignalGauge';
import { useEscutaOSinalGame } from './useEscutaOSinalGame';

interface Props {
  onExit?: () => void;
}

export function EscutaOSinalGame({ onExit }: Props) {
  const game = useEscutaOSinalGame();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {game.phase === 'intro' && <IntroScreen onStart={game.start} />}

        {(game.phase === 'filling' || game.phase === 'feedback') && (
          <View style={styles.playArea}>
            <RoundHUD roundIndex={game.roundIndex} totalRounds={game.totalRounds} totalStars={game.totalStars} />

            <View style={styles.gaugeRow}>
              <SignalGauge animatedValue={game.gaugeAnim} />
            </View>

            <View style={styles.charactersRow}>
              <CharacterButton
                character="bixiguinha"
                isActive={game.activeCharacter === 'bixiguinha' && game.phase === 'filling'}
                nudgeSignal={game.nudgeSignal}
                celebrate={game.phase === 'feedback' && game.lastResult?.character === 'bixiguinha'}
                onPress={game.handleCharacterTap}
              />
              <CharacterButton
                character="intestinildo"
                isActive={game.activeCharacter === 'intestinildo' && game.phase === 'filling'}
                nudgeSignal={game.nudgeSignal}
                celebrate={game.phase === 'feedback' && game.lastResult?.character === 'intestinildo'}
                onPress={game.handleCharacterTap}
              />
            </View>

            {game.phase === 'feedback' && game.lastResult && <FeedbackOverlay result={game.lastResult} />}
          </View>
        )}

        {game.phase === 'results' && (
          <ResultsScreen
            totalStars={game.totalStars}
            maxStars={game.maxStars}
            roundHistory={game.roundHistory}
            onReplay={game.reset}
            onExit={onExit}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  playArea: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    justifyContent: 'space-between',
    paddingBottom: 28,
  },
  gaugeRow: {
    flex: 1,
    justifyContent: 'center',
  },
  charactersRow: {
    flexDirection: 'row',
    gap: 28,
    marginTop: 12,
  },
});
