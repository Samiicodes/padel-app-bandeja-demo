import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, fonts, radius } from '@/constants/theme';

type Props = {
  label: string;
  variant?: 'primary' | 'secondary';
  // "small" is for buttons that sit side by side in a tight space
  size?: 'regular' | 'small';
  fullWidth?: boolean;
  // Greyed out and not pressable, for example a Post button with nothing typed yet
  disabled?: boolean;
  // Buttons that don't do anything yet have no onPress
  onPress?: () => void;
};

export function Button({
  label,
  variant = 'primary',
  size = 'regular',
  fullWidth,
  disabled,
  onPress,
}: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        size === 'small' && styles.baseSmall,
        styles[variant],
        fullWidth && styles.fullWidth,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}>
      <Text style={[styles.label, size === 'small' && styles.labelSmall, labelColor[variant]]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 54,
    paddingHorizontal: 28,
    borderRadius: radius.button,
    alignItems: 'center',
    justifyContent: 'center',
  },
  baseSmall: { minHeight: 44, paddingHorizontal: 16 },
  fullWidth: { alignSelf: 'stretch' },
  pressed: { opacity: 0.8, transform: [{ scale: 0.98 }] },
  disabled: { opacity: 0.35 },
  primary: { backgroundColor: colors.lime },
  secondary: { borderWidth: 1.5, borderColor: 'rgba(244, 247, 251, 0.3)' },
  label: {
    fontFamily: fonts.bold,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontSize: 20,
  },
  labelSmall: { fontSize: 16 },
});

const labelColor = StyleSheet.create({
  primary: { color: colors.onLime },
  secondary: { color: colors.text },
});
