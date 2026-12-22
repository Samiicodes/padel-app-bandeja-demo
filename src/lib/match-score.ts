// Reads the score typed into the boxes of the match card, and checks that it is a real result.
// Nothing here draws anything.
//
// There is a row of boxes for each team and a column for each set. A match is the best of three
// sets. A set is won at 6 games (with the other team on 4 or fewer), at 7-5, or at 7-6 after a
// tiebreak. If it is one set each, the third set can also be a "super tiebreak": first to 10
// points, with a lead of 2 (for example 10-8).

// What is typed in the boxes: [team 1's games in each set, team 2's games in each set]
export type ScoreInputs = [string[], string[]];

export const SET_COUNT = 3;

export const emptyScoreInputs = (): ScoreInputs => [
  Array(SET_COUNT).fill(''),
  Array(SET_COUNT).fill(''),
];

export type ParsedScore = {
  // The complete sets that could be read, even if the score is not finished or correct yet
  sets: [number, number][];
  // 0 if team 1 (you) won, 1 if the other team won. Only set when the score is a complete, correct match.
  winner: 0 | 1 | null;
  // What is wrong or missing, in plain English. Empty when the score is complete and correct.
  message: string | null;
  // "incomplete": still being typed, more to come. "invalid": something is wrong.
  problem: 'incomplete' | 'invalid' | null;
  // Which set (0 for the first) is wrong, so its boxes can be coloured. Only when problem is "invalid".
  badSet: number | null;
};

const isNormalSet = (a: number, b: number) => {
  const high = Math.max(a, b);
  const low = Math.min(a, b);
  return (high === 6 && low <= 4) || (high === 7 && (low === 5 || low === 6));
};

const isSuperTiebreak = (a: number, b: number) => {
  const high = Math.max(a, b);
  const low = Math.min(a, b);
  return high >= 10 && high - low >= 2 && (high === 10 || high - low === 2);
};

export function parseScoreInputs(inputs: ScoreInputs): ParsedScore {
  const sets: [number, number][] = [];
  let halfFilledSet: number | null = null;
  let firstEmptySet: number | null = null;

  const result = (
    winner: ParsedScore['winner'],
    message: string | null,
    problem: ParsedScore['problem'],
    badSet: number | null = null,
  ): ParsedScore => ({ sets, winner, message, problem, badSet });

  // Read the sets in order, stopping at the first one that is only half filled in
  for (let i = 0; i < SET_COUNT; i++) {
    const a = inputs[0][i].trim();
    const b = inputs[1][i].trim();

    if (a === '' && b === '') {
      if (firstEmptySet === null) firstEmptySet = i;
      continue;
    }
    if (firstEmptySet !== null) {
      return result(null, `Set ${firstEmptySet + 1} is empty. Fill in the sets in order.`, 'invalid', firstEmptySet);
    }
    if (a === '' || b === '') {
      halfFilledSet = i;
      break;
    }
    sets.push([Number(a), Number(b)]);
  }

  if (sets.length === 0 && halfFilledSet === null) return result(null, null, null);

  // Check each complete set, and count who won it
  let youWon = 0;
  let themWon = 0;
  for (let i = 0; i < sets.length; i++) {
    const [a, b] = sets[i];

    if (youWon === 2 || themWon === 2) {
      return result(
        null,
        `The match was already over after ${i} sets, so set ${i + 1} should be empty.`,
        'invalid',
        i,
      );
    }

    const decidingSetOfOneAll = i === 2 && youWon === 1 && themWon === 1;
    if (!isNormalSet(a, b) && !(decidingSetOfOneAll && isSuperTiebreak(a, b))) {
      return result(
        null,
        `Set ${i + 1} (${a}-${b}) is not a normal padel score. Try 6-4, 7-5 or 7-6.`,
        'invalid',
        i,
      );
    }

    if (a > b) youWon += 1;
    else themWon += 1;
  }

  if (halfFilledSet !== null) {
    return result(null, `Set ${halfFilledSet + 1} needs a score for both teams.`, 'incomplete');
  }

  if (youWon === 2) return result(0, null, null);
  if (themWon === 2) return result(1, null, null);

  return result(
    null,
    youWon === 1 && themWon === 1
      ? 'One set each. Add the deciding third set.'
      : 'The match is not finished. Add the next set.',
    'incomplete',
  );
}
