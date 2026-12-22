import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { colors } from '@/constants/theme';
import type { Tournament } from '@/data/tournaments';

// At or below this many spots we show the "nearly full" warning colour
export const NEARLY_FULL = 3;

// "5 spots left" with a bar showing how full the tournament is.
export function SpotsMeter({
  tournament: t,
  align = 'flex-end',
}: {
  tournament: Tournament;
  align?: 'flex-start' | 'flex-end';
}) {
  const nearlyFull = t.spotsLeft <= NEARLY_FULL;
  const color = nearlyFull ? colors.warn : colors.lime;
  const filled = (t.capacity - t.spotsLeft) / t.capacity;

  return (
    <View style={{ alignItems: align, gap: 8 }}>
      <AppText variant="title" style={{ fontSize: 20, lineHeight: 22, color }}>
        {nearlyFull ? 'Only ' : ''}
        {t.spotsLeft} {t.spotsLeft === 1 ? 'spot' : 'spots'} left
      </AppText>
      <View
        style={{
          alignSelf: 'stretch',
          height: 6,
          borderRadius: 3,
          backgroundColor: colors.surfaceHigh,
          overflow: 'hidden',
        }}>
        <View
          style={{
            width: `${filled * 100}%`,
            height: '100%',
            borderRadius: 3,
            backgroundColor: color,
          }}
        />
      </View>
    </View>
  );
}
