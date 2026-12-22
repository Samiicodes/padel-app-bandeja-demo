export type PostComment = { author: string; text: string };

export type Post = {
  id: string;
  author: string;
  // True for the friends who run the tournaments. They get a HOST tag.
  isHost?: boolean;
  hoursAgo: number;
  kind: 'highlight' | 'chat';
  text: string;
  // A tournament this post is about. This is an id from src/data/tournaments.ts
  tournamentId?: string;
  // Highlights show a clip. There is no real video yet, so it is a drawn placeholder.
  clip?: { duration: string; look: number };
  likes: number;
  comments: PostComment[];
};

// Made-up demo posts. Later these will come from a real database. The winners match the
// "Recent winners" on the home page (src/data/winners.ts), so the demo tells one story.
const posts: Post[] = [
  {
    id: 'p1',
    author: 'Danny Okafor',
    isHost: true,
    hoursAgo: 2,
    kind: 'chat',
    text: 'Reminder: Twilight Americano is this Friday at 7pm. Five spots left. Bring a water bottle, we have plenty of balls. Cannot wait to see you all there!',
    tournamentId: 't1',
    likes: 18,
    comments: [
      { author: 'Chloe W.', text: 'Already signed up, see you there!' },
      { author: 'Kai R.', text: 'Is it fine for a complete beginner?' },
      { author: 'Danny Okafor', text: 'Absolutely Kai, everyone rotates partners so you will be fine.' },
    ],
  },
  {
    id: 'p2',
    author: 'Ellie M.',
    hoursAgo: 120,
    kind: 'highlight',
    text: 'The bandeja that sealed the final game. What a night! 🔥',
    tournamentId: 't1',
    clip: { duration: '0:18', look: 0 },
    likes: 42,
    comments: [
      { author: 'Luca B.', text: 'That was filthy 😮' },
      { author: 'Nadia B.', text: 'Clip of the week, easily.' },
    ],
  },
  {
    id: 'p3',
    author: 'Maya T.',
    hoursAgo: 9,
    kind: 'chat',
    text: 'Anyone in Leeds looking for a partner for the Sunday Round Robin? Intermediate, happy on either side 🙋',
    tournamentId: 't4',
    likes: 7,
    comments: [
      { author: 'Ben C.', text: 'I am in! Sending you a message.' },
    ],
  },
  {
    id: 'p4',
    author: 'Tom H.',
    hoursAgo: 78,
    kind: 'highlight',
    text: 'Winter Cup semi-final. Saved three match points and somehow won it 😅',
    tournamentId: 't2',
    clip: { duration: '0:32', look: 1 },
    likes: 64,
    comments: [
      { author: 'Aisha K.', text: 'My heart could not take it.' },
      { author: 'Priya Shah', text: 'Brilliant stuff from both of you.' },
    ],
  },
  {
    id: 'p5',
    author: 'Priya Shah',
    isHost: true,
    hoursAgo: 50,
    kind: 'chat',
    text: 'Winter Cup is down to the last two spots. Looking for a partner? Drop a comment below and we will help match you up.',
    tournamentId: 't2',
    likes: 23,
    comments: [
      { author: 'Sam P.', text: 'Looking for a partner, mid-level, right side.' },
      { author: 'Jordan W.', text: 'I will pair with you Sam!' },
    ],
  },
  {
    id: 'p6',
    author: 'Luca B.',
    hoursAgo: 192,
    kind: 'highlight',
    text: 'Seven wins from seven at the Sunday Round Robin. Not a single set dropped!',
    tournamentId: 't4',
    clip: { duration: '0:12', look: 2 },
    likes: 51,
    comments: [{ author: 'Mo R.', text: 'Best partner I could have asked for.' }],
  },
  {
    id: 'p7',
    author: 'Mo R.',
    hoursAgo: 240,
    kind: 'chat',
    text: 'Best padel racket under £100? Asking for a friend. (The friend is me.)',
    likes: 15,
    comments: [
      { author: 'Freya P.', text: 'Mine was £85 and I love it. Happy to send the link.' },
      { author: 'Theo K.', text: 'Try a few at the club before you buy, most have demo ones.' },
    ],
  },
];

// Newest first
export const demoPosts = [...posts].sort((a, b) => a.hoursAgo - b.hoursAgo);
