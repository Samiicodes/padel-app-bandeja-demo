import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { ComingSoonTag } from '@/components/coming-soon-tag';
import { LockIcon } from '@/components/lock-icon';
import { RankDiamond } from '@/components/rank-diamond';
import { colors } from '@/constants/theme';
import { rankTiers } from '@/data/ranks';
import { useBreakpoint } from '@/hooks/use-breakpoint';

// A greyed-out preview of the ranks we plan to add later. Nothing here is real or clickable yet.
export function RankedTeaser() {
  const breakpoint = useBreakpoint();
  const phone = breakpoint === 'phone';
  const desktop = breakpoint === 'desktop';

  return (
    <View
      accessible
      accessibilityLabel="Ranked. Coming soon. This feature is locked."
      style={{
        backgroundColor: colors.surface,
        borderWidth: 1.5,
        borderStyle: 'dashed',
        borderColor: colors.border,
        borderRadius: 28,
        padding: phone ? 24 : 40,
        gap: 24,
      }}>
      {/* The tag and the lock stay clear so they are easy to read */}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <ComingSoonTag />
        <LockIcon size={phone ? 34 : 44} />
      </View>

      {/* Everything below is dimmed to look switched off */}
      <View
        style={{
          flexDirection: desktop ? 'row' : 'column',
          alignItems: desktop ? 'center' : 'stretch',
          gap: phone ? 28 : 40,
          opacity: 0.6,
        }}>
        <View style={{ flex: desktop ? 1 : undefined, gap: 10 }}>
          <AppText
            variant="display"
            style={{ fontSize: phone ? 44 : 64, lineHeight: phone ? 42 : 60, color: colors.locked }}>
            Ranked
          </AppText>
          <AppText variant="muted" style={{ fontSize: phone ? 16 : 18, maxWidth: 420 }}>
            Win tournaments, earn points and climb the ranks from {rankTiers[0]} to{' '}
            {rankTiers[rankTiers.length - 1]}.
          </AppText>
        </View>

        {/* Two rows of four on a phone, one row of eight on bigger screens */}
        <View style={{ flex: desktop ? 1.7 : undefined, flexDirection: 'row', flexWrap: 'wrap', rowGap: 20 }}>
          {rankTiers.map((tier, index) => (
            <View
              key={tier}
              style={{ width: phone ? '25%' : '12.5%', alignItems: 'center', gap: 8 }}>
              <RankDiamond>{index + 1}</RankDiamond>
              <AppText variant="label" style={{ fontSize: 12, letterSpacing: 0.8 }}>
                {tier}
              </AppText>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
