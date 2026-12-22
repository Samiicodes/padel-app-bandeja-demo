import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Avatar } from '@/components/avatar';
import { Panel } from '@/components/panel';
import { colors, radius } from '@/constants/theme';
import { playersFor } from '@/data/players';
import type { Tournament } from '@/data/tournaments';

// Show this many names, then "+ 8 more"
const MAX_SHOWN = 12;

export function PlayersList({ tournament: t }: { tournament: Tournament }) {
  const players = playersFor(t);
  const shown = players.slice(0, MAX_SHOWN);
  const more = players.length - shown.length;

  return (
    <Panel title="Who's playing" aside={`${players.length} of ${t.capacity} joined`}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {shown.map((name) => (
          <View
            key={name}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 8,
              padding: 4,
              paddingRight: 14,
              borderRadius: radius.pill,
              borderWidth: 1,
              borderColor: colors.border,
            }}>
            <Avatar name={name} size={32} />
            <AppText variant="body" style={{ fontSize: 15 }}>
              {name}
            </AppText>
          </View>
        ))}
        {more > 0 ? (
          <View style={{ justifyContent: 'center', paddingHorizontal: 8 }}>
            <AppText variant="muted">+{more} more</AppText>
          </View>
        ) : null}
      </View>
    </Panel>
  );
}
