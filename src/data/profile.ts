import type { Format } from './tournaments';

export type PastResult = {
  id: string;
  tournament: string;
  format: Format;
  venue: string;
  city: string;
  daysAgo: number;
  result: string;
  won?: boolean;
};

// The levels a player can pick when editing their profile
export const profileLevels = ['Beginner', 'Improver', 'Intermediate', 'Advanced'];

// Made-up demo player. There are no accounts yet, so everyone sees this same profile.
export const profile = {
  name: 'Alex Morgan',
  level: 'Intermediate',
  homeClub: 'Kingsway Padel Club',
  city: 'Manchester',
  memberSince: 'March 2026',
  played: 24,
  wins: 5,
  podiums: 11, // finished in the top three
  // Tournaments they have signed up for. These are ids from src/data/tournaments.ts
  upcomingIds: ['t1', 't4'],
  recentResults: [
    {
      id: 'r1',
      tournament: 'Twilight Americano',
      format: 'Americano',
      venue: 'Kingsway Padel Club',
      city: 'Manchester',
      daysAgo: 19,
      result: '3rd place',
    },
    {
      id: 'r2',
      tournament: 'Sunday Round Robin',
      format: 'Round Robin',
      venue: 'The Padel Yard',
      city: 'Leeds',
      daysAgo: 33,
      result: 'Winner',
      won: true,
    },
    {
      id: 'r3',
      tournament: 'After Work Americano',
      format: 'Americano',
      venue: 'Canalside Padel',
      city: 'Sheffield',
      daysAgo: 40,
      result: 'Runner-up',
    },
    {
      id: 'r4',
      tournament: 'Midlands Open',
      format: 'Knockout',
      venue: 'Northside Padel',
      city: 'Birmingham',
      daysAgo: 54,
      result: 'Semi-final',
    },
  ] satisfies PastResult[],
};
