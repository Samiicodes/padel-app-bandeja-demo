import { usePathname } from 'expo-router';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/app-text';
import { Container } from '@/components/container';
import { IconButton } from '@/components/icon-button';
import { brand } from '@/constants/brand';
import { colors } from '@/constants/theme';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { openFeed, openMatches, openProfile } from '@/lib/navigation';

export function Header() {
  const insets = useSafeAreaInsets();
  const pathname = usePathname();
  const phone = useBreakpoint() === 'phone';
  const buttonSize = phone ? 40 : 44;
  return (
    <Container>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: insets.top + 16,
          paddingBottom: 16,
        }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          {/* A simple padel-ball logo */}
          <View
            style={{
              width: 26,
              height: 26,
              borderRadius: 13,
              backgroundColor: colors.lime,
              borderWidth: 3,
              borderColor: colors.limeSoft,
            }}
          />
          <AppText variant="display" style={{ fontSize: 30, lineHeight: 32 }}>
            {brand.name}
          </AppText>
        </View>

        {/* Matches, feed, profile and settings. Settings doesn't open a page yet. */}
        <View style={{ flexDirection: 'row', gap: phone ? 6 : 8 }}>
          <IconButton
            icon="matches"
            label="Matches"
            size={buttonSize}
            active={pathname === '/matches'}
            onPress={openMatches}
          />
          <IconButton
            icon="feed"
            label="Community feed"
            size={buttonSize}
            active={pathname === '/feed'}
            onPress={openFeed}
          />
          <IconButton
            icon="profile"
            label="Profile"
            size={buttonSize}
            active={pathname === '/profile'}
            onPress={openProfile}
          />
          <IconButton icon="settings" label="Settings" size={buttonSize} />
        </View>
      </View>
    </Container>
  );
}
