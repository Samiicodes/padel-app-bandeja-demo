import { type Href, router } from 'expo-router';
import { Pressable } from 'react-native';

import { AppText } from '@/components/app-text';
import { Icon } from '@/components/icons';

// Goes back to the page you came from. If the page was opened directly, there is nothing to go
// back to, so it goes to `fallback` instead (the home page unless told otherwise).
export function BackLink({
  label = 'Back',
  fallback = '/',
}: {
  label?: string;
  fallback?: Href;
}) {
  const goBack = () => (router.canGoBack() ? router.back() : router.replace(fallback));

  return (
    <Pressable
      accessibilityRole="link"
      onPress={goBack}
      style={({ pressed }) => ({
        alignSelf: 'flex-start',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingVertical: 10,
        opacity: pressed ? 0.6 : 1,
      })}>
      <Icon name="back" size={20} />
      <AppText variant="label" style={{ fontSize: 15 }}>
        {label}
      </AppText>
    </Pressable>
  );
}
