import type { ReactNode } from 'react';
import { View } from 'react-native';

import { layout } from '@/constants/theme';
import { useBreakpoint } from '@/hooks/use-breakpoint';

// Keeps page content a comfortable width and centred on big screens.
export function Container({ children }: { children: ReactNode }) {
  const breakpoint = useBreakpoint();
  return (
    <View
      style={{
        width: '100%',
        maxWidth: layout.maxWidth,
        alignSelf: 'center',
        paddingHorizontal: breakpoint === 'phone' ? 20 : 32,
      }}>
      {children}
    </View>
  );
}
