import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { ComingSoonTag } from '@/components/coming-soon-tag';
import { LockIcon } from '@/components/lock-icon';
import { RankDiamond } from '@/components/rank-diamond';
import { colors } from '@/constants/theme';
import { rankTiers } from '@/data/ranks';

// The player's rank, greyed out and locked until ranks are built. Not real or clickable yet.
export function ProfileRank() {
  return (
    <View
      accessible
      accessibilityLabel="Your rank. Coming soon. This feature is locked."
      style={{
        gap: 18,
        backgroundColor: colors.surface,
        borderWidth: 1.5,
        borderStyle: 'dashed',
        borderColor: colors.border,
        borderRadius: 20,
        padding: 20,
      }}>
      {/* The tag and the lock stay clear so they are easy to read */}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <ComingSoonTag />
        <LockIcon size={30} />
      </View>

      {/* Everything below is dimmed to look switched off */}
      <View style={{ gap: 14, opacity: 0.6 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <RankDiamond>?</RankDiamond>
          <View style={{ flex: 1, gap: 2 }}>
            <AppText variant="label">Your rank</AppText>
            <AppText
              variant="display"
              style={{ fontSize: 44, lineHeight: 42, color: colors.locked }}>
              Unranked
            </AppText>
          </View>
        </View>
        <AppText variant="muted">
          Win tournaments to earn points and climb from {rankTiers[0]} to{' '}
          {rankTiers[rankTiers.length - 1]}.
        </AppText>
      </View>
    </View>
  );
}
