import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { DateBlock } from '@/components/date-block';
import { Panel } from '@/components/panel';
import { colors } from '@/constants/theme';
import type { Tournament } from '@/data/tournaments';
import { formatPrice, timeLabel } from '@/lib/format';

// A reminder of which tournament you are joining, and what it costs.
export function JoinSummary({ tournament: t }: { tournament: Tournament }) {
  return (
    <Panel title="You are joining">
      <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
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
      </View>

      <View style={{ height: 1, backgroundColor: colors.border }} />

      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <AppText variant="muted">Entry per player</AppText>
        <AppText variant="display" style={{ fontSize: 36, lineHeight: 36 }}>
          {formatPrice(t.price)}
        </AppText>
      </View>
    </Panel>
  );
}
