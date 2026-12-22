import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { colors } from '@/constants/theme';

// A greyed-out diamond badge with a number or symbol in the middle.
export function RankDiamond({ children }: { children: string | number }) {
  return (
    <View style={{ width: 56, height: 56, alignItems: 'center', justifyContent: 'center' }}>
      {/* a square turned on its corner makes the diamond */}
      <View
        style={{
          position: 'absolute',
          width: 40,
          height: 40,
          borderRadius: 8,
          borderWidth: 2,
          borderColor: colors.locked,
          backgroundColor: colors.surfaceHigh,
          transform: [{ rotate: '45deg' }],
        }}
      />
      <AppText variant="title" style={{ fontSize: 20, lineHeight: 22, color: colors.locked }}>
        {children}
      </AppText>
    </View>
  );
}
