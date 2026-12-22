import { Pressable } from 'react-native';

import { Icon, type IconName } from '@/components/icons';
import { colors } from '@/constants/theme';

type Props = {
  icon: IconName;
  // Read out by screen readers, since the button has no visible text
  label: string;
  // Lights the button lime, to show it is the page you are on
  active?: boolean;
  // Width and height in pixels. A bit smaller on phones so four of them fit in the header.
  size?: number;
  // Buttons that don't do anything yet have no onPress
  onPress?: () => void;
};

// A round button with just an icon in it.
export function IconButton({ icon, label, active, size = 44, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={({ pressed }) => ({
        width: size,
        height: size,
        borderRadius: size / 2,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: active ? colors.limeSoft : colors.surface,
        borderWidth: 1,
        borderColor: active ? colors.lime : colors.border,
        opacity: pressed ? 0.7 : 1,
      })}>
      <Icon name={icon} size={Math.round(size * 0.5)} color={active ? colors.lime : colors.text} />
    </Pressable>
  );
}
