import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { brand } from '@/constants/brand';
import { colors, radius } from '@/constants/theme';
import { tournaments } from '@/data/tournaments';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { formatPrice } from '@/lib/format';

const cheapest = Math.min(...tournaments.map((t) => t.price));

export function Hero() {
  const breakpoint = useBreakpoint();
  const phone = breakpoint === 'phone';
  const headline = { phone: 64, tablet: 88, desktop: 112 }[breakpoint];

  return (
    <View
      style={{
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 28,
        overflow: 'hidden',
        padding: phone ? 24 : 48,
      }}>
      {/* Decoration: a glowing ball in the corner */}
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          top: phone ? -110 : -160,
          right: phone ? -110 : -140,
          width: phone ? 300 : 520,
          height: phone ? 300 : 520,
          borderRadius: 999,
          backgroundColor: colors.limeSoft,
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          top: phone ? -60 : -80,
          right: phone ? -60 : -60,
          width: phone ? 200 : 360,
          height: phone ? 200 : 360,
          borderRadius: 999,
          borderWidth: 2,
          borderColor: 'rgba(200, 255, 46, 0.35)',
        }}
      />

      <View
        style={{
          alignSelf: 'flex-start',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 8,
          paddingVertical: 8,
          paddingHorizontal: 14,
          borderRadius: radius.pill,
          backgroundColor: colors.limeSoft,
          marginBottom: 20,
        }}>
        <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.lime }} />
        <AppText variant="label" style={{ color: colors.lime }}>
          Tournaments from {formatPrice(cheapest)} a player
        </AppText>
      </View>

      <AppText variant="display" style={{ fontSize: headline, lineHeight: headline * 0.92 }}>
        Play more padel.
      </AppText>
      <AppText
        variant="display"
        style={{ fontSize: headline, lineHeight: headline * 0.92, color: colors.lime }}>
        Pay less.
      </AppText>

      <AppText
        variant="muted"
        style={{ fontSize: phone ? 17 : 20, lineHeight: phone ? 25 : 29, marginTop: 20, maxWidth: phone ? 520 : 640 }}>
        {brand.tagline}
      </AppText>

      <View
        style={{
          flexDirection: phone ? 'column' : 'row',
          gap: 12,
          marginTop: 28,
          alignItems: phone ? 'stretch' : 'flex-start',
        }}>
        <Button label="Join a tournament" />
      </View>
    </View>
  );
}
