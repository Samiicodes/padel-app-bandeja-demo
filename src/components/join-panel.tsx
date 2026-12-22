import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { Container } from '@/components/container';
import { Panel } from '@/components/panel';
import { NEARLY_FULL, SpotsMeter } from '@/components/spots-meter';
import { colors } from '@/constants/theme';
import type { Tournament } from '@/data/tournaments';
import { formatPrice } from '@/lib/format';
import { openJoin } from '@/lib/navigation';

// For big screens: sits beside the tournament details.
export function JoinCard({ tournament: t }: { tournament: Tournament }) {
  return (
    <Panel>
      <View>
        <AppText variant="display" style={{ fontSize: 64, lineHeight: 62 }}>
          {formatPrice(t.price)}
        </AppText>
        <AppText variant="muted" style={{ fontSize: 14, lineHeight: 20 }}>
          per player
        </AppText>
      </View>
      <SpotsMeter tournament={t} align="flex-start" />
      <Button label="Join tournament" fullWidth onPress={() => openJoin(t.id)} />
    </Panel>
  );
}

// For phones and tablets: stays stuck to the bottom of the screen so Join is always in reach.
export function JoinBar({ tournament: t }: { tournament: Tournament }) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: colors.surface,
        borderTopWidth: 1,
        borderTopColor: colors.border,
        paddingTop: 12,
        paddingBottom: insets.bottom + 12,
      }}>
      <Container>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <View>
            <AppText variant="display" style={{ fontSize: 36, lineHeight: 36 }}>
              {formatPrice(t.price)}
            </AppText>
            <AppText
              variant="label"
              style={{
                fontSize: 13,
                color: t.spotsLeft <= NEARLY_FULL ? colors.warn : colors.textMuted,
              }}>
              {t.spotsLeft} {t.spotsLeft === 1 ? 'spot' : 'spots'} left
            </AppText>
          </View>
          <View style={{ flex: 1 }}>
            <Button label="Join tournament" fullWidth onPress={() => openJoin(t.id)} />
          </View>
        </View>
      </Container>
    </View>
  );
}
