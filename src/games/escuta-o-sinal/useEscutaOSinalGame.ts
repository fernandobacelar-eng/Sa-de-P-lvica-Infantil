import { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Easing } from 'react-native';

import { FEEDBACK_DISPLAY_MS, GAUGE_ZONES, ROUNDS_PER_SESSION, ROUND_DURATION_MS, STAR_MESSAGES } from './constants';
import { CharacterId, GamePhase, RoundHistoryEntry, RoundResult, StarCount, Zone } from './types';
import { pickRandomCharacter, pickRandomMessage, randomInt } from './utils';

function computeResult(character: CharacterId, value: number): RoundResult {
  const { GRAY_END, GREEN_END } = GAUGE_ZONES;
  let zone: Zone;
  let stars: StarCount;
  let bucket: keyof typeof STAR_MESSAGES;

  if (value < GRAY_END) {
    zone = 'gray';
    const closeToGreen = value >= GRAY_END * 0.55;
    stars = closeToGreen ? 2 : 1;
    bucket = closeToGreen ? 'gray2' : 'gray1';
  } else if (value <= GREEN_END) {
    zone = 'green';
    stars = 3;
    bucket = 'green';
  } else {
    zone = 'yellow';
    const yellowSpan = 100 - GREEN_END;
    const pos = (value - GREEN_END) / yellowSpan;
    const closeToGreen = pos <= 0.55;
    stars = closeToGreen ? 2 : 1;
    bucket = closeToGreen ? 'yellow2' : 'yellow1';
  }

  const message = pickRandomMessage(STAR_MESSAGES[bucket]);

  return { character, zone, stars, message };
}

export function useEscutaOSinalGame() {
  const [phase, setPhase] = useState<GamePhase>('intro');
  const [totalRounds] = useState(() => randomInt(ROUNDS_PER_SESSION.MIN, ROUNDS_PER_SESSION.MAX));
  const [roundIndex, setRoundIndex] = useState(0);
  const [activeCharacter, setActiveCharacter] = useState<CharacterId>('bixiguinha');
  const [lastResult, setLastResult] = useState<RoundResult | null>(null);
  const [roundHistory, setRoundHistory] = useState<RoundHistoryEntry[]>([]);
  const [nudgeSignal, setNudgeSignal] = useState(0);

  const gaugeAnim = useRef(new Animated.Value(0)).current;
  const latestValueRef = useRef(0);
  const recentCharactersRef = useRef<CharacterId[]>([]);
  const feedbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const id = gaugeAnim.addListener(({ value }) => {
      latestValueRef.current = value;
    });
    return () => {
      gaugeAnim.removeListener(id);
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    };
  }, [gaugeAnim]);

  const runFillAnimation = useCallback(() => {
    gaugeAnim.setValue(0);
    latestValueRef.current = 0;
    const duration = randomInt(ROUND_DURATION_MS.MIN, ROUND_DURATION_MS.MAX);
    Animated.timing(gaugeAnim, {
      toValue: GAUGE_ZONES.MAX,
      duration,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start();
  }, [gaugeAnim]);

  const startRound = useCallback(
    (index: number) => {
      const next = pickRandomCharacter(recentCharactersRef.current);
      recentCharactersRef.current = [recentCharactersRef.current[1], next].filter(Boolean) as CharacterId[];
      setActiveCharacter(next);
      setRoundIndex(index);
      setPhase('filling');
      runFillAnimation();
    },
    [runFillAnimation]
  );

  const start = useCallback(() => {
    setRoundHistory([]);
    setLastResult(null);
    recentCharactersRef.current = [];
    startRound(0);
  }, [startRound]);

  const handleCharacterTap = useCallback(
    (character: CharacterId) => {
      if (phase !== 'filling') return;

      if (character !== activeCharacter) {
        setNudgeSignal((n) => n + 1);
        return;
      }

      gaugeAnim.stopAnimation();
      const value = latestValueRef.current;
      const result = computeResult(character, value);

      setLastResult(result);
      setRoundHistory((prev) => [...prev, { character: result.character, stars: result.stars }]);
      setPhase('feedback');

      feedbackTimerRef.current = setTimeout(() => {
        const nextIndex = roundIndex + 1;
        if (nextIndex >= totalRounds) {
          setPhase('results');
        } else {
          startRound(nextIndex);
        }
      }, FEEDBACK_DISPLAY_MS);
    },
    [phase, activeCharacter, gaugeAnim, roundIndex, totalRounds, startRound]
  );

  const reset = useCallback(() => {
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    gaugeAnim.stopAnimation();
    gaugeAnim.setValue(0);
    setPhase('intro');
    setRoundIndex(0);
    setRoundHistory([]);
    setLastResult(null);
  }, [gaugeAnim]);

  const totalStars = roundHistory.reduce((sum, r) => sum + r.stars, 0);
  const maxStars = totalRounds * 3;

  return {
    phase,
    totalRounds,
    roundIndex,
    activeCharacter,
    lastResult,
    roundHistory,
    totalStars,
    maxStars,
    gaugeAnim,
    nudgeSignal,
    start,
    handleCharacterTap,
    reset,
  };
}
