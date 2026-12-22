import { StyleSheet, Text, type TextProps } from 'react-native';

import { colors, fonts } from '@/constants/theme';

type Variant = 'display' | 'title' | 'label' | 'body' | 'muted';

type Props = TextProps & { variant?: Variant };

// The one Text component for the whole app, so fonts and colours stay consistent.
export function AppText({ variant = 'body', style, ...rest }: Props) {
  return <Text style={[styles[variant], style]} {...rest} />;
}

const styles = StyleSheet.create({
  // Big, bold, slanted headlines
  display: {
    fontFamily: fonts.displayItalic,
    textTransform: 'uppercase',
    color: colors.text,
    fontSize: 40,
    lineHeight: 40,
  },
  title: {
    fontFamily: fonts.bold,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
    color: colors.text,
    fontSize: 26,
    lineHeight: 28,
  },
  // Small uppercase tags
  label: {
    fontFamily: fonts.semiBold,
    textTransform: 'uppercase',
    letterSpacing: 1.4,
    color: colors.textMuted,
    fontSize: 14,
  },
  body: {
    color: colors.text,
    fontSize: 16,
    lineHeight: 24,
  },
  muted: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
  },
});
