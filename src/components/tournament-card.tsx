import { Pressable, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { DateBlock } from '@/components/date-block';
import { SpotsMeter } from '@/components/spots-meter';
import { colors, radius } from '@/constants/theme';
import type { Tournament } from '@/data/tournaments';
import { formatPrice, timeLabel } from '@/lib/format';
import { openTournament } from '@/lib/navigation';

export function TournamentCard({ tournament: t }: { tournament: Tournament }) {
  // Tapping the card, or its Join button, opens the tournament page. Joining happens from there.
  const open = () => openTournament(t.id);

  return (
    <Pressable
      onPress={open}
      style={({ pressed }) => ({
        flex: 1,
        justifyContent: 'space-between',
        gap: 20,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: pressed ? colors.lime : colors.border,
        borderRadius: radius.card,
        padding: 20,
      })}>
      <View style={{ gap: 16 }}>
        {/* Date block + name and venue */}
        <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
          <DateBlock date={t.startsAt} />
          <View style={{ flex: 1, gap: 4 }}>
            <AppText variant="title">{t.name}</AppText>
            <AppText variant="muted" style={{ fontSize: 14, lineHeight: 20 }}>
              {t.venue}, {t.city}
            </AppText>
            <AppText variant="muted" style={{ fontSize: 14, lineHeight: 20 }}>
              Starts {timeLabel(t.startsAt)}
            </AppText>
          </View>
        </View>

        <View
          style={{
            alignSelf: 'flex-start',
            paddingVertical: 4,
            paddingHorizontal: 12,
            borderRadius: radius.pill,
            borderWidth: 1,
            borderColor: colors.lime,
          }}>
          <AppText variant="label" style={{ color: colors.lime, letterSpacing: 1.2 }}>
            {t.format}
          </AppText>
        </View>
      </View>

      <View style={{ gap: 16 }}>
        {/* Price and spots left */}
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <View>
            <AppText variant="display" style={{ fontSize: 48, lineHeight: 46 }}>
              {formatPrice(t.price)}
            </AppText>
            <AppText variant="muted" style={{ fontSize: 13, lineHeight: 18 }}>
              per player
            </AppText>
          </View>
          <View style={{ width: '50%' }}>
            <SpotsMeter tournament={t} />
          </View>
        </View>

        <Button label="Join tournament" fullWidth onPress={open} />
      </View>
    </Pressable>
  );
}
