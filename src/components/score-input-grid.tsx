import { useRef, useState } from 'react';
import { TextInput, type TextInputInstance, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { colors, fonts } from '@/constants/theme';
import { YOU, type Match } from '@/data/matches';
import { SET_COUNT } from '@/lib/match-score';
import { useMatchTracker } from '@/lib/matches-context';

const BOX_SIZE = 52;
const BOX_GAP = 8;

// The score as a grid of boxes you type into: a row for each team, a column for each set. It sits
// in the active match card where the score is shown. After you type a number the cursor jumps to
// the next box, in the order 1st set (you, them), 2nd set (you, them), 3rd set (you, them).
export function ScoreInputGrid({ match }: { match: Match }) {
  const { inputs, parsed, setBox, save } = useMatchTracker();
  const boxes = useRef<(TextInputInstance | null)[]>([]);

  const indexOf = (team: 0 | 1, set: number) => set * 2 + team;

  const type = (team: 0 | 1, set: number, text: string) => {
    setBox(team, set, text);
    const digits = text.replace(/\D/g, '');
    // Move on once the number is complete: two digits, or one digit that can't start a bigger
    // number. Only the third set can have a number like 10 (a super tiebreak), so only there does
    // a "1" wait for a second digit. In the first two sets a 1 is a finished score, like 6-1.
    const mightBeTen = set === SET_COUNT - 1 && digits === '1';
    if (digits.length === 2 || (digits.length === 1 && !mightBeTen)) {
      boxes.current[indexOf(team, set) + 1]?.focus();
    }
  };

  return (
    <View style={{ gap: 10 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: BOX_GAP }}>
        {Array.from({ length: SET_COUNT }, (_, set) => (
          <View key={set} style={{ width: BOX_SIZE, alignItems: 'center' }}>
            <AppText variant="label" style={{ fontSize: 11, letterSpacing: 1 }}>
              Set {set + 1}
            </AppText>
          </View>
        ))}
      </View>

      {([0, 1] as const).map((team) => {
        const names = match.teams[team];
        const won = parsed.winner === team;
        return (
          <View key={team} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            {/* A lime bar marks the winners, like in the history */}
            <View
              style={{
                width: 4,
                alignSelf: 'stretch',
                borderRadius: 2,
                backgroundColor: won ? colors.lime : 'transparent',
              }}
            />
            <View style={{ flex: 1, gap: 1 }}>
              {names.map((name) => (
                <AppText
                  key={name}
                  variant="body"
                  style={{
                    fontSize: 17,
                    lineHeight: 22,
                    color: parsed.winner !== null && !won ? colors.textMuted : name === YOU ? colors.lime : colors.text,
                  }}>
                  {name}
                </AppText>
              ))}
            </View>
            <View style={{ flexDirection: 'row', gap: BOX_GAP }}>
              {Array.from({ length: SET_COUNT }, (_, set) => (
                <ScoreBox
                  key={set}
                  value={inputs[team][set]}
                  wrong={parsed.badSet === set}
                  label={`Games won by ${names.join(' and ')} in set ${set + 1}`}
                  inputRef={(element) => {
                    boxes.current[indexOf(team, set)] = element;
                  }}
                  onChangeText={(text) => type(team, set, text)}
                  onSubmit={() => save()}
                />
              ))}
            </View>
          </View>
        );
      })}

      <AppText variant="muted" style={{ fontSize: 13, lineHeight: 18 }}>
        Type the games each team won in every set. Leave set 3 empty if it finished in two sets.
      </AppText>
    </View>
  );
}

// One box for one number. Glows lime while you type, and turns orange if its set is wrong.
// Pressing Enter in any box saves the match, if the score is a complete result.
function ScoreBox({
  value,
  wrong,
  label,
  inputRef,
  onChangeText,
  onSubmit,
}: {
  value: string;
  wrong: boolean;
  label: string;
  inputRef: (element: TextInputInstance | null) => void;
  onChangeText: (text: string) => void;
  onSubmit?: () => void;
}) {
  const [focused, setFocused] = useState(false);

  return (
    <TextInput
      ref={inputRef}
      accessibilityLabel={label}
      value={value}
      onChangeText={onChangeText}
      onSubmitEditing={onSubmit}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      keyboardType="number-pad"
      maxLength={2}
      // Typing replaces what is already in the box
      selectTextOnFocus
      placeholder="–"
      placeholderTextColor={colors.textMuted}
      style={{
        width: BOX_SIZE,
        height: BOX_SIZE,
        padding: 0,
        textAlign: 'center',
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: wrong ? colors.warn : focused ? colors.lime : colors.border,
        backgroundColor: colors.bg,
        color: colors.text,
        fontFamily: fonts.bold,
        fontSize: 28,
        // Turns off the browser's own focus outline: the coloured border does that job
        outlineStyle: 'solid',
        outlineWidth: 0,
      }}
    />
  );
}
