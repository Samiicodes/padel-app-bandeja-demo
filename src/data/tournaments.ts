import { nextOccurrence } from '@/lib/format';

export type Format = 'Americano' | 'Knockout' | 'Round Robin';

export type Tournament = {
  id: string;
  name: string;
  format: Format;
  venue: string;
  city: string;
  // Where the map pin goes. The demo clubs are made up, so these are just approximate spots in each city.
  latitude: number;
  longitude: number;
  startsAt: Date;
  price: number; // pounds, per player
  capacity: number; // players
  spotsLeft: number;
  host: string;
  level: string;
  duration: string;
  description: string;
};

// Made-up demo data. Later this will come from a real database.
// Weekdays: 0 = Sunday ... 6 = Saturday
const demoTournaments: Tournament[] = [
  {
    id: 't1',
    name: 'Twilight Americano',
    format: 'Americano',
    venue: 'Kingsway Padel Club',
    city: 'Manchester',
    latitude: 53.417,
    longitude: -2.216,
    startsAt: nextOccurrence(5, '19:00'),
    price: 12,
    capacity: 16,
    spotsLeft: 5,
    host: 'Danny Okafor',
    level: 'All levels',
    duration: '3 hours',
    description:
      'A relaxed Friday evening Americano. You get a new partner every round, so you meet everyone and play plenty of padel. A great way to start the weekend.',
  },
  {
    id: 't2',
    name: 'Winter Cup',
    format: 'Knockout',
    venue: 'Riverside Padel Centre',
    city: 'London',
    latitude: 51.4868,
    longitude: -0.123,
    startsAt: nextOccurrence(6, '10:00'),
    price: 25,
    capacity: 32,
    spotsLeft: 2,
    host: 'Priya Shah',
    level: 'Intermediate and up',
    duration: '6 hours',
    description:
      'Our biggest knockout of the winter. Bring your best partner and fight your way through to the final. Spots are nearly gone.',
  },
  {
    id: 't3',
    name: 'Beginners Social',
    format: 'Americano',
    venue: 'Harbour Padel',
    city: 'Bristol',
    latitude: 51.4505,
    longitude: -2.597,
    startsAt: nextOccurrence(6, '14:00'),
    price: 10,
    capacity: 16,
    spotsLeft: 11,
    host: 'Marcus Reid',
    level: 'Beginner friendly',
    duration: '2 hours',
    description:
      'New to padel? This is the one for you. Friendly, low pressure and a new partner every round, so you will make friends fast.',
  },
  {
    id: 't4',
    name: 'Sunday Round Robin',
    format: 'Round Robin',
    venue: 'The Padel Yard',
    city: 'Leeds',
    latitude: 53.8008,
    longitude: -1.5398,
    startsAt: nextOccurrence(0, '11:00'),
    price: 15,
    capacity: 24,
    spotsLeft: 9,
    host: 'Hannah Doyle',
    level: 'All levels',
    duration: '4 hours',
    description:
      'Play every other pair once and see who comes out on top. Relaxed, friendly and a good mix of abilities.',
  },
  {
    id: 't5',
    name: 'Midlands Open',
    format: 'Knockout',
    venue: 'Northside Padel',
    city: 'Birmingham',
    latitude: 52.5062,
    longitude: -1.8981,
    startsAt: nextOccurrence(0, '09:30', 1),
    price: 20,
    capacity: 32,
    spotsLeft: 14,
    host: 'Callum Rennie',
    level: 'Intermediate and up',
    duration: '6 hours',
    description:
      'The Midlands knockout. Bring a partner, win your matches and go all the way to the final.',
  },
  {
    id: 't6',
    name: 'After Work Americano',
    format: 'Americano',
    venue: 'Canalside Padel',
    city: 'Sheffield',
    latitude: 53.3874,
    longitude: -1.464,
    startsAt: nextOccurrence(4, '18:30', 1),
    price: 12,
    capacity: 16,
    spotsLeft: 3,
    host: 'Jess Whitaker',
    level: 'All levels',
    duration: '2.5 hours',
    description:
      'Finish work, grab your racket and play. A quick, sociable Americano that fits neatly into a weeknight.',
  },
];

// Soonest first
export const tournaments = [...demoTournaments].sort(
  (a, b) => a.startsAt.getTime() - b.startsAt.getTime(),
);

export const findTournament = (id: string | undefined) =>
  tournaments.find((t) => t.id === id);
