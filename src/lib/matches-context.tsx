import { createContext, useContext, useReducer, type ReactNode } from 'react';

import { activeMatchInfo, type Match } from '@/data/matches';
import {
  emptyScoreInputs,
  parseScoreInputs,
  type ParsedScore,
  type ScoreInputs,
} from '@/lib/match-score';

type State = {
  // What has been typed into the score boxes so far
  inputs: ScoreInputs;
  // Matches finished and saved in this visit. They are shown above the older history.
  saved: Match[];
  // True right after saving, so the page can say so
  justSaved: boolean;
};

type Action =
  | { type: 'edit'; team: 0 | 1; set: number; text: string }
  | { type: 'clear' }
  | { type: 'save' };

const startState: State = { inputs: emptyScoreInputs(), saved: [], justSaved: false };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'edit': {
      // Only digits, and at most two of them (a super tiebreak can be 10 or more)
      const text = action.text.replace(/\D/g, '').slice(0, 2);
      const inputs: ScoreInputs = [[...state.inputs[0]], [...state.inputs[1]]];
      inputs[action.team][action.set] = text;
      return { ...state, inputs, justSaved: false };
    }
    case 'clear':
      return { ...state, inputs: emptyScoreInputs(), justSaved: false };
    case 'save': {
      const parsed = parseScoreInputs(state.inputs);
      if (parsed.winner === null) return state;
      const finished: Match = {
        ...activeMatchInfo,
        id: `saved-${state.saved.length + 1}`,
        status: 'finished',
        minutes: 0,
        sets: parsed.sets,
        winner: parsed.winner,
        mine: 0,
      };
      return { inputs: emptyScoreInputs(), saved: [finished, ...state.saved], justSaved: true };
    }
  }
}

type MatchTracker = {
  inputs: ScoreInputs;
  // The typed score, read and checked
  parsed: ParsedScore;
  saved: Match[];
  justSaved: boolean;
  // Types `text` into the box for `team` (0 = you) in set number `set` (0 = the first)
  setBox: (team: 0 | 1, set: number, text: string) => void;
  clear: () => void;
  save: () => void;
};

const MatchContext = createContext<MatchTracker | null>(null);

// Remembers the score being typed, and the matches saved to history, while the app is open. That
// way they are still there if you visit another page and come back. They are not kept when the
// page is refreshed, because there is no database yet.
export function MatchProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, startState);

  const tracker: MatchTracker = {
    inputs: state.inputs,
    parsed: parseScoreInputs(state.inputs),
    saved: state.saved,
    justSaved: state.justSaved,
    setBox: (team, set, text) => dispatch({ type: 'edit', team, set, text }),
    clear: () => dispatch({ type: 'clear' }),
    save: () => dispatch({ type: 'save' }),
  };

  return <MatchContext.Provider value={tracker}>{children}</MatchContext.Provider>;
}

export function useMatchTracker() {
  const context = useContext(MatchContext);
  if (!context) throw new Error('useMatchTracker must be used inside MatchProvider');
  return context;
}
