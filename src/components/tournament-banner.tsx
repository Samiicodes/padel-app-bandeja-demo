import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Avatar } from '@/components/avatar';
import { colors, radius } from '@/constants/theme';
import type { Tournament } from '@/data/tournaments';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { dateTimeLabel } from '@/lib/format';

// The big panel at the top of a tournament page: format, name, date and who is hosting.
export function TournamentBanner({ tournament: t }: { tournament: Tournament }) {
  const phone = useBreakpoint() === 'phone';

  return (
    <View
      style={{
        gap: 18,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 28,
        overflow: 'hidden',
        padding: phone ? 24 : 40,
      }}>
      {/* Decoration: a glowing ball in the corner, like on the home page */}
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          top: phone ? -90 : -140,
          right: phone ? -90 : -100,
          width: phone ? 240 : 420,
          height: phone ? 240 : 420,
          borderRadius: 999,
          backgroundColor: colors.limeSoft,
        }}
      />

      <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <View
          style={{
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
        <AppText variant="label" style={{ color: colors.text }}>
          {dateTimeLabel(t.startsAt)}
        </AppText>
      </View>

      <AppText
        variant="display"
        style={{ fontSize: phone ? 52 : 84, lineHeight: phone ? 50 : 80 }}>
        {t.name}
      </AppText>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Avatar name={t.host} size={44} highlight />
        <View>
          <AppText variant="label" style={{ fontSize: 13 }}>
            Hosted by
          </AppText>
          <AppText variant="title" style={{ fontSize: 22, lineHeight: 24 }}>
            {t.host}
          </AppText>
        </View>
      </View>
    </View>
  );
}
