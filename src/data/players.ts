import type { Tournament } from './tournaments';

// Made-up players, used to fill the "who's playing" list.
const names = [
  'Chris A.', 'Nadia B.', 'Tom H.', 'Aisha K.', 'Ellie M.', 'Luca B.', 'Mo R.', 'Sam P.',
  'Jordan W.', 'Anya N.', 'Ben C.', 'Sofia L.', 'Dan F.', 'Maya T.', 'Josh E.', 'Zara H.',
  'Ollie G.', 'Holly J.', 'Ravi S.', 'Emma D.', 'Liam O.', 'Chloe W.', 'Kai R.', 'Freya P.',
  'Noah B.', 'Isla M.', 'Theo K.', 'Amira Y.', 'Jack S.', 'Leah C.', 'Finn D.', 'Grace N.',
];

// The players signed up so far. The same tournament always gets the same list.
export function playersFor(tournament: Tournament): string[] {
  const joined = tournament.capacity - tournament.spotsLeft;
  const start = (tournament.id.charCodeAt(tournament.id.length - 1) * 5) % names.length;
  return Array.from({ length: joined }, (_, i) => names[(start + i) % names.length]);
}
