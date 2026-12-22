import { Pressable, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { colors, radius } from '@/constants/theme';

type Option<T extends string> = { value: T; label: string };

// A row of pill buttons where one is picked at a time, like All / Highlights / Chat.
export function FilterChips<T extends string>({
  options,
  value,
  onChange,
}: {
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => onChange(option.value)}
            style={({ pressed }) => ({
              paddingVertical: 10,
              paddingHorizontal: 18,
              borderRadius: radius.pill,
              backgroundColor: active ? colors.lime : 'transparent',
              borderWidth: 1,
              borderColor: active ? colors.lime : colors.border,
              opacity: pressed ? 0.8 : 1,
            })}>
            <AppText
              variant="label"
              style={{ fontSize: 15, color: active ? colors.onLime : colors.text }}>
              {option.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}
