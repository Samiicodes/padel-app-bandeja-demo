import { Pressable, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { DateBlock } from '@/components/date-block';
import { Icon } from '@/components/icons';
import { colors } from '@/constants/theme';
import type { Tournament } from '@/data/tournaments';
import { timeLabel } from '@/lib/format';
import { openTournament } from '@/lib/navigation';

// A compact line for a tournament in a list. Tapping it opens the tournament page.
export function TournamentRow({ tournament: t }: { tournament: Tournament }) {
  return (
    <Pressable
      accessibilityRole="link"
      onPress={() => openTournament(t.id)}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        opacity: pressed ? 0.7 : 1,
      })}>
      <DateBlock date={t.startsAt} />
      <View style={{ flex: 1, gap: 4 }}>
        <AppText variant="title">{t.name}</AppText>
        <AppText variant="muted" style={{ fontSize: 14, lineHeight: 20 }}>
          {t.venue}, {t.city}
        </AppText>
        <AppText variant="muted" style={{ fontSize: 14, lineHeight: 20 }}>
          Starts {timeLabel(t.startsAt)} · {t.format}
        </AppText>
      </View>
      <Icon name="next" size={22} color={colors.textMuted} />
    </Pressable>
  );
}
