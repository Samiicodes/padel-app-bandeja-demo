import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { colors } from '@/constants/theme';

// A circle with a person's initials, until we have real photos.
export function Avatar({
  name,
  size = 36,
  highlight,
}: {
  name: string;
  size?: number;
  highlight?: boolean;
}) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: highlight ? colors.lime : colors.surfaceHigh,
        borderWidth: highlight ? 0 : 1,
        borderColor: colors.border,
      }}>
      <AppText
        variant="title"
        style={{
          fontSize: size * 0.42,
          lineHeight: size * 0.5,
          letterSpacing: 0.5,
          color: highlight ? colors.onLime : colors.text,
        }}>
        {initials}
      </AppText>
    </View>
  );
}
