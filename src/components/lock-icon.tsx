import { View } from 'react-native';

import { colors } from '@/constants/theme';

// A padlock drawn from simple shapes, so we don't need an icon library.
export function LockIcon({ size = 32, color = colors.locked }: { size?: number; color?: string }) {
  const stroke = size * 0.13;
  const shackleWidth = size * 0.62;
  return (
    <View style={{ width: size, alignItems: 'center' }}>
      <View
        style={{
          width: shackleWidth,
          height: size * 0.5,
          borderWidth: stroke,
          borderBottomWidth: 0,
          borderColor: color,
          borderTopLeftRadius: shackleWidth / 2,
          borderTopRightRadius: shackleWidth / 2,
        }}
      />
      <View
        style={{
          width: size,
          height: size * 0.64,
          borderRadius: size * 0.16,
          backgroundColor: color,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        {/* the keyhole */}
        <View
          style={{
            width: size * 0.16,
            height: size * 0.16,
            borderRadius: size * 0.08,
            backgroundColor: colors.surface,
          }}
        />
      </View>
    </View>
  );
}
