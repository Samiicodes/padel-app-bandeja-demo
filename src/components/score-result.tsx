import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { Panel } from '@/components/panel';
import { colors } from '@/constants/theme';
import { useMatchTracker } from '@/lib/matches-context';

// Next to the score boxes: says what the typed score means (a win, a loss, or what is wrong or
// missing) and saves it to your match history.
export function ScoreResult() {
  const { inputs, parsed, justSaved, clear, save } = useMatchTracker();
  const decided = parsed.winner !== null;
  const anythingTyped = inputs.some((row) => row.some((box) => box !== ''));

  return (
    <Panel title="Your result">
      <View style={{ gap: 16 }}>
        {decided ? (
          <View style={{ gap: 4 }}>
            <AppText variant="display" style={{ fontSize: 48, lineHeight: 46 }}>
              {parsed.winner === 0 ? 'You won!' : 'You lost'}
            </AppText>
            <AppText variant="muted">
              {parsed.sets.map(([us, them]) => `${us}-${them}`).join(', ')}
            </AppText>
          </View>
        ) : parsed.problem === 'invalid' ? (
          // A wrong score is orange. A score that is just unfinished only gets a gentle hint.
          <AppText variant="muted" style={{ color: colors.warn }}>
            {parsed.message}
          </AppText>
        ) : (
          <AppText variant="muted">
            {parsed.message ?? 'Fill in the score of the match you have just played.'}
          </AppText>
        )}

        <Button label="Save to match history" fullWidth disabled={!decided} onPress={save} />

        {anythingTyped ? (
          <Button label="Clear" variant="secondary" size="small" fullWidth onPress={clear} />
        ) : null}

        {justSaved ? (
          <AppText variant="label" style={{ color: colors.lime, textAlign: 'center' }}>
            Saved to your match history
          </AppText>
        ) : null}
      </View>
    </Panel>
  );
}
