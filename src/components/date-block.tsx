import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { colors, fonts } from '@/constants/theme';
import { dayShort, monthShort } from '@/lib/format';

// The lime calendar square: FRI / 25 / DEC
export function DateBlock({ date }: { date: Date }) {
  return (
    <View
      style={{
        width: 68,
        paddingVertical: 8,
        alignItems: 'center',
        borderRadius: 14,
        backgroundColor: colors.lime,
      }}>
      <DateText size={15}>{dayShort(date)}</DateText>
      <DateText size={38}>{String(date.getDate())}</DateText>
      <DateText size={15}>{monthShort(date)}</DateText>
    </View>
  );
}

function DateText({ size, children }: { size: number; children: string }) {
  return (
    <AppText
      variant="title"
      style={{
        fontFamily: size > 20 ? fonts.displayItalic : fonts.bold,
        fontSize: size,
        lineHeight: size * 1.05,
        color: colors.onLime,
      }}>
      {children}
    </AppText>
  );
}
