import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { useBreakpoint } from '@/hooks/use-breakpoint';

export function SectionHeader({ title, aside }: { title: string; aside?: string }) {
  const breakpoint = useBreakpoint();
  const size = breakpoint === 'phone' ? 34 : 52;
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: 12,
        marginBottom: 20,
      }}>
      <AppText variant="display" style={{ fontSize: size, lineHeight: size, flexShrink: 1 }}>
        {title}
      </AppText>
      {aside ? (
        <AppText variant="label" numberOfLines={1} style={{ flexShrink: 0 }}>
          {aside}
        </AppText>
      ) : null}
    </View>
  );
}
