import type { Format } from './tournaments';

export type Winner = {
  id: string;
  tournament: string;
  format: Format;
  venue: string;
  city: string;
  daysAgo: number;
  winners: string[]; // one name for an Americano, two for a pair
  result: string;
};

// Made-up demo data. Later this will come from real tournament results.
export const recentWinners: Winner[] = [
  {
    id: 'w1',
    tournament: 'Winter Cup',
    format: 'Knockout',
    venue: 'Riverside Padel Centre',
    city: 'London',
    daysAgo: 3,
    winners: ['Tom H.', 'Aisha K.'],
    result: 'Final won 6-3, 7-5',
  },
  {
    id: 'w2',
    tournament: 'Twilight Americano',
    format: 'Americano',
    venue: 'Kingsway Padel Club',
    city: 'Manchester',
    daysAgo: 5,
    winners: ['Ellie M.'],
    result: '142 points',
  },
  {
    id: 'w3',
    tournament: 'Sunday Round Robin',
    format: 'Round Robin',
    venue: 'The Padel Yard',
    city: 'Leeds',
    daysAgo: 8,
    winners: ['Luca B.', 'Mo R.'],
    result: '7 wins from 7',
  },
  {
    id: 'w4',
    tournament: 'Midlands Open',
    format: 'Knockout',
    venue: 'Northside Padel',
    city: 'Birmingham',
    daysAgo: 12,
    winners: ['Sam P.', 'Jordan W.'],
    result: 'Final won 6-4, 3-6, 10-7',
  },
];
