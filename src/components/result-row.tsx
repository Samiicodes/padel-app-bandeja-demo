import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { colors, radius } from '@/constants/theme';
import type { PastResult } from '@/data/profile';
import { daysAgoLabel } from '@/lib/format';

// One past tournament and how the player finished. A win gets the lime highlight.
export function ResultRow({ result: r }: { result: PastResult }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
      <View style={{ flex: 1, gap: 2 }}>
        <AppText variant="title" style={{ fontSize: 22, lineHeight: 24 }}>
          {r.tournament}
        </AppText>
        <AppText variant="muted" style={{ fontSize: 14, lineHeight: 20 }}>
          {r.format} · {r.venue}, {r.city}
        </AppText>
        <AppText variant="muted" style={{ fontSize: 14, lineHeight: 20 }}>
          {daysAgoLabel(r.daysAgo)}
        </AppText>
      </View>
      <View
        style={{
          paddingVertical: 5,
          paddingHorizontal: 12,
          borderRadius: radius.pill,
          backgroundColor: r.won ? colors.lime : 'transparent',
          borderWidth: r.won ? 0 : 1,
          borderColor: colors.border,
        }}>
        <AppText
          variant="label"
          style={{ color: r.won ? colors.onLime : colors.text, letterSpacing: 1 }}>
          {r.result}
        </AppText>
      </View>
    </View>
  );
}
