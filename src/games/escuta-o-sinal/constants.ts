import { CharacterId, Zone } from './types';

export const GAUGE_ZONES = {
  GRAY_END: 40,
  GREEN_END: 78,
  MAX: 100,
};

export const ROUND_DURATION_MS = {
  MIN: 10000,
  MAX: 15000,
};

export const ROUNDS_PER_SESSION = {
  MIN: 6,
  MAX: 8,
};

export const FEEDBACK_DISPLAY_MS = 2600;
export const NUDGE_DISPLAY_MS = 900;

export const CHARACTER_META: Record<
  CharacterId,
  { name: string; signalLabel: string }
> = {
  bixiguinha: {
    name: 'Bixiguinha',
    signalLabel: 'vontade de xixi',
  },
  intestinildo: {
    name: 'Intestinildo',
    signalLabel: 'vontade de cocô',
  },
};

type MessageBucket = 'gray1' | 'gray2' | 'green' | 'yellow2' | 'yellow1';

export const STAR_MESSAGES: Record<MessageBucket, string[]> = {
  gray1: [
    'Quase! Espera o verde aparecer que {name} fica super feliz.',
    'Calma, o sinal ainda está começando. Vamos esperar mais um pouquinho?',
  ],
  gray2: [
    'Boa! Foi cedo, mas você já está aprendendo a escutar {name}.',
    'Quase lá! Mais um pouquinho e você acerta o verde certinho.',
  ],
  green: [
    'Isso aí! Você ouviu {name} na hora certa!',
    'Perfeito! Esse foi o momento ideal!',
    'Uhuul! Você escutou o sinal certinho!',
  ],
  yellow2: [
    'Boa! Você esperou bastante. Da próxima vez pode responder um pouquinho antes.',
    'Você ouviu {name}! Só não deixa o sinal esperar tanto da próxima vez.',
  ],
  yellow1: [
    'Você escutou {name}! Da próxima vez, tenta responder assim que ver o verde.',
    'Ufa, chegou bem no finalzinho! Vamos tentar ouvir um pouquinho mais cedo?',
  ],
};

export const ZONE_HINT: Record<Zone, string> = {
  gray: 'ainda não, calma',
  green: 'hora certa!',
  yellow: 'não demora mais que isso',
};
