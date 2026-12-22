import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { colors, radius } from '@/constants/theme';
import type { Winner } from '@/data/winners';
import { daysAgoLabel } from '@/lib/format';

export function WinnerCard({ winner: w }: { winner: Winner }) {
  return (
    <View
      style={{
        flex: 1,
        gap: 14,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: radius.card,
        padding: 20,
      }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <View
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: colors.limeSoft,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <AppText style={{ fontSize: 20, lineHeight: 24 }}>🏆</AppText>
        </View>
        <AppText variant="label" style={{ color: colors.lime }}>
          {w.winners.length > 1 ? 'Winners' : 'Winner'}
        </AppText>
        <AppText variant="label" style={{ marginLeft: 'auto' }}>
          {daysAgoLabel(w.daysAgo)}
        </AppText>
      </View>

      {/* A pair is shown on two lines so the names never break in an awkward place */}
      <AppText variant="display" style={{ fontSize: 36, lineHeight: 36 }}>
        {w.winners.join(' &\n')}
      </AppText>

      <View style={{ gap: 2 }}>
        <AppText variant="title" style={{ fontSize: 20, lineHeight: 24 }}>
          {w.tournament}
        </AppText>
        <AppText variant="muted" style={{ fontSize: 14, lineHeight: 20 }}>
          {w.format} · {w.venue}, {w.city}
        </AppText>
      </View>

      <View
        style={{
          alignSelf: 'flex-start',
          paddingVertical: 4,
          paddingHorizontal: 12,
          borderRadius: radius.pill,
          backgroundColor: colors.surfaceHigh,
        }}>
        <AppText variant="label" style={{ color: colors.text, letterSpacing: 1 }}>
          {w.result}
        </AppText>
      </View>
    </View>
  );
}
