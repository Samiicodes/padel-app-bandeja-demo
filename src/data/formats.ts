import type { Format } from './tournaments';

// Plain-English explanation of each tournament format, shown on the tournament page.
export const formatGuide: Record<Format, string[]> = {
  Americano: [
    'You play as an individual, not as a pair.',
    'Every round you get a new partner and new opponents.',
    'You earn a point for every game you win. The most points at the end wins.',
  ],
  Knockout: [
    'You play with the same partner all day.',
    'Win a match and you go through to the next round.',
    'Lose and you are out. The last pair standing wins.',
  ],
  'Round Robin': [
    'You play with the same partner all day.',
    'Every pair plays every other pair once.',
    'The pair with the most wins at the end takes the title.',
  ],
};
