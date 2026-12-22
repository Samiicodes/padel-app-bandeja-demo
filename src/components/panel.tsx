import type { ReactNode } from 'react';
import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { colors, radius } from '@/constants/theme';

// A dark rounded box with a small heading, for grouping information on a page.
export function Panel({
  title,
  aside,
  children,
}: {
  title?: string;
  aside?: string;
  children: ReactNode;
}) {
  return (
    <View
      style={{
        gap: 14,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: radius.card,
        padding: 20,
      }}>
      {title ? (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12 }}>
          <AppText variant="label">{title}</AppText>
          {aside ? <AppText variant="label">{aside}</AppText> : null}
        </View>
      ) : null}
      {children}
    </View>
  );
}
