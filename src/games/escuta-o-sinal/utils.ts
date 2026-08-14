import { CharacterId } from './types';

export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function pickRandomCharacter(
  recentTwo: CharacterId[]
): CharacterId {
  const all: CharacterId[] = ['bixiguinha', 'intestinildo'];
  const forcedSwitch = recentTwo.length === 2 && recentTwo[0] === recentTwo[1];

  if (forcedSwitch) {
    return all.find((c) => c !== recentTwo[0]) as CharacterId;
  }

  return all[randomInt(0, 1)];
}

export function pickRandomMessage(list: string[]): string {
  return list[randomInt(0, list.length - 1)];
}
