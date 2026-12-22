import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { LockIcon } from '@/components/lock-icon';
import { colors, radius } from '@/constants/theme';

// A small "padlock + Coming soon" label for features that are not built yet.
export function ComingSoonTag() {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: radius.pill,
        backgroundColor: colors.surfaceHigh,
        borderWidth: 1,
        borderColor: colors.border,
      }}>
      <LockIcon size={14} />
      <AppText variant="label" style={{ color: colors.text }}>
        Coming soon
      </AppText>
    </View>
  );
}
