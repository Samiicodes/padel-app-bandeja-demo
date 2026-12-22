import { useState } from 'react';
import { TextInput, type TextInputProps, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { colors } from '@/constants/theme';

type Props = TextInputProps & {
  label: string;
  // Shown in the warning colour under the box. Takes the place of the hint.
  error?: string;
  hint?: string;
};

// A labelled box to type in. Glows lime while you type, and turns orange if something is wrong.
export function TextField({ label, error, hint, ...input }: Props) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={{ gap: 8 }}>
      <AppText variant="label">{label}</AppText>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={colors.textMuted}
        {...input}
        onFocus={(event) => {
          setFocused(true);
          input.onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          input.onBlur?.(event);
        }}
        style={{
          minHeight: 54,
          paddingHorizontal: 16,
          paddingVertical: 14,
          borderRadius: 14,
          borderWidth: 1.5,
          borderColor: error ? colors.warn : focused ? colors.lime : colors.border,
          backgroundColor: colors.bg,
          color: colors.text,
          fontSize: 17,
          // A box for longer writing is taller, and the text starts at the top
          ...(input.multiline ? { minHeight: 110, textAlignVertical: 'top' as const } : null),
          // Turns off the browser's own focus outline: the lime border does that job.
          // (A width of 0 alone isn't enough, the style has to be set too.)
          outlineStyle: 'solid',
          outlineWidth: 0,
        }}
      />
      {error ? (
        <AppText variant="muted" style={{ color: colors.warn, fontSize: 14, lineHeight: 20 }}>
          {error}
        </AppText>
      ) : hint ? (
        <AppText variant="muted" style={{ fontSize: 14, lineHeight: 20 }}>
          {hint}
        </AppText>
      ) : null}
    </View>
  );
}
