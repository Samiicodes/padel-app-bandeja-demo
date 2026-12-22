import type { Format } from './tournaments';

export type MatchStatus = 'live' | 'finished';

// How the player's own name is shown in a match. It doesn't change when they edit their profile.
export const YOU = 'You';

export type Match = {
  id: string;
  status: MatchStatus;
  tournament: string;
  round: string;
  format: Format;
  venue: string;
  city: string;
  court: string;
  // Two teams, each a pair of players
  teams: [string[], string[]];
  // Live: minutes played so far. Finished: minutes since it ended.
  // Times are relative so the demo always looks right, whenever it is opened.
  minutes: number;
  // Knockout and Round Robin are played in sets of games, as [team 1 games, team 2 games] per set.
  sets?: [number, number][];
  // Americano is played to a points target instead
  points?: [number, number];
  pointsTarget?: number;
  // Which team won (finished matches only)
  winner?: 0 | 1;
  // Which team is the player on. In this demo it is always the first one.
  mine?: 0 | 1;
};

// The match being played right now. The score is typed in on the Matches page, this is the rest.
export const activeMatchInfo = {
  tournament: 'Winter Warm-up',
  round: 'Quarter-final 3',
  format: 'Knockout' as const,
  venue: 'Kingsway Padel Club',
  city: 'Manchester',
  court: 'Court 1',
  teams: [[YOU, 'Nadia B.'], ['Josh E.', 'Zara H.']] as [string[], string[]],
};

// The player's match history. Made-up demo data. Later it will come from a real database.
// It lines up with the results on the profile page (src/data/profile.ts).
export const matchHistory: Match[] = [
  {
    id: 'h1',
    status: 'finished',
    tournament: 'Twilight Americano',
    round: 'Round 6',
    format: 'Americano',
    venue: 'Kingsway Padel Club',
    city: 'Manchester',
    court: 'Court 2',
    teams: [[YOU, 'Ellie M.'], ['Mo R.', 'Sam P.']],
    minutes: 19 * 1440,
    points: [24, 21],
    pointsTarget: 24,
    winner: 0,
    mine: 0,
  },
  {
    id: 'h2',
    status: 'finished',
    tournament: 'Twilight Americano',
    round: 'Round 5',
    format: 'Americano',
    venue: 'Kingsway Padel Club',
    city: 'Manchester',
    court: 'Court 1',
    teams: [[YOU, 'Luca B.'], ['Kai R.', 'Freya P.']],
    minutes: 19 * 1440 + 50,
    points: [17, 24],
    pointsTarget: 24,
    winner: 1,
    mine: 0,
  },
  {
    id: 'h3',
    status: 'finished',
    tournament: 'Sunday Round Robin',
    round: 'Match 7 of 7',
    format: 'Round Robin',
    venue: 'The Padel Yard',
    city: 'Leeds',
    court: 'Court 3',
    teams: [[YOU, 'Maya T.'], ['Theo K.', 'Amira Y.']],
    minutes: 33 * 1440,
    sets: [[6, 4], [6, 3]],
    winner: 0,
    mine: 0,
  },
  {
    id: 'h4',
    status: 'finished',
    tournament: 'Sunday Round Robin',
    round: 'Match 5 of 7',
    format: 'Round Robin',
    venue: 'The Padel Yard',
    city: 'Leeds',
    court: 'Court 1',
    teams: [[YOU, 'Maya T.'], ['Ben C.', 'Sofia L.']],
    minutes: 33 * 1440 + 130,
    sets: [[7, 5], [6, 4]],
    winner: 0,
    mine: 0,
  },
  {
    id: 'h5',
    status: 'finished',
    tournament: 'After Work Americano',
    round: 'Round 4',
    format: 'Americano',
    venue: 'Canalside Padel',
    city: 'Sheffield',
    court: 'Court 1',
    teams: [[YOU, 'Anya N.'], ['Liam O.', 'Chloe W.']],
    minutes: 40 * 1440,
    points: [19, 24],
    pointsTarget: 24,
    winner: 1,
    mine: 0,
  },
  {
    id: 'h6',
    status: 'finished',
    tournament: 'Midlands Open',
    round: 'Semi-final',
    format: 'Knockout',
    venue: 'Northside Padel',
    city: 'Birmingham',
    court: 'Court 2',
    teams: [[YOU, 'Jordan W.'], ['Dan F.', 'Holly J.']],
    minutes: 54 * 1440,
    sets: [[4, 6], [6, 7]],
    winner: 1,
    mine: 0,
  },
];
