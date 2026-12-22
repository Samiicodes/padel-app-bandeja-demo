import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { colors } from '@/constants/theme';

// One big number with a label, such as "WINS 5".
export function StatTile({ label, value, wide }: { label: string; value: string | number; wide: boolean }) {
  return (
    <View
      style={{
        // Two across on a phone, four across on bigger screens
        flexBasis: wide ? '22%' : '47%',
        flexGrow: 1,
        gap: 4,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 20,
        padding: 16,
      }}>
      <AppText variant="label">{label}</AppText>
      <AppText variant="display" style={{ fontSize: 52, lineHeight: 50 }}>
        {value}
      </AppText>
    </View>
  );
}
