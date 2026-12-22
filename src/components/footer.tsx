import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Container } from '@/components/container';
import { brand } from '@/constants/brand';
import { colors } from '@/constants/theme';

export function Footer() {
  return (
    <Container>
      <View
        style={{
          borderTopWidth: 1,
          borderTopColor: colors.border,
          paddingVertical: 32,
          gap: 4,
        }}>
        <AppText variant="muted" style={{ fontSize: 14 }}>
          {brand.name} is a placeholder name.
        </AppText>
        <AppText variant="muted" style={{ fontSize: 14 }}>
          Demo only: every tournament, venue and player here is made up.
        </AppText>
      </View>
    </Container>
  );
}
